import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

export default function App() {
  return (
    <div style={{ maxWidth: 650, margin: "40px auto", padding: 16 }}>
      <h1> Redux ToDo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}