import PostPreview from "./PostPreview";

function PostList({ posts }) {
  return (
    <>
      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <PostPreview post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <p>No posts have been created.</p>
      )}
    </>
  );
}

export default PostList;
