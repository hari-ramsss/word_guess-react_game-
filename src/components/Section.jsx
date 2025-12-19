import { languages } from "../data/languages"
import { clsx } from "clsx"

export default function Section(props) {
    console.log(props)
    const language = languages.map((lang, index) => {
        const incorrect = index < props.lost
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }

        return (
            <span
                className={`chip ${incorrect ? "lost" : ""}`}
                key={lang.name}
                style={styles}
            >{lang.name}</span>
        )
    })
    const gamestatusclass = clsx("game-status", {
        won: props.isgamewon,
        lost: props.isgamelost
    }
    )

    return (
        <>
            <section className={gamestatusclass}>
                {props.isgameover ? (
                    props.isgamewon ? (
                        <>
                            <h2>You win!</h2>
                            <p>Well done! 🎉</p>
                        </>
                    ) : (
                        <>
                            <h2>Game over!</h2>
                            <p>You lose! Better start learning Assembly 😭</p>
                        </>
                    )
                ) : null}
            </section>
            <section className="language-chips">
                {language}
            </section>
            <section className="word">
                {props.letter}
            </section>
            <section className="keyboard" >
                {props.keyboard}
            </section>
        </>

    )
}