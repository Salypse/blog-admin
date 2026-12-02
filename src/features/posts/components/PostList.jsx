import { useContext, useState } from "react";
import PostPreview from "./PostPreview";
import Modal from "../../../components/Modal/Modal";

import { deletePost } from "../api/deletePost";
import { AuthContext } from "../../../components/Layouts/AuthContext";
import { toast } from "react-toastify";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";

function PostList({ posts, setPosts }) {
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { accessToken, setAccessToken } = useContext(AuthContext);

  const handleDelete = async () => {
    setIsLoading(true);

    try {
      await deletePost(selectedPost, accessToken, setAccessToken);

      setPosts((prev) => prev.filter((post) => post.id !== selectedPost));
    } catch (error) {
      console.error(error);
      toast.error(
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <p>Could not delete post</p>
          <p>Please try again</p>
        </div>,
      );
    } finally {
      setSelectedPost(null);
      setIsLoading(false);
    }
  };

  return (
    <>
      {posts.length > 0 ? (
        <>
          <ul>
            {posts.map((post) => (
              <li key={post.id}>
                <PostPreview post={post} setSelectedPost={setSelectedPost} />
              </li>
            ))}
          </ul>

          {selectedPost && (
            <>
              <Modal openBtn={false} onClose={() => setSelectedPost(null)}>
                <strong>Are you sure you want to delete this post?</strong>
                <p>This action cannot be undone.</p>
                <button onClick={() => handleDelete()} disabled={isLoading}>
                  {isLoading ? <LoadingSpinner size="small" /> : "Confirm"}
                </button>
              </Modal>
            </>
          )}
        </>
      ) : (
        <p>No posts have been created.</p>
      )}
    </>
  );
}

export default PostList;
