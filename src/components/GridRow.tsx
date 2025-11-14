import { range } from "../data/words";
import type { LetterResult } from "../useWordleLogic";

interface Props {
  currentGuess?: string;
  guess?: LetterResult[];
  isActive: boolean;
}
const GridRow = ({ currentGuess, guess, isActive }: Props) => {
  return (
    <div className="flex gap-3 ">
      {range(5).map((item, i) => {
        if (isActive) {
          return <Cell content={currentGuess[i] || ""} />;
        } else {
          return <Cell content={guess[i] || ""} />;
        }
      })}
    </div>
  );
};

export default GridRow;

function Cell({ content }: { content: string | LetterResult }) {
  if (typeof content === "object") {
    let color = content.color;
    return (
      <div
        style={{ backgroundColor: `${color}` }}
        className="size-15 border  flex items-center justify-center text-3xl font-bold"
      >
        {content.letter}
      </div>
    );
  }
  return (
    <div className="size-15 border  flex items-center justify-center text-3xl font-bold">
      {""}
    </div>
  );
}
