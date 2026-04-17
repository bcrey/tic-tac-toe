import Board from "@/components/Board";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8">
      <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-zinc-900 dark:text-zinc-100">
        Tic Tac Toe
      </h1>
      <Board />
    </div>
  );
}
