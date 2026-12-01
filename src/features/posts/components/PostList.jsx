function PostList({ posts }) {
  return (
    <>
      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <p>{post.header}</p>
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
