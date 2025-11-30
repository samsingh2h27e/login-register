import react from "react";
import { Image } from "./Image";
import { RegisterInput } from "./RegisterInputs.jsx";
//user_id,name,email,password,phone
export const Register = () => {
    return(
        <div className="flex flex-row h-full w-full">
            <RegisterInput field={["name","email","password","phone"]}/>
            <Image />
        </div>
    )
}