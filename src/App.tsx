import GameGrid from "./components/GameGrid";
import { getRandomWord } from "./data/words";
let answer = getRandomWord();
function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1>{answer}</h1>
        <GameGrid />
      </div>
    </>
  );
}

export default App;
