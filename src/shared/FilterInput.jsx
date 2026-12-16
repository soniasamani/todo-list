import { TODO_TITLE_MAX_LENGTH } from '../utils/todoValidation.js';

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div>
      <label htmlFor="filterInput">
        Search todos:
      </label>

      <input
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(event) =>
          onFilterChange(event.target.value)
        }
        placeholder="Search by title..."
        maxLength={TODO_TITLE_MAX_LENGTH}
      />
    </div>
  );
}

export default FilterInput;