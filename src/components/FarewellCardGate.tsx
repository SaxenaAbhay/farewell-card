"use client";

import {
  type FormEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  buildInterleavedCollage,
  chunkCollageSegments,
  type CollageSegment,
} from "@/lib/cardCollage";
import type { SeniorProfile } from "@/lib/seniors";

type FarewellCardGateProps = {
  senior: SeniorProfile;
};

const COLLAGE_SEGMENTS_PER_SPREAD = 6;

type SpreadView = {
  label: string;
  left: ReactNode;
  right: ReactNode;
};

function splitChunkAcrossSpread(chunk: CollageSegment[]): [CollageSegment[], CollageSegment[]] {
  if (chunk.length === 0) {
    return [[], []];
  }
  const mid = Math.ceil(chunk.length / 2);
  return [chunk.slice(0, mid), chunk.slice(mid)];
}

export function FarewellCardGate({ senior }: FarewellCardGateProps) {
  const router = useRouter();
  const FLIP_DURATION_MS = 560;
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const title = useMemo(() => `A Farewell Note for ${senior.name}`, [senior.name]);

  const collageChunks = useMemo(() => {
    const segments = buildInterleavedCollage(senior.note, senior.photos);
    return chunkCollageSegments(segments, COLLAGE_SEGMENTS_PER_SPREAD);
  }, [senior.note, senior.photos]);

  const firstImageLoc = useMemo(() => {
    for (let ci = 0; ci < collageChunks.length; ci++) {
      const [leftSegs, rightSegs] = splitChunkAcrossSpread(collageChunks[ci]);
      const li = leftSegs.findIndex((s) => s.type === "image");
      if (li >= 0) {
        return { chunkIndex: ci, side: "L" as const, index: li };
      }
      const ri = rightSegs.findIndex((s) => s.type === "image");
      if (ri >= 0) {
        return { chunkIndex: ci, side: "R" as const, index: ri };
      }
    }
    return null;
  }, [collageChunks]);

  const imagesBeforeChunk: number[] = useMemo(() => {
    const out: number[] = [];
    let run = 0;
    for (const ch of collageChunks) {
      out.push(run);
      run += ch.filter((s) => s.type === "image").length;
    }
    return out;
  }, [collageChunks]);

  const bookSpreads = useMemo((): SpreadView[] => {
    const spreads: SpreadView[] = [];

    spreads.push({
      label: "Cover",
      left: (
        <article className="flipPageContent coverPage">
          <p className="pageEmoji" aria-hidden>
            🎓✨💙
          </p>
          <h2>Dear {senior.name}</h2>
        </article>
      ),
      right: <article className="flipPageContent bookBlankPage" aria-hidden />,
    });

    const renderPane = (
      segments: CollageSegment[],
      chunkIndex: number,
      side: "L" | "R",
      imageOffsetStart: number,
      paneKey: string,
    ) => {
      let imgOnPane = 0;
      return (
        <article className="flipPageContent cardCollage cardCollagePane">
          {segments.length === 0 ? (
            <div className="cardPaneEmpty" aria-hidden />
          ) : (
            segments.map((seg, i) => {
              if (seg.type === "text") {
                return (
                  <p key={`${paneKey}-t-${i}`} className="collageText">
                    {seg.body}
                  </p>
                );
              }
              imgOnPane += 1;
              const memoryIndex = imageOffsetStart + imgOnPane;
              const isPriority =
                firstImageLoc !== null &&
                chunkIndex === firstImageLoc.chunkIndex &&
                side === firstImageLoc.side &&
                i === firstImageLoc.index;
              return (
                <Image
                  key={`${paneKey}-i-${i}`}
                  src={seg.src}
                  alt={`${senior.name} memory ${memoryIndex}`}
                  className="flipPhotoTile collagePhoto"
                  width={900}
                  height={600}
                  priority={isPriority}
                  sizes="(max-width: 768px) 38vw, 280px"
                />
              );
            })
          )}
        </article>
      );
    };

    collageChunks.forEach((chunk, chunkIndex) => {
      const [leftSegs, rightSegs] = splitChunkAcrossSpread(chunk);
      const offsetLeft = imagesBeforeChunk[chunkIndex] ?? 0;
      const imgsLeft = leftSegs.filter((s) => s.type === "image").length;
      const offsetRight = offsetLeft + imgsLeft;

      spreads.push({
        label: `Spread ${chunkIndex + 1}`,
        left: renderPane(leftSegs, chunkIndex, "L", offsetLeft, `c${chunkIndex}L`),
        right: renderPane(rightSegs, chunkIndex, "R", offsetRight, `c${chunkIndex}R`),
      });
    });

    return spreads;
  }, [senior.name, collageChunks, imagesBeforeChunk, firstImageLoc]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug: senior.slug,
          password,
        }),
      });

      const data = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !data.success) {
        setUnlocked(false);
        setError(data.error ?? "Invalid password. Please try again.");
        return;
      }

      setUnlocked(true);
      setCurrentSpread(0);
      setIsFlipping(false);
      setFlipDirection(null);
    } catch {
      setUnlocked(false);
      setError("Unable to verify password right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const triggerFlip = useCallback(
    (direction: "next" | "prev") => {
      if (isFlipping) {
        return;
      }

      if (direction === "next" && currentSpread >= bookSpreads.length - 1) {
        router.push("/last-page");
        return;
      }
      if (direction === "prev" && currentSpread <= 0) {
        return;
      }

      setIsFlipping(true);
      setFlipDirection(direction);

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setCurrentSpread((previous) =>
          direction === "next"
            ? Math.min(previous + 1, bookSpreads.length - 1)
            : Math.max(previous - 1, 0),
        );
        setIsFlipping(false);
        setFlipDirection(null);
        timeoutRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [bookSpreads.length, currentSpread, isFlipping, router],
  );

  const goNextPage = useCallback(() => triggerFlip("next"), [triggerFlip]);
  const goPrevPage = useCallback(() => triggerFlip("prev"), [triggerFlip]);

  const firstContentSpreadIndex = collageChunks.length > 0 ? 1 : 0;

  const goToNotePage = useCallback(() => {
    if (isFlipping) {
      return;
    }
    setCurrentSpread(firstContentSpreadIndex);
    setFlipDirection(null);
  }, [isFlipping, firstContentSpreadIndex]);

  useEffect(() => {
    if (!unlocked) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        goNextPage();
      }

      if (event.key === "ArrowLeft") {
        goPrevPage();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNextPage, goPrevPage, unlocked]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const activeSpread = bookSpreads[currentSpread];

  if (!unlocked) {
    return (
      <section className="sectionShell cardShell centeredCard passwordGateCard">
        <p className="eyebrow">Private Card</p>
        <h1>{title}</h1>
        <p className="cardSubtext">
          Enter the password to unlock this message for <strong>{senior.name}</strong>.
        </p>

        <form onSubmit={onSubmit} className="passwordForm">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={`Enter ${senior.name}'s password`}
            required
            autoComplete="off"
          />
          <button type="submit" disabled={loading}>
            {loading ? "Unlocking..." : "Unlock Farewell Card"}
          </button>
        </form>

        {error ? <p className="errorText">{error}</p> : null}
      </section>
    );
  }

  return (
    <section className="sectionShell cardShell centeredCard">
      <p className="eyebrow">Unlocked</p>
      <h1>{title}</h1>
      <div className="flipbookShell">
        <div className="bookSpine" aria-hidden />
        <div className="bookShadowLayer bookShadowBack" aria-hidden />
        <div className="bookShadowLayer bookShadowMid" aria-hidden />

        <button
          type="button"
          aria-label="Previous page"
          className="pageNavZone pageNavLeft"
          onClick={goPrevPage}
          disabled={isFlipping || currentSpread === 0}
        />
        <button
          type="button"
          aria-label="Next page"
          className="pageNavZone pageNavRight"
          onClick={goNextPage}
          disabled={isFlipping}
        />

        <div className={`openBookSpread depthSurface ${isFlipping && flipDirection ? `isFlipping flap-${flipDirection}` : ""}`}>
          <div className="centerFold" aria-hidden />
          {isFlipping && flipDirection ? (
            <div className={`flapSheet flapSheet-${flipDirection}`} aria-hidden />
          ) : null}

          <div className="bookPagePane bookPageLeft">
            <div className="pageDecor pageDecorTop" aria-hidden>
              🌸 ⭐ 🎓
            </div>
            {activeSpread?.left}
          </div>

          <div className="bookPagePane bookPageRight">
            <div className="pageDecor pageDecorTop" aria-hidden>
              💐 💖 ✨
            </div>
            {activeSpread?.right}
          </div>

          <div className="flipProgress" aria-live="polite">
            Spread {currentSpread + 1} / {bookSpreads.length} · {activeSpread?.label}
          </div>
        </div>
      </div>

      <div className="flipControls" role="group" aria-label="Card page controls">
        <button type="button" className="ghostButton" onClick={goToNotePage} disabled={isFlipping}>
          Go to note page
        </button>
        <button
          type="button"
          className="ghostButton"
          onClick={goPrevPage}
          disabled={isFlipping || currentSpread === 0}
        >
          ◀ Previous
        </button>
        <button
          type="button"
          className="ghostButton"
          onClick={goNextPage}
          disabled={isFlipping}
        >
          Next ▶
        </button>
        <Link href="/last-page" className="ghostButton">
          Go to last page
        </Link>
      </div>
    </section>
  );
}
