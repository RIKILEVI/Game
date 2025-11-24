export function generateRandomColor(): string {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * 16);
    const randomChar = letters[randomIndex];
    color += randomChar;
  }
  return color;
}
