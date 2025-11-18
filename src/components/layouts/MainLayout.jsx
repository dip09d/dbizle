// src/components/layouts/MainLayout.jsx
import Header from "../header/Header";
import Footer from "../footer/Footer";
import { getData } from "@/libs/getData";
import { cookies } from "next/headers";
export default async function MainLayout({ children }) {
     const cookieStore = await cookies();
    return (
        <div>
            <Header cookieStore={cookieStore}/>
            <main>{children}</main>
            <Footer/>
        </div>
    );
}
