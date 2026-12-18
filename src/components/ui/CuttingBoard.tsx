import { imageUrl } from '@/utils/imageUrl';
import { useId, useLayoutEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';

interface Props {
  columns: number;
  rows: number;
  play: number;
}

// The same grid drives the fillet clipping masks and each pass of the knife.
const fillet = { x: 110, y: 88, width: 320, height: 180 };
const grain = [36, 88, 160, 260, 337, 353, 405, 480];

export function CuttingBoard({ columns, rows, play }: Props) {
  const id = useId().replace(/:/g, '');
  const board = useRef<SVGSVGElement>(null);
  const visible = useInView(board, { once: true, amount: 0.55 });
  const reduced = useReducedMotion();
  const width = fillet.width / columns;
  const height = fillet.height / rows;
  const cells = Array.from({ length: columns * rows }, (_, index) => ({
    col: index % columns,
    row: Math.floor(index / columns),
  }));

  useLayoutEffect(() => {
    if (!visible && !reduced) return;
    const context = gsap.context(() => {
      const knife = board.current!.querySelector('.knife');
      const pieces = board.current!.querySelectorAll('.fillet-piece');
      const sequence = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

      // Move from the outside in, leaving the uncut portion stationary.
      function slice(horizontal: boolean, boundary: number) {
        const position = horizontal
          ? { x: 240, y: fillet.y + height * boundary, rotation: 90 }
          : { x: fillet.x + width * boundary, y: 204, rotation: 0 };
        const gap = horizontal ? 10 : 9;
        sequence
          .to(knife, { ...position, opacity: 1, scale: 1.08, duration: 0.27 })
          .to(knife, { scale: 0.95, duration: 0.12, ease: 'power3.in' })
          .to(knife, {
            x: position.x + (horizontal ? 66 : 0),
            y: position.y - (horizontal ? 0 : 52),
            duration: 0.19,
            ease: 'power1.out',
          })
          .to(
            pieces,
            {
              [horizontal ? 'y' : 'x']: (index: number) => {
                const cell = horizontal ? Math.floor(index / columns) : index % columns;
                return Math.max(0, cell - boundary + 1) * gap;
              },
              duration: 0.28,
              ease: 'back.out(1.25)',
            },
            '<.06',
          )
          .to(knife, { scale: 1.09, duration: 0.12 }, '<.03');
      }

      sequence.set(knife, { x: 490, y: 135, rotation: 12, opacity: 0, svgOrigin: '0 0' });
      for (let column = columns - 1; column > 0; column--) slice(false, column);
      for (let row = rows - 1; row > 0; row--) slice(true, row);
      sequence
        .to(knife, { opacity: 0, y: '-=45', duration: 0.26 })
        .to(
          pieces,
          {
            x: `-=${(columns - 1) * 4.5}`,
            y: `-=${(rows - 1) * 5}`,
            rotation: (i) => ((i % 3) - 1) * 2,
            transformOrigin: '50% 50%',
            duration: 0.4,
          },
          '<',
        );
      if (reduced) sequence.progress(1);
    }, board);
    return () => context.revert();
  }, [columns, rows, width, height, visible, reduced, play]);

  return (
    <svg ref={board} className="cut-board" viewBox="0 0 556 370" aria-hidden="true">
      <defs>
        <linearGradient id={id + 'wood'} x2=".78" y2="1">
          <stop stopColor="#ffdc98" />
          <stop offset=".46" stopColor="#efb675" />
          <stop offset="1" stopColor="#ce8546" />
        </linearGradient>
        <pattern id={id + 'grain'} width="520" height="48" patternUnits="userSpaceOnUse">
          {grain.map((x, i) => (
            <path
              key={x}
              d={`M${x} ${i * 6} q60 -5 110 0t100 0`}
              stroke="#8b4a23"
              fill="none"
              opacity=".19"
            />
          ))}
          <path stroke="#fff1cb" d="M0 42h520M100 8h240" opacity=".32" />
        </pattern>
        <linearGradient id={id + 'steel'} x2="1" y2=".7">
          <stop stopColor="#657799" />
          <stop offset=".32" stopColor="white" />
          <stop offset=".48" stopColor="#b3c3d7" />
          <stop offset=".71" stopColor="#fff" />
          <stop offset="1" stopColor="#879eb9" />
        </linearGradient>
        <image
          id={id + 'breast'}
          href={imageUrl('/images/fillet-cut.webp')}
          x="110"
          y="88"
          width="320"
          height="180"
          preserveAspectRatio="none"
        />
        <g id={id + 'lemon'}>
          <circle r="43" fill="#f5ac1d" />
          <circle r="38" fill="#fffcce" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} transform={`rotate(${45 * i})`} fill="#ffdb4c" d="M4 0L32 -11Q36 0 32 11Z" />
          ))}
        </g>
        <g id={id + 'herb'}>
          <path d="M0 0Q1 -40 6 -88" stroke="#27553a" fill="none" strokeWidth="3" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${i} ${-16 * i})`}>
              <path d="M0 0Q-16 -6 -14 -24Q0 -13 0 0" fill="#32703d" />
              <path d="M0 -3Q16 -12 17 -25Q3 -19 0 -3" fill="#65973c" />
            </g>
          ))}
        </g>
        {cells.map(({ col, row }, i) => (
          <clipPath key={i} id={id + 'cell' + i}>
            <rect x={fillet.x + width * col} y={fillet.y + height * row} width={width} height={height} />
          </clipPath>
        ))}
      </defs>
      <g transform="rotate(-5 278 185)">
        <rect x="33" y="37" width="490" height="308" rx="39" fill="#99582b" />
        <rect
          x="33"
          y="25"
          width="490"
          height="306"
          rx="39"
          fill={`url(#${id}wood)`}
          stroke="#ffdda1"
          strokeWidth="3"
        />
        <rect x="33" y="25" width="490" height="306" rx="39" fill={`url(#${id}grain)`} />
        <rect x="50" y="43" width="456" height="270" rx="26" stroke="#b37037" fill="none" strokeWidth="3" />
        <rect x="64" y="134" width="17" height="89" rx="9" fill="#5b3019" stroke="#fadd9f" strokeWidth="3" />
        <use href={`#${id}herb`} transform="translate(76 114) rotate(54)" />
        <use href={`#${id}lemon`} transform="translate(476 93)" />
        <use href={`#${id}lemon`} transform="translate(503 129) scale(.8)" />
        <use href={`#${id}herb`} transform="translate(424 313) rotate(27)" />
        <use href={`#${id}herb`} transform="translate(425 311) rotate(57) scale(.83)" />
        {[
          [122, 266],
          [90, 274],
          [112, 293],
          [138, 287],
          [214, 72],
          [228, 63],
          [245, 76],
          [392, 79],
          [382, 96],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="#533629" />
        ))}
        <g className="fillet">
          {cells.map((_, i) => (
            <g key={i} className="fillet-piece">
              <g clipPath={`url(#${id}cell${i})`}>
                <use href={`#${id}breast`} />
              </g>
            </g>
          ))}
        </g>
        <g className="knife" opacity="0">
          <path
            fill={`url(#${id}steel)`}
            stroke="#6685aa"
            strokeWidth="2"
            d="M0 -132Q30 -105 31 -26L31 85L-5 85L-5 -58Z"
          />
          <path d="M0 -112L1 83" stroke="white" strokeWidth="4" />
          <path
            fill="#0c2350"
            stroke="#071333"
            strokeWidth="3"
            d="M8 89h24q-3 39 4 78q-11 8-25 4q-7-26-3-82"
          />
          <path d="M5 84H35V96H5Z" fill="#e5ebf2" />
          {[111, 133, 155].map((y) => (
            <circle key={y} cx="21" cy={y} r="3.1" fill="#cddceb" />
          ))}
        </g>
      </g>
    </svg>
  );
}
