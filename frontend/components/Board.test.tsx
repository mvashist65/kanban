import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Board } from "./Board";

describe("Board", () => {
  it("renders 5 columns with dummy cards", () => {
    render(<Board />);
    expect(screen.getAllByTitle("Rename column")).toHaveLength(5);
    expect(screen.getByText("Build card editor")).toBeInTheDocument();
  });

  it("renames a column", async () => {
    render(<Board />);
    await userEvent.click(screen.getByText("Backlog"));
    const input = screen.getByLabelText("Column title");
    await userEvent.clear(input);
    await userEvent.type(input, "Ideas{Enter}");
    expect(screen.getByText("Ideas")).toBeInTheDocument();
  });

  it("adds a card", async () => {
    render(<Board />);
    const col = screen.getByTestId("column-col-4");
    await userEvent.click(within(col).getByText("+ Add card"));
    await userEvent.type(within(col).getByLabelText("Card title"), "Write tests");
    await userEvent.type(within(col).getByLabelText("Card details"), "Lots of them");
    await userEvent.click(within(col).getByText("Add"));
    expect(within(col).getByText("Write tests")).toBeInTheDocument();
    expect(within(col).getByText("Lots of them")).toBeInTheDocument();
  });

  it("deletes a card", async () => {
    render(<Board />);
    await userEvent.click(screen.getByLabelText("Delete Kickoff meeting"));
    expect(screen.queryByText("Kickoff meeting")).not.toBeInTheDocument();
  });
});
