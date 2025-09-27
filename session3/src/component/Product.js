

 
import './ProductList.css'

function Product(props){

    return(
           <div className="card" >
              <img src={props.product.image} alt=""></img>
              <h1>name : {props.product.name}</h1>       
              <h1>price : {props.product.price}</h1>       
              <h1>category : {props.product.category}</h1>       
              <h1>description : {props.product.description}</h1>       
              <h1>review : {props.product.review}</h1>       
          </div>
    );
}

export default Product ;