export const TODO_TITLE_MAX_LENGTH = 120;

export function isValidTodoTitle(title) {
  if (typeof title !== 'string') {
    return false;
  }

  const trimmedTitle = title.trim();

  return (
    trimmedTitle.length > 0 &&
    trimmedTitle.length <= TODO_TITLE_MAX_LENGTH
  );
}