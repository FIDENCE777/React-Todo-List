"use client";
import { useState } from "react";
import { CursedCheckbox } from "./components/checkbox";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");

  const addList = () => {
    if (text != "") {
      setTodos([
        {
          id: todos.length + 1,
          name: text,
          isCompleted: false,
        },
        ...todos,
      ]);
    }

    setText("");
  };
  const deleteTodo = (id) => {
    const saveTodo = todos.filter((todo) => {
      return todo.id != id;
    });
    setTodos(saveTodo);
  };
  const deleteAll = () => {
    setTodos([]);
  };

  const checkTodo = (id, isCompleted) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          isCompleted: true,
        };
      }
      return todo;
    });
    console.log("new todos", newTodos);

    setTodos(newTodos);
  };
  const Completed = todos.filter((todo) => todo.isCompleted);

  const Uncompleted = todos.filter((todo) => !todo.isCompleted);
  const allshow =
    filter === "All" ? todos : filter === "Checked" ? Completed : Uncompleted;

  return (
    <div className="min-w-screen min-h-screen bg-white flex items-center justify-center flex-col">
      <div className="flex items-center">
        <input
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              addList();
            }
          }}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
          }}
          type="text"
          id="input"
          name=""
          placeholder="Task?"
          className="bg-black w-70 h-15 rounded-md text-white text-center hover: border border-amber-50 "
        />
        <button
          onClick={addList}
          className=" w-30 h-12 bg-black ml-3 hover:bg-green-500 text-white px-6 py-3 rounded-xl transition-all duration-300"
        >
          Add Task
        </button>
        <div>
          <button
            onClick={deleteAll}
            className=" w-30 h-12 bg-black ml-3 hover:bg-green-500 text-white px-6 py-3 rounded-xl transition-all duration-300"
          >
            Delete All
          </button>
        </div>
      </div>
      <div>
        <button
          onClick={() => setFilter("All")}
          className="bg-red-400 rounded-2xl"
        >
          All
        </button>
        <button
          onClick={() => setFilter("Checked")}
          className="bg-red-400 rounded-2xl"
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("Unchecked")}
          className="bg-red-400 rounded-2xl"
        >
          Uncompleted
        </button>
      </div>
      <div
        className="h-70 w-150 bg-amber-50 overflow-y-auto
  scrollbar-thin
  scrollbar-thumb-black
 pl-8 mt-5 rounded-md shadow-2xl"
      >
        {allshow.map((show) => {
          const deleteItem = (id) => {
            setText(text.filter((item) => item.id !== id));
          };
          return (
            <div
              key={show.id}
              className="flex justify-between items-center p-4 bg-white shadow-2xl h-14  mt-5 w-130 rounded-md text-black text-center "
            >
              <CursedCheckbox checkTodo={checkTodo} id={show.id} />
              <div className="flex items-center w-50 h-14 overflow-y-scroll font-bold text-base">
                {show.name}
              </div>
              <button
                onClick={() => deleteTodo(show.id)}
                className="
    bg-black
    text-white
    rounded-full
    p-3

    hover:bg-red-500
    hover:scale-110
    hover:rotate-90
    hover:shadow-lg
    hover:shadow-red-500/40

    active:scale-90
    transition-all duration-300 ease-out
    cursor-pointer
  "
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
