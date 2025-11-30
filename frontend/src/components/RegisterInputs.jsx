import React from "react";
import { Fields } from "./Fields";
import axios from "axios";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
export const RegisterInput = ({field}) =>{
    const nav = useNavigate()
    const fieldSet = useSelector((state)=>{
        return state.input
    })
    async function handleClick(e) {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:3000/register',fieldSet);
            console.log(response)
            if(response.data==='newUser'){
                nav('/login')
            }
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className="h-screen w-1/2 flex flex-col justify-center items-center bg-[#F8F3F3]">
            <div className="h-full w-1/2 flex flex-col gap-5 m-auto mt-10">
                <div className="flex flex-col w-full gap-3"> 
                    <h1 className="text-4xl font-poppins font-semibold ml-12">
                        Greetings
                    </h1>
                    <p className="font-light ml-12">
                        Welcome! Please enter your details.
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                {field.map((u,index)=>(
                    <Fields key={index} field = {u}/>
                ))}
                </div>
                <div className="">
                    <button  onClick={handleClick} className="w-full bg-[#EA454C] border border-gray-400 p-4 h-12 rounded-2xl text-white pt-3">
                        Sign up
                    </button>
                </div>
                <div>
                    <button className="w-full border border-gray-400 p-4 h-12 rounded-2xl font-semibold pt-3">
                        Sign up with google
                    </button>
                </div>
            </div>
        </div>
    )
}