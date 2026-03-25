import Link from "next/link";
import { loadSeniorPhotoUrlsFromDisk } from "@/lib/repoImages";
import { LastPageGallery } from "@/components/LastPageGallery";

const IMAGES_PER_PAGE = 4;

export default function LastPage() {
  const groupPhotos = loadSeniorPhotoUrlsFromDisk("group");

  const pages: string[][] = [];
  for (let i = 0; i < groupPhotos.length; i += IMAGES_PER_PAGE) {
    pages.push(groupPhotos.slice(i, i + IMAGES_PER_PAGE));
  }

  return (
    <main className="lastCommonPageShell">
      {pages.length > 0 && <LastPageGallery pages={pages} />}

      <div className="lastPageActions">
        <Link href="/seniors" className="ghostButton">
          Back to Seniors
        </Link>
        <Link href="/" className="primaryButton">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
