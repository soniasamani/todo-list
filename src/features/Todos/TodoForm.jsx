import { useRef, useState } from 'react';
import TextInputWithLabel from '../../shared/TextInputWithLabel.jsx';
import { isValidTodoTitle } from '../../utils/todoValidation.js';

function TodoForm({ onAddTodo }) {
  const [workingTodoTitle, setWorkingTodoTitle] = useState('');
  const inputRef = useRef(null);

  function handleAddTodo(event) {
    event.preventDefault();

    const todoTitle = workingTodoTitle.trim();

    if (!isValidTodoTitle(todoTitle)) {
      return;
    }

    onAddTodo(todoTitle);
    setWorkingTodoTitle('');
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={handleAddTodo}>
      <TextInputWithLabel
        elementId="todoTitle"
        labelText="Todo"
        ref={inputRef}
        value={workingTodoTitle}
        onChange={(event) =>
          setWorkingTodoTitle(event.target.value)
        }
      />

      <button
        type="submit"
        disabled={!isValidTodoTitle(workingTodoTitle)}
      >
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;