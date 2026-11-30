import styles from "./EmptyState.module.css";

export type EmptyStateProps = {
  /** What is coming. */
  title: string;
  /** When it arrives and where it will appear. */
  text: string;
};

/** Placeholder for content that has not arrived yet. Never leave an empty screen. */
export function EmptyState({ title, text }: EmptyStateProps) {
  return (
    <div className={styles.box}>
      <h3 className={`${styles.title} ss-text-headline-s-mobile`}>{title}</h3>
      <p className={`${styles.text} ss-text-body-m`}>{text}</p>
    </div>
  );
}
