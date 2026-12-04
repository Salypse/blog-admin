import DOMPURIFY from "dompurify";
import PostOptions from "./PostOptions";
import { useState } from "react";
import EditPostForm from "./EditPostForm";

export default function PostDetails({ post, setPost }) {
  const [isEditing, setIsEditing] = useState(false);

  const postDate = new Date(post.createdAt);
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  }).format(postDate);

  const cleanHtmlBody = DOMPURIFY.sanitize(post.body);

  return (
    <>
      {!isEditing ? (
        <>
          <h1>{post.header}</h1>
          {post.subHeader && <p>{post.subHeader}</p>}

          <PostOptions post={post} setIsEditing={setIsEditing} />

          <div dangerouslySetInnerHTML={{ __html: cleanHtmlBody }} />

          <p>Posted By: {post.author.username}</p>
          <p>Posted On: {formattedDate}</p>
        </>
      ) : (
        <EditPostForm post={post} setPost={setPost} setIsEditing={setIsEditing} />
      )}
    </>
  );
}
