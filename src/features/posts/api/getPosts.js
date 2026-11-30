import { protectedApiCall } from "../../../api/protectedApiCall";

export async function getPosts(accessToken, setAccessToken) {
  try {
    const postData = await protectedApiCall(
      `${import.meta.env.VITE_API_URL}/posts/admin`,
      {
        method: "GET",
        credentials: "include",
        headers: { Authorization: `Bearer ${accessToken}` },
      },
      setAccessToken,
    );

    return postData.data.posts;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
