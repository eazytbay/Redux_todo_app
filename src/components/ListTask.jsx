import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/tasks/tasksSlice";
import Task from "./Task";

export default function ListTask() {
  const dispatch = useDispatch();

  // Read from Redux global state
  const items = useSelector((state) => state.tasks.items);
  const filter = useSelector((state) => state.tasks.filter);

  // Apply filter
  const visibleTasks = items.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "not_done") return !t.isDone;
    return true;
  });

  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button
          onClick={() => dispatch(setFilter("all"))}
          disabled={filter === "all"}
        >
          All
        </button>

        <button
          onClick={() => dispatch(setFilter("done"))}
          disabled={filter === "done"}
        >
          Done
        </button>

        <button
          onClick={() => dispatch(setFilter("not_done"))}
          disabled={filter === "not_done"}
        >
          Not Done
        </button>
      </div>

      {visibleTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {visibleTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}