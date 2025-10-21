import React, {useRef, useState} from "react";


function Todolist() {
  const [list, setlist] = useState('')
  const [lists, setlists] = useState([])


  function addList(){
    if(list.trim()==="") return
    setlists([...lists, list])
    setlist("")
  }

function deleteList(index){
  setlists(lists.filter((_,i)=>i!==index))
}
const ref=useRef()
// console.log(ref.current.value)
// console.log(list)

  return (
    <div>
      <input 
      type="text"
      value={list}
      onChange={(a)=>setlist(a.target.value)}
      style={{border:"3px solid black"}}
      ref={ref}/>
      <button onClick={addList}>ADD</button>
      <br/><br/>
      {/* <h1>{list}</h1> */}
      <div>
      <ul>
        {
          lists.map((item, index)=>(
            <li key={index}>{item}&nbsp;&nbsp;
            <button onClick={()=>deleteList(index)}style={{border:"2px solid black", }} class= " rounded w-12 h-7" >delete</button> </li>
            
          ))
        }
      </ul>
      </div>
    </div>
  )
}

export default Todolist

