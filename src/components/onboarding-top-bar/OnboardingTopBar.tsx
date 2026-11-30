import styles from "./OnboardingTopBar.module.css";

export type OnboardingTopBarProps = {
  /** Progress text, e.g. "1 of 3". */
  step: string;
  /** Skip label. Skip is available on every step. */
  skipLabel?: string;
  onSkip?: () => void;
};

/** Progress and Skip, shown at the top of every onboarding step. */
export function OnboardingTopBar({ step, skipLabel = "Skip", onSkip }: OnboardingTopBarProps) {
  return (
    <div className={styles.bar}>
      <span className={`${styles.step} ss-text-body-s`}>{step}</span>
      <button type="button" className={`${styles.skip} ss-text-body-s-bold`} onClick={onSkip}>
        {skipLabel}
      </button>
    </div>
  );
}
