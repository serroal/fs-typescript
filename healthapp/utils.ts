export const isNotNumber = (argument: unknown): boolean =>
  isNaN(Number(argument));

export const isNumberArray = (values: unknown): values is number[] =>
  Array.isArray(values) && values.every((value) => typeof value === "number");
