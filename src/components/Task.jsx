import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../features/tasks/tasksSlice";

export default function Task({ task }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.description);

  const save = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;

    dispatch(editTask({ id: task.id, description: trimmed }));
    setIsEditing(false);
  };

  return (
    <div style={styles.row}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {!isEditing ? (
        <span
          style={{
            ...styles.text,
            textDecoration: task.isDone ? "line-through" : "none",
            opacity: task.isDone ? 0.6 : 1,
          }}
        >
          {task.description}
        </span>
      ) : (
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          style={styles.editInput}
        />
      )}

      {!isEditing ? (
        <button onClick={() => setIsEditing(true)}>Edit</button>
      ) : (
        <>
          <button onClick={save}>Save</button>
          <button
            onClick={() => {
              setIsEditing(false);
              setDraft(task.description);
            }}
          >
            Cancel
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    border: "1px solid #ddd",
    padding: 10,
    borderRadius: 8,
  },
  text: {
    flex: 1,
  },
  editInput: {
    flex: 1,
    padding: 8,
  },
};