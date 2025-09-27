import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Welcome from './component/Welcome';
import Guest from './component/Guest';
import List from './component/List';
import ProducstList from './component/ProductsList';

function App() {
   const[isLogedIn , setLogedIn]=useState(false);
  //  const[buttonVal , setButtonVal] =useState('login') ;

   let element ;

   if(isLogedIn){
      element = <h1>Im loggedIn</h1>
   } else{
     element = <h1>Im not loggedIn</h1>
   }
  return (
    <>
  
    {/* <button onClick={()=>{{setLogedIn(true)}  setButtonVal('log out')}}>{buttonVal}</button> */}
     {/* <button onClick={()=>{setLogedIn(true)}}>login</button>
    {isLogedIn ? <Welcome name ="omda"/> :<Guest/> } */} 
{/* 
    <List/> */}


    <ProducstList class/>
    
    </>
  );
}

export default App;
