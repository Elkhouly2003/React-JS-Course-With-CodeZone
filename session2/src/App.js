
import './App.css';
import Button from './component/Button';
import ClassComponent from './component/ClassComponent';
import Form from './component/Form';
import Input from './component/Input';
import Product from './component/Product';
import Welcome from './component/Welcome';
 
function App() {
  return (
    <div className='App'>
       {/* <Product title ="product-1" price ="100" description = "Apple A66"/>
       <ClassComponent age ="26" title ="react instructor"/> */}

       {/* <Welcome name ="Omda" age ="22" phone ="01070832704"/> */}

       {/* <Button title ="click"/>  */}
       {/* <Input type ="text" label ="name"/>
       <Input type ="password" label ="password"/> */}

       <Form/>

    </div>
  );
}

export default App;
