"use client";
import { useEffect, useRef } from "react";

export const MusicComp = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    let time = 0;
    let particles: Particle[] = [];
    let waveforms: WavePoint[] = [];

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 3 + 1;
        const colors = [
          "rgba(139, 92, 246, ",
          "rgba(236, 72, 153, ",
          "rgba(59, 130, 246, ",
          "rgba(168, 85, 247, ",
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.maxLife = Math.random() * 60 + 40;
        this.life = this.maxLife;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
      }

      draw(ctx: CanvasRenderingContext2D) {
        const opacity = this.life / this.maxLife -30;
        ctx.fillStyle = this.color + opacity + ")";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class WavePoint {
      x: number;
      y: number;
      baseY: number;
      frequency: number;
      amplitude: number;
      phase: number;

      constructor(x: number, baseY: number) {
        this.x = x;
        this.baseY = baseY;
        this.y = baseY;
        this.frequency = Math.random() * 0.02 + 0.01;
        this.amplitude = Math.random() * 30 + 20;
        this.phase = Math.random() * Math.PI * 2;
      }

      update(time: number) {
        this.y =
          this.baseY + Math.sin(time * this.frequency + this.phase) * this.amplitude;
      }
    }

    // Initialize waveform points
    for (let i = 0; i < w; i += 10) {
      waveforms.push(new WavePoint(i, h / 2));
    }

    const drawBackground = () => {
  
      const gradient = ctx.createLinearGradient(0, 0, w, h);
  // gradient.addColorStop(0, "#0a0a0a"); 
  // gradient.addColorStop(1, "#1a0f2e");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

      // Add subtle static grain
      const imageData = ctx.getImageData(0, 0, w, h);
      const buffer = imageData.data;
      for (let i = 0; i < buffer.length; i += 4) {
        const grain = Math.random() * 13-6.9; // light grain
        buffer[i] += grain;
        buffer[i + 1] += grain;
        buffer[i + 2] += grain;
      }
      ctx.putImageData(imageData, 0, 0);
    };

   


    const drawWaveforms = () => {
      waveforms.forEach((p) => p.update(time));

      // Main wave
      ctx.strokeStyle = "rgba(139, 92, 246, 0.3)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(waveforms[0].x, waveforms[0].y);
      for (let i = 1; i < waveforms.length - 2; i++) {
        const xc = (waveforms[i].x + waveforms[i + 1].x) / 2;
        const yc = (waveforms[i].y + waveforms[i + 1].y) / 2;
        ctx.quadraticCurveTo(waveforms[i].x, waveforms[i].y, xc, yc);
      }
      ctx.stroke();

      // Secondary wave
      ctx.strokeStyle = "rgba(236, 72, 153, 0.3)";
      ctx.beginPath();
      ctx.moveTo(waveforms[0].x, waveforms[0].y + 50);
      for (let i = 1; i < waveforms.length - 2; i++) {
        const xc = (waveforms[i].x + waveforms[i + 1].x) / 2;
        const yc = (waveforms[i].y + waveforms[i + 1].y + 50) / 2;
        ctx.quadraticCurveTo(waveforms[i].x, waveforms[i].y + 50, xc, yc);
      }
      ctx.stroke();
    };

    const animate = () => {
      drawBackground();
      drawWaveforms();

      // Generate particles
      if (Math.random() > 0.7) {
        particles.push(
          new Particle(
            w / 2 + (Math.random() - 0.5) * 200,
            h / 2 + (Math.random() - 0.5) * 200
          )
        );
      }

      // Update + draw particles
      particles = particles.filter((p) => p.life > 0);
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

    

      time += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  

  return (
    <div className="relative h-full w-full z-0">
      <canvas
        className="realative w-full z-0 h-full pointer-events-none"
        ref={canvasRef}
        id="paper"
        width={1200}
        height={800}
      />
    </div>
  );
};
 