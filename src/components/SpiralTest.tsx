import React, { useRef, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Play, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Point {
  x: number;
  y: number;
  t: number;
}

interface SpiralTestProps {
  onComplete: (score: number) => void;
}

export default function SpiralTest({ onComplete }: SpiralTestProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [points, setPoints] = useState<Point[]>([]);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const drawTemplate = (ctx: CanvasRenderingContext2D) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    ctx.beginPath();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    for (let i = 0; i < 720; i++) {
      const angle = 0.1 * i;
      const x = centerX + (1 + angle) * Math.cos(angle) * 10;
      const y = centerY + (1 + angle) * Math.sin(angle) * 10;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawTemplate(ctx);
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (completed) return;
    setIsDrawing(true);
    const pos = getPos(e);
    setPoints([{ ...pos, t: Date.now() }]);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || completed) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const pos = getPos(e);
    const lastPoint = points[points.length - 1];

    ctx.beginPath();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    setPoints(prev => [...prev, { ...pos, t: Date.now() }]);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (points.length > 50) {
      calculateScore();
    }
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const calculateScore = () => {
    // Simple heuristic for Parkinson's tremor:
    // 1. Velocity Jitter (standard deviation of velocity)
    // 2. Smoothness (mean curvature)
    
    if (points.length < 10) return;

    let velocities: number[] = [];
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i-1].x;
      const dy = points[i].y - points[i-1].y;
      const dt = points[i].t - points[i-1].t || 1;
      velocities.push(Math.sqrt(dx*dx + dy*dy) / dt);
    }

    const meanVel = velocities.reduce((a, b) => a + b, 0) / velocities.length;
    const varianceVel = velocities.reduce((a, b) => a + Math.pow(b - meanVel, 2), 0) / velocities.length;
    const jitter = Math.sqrt(varianceVel) / (meanVel + 0.001);

    // Score from 0 to 100. Lower jitter = higher score.
    // Jitter typically ranges from 0.1 to 1.0.
    const calculatedScore = Math.max(0, Math.min(100, 100 - (jitter * 150)));
    
    setScore(calculatedScore);
    setCompleted(true);
    onComplete(calculatedScore);
  };

  const reset = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawTemplate(ctx);
      }
    }
    setPoints([]);
    setCompleted(false);
    setScore(null);
    setIsDrawing(false);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="w-5 h-5 text-blue-500" />
          Spiral Drawing Test
        </CardTitle>
        <CardDescription>
          Draw a spiral starting from the center and following the dotted line. Try to be as smooth as possible.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="relative bg-white border rounded-xl shadow-inner cursor-crosshair touch-none">
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="max-w-full h-auto"
          />
          
          <AnimatePresence>
            {completed && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-xl"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">Test Completed</h3>
                <p className="text-gray-600 mb-6">Smoothness Score: {score?.toFixed(1)}%</p>
                <Button onClick={reset} variant="outline" className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" /> Retake Test
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!completed && (
          <div className="flex gap-4">
            <Button onClick={reset} variant="ghost" size="sm">
              Clear Canvas
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
