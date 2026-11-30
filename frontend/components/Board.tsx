"use client";
import { useState } from "react";
import { DndContext, DragOverlay, PointerSensor, KeyboardSensor, closestCorners, useSensor, useSensors, type DragEndEvent, type DragOverEvent, type DragStartEvent } from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { addCard, createInitialBoard, deleteCard, findColumnId, moveCard, renameColumn } from "@/lib/board";
import { Column } from "./Column";
import { CardView } from "./Card";

export function Board() {
  const [board, setBoard] = useState(createInitialBoard);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const moveTo = (activeId: string, overId: string) => {
    setBoard((b) => {
      const to = findColumnId(b, overId);
      if (!to) return b;
      const col = b.columns.find((c) => c.id === to)!;
      const index = overId === to ? col.cardIds.length : col.cardIds.indexOf(overId);
      return moveCard(b, activeId, to, index);
    });
  };

  const onDragStart = (e: DragStartEvent) => setActiveId(String(e.active.id));
  const onDragOver = ({ active, over }: DragOverEvent) => {
    if (over && findColumnId(board, String(active.id)) !== findColumnId(board, String(over.id))) moveTo(String(active.id), String(over.id));
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (over && active.id !== over.id) moveTo(String(active.id), String(over.id));
  };

  return (
    <DndContext id="board" sensors={sensors} collisionDetection={closestCorners} onDragStart={onDragStart} onDragOver={onDragOver} onDragEnd={onDragEnd} onDragCancel={() => setActiveId(null)}>
      <div className="flex flex-1 gap-5 overflow-x-auto px-8 pb-8">
        {board.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={column.cardIds.map((id) => board.cards[id])}
            onRename={(title) => setBoard((b) => renameColumn(b, column.id, title))}
            onAdd={(title, details) => setBoard((b) => addCard(b, column.id, title, details))}
            onDelete={(id) => setBoard((b) => deleteCard(b, id))}
          />
        ))}
      </div>
      <DragOverlay>{activeId && board.cards[activeId] ? <CardView card={board.cards[activeId]} overlay /> : null}</DragOverlay>
    </DndContext>
  );
}
