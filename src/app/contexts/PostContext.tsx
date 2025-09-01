import { createContext, Dispatch, ReactNode, useEffect, useReducer, useState } from "react";
import { PostAction, postReducer } from "../reducers/postReducer";

export type PostList = {
    id: number
    title: string
    body: string
}

type PostType = {
    post: Array<PostList>
    //addPost: (title: string, body: string) => void
    dispatch: Dispatch<PostAction>
}

export const PostContext = createContext< PostType |null>(null)

type Props = {
    children: ReactNode
}

const KEY = "post";

export const PostProvider = ({children}: Props) => {
    const [post, dispatch] = useReducer(postReducer,
        JSON.parse(localStorage.getItem(KEY) || '[]') //trasnforma string em array
    )

    //esse exemplo aqui em baixo é para se eu não querer passar o dispach, e sim usar o metodoadddPost
    //usando um useState e não um reducer

   /*  const addPost = (title: string, body: string) => {
        dispatch({
            type: 'add',
            payload: {
                title,
                body
            }
        })
    } */

    useEffect(() => {
        localStorage.setItem(KEY,JSON.stringify(post)) //trasnmforma o array em string
    },[post])

    return (
        <PostContext.Provider
            value={{post, dispatch}}
        >
            {children}
        </PostContext.Provider>
    )
}

//eu uso esse contexto no componente header
