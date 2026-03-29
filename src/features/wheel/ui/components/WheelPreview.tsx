import { Box, Typography } from '@mui/material';

interface Segment {
  label: string;
  color: string;
  weight: number;
}

interface WheelPreviewProps {
  segments: Segment[];
  size?: number;
  backgroundColor?: string;
  borderColor?: string;
}

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  return [
    'M', cx, cy,
    'L', start.x, start.y,
    'A', r, r, 0, largeArcFlag, 0, end.x, end.y,
    'Z',
  ].join(' ');
}

export function WheelPreview({
  segments,
  size = 300,
  backgroundColor = '#1a1a2e',
  borderColor = '#e94560',
}: WheelPreviewProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;
  const labelR = r * 0.65;
  const totalWeight = segments.reduce((s, seg) => s + (seg.weight || 0), 0);

  if (segments.length < 2 || totalWeight === 0) {
    return (
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: '50%',
          bgcolor: backgroundColor,
          border: `4px solid ${borderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" color="grey.400">
          Add ≥ 2 segments
        </Typography>
      </Box>
    );
  }

  let currentAngle = 0;
  const arcData = segments.map((seg) => {
    const angleDeg = (seg.weight / totalWeight) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angleDeg;
    const midAngle = currentAngle + angleDeg / 2;
    currentAngle = endAngle;
    return { ...seg, startAngle, endAngle, midAngle, angleDeg };
  });

  return (
    <Box sx={{ position: 'relative', display: 'inline-block' }}>
      <Box
        sx={{
          position: 'absolute',
          top: -10,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '10px solid transparent',
          borderRight: '10px solid transparent',
          borderTop: `20px solid ${borderColor}`,
          zIndex: 2,
        }}
      />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ display: 'block' }}
      >
        <circle
          cx={cx}
          cy={cy}
          r={r + 4}
          fill={backgroundColor}
          stroke={borderColor}
          strokeWidth={4}
        />

        {arcData.map((seg, i) => (
          <g key={i}>
            <path
              d={describeArc(cx, cy, r, seg.startAngle, seg.endAngle)}
              fill={seg.color}
              stroke={backgroundColor}
              strokeWidth={1.5}
            />
            {seg.angleDeg > 15 && (
              <text
                x={polarToCartesian(cx, cy, labelR, seg.midAngle).x}
                y={polarToCartesian(cx, cy, labelR, seg.midAngle).y}
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${seg.midAngle}, ${polarToCartesian(cx, cy, labelR, seg.midAngle).x}, ${polarToCartesian(cx, cy, labelR, seg.midAngle).y})`}
                fill="white"
                fontSize={Math.max(9, Math.min(13, size / 28))}
                fontWeight="600"
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {seg.label.length > 10 ? seg.label.slice(0, 9) + '…' : seg.label}
              </text>
            )}
          </g>
        ))}

        <circle cx={cx} cy={cy} r={size / 14} fill={backgroundColor} stroke={borderColor} strokeWidth={2} />
      </svg>
    </Box>
  );
}
