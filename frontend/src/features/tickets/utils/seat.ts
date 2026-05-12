export function seatNumberToLabel(seatNumber: number, cols: number): string {
  const row = Math.floor((seatNumber - 1) / cols);
  const col = ((seatNumber - 1) % cols) + 1;
  return `${String.fromCharCode(65 + row)}${col}`;
}

export function seatLabelToNumber(label: string, cols: number): number {
  const row = label.charCodeAt(0) - 65;
  const col = parseInt(label.slice(1)) - 1;
  return row * cols + col + 1;
}