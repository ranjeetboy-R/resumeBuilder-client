import { Signika_Negative } from "next/font/google";
import "./globals.css";
import InternetProvider from "./InternetProvider";
import { Toaster } from "react-hot-toast";

const signika_Negative = Signika_Negative({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700']
});

export const metadata = {
  title: "RunCV - Online Resume Builder",
  description:
    "Build professional resumes online with modern ATS-friendly templates. Create, edit, and download your resume instantly.",
  keywords: [
    "Resume Builder",
    "CV Maker",
    "Online Resume Creator",
    "ATS Resume",
    "Professional Resume"
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${signika_Negative.className} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <InternetProvider />
        <Toaster />
      </body>
    </html>
  );
}
