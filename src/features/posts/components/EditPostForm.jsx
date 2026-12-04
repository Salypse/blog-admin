import ErrorList from "../../../components/Errors/ErrorList/ErrorList";
import { Editor } from "@tinymce/tinymce-react";
import { AuthContext } from "../../../components/Layouts/AuthContext";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import { editPost } from "../api/editPost";
import { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";

export default function EditPostForm({ post, setPost, setIsEditing }) {
  const { accessToken, setAccessToken } = useContext(AuthContext);
  const editorRef = useRef(null);

  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  const handleSubmit = async (event) => {
    setIsLoading(true);
    setValidationErrors([]);

    event.preventDefault();

    const editorContent = editorRef.current.getContent();

    const formData = new FormData(event.currentTarget);
    const formProps = Object.fromEntries(formData);

    const formContent = { ...formProps, postBody: editorContent };

    try {
      const data = await editPost(post.id, formContent, accessToken, setAccessToken);

      if (data?.errors) {
        return setValidationErrors(data.errors);
      }

      // Update displayed post content
      setPost((prev) => ({
        ...prev,
        header: formContent.postHeader,
        subHeader: formContent.postSubHeader,
        body: formContent.postBody,
      }));
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      toast.error(
        <>
          <p>Could not edit post.</p>
          <p>Please try again.</p>
        </>,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setIsEditing(false)}>X</button>

      {validationErrors.length > 0 && <ErrorList errors={validationErrors} />}

      <form onSubmit={handleSubmit}>
        <label htmlFor="post-header">Header *</label>
        <input type="text" id="post-header" name="postHeader" defaultValue={post.header} />

        <label htmlFor="post-sub-header">Sub-Header</label>
        <input
          type="text"
          id="post-sub-header"
          name="postSubHeader"
          defaultValue={post.subHeader || ""}
        />

        <label>Body *</label>
        <Editor
          apiKey="vk8mf366u35wivaocbtk3wsls9w94bfisrvxaio882wa48pl"
          onInit={(evt, editor) => (editorRef.current = editor)}
          initialValue={post.body}
          init={{
            height: 250,
            menubar: false,
            plugins: [
              "advlist",
              "autolink",
              "lists",
              "link",
              "image",
              "charmap",
              "preview",
              "anchor",
              "searchreplace",
              "visualblocks",
              "code",
              "fullscreen",
              "insertdatetime",
              "media",
              "table",
              "code",
              "help",
              "wordcount",
              "codesample",
            ],
            toolbar:
              "undo redo | blocks | " +
              "bold italic forecolor | alignleft aligncenter " +
              "alignright alignjustify | bullist numlist outdent indent | " +
              "removeformat | help | codesample",
            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
            iframe_aria_text: "Post Body (required)",
          }}
        />

        <button>{isLoading ? <LoadingSpinner size="small" /> : "Submit Changes"}</button>
      </form>
    </>
  );
}
