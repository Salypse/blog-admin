import { Link } from "react-router";
import NewPostForm from "../components/NewPostForm";

export default function NewPostPage() {
  return (
    <>
      <Link to={"/"}>Back</Link>
      <h1>New Post</h1>
      <NewPostForm />
    </>
  );
}
