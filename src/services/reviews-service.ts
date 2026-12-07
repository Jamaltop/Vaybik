import { INITIAL_REVIEWS } from "@/config/site";
import type { Review, ReviewInput } from "@/types/vaybik";

const STORAGE_KEY = "vaybik_reviews_v1";

/**
 * ReviewsService provides a clean persistence boundary.
 * Currently backed by localStorage for seamless client-side persistence.
 * To connect a real backend/database later, replace the storage calls
 * inside `getAll`, `create`, and `resetToSeed` with fetch requests
 * (e.g., `fetch('/api/reviews')`).
 */
export const ReviewsService = {
  async getAll(): Promise<Review[]> {
    if (typeof window === "undefined") {
      return INITIAL_REVIEWS;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(INITIAL_REVIEWS),
        );
        return INITIAL_REVIEWS;
      }

      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return INITIAL_REVIEWS;
      }

      return parsed.filter(
        (item): item is Review =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as Review).id === "string" &&
          typeof (item as Review).name === "string" &&
          typeof (item as Review).rating === "number" &&
          typeof (item as Review).comment === "string",
      );
    } catch {
      return INITIAL_REVIEWS;
    }
  },

  async create(input: ReviewInput): Promise<Review> {
    const newReview: Review = {
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: input.name.trim(),
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      comment: input.comment.trim(),
      favoriteZone: input.favoriteZone?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const existing = await this.getAll();
    const updated = [newReview, ...existing];

    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore quota errors cleanly while returning the newly created review
      }
    }

    return newReview;
  },

  calculateAverage(reviews: Review[]): number {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / reviews.length).toFixed(1));
  },
};
