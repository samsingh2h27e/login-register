import {React , useEffect} from "react";
import '../App.css'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

export const Home = () =>{
    const nav = useNavigate()
    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await axios.get("http://localhost:3000/", {
                    withCredentials: true,
                });
                console.log(res)
                if(res.data === "no token"){
                    nav('/login');
                    return;
                }
            } catch (err) {
                console.log(err);
            }
        }
        fetchUser();
    },[]);
    return(
        <h1 className="">
            hello you are in homepage
        </h1>
    )
}