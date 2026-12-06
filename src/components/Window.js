// A window in a tiling window manager: a thin border that turns into a
// gradient when the window is active (hovered, or something inside has focus).
//
// The gradient sits behind the window, and the window is inset by one pixel,
// so the gradient shows through as the border. `activeClass` lets a parent
// decide when the window counts as active, for example when the whole project
// card is hovered.
const ownActive =
  "group-hover/window:opacity-100 group-focus-within/window:opacity-100";

export default function Window({
  title,
  children,
  className = "",
  activeClass = ownActive,
}) {
  return (
    <div
      className={`group/window relative rounded-[10px] bg-line p-px shadow-2xl shadow-bg-dark/70 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-[inherit] bg-linear-to-br from-purple via-pink to-cyan opacity-0 transition-opacity duration-300 ${activeClass}`}
      />
      <div className="relative overflow-hidden rounded-[9px] bg-bg-dark">
        <div className="flex items-center gap-3 border-b border-line px-4 py-2.5 font-mono text-xs">
          <span className="truncate text-muted">{title}</span>
        </div>
        {children}
      </div>
    </div>
  );
}
