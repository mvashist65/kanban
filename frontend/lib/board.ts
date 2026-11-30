export type Card = { id: string; title: string; details: string };
export type Column = { id: string; title: string; cardIds: string[] };
export type BoardState = { columns: Column[]; cards: Record<string, Card> };

const seed: [string, [string, string][]][] = [
  ["Backlog", [
    ["Research competitor onboarding", "Review five leading tools and note what feels effortless."],
    ["Define pricing tiers", "Draft three tiers with clear upgrade triggers."],
  ]],
  ["To Do", [
    ["Design empty states", "Friendly illustrations and a single clear call to action."],
    ["Set up analytics", "Track signups, activation and weekly retention."],
  ]],
  ["In Progress", [
    ["Build card editor", "Inline editing with keyboard shortcuts."],
    ["Polish dashboard layout", "Tighten spacing and align to the 8px grid."],
  ]],
  ["Review", [
    ["Accessibility audit", "Check contrast, focus order and screen reader labels."],
  ]],
  ["Done", [
    ["Kickoff meeting", "Aligned on goals, scope and timeline."],
    ["Brand color palette", "Yellow, blue, purple and navy approved."],
  ]],
];

export function createInitialBoard(): BoardState {
  const cards: Record<string, Card> = {};
  const columns = seed.map(([title, items], i) => ({
    id: `col-${i + 1}`,
    title,
    cardIds: items.map(([t, d], j) => {
      const id = `card-${i + 1}-${j + 1}`;
      cards[id] = { id, title: t, details: d };
      return id;
    }),
  }));
  return { columns, cards };
}

export function findColumnId(board: BoardState, id: string): string | undefined {
  if (board.columns.some((c) => c.id === id)) return id;
  return board.columns.find((c) => c.cardIds.includes(id))?.id;
}

/** Move a card to a column at a given index (index clamped). */
export function moveCard(board: BoardState, cardId: string, toColumnId: string, toIndex: number): BoardState {
  const columns = board.columns.map((c) => ({ ...c, cardIds: c.cardIds.filter((id) => id !== cardId) }));
  const target = columns.find((c) => c.id === toColumnId)!;
  target.cardIds.splice(Math.max(0, Math.min(toIndex, target.cardIds.length)), 0, cardId);
  return { ...board, columns };
}

export function addCard(board: BoardState, columnId: string, title: string, details: string): BoardState {
  const id = `card-${crypto.randomUUID()}`;
  return {
    cards: { ...board.cards, [id]: { id, title, details } },
    columns: board.columns.map((c) => (c.id === columnId ? { ...c, cardIds: [...c.cardIds, id] } : c)),
  };
}

export function deleteCard(board: BoardState, cardId: string): BoardState {
  const cards = { ...board.cards };
  delete cards[cardId];
  return { cards, columns: board.columns.map((c) => ({ ...c, cardIds: c.cardIds.filter((id) => id !== cardId) })) };
}

export function renameColumn(board: BoardState, columnId: string, title: string): BoardState {
  return { ...board, columns: board.columns.map((c) => (c.id === columnId ? { ...c, title } : c)) };
}
