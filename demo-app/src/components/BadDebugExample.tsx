// File ví dụ PR xấu: còn sót console.log, tên biến tối nghĩa, không gắn Issue
export function Test({ a, b }: { a: any; b: any }) {
  console.log("debug123", a, b);
  return <div>{a}</div>;
}
