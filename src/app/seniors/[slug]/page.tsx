import Link from "next/link";
import { notFound } from "next/navigation";
import { FarewellCardGate } from "@/components/FarewellCardGate";
import { getSeniorBySlug } from "@/lib/seniors";

type SeniorCardPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function SeniorCardPage({ params }: SeniorCardPageProps) {
  const { slug } = await params;
  const senior = getSeniorBySlug(slug);

  if (!senior) {
    notFound();
  }

  return (
    <main className="pageShell seniorCardPage">
      <span className="ribbon r1" aria-hidden>🎀</span>
      <span className="ribbon r2" aria-hidden>🎀</span>
      <span className="ribbon r3" aria-hidden>🎀</span>
      <span className="ribbon r4" aria-hidden>🎀</span>
      <span className="ribbon r5" aria-hidden>🎀</span>
      <span className="ribbon r6" aria-hidden>🎀</span>
      <span className="ribbon r7" aria-hidden>🎀</span>
      <span className="ribbon r8" aria-hidden>🎀</span>
      <span className="ribbon r9" aria-hidden>🎀</span>
      <span className="ribbon r10" aria-hidden>🎀</span>
      <span className="ribbon r11" aria-hidden>🎀</span>
      <span className="ribbon r12" aria-hidden>🎀</span>
      <span className="ribbon r13" aria-hidden>🎀</span>
      <span className="ribbon r14" aria-hidden>🎀</span>
      <span className="ribbon r15" aria-hidden>🎀</span>
      <span className="ribbon r16" aria-hidden>🎀</span>
      <span className="ribbon r17" aria-hidden>🎀</span>
      <span className="ribbon r18" aria-hidden>🎀</span>
      <span className="ribbon r19" aria-hidden>🎀</span>
      <span className="ribbon r20" aria-hidden>🎀</span>
      <span className="ribbon r21" aria-hidden>🎀</span>
      <span className="ribbon r22" aria-hidden>🎀</span>
      <span className="ribbon r23" aria-hidden>🎀</span>
      <span className="ribbon r24" aria-hidden>🎀</span>
      <span className="ribbon r25" aria-hidden>🎀</span>
      <span className="ribbon r26" aria-hidden>🎀</span>
      <span className="ribbon r27" aria-hidden>🎀</span>
      <span className="ribbon r28" aria-hidden>🎀</span>
      <span className="ribbon r29" aria-hidden>🎀</span>
      <span className="ribbon r30" aria-hidden>🎀</span>
      <span className="ribbon r31" aria-hidden>🎀</span>
      <span className="ribbon r32" aria-hidden>🎀</span>
      <span className="ribbon r33" aria-hidden>🎀</span>
      <span className="ribbon r34" aria-hidden>🎀</span>
      <span className="ribbon r35" aria-hidden>🎀</span>
      <span className="ribbon r36" aria-hidden>🎀</span>
      <span className="ribbon r37" aria-hidden>🎀</span>
      <span className="ribbon r38" aria-hidden>🎀</span>
      <span className="ribbon r39" aria-hidden>🎀</span>
      <span className="ribbon r40" aria-hidden>🎀</span>
      <nav className="topNav">
        <Link href="/seniors" className="ghostButton">
          Back to Seniors
        </Link>
      </nav>
      <FarewellCardGate senior={senior} />
    </main>
  );
}
