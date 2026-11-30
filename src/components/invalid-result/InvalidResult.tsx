"use client";

import { useState } from "react";
import { Button } from "../button";
import styles from "./InvalidResult.module.css";

export type InvalidResultProps = {
  /** Why the pass was rejected. */
  reason: string;
  /** Code that was typed or scanned. */
  code?: string;
  /** One sentence of context, e.g. when the pass was used. */
  detail: string;
  /** The single next action for door staff. */
  actionLabel: string;
  /** Guidance shown after the action is pressed. */
  followUp?: string;
  nextStepLabel?: string;
  onAction?: () => void;
};

/** Check-in result for a pass that cannot be accepted: a reason and one next step. */
export function InvalidResult({ reason, code, detail, actionLabel, followUp, nextStepLabel = "Next step", onAction }: InvalidResultProps) {
  const [done, setDone] = useState(false);
  return (
    <div className={styles.box} role="alert">
      <strong className={`${styles.reason} ss-text-headline-s`}>{reason}</strong>
      {code && <span className="ss-text-body-m-bold">{code}</span>}
      <span className="ss-text-body-m">{detail}</span>
      <span className={`${styles.label} ss-text-body-s`}>{nextStepLabel}</span>
      {done && followUp ? (
        <span className="ss-text-body-m-bold">{followUp}</span>
      ) : (
        <Button fullWidth icon={false} onClick={() => { setDone(true); onAction?.(); }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
