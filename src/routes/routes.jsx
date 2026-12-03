import AuthenticatedLayout from "../components/Layouts/AuthenticatedLayout";
import MainLayout from "../components/Layouts/MainLayout";
import Login from "../features/auth/pages/Login";
import PostsPage from "../features/posts/pages/PostsPage";
import NewPostPage from "../features/posts/pages/NewPostPage";
import PostDetailsPage from "../features/posts/pages/PostDetailsPage";
import NotFound from "../pages/NotFound";

const routes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          { index: true, element: <PostsPage /> },
          { path: "/posts/new", element: <NewPostPage /> },
          { path: "/posts/:id", element: <PostDetailsPage /> },
        ],
      },
      { path: "login", element: <Login /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default routes;
