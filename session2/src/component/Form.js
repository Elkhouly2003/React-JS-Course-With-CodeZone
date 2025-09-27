import { useState } from "react";

function Form(){

    const [name , setName] = useState('');
    const [password , setPassword] = useState('') ;
    const [gender , setGender] = useState('') ;

    const nameHandeler = (value)=>{
        setName(value);
    }

    const passwordHandeler =(value)=>{
        setPassword(value)
    }

    const genderHandeler =(value)=>{
        setGender(value) ;
    }

   

    return(
        <form onSubmit={(e)=>{
            e.preventDefault()
            console.log({
                name ,
                password ,
                gender
            })
            
            }}>
            <label>Name</label>

            <input type="text" placeholder="name" onChange={(event)=>
                {
                    nameHandeler(event.target.value)
                }} /> 
            <br/>

            <label>password</label>
            <input type="password" placeholder="your password" onChange={(event)=>
                { passwordHandeler(event.target.value) 

                 }
                }/>
            <br/>

            <label>Gender</label>
            <select onChange={(event)=>
                {genderHandeler(event.target.value)

                }} >

                <option value="male">male</option>
                <option value="female">female</option>
            </select>

            <button type="submit">Submit</button>

        </form>
    );
}

export default Form ;