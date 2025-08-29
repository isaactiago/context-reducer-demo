import { useContext } from "react"
import { CountContext } from "../contexts/CountContext"

export const OnlineUsers = () => {
    const count = useContext(CountContext)
    
    const removeUsers = () => {
        count?.setCount(0)
    }


    return (
        <div>
            <p>{count?.onlineCount}</p>
            <button onClick={removeUsers}>Deslogar usuarios</button>
        </div>
    )
}
