import { protectedApiCall } from "../../../api/protectedApiCall";

export async function getPostData(postId, accessToken, setAccessToken) {
  const data = await protectedApiCall(
    `${import.meta.env.VITE_API_URL}/posts/admin/${postId}`,
    { method: "GET", credentials: "include", headers: { authorization: `Bearer ${accessToken}` } },
    setAccessToken,
  );

  return data.data.post;
}
