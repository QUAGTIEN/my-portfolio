/**
 * Hiển thị chuỗi có cú pháp nhấn mạnh đơn giản (admin nhập được):
 *   *chữ*   → màu nhấn
 *   ==chữ== → khối highlight hơi nghiêng
 */
export function Emphasis({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*|==[^=]+==)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("==") && part.endsWith("==")) {
          return (
            <span
              key={i}
              className="inline-block -rotate-[1.5deg] rounded-[0.14em] bg-highlight px-[0.14em] text-on-highlight"
            >
              {part.slice(2, -2)}
            </span>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <span key={i} className="text-accent-display">
              {part.slice(1, -1)}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
