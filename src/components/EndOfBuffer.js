// Neovim fills the lines past the end of a file with "~". This fills whatever
// height is left below the page, and at least a few lines.
const lines = Array.from({ length: 60 }, (_, index) => index);

export default function EndOfBuffer() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[5lh] flex-1 basis-0 overflow-hidden px-3 pt-2 font-mono text-sm leading-6 text-comment/70 select-none"
    >
      {lines.map((line) => (
        <p key={line}>~</p>
      ))}
    </div>
  );
}
