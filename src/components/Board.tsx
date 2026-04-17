"use client";

import { useState, useCallback } from "react";

type SquareValue = "X" | "O" | null;

function calculateWinner(squares: SquareValue[]): { winner: SquareValue; line: number[] } | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6],             // diagonals
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function Square({
  value,
  onClick,
  highlight,
}: {
  value: SquareValue;
  onClick: () => void;
  highlight: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        aspect-square w-full text-4xl sm:text-5xl md:text-6xl font-bold
        rounded-xl transition-all duration-150
        flex items-center justify-center
        ${highlight ? "bg-green-200 dark:bg-green-900" : "bg-zinc-100 dark:bg-zinc-800"}
        ${!value ? "hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer" : "cursor-default"}
        ${value === "X" ? "text-blue-600 dark:text-blue-400" : "text-red-500 dark:text-red-400"}
        border-2 border-zinc-200 dark:border-zinc-700
      `}
    >
      {value}
    </button>
  );
}

export default function Board() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(squares);
  const isDraw = !result && squares.every((s) => s !== null);

  const handleClick = useCallback(
    (i: number) => {
      if (squares[i] || result) return;
      const next = squares.slice();
      next[i] = xIsNext ? "X" : "O";
      setSquares(next);
      setXIsNext(!xIsNext);
    },
    [squares, xIsNext, result]
  );

  const reset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  let status: string;
  if (result) {
    status = `${result.winner} wins!`;
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <p
        className={`text-xl sm:text-2xl font-semibold ${
          result
            ? "text-green-600 dark:text-green-400"
            : isDraw
              ? "text-yellow-600 dark:text-yellow-400"
              : "text-zinc-700 dark:text-zinc-300"
        }`}
      >
        {status}
      </p>

      <div className="grid grid-cols-3 gap-2 w-64 sm:w-72 md:w-80">
        {squares.map((sq, i) => (
          <Square
            key={i}
            value={sq}
            onClick={() => handleClick(i)}
            highlight={result?.line.includes(i) ?? false}
          />
        ))}
      </div>

      <button
        onClick={reset}
        className="mt-2 px-6 py-2 rounded-lg bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900 font-medium hover:opacity-80 transition-opacity"
      >
        New Game
      </button>
    </div>
  );
}
