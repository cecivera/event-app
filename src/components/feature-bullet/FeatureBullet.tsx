import styles from "./FeatureBullet.module.css";

export type FeatureBulletProps = {
  /** One short sentence about what the guest can do. */
  children: string;
};

/** List item with a square accent marker. Use inside a <ul>. */
export function FeatureBullet({ children }: FeatureBulletProps) {
  return <li className={`${styles.item} ss-text-body-m`}>{children}</li>;
}
