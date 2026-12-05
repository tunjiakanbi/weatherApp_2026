/** "Boston, Massachusetts, US" */
export const formatLocation = ({ name, state, country }) =>
  [name, state, country].filter(Boolean).join(", ");
