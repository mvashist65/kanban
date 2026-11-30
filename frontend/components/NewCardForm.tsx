"use client";
import { useState } from "react";

export function NewCardForm({ onAdd }: { onAdd: (title: string, details: string) => void }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const close = () => { setOpen(false); setTitle(""); setDetails(""); };

  if (!open)
    return (
      <button onClick={() => setOpen(true)} className="w-full rounded-xl border border-dashed border-slate-300 py-2.5 text-sm font-medium text-gray-text transition hover:border-blue hover:bg-white hover:text-blue">
        + Add card
      </button>
    );

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (!title.trim()) return; onAdd(title.trim(), details.trim()); close(); }}
      className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
    >
      <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Card title" aria-label="Card title"
        onKeyDown={(e) => e.key === "Escape" && close()}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
      <textarea value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Details (optional)" aria-label="Card details" rows={2}
        className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20" />
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-purple px-4 py-1.5 text-sm font-medium text-white transition hover:brightness-110 disabled:opacity-40" disabled={!title.trim()}>Add</button>
        <button type="button" onClick={close} className="rounded-lg px-3 py-1.5 text-sm text-gray-text hover:bg-slate-100">Cancel</button>
      </div>
    </form>
  );
}
