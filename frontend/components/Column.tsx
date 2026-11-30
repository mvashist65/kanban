"use client";
import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Card, Column as ColumnType } from "@/lib/board";
import { SortableCard } from "./Card";
import { NewCardForm } from "./NewCardForm";

type Props = {
  column: ColumnType;
  cards: Card[];
  onRename: (title: string) => void;
  onAdd: (title: string, details: string) => void;
  onDelete: (id: string) => void;
};

export function Column({ column, cards, onRename, onAdd, onDelete }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(column.title);

  const save = () => { if (draft.trim()) onRename(draft.trim()); else setDraft(column.title); setEditing(false); };

  return (
    <section data-testid={`column-${column.id}`} className={`flex min-w-60 flex-1 flex-col rounded-2xl bg-slate-100/80 p-3 transition-colors ${isOver ? "bg-blue/10" : ""}`}>
      <header className="mb-3 flex items-center gap-2 px-1">
        {editing ? (
          <input autoFocus value={draft} aria-label="Column title" onChange={(e) => setDraft(e.target.value)} onBlur={save}
            onKeyDown={(e) => { if (e.key === "Enter") save(); if (e.key === "Escape") { setDraft(column.title); setEditing(false); } }}
            className="min-w-0 flex-1 rounded-md border border-blue bg-white px-2 py-0.5 text-sm font-semibold text-navy outline-none ring-2 ring-blue/20" />
        ) : (
          <button onClick={() => { setDraft(column.title); setEditing(true); }} title="Rename column"
            className="min-w-0 flex-1 truncate rounded-md px-2 py-0.5 text-left text-sm font-semibold uppercase tracking-wide text-navy hover:bg-white/70">
            {column.title}
          </button>
        )}
        <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-gray-text">{cards.length}</span>
      </header>
      <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className="flex min-h-24 flex-1 flex-col gap-2.5">
          {cards.map((card) => <SortableCard key={card.id} card={card} onDelete={() => onDelete(card.id)} />)}
        </div>
      </SortableContext>
      <div className="mt-3"><NewCardForm onAdd={onAdd} /></div>
    </section>
  );
}
