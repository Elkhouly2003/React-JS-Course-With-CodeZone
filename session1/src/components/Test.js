import { useState } from "react";


function Test(prps){ 
   const[counter , setCounter] = useState(0) ;
    return(
        <> 

        <h1>{counter}</h1>
         <button onClick={()=>
            {setCounter(counter+1)
                
            }}>+</button> 

             <button onClick={()=>
            {setCounter(counter-1)
                
            }}>-</button> 

            <h1>Time is </h1>
            
        
        </>
    );
}
export default Test ;