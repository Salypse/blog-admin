import { refreshAccessToken } from "../features/auth/api/refreshAccessToken";

export async function protectedApiCall(url, options, context) {
  let newAccessToken;

  // Call url with given options
  let response = await fetch(url, options);

  if (!response.ok) {
    const errorData = await response.json();
    // Validation error
    if (response.status === 400) {
      return errorData.error;
    } else if (response.status === 401) {
      // expired token error
      if (errorData.error.code === "TOKEN_EXPIRED") {
        try {
          // Try to get new accessToken
          newAccessToken = await refreshAccessToken();

          context.setAccessToken(newAccessToken);
        } catch (error) {
          if (error.status === 401) {
            // Refresh token invalid or expired
            context.setAccessToken(null);
            window.location.href = "/login";
            return;
          } else {
            throw error;
          }
        }

        const retryOptions = {
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${newAccessToken}`,
          },
        };

        // Try to call url with updated accessToken
        response = await fetch(url, retryOptions);
        if (!response.ok) {
          const errorData = await response.json();
          if (response.status === 400) {
            return errorData.error;
          } else {
            const error = new Error(errorData.error.message);
            error.status = response.status;
            error.code = errorData.error.code;
            throw error;
          }
        }
      } else {
        // Unauthorized/Invalid token error
        context.setAccessToken(null);
        window.location.href = "/login";
        return;
      }
    } else {
      const error = new Error(errorData.error.message);
      error.status = response.status;
      error.code = errorData.error.code;
      throw error;
    }
  }
  // Successful API call
  if (response.status == 204) {
    return null;
  } else return await response.json();
}
