import { useContext, useEffect, useState, useCallback } from "react";
import { useParams } from "react-router";
import { getPostData } from "../api/getPostData";
import { AuthContext } from "../../../components/Layouts/AuthContext";
import ErrorMessage from "../../../components/Errors/ErrorMessage/ErrorMessage";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import PostDetails from "../components/PostDetails";

function PostDetailsPage() {
  const { id } = useParams();

  const [post, setPost] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [requestError, setRequestError] = useState(false);

  const { accessToken, setAccessToken } = useContext(AuthContext);

  const setPostData = useCallback(async () => {
    setIsLoading(true);
    setRequestError(false);

    try {
      const postData = await getPostData(id, accessToken, setAccessToken);

      setPost(postData);
    } catch (error) {
      console.error(error);
      setRequestError(true);
    } finally {
      setIsLoading(false);
    }
  }, [id, accessToken, setAccessToken]);

  useEffect(() => {
    const initialize = async () => {
      setPostData();
    };

    initialize();
  }, [setPostData]);

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : requestError ? (
        <ErrorMessage onClick={setPostData} />
      ) : (
        <>
          <PostDetails post={post} setPost={setPost} />
        </>
      )}
    </>
  );
}

export default PostDetailsPage;
