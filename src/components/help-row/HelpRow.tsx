import styles from "./HelpRow.module.css";

export type HelpRowProps = {
  /** The problem, in the guest's words. */
  label: string;
  onClick?: () => void;
};

/** One entry of the help sheet. */
export function HelpRow({ label, onClick }: HelpRowProps) {
  return (
    <button type="button" className={`${styles.row} ss-text-body-m-bold`} onClick={onClick}>
      <span>{label}</span>
      <span aria-hidden="true">→</span>
    </button>
  );
}
