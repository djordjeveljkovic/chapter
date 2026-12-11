import { themes, type Theme } from "../lib/themes";

export default function ThemeChoices({
  selected,
  onChange,
}: {
  selected: Theme;
  onChange: (theme: Theme) => void;
}) {
  return (
    <div className="theme-choices">
      {themes.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          data-theme={id}
          className={id === selected ? "theme-choice selected" : "theme-choice"}
          aria-pressed={id === selected}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
