"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getReviewForOwner, setReviewStatus } from "@/lib/reviews";

/** Publish or hide a review from the owner's private link. */
export async function updateReviewStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const token = String(formData.get("token") ?? "");
  const status = formData.get("status");
  if (status !== "published" && status !== "hidden") return;

  const review = await getReviewForOwner(id, token);
  if (!review) return;

  await setReviewStatus(review, status);
  revalidatePath("/");
  revalidatePath("/reviews");
  redirect(
    `/reviews/manage?id=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}&done=${status}`
  );
}
