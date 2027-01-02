import type { CSSProperties } from "react";

import styles from "./HeroCTA.module.css";


export interface HeroCTAData {
  title: string;
  description: string;
  buttonLabel: string;
  buttonUrl: string;
  mobileBackground?: string;
}

interface HeroCTAProps {
  data: HeroCTAData;
  className?: string;
}

export default function HeroCTA({ data, className }: HeroCTAProps) {
  const customStyle = {
    "--mobile-background": data.mobileBackground,
  } as CSSProperties;

  return (
    <div
      className={`${styles.cta} ${className ?? ""}`}
      style={customStyle}
    >
      <h2>{data.title}</h2>
      <p>{data.description}</p>

      <a className={styles.button} href={data.buttonUrl}>
        {data.buttonLabel}
      </a>
    </div>
  );
}