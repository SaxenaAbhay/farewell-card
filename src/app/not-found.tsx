import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pageShell">
      <section className="sectionShell cardShell">
        <p className="eyebrow">404</p>
        <h1>Card not found</h1>
        <p className="cardSubtext">The senior card you are looking for does not exist.</p>
        <Link href="/seniors" className="primaryButton">
          Go to Seniors Gallery
        </Link>
      </section>
    </main>
  );
}
