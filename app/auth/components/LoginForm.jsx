"use client";

import { Mail, Lock, Eye, EyeOff, Loader } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useUserStore from "@/app/store/useUserStore";

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("user");
    const [userRedirect, setUserRedirect] = useState(false);

    const { userLogin, userLoading } = useUserStore();

    const router = useRouter();

    const emptyForm = {
        email: "",
        password: "",
    }

    const [formData, setFormData] = useState(emptyForm);

    const handleInput = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const FormSubmit = async (e) => {
        e.preventDefault();
        if (role === "user") {
            const res = await userLogin(formData);

            if (res?.success) setUserRedirect(true);
        }

    };

    useEffect(() => {
        if (userRedirect) router.replace("/user");
    }, [userRedirect]);

    return (
        <form onSubmit={FormSubmit} className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">

            {/* Heading */}
            <div className="mb-6 text-center">
                <h1 className="text-xl font-semibold">
                    Sign in to Run CV Application
                </h1>
                <p className="text-sm text-zinc-400">
                    Ship Faster and Focus on Growth.
                </p>
            </div>

            {/* Role Buttons */}
            <div className="flex gap-2 mb-4">
                <button type="button" onClick={() => { setRole("user"); setFormData(emptyForm) }} className={`${role === "user" ? 'border-zinc-500 bg-zinc-700' : 'bg-zinc-800'} border border-transparent w-full cursor-pointer py-2 rounded-lg`}>
                    Login as User
                </button>
                <button type="button" onClick={() => { setRole("admin"); setFormData(emptyForm) }} className={`${role === "admin" ? 'border-zinc-500 bg-zinc-700' : 'bg-zinc-800'} border border-transparent w-full cursor-pointer py-2 rounded-lg`}>
                    Login as Admin
                </button>
            </div>

            {/* Email */}
            <div className="mb-3">
                <label className="text-sm text-zinc-400">Email id *</label>
                <div className="flex items-center mt-1 bg-zinc-800 rounded-lg px-3">
                    <Mail size={16} className="text-zinc-400" />
                    <input
                        autoComplete="off"
                        name='email'
                        type='email'
                        value={formData?.email}
                        required
                        placeholder="Enter your email address"
                        onChange={handleInput}
                        className="w-full bg-transparent outline-none p-2 text-sm"
                    />
                </div>
            </div>

            {/* Password */}
            <div className="mb-3">
                <label className="text-sm text-zinc-400">Password*</label>
                <div className="flex items-center mt-1 bg-zinc-800 rounded-lg px-3">
                    <Lock size={16} className="text-zinc-400" />
                    <input
                        autoComplete="off"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleInput}
                        className="w-full bg-transparent outline-none p-2 text-sm"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                </div>
            </div>

            {/* Remember */}
            <div className="flex justify-between text-sm mb-4">
                <label className="flex items-center gap-2 text-zinc-400">
                    <input type="checkbox" /> Remember Me
                </label>
                <button type="button" className="text-blue-400">Forgot Password?</button>
            </div>

            <button disabled={userLoading} className="disabled:opacity-50 disabled:cursor-not-allowed w-full flex items-center justify-center gap-2 cursor-pointer hover:bg-zinc-100 bg-zinc-200 text-black mt-5 py-2 rounded-lg">
                {
                    (userLoading) &&
                    <Loader className="size-5 animate-spin" />
                }
                {
                    (userLoading) ?
                        'Sign in...' : 'Sign in'
                }
            </button>

            <p className="text-center text-sm text-zinc-400 mt-4">
                New on our platform?
                <span onClick={() => router.push("/auth/signup")} className="ml-2 text-white cursor-pointer">
                    Create an account
                </span>
            </p>
        </form>
    );
}