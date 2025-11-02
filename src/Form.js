import React, {useState} from "react";

const Form = ()  =>{

    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [confirmPass, setConfirmPass] = useState();

    const handleSubmit = (event) =>{
        event.preventDefault();
        if(name && email && password && confirmPass){
            if(password == confirmPass){
                alert("signup sucessfull"); 
            }else{
                alert("Err: password and confirmpass must be same")
            }
                    
        }else{
            alert("All fields are mondatory");
        }
    }
   
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <p className="heading">Sign Up</p>
                <div>
                    <p className="fieldName">Name</p>
                    <input type="text" onChange={(event)=>setName(event.target.value)}/>
                    <p className={name ? "data" : "noData"}>{name ? "" : "Name is Required" }</p>
                </div>
                <div>
                    <p className="fieldName">Email</p>
                    <input type="email" onChange={(event)=>setEmail(event.target.value)}/>
                    <p className={email ? "data" : "noData"}>{email ? "" : "Email is Required" }</p>
                </div>
                <div>
                    <p className="fieldName">Password</p>
                    <input type="password" onChange={(event)=>setPassword(event.target.value)}/>
                    <p className={password ? "data" : "noData"}>{password ? "" : "Password is Required" }</p>
                </div>
                <div>
                    <p className="fieldName">Conform Password</p>
                    <input type="password" onChange={(event)=>setConfirmPass(event.target.value)}/>
                    <p className={confirmPass ? "data" : "noData"}>{confirmPass ? "" : "confirmPass is Required" }</p>
                </div>
                <div>
                    <button>SignUp</button>
                </div>

                
            </form>
        </div>
    )

}

export default Form;