import { useState } from "react"
export default function Player({initialName, symbol, isActive}){
    const [Name,setName]=useState(initialName)
    const [Editing, setEditing]=useState(false)

  function handleEdit(){
    setEditing((edit)=>!edit);
  }
  function hanldeNameChange(event){
    setName(event.target.value)
  }
  // we can also use setEditing(!Editing) but its not the best practice
    let playerName=<span className="player-name">{Name}</span>
    if(Editing){
        playerName=<input type="text" required value={Name} onChange={hanldeNameChange}/>
    }
    return( 
        <li className={isActive? 'active':undefined}>
        <span className="player">
          {playerName}
          <span className="player-symbol">{symbol}</span>
          </span>
          <button onClick={handleEdit}>{Editing? 'Save': 'Edit'}</button>
        </li>
    )
}