import { range } from "../data/words";
import GridRow from "./GridRow";
import type { Guess } from "../useWordleLogic";
interface Props {
  currentGuess: string;
  guesses: Guess[];
}
const GameGrid = ({ currentGuess, guesses }: Props) => {
  return (
    <div className="flex flex-col gap-2 mt-5">
      {range(5).map((item, i) => {
        const isActive = guesses.length === i;
        if (isActive) {
          return <GridRow currentGuess={currentGuess} isActive={isActive} />;
        } else {
          return <GridRow guess={guesses[i] || ""} isActive={isActive} />;
        }
      })}
    </div>
  );
};
export default GameGrid;
