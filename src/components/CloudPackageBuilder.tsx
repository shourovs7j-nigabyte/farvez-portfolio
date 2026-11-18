"use client";

import { useState } from "react";
import styles from "./CloudPackageBuilder.module.css";

const bucketSizes = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000];
const builderLinks = {
  vps: "https://zenexcloud.com/vps#:~:text=Build%20your%20own%20VPS",
  s3: "https://zenexcloud.com/s3-bucket#:~:text=Build%20your%20own%20bucket",
};

type PackageType = keyof typeof builderLinks;
type Billing = "Monthly" | "Annual";

type SliderProps = {
  name: string;
  min: number;
  max: number;
  value: number;
  step?: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function PackageSlider({ name, min, max, value, step = 1, format, onChange }: SliderProps) {
  return (
    <label className={styles.slider}>
      <span className={styles.sliderHeading}><span>{name}</span><strong>{format(value)}</strong></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={name} aria-valuetext={format(value)} onChange={(event) => onChange(event.currentTarget.valueAsNumber)} />
      <span className={styles.endpoints} aria-hidden="true"><span>{format(min)}</span><span>{format(max)}</span></span>
    </label>
  );
}

function formatBucket(gb: number) {
  return gb === 1000 ? "1 TB" : `${gb} GB`;
}

export function CloudPackageBuilder() {
  const [type, setType] = useState<PackageType>("vps");
  const [cpu, setCpu] = useState(2);
  const [memory, setMemory] = useState(4);
  const [disk, setDisk] = useState(80);
  const [bucketIndex, setBucketIndex] = useState(9);
  const [billing, setBilling] = useState<Billing>("Monthly");
  const [copyState, setCopyState] = useState("");

  const isVps = type === "vps";
  const summary = isVps
    ? `${cpu} vCPU · ${memory} GB RAM · ${disk} GB NVMe`
    : `${formatBucket(bucketSizes[bucketIndex])} S3 object storage`;

  function changeSelection(setter: (value: number) => void) {
    return (value: number) => {
      setter(value);
      setCopyState("");
    };
  }

  async function copyPackage() {
    try {
      await navigator.clipboard.writeText(`ZenexCloud ${isVps ? "VPS" : "S3 storage"}: ${summary} · ${billing} billing`);
      setCopyState("Configuration copied.");
    } catch {
      setCopyState("Copy unavailable. You can select and copy the summary above.");
    }
  }

  return (
    <section className={styles.builder} id="cloud-package" aria-labelledby="cloud-package-title">
      <div className={styles.heading}>
        <h3 id="cloud-package-title">Build your cloud package</h3>
        <p>Choose your resources, then check the current price with ZenexCloud.</p>
      </div>
      <div className={styles.grid}>
        <div className={styles.controls}>
          <fieldset className={styles.choices}>
            <legend>Package</legend>
            {([["vps", "Virtual Private Server"], ["s3", "S3 Object Storage"]] as const).map(([value, label]) => (
              <label key={value}>
                <input name="cloud-package-type" type="radio" value={value} checked={type === value} onChange={() => { setType(value); setCopyState(""); }} />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
          {isVps ? (
            <>
              <PackageSlider name="vCPU cores" min={1} max={8} value={cpu} format={(n) => `${n} vCPU`} onChange={changeSelection(setCpu)} />
              <PackageSlider name="Memory" min={4} max={32} value={memory} format={(n) => `${n} GB RAM`} onChange={changeSelection(setMemory)} />
              <PackageSlider name="NVMe storage" min={60} max={420} step={10} value={disk} format={(n) => `${n} GB NVMe`} onChange={changeSelection(setDisk)} />
            </>
          ) : (
            <PackageSlider name="Storage capacity" min={0} max={bucketSizes.length - 1} value={bucketIndex} format={(n) => formatBucket(bucketSizes[n])} onChange={changeSelection(setBucketIndex)} />
          )}
        </div>
        <div className={styles.summary}>
          <fieldset className={styles.choices}>
            <legend>Billing cycle</legend>
            {(["Monthly", "Annual"] as const).map((value) => (
              <label key={value}>
                <input name="cloud-package-billing" type="radio" value={value} checked={billing === value} onChange={() => { setBilling(value); setCopyState(""); }} />
                <span>{value}</span>
              </label>
            ))}
          </fieldset>
          <div className={styles.selection} aria-live="polite">
            <h4>Your configuration</h4>
            <strong>{summary}</strong>
            <span>{billing} billing</span>
          </div>
          <p className={styles.note}>Enter these settings on ZenexCloud to see the current total.</p>
          <div className={styles.actions}>
            <a className="button button-primary" href={builderLinks[type]} target="_blank" rel="noopener noreferrer">View ZenexCloud pricing <span aria-hidden="true">↗</span></a>
            <button className="button button-outline" type="button" onClick={copyPackage}>Copy configuration</button>
          </div>
          <p className={styles.copyStatus} role="status">{copyState}</p>
        </div>
      </div>
    </section>
  );
}
