import React,{useState} from "react";
import { useDispatch,useSelector } from "react-redux";
import { updateField } from "../App/InputSlice";
export const Fields = ({field}) => {
    const dispatch = useDispatch()
    return (
        <div className="flex flex-col gap-2">
            <h2 className="">
                {field}
            </h2>
            <input onChange={(e) => {
                // console.log("enter")
                dispatch(updateField({name : field , value : e.target.value}))
            }} className="border border-gray-400 p-4 h-12 rounded-2xl" placeholder={field} name={field} type="text"/>
        </div>
    )
}