import { protectedApiCall } from "../../../api/protectedApiCall";

export async function createPost(formContent, accessToken, setAccessToken) {
  return await protectedApiCall(
    `${import.meta.env.VITE_API_URL}/posts`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-type": "application/json",
      },
      body: JSON.stringify(formContent),
    },
    setAccessToken,
  );
}
