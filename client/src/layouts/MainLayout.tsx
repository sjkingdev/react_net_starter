import Navbar from "./Navbar";

import type { ReactNode } from "react";


interface MainLayoutProps {
    children: ReactNode;
}


export default function MainLayout({
    children
}: MainLayoutProps) {

    return (
        <>
            <Navbar />

            <main>
                {children}
            </main>
        </>
    );
}