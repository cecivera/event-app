import styles from "./WrittenCode.module.css";

export type WrittenCodeProps = {
  /** Invitation code, e.g. "SS-1002". */
  code: string;
};

/** The pass code in large, high-contrast type, for door staff to read and type. */
export function WrittenCode({ code }: WrittenCodeProps) {
  return <p className={styles.code}>{code}</p>;
}
