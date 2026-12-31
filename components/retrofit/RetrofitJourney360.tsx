"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import styles from "./RetrofitJourney360.module.css";
import {
  ALL_IMAGES, CALLOUTS, DEFAULT_DETAIL, DEFAULT_STEPS, PART_NAMES, PARTS, STAGE_FOCUS,
  getPartDetail, stageFlip, stageFrames, stageImage,
  type DetailKey, type Frame, type Fuel, type JourneyStep, type PartKey,
} from "./retrofit360-data";

export interface RetrofitJourney360Props {
  /** The title used above the four steps. */
  title?: string;
  /** Four steps in order: fuel, engine, fitment, RC. */
  steps?: readonly JourneyStep[];
  /** URL folder in public/ containing the seven WebP contact sheets. */
  assetBase?: string;
  className?: string;
}

const DEFAULT_ASSET_BASE = "/images/retrofit/automobile/360";
const wrapAngle = (angle: number) => (angle + 8) % 8;
const INITIAL_FUEL: Fuel = "cng";
const INITIAL_ANGLE = 3; // Frame index 3 × 45° = 135°.

function connectionPaths(frame: Frame, show: boolean) {
  let gas = "", signal = "", feedback = "";
  if (show && frame.tank && frame.regulator && frame.injectors) {
    const a = frame.tank, b = frame.regulator, d = frame.injectors;
    const y = Math.max(a[1], b[1], d[1]) + 8;
    gas = `M ${a.join(" ")} L ${a[0]} ${y} L ${b[0]} ${y} L ${b.join(" ")} L ${d.join(" ")}`;
  }
  if (show && frame.ecu && frame.injectors) {
    const a = frame.ecu, b = frame.injectors, y = Math.min(a[1], b[1]) - 8;
    signal = `M ${a.join(" ")} L ${a[0]} ${y} L ${b[0]} ${y} L ${b.join(" ")}`;
  }
  if (show && frame.engine && frame.ecu) {
    const a = frame.engine, b = frame.ecu, y = Math.min(a[1], b[1]) - 14;
    feedback = `M ${a.join(" ")} L ${a[0]} ${y} L ${b[0]} ${y} L ${b.join(" ")}`;
  }
  return { gas, signal, feedback };
}

export default function RetrofitJourney360({
  title = "From Diesel to Natural Gas in Four Steps",
  steps = DEFAULT_STEPS,
  assetBase = DEFAULT_ASSET_BASE,
  className = "",
}: RetrofitJourney360Props) {
  // The interaction has exactly four installation stages.
  const journey = steps.length === 4 ? steps : DEFAULT_STEPS;
  const [fuel, setFuel] = useState<Fuel | null>(INITIAL_FUEL);
  const [step, setStep] = useState(0);
  const [angle, setAngle] = useState(INITIAL_ANGLE);
  const [service, setService] = useState<"recondition" | "replace">("recondition");
  const [selected, setSelected] = useState<DetailKey>("tank");
  const [hovered, setHovered] = useState<PartKey | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ id: number; x: number; moved: boolean; candidate: PartKey | null } | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const base = assetBase.replace(/\/$/, "");
  const frames = stageFrames(fuel, step);
  const frame = frames[angle];
  const visibleParts: readonly PartKey[] = !fuel ? [] : step === 0 ? ["tank"] : step === 1 ? ["tank", "engine"] : PARTS;
  const detailKey = hovered ?? selected;
  const [detailTitle, detailText] = getPartDetail(detailKey, fuel, service, step);
  const paths = connectionPaths(frame, step >= 2);
  const image = stageImage(fuel, step);

  // Warm the browser cache after the viewer approaches the viewport.
  // Browsers without IntersectionObserver simply preload immediately.
  useEffect(() => {
    const preload = () => { ALL_IMAGES.forEach(name => { const img = new window.Image(); img.src = `${base}/${name}`; }); };
    if (typeof IntersectionObserver === "undefined" || !viewerRef.current) { preload(); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { preload(); observer.disconnect(); }
    }, { rootMargin: "250px" });
    observer.observe(viewerRef.current);
    return () => observer.disconnect();
  }, [base]);

  useEffect(() => {
    if (!spinning) return;
    const timer = window.setInterval(() => {
      setAngle(a => wrapAngle(a + 1));
      setHovered(null);
    }, 700);
    return () => window.clearInterval(timer);
  }, [spinning]);

  const goToStep = (next: number, nextFuel: Fuel | null = fuel) => {
    if (next < 0 || next > 3 || (next > 0 && !nextFuel)) return;
    setSpinning(false);
    setHovered(null);
    setStep(next);
    setSelected(nextFuel ? DEFAULT_DETAIL[next] : "choose");
    if (nextFuel && next < 2) {
      const target = DEFAULT_DETAIL[next] as PartKey;
      if (!stageFrames(nextFuel, next)[angle][target]) setAngle(1);
    }
  };

  const chooseFuel = (nextFuel: Fuel) => {
    setFuel(nextFuel);
    goToStep(step, nextFuel);
  };

  const turn = (delta: number) => {
    setSpinning(false);
    setHovered(null);
    setAngle(a => wrapAngle(a + delta));
  };

  const reset = () => {
    setFuel(INITIAL_FUEL); setStep(0); setAngle(INITIAL_ANGLE); setService("recondition");
    setSelected("tank"); setHovered(null); setSpinning(false);
  };

  const selectPart = (key: PartKey) => {
    if (!visibleParts.includes(key)) return;
    setSpinning(false); setSelected(key); setHovered(null);
    if (!frame[key]) {
      const nextAngle = frames.findIndex(f => f[key]);
      if (nextAngle >= 0) setAngle(nextAngle);
    }
  };

  const hoverPart = (key: PartKey | null) => {
    if (key) setSpinning(false);
    setHovered(key);
  };

  function nearestPart(event: ReactPointerEvent<HTMLDivElement>): PartKey | null {
    const box = event.currentTarget.getBoundingClientRect();
    let result: PartKey | null = null, best = event.pointerType === "touch" ? 23 : 15;
    for (const key of visibleParts) {
      const xy = frame[key];
      if (!xy) continue;
      const distance = Math.hypot(
        event.clientX - box.left - xy[0] * box.width / 100,
        event.clientY - box.top - xy[1] * box.height / 100,
      );
      if (distance < best) { best = distance; result = key; }
    }
    return result;
  }

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if ((event.target as Element).closest("button") || event.button !== 0) return;
    setSpinning(false); setHovered(null); setDragging(true);
    drag.current = { id: event.pointerId, x: event.clientX, moved: false, candidate: nearestPart(event) };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) {
      if (event.pointerType === "mouse" && !(event.target as Element).closest("button")) hoverPart(nearestPart(event));
      return;
    }
    if (d.id !== event.pointerId) return;
    const delta = event.clientX - d.x;
    if (Math.abs(delta) >= 35) {
      turn(delta > 0 ? 1 : -1);
      d.x = event.clientX;
      d.moved = true;
    }
  }

  const endDrag = () => { drag.current = null; setDragging(false); };
  const pointerUp = () => {
    const d = drag.current;
    if (d && !d.moved && d.candidate) selectPart(d.candidate);
    endDrag();
  };

  const photoStyle: CSSProperties = {
    backgroundImage: `url("${base}/${image}")`,
    backgroundPosition: `${angle % 2 * 100}% ${Math.floor(angle / 2) * 100 / 3}%`,
    transform: stageFlip(fuel, step, angle) ? "scaleX(-1)" : undefined,
  };

  return (
    <section className={`${styles.root} ${className}`} aria-label={title}
      onKeyDown={event => { if (event.key === "Escape") setHovered(null); }}>
      <div className="panel">
        {title === "From Diesel to Natural Gas in Four Steps"
          ? <h2>From Diesel to Natural Gas <em>in Four Steps</em></h2>
          : <h2>{title}</h2>}
        <div className="steps" aria-label="Retrofit steps">
          {journey.map((item, i) => (
            <button key={item.n} className="step" type="button"
              disabled={!fuel && i > 0} aria-pressed={step === i} onClick={() => goToStep(i)}>
              <b>{item.n} · {item.owner.toUpperCase()}</b>
              <strong>{item.title}</strong>
            </button>
          ))}
        </div>

        <div className="scene">
          <div className="viewer" ref={viewerRef}>
            <div className="toolbar">
              <div className="tag"><i aria-hidden="true" />360° · Long-haul truck</div>
              <div className="fuelset" aria-label="Choose natural gas fuel">
                {(["cng", "lng"] as const).map(item => (
                  <button key={item} type="button" aria-pressed={fuel === item} onClick={() => chooseFuel(item)}>
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className={`frame${dragging ? " drag" : ""}`}
              aria-label="Eight-angle rotating cutaway of a long-haul truck"
              onPointerDown={pointerDown} onPointerMove={pointerMove}
              onPointerUp={pointerUp} onPointerCancel={endDrag}
              onLostPointerCapture={endDrag} onPointerLeave={() => { if (!drag.current) setHovered(null); }}>
              <div key={image} className="photo reveal" style={photoStyle} role="img"
                aria-label={fuel ? `Long-haul truck, ${fuel.toUpperCase()}, ${journey[step].title}` : "Bare long-haul truck chassis"} />
              <svg className="leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {visibleParts.map(key => {
                  const xy = frame[key]; if (!xy) return null;
                  const cp = CALLOUTS[angle][key] ?? xy;
                  return <g key={key}>
                    <line x1={xy[0]} y1={xy[1]} x2={cp[0]} y2={cp[1]} stroke="#52667a"
                      strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
                    <circle cx={xy[0]} cy={xy[1]} r=".7" fill="#fff" stroke="#52667a" strokeWidth=".35" />
                  </g>;
                })}
              </svg>
              <svg className="routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={paths.gas} stroke="#20865a" />
                <path d={paths.gas} className="flow" />
                <path d={paths.signal} className="signal" stroke="#dc112c" />
                <path d={paths.feedback} className="signal" stroke="#2074bf" />
              </svg>
              {visibleParts.map(key => {
                const xy = frame[key]; if (!xy) return null;
                const cp = CALLOUTS[angle][key] ?? xy;
                const [name, description] = getPartDetail(key, fuel, service, step);
                return <button key={key} type="button"
                  className={`marker${STAGE_FOCUS[step].includes(key) ? " focused" : ""}`}
                  style={{left: `${cp[0]}%`, top: `${cp[1]}%`}}
                  aria-label={`${name}: ${description}`} aria-expanded={detailKey === key}
                  onPointerEnter={() => hoverPart(key)} onPointerLeave={() => setHovered(null)}
                  onFocus={() => hoverPart(key)} onBlur={() => setHovered(null)}
                  onClick={() => selectPart(key)}><span>{PARTS.indexOf(key) + 1}</span></button>;
              })}
            </div>

            <div className="rotation">
              <button type="button" className="rotbtn" aria-label="Rotate left 45 degrees" onClick={() => turn(-1)}>↶</button>
              <label>
                <span className="sr-only">Rotation angle</span>
                <input type="range" className="angle-slider" min={0} max={7} step={1} value={angle}
                  aria-valuetext={`${angle * 45} degrees`} onChange={event => {
                    setSpinning(false); setHovered(null); setAngle(Number(event.target.value));
                  }} />
              </label>
              <span className="angle">{angle * 45}°</span>
              <button type="button" className="rotbtn" aria-label="Rotate right 45 degrees" onClick={() => turn(1)}>↷</button>
              <button type="button" className="spin" aria-pressed={spinning} onClick={() => {
                setHovered(null); setSpinning(value => !value);
              }}>{spinning ? "Ⅱ Pause" : "▶ Auto rotate"}</button>
            </div>
            <div className="hints">
              <span>Drag to rotate · Hover or tap a component</span>
              {step >= 2 && <div className="key">
                <span><i />Gas flow</span><span><i className="cmd" />ECU command</span><span><i className="feedback" />Feedback</span>
              </div>}
            </div>
            {!!visibleParts.length && <div className="parts" aria-label="Explore components">
              {visibleParts.map(key => (
                <button key={key} type="button" className="part" aria-pressed={detailKey === key}
                  onClick={() => selectPart(key)} onPointerEnter={() => hoverPart(key)} onPointerLeave={() => setHovered(null)}
                  onFocus={() => hoverPart(key)} onBlur={() => setHovered(null)}>
                  <b>{PARTS.indexOf(key) + 1}</b><span>{PART_NAMES[key]}</span>
                </button>
              ))}
            </div>}
          </div>

          <div className="info">
            <div className="stepnum">{journey[step].n} / 04</div>
            <div className="group">{journey[step].owner.toUpperCase()}</div>
            <h3>{journey[step].title}</h3>
            <p className="desc">{journey[step].text}</p>
            {step === 1 && <div className="selection" aria-label="Engine choice">
              {(["recondition", "replace"] as const).map(item => (
                <button key={item} type="button" className="choice" aria-pressed={service === item}
                  onClick={() => { setService(item); setSelected("engine"); setHovered(null); }}>
                  {item === "recondition" ? "Recondition" : "Replace"}
                </button>
              ))}
            </div>}
            <div className={`focus-detail${hovered ? " is-hover" : ""}`} aria-live="polite">
              <span className="detail-head">{detailKey === "choose" ? "Choose fuel" : detailKey === "rc" ? "Documentation" : "Component details"}</span>
              <b>{detailTitle}</b><p>{detailText}</p>
            </div>
            {step === 3 && <div className="rc-file">
              <div className="rc-sheet" aria-hidden="true"><b>RC</b><i /><i /><i /></div>
              <div><strong>RC documentation</strong><small>Documentation for verification</small></div>
            </div>}
            <div className="nav">
              <button type="button" className="back" disabled={step === 0} onClick={() => goToStep(step - 1)}>← Back</button>
              <button type="button" className="next" disabled={!fuel}
                onClick={() => step === 3 ? reset() : goToStep(step + 1)}>
                {step === 3 ? "Start again ↻" : "Next step →"}
              </button>
            </div>
            <p className="disclaimer">Illustrative retrofit layout. Actual fitment depends on vehicle and approved kit.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
