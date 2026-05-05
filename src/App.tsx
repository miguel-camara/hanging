import { useEffect, useState } from "react";
import { HangImage } from "./components/HangImage";
import { letters } from "./helpers/letters";
import { getRandomWord } from "./helpers/getRandomWord";

function App() {
  const [word, setWord] = useState(getRandomWord());
  const [hiddenWord, setHiddenWord] = useState("_ ".repeat(word.length));
  const [attemps, setAttemps] = useState(0);
  const [lose, setLose] = useState(false);
  const [win, setWin] = useState(false);

  useEffect(() => {
    if (attemps >= 9) {
      setLose(true);
    }
  }, [attemps]);

  useEffect(() => {
    const currenHiddenWord = hiddenWord.split(" ").join("");
    if (currenHiddenWord === word) {
      setWin(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hiddenWord]);

  const newGame = () => {
    const newWord = getRandomWord();
    setWord(newWord);
    setHiddenWord("_ ".repeat(newWord.length));
    setAttemps(0);
    setLose(false);
    setWin(false);
  };

  const checkLetter = (
    letter: string,
    btn: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (win || lose) return;

    btn.currentTarget.disabled = true;

    if (!word.includes(letter)) {
      setAttemps(Math.min(attemps + 1, 9));
      return;
    }

    const hiddenWordArray: string[] = hiddenWord.split(" ");

    for (let i = 0; i < hiddenWord.length; i++) {
      if (word[i] === letter) {
        hiddenWordArray[i] = letter;
      }
    }

    setHiddenWord(hiddenWordArray.join(" "));
  };

  return (
    <>
      <HangImage imageNumbes={attemps} />
      <h1>{hiddenWord} </h1>
      <h2>Intentos: {attemps}</h2>
      <br />
      {lose ? <h2>¡Perdiste! La palabra era: {word}</h2> : null}
      {win ? <h2>¡Ganaste!</h2> : null}
      {!lose && !win
        ? letters.map((letter) => (
          <button key={letter} onClick={(e) => checkLetter(letter, e)}>
            {letter}
          </button>
        ))
        : null}
      <br />
      {lose || win ? <button onClick={newGame}>¿Nuevo Juego?</button> : null}
    </>
  );
}

export default App;
