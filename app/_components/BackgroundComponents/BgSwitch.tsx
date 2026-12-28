"use client";

import { usePathname } from "next/navigation";
import Background from "./Background";


export default function BgSwitch() {
    const pathname = usePathname();
    if (pathname.startsWith("/articles/")) return null;
    return <Background />;
}