
// const initialBoard =[
//     [null,null,null],
//     [null,null,null],
//     [null,null,null]
// ]
export default function GameBoard({onSelectSquare,board}){

    // let gameBoard=initialBoard 

    // for(const turn of turns){
    //     const {square,player}=turn
    //     const {row,col}=square
    //     gameBoard[row][col]=player
    // } //this is called deriving state 
    // const [gameBoard,setgameBoard]=useState(initialBoard);
    // function handleGameBoard(rowIndex,colIndex){
    //     setgameBoard((prevGame)=>{
    //         const updatedBoard=[...prevGame.map(innerArray=>[...innerArray])]
    //         updatedBoard[rowIndex][colIndex]=activePlayerSymbol
    //         return updatedBoard
    //     })
    //     onSelectSquare();
    //}
    // we make this fucnTion this way beacuse ti is recommended that if your satte ia na object or array you should make  a copy and not work on refernece values
    return <ol id="game-board">
        {board.map((row,rowIndex)=><li key={rowIndex}>
            <ol>
                {row.map((Symbol,colIndex)=><li key={colIndex}><button onClick={()=>onSelectSquare(rowIndex,colIndex)} disabled={Symbol!==null}>{Symbol}</button></li>)}
            </ol>
        </li>)}
    </ol>
}