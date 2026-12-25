import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Pause, Play, Repeat2, RotateCcw } from 'lucide-react';

const GRAVITY = 9.81;
const INITIAL_HEIGHT = 1;
const COURT_LENGTH = 23.77;

type SimulationStatus = 'idle' | 'playing' | 'paused' | 'complete';

type SimulationMetrics = {
  horizontalVelocity: number;
  verticalVelocity: number;
  maximumHeight: number;
  timeOfFlight: number;
  horizontalDisplacement: number;
};

type CanvasSize = {
  width: number;
  height: number;
};

function calculateMetrics(initialSpeed: number, launchAngle: number): SimulationMetrics {
  const angleRadians = (launchAngle * Math.PI) / 180;
  const horizontalVelocity = initialSpeed * Math.cos(angleRadians);
  const verticalVelocity = initialSpeed * Math.sin(angleRadians);
  const timeOfFlight = (verticalVelocity + Math.sqrt(verticalVelocity ** 2 + 2 * GRAVITY * INITIAL_HEIGHT)) / GRAVITY;
  const maximumHeight = INITIAL_HEIGHT + verticalVelocity ** 2 / (2 * GRAVITY);

  return {
    horizontalVelocity,
    verticalVelocity,
    maximumHeight,
    timeOfFlight,
    horizontalDisplacement: horizontalVelocity * timeOfFlight,
  };
}

function drawArrow(
  context: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  endX: number,
  endY: number,
): void {
  const angle = Math.atan2(endY - startY, endX - startX);
  const headLength = 7;

  context.beginPath();
  context.moveTo(startX, startY);
  context.lineTo(endX, endY);
  context.stroke();
  context.beginPath();
  context.moveTo(endX, endY);
  context.lineTo(endX - headLength * Math.cos(angle - Math.PI / 6), endY - headLength * Math.sin(angle - Math.PI / 6));
  context.moveTo(endX, endY);
  context.lineTo(endX - headLength * Math.cos(angle + Math.PI / 6), endY - headLength * Math.sin(angle + Math.PI / 6));
  context.stroke();
}

function drawRacket(context: CanvasRenderingContext2D, x: number, y: number, strikeProgress: number): void {
  const swing = -0.72 + Math.min(strikeProgress, 1) * 1.08;

  context.save();
  context.translate(x, y);
  context.rotate(swing);
  context.lineCap = 'round';
  context.strokeStyle = '#122c4a';
  context.lineWidth = 7;
  context.beginPath();
  context.moveTo(0, 4);
  context.lineTo(0, 61);
  context.stroke();
  context.strokeStyle = '#8e671e';
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, 5);
  context.lineTo(0, 60);
  context.stroke();
  context.strokeStyle = '#f7f4ec';
  context.lineWidth = 4;
  context.beginPath();
  context.ellipse(0, -25, 21, 29, 0, 0, Math.PI * 2);
  context.stroke();
  context.strokeStyle = 'rgba(247, 244, 236, 0.55)';
  context.lineWidth = 1;
  for (let line = -13; line <= 13; line += 7) {
    context.beginPath();
    context.moveTo(-15, line - 25);
    context.lineTo(15, line - 25);
    context.stroke();
  }
  context.restore();
}

function drawBall(context: CanvasRenderingContext2D, x: number, y: number, rotation: number): void {
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.shadowColor = 'rgba(18, 44, 74, 0.28)';
  context.shadowBlur = 10;
  context.shadowOffsetY = 5;
  context.fillStyle = '#d8be55';
  context.beginPath();
  context.arc(0, 0, 8, 0, Math.PI * 2);
  context.fill();
  context.shadowColor = 'transparent';
  context.strokeStyle = '#f5e9a6';
  context.lineWidth = 1.6;
  context.beginPath();
  context.arc(-1, 0, 6.5, -1.08, 1.08);
  context.stroke();
  context.beginPath();
  context.arc(1, 0, 6.5, 2.06, 4.22);
  context.stroke();
  context.restore();
}

function formatMetric(value: number, digits = 2): string {
  return value.toFixed(digits);
}

export default function TennisSimulation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const [initialSpeed, setInitialSpeed] = useState(17);
  const [launchAngle, setLaunchAngle] = useState(18);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<SimulationStatus>('idle');
  const [canvasSize, setCanvasSize] = useState<CanvasSize>({ width: 0, height: 0 });

  const metrics = useMemo(
    () => calculateMetrics(initialSpeed, launchAngle),
    [initialSpeed, launchAngle],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas?.parentElement) return undefined;

    const updateSize = (): void => {
      const bounds = canvas.parentElement?.getBoundingClientRect();
      if (bounds) {
        setCanvasSize({ width: bounds.width, height: bounds.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(canvas.parentElement);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    elapsedRef.current = elapsed;
  }, [elapsed]);

  useEffect(() => {
    if (status !== 'playing') return undefined;

    const startTime = performance.now() - elapsedRef.current * 1000;
    const animate = (now: number): void => {
      const nextElapsed = Math.min((now - startTime) / 1000, metrics.timeOfFlight);
      elapsedRef.current = nextElapsed;
      setElapsed(nextElapsed);

      if (nextElapsed >= metrics.timeOfFlight) {
        setStatus('complete');
        frameRef.current = null;
        return;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [metrics.timeOfFlight, status]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvasSize.width === 0 || canvasSize.height === 0) return;

    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.round(canvasSize.width * pixelRatio);
    canvas.height = Math.round(canvasSize.height * pixelRatio);
    const context = canvas.getContext('2d');
    if (!context) return;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, canvasSize.width, canvasSize.height);

    const width = canvasSize.width;
    const height = canvasSize.height;
    const paddingX = Math.max(26, width * 0.06);
    const groundY = height - Math.max(46, height * 0.13);
    const topY = Math.max(26, height * 0.08);
    const plotWidth = width - paddingX * 2;
    const worldWidth = Math.max(COURT_LENGTH, metrics.horizontalDisplacement * 1.08);
    const worldHeight = Math.max(4, metrics.maximumHeight * 1.2);
    const xScale = plotWidth / worldWidth;
    const yScale = (groundY - topY) / worldHeight;
    const toScreen = (worldX: number, worldY: number): { x: number; y: number } => ({
      x: paddingX + worldX * xScale,
      y: groundY - worldY * yScale,
    });

    context.fillStyle = '#f7f4ec';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#e8e0cf';
    context.fillRect(0, groundY, width, height - groundY);
    context.fillStyle = '#284663';
    context.fillRect(paddingX, groundY - 18, Math.min(COURT_LENGTH * xScale, plotWidth), 18);
    context.strokeStyle = '#f7f4ec';
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(paddingX, groundY - 18);
    context.lineTo(paddingX + Math.min(COURT_LENGTH * xScale, plotWidth), groundY - 18);
    context.stroke();

    const netX = paddingX + (COURT_LENGTH / 2) * xScale;
    context.strokeStyle = '#122c4a';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(netX, groundY);
    context.lineTo(netX, groundY - 0.914 * yScale);
    context.stroke();
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(netX - 4, groundY - 0.914 * yScale);
    context.lineTo(netX + 4, groundY - 0.914 * yScale);
    context.stroke();

    context.strokeStyle = 'rgba(247, 244, 236, 0.78)';
    context.lineWidth = 1;
    for (const linePosition of [0, 6.4, 17.37, COURT_LENGTH]) {
      const lineX = paddingX + linePosition * xScale;
      context.beginPath();
      context.moveTo(lineX, groundY - 18);
      context.lineTo(lineX, groundY);
      context.stroke();
    }

    context.strokeStyle = '#8e671e';
    context.lineWidth = 2;
    context.setLineDash([5, 6]);
    context.beginPath();
    for (let step = 0; step <= 64; step += 1) {
      const time = (metrics.timeOfFlight * step) / 64;
      const point = toScreen(
        metrics.horizontalVelocity * time,
        INITIAL_HEIGHT + metrics.verticalVelocity * time - 0.5 * GRAVITY * time ** 2,
      );
      if (step === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.stroke();
    context.setLineDash([]);

    const visibleTime = Math.min(elapsed, metrics.timeOfFlight);
    context.strokeStyle = '#122c4a';
    context.lineWidth = 2.5;
    context.beginPath();
    for (let step = 0; step <= 64; step += 1) {
      const time = (visibleTime * step) / 64;
      const point = toScreen(
        metrics.horizontalVelocity * time,
        INITIAL_HEIGHT + metrics.verticalVelocity * time - 0.5 * GRAVITY * time ** 2,
      );
      if (step === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.stroke();

    const ballWorldX = metrics.horizontalVelocity * visibleTime;
    const ballWorldY = Math.max(0, INITIAL_HEIGHT + metrics.verticalVelocity * visibleTime - 0.5 * GRAVITY * visibleTime ** 2);
    const ball = toScreen(ballWorldX, ballWorldY);
    const launchPoint = toScreen(0.9, INITIAL_HEIGHT);
    const currentVerticalVelocity = metrics.verticalVelocity - GRAVITY * visibleTime;
    const strikeProgress = Math.min(visibleTime / 0.32, 1);
    drawRacket(context, launchPoint.x - 8, launchPoint.y + 28, strikeProgress);

    context.strokeStyle = '#8e671e';
    context.lineWidth = 1.5;
    context.globalAlpha = 0.78;
    drawArrow(
      context,
      ball.x,
      ball.y,
      ball.x + metrics.horizontalVelocity * 0.16 * xScale,
      ball.y - currentVerticalVelocity * 0.16 * yScale,
    );
    context.globalAlpha = 1;
    drawBall(context, ball.x, ball.y, visibleTime * 12);

    context.fillStyle = '#122c4a';
    context.font = '700 10px Arial, sans-serif';
    context.fillText('LAUNCH', launchPoint.x - 20, groundY + 31);
    context.fillText('NET', netX - 10, groundY + 31);
    context.fillText('COURT · 23.77 m', paddingX + Math.min(COURT_LENGTH * xScale, plotWidth) - 105, groundY + 31);
    context.font = '600 11px Arial, sans-serif';
    context.fillStyle = '#6d7680';
    context.fillText('dashed: predicted path', paddingX, topY - 8);
    context.fillText('arrow: velocity vector', width - paddingX - 124, topY - 8);
  }, [canvasSize, elapsed, launchAngle, initialSpeed, metrics, status]);

  const resetSimulation = (): void => {
    elapsedRef.current = 0;
    setElapsed(0);
    setStatus('idle');
  };

  const handleSpeedChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setInitialSpeed(Number(event.currentTarget.value));
    if (status !== 'playing') resetSimulation();
  };

  const handleAngleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLaunchAngle(Number(event.currentTarget.value));
    if (status !== 'playing') resetSimulation();
  };

  const playSimulation = (): void => {
    if (status === 'complete') resetSimulation();
    setStatus('playing');
  };

  const replaySimulation = (): void => {
    elapsedRef.current = 0;
    setElapsed(0);
    setStatus('playing');
  };

  const statusLabel = status === 'playing' ? 'Simulation running' : status === 'complete' ? 'Ball landed' : status === 'paused' ? 'Simulation paused' : 'Ready to launch';

  return (
    <section className="soft-card overflow-hidden border border-ink-200 shadow-card" aria-label="Tennis projectile motion simulation">
      <div className="border-b border-ink-200 bg-ink-950 px-5 py-4 text-card sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d8be55]">Interactive model · g = 9.81 m/s²</p>
            <h3 className="mt-1 text-lg font-bold text-card">Projectile motion / side view</h3>
          </div>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e8e0cf]">
            <span className={`h-2 w-2 rounded-full ${status === 'playing' ? 'animate-pulse bg-[#d8be55]' : 'bg-[#7f9a9f]'}`} />
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="bg-[#f7f4ec] p-3 sm:p-5">
        <div className="h-[330px] w-full overflow-hidden rounded-sm2 border border-ink-200 sm:h-[410px]">
          <canvas ref={canvasRef} className="block h-full w-full" aria-label="Animated tennis ball projectile trajectory" />
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ['v₀', `${formatMetric(initialSpeed)} m/s`, 'initial speed'],
            ['vₓ', `${formatMetric(metrics.horizontalVelocity)} m/s`, 'horizontal velocity'],
            ['vᵧ', `${formatMetric(metrics.verticalVelocity)} m/s`, 'vertical velocity'],
            ['Hmax', `${formatMetric(metrics.maximumHeight)} m`, 'maximum height'],
            ['T / Δx', `${formatMetric(metrics.timeOfFlight)} s · ${formatMetric(metrics.horizontalDisplacement)} m`, 'flight time · displacement'],
          ].map(([label, value, caption]) => (
            <div key={label} className="border-l-2 border-accent px-3 py-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent">{label}</p>
              <p className="mt-1 text-[17px] font-bold tracking-[-0.02em] text-ink-950">{value}</p>
              <p className="text-[11px] text-ink-500">{caption}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 border-t border-ink-200 pt-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.1em] text-ink-700">
                Initial speed <output className="text-accent">{initialSpeed} m/s</output>
              </span>
              <input className="mt-3 w-full accent-[#8e671e]" type="range" min="10" max="28" step="0.5" value={initialSpeed} onChange={handleSpeedChange} aria-label="Initial speed in metres per second" />
              <span className="mt-1 flex justify-between text-[11px] text-ink-500"><span>10</span><span>28 m/s</span></span>
            </label>
            <label className="block">
              <span className="flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.1em] text-ink-700">
                Launch angle <output className="text-accent">{launchAngle}°</output>
              </span>
              <input className="mt-3 w-full accent-[#8e671e]" type="range" min="8" max="35" step="1" value={launchAngle} onChange={handleAngleChange} aria-label="Launch angle in degrees" />
              <span className="mt-1 flex justify-between text-[11px] text-ink-500"><span>8°</span><span>35°</span></span>
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="button-primary h-11 px-4" onClick={playSimulation} disabled={status === 'playing'}>
              <Play className="h-4 w-4" /> Play
            </button>
            <button type="button" className="button-secondary h-11 px-4" onClick={() => setStatus('paused')} disabled={status !== 'playing'}>
              <Pause className="h-4 w-4 text-accent" /> Pause
            </button>
            <button type="button" className="button-secondary h-11 px-4" onClick={resetSimulation}>
              <RotateCcw className="h-4 w-4 text-accent" /> Reset
            </button>
            <button type="button" className="button-secondary h-11 px-4" onClick={replaySimulation}>
              <Repeat2 className="h-4 w-4 text-accent" /> Replay
            </button>
          </div>
        </div>
        <p className="mt-5 text-[12px] leading-[1.6] text-ink-500">The model assumes ideal projectile motion from a 1 m launch height and neglects air resistance. Adjust either parameter to compare the resulting path.</p>
      </div>
    </section>
  );
}
