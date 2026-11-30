import { Board } from "@/components/Board";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-b from-slate-50 to-white">
      <header className="px-8 pt-10 pb-8">
        <div className="mb-3 h-1 w-12 rounded-full bg-accent" />
        <h1 className="text-3xl font-bold tracking-tight text-navy">Product Launch</h1>
        <p className="mt-1 text-sm text-gray-text">Drag cards between columns. Click a column title to rename it.</p>
      </header>
      <Board />
    </main>
  );
}
