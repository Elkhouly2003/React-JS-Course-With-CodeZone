import { useState } from "react";

function Welcome(props){
     const[counter ,setCounter]=useState(0);

     
  return(
    <div> 
    <h1>Hello ,{props.name}</h1> 
     <h3>age :{props.age}</h3>
    <h3>phone num : {props.phone}</h3>
    <h5>{counter}</h5>

    <button onClick={()=>{
        setCounter(counter+1);
    }}>
 
 
     +
    </button>

    <button onClick={()=>{
        setCounter(counter-1);
    }}>
 
      -
    </button>
    </div>
  )
}

export default Welcome ;