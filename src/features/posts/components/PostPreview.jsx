import { toast } from "react-toastify";
import { useContext, useState } from "react";
import { AuthContext } from "../../../components/Layouts/AuthContext";
import { togglePublishedPost } from "../api/togglePublishedPost";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import { Link } from "react-router";

function PostPreview({ post, setSelectedPost }) {
  const { accessToken, setAccessToken } = useContext(AuthContext);
  const [isPublished, setIsPublished] = useState(post.isPublished);
  const [isLoading, setIsLoading] = useState(false);

  const postDate = new Date(post.createdAt);
  const formattedDate = Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  }).format(postDate);

  const parsedHtml = new DOMParser().parseFromString(post.body, "text/html");
  const plainText = parsedHtml.body.textContent;

  const formattedBody = plainText.length >= 150 ? plainText.slice(0, 150) + "..." : plainText;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      await togglePublishedPost(post.id, accessToken, setAccessToken);
      setIsPublished((prev) => (prev === true ? false : true));
    } catch (error) {
      toast.error("Could not update post");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h2>{post.header}</h2>
      <p>{post.subHeader}</p>
      <p>{formattedBody}</p>
      <p>Posted By: {post.author.username}</p>
      <time>{formattedDate}</time>
      <button onClick={handleSubmit} disabled={isLoading}>
        {isLoading ? <LoadingSpinner size="small" /> : isPublished ? "Published" : "Not Published"}
      </button>
      <button onClick={() => setSelectedPost(post.id)}>Delete</button>
      <Link to={`/posts/${post.id}`}>View Post</Link>
    </>
  );
}

export default PostPreview;
