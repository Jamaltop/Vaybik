"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageSquarePlus, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SectionReveal } from "@/components/ui/section-reveal";
import { useLanguage } from "@/context/language-context";
import { ReviewsService } from "@/services/reviews-service";
import { cn } from "@/shared/lib/cn";
import type { Review } from "@/types/vaybik";

function formatReviewDate(isoDate: string, locale: string): string {
  try {
    const localeTag =
      locale === "ru" ? "ru-RU" : locale === "az" ? "az-AZ" : "en-US";
    return new Intl.DateTimeFormat(localeTag, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return "Recent";
  }
}

export function ReviewsSection() {
  const { locale, t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [favoriteZone, setFavoriteZone] = useState<string>(
    t.reviews.zoneOptions[0],
  );
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    rating?: string;
    comment?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFavoriteZone(t.reviews.zoneOptions[0]);
  }, [t.reviews.zoneOptions]);

  useEffect(() => {
    let mounted = true;
    ReviewsService.getAll().then((loaded) => {
      if (mounted) {
        setReviews(loaded);
        setIsLoaded(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const averageRating = ReviewsService.calculateAverage(reviews);
  const activeStarValue = hoverRating ?? rating;

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) {
      nextErrors.name = t.reviews.errName;
    }
    if (rating < 1 || rating > 5) {
      nextErrors.rating = t.reviews.errRating;
    }
    if (comment.trim().length < 10) {
      nextErrors.comment = t.reviews.errComment;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const created = await ReviewsService.create({
        name,
        rating,
        comment,
        favoriteZone,
      });
      setReviews((prev) => [created, ...prev]);
      setName("");
      setRating(5);
      setComment("");
      setErrors({});
      toast.success(t.reviews.toastSuccess);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="relative scroll-mt-24 py-14 sm:py-20 lg:py-28"
    >
      <div className="container">
        <SectionReveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8D6847] uppercase">
                <span className="h-px w-8 bg-[#B08968]" />
                {t.reviews.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231A13] sm:text-5xl">
                {t.reviews.headingMain}{" "}
                <span className="vaybik-text-gradient">
                  {t.reviews.headingAccent}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
                {t.reviews.lead}
              </p>
            </div>
          </div>
        </SectionReveal>

        <div className="mt-8 grid min-w-0 items-start gap-6 sm:gap-8 lg:mt-12 lg:grid-cols-12">
          {/* Left Column: Average Summary + Review Submission Form */}
          <SectionReveal
            className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-5"
            delay={0.08}
          >
            {/* Average Rating Card */}
            <div className="vaybik-card min-w-0 rounded-3xl p-4 sm:p-6">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#8D6847] uppercase">
                    {t.reviews.overall}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className="font-display text-5xl font-extrabold text-[#231A13] tabular-nums">
                      {isLoaded ? averageRating.toFixed(1) : "5.0"}
                    </span>
                    <span className="font-mono text-sm text-[#7A6554]">
                      / 5.0
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#7A6554]">
                    {t.reviews.basedOn}{" "}
                    <strong className="text-[#231A13]">{reviews.length}</strong>{" "}
                    {t.reviews.verifiedLabel}
                  </p>
                </div>

                {/* Strict Black/Burgundy/Ivory Stars */}
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <div
                    role="img"
                    className="flex items-center gap-1"
                    aria-label={`Average rating ${averageRating} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const filled = star <= Math.round(averageRating);
                      return (
                        <Star
                          key={star}
                          className={cn(
                            "h-5 w-5",
                            filled
                              ? "fill-[#B08968] text-[#B08968]"
                              : "fill-transparent text-[#D7C6B4]",
                          )}
                        />
                      );
                    })}
                  </div>
                  <span className="rounded-full border border-[#B08968]/35 bg-[#F2E9DE] px-2.5 py-0.5 font-mono text-[10px] text-[#5D4B3D] uppercase">
                    {t.reviews.topBadge}
                  </span>
                </div>
              </div>

              {/* Rating Distribution Bars */}
              <div className="mt-5 space-y-2 border-t border-[#B08968]/20 pt-4">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = reviews.filter((r) => r.rating === star).length;
                  const pct =
                    reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                  return (
                    <div
                      key={star}
                      className="flex items-center gap-3 text-xs text-[#7A6554]"
                    >
                      <span className="w-8 font-mono tabular-nums">
                        {star} ★
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F2E9DE]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8D6847] to-[#C8A882] transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-6 text-right font-mono tabular-nums">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Leave a Review Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="vaybik-card min-w-0 rounded-3xl p-4 sm:p-7"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B08968]/35 bg-[#F2E9DE] text-[#8D6847]">
                  <MessageSquarePlus className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#231A13]">
                    {t.reviews.formTitle}
                  </h3>
                  <p className="text-xs text-[#7A6554]">{t.reviews.formSub}</p>
                </div>
              </div>

              {/* Name */}
              <div className="mt-5">
                <label
                  htmlFor="review-name"
                  className="block text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase"
                >
                  {t.reviews.nameLabel}
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder={t.reviews.namePlaceholder}
                  maxLength={50}
                  className="mt-2 w-full rounded-xl border border-[#B08968]/35 bg-white px-4 py-3 text-sm text-[#231A13] placeholder:text-[#7A6554] focus:border-[#8D6847] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#FF6B93]">{errors.name}</p>
                )}
              </div>

              {/* Interactive Star Rating */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase">
                    {t.reviews.ratingLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[#8D6847]">
                    {
                      (t.reviews.ratingLabels as Record<number, string>)[
                        activeStarValue
                      ]
                    }
                  </span>
                </div>
                <fieldset
                  className="mt-2 flex items-center gap-2 border-0 p-0"
                  onMouseLeave={() => setHoverRating(null)}
                >
                  <legend className="sr-only">{t.reviews.ratingLabel}</legend>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= activeStarValue;
                    return (
                      <button
                        key={star}
                        type="button"
                        aria-pressed={rating === star}
                        aria-label={`${t.reviews.ratingLabel}: ${star}/5`}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => setRating(star)}
                        className="rounded-lg p-1.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D6847] cursor-pointer"
                      >
                        <Star
                          className={cn(
                            "h-7 w-7 transition-colors",
                            active
                              ? "fill-[#B08968] text-[#B08968]"
                              : "fill-transparent text-[#D7C6B4]",
                          )}
                        />
                      </button>
                    );
                  })}
                </fieldset>
                {errors.rating && (
                  <p className="mt-1 text-xs text-[#FF6B93]">{errors.rating}</p>
                )}
              </div>

              {/* Favorite Zone */}
              <div className="mt-5">
                <label
                  htmlFor="review-zone"
                  className="block text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase"
                >
                  {t.reviews.zoneLabel}
                </label>
                <select
                  id="review-zone"
                  value={favoriteZone}
                  onChange={(e) => setFavoriteZone(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#B08968]/35 bg-white px-4 py-3 text-sm text-[#231A13] focus:border-[#8D6847] focus:outline-none"
                >
                  {t.reviews.zoneOptions.map((z) => (
                    <option key={z} value={z} className="bg-white">
                      {z}
                    </option>
                  ))}
                </select>
              </div>

              {/* Review Text */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase"
                  >
                    {t.reviews.commentLabel}
                  </label>
                  <span className="font-mono text-[10px] text-[#7A6554]">
                    {comment.length}/400
                  </span>
                </div>
                <textarea
                  id="review-comment"
                  rows={4}
                  value={comment}
                  maxLength={400}
                  onChange={(e) => {
                    setComment(e.target.value);
                    if (errors.comment)
                      setErrors((p) => ({ ...p, comment: undefined }));
                  }}
                  placeholder={t.reviews.commentPlaceholder}
                  className="mt-2 w-full resize-none rounded-xl border border-[#B08968]/35 bg-white px-4 py-3 text-sm text-[#231A13] placeholder:text-[#7A6554] focus:border-[#8D6847] focus:outline-none"
                />
                {errors.comment && (
                  <p className="mt-1.5 text-xs text-[#FF6B93]">
                    {errors.comment}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#B08968] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_8px_24px_-6px_rgba(141,104,71,0.38)] transition-all hover:scale-[1.01] hover:bg-[#8D6847] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? t.reviews.submittingBtn : t.reviews.submitBtn}
              </button>
            </form>
          </SectionReveal>

          {/* Right Column: Live Reviews Feed */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
            <AnimatePresence initial={false}>
              {reviews.map((rev) => {
                const initials = rev.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <motion.article
                    key={rev.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    className="vaybik-card flex min-w-0 flex-col justify-between rounded-3xl p-4 transition-all duration-300 hover:border-[#8D6847]/65 sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B08968]/50 bg-gradient-to-br from-[#8D6847] to-[#B08968] font-display text-xs font-bold text-white">
                            {initials || "VB"}
                          </div>
                          <div>
                            <h4 className="break-words font-display text-base font-bold text-[#231A13]">
                              {rev.name}
                            </h4>
                            <p className="font-mono text-[10px] text-[#7A6554]">
                              {formatReviewDate(rev.createdAt, locale)}
                            </p>
                          </div>
                        </div>

                        <Quote className="h-5 w-5 shrink-0 text-[#8D6847]/60" />
                      </div>

                      <div className="mt-4 flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={cn(
                              "h-4 w-4",
                              star <= rev.rating
                                ? "fill-[#B08968] text-[#B08968]"
                                : "fill-transparent text-[#D7C6B4]",
                            )}
                          />
                        ))}
                      </div>

                      <p className="mt-3 break-words text-sm leading-relaxed text-[#5D4B3D]">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    {rev.favoriteZone && (
                      <div className="mt-5 border-t border-[#B08968]/20 pt-3">
                        <span className="inline-block max-w-full break-words rounded-full border border-[#B08968]/40 bg-[#F2E9DE] px-3 py-1 font-mono text-[10px] text-[#5D4B3D] uppercase">
                          {rev.favoriteZone}
                        </span>
                      </div>
                    )}
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
