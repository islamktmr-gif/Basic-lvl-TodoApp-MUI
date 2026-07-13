import { createSlice } from "@reduxjs/toolkit";

const getInitialTodos = () => {
  const storedTodos = localStorage.getItem("todos");
  if (storedTodos) {
    return JSON.parse(storedTodos);
  }
  return [];
};

const initialState = {
  todos: getInitialTodos(),
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);

      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    removeTodo: (state, action) => {
      const index = action.payload;

      if (index >= 0 && index < state.todos.length) {
        state.todos.splice(index, 1);
        localStorage.setItem("todos", JSON.stringify(state.todos));
      }
    },
    editTodo: (state, action) => {
      const { index, text } = action.payload;

      if (index >= 0 && index < state.todos.length) {
        state.todos[index] = text;
        localStorage.setItem("todos", JSON.stringify(state.todos));
      }
    },
  },
});

export const { addTodo, removeTodo, editTodo } = todoSlice.actions;

export default todoSlice.reducer;
