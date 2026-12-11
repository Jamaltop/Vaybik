export type Locale = "ru" | "en" | "az";

export type ActivityCategory = "all" | "playstation" | "company";

export type ActivityIllustration =
  | "ps-vip"
  | "ps-standard"
  | "uno"
  | "mafia"
  | "lotto"
  | "connect4"
  | "crocodile"
  | "xbuzzer"
  | "domino"
  | "monopoly"
  | "chess"
  | "whoismostlikelyto"
  | "whoisit"
  | "truthordare"
  | "morskoyboy"
  | "moopokslingpok"
  | "krestikinoliki"
  | "howwelldoyouknowme"
  | "headbanfquesingword"
  | "guessaguess"
  | "findtheimposter"
  | "dontdoubdit"
  | "bottlecolormatching"
  | "danotodrugoe"
  | "dayotvet";

export interface ActivityItem {
  id: string;
  category: Exclude<ActivityCategory, "all">;
  badge: Record<Locale, string>;
  title: Record<Locale, string>;
  players: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  defaultImage?: string;
  illustration: ActivityIllustration;
  photoFilenameHint: string;
  matchTokens: string[];
}

export type GalleryCategory = "all" | "playstation" | "tabletop" | "lounge";

export interface GalleryItem {
  id: string;
  title: Record<Locale, string>;
  category: Exclude<GalleryCategory, "all">;
  zone: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
  aspect?: "wide" | "standard";
}

export interface StatItem {
  id: string;
  value: number | Record<Locale, string>;
  suffix: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  favoriteZone?: string;
  createdAt: string;
}

export interface ReviewInput {
  name: string;
  rating: number;
  comment: string;
  favoriteZone?: string;
}

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactSubmission extends ContactInput {
  id: string;
  submittedAt: string;
}

export interface TicTacToeScore {
  xWins: number;
  oWins: number;
  draws: number;
}

export interface MemoryBestScore {
  moves: number;
  seconds: number;
}
