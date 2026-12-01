import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";

import PostList from "../components/PostList";

describe("PostList tests", () => {
  test("displays correct number of posts/li", () => {
    render(
      <PostList
        posts={[
          { id: 1, header: "Test header 1", body: "Test body 1" },
          { id: 2, header: "Test header 2", body: "Test body 2" },
          { id: 3, header: "Test header 3", body: "Test body 3" },
        ]}
      />,
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  test("displays message when no posts are given", () => {
    render(<PostList posts={[]} />);

    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByText("No posts have been created.")).toBeInTheDocument();
  });
});
