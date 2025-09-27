
// ازي استخدم ال state باستخدام class Component 
//hooks لكن موجودة بشكل اخر وهو  function component مش موجوده في  state 

import React from "react"
class ClassComponent extends React.Component{
  
    state = {
        firstName :"Ahmed" ,
        lastName : "Naser"
    }

    render(){
     
        return(
            <>
              <h1>Hello ,{this.props.name} </h1>
              <p>age : {this.props.age}</p>
              <p>title : {this.props.title}</p>

              <h3> created by ,{this.state.firstName} {this.state.lastName}</h3>
               
               <button onClick={()=>{
                        this.setState({
                firstName : "Khaled" ,
                lastName : "kamal"
         })
               
              }}>
              change my name
               </button>
            
        
            </>
        );
    } 
      componentDidMount(){
   
      }

    
}

export default ClassComponent ;