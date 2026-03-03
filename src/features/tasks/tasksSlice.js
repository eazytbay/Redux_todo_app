import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: "1", description: "Learn Redux basics", isDone: false },
    { id: "2", description: "Build Todo app", isDone: true },
  ],
  filter: "all", // "all" | "done" | "not_done"
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // Add task: we generate id + normalize description here
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(description) {
        return {
          payload: {
            id: nanoid(),
            description: description.trim(),
            isDone: false,
          },
        };
      },
    },

    // Toggle done/undone
    toggleTask(state, action) {
      const id = action.payload;
      const task = state.items.find((t) => t.id === id);
      if (task) task.isDone = !task.isDone;
    },

    // Edit description
    editTask(state, action) {
      const { id, description } = action.payload;
      const task = state.items.find((t) => t.id === id);
      if (task) task.description = description.trim();
    },

    // Filter: all/done/not_done
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;