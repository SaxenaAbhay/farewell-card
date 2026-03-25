import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { loadSeniorPhotoUrlsFromDisk } from "@/lib/repoImages";

export type SeniorProfile = {
  name: string;
  slug: string;
  cartoonUrl: string;
  photos: string[];
  note: string;
};

function loadNoteFromNotesDir(slug: string, fallback: string): string {
  const notePath = join(process.cwd(), "notes", slug, "note.txt");
  try {
    if (existsSync(notePath)) {
      return readFileSync(notePath, "utf8").trimEnd();
    }
  } catch {
    /* use fallback */
  }
  return fallback;
}

/** See `loadSeniorPhotoUrlsFromDisk` in `repoImages.ts` (images/ + public/images/, case-insensitive folder). */
function loadPhotosFromRepoImagesDir(folderName: string): string[] {
  return loadSeniorPhotoUrlsFromDisk(folderName);
}

const NEHA_NOTE_FALLBACK = `Dear Neha Didi,

It's truly hard to put into words how much you mean to all of us. Your kindness, warmth, and constant support have made every moment special. You've not just been a senior, but someone we could always look up to and rely on.

Your presence brought positivity and comfort, and your absence will definitely leave a little emptiness behind. But we're so proud of you and excited for everything that lies ahead in your journey.

Thank you for the memories, the guidance, and the smiles you've given us. You will always be remembered, missed, and cherished.

Wishing you endless success, happiness, and all the beautiful things life has to offer 💫

With lots of love,
Khushi Jha`;

type SeniorProfileWithPassword = SeniorProfile & {
  password: string;
};

const seniorsWithSecrets: SeniorProfileWithPassword[] = [
  {
    name: "Arunima Didi",
    slug: "arunima",
    password: "Crimson",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Arunima&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Arunima"),
    note: loadNoteFromNotesDir(
      "arunima",
      "Dear Arunima, this is a placeholder note for now. Thank you for your warmth, leadership, and all the kind support you shared with everyone around you.",
    ),
  },
  {
    name: "Atrayee Didi",
    slug: "atrayee",
    password: "Violet",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Atrayee&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Atrayee"),
    note: loadNoteFromNotesDir(
      "atrayee",
      "Dear Atrayee, this is a placeholder note for now. Your positive spirit and consistency have inspired everyone and made every day more meaningful.",
    ),
  },
  {
    name: "Kaushiki Didi",
    slug: "kaushiki",
    password: "Coral",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Kaushiki&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Kaushiki"),
    note: loadNoteFromNotesDir(
      "kaushiki",
      "Dear Kaushiki, this is a placeholder note for now. Your dedication and calm confidence have always made difficult things feel possible.",
    ),
  },
  {
    name: "Disha Didi",
    slug: "disha",
    password: "Amber",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Disha&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Disha"),
    note: loadNoteFromNotesDir(
      "disha",
      "Dear Disha, this is a placeholder note for now. Your creativity and thoughtful nature brought so much energy to every team and memory.",
    ),
  },
  {
    name: "Parul Didi",
    slug: "parul",
    password: "Teal",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Parul&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Parul"),
    note: loadNoteFromNotesDir(
      "parul",
      "Dear Parul, this is a placeholder note for now. Thank you for being dependable, encouraging, and for lifting everyone up with your presence.",
    ),
  },
  {
    name: "Gaurisha Didi",
    slug: "gaurisha",
    password: "Indigo",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Gaurisha&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Gaurisha"),
    note: loadNoteFromNotesDir(
      "gaurisha",
      "Dear Gaurisha, this is a placeholder note for now. Your friendly smile and genuine support made our journey brighter and unforgettable.",
    ),
  },
  {
    name: "Pooja Didi",
    slug: "pooja",
    password: "Scarlet",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Pooja&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Pooja"),
    note: loadNoteFromNotesDir(
      "pooja",
      "Dear Pooja Didi, this is a placeholder note for now. Your kindness and determination have been a steady source of motivation for everyone.",
    ),
  },
  {
    name: "Nikhat Didi",
    slug: "nikhat",
    password: "Maroon",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Nikhat&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Nikhat"),
    note: loadNoteFromNotesDir(
      "nikhat",
      "Dear Nikhat, this is a placeholder note for now. Your thoughtful words and graceful attitude have left a lasting impact on all of us.",
    ),
  },
  {
    name: "Neha Didi",
    slug: "neha",
    password: "Golden",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Neha&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Neha"),
    note: loadNoteFromNotesDir("neha", NEHA_NOTE_FALLBACK),
  },
  {
    name: "Tejas Bhaiya",
    slug: "tejas",
    password: "Silver",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Tejas&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Tejas"),
    note: loadNoteFromNotesDir(
      "tejas",
      "Dear Tejas, this is a placeholder note for now. Your confidence and support have inspired us to keep growing and aiming higher.",
    ),
  },
  {
    name: "Ravi Bhaiya",
    slug: "ravi",
    password: "Emerald",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Ravi&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Ravi"),
    note: loadNoteFromNotesDir(
      "ravi",
      "Dear Ravi, this is a placeholder note for now. Thank you for your guidance, humor, and consistency throughout this memorable journey.",
    ),
  },
  {
    name: "Liwash Bhaiya",
    slug: "liwash",
    password: "Azure",
    cartoonUrl:
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Liwash&backgroundColor=b6e3f4,c0aede,d1d4f9&skinColor=f2d3b1",
    photos: loadPhotosFromRepoImagesDir("Liwash"),
    note: loadNoteFromNotesDir(
      "liwash",
      "Dear Liwash, this is a placeholder note for now. Your hard work and uplifting nature have made a genuine difference in all our lives.",
    ),
  },
];

export const seniors: SeniorProfile[] = seniorsWithSecrets.map(({ password, ...profile }) => {
  void password;
  return profile;
});

export function getSeniorBySlug(slug: string): SeniorProfile | undefined {
  return seniors.find((senior) => senior.slug === slug);
}

export function verifySeniorPassword(slug: string, password: string): boolean {
  const senior = seniorsWithSecrets.find((item) => item.slug === slug);
  if (!senior) {
    return false;
  }

  return senior.password === password;
}
