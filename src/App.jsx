import "./App.css";
import { useState } from "react";
import Header from "./components/Header";
import Section from "./components/Section";
import { languages } from "./data/languages";
import { getFarewellText } from "./data/utils";
import getrandomtext from "./data/utils";
import clsx from "clsx";
import Confetti from "react-confetti"
export default function App() {
  const [currentword, setcurrentword] = useState(getrandomtext);
  const [guessedletter, setguessedletter] = useState([]);

  const incorrectguess = guessedletter.filter(letter => {
    return (
      !currentword.includes(letter))
  }
  ).length

  const isGamewon = currentword.split("").every(letter => guessedletter.includes(letter))
  const isGamelost = incorrectguess >= languages.length - 1
  const isgameover = isGamewon || isGamelost

  function addguessedletter(alpha) {
    setguessedletter(prevletters =>
      prevletters.includes(alpha) ? prevletters : [...prevletters, alpha]
    );
  }

  function newgame() {
    setcurrentword(getrandomtext)
    setguessedletter([])
  }

  const letterelements = currentword.split("").map(letter => {
    const displayword = isgameover || guessedletter.includes(letter)
    const letterclassname = clsx(
      isgameover && !guessedletter.includes(letter) && "missed-letter"
    )
    return (
      <span className={letterclassname}>{displayword ? letter.toUpperCase() : ""}</span>
    )
  });

  const alphabet = "abcdefghijklmnopqrstuvwxyz";

  const keyboard = alphabet.split("").map(key => {
    const isguessed = guessedletter.includes(key)

    let backgroundColor = "";

    if (isguessed && currentword.includes(key)) {
      backgroundColor = "green";
    } else if (isguessed && !currentword.includes(key)) {
      backgroundColor = "red";
    } else {
      backgroundColor = "yellow";
    }
    const styles = {
      backgroundColor: backgroundColor
    }
    return (
      <button style={styles} onClick={() => addguessedletter(key)} disabled={isgameover}>{key}</button>
    )
  });

  return (
    <>
      {
        isGamewon && <Confetti
          recycle={false}
          numberOfPieces={1000}
        />
      }
      <Header />
      <Section
        isgamewon={isGamewon}
        isgamelost={isGamelost}
        isgameover={isgameover}
        letter={letterelements}
        keyboard={keyboard}
        lost={incorrectguess}
      />
      {isgameover && <button className="new-game" onClick={newgame}>New Game</button>}
    </>
  );
}
