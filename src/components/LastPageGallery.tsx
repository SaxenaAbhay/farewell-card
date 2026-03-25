"use client";

import { useState } from "react";
import Image from "next/image";

type LastPageGalleryProps = {
  pages: string[][];
};

export function LastPageGallery({ pages }: LastPageGalleryProps) {
  const [current, setCurrent] = useState(0);

  return (
    <section className="groupGalleryShell">
      <h2 className="groupGalleryTitle">Memories</h2>

      <div className="groupGalleryGrid">
        {pages[current].map((src, i) => (
          <div key={`${current}-${i}`} className="groupPhotoFrame">
            <Image
              src={src}
              alt={`Group memory ${current * pages[0].length + i + 1}`}
              width={600}
              height={450}
              className="groupPhoto"
              sizes="(max-width: 640px) 90vw, 45vw"
            />
          </div>
        ))}
      </div>

      <div className="groupGalleryNav" role="group" aria-label="Gallery page controls">
        <button
          type="button"
          className="ghostButton"
          onClick={() => setCurrent((p) => Math.max(0, p - 1))}
          disabled={current === 0}
        >
          ◀ Previous
        </button>
        <span className="groupGalleryCount">
          {current + 1} / {pages.length}
        </span>
        <button
          type="button"
          className="ghostButton"
          onClick={() => setCurrent((p) => Math.min(pages.length - 1, p + 1))}
          disabled={current === pages.length - 1}
        >
          Next ▶
        </button>
      </div>
    </section>
  );
}
