import React, { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import type { TodoType } from "../types/TodoTypes";
import { useDispatch } from "react-redux";
import { todoDelete, todoUpdate } from "../app/fetures/TodoSlice";
import { FaCheck } from "react-icons/fa";

const Todo = ({ todoElement }: any) => {
  const [chechk, setChechk] = useState<boolean>(false);
  const [updateText, setupdateText] = useState<string>(todoElement.content);
  const dispatch = useDispatch();

  const getDelete = (): void => {
    dispatch(todoDelete(todoElement.id));
  };

  const getUpdate = (): void => {
    setChechk(!chechk);
    const newUpdateTodo : TodoType= {
        id:todoElement.id,
        content:updateText
    }
    dispatch(todoUpdate(newUpdateTodo))
  };

  return (
    <li>
      {chechk ? (
        <input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setupdateText(e.target.value)
          }
          type="text"
          value={updateText}
        />
      ) : (
        todoElement.content
      )}

      <div className="otherSetting">
        <FaTrashAlt onClick={getDelete} />
        {chechk ? (
          <FaCheck onClick={getUpdate} />
        ) : (
          <FaPen onClick={getUpdate} />
        )}
      </div>
    </li>
  );
};

export default Todo;
