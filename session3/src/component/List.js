
function List(){
  const arr = [{id : 1 ,name :'html'} ,{id : 2 ,name :'css'} ,{id : 3 ,name :'js'} ] ; 
  const li = arr.map((ele)=>{
     return  <li key={ele.id}>{ele.name}</li> 
     
  })
    return(
        <ul>
           {li}
        </ul>
      
    );
} 
export default List ;