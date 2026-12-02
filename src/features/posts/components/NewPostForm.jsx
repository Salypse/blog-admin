import { Editor } from "@tinymce/tinymce-react";
import { useContext, useRef, useState } from "react";
import { createPost } from "../api/createPost";
import { AuthContext } from "../../../components/Layouts/AuthContext";
import ErrorList from "../../../components/Errors/ErrorList/ErrorList";
import ErrorMessage from "../../../components/Errors/ErrorMessage/ErrorMessage";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";

export default function NewPostForm() {
  const editorRef = useRef(null);
  const { accessToken, setAccessToken } = useContext(AuthContext);

  const [validationErrors, setValidationErrors] = useState([]);
  const [requestError, setRequestError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    setValidationErrors([]);
    setRequestError(false);
    setIsLoading(true);

    event.preventDefault();

    const editorContent = editorRef.current.getContent();

    const formData = new FormData(event.currentTarget);
    const formProps = Object.fromEntries(formData);

    const formContent = { ...formProps, postBody: editorContent };

    try {
      const data = await createPost(formContent, accessToken, setAccessToken);

      if (data?.errors) {
        setValidationErrors(data.errors);
      }
    } catch (error) {
      console.error(error);
      setRequestError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {validationErrors.length > 0 && <ErrorList errors={validationErrors} />}

      {requestError && <ErrorMessage />}

      <form onSubmit={handleSubmit}>
        <label htmlFor="post-header">Header *</label>
        <input type="text" id="post-header" name="postHeader" />

        <label htmlFor="post-sub-header">Sub-Header</label>
        <input type="text" id="post-sub-header" name="postSubHeader" />

        <label>Body *</label>
        <Editor
          apiKey="vk8mf366u35wivaocbtk3wsls9w94bfisrvxaio882wa48pl"
          onInit={(evt, editor) => (editorRef.current = editor)}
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

        <button type="submit" disabled={isLoading}>
          {isLoading ? <LoadingSpinner size="small" /> : "Submit"}
        </button>
      </form>
    </>
  );
}
