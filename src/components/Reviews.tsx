import { useState, useEffect } from "react";
import { Star, MessageCircle, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { reviewService, type Review } from "../lib/reviewService";

const Reviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingDistribution, setRatingDistribution] = useState({
    5: 0,
    4: 0,
    3: 0,
    2: 0,
    1: 0,
  });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(2);
  const [formData, setFormData] = useState({
    rating: 5,
    title: "",
    comment: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const [reviewsData, avgRating, distribution] = await Promise.all([
        reviewService.getReviews("resort"),
        reviewService.getAverageRating("resort"),
        reviewService.getRatingDistribution("resort"),
      ]);

      setReviews(reviewsData);
      setAverageRating(avgRating);
      setRatingDistribution(distribution);
    } catch (err) {
      console.error("Error loading reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      setError("Please log in to submit a review");
      return;
    }

    if (!formData.title.trim() || !formData.comment.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setSubmitting(true);
    try {
      await reviewService.createReview(
        user.id,
        formData.rating,
        formData.title,
        formData.comment
      );

      setSuccess("Review submitted successfully!");
      setFormData({ rating: 5, title: "", comment: "" });
      setShowForm(false);

      // Reload reviews
      setTimeout(() => {
        loadReviews();
        setSuccess("");
      }, 2000);
    } catch (err) {
      setError("Failed to submit review. Please try again.");
      console.error("Error submitting review:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const RatingStars = ({ rating, interactive = false, onRate = null }: any) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => interactive && onRate?.(star)}
          className={`${interactive ? "cursor-pointer hover:scale-110" : "cursor-default"} transition-transform`}
        >
          <Star
            className={`w-4 h-4 ${
              star <= rating
                ? "fill-accent text-accent"
                : "text-muted-foreground"
            }`}
          />
        </button>
      ))}
    </div>
  );

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-accent text-sm tracking-[0.2em] uppercase mb-3">
              Guest Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-semibold mb-6">
              What Our Guests Say
            </h2>
            <p className="text-muted-foreground text-lg">
              Read honest reviews from our valued guests
            </p>
          </div>

          {/* Rating Overview */}
          <div className="bg-card border border-border rounded-lg p-8 lg:p-12 mb-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Average Rating */}
              <div className="flex flex-col items-center justify-center">
                <div className="text-5xl lg:text-6xl font-bold text-accent mb-3">
                  {averageRating.toFixed(1)}
                </div>
                <RatingStars rating={Math.round(averageRating)} />
                <p className="text-muted-foreground mt-4">
                  Based on {reviews.length} reviews
                </p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-4">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-4">
                    <div className="flex items-center gap-2 w-16">
                      <span className="text-sm font-medium">{rating}</span>
                      <Star className="w-4 h-4 fill-accent text-accent" />
                    </div>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent transition-all"
                        style={{
                          width:
                            reviews.length > 0
                              ? `${(ratingDistribution[rating as keyof typeof ratingDistribution] / reviews.length) * 100}%`
                              : "0%",
                        }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {ratingDistribution[rating as keyof typeof ratingDistribution]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            {user && !showForm && (
              <div className="mt-8 pt-8 border-t border-border">
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full px-6 py-3 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all"
                >
                  <MessageCircle className="inline-block mr-2 h-4 w-4" />
                  Share Your Experience
                </button>
              </div>
            )}

            {!user && !showForm && (
              <div className="mt-8 pt-8 border-t border-border text-center">
                <p className="text-muted-foreground mb-4">
                  Sign in to share your review
                </p>
              </div>
            )}
          </div>

          {/* Review Form */}
          {user && showForm && (
            <div className="bg-card border border-border rounded-lg p-8 mb-12 animate-fade-in">
              <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
                Share Your Review
              </h3>

              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-md mb-6">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-accent/10 border border-accent text-accent px-4 py-3 rounded-md mb-6">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Rating
                  </label>
                  <RatingStars
                    rating={formData.rating}
                    interactive={true}
                    onRate={(rating: number) =>
                      setFormData({ ...formData, rating })
                    }
                  />
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="Summary of your experience"
                    className="w-full px-4 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Comment
                  </label>
                  <textarea
                    value={formData.comment}
                    onChange={(e) =>
                      setFormData({ ...formData, comment: e.target.value })
                    }
                    placeholder="Tell us about your experience..."
                    rows={5}
                    className="w-full px-4 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-6 py-3 bg-muted text-foreground font-medium rounded-md hover:bg-muted/80 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reviews List */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading reviews...</p>
            </div>
          ) : reviews.length > 0 ? (
            <>
              <div className="space-y-6">
                {reviews.slice(0, displayCount).map((review) => (
                  <div
                    key={review.id}
                    className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
                  >
                    {/* Review Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 text-accent">
                          <User className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">
                            {review.user?.first_name} {review.user?.last_name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(review.created_at)}
                          </p>
                        </div>
                      </div>
                      {review.verified_guest && (
                        <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                          Verified Guest
                        </span>
                      )}
                    </div>

                    {/* Rating and Title */}
                    <div className="mb-4">
                      <RatingStars rating={review.rating} />
                      <h4 className="font-semibold text-foreground mt-2">
                        {review.title}
                      </h4>
                    </div>

                    {/* Comment */}
                    <p className="text-muted-foreground leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>

              {/* See More Button */}
              {displayCount < reviews.length && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setDisplayCount(displayCount + 3)}
                    className="px-8 py-3 bg-accent/10 text-accent font-medium rounded-md hover:bg-accent/20 transition-all border border-accent/30"
                  >
                    See More Reviews ({reviews.length - displayCount} more)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12 bg-card border border-border rounded-lg">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No reviews yet. Be the first to share your experience!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
