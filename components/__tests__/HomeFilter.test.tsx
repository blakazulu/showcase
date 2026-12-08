import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, within } from "@testing-library/react";
import HomeFilter from "../HomeFilter";

describe("HomeFilter", () => {
  it("shows all projects by default and filters on category click", () => {
    render(<HomeFilter />);
    const list = screen.getByTestId("project-list");
    expect(within(list).getAllByRole("article")).toHaveLength(21);

    fireEvent.click(screen.getByRole("button", { name: "Extension" }));
    expect(within(list).getAllByRole("article")).toHaveLength(1);
    expect(within(list).getByText("Hotjar Blocker")).toBeInTheDocument();
  });

  it("filters by search query and resets cleanly on empty state", () => {
    render(<HomeFilter />);
    const input = screen.getByRole("searchbox", { name: /search projects/i });
    fireEvent.change(input, { target: { value: "LanceDB" } });

    const list = screen.getByTestId("project-list");
    expect(within(list).getAllByRole("article")).toHaveLength(1);
    expect(within(list).getByText("Search MCP")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "nonexistent-xyz-term" } });
    expect(screen.getByText(/no matching projects/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /reset filters/i }));
    expect(within(screen.getByTestId("project-list")).getAllByRole("article")).toHaveLength(21);
  });

  it("sorts alphabetically when A–Z is selected", () => {
    render(<HomeFilter />);
    fireEvent.click(screen.getByRole("button", { name: "A–Z" }));
    const articles = within(screen.getByTestId("project-list")).getAllByRole("article");
    expect(articles[0]).toHaveTextContent("AI Image Generator");
  });
});
