// A reusable button for action choices that need the same simple style.
function ActionButton({ children, className, onClick, type = "button" }) {
  return (
    <button
      type={type}
      className={"action-button " + className}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default ActionButton;
