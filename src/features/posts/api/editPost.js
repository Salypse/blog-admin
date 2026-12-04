import { protectedApiCall } from "../../../api/protectedApiCall";

export async function editPost(postId, formContent, accessToken, setAccessToken) {
  return await protectedApiCall(
    `${import.meta.env.VITE_API_URL}/posts/${postId}`,
    {
      method: "PUT",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-type": "application/json" },
      body: JSON.stringify(formContent),
    },
    setAccessToken,
  );
}
