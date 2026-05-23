import useUserStore from '@/app/store/useUserStore';
import { Loader2, Trash2, X } from 'lucide-react'
import React, { useState } from 'react'

const DeleteAccount = ({ deleteModal, setDeleteModal, userId }) => {
    const [password, setPassword] = useState('');
    const { deleteAccount, accountDltLoading, logoutUser } = useUserStore();

    const confirmDelete = async () => {
        if (password) {
            const res = await deleteAccount(password);
            if (res && res.success) {
                await logoutUser();
                window.location.replace("/");
            }
        }
    }

    return (
        <div className={`${deleteModal ? 'scale-100' : 'scale-0'} transition-all h-screen w-full fixed top-0 left-0 z-50 flex items-center justify-center md:p-0 p-5 bg-zinc-900`}>
            <div className="w-130 h-fit border border-zinc-600 p-7 bg-zinc-800/50 rounded-xl hover:border-zinc-500 transition-all flex flex-col">
                <div className="flex flex-col gap-5">
                    <label className='text-zinc-400 font-bold text-lg mb-2'>Permanently Delete Your Account - {userId}</label>
                    <input value={password} autoComplete='off' type='text' name='password' required onChange={(e) => setPassword(e.target.value)} placeholder='Confirm password to delete your account...' className="border border-zinc-500 hover:border-zinc-400 transition-all rounded w-full p-2.5 hover:bg-zinc-800/30 text-zinc-200" />
                </div>

                <div className="flex md:justify-end">
                    <button disabled={accountDltLoading} type='button' onClick={confirmDelete} className="disabled:cursor-not-allowed disabled:opacity-50 md:w-fit w-full float-right mt-7 flex justify-center gap-2 px-7 cursor-pointer py-3 rounded-lg transition-all active:scale-90 duration-200 hover:bg-red-700 bg-red-800 text-white">
                        {
                            accountDltLoading ?
                                <div className="flex items-center gap-2">
                                    <Loader2 className='animate-spin' />
                                    Account deleting...
                                </div>
                                :
                                <div className="flex items-center gap-2">
                                    <Trash2 className='size-4' />
                                    Permanent Delete
                                </div>
                        }
                    </button>
                </div>
            </div>

            <button type='button' onClick={() => { setDeleteModal(false); setPassword('') }} className="absolute top-5 right-5 p-2 border border-zinc-500 text-zinc-200 rounded-md hover:bg-zinc-800 cursor-pointer">
                <X />
            </button>
        </div>
    )
}

export default DeleteAccount