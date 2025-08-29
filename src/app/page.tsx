'use client'
import { useReducer, useState } from "react";
import { VideoPlayer } from "./components/VideoPlayer";
import { CountContext, CountProvider } from "./contexts/CountContext";
import { Header } from "./components/Header";
import { UserLoggedProvider } from "./contexts/UserLoggedContext";
import { Footer } from "./components/Footer";
import { PostProvider } from "./contexts/PostContext";

/* type Task = { id: number; text: string; done: boolean };

type AddAction = {
  type: 'add'
  payload: {
    text: string
  }

}

type handleDeleteTaskAction = {
  type: 'delete'
  payload: {
    taskId: number
  }
}

type Action = AddAction |  handleDeleteTaskAction

const initialTasks: Task[] = [

]; */

export default function Home() {
  //const [playing,setPlaying] = useState(false) isso aqui é para o effect

 /*  const [tasks, dispatch] = useReducer(toDoListReducer, initialTasks);
  const [inputValue, setInputValue] = useState("");


  function handleAddTask(text: string) {
    if (!text.trim()) return;

    dispatch({
      type: 'add',
      payload: {
        text: text
      }
    })
    setInputValue("");
  }

  function handleDeleteTask(taskId: number) {
    dispatch({
      type: 'delete',
      payload: {
        taskId: taskId
      }
    })
  }

  function toDoListReducer(tasks: Task[], action: Action) {
    switch (action.type) {
      case 'add': {
        return [
          ...tasks,
          {
            id: tasks.length,
            text: action.payload.text,
            done: false,
          }
        ]
      }

      case 'delete': {
        return tasks.filter(f => f.id != action.payload.taskId)
      }

      default: {
        return tasks
      }
    }
  } */



  return (
    <div className="">
      {/* <div>{playing ? 'Rodando' : 'Parado'}</div>


        <VideoPlayer
          isPlaying={playing}
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        />


      <button onClick={() => setPlaying(!playing)}>Pause/Continue</button> */}


      {/* <h1>Prague itinerary</h1>
      <div className="flex gap-2">
        <input
          className="bg-amber-400 px-2 py-1 rounded"
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Nova tarefa..."
        />
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={() => handleAddTask(inputValue)}
        >Adicionar</button>
      </div>
      <div>

        {tasks.map(item => {

          return <div key={item.id}>
            <input
              id={`${item.id}`}
              type="checkbox"
              checked={item.done}
            />
            <label htmlFor={`${item.id}`}>{item.text}</label>
            <button onClick={() => handleDeleteTask(item.id)}>Delete</button>
          </div>
        })}
      </div> */}

      {/* <CountProvider>
          <Header />
      </CountProvider> */}


      {/* <UserLoggedProvider>
        <Header />
      </UserLoggedProvider> */}


      <PostProvider>
        <Header />
        <Footer />
      </PostProvider>
    </div>
  );
}

