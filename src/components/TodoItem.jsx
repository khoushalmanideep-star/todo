function TodoItem({ todo, deleteTodo, toggleComplete }) {
    return (
        <div className="todo-item">
            <span
                className={todo.completed ? "completed" : ""}
                onClick={() => toggleComplete(todo.id)}
            >
                {todo.text}
            </span>

            <div className="todo-actions">
                <button className="done-btn" onClick={() => toggleComplete(todo.id)}>
                    {todo.completed ? "Undo" : "Done"}
                </button>
                <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TodoItem;