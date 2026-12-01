import { describe, expect, test } from "vitest";
import { screen, render } from "@testing-library/react";

import PostPreview from "../components/PostPreview";

const post = {
  id: 1,
  header: "Test Header 1",
  subHeader: "Test Sub-Header 1",
  body: "Test Body 1",
  author: { username: "Brandon" },
  createdAt: "2026-11-30T17:35:32.072Z",
};

describe("PostPreview test", () => {
  test("displays correct post data", () => {
    render(<PostPreview post={post} />);

    expect(screen.getByText("Test Header 1")).toBeInTheDocument();
    expect(screen.getByText("Test Sub-Header 1")).toBeInTheDocument();
    expect(screen.getByText("Test Body 1")).toBeInTheDocument();
    expect(screen.getByText("Posted By: Brandon")).toBeInTheDocument();
    expect(screen.getByText("November 30, 2026")).toBeInTheDocument();
  });

  test("displays post body with less than 150 characters without truncation", () => {
    render(<PostPreview post={post} />);

    expect(screen.getByText("Test Body 1")).toBeInTheDocument();
  });

  test("displays truncated post body with 150 or more characters", () => {
    render(<PostPreview post={{ ...post, body: "x".repeat(150) }} />);

    expect(screen.getByText(`${"x".repeat(150)}...`)).toBeInTheDocument();
  });
});
