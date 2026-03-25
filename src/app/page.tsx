import Link from "next/link";

export default function Home() {
  return (
    <main className="homeShell">
      <div className="depthLayer depthLayerBack" aria-hidden />
      <div className="depthLayer depthLayerMid" aria-hidden />
      <div className="heroBlob heroBlobOne" aria-hidden />
      <div className="heroBlob heroBlobTwo" aria-hidden />

      <section className="heroCard depthSurface depthLift">
        <p className="eyebrow">For Our Amazing Seniors</p>
        <h1>Happy Farewell</h1>
        <p>
          As we bid farewell to our beloved seniors, we celebrate not just the time spent together,
          but the memories, laughter, and guidance they have gifted us. Your journey has inspired
          us, your presence has shaped us, and your legacy will always remain a part of who we are.
        </p>
        <p>
          Though you move on to new beginnings, you will always have a home here.
        </p>
        <Link href="/seniors" className="primaryButton">
          Open Farewell Gallery
        </Link>
      </section>
    </main>
  );
}
