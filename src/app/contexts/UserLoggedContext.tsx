import { createContext, ReactNode, useState } from "react";

type UserLoggedType = {
    name: string
    setName: (n: string) => void
    isLogged: boolean
    setLogged: (l: boolean) => void
}

type Props = {
    children: ReactNode
}

export const UserLoggedContext = createContext<UserLoggedType | null>(null)

export const UserLoggedProvider = ({children}: Props) => {
    const [name, setName] = useState<string>('isaac')
    const [isLogged, setLogged] = useState<boolean>(false)

    return (
        <UserLoggedContext.Provider value={{name,setName,isLogged,setLogged}}>
                {children}
        </UserLoggedContext.Provider>
    )
}
