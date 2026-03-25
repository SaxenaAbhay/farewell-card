import Link from "next/link";
import { SeniorGrid } from "@/components/SeniorGrid";

export default function SeniorsPage() {
  return (
    <main className="pageShell">
      <nav className="topNav">
        <Link href="/" className="ghostButton">
          Back to Home
        </Link>
      </nav>
      <SeniorGrid />
    </main>
  );
}
