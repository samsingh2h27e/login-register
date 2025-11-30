import react from "react";
import { LoginInput } from "./LoginInputs";
import { Image } from "./Image";
export const Login = () => {
    return (
        <div className="flex flex-row h-full w-full">
            <LoginInput field={["email","password"]} Parent="login"/>
            <Image />
        </div>
    )
}