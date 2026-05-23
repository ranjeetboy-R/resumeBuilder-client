"use client";

import { Mail, Lock, Eye, EyeOff, UserPen, Redo, Loader } from "lucide-react";
import { useState, useEffect } from "react";
import useUserStore from "@/app/store/useUserStore";
import { useRouter } from "next/navigation";

export default function SignupForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [redirect, setRedirect] = useState(false);
    const router = useRouter();

    const { userSignup, userLoading } = useUserStore();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const FormSubmit = async (e) => {
        e.preventDefault();
        const res = await userSignup(formData);

        if (res?.success) setRedirect(true);
    };

    useEffect(() => {
        if (redirect) router.replace("/user");
    }, [redirect])

    return (
        <form onSubmit={FormSubmit} className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">

            {/* Heading */}
            <div className="mb-6 text-center">
                <h1 className="text-xl font-semibold">
                    Sign up to Run CV Application
                </h1>
                <p className="text-sm text-zinc-400">
                    Ship Faster and Focus on Growth.
                </p>
            </div>

            {/* Name */}
            <div className="mb-3">
                <label className="text-sm text-zinc-400">Name*</label>
                <div className="flex items-center mt-1 bg-zinc-800 rounded-lg px-3">
                    <UserPen size={16} className="text-zinc-400" />
                    <input required autoComplete="off" placeholder="Enter your name" name="name" onChange={handleInput} className="w-full p-2 bg-transparent" />
                </div>
            </div>

            {/* Email */}
            <div className="mb-3">
                <label className="text-sm text-zinc-400">Email address*</label>
                <div className="flex items-center mt-1 bg-zinc-800 rounded-lg px-3">
                    <Mail size={16} className="text-zinc-400" />
                    <input required autoComplete="off" placeholder="Enter your email address" name="email" type="email" onChange={handleInput} className="w-full p-2 bg-transparent" />
                </div>
            </div>

            {/* Password */}
            <div className="mb-3">
                <label className="text-sm text-zinc-400">Password*</label>
                <div className="flex items-center mt-1 bg-zinc-800 rounded-lg px-3">
                    <Lock size={16} className="text-zinc-400" />
                    <input required autoComplete="off"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        onChange={handleInput}
                        placeholder="Enter password"
                        className="w-full p-2 bg-transparent"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                </div>
            </div>

            <button disabled={userLoading} className="disabled:opacity-50 disabled:cursor-not-allowed w-full flex items-center justify-center gap-2 cursor-pointer hover:bg-zinc-100 bg-zinc-200 text-black py-2 rounded-lg mt-5">
                {
                    userLoading &&
                    <Loader className="size-5 animate-spin" />
                }
                {
                    userLoading ?
                        'Sign up...' : 'Sign up'
                }
            </button>

            <p className="text-center text-sm text-zinc-400 mt-4">
                Already have and account?
                <span onClick={() => router.push("/auth/login")} className="ml-2 cursor-pointer text-white">
                    Login now
                </span>
            </p>
        </form>
    );
}