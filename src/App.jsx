import { LuListTodo } from "react-icons/lu";
import {
  MdAutoDelete,
  MdOutlineAdd,
  MdDoneAll,
  MdDelete,
  MdDeleteForever,
  MdEdit,
} from "react-icons/md";
import { RiProgress1Line } from "react-icons/ri";

import "./loader.css";

const toDoList = [
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
  {
    id: "asdfasdfasdf",
    title: "New todo now",
    completed: false,
    notes: "Do before monday",
  },
  {
    id: "asdfasdfasdf2",
    title: "Go to shooping",
    completed: true,
    notes: "Do before thursday. Buy some milk",
  },
];

function App() {
  return (
    <>
      <header className="header-app">
        <div className="container">
          <nav className="nav-container">
            <div className="logo-container">
              <h2>ToDoApp</h2>
              <LuListTodo size={32} />
            </div>
            <div className="nav-actions">
              <button className="button danger-outlined danger ">
                <MdAutoDelete size={24} />
              </button>
              <a className="button outlined">
                <MdOutlineAdd size={24} />
              </a>
            </div>
          </nav>
        </div>
      </header>
      <div className="layout">
        <h1 className="title text-center">Your To-Do list:</h1>
        <div className="container">
          <div className="cards-container">
            {[...toDoList, ...toDoList].map((toDo) => {
              const { id, title, completed, notes } = toDo;
              return (
                <div key={id} className="todo-card">
                  <div className="todo-card-text-container">
                    <p className="todo-card-title line-clamp">
                      {title} asdf asdf asdf a sdf asdf asdf asdf asdf sad
                    </p>
                    <p className="todo-card-notes line-clamp ">
                      <div className="todo-card-note-start" /> {notes} asdasd
                      asdasd asd asd asd asd asd asd asd as asd ad
                    </p>
                  </div>
                  <div className="todo-card-actions">
                    <button
                      className="button ghost todo-action"
                      title={`Change status, current: ${
                        completed ? "Donde" : "Pendging"
                      }`}
                    >
                      {completed ? (
                        <MdDoneAll size={24} className="success" />
                      ) : (
                        <RiProgress1Line size={24} className="loader info" />
                      )}
                    </button>
                    <button
                      className="button danger ghost todo-action"
                      title="Delete this To-Do"
                    >
                      <MdDeleteForever size={24} />
                    </button>
                    <button
                      className="button ghost todo-action"
                      title="Edit this To-Do"
                    >
                      <MdEdit size={24} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
