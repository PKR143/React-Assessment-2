export default function TodoList(){
  const todos = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build a Todo App" },
    { id: 3, task: "Practice JavaScript" },
    { id: 4, task: "Read Documentation" }
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>My Todo List</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((item) => (
          <li
            key={item.id}
            style={{
              margin: "10px 0",
              display: "flex",
              justifyContent: "center",
              gap: "10px"
            }}
          >
            <span>{item.task}</span>
            <button>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
