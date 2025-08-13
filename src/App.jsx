import { useState } from "react"
import Player from "./Components/Player"
import GameBoard from "./Components/GameBoard" 
import Log from "./Components/Log"
import { WINNING_COMBINATIONS } from "../winning-combinations.js"
import GameOver from "./Components/GameOver.jsx"

const initialBoard =[
    [null,null,null],
    [null,null,null],
    [null,null,null]
]

function deriveActivePlyer(gameTurns){
  let currentPlayer = 'X';
    if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
      currentPlayer = 'O';
    }
    return currentPlayer
}


function App() {
 // const[activePlayer, setActivePlayer]=useState('X')
  const [gameTurns, setGameTurns]=useState([])

  const activePlayer=deriveActivePlyer(gameTurns)

  let gameBoard=[...initialBoard.map(array=>[...array])] //copying the initial array so we can reset

    for(const turn of gameTurns){
        const {square,player}=turn
        const {row,col}=square
        gameBoard[row][col]=player
    }
    let winner;
    for(const combinations of WINNING_COMBINATIONS){
      const firstSquareSymbol=gameBoard[combinations[0].row][combinations[0].column]
      const secondSquareSymbol=gameBoard[combinations[1].row][combinations[1].column]
      const thirdSquareSymbol=gameBoard[combinations[2].row][combinations[2].column]
      if(firstSquareSymbol  && firstSquareSymbol===secondSquareSymbol   && firstSquareSymbol===thirdSquareSymbol) winner=firstSquareSymbol
    }

    const draw=gameTurns.length===9 && !winner;
  function handleSelect(rowIndex, colIndex) {
  //setActivePlayer((current) => (current === 'X' ? 'O' : 'X'));
  setGameTurns((prevTurn) => {
    const currentPlayer=deriveActivePlyer(prevTurn)

    const updatedTurn = [
      { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
      ...prevTurn,
    ];

    return updatedTurn; 
  });
}
 function handleRestart(){
  setGameTurns([])
 }
  return (
    //<h1>React Tic-Tac-Toe</h1>
    <main>
      <div id="game-container">
      <ol id="players" className="highlight-player">
        <Player initialName="P1" symbol="X" isActive={activePlayer==='X'}/>
        <Player initialName="P2" symbol="O" isActive={activePlayer==='O'}/>
      </ol>
      {(winner||draw) && <GameOver winner={winner} onRestart={handleRestart}/>}
      <GameBoard onSelectSquare={handleSelect} board={gameBoard}/>
      </div>
      <Log turns={gameTurns}/>
    </main>
  )
}

export default App
