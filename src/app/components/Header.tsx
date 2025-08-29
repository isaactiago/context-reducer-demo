import { use, useContext, useState } from "react"
import { OnlineUsers } from "./OnlineUsers"
import { CountContext } from "../contexts/CountContext"
import { UserLoggedContext } from "../contexts/UserLoggedContext"
import { UserLoggedComponent } from "./UserLoggedComponent"
import { PostContext } from "../contexts/PostContext"
import { ListOfPost } from "./ListOfPost"
import { title } from "process"

export const Header = () => {
    const post = useContext(PostContext)

    const [inputName,setInputName] = useState<string>('')
    const [textArea,setTextArea] = useState<string>('')

    const sendData = (title: string, body: string) => {
        if (title.length == 0  && body.length == 0) { return }

        post?.dispatch({type:'add', payload: {title: title, body: body}})
    }

    return (
       <div className=" text-black bg-gradient-to-br from-blue-100 to-indigo-200 p-6 mt-64">
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
                <header className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-indigo-700 mb-2">Título da Página</h1>
                <p className="text-gray-600">Gerencie e compartilhe suas publicações</p>
                </header>

                <section className="bg-blue-50 p-6 rounded-lg border border-blue-100 mb-8">
                <h2 className="text-xl font-semibold text-blue-800 mb-4">Adicionar Nova Publicação</h2>

                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Título da publicação"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        onChange={e => setInputName(e.target.value)}
                    />

                    <textarea
                        placeholder="Conteúdo da publicação..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        onChange={e => setTextArea(e.target.value)}
                    ></textarea>

                    <div className="flex justify-end">
                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors      shadow-md hover:shadow-lg"
                        onClick={() => sendData(inputName,textArea)}
                    >
                        Publicar
                    </button>
                    </div>
                </div>
                </section>
            </div>

           <ListOfPost />
        </div>
    )
}
