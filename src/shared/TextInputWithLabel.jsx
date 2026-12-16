import { TODO_TITLE_MAX_LENGTH } from '../utils/todoValidation.js';

function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
}) {
  return (
    <>
      <label htmlFor={elementId}>
        {labelText}
      </label>

      <input
        type="text"
        id={elementId}
        ref={ref}
        value={value}
        onChange={onChange}
        maxLength={TODO_TITLE_MAX_LENGTH}
      />
    </>
  );
}

export default TextInputWithLabel;