import { supabase } from "./supabaseClient";

/**
 * Upload a profile picture to Supabase storage
 * @param file - The image file to upload
 * @param userId - The user's ID
 * @returns The public URL of the uploaded image
 */
export async function uploadProfilePicture(
  file: File,
  userId: string
): Promise<string> {
  try {
    // Validate file
    if (!file) {
      throw new Error("No file provided");
    }

    // Check file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new Error("File size must be less than 5MB");
    }

    // Check file type
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      throw new Error("Invalid file type. Please upload JPEG, PNG, WebP, or GIF");
    }

    // Create a unique filename
    const fileExtension = file.name.split(".").pop();
    const fileName = `${userId}-${Date.now()}.${fileExtension}`;
    const filePath = `profile-pictures/${userId}/${fileName}`;

    // Upload to Supabase storage
    const { data, error: uploadError } = await supabase.storage
      .from("user-avatars")
      .upload(filePath, file, {
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      throw new Error(uploadError.message);
    }

    // Get public URL
    const { data: publicData } = supabase.storage
      .from("user-avatars")
      .getPublicUrl(data.path);

    const publicUrl = publicData.publicUrl;

    // Update user profile with avatar URL in the database
    const { error: updateError } = await supabase
      .from("user_profiles")
      .update({ avatar_url: publicUrl })
      .eq("user_id", userId);

    if (updateError) {
      console.error("Database update error:", updateError);
      throw new Error("Failed to update profile picture");
    }

    return publicUrl;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload profile picture";
    console.error("Profile picture upload error:", message);
    throw error;
  }
}

/**
 * Delete a profile picture from storage
 * @param filePath - The path of the file to delete
 */
export async function deleteProfilePicture(filePath: string): Promise<void> {
  try {
    const { error } = await supabase.storage
      .from("user-avatars")
      .remove([filePath]);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete profile picture";
    console.error("Profile picture delete error:", message);
    throw error;
  }
}
