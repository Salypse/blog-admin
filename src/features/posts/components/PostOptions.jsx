import { toast } from "react-toastify";
import { togglePublishedPost } from "../api/togglePublishedPost";
import { deletePost as deletePostRequest } from "../api/deletePost";
import { useContext, useState } from "react";
import { AuthContext } from "../../../components/Layouts/AuthContext";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import Modal from "../../../components/Modal/Modal";
import { useNavigate } from "react-router";

export default function PostOptions({ post, setIsEditing }) {
  const navigate = useNavigate();

  const { accessToken, setAccessToken } = useContext(AuthContext);

  const [isPublished, setIsPublished] = useState(post.isPublished);
  const [isPublishing, setIsPublishing] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const toggleIsPublished = async () => {
    setIsPublishing(true);

    try {
      await togglePublishedPost(post.id, accessToken, setAccessToken);
      setIsPublished((prev) => (prev === true ? false : true));
    } catch (error) {
      toast.error("Could not update post");
      console.error(error);
    } finally {
      setIsPublishing(false);
    }
  };

  const deletePost = async () => {
    setIsDeleting(true);

    try {
      await deletePostRequest(post.id, accessToken, setAccessToken);

      navigate("/");
    } catch (error) {
      toast.error("Could not delete post.");
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <button onClick={() => toggleIsPublished()} disabled={isPublishing}>
        {isPublishing ? (
          <LoadingSpinner size="small" />
        ) : isPublished ? (
          "Published"
        ) : (
          "Not Published"
        )}
      </button>

      <button onClick={() => setIsEditing(true)}>Edit</button>

      <button onClick={() => setShowModal(true)}>Delete</button>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <strong>Are you sure you want to delete this post?</strong>
          <p>This action cannot be undone.</p>

          <button onClick={() => deletePost()} disabled={isDeleting}>
            {isDeleting ? <LoadingSpinner size={"small"} /> : "Confirm"}
          </button>
        </Modal>
      )}
    </>
  );
}
