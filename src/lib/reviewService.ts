import { supabase } from "./supabaseClient.ts";

export interface Review {
  id: string;
  user_id: string;
  rating: number;
  title: string;
  comment: string;
  review_type: string;
  verified_guest: boolean;
  helpful_count: number;
  created_at: string;
  updated_at: string;
  user?: {
    first_name: string;
    last_name: string;
    email: string;
  };
}

export const reviewService = {
  // Get all reviews with user information
  async getReviews(reviewType: string = "resort") {
    const { data, error } = await supabase
      .from("reviews")
      .select(
        `
        *,
        user:users(first_name, last_name, email)
      `
      )
      .eq("review_type", reviewType)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching reviews:", error);
      return [];
    }

    return data || [];
  },

  // Get average rating
  async getAverageRating(reviewType: string = "resort") {
    const { data, error } = await supabase
      .from("reviews")
      .select("rating")
      .eq("review_type", reviewType);

    if (error || !data || data.length === 0) {
      return 0;
    }

    const average =
      data.reduce((sum, review) => sum + review.rating, 0) / data.length;
    return Math.round(average * 10) / 10; // Round to 1 decimal place
  },

  // Get rating distribution
  async getRatingDistribution(reviewType: string = "resort") {
    const { data, error } = await supabase
      .from("reviews")
      .select("rating")
      .eq("review_type", reviewType);

    if (error || !data) {
      return { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    }

    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    data.forEach((review) => {
      distribution[review.rating as keyof typeof distribution]++;
    });

    return distribution;
  },

  // Create a new review
  async createReview(
    userId: string,
    rating: number,
    title: string,
    comment: string,
    reviewType: string = "resort"
  ) {
    const { data, error } = await supabase
      .from("reviews")
      .insert({
        user_id: userId,
        rating,
        title,
        comment,
        review_type: reviewType,
        verified_guest: true,
      })
      .select();

    if (error) {
      console.error("Error creating review:", error);
      throw error;
    }

    return data?.[0];
  },

  // Update a review
  async updateReview(
    reviewId: string,
    rating: number,
    title: string,
    comment: string
  ) {
    const { data, error } = await supabase
      .from("reviews")
      .update({
        rating,
        title,
        comment,
        updated_at: new Date().toISOString(),
      })
      .eq("id", reviewId)
      .select();

    if (error) {
      console.error("Error updating review:", error);
      throw error;
    }

    return data?.[0];
  },

  // Delete a review
  async deleteReview(reviewId: string) {
    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", reviewId);

    if (error) {
      console.error("Error deleting review:", error);
      throw error;
    }

    return true;
  },

  // Mark review as helpful
  async markHelpful(reviewId: string) {
    const { data: current } = await supabase
      .from("reviews")
      .select("helpful_count")
      .eq("id", reviewId)
      .single();

    const newCount = (current?.helpful_count || 0) + 1;

    const { data, error } = await supabase
      .from("reviews")
      .update({
        helpful_count: newCount,
      })
      .eq("id", reviewId)
      .select();

    if (error) {
      console.error("Error marking review as helpful:", error);
      throw error;
    }

    return data?.[0];
  },
};
