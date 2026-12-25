export default function ColorPicker({ colors, value, onChange }) {
  return (
    <div className="color-row" role="group" aria-label="Выбор цвета">
      {colors.map((color) => (
        <button
          type="button"
          key={color}
          className={`color-chip ${value === color ? "color-chip-active" : ""}`}
          aria-pressed={value === color}
          onClick={() => onChange(color)}
        >
          {color}
        </button>
      ))}
    </div>
  );
}
