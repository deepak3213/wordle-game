import { useState } from "react";
function isLetterKey(key: string) {
  return /^[a-zA-Z]$/.test(key);
}
export type LetterResult = {
  letter: string;
  color: "green" | "yellow" | "gray";
};

// Each guess is an array of 5 letter results
export type Guess = LetterResult[];
export default function useWordleLogic(answer: string) {
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [guesses, setGuesses] = useState<Guess[]>([]);
  function handleKeyDown(e: KeyboardEvent) {
    const word = e.key.toUpperCase();

    if (word === "BACKSPACE" || word === "ENTER") {
      if (word === "BACKSPACE") {
        setCurrentGuess(currentGuess.slice(0, -1));
      }
      if (word === "ENTER") {
        if (currentGuess.length === 5) {
          const formattedGuess: Guess = formatGuess(answer, currentGuess);
          setGuesses([...guesses, formattedGuess]);
          setCurrentGuess("");
        }
      }
    }
    if (isLetterKey(word)) {
      if (currentGuess.length !== 5) {
        setCurrentGuess(currentGuess + word);
      }
    }
  }
  return { handleKeyDown, currentGuess, guesses };
}
// A P P L NULL || E E L L L
function formatGuess(answer: string, guess: string): Guess {
  let ansArr: any[] = answer.split("");
  const guessArr = guess.split("");
  const resultArr: Guess = [];

  for (let i = 0; i < 5; i++) {
    let char = guessArr[i];
    if (char === ansArr[i]) {
      resultArr.push({ letter: char, color: "green" });
      ansArr[i] = null;
    } else if (ansArr.includes(char)) {
      let index = ansArr.findIndex((item) => item === char);
      resultArr.push({ letter: char, color: "yellow" });
      ansArr[index] = null;
    } else {
      resultArr.push({ letter: char, color: "gray" });
    }
  }
  return resultArr;
}
