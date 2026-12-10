import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { Layer } from '../data/layers';
import { bandSides, nextLayerIndex, WAVE_HEIGHT, WAVE_WIDTH } from '../lib/layers';
import { log } from '../lib/visit-log';

interface Props {
  layers: Layer[];
}

/** Band height and the gap above the first band, in px. The marker's position is derived from them. */
const BAND = 76;
const TOP_GAP = 14;

/**
 * Top of each band's wave box, in px from the band's top. The box sits above
 * the band and reaches 1px into it, so no seam of page shows between them.
 */
const WAVE_TOP = 1 - WAVE_HEIGHT;

/**
 * The stack drawn as rock strata, one band per layer. It is a radio group: one
 * band is selected, arrow keys move between bands, and only the selected band
 * is in the tab order.
 */
export default function StackLayers({ layers }: Props) {
  const [selected, setSelected] = useState(0);
  const bands = useRef<(HTMLButtonElement | null)[]>([]);
  const current = layers[selected];
  const last = layers.length - 1;

  const select = (index: number) => {
    if (index === selected) return;
    setSelected(index);
    log('layer selected', `layer=${layers[index].id}`);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = nextLayerIndex(event.key, index, layers.length);
    if (next === null) return;
    event.preventDefault();
    select(next);
    bands.current[next]?.focus();
  };

  return (
    <div className="strata">
      <div className="strata__column">
        <svg
          className="strata__marker"
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          style={{ top: TOP_GAP + selected * BAND + (BAND - 18) / 2 }}
        >
          <path d="M2 2 L16 9 L2 16 Z" />
        </svg>
        <div role="radiogroup" aria-label="Layers of the stack" className="strata__bands" style={{ paddingTop: TOP_GAP }}>
          {layers.map((layer, i) => {
            const checked = i === selected;
            const sides = bandSides(layer.wave, layers[i + 1]?.wave, BAND, WAVE_TOP);
            return (
              <button
                key={layer.id}
                ref={(el) => {
                  bands.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                className={`band${i === last ? ' band--bedrock' : ''}${checked ? ' band--selected' : ''}`}
                style={
                  {
                    height: BAND,
                    background: `var(--s${i + 1})`,
                    animationRange: `cover ${4 + i * 4}% cover ${14 + i * 4}%`,
                    '--side-lt': `${sides.leftTop}px`,
                    '--side-lb': `${sides.leftBottom}px`,
                    '--side-rt': `${sides.rightTop}px`,
                    '--side-rb': `${sides.rightBottom}px`,
                  } as CSSProperties
                }
                onClick={() => select(i)}
                onKeyDown={(event) => onKeyDown(event, i)}
              >
                <svg
                  className="band__wave"
                  aria-hidden="true"
                  width="100%"
                  height={WAVE_HEIGHT}
                  viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
                  preserveAspectRatio="none"
                  style={{ top: WAVE_TOP }}
                >
                  <path
                    d={`${layer.wave} L${WAVE_WIDTH} ${WAVE_HEIGHT} L0 ${WAVE_HEIGHT} Z`}
                    style={{ fill: `var(--s${i + 1})` }}
                  />
                  <path d={layer.wave} className="band__edge" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="band__name">{layer.name}</span>
                <span className="band__tech">{layer.tech}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="strata__detail" aria-live="polite">
        <p className="strata__count">
          Layer {selected + 1} of {layers.length}
        </p>
        <h3 className="strata__title">{current.name}</h3>
        <p className="strata__summary">{current.summary}</p>
        <ul className="strata__items">
          {current.items.map((item) => (
            <li key={item.text}>
              <span>{item.text}</span>
              <span className="tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
