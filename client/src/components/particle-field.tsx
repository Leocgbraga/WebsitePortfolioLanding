import React, { useEffect, useRef, useCallback, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  originalX: number;
  originalY: number;
  size: number;
  opacity: number;
  color: string;
  hue: number;
}

interface MousePosition {
  x: number;
  y: number;
}

interface ParticleFieldProps {
  className?: string;
}

const PARTICLE_CONFIG = {
  count: {
    desktop: 150,
    tablet: 100,
    mobile: 60
  },
  mouseRadius: 180,
  connectionDistance: 70,
  baseSpeed: 0.3,
  attractionStrength: 0.02,
  returnStrength: 0.01,
  colors: {
    primary: 'rgba(45, 128, 255, 0.8)', // ds-azure - made much more visible
    secondary: 'rgba(216, 230, 255, 0.6)', // ds-lavender - made much more visible
    connection: 'rgba(45, 128, 255, 0.3)'
  },
  sizes: {
    min: 3,
    max: 6
  }
};

// Utility functions
const distance = (x1: number, y1: number, x2: number, y2: number): number => {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

const lerp = (start: number, end: number, factor: number): number => {
  return start + (end - start) * factor;
};

const getParticleCount = (): number => {
  if (typeof window === 'undefined') return PARTICLE_CONFIG.count.desktop;
  
  const width = window.innerWidth;
  if (width < 768) return PARTICLE_CONFIG.count.mobile;
  if (width < 1024) return PARTICLE_CONFIG.count.tablet;
  return PARTICLE_CONFIG.count.desktop;
};

const getReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const ParticleField: React.FC<ParticleFieldProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<MousePosition>({ x: 0, y: 0 });
  const isInitializedRef = useRef(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Initialize particles
  const initializeParticles = useCallback((width: number, height: number) => {
    const particleCount = getParticleCount();
    const particles: Particle[] = [];

    console.log('ParticleField: Initializing particles', { 
      count: particleCount, 
      width, 
      height 
    });

    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = PARTICLE_CONFIG.sizes.min + Math.random() * (PARTICLE_CONFIG.sizes.max - PARTICLE_CONFIG.sizes.min);
      const isPrimary = Math.random() > 0.6;
      
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * PARTICLE_CONFIG.baseSpeed,
        vy: (Math.random() - 0.5) * PARTICLE_CONFIG.baseSpeed,
        originalX: x,
        originalY: y,
        size,
        opacity: 0.3 + Math.random() * 0.7,
        color: isPrimary ? PARTICLE_CONFIG.colors.primary : PARTICLE_CONFIG.colors.secondary,
        hue: isPrimary ? 214 : 228 // Blue vs lavender hue
      });
    }

    particlesRef.current = particles;
    isInitializedRef.current = true;
    console.log('ParticleField: Particles initialized successfully');
  }, []);

  // Update particle positions
  const updateParticles = useCallback((width: number, height: number, deltaTime: number) => {
    const particles = particlesRef.current;
    const mouse = mouseRef.current;
    const reducedMotion = isReducedMotion;

    particles.forEach((particle) => {
      if (reducedMotion) {
        // Static particles for reduced motion
        particle.x = particle.originalX;
        particle.y = particle.originalY;
        return;
      }

      // Calculate distance to mouse
      const mouseDistance = distance(particle.x, particle.y, mouse.x, mouse.y);
      
      // Mouse attraction/repulsion
      if (mouseDistance < PARTICLE_CONFIG.mouseRadius && mouseDistance > 0) {
        const force = (PARTICLE_CONFIG.mouseRadius - mouseDistance) / PARTICLE_CONFIG.mouseRadius;
        const angle = Math.atan2(particle.y - mouse.y, particle.x - mouse.x);
        
        // Gentle attraction
        particle.vx += Math.cos(angle) * force * PARTICLE_CONFIG.attractionStrength;
        particle.vy += Math.sin(angle) * force * PARTICLE_CONFIG.attractionStrength;
      }

      // Return to original position (subtle elastic effect)
      const returnForceX = (particle.originalX - particle.x) * PARTICLE_CONFIG.returnStrength;
      const returnForceY = (particle.originalY - particle.y) * PARTICLE_CONFIG.returnStrength;
      
      particle.vx += returnForceX;
      particle.vy += returnForceY;

      // Apply velocity damping
      particle.vx *= 0.98;
      particle.vy *= 0.98;

      // Update position
      particle.x += particle.vx * deltaTime;
      particle.y += particle.vy * deltaTime;

      // Boundary collision (soft bounce)
      if (particle.x < 0 || particle.x > width) {
        particle.vx *= -0.5;
        particle.x = Math.max(0, Math.min(width, particle.x));
      }
      if (particle.y < 0 || particle.y > height) {
        particle.vy *= -0.5;
        particle.y = Math.max(0, Math.min(height, particle.y));
      }
    });
  }, [isReducedMotion]);

  // Draw particles and connections
  const draw = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    const particles = particlesRef.current;
    
    if (particles.length === 0) {
      console.log('ParticleField: No particles to draw');
      return;
    }
    
    // Draw connections first (behind particles)
    if (!isReducedMotion) {
      ctx.strokeStyle = PARTICLE_CONFIG.colors.connection;
      ctx.lineWidth = 1;
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = distance(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
          
          if (dist < PARTICLE_CONFIG.connectionDistance) {
            const alpha = 1 - (dist / PARTICLE_CONFIG.connectionDistance);
            ctx.globalAlpha = alpha * 0.3;
            
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    // Draw particles
    particles.forEach((particle) => {
      ctx.globalAlpha = particle.opacity;
      ctx.fillStyle = particle.color;
      
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Add subtle glow effect for primary particles
      if (particle.color === PARTICLE_CONFIG.colors.primary) {
        ctx.globalAlpha = particle.opacity * 0.3;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    
    ctx.globalAlpha = 1;
  }, [isReducedMotion]);

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Use logical dimensions for calculations, not pixel dimensions
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const deltaTime = 16; // Approximate 60fps

    updateParticles(width, height, deltaTime);
    draw(ctx, width, height);

    animationFrameRef.current = requestAnimationFrame(animate);
  }, [updateParticles, draw]);

  // Handle mouse movement
  const handleMouseMove = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    mouseRef.current = {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY
    };
  }, []);

  // Handle canvas resize
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    console.log('ParticleField: Canvas resized', { 
      width: canvas.width, 
      height: canvas.height, 
      dpr,
      rectWidth: rect.width,
      rectHeight: rect.height
    });

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      console.log('ParticleField: Canvas context scaled');
    }

    // Reinitialize particles with new dimensions (use logical dimensions, not pixel dimensions)
    initializeParticles(rect.width, rect.height);
  }, [initializeParticles]);

  // Setup and cleanup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      console.log('ParticleField: Canvas not found');
      return;
    }

    console.log('ParticleField: Initializing...');

    // Check for reduced motion preference
    setIsReducedMotion(getReducedMotion());

    // Initial setup
    handleResize();

    // Event listeners
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Start animation
    animationFrameRef.current = requestAnimationFrame(animate);

    console.log('ParticleField: Animation started');

    // Cleanup
    return () => {
      console.log('ParticleField: Cleaning up...');
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [handleResize, handleMouseMove, animate]);

  return (
    <canvas
      ref={canvasRef}
      className={`${className} pointer-events-none w-full h-full bg-red-500/20`}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        minHeight: '100vh'
      }}
      aria-hidden="true"
      role="presentation"
    />
  );
};