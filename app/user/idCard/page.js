"use client";

import useUserStore from "@/app/store/useUserStore";
import html2canvas from "html2canvas-pro";
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";

const IdCard = () => {
  const { user, allResumes } = useUserStore();
  const [resumes, setResumes] = useState([]);


const QRCode = dynamic(() => import("react-qr-code"), {
  ssr: false,
});

  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/user`
      : "";

  const downloadResumeImage = async () => {
    const idCard = document.getElementById("IdPreview");

    if (!idCard) return;

    try {
      const canvas = await html2canvas(idCard, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const image = canvas.toDataURL("image/png", 1.0);

      const link = document.createElement("a");

      link.href = image;
      link.download = "idCard.png";

      link.click();

    } catch (error) {
      toast.error('Internal server error')
    }
  };

  useEffect(() => {
    const gettingResumes = async () => {
      const res = await allResumes();
      if (res && res.success) {
        setResumes(res.resumes.length)
      }
    }
    gettingResumes();
  }, [])

  useEffect(() => {
    if (user?.name) {
      document.title = `${user.name}-ID-Card`;
    }
  }, [user]);

  return (
    <div className="h-[90vh] flex flex-col justify-center items-center">

      {/* CARD */}
      <div
        id="IdPreview"
        className="print-area max-w-90 w-full rounded-xl overflow-hidden shadow-2xl relative text-white border border-zinc-300"
      >

        {/* TOP HEADER */}
        <div className="py-3 bg-linear-to-r from-emerald-500 via-cyan-500 to-blue-500 flex items-center justify-center">
          <h1 className="text-xl font-bold tracking-[1px]">
            Run CV - Resume Builder
          </h1>
        </div>

        {/* PROFILE */}
        <div className="bg-zinc-900 px-6 py-5 flex flex-col items-center relative">
          <h2 className="text-2xl font-bold capitalize">
            {user?.name}
          </h2>

          <p className="text-xs mt-2 text-zinc-400">
            ID: {user?._id}
          </p>

          <div
            className={`mt-3 px-4 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400`}
          >
            ACTIVE MEMBER
          </div>
        </div>

        {/* DETAILS */}
        <div className="bg-zinc-950 px-6 py-5 text-sm space-y-3">
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-400">Full Name</span>
            <span className="truncate max-w-45 capitalize">{user?.name}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-400">Email</span>
            <span className="truncate max-w-45">{user?.email}</span>
          </div>

          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-400">Total Resumes</span>
            <span>{resumes || '0'}</span>
          </div>

        </div>

        {/* FOOTER */}
        <div className="bg-zinc-900 px-6 py-4 flex justify-between items-center">
          <div className="w-14 h-14 border border-zinc-400 rounded flex items-center justify-cente text-zinc-400">
            <QRCode
              value={url}
              size={60}
            />
          </div>

          <div className="text-right">
            <p className="text-[10px] text-zinc-500">
              Run CV Platform
            </p>
            <p className={`text-green-400 text-xs font-semibold`}>VERIFIED USER</p>
          </div>
        </div>

        {/* EFFECTS (hidden in print) */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/20 blur-3xl rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/20 blur-3xl rounded-full" />
      </div>

      {/* PRINT BUTTON */}
      <button
        onClick={downloadResumeImage}
        className="no-print mt-5 cursor-pointer mb-6 px-6 py-2 rounded bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition shadow-lg"
      >
        Print ID Card
      </button>
    </div>
  );
};

export default IdCard;