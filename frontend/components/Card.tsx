"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card as CardType } from "@/lib/board";

export function CardView({ card, onDelete, overlay }: { card: CardType; onDelete?: () => void; overlay?: boolean }) {
  return (
    <div
      className={`group relative rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow hover:shadow-md ${
        overlay ? "rotate-2 cursor-grabbing shadow-xl ring-2 ring-accent/60" : "cursor-grab"
      }`}
    >
      <div className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-accent opacity-0 transition-opacity group-hover:opacity-100" />
      <h3 className="pr-6 text-sm font-semibold text-navy">{card.title}</h3>
      {card.details && <p className="mt-1.5 text-sm leading-relaxed text-gray-text">{card.details}</p>}
      {onDelete && (
        <button
          aria-label={`Delete ${card.title}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onDelete}
          className="absolute right-2 top-2 rounded-md p-1 text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-500 focus:opacity-100 group-hover:opacity-100"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      )}
    </div>
  );
}

export function SortableCard({ card, onDelete }: { card: CardType; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card.id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={isDragging ? "opacity-30" : ""}
      data-testid={`card-${card.title}`}
      {...attributes}
      {...listeners}
    >
      <CardView card={card} onDelete={onDelete} />
    </div>
  );
}
