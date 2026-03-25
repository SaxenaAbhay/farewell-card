import Link from "next/link";
import Image from "next/image";
import { seniors } from "@/lib/seniors";

export function SeniorGrid() {
  return (
    <section className="sectionShell depthSurface">
      <div className="sectionHeading">
        <p className="eyebrow">Our Amazing Seniors</p>
        <h1>Choose a name to open a personal farewell card</h1>
      </div>

      <div className="seniorGrid">
        {seniors.map((senior) => (
          <Link key={senior.slug} href={`/seniors/${senior.slug}`} className="seniorCard depthLift">
            <div className="avatarWrap">
              <Image
                src={senior.cartoonUrl}
                alt={`${senior.name} cartoon`}
                className="seniorAvatar"
                width={320}
                height={320}
                sizes="(max-width: 768px) 40vw, 200px"
              />
              <span className="smileOverlay" aria-hidden>😊</span>
            </div>
            <h2>{senior.name}</h2>
            <p>Tap to unlock card</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
