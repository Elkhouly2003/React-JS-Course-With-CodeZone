import { useState } from "react";


function Input(props){
    const [value ,setValue] = useState();
    return(
        <>
         <label>{props.label}</label>
        
          <input type ={props.type} onChange={(event)=>{setValue(event.target.value)}}/>
          
         <p>{value}</p>
        </>
    );
}

export default Input ;