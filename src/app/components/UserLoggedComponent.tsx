import { use, useContext } from "react"
import { UserLoggedContext } from "../contexts/UserLoggedContext"

export const UserLoggedComponent = () => {
    const user = useContext(UserLoggedContext)

    user?.setLogged(true)

    if (! user?.isLogged) {
        return
    }

    const handleUser = () => {
        user.setLogged(true)
        user.setName('Nome trovasdo')
    }

    return (
        <div>
            {user.name && (
                <>
                    <div> Usuario logado: {user.name}</div>

                    <button onClick={handleUser}>trocar usuaroi</button>
                </>
            )}
        </div>
    )
}
