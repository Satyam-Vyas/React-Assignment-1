export function isEnterKeyPressed(e: React.KeyboardEvent): boolean {
  return e.key === "Enter" && !e.shiftKey;
}
