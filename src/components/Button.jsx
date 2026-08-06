import "./Button.css";

function Button({ text = "Explore", colors }) {
  return (
    <button
      className="button"
      style={{
        "--primary": colors.primary,
        "--secondary": colors.secondary,
        "--text": colors.text,
      }}
    >
      <span>{text}</span>
    </button>
  );
}

export default Button;