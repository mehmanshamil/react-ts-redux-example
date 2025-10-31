import React, { useState } from "react";
import "./App.css";
import Todo from "./Components/Todo";
import { useDispatch, useSelector } from "react-redux";
import { todoAdded } from "./app/fetures/TodoSlice";
import type { TodoType } from "./types/TodoTypes";
import type { RootState } from "./app/store";
const App = () => {
  const [newTodo, setNewTodo] = useState<string>("");
  // const [newTodo,setNewTodo] = React.useState("")

  const { todo } = useSelector((state: RootState) => state.todos);

  const dispatch = useDispatch();

  const getAddtodo = (e: React.ChangeEvent<HTMLInputElement>) :void=> {
    e.preventDefault();
    if (!newTodo.trim()) {
      alert("bir todo daxil edin ");
      return
    }
    const newGenerateTodo: TodoType = {
      id: Math.floor(Math.random() * 999999999),
      content: newTodo,
    };

    dispatch(todoAdded(newGenerateTodo));

    setNewTodo("");
  };

  return (
    <div>
      <h1>TODO Form</h1>
      <form action="">
        <div className="head-form">
          <input
            value={newTodo}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNewTodo(e.target.value)
            }
            type="text"
          />
          <button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => getAddtodo(e)}
          >
            Add
          </button>
        </div>
      </form>
      <div className="todoContainer">
        <ul className="todos">
          {todo && todo.map((item) => <Todo key={item.id} todoElement={item} />)}
        </ul>
      </div>
    </div>
  );
};

export default App;
