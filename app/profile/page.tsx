"use client"
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";    
import { useRouter } from "next/navigation";
import React , { useState } from "react";


export default function ProfilePage() {
    const [data, setData] = useState('nothing');
    const router = useRouter();
    
    const logut = async() => {
        try {
            await axios.get("/api/users/logout");
            toast.success("Logout successful");
            router.push("/login");

        } catch ( error : any) {
            console.log(error.message);

            toast.error(error.message);
            
        }
    }
    const getUserDetails = async() => {
        const res = await axios.get("/api/users/me");
        console.log(res.data);
        console.log("ID =>", res.data.data?._id);

        setData(res.data.data._id);
        
    }       


    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile Page</p>
            <h2
                className="p-1 rounded bg-green-500 "
            >
            {   data === 'nothing' ? 'Nothing' : 
                <Link 
                    href = {`/profile/${data}`}>
                {data}
                </Link>
            }
            </h2>
            <hr />

            <button
                className="p-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded "
                onClick={logut}
            >
                Logout
            </button>

            <button
                className="p-4 mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded  "
                onClick={getUserDetails}
            >
                Get User Details        
            </button>

        </div>
    );
}