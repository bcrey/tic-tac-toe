import Board from "@/components/Board";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-zinc-900 dark:text-zinc-100">
        Tic Tac Toe
      </h1>
      <Board />
    </div>
  );
}
