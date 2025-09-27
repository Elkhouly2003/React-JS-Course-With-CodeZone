import { useState, useEffect } from "react";


function CounterFc (){
   const [counter ,setCounter] = useState(0);

   useEffect(() => {
     console.log("Mounted !")
   } ,[])

//    useEffect(() =>{
//     console.log("Component Did Uppdated")
//    },[])

//  useEffect(() => {
//     const timer = setInterval(() => {
//       setCounter(prev => prev + 1);  
//     }, 1000);

//     return () => {
//       clearInterval(timer);  
//       console.log("Timer cleared!");
//     };
//   }, []);


  const increment = ()=>{
    setCounter(counter+1)
   }
    return(
    <>
    
    <h1>{counter}</h1>
    <button onClick={ increment}>click</button>
    
    </>

    );
}
export default CounterFc