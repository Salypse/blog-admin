import { useContext, useEffect, useState, useCallback } from "react";
import { getPosts } from "../api/getPosts";
import { AuthContext } from "../../../components/Layouts/AuthContext";

import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import ErrorMessage from "../../../components/Errors/ErrorMessage/ErrorMessage";
import PostList from "../components/PostList";
import { Link } from "react-router";

function PostsPage() {
  const { accessToken, setAccessToken } = useContext(AuthContext);

  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [requestError, setRequestError] = useState(false);

  const getAllPosts = useCallback(async () => {
    setIsLoading(true);
    setRequestError(false);

    try {
      const allPosts = await getPosts(accessToken, setAccessToken);

      setPosts(allPosts);
    } catch (error) {
      console.error(`Posts could not be retrieved: ${error.message}`);
      setRequestError(true);
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, setAccessToken]);

  useEffect(() => {
    const initialize = async () => {
      getAllPosts();
    };

    initialize();
  }, [getAllPosts]);

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : requestError ? (
        <ErrorMessage onClick={getAllPosts} />
      ) : (
        <>
          <h1>Posts</h1>
          <Link to={"/posts/new"}>New Post +</Link>
          <PostList posts={posts} setPosts={setPosts} />
        </>
      )}
    </>
  );
}

export default PostsPage;
