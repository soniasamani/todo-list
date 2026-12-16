import { useState } from 'react';
import TextInputWithLabel from '../../../shared/TextInputWithLabel.jsx';
import { isValidTodoTitle } from '../../../utils/todoValidation.js';

function TodoListItem({ todo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);

  const isCompleted =
    todo.isCompleted === true ||
    todo.isCompleted === 1 ||
    todo.isCompleted === 'true';

  function handleEdit(event) {
    event.preventDefault();
    setWorkingTitle(todo.title);
    setIsEditing(true);
  }

  function handleChange(event) {
    setWorkingTitle(event.target.value);
  }

  function handleCancel() {
    setWorkingTitle(todo.title);
    setIsEditing(false);
  }

  function handleToggleComplete(event) {
    onUpdateTodo({
      ...todo,
      isCompleted: event.target.checked,
    });
  }

  function handleUpdate(event) {
    event.preventDefault();

    if (!isEditing) return;

    const updatedTitle = workingTitle.trim();

    if (!isValidTodoTitle(updatedTitle)) return;

    onUpdateTodo({
      ...todo,
      title: updatedTitle,
      isCompleted,
    });

    setIsEditing(false);
  }

  return (
    <li>
      <form onSubmit={handleUpdate}>
        {isEditing ? (
          <>
            <TextInputWithLabel
              elementId={`editTodo${todo.id}`}
              labelText="Edit Todo"
              value={workingTitle}
              onChange={handleChange}
            />

            <button
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleUpdate}
              disabled={!isValidTodoTitle(workingTitle)}
            >
              Update
            </button>
          </>
        ) : (
          <>
            <input
              type="checkbox"
              id={`checkbox${todo.id}`}
              checked={isCompleted}
              onChange={handleToggleComplete}
              aria-label={`Toggle completion of ${todo.title}`}
            />

            <span>{todo.title}</span>

            <button
              type="button"
              onClick={handleEdit}
              aria-label={`Edit ${todo.title}`}
            >
              Edit
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;