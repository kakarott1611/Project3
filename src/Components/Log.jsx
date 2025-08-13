export default function Log({turns}){
    return(
        <ol id='log'>
            {turns.map((turn)=><li key={`${turn.square.row}${turn.square.col}`}>{turn.player}selected{turn.square.row},{turn.square.col}</li>)}
        </ol>
    )
}
// above template literals being used ` ` allowing for multi-line strings, string interpolation with embedded expressions, and special constructs called tagged templates.