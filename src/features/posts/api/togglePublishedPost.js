import { protectedApiCall } from "../../../api/protectedApiCall";

export async function togglePublishedPost(postId, accessToken, setAccessToken) {
  const response = await protectedApiCall(
    `${import.meta.env.VITE_API_URL}/posts/${postId}/publish`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { Authorization: `Bearer ${accessToken}` },
    },
    setAccessToken,
  );

  if (response.error) {
    throw new Error("Something went wrong.");
  }
}
