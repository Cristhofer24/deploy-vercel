import type React from "react";

export interface TabConfig{
    key:string;
    label:string;
    content:React.ReactNode
}

export interface TabContainerProps {
    tab:TabConfig[];
}