


function Button(props){
    const btnHandeler = ()=>{
        console.log("hello omda");
    }
    const btnLeafHandeler = ()=>{
        console.log("Salam Alikum");
    }

 return(
  <div>
     <button className="btn-class" onMouseEnter={btnHandeler} onMouseLeave={btnLeafHandeler}>
        {props.title}
     </button>
  </div>
    );
}

export default Button ;