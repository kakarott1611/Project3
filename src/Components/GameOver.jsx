export default function GameOver({winner, onRestart}){
    return(
        <div id="game-over">
            <h2>Game Over!</h2>
            {winner  && <p>{winner} won</p>}
            {!winner && <p>Drawn!</p>}
            <p><button onClick={onRestart}>rematch</button></p>
        </div>
    )
}
// the bug of rematch is due the factthat in js arrays or objeect are always changed from refernce. therefore after we click rematch, we do not get the initial board with all the bnull values
// therefore we should use a copy [...initialGameBoard]