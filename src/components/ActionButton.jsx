// A reusable button for action choices that need the same simple style.
function ActionButton({ children, className, onClick, type = "button" }) {
  return (
    <button
      type={type}
      className={"block w-full rounded-md px-3 py-2 text-left text-sm font-semibold transition " + className}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default ActionButton;
