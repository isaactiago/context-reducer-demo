import { PostList } from "../contexts/PostContext"

type AddAction = {
    type: string
    payload: {
        title: string
        body: string
    }
}

export type PostAction = AddAction //pode ter mas ações cauqi  como remover e tals ...

export const postReducer = (post: PostList[], action: PostAction) => {
    switch (action.type) {
        case 'add':
            return [
                ...post,
                {
                    id: post.length,
                    title: action.payload.title,
                    body: action.payload.body
                }
            ]

        default:
            return post
    }
}
