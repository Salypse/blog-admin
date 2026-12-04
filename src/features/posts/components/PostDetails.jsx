import DOMPURIFY from "dompurify";
import PostOptions from "./PostOptions";

export default function PostDetails({ post }) {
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
      <h1>{post.header}</h1>
      {post.subHeader && <p>{post.subHeader}</p>}

      <PostOptions post={post} />

      <div dangerouslySetInnerHTML={{ __html: cleanHtmlBody }} />

      <p>Posted By: {post.author.username}</p>
      <p>Posted On: {formattedDate}</p>
    </>
  );
}
