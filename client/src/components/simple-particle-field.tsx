import React, { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  targetOpacity: number;
  color: string;
  birthTime: number;
}

interface SimpleParticleFieldProps {
  className?: string;
}

export const SimpleParticleField: React.FC<SimpleParticleFieldProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const lastFrameTime = useRef<number>(0);

  // Initialize particles with smooth fade-in transition
  const initializeParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    const particleCount = 45; // Increased count as requested

    console.log('SimpleParticleField: Creating particles', { width, height, count: particleCount });

    const now = performance.now();
    for (let i = 0; i < particleCount; i++) {
      const targetOpacity = 0.4 + Math.random() * 0.3;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: 2 + Math.random() * 3,
        opacity: 0, // Start invisible for smooth fade-in
        targetOpacity: targetOpacity,
        color: Math.random() > 0.5 ? '#2D80FF' : '#D8E6FF',
        birthTime: now + 400 + (i * 15) // Start after 400ms delay, then stagger by 15ms each
      });
    }

    particlesRef.current = particles;
    console.log('SimpleParticleField: Particles created:', particles.length);
  }, []);

  // Optimized animation loop with frame rate limiting
  const animate = useCallback((currentTime: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Limit to ~30fps for better performance (33ms between frames)
    if (currentTime - lastFrameTime.current < 33) {
      animationFrameRef.current = requestAnimationFrame(animate);
      return;
    }
    lastFrameTime.current = currentTime;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Clear canvas efficiently
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Batch particle operations for better performance
    const particles = particlesRef.current;
    
    // Update all positions and fade-in animation
    particles.forEach((particle) => {
      // Handle fade-in transition
      if (currentTime >= particle.birthTime) {
        const fadeInDuration = 600; // 600ms fade-in for smoother appearance
        const timeSinceBirth = currentTime - particle.birthTime;
        if (timeSinceBirth < fadeInDuration) {
          // Smooth fade-in using easing
          const progress = timeSinceBirth / fadeInDuration;
          const easedProgress = 1 - Math.pow(1 - progress, 2); // Ease-out quadratic for smoother feel
          particle.opacity = particle.targetOpacity * easedProgress;
        } else {
          particle.opacity = particle.targetOpacity;
        }
      }

      // Update position only if particle is visible
      if (particle.opacity > 0) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Efficient boundary checks
        if (particle.x <= 0 || particle.x >= width) {
          particle.vx *= -1;
          particle.x = Math.max(0, Math.min(width, particle.x));
        }
        if (particle.y <= 0 || particle.y >= height) {
          particle.vy *= -1;
          particle.y = Math.max(0, Math.min(height, particle.y));
        }
      }
    });

    // Batch draw operations by color for efficiency, only draw visible particles
    const visibleBlueParticles = particles.filter(p => p.color === '#2D80FF' && p.opacity > 0);
    const visibleLightBlueParticles = particles.filter(p => p.color === '#D8E6FF' && p.opacity > 0);

    // Draw blue particles
    ctx.fillStyle = '#2D80FF';
    visibleBlueParticles.forEach(particle => {
      ctx.globalAlpha = particle.opacity;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw light blue particles
    ctx.fillStyle = '#D8E6FF';
    visibleLightBlueParticles.forEach(particle => {
      ctx.globalAlpha = particle.opacity;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  // Handle resize
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }

    initializeParticles(rect.width, rect.height);
  }, [initializeParticles]);

  // Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    handleResize();
    animationFrameRef.current = requestAnimationFrame(animate);

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [handleResize, animate]);

  return (
    <canvas
      ref={canvasRef}
      className={`${className} pointer-events-none w-full h-full`}
      style={{
        display: 'block',
        width: '100%',
        height: '100%'
      }}
      aria-hidden="true"
      role="presentation"
    />
  );
};