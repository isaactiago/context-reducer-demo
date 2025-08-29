import { createContext, ReactNode, useState } from "react";

type CountContextType = {
    onlineCount: number
    setCount: (n:number) => void
}

export const CountContext = createContext<CountContextType | null>(null);

type Prop = {
    children: ReactNode
}

export const CountProvider = ({children}: Prop) => {

    const [onlineCount,setCount] = useState(45)

    return (
        <CountContext.Provider value={{onlineCount,setCount}}>
            {children}
        </CountContext.Provider>
    )
}
