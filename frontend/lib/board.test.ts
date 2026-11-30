import { describe, it, expect } from "vitest";
import { createInitialBoard, moveCard, addCard, deleteCard, renameColumn, findColumnId } from "./board";

describe("board", () => {
  it("starts with 5 columns and dummy cards", () => {
    const b = createInitialBoard();
    expect(b.columns).toHaveLength(5);
    expect(Object.keys(b.cards).length).toBeGreaterThan(5);
  });

  it("moves a card across columns", () => {
    const b = moveCard(createInitialBoard(), "card-1-1", "col-3", 1);
    expect(b.columns[0].cardIds).not.toContain("card-1-1");
    expect(b.columns[2].cardIds[1]).toBe("card-1-1");
  });

  it("reorders within a column and clamps index", () => {
    const b = moveCard(createInitialBoard(), "card-1-1", "col-1", 99);
    expect(b.columns[0].cardIds).toEqual(["card-1-2", "card-1-1"]);
  });

  it("adds a card to the end of a column", () => {
    const b = addCard(createInitialBoard(), "col-4", "New", "Info");
    const id = b.columns[3].cardIds.at(-1)!;
    expect(b.cards[id]).toMatchObject({ title: "New", details: "Info" });
  });

  it("deletes a card", () => {
    const b = deleteCard(createInitialBoard(), "card-2-1");
    expect(b.cards["card-2-1"]).toBeUndefined();
    expect(b.columns[1].cardIds).not.toContain("card-2-1");
  });

  it("renames a column", () => {
    expect(renameColumn(createInitialBoard(), "col-2", "Next").columns[1].title).toBe("Next");
  });

  it("finds a column id from card or column id", () => {
    const b = createInitialBoard();
    expect(findColumnId(b, "card-3-2")).toBe("col-3");
    expect(findColumnId(b, "col-5")).toBe("col-5");
  });
});
