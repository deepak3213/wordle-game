import { useEffect } from "react";
import GameGrid from "./components/GameGrid";
import { getRandomWord } from "./data/words";
import useWordleLogic from "./useWordleLogic";
let answer = getRandomWord();

function App() {
  const { currentGuess, guesses, handleKeyDown } = useWordleLogic(answer);
  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      return document.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentGuess]);
  console.log(guesses);
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold">
          {answer}:{currentGuess}
        </h1>
        <GameGrid currentGuess={currentGuess} guesses={guesses} />
      </div>
    </>
  );
}

export default App;
