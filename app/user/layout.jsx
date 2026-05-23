"use client"

import { LogOut, ShieldUser, UserLock, Wallet, X } from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation'
import { RiMenu3Fill } from 'react-icons/ri'
import Loading from '../Loading'
import useUserStore from '../store/useUserStore'
import { userPageItems } from '@/public/assests';
import toast from 'react-hot-toast';

const userLayout = ({ children }) => {
    const { user, userLoading, logoutUser, getProfile } = useUserStore();
    const pathname = usePathname() || '/user';
    const [openAside, setOpenAside] = useState(false)
    const [phoneMenuOpen, setPhoneMenuOpen] = useState(false)
    const asideDiv = useRef();

    useEffect(() => {
        getProfile();
    }, []);

    useEffect(() => {
        function handleClickOutside(e) {
            if (asideDiv.current && !asideDiv.current.contains(e.target)) {
                setPhoneMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [])

    const logout = async () => {
        const res = await logoutUser();
        if (res && res.success) {
            toast.success(res.message)
            window.location.replace("/auth/login");
        }
    }

    return (
        <div className='h-screen w-full md:flex bg-linear-to-r from-zinc-100 via-zinc-50 to-zinc-50 overflow-hidden'>

            {/* Desktop Menu */}
            <aside
                onMouseEnter={() => setOpenAside(true)}
                onMouseLeave={() => setOpenAside(false)}
                className={`relative ${openAside ? "w-[25%] p-8" : "w-[60px] items-center py-5 "
                    } transition-all duration-300 flex-col shadow-[3px_3px_10px_rgba(0,0,0,0.1)] border border-slate-200 bg-slate-50 md:flex hidden h-screen`}
            >
                <div className={`flex ${openAside ? "justify-between" : "justify-end"}`}>
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={80}
                        height={50}
                        priority
                        className={`${openAside ? "block" : "hidden"} w-auto object-contain`}
                    />
                    {
                        !openAside &&
                        <Image src='/cv.png' alt='cv' width={30} height={30} className='aspect-square' />
                    }
                </div>

                <div className="flex flex-col mb-20 pb-5 h-screen overflow-y-scroll scrollbar-none">

                    <div className={`${openAside ? 'block' : 'hidden'} flex flex-col pb-10 mt-5`}>
                        <h1 className={`text-slate-700 mt-3 text-2xl justify-center flex capitalize font-semibold items-center gap-2`}>{user?.name}
                        </h1>

                        <p className='text-center mt-1 text-zinc-500'>Email Id : {user?.email}</p>
                    </div>

                    <div className={`${openAside ? '' : 'mt-10'} flex flex-col gap-2`}>
                        {userPageItems.map((item, index) => (
                            <Link
                                href={item.href}
                                key={index}
                                className={`${pathname === item.href
                                    ? `border-green-600 ${openAside ? 'bg-green-100 text-green-800 scale-105' : ''}`
                                    : "border-transparent text-slate-600"
                                    } ${openAside ? "items-center hover:bg-green-100" : "justify-center bg-transparent"} rounded-r-md border-l-3 pl-2 flex gap-2 py-1.5 transition-all duration-200 `}
                            >
                                <item.icon className={`${openAside ? 'size-4' : 'size-5'}`} />
                                <h1 className={`font-medium ${openAside ? "block" : "hidden"}`}>{item.title}</h1>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className={`${openAside ? 'p-5' : 'flex items-center justify-center'} absolute bottom-5 left-0 w-full`}>
                    <div className={`text-slate-700 hover:bg-slate-100 border border-zinc-300 rounded-xl flex items-center ${openAside ? 'justify-between px-5 py-3' : 'justify-center px-0 py-0 w-10 h-10'} `}>
                        <div className="flex items-center gap-2">
                            <UserLock className={`${openAside ? 'block' : 'hidden'} size-5`} />
                            <p className={`${openAside ? 'block' : 'hidden'}`}>{user?.email}</p>
                        </div>
                        <button onClick={logout} className="cursor-pointer">
                            <LogOut className='size-5' />
                        </button>
                    </div>
                </div>
            </aside>

            <div className={`flex-1 p-5 md:mt-0 mt-15 h-screen overflow-y-auto [overflow-style:none] scrollbar-none`}>
                {children}
            </div>

            {/* Mobile Menu  */}
            <aside ref={asideDiv} className={`${phoneMenuOpen ? "translate-y-0" : "-translate-y-full"
                } transition-all z-50 absolute top-0 left-0 p-5 duration-200 w-80  flex-col border border-slate-200 bg-slate-50 flex md:hidden rounded-b-xl h-screen`}
            >
                <div className={`flex justify-between`}>
                    <a href='/userApp' className={`relative`}>
                        <Image
                            src="/logo.png"
                            alt="Logo"
                            width={80}
                            height={50}
                            priority
                            className={`object-contain h-auto w-auto`}
                        />
                        <div className={`absolute top-0 left-0 bg-amber-300/10 w-full h-full blur-xl`}></div>
                    </a>

                    <button
                        onClick={() => setPhoneMenuOpen(false)}
                        className={`w-8 h-8 border border-slate-600 rounded-md text-slate-700 aspect-square transition-all cursor-pointer flex justify-center items-center`}
                    >
                        <X className={`size-5`} />
                    </button>
                </div>

                <div className="flex flex-col mb-20 pb-5 h-screen overflow-y-scroll scrollbar-none">

                    <div className={`flex flex-col pb-10 mt-5`}>
                        <h1 className={`text-slate-700 mt-3 text-2xl justify-center flex capitalize font-semibold items-center gap-2`}>{user?.name}
                        </h1>

                        <p className='text-center mt-1 text-zinc-500'>Email Id : {user?.email}</p>
                    </div>

                    <div className={`flex flex-col gap-2`}>
                        {userPageItems.map((item, index) => (
                            <Link
                                onClick={() => setPhoneMenuOpen(false)}
                                href={item.href}
                                key={index}
                                className={`
                                    rounded-r-md border-l-4 pl-2 flex gap-2 py-1.5 transition-all duration-200
                                    ${pathname === item.href
                                        ?
                                        `border-green-600 ${phoneMenuOpen ? 'bg-green-100 text-green-800 scale-y-105' : ''}`
                                        : "border-transparent text-slate-600"
                                    } 
                                    ${phoneMenuOpen ? "items-center hover:bg-green-100"
                                        :
                                        "justify-center bg-transparent"} 
                                         `}
                            >
                                <item.icon className='size-4' />
                                <h1 className={`font-medium`}>{item.title}</h1>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className={`flex items-center justify-center absolute bottom-5 left-0 w-full`}>
                    <div className={`text-slate-700 hover:bg-slate-100 border border-zinc-300 w-full px-3 mx-3 rounded-xl flex items-center justify-between py-3`}>
                        <div className="flex items-center gap-2">
                            <UserLock className={` size-5`} />
                            <p>{user?.email}</p>
                        </div>
                        <button onClick={logout} className="cursor-pointer">
                            <LogOut className='size-5' />
                        </button>
                    </div>
                </div>
            </aside>

            <nav className="shadow-md shadow-zinc-600/10 backdrop-blur-xl bg-white fixed top-0 left-0 md:hidden w-full flex justify-between items-center p-5">
                <a href='/userApp' className={`relative`}>
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={80}
                        height={40}
                        priority
                        className={`object-contain w-auto`}
                    />
                    <div className={`absolute top-0 left-0 bg-amber-300/10 w-full h-full blur-xl`}></div>
                </a>

                <button
                    onClick={() => setPhoneMenuOpen(true)}
                    className={`w-8 h-8 border border-slate-300 rounded-md text-slate-700 aspect-square transition-all cursor-pointer flex justify-center items-center`}
                >
                    <RiMenu3Fill className={`size-4`} />
                </button>
            </nav>

            {
                userLoading &&
                <Loading color="white" />
            }

            {
                phoneMenuOpen &&
                <div className="fixed top-0 left-0 bg-black/60 w-full h-full"></div>
            }
        </div>
    )
}

export default userLayout