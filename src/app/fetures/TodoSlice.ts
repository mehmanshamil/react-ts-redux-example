import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { TodoInital, TodoType } from "../../types/TodoTypes";

const initialState: TodoInital = {
  todo: [],
  //   3,4,5
};

export const TodoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    todoAdded: (state: TodoInital, action: PayloadAction<TodoType>) => {
      state.todo = [...state.todo, action.payload];
    },
    todoDelete: (state: TodoInital, action: PayloadAction<number>) => {
      state.todo = [...state.todo.filter((item) => item.id != action.payload)];
    },
    todoUpdate: (state: TodoInital, aciton: PayloadAction<TodoType>) => {
      state.todo = [
        ...state.todo.map((item) =>
          item.id == aciton.payload.id ? aciton.payload : item
        ),
      ];
    },
  },
});

export const { todoAdded, todoDelete ,todoUpdate } = TodoSlice.actions;

export default TodoSlice.reducer;
