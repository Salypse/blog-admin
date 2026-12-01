function PostPreview({ post }) {
  const postDate = new Date(post.createdAt);
  const formattedDate = Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  }).format(postDate);

  const formattedBody = post.body.length >= 150 ? post.body.slice(0, 150) + "..." : post.body;

  return (
    <>
      <h2>{post.header}</h2>
      <p>{post.subHeader}</p>
      <p>{formattedBody}</p>
      <p>Posted By: {post.author.username}</p>
      <time>{formattedDate}</time>
    </>
  );
}

export default PostPreview;
