import { protectedApiCall } from "../../../api/protectedApiCall";

export async function deletePost(postId, accessToken, setAccessToken) {
  await protectedApiCall(`${import.meta.env.VITE_API_URL}/posts/111`, {
    method: "DELETE",
    credentials: "include",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    setAccessToken,
  });
}
