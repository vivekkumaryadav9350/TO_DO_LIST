import { useState } from 'react';
import './App.css';
import React from 'react';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import 'bootstrap/dist/css/bootstrap.min.css'; 
import clickSound from "./assets/click.mp3";
import linethroughs from "./assets/linethrough.mp3.mp3"
import deleteSounds from "./assets/delete.mp3"





function App() {

   let [todolist,settodolist]=useState([])



  let saveToDoList=(event)=>{


    let toname=event.target.toname.value; 


    if(!todolist.includes(toname)){
      let finalToDoList=[...todolist,toname]
      settodolist(finalToDoList)  
    }

 else{
 toast.error("ToDo Already Exists")
 }

    event.preventDefault();


  }

  let list=todolist.map((value,index)=>{

    return(
            <ToDoListItems value={value} key={index} indexNumber={index}
            todolist={todolist}
            settodolist={settodolist} />
    );
  })



  const playSound = () => {
    const audio = new Audio(clickSound);
    audio.play();
  };


  return (
    <div className='App'>
      
     <h1>ToDo List</h1>

     <form onSubmit={saveToDoList}>
      <input type='text' name='toname'/> <button class="btn btn-primary" type="submit"
      onClick={playSound}>Submit</button>
     </form>



     <div className="outerdiv">
           <ul>
                {list}
          </ul>
     </div>

     
         <ToastContainer />
    </div>
     
  );
}

export default App;

function  ToDoListItems({value,indexNumber,todolist,settodolist}){

  let [status,setStatus]=useState(false)

 
      let deleteRow=(e)=>{
   let finalData=todolist.filter((v,i)=>i!=indexNumber)
   settodolist(finalData)
  }

  const deleteHandle=(e)=>{
    deleteRow();
    playSound();
  }

  let checkStatus=()=>{
        setStatus(!status)
  }

  const StatusHandle=()=>{
    checkStatus();
     lineThroughSound();
  }
  
  const playSound = () => {
    const audio = new Audio(deleteSounds);
    audio.play();
  };

   const lineThroughSound = () => {
    const audio = new Audio(linethroughs);
    audio.play();
  };



  return(
<li  className={(status)? 'completetodo' : ''} onClick={StatusHandle}> {indexNumber+1}{"."} {value} <span onClick={deleteHandle}>&times;</span> </li>
  )
}
 