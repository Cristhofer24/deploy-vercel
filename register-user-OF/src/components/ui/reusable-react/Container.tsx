import React from "react"

type ContainerProps = {
    children: React.ReactNode;
  };

export default function Container({children }:any) {
  return (
    <div className="flex flex-col justify-center border-2 border-quantumGrey rounded-md p-4 sm:p-8 w-full min-h-[500px] ">
        {children}
    </div>
  )
}

