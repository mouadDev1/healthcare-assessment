export function isValidNumber(value) {
  return value !== null &&
         value !== undefined &&
         value !== "" &&
         !isNaN(Number(value));
}
