import styles from "./LanguageOption.module.css";

export type LanguageOptionProps = {
  /** Language name written in its own language. */
  label: string;
  /** BCP 47 code, so screen readers pronounce the name correctly. */
  lang?: string;
  selected?: boolean;
  onSelect?: () => void;
};

/** One choice in the language step. Group several inside role="radiogroup". */
export function LanguageOption({ label, lang, selected = false, onSelect }: LanguageOptionProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={`${styles.option} ss-text-body-m-bold ${selected ? styles.selected : ""}`}
      onClick={onSelect}
    >
      <span lang={lang}>{label}</span>
      {selected && <span aria-hidden="true">✓</span>}
    </button>
  );
}
