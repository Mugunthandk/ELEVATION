import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../types';
import { 
  RotateCcw, 
  Sparkles, 
  ZoomIn, 
  ZoomOut, 
  Sun, 
  Maximize2, 
  Compass, 
  ShieldCheck, 
  Info,
  CheckCircle2,
  Award
} from 'lucide-react';

interface Studio3DViewerProps {
  product: Product;
  activeImageIdx: number;
  onClose3D?: () => void;
}

export const Studio3DViewer: React.FC<Studio3DViewerProps> = ({ product, activeImageIdx }) => {
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(5);
  const [zoom, setZoom] = useState(1);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [lightingMode, setLightingMode] = useState<'studio' | 'gold' | 'obsidian'>('studio');
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const animRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const imagesList = product.images && product.images.length > 0 ? product.images : [product.featuredImage];
  
  // Map rotation Y (-180 to 180) to image index
  const normalizedY = ((rotY % 360) + 360) % 360;
  const imageIndex = Math.floor((normalizedY / 360) * imagesList.length) % imagesList.length;
  const currentImage = imagesList[imageIndex] || imagesList[activeImageIdx] || product.featuredImage;

  // Auto-rotate loop
  useEffect(() => {
    if (isAutoRotating && !isDragging) {
      const step = () => {
        setRotY((prev) => (prev + 0.8) % 360);
        animRef.current = requestAnimationFrame(step);
      };
      animRef.current = requestAnimationFrame(step);
    } else if (animRef.current) {
      cancelAnimationFrame(animRef.current);
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAutoRotating, isDragging]);

  // Mouse / Touch handlers for 3D rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    setRotY((prev) => prev + deltaX * 0.6);
    setRotX((prev) => Math.max(-25, Math.min(25, prev - deltaY * 0.3)));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - dragStart.x;
    const deltaY = e.touches[0].clientY - dragStart.y;

    setRotY((prev) => prev + deltaX * 0.6);
    setRotX((prev) => Math.max(-25, Math.min(25, prev - deltaY * 0.3)));
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleReset = () => {
    setRotY(0);
    setRotX(5);
    setZoom(1);
    setIsAutoRotating(false);
  };

  // Luxury Craftsmanship Hotspots
  const inspectionPoints = [
    { id: 'bezel', x: 35, y: 30, title: 'Hand-Finished Chamfer', desc: 'Mirror-polished bezel with 18K solid metal hallmarks.' },
    { id: 'crystal', x: 50, y: 48, title: 'Anti-Reflective Sapphire', desc: '9 Mohs hardness dual-curved crystal lens.' },
    { id: 'crown', x: 68, y: 42, title: 'Atelier Emblem Crown', desc: 'Engraved logo with dual gasket moisture protection.' },
  ];

  // Dynamic Studio Backgrounds
  const bgStyles = {
    studio: 'from-[#1E1C1A] via-[#141210] to-[#0D0C0B]',
    gold: 'from-[#2A2318] via-[#18140D] to-[#0A0805]',
    obsidian: 'from-[#121417] via-[#0B0C0E] to-[#050607]',
  };

  const lightGradients = {
    studio: 'radial-gradient(circle at 50% 30%, rgba(245, 242, 237, 0.15), transparent 70%)',
    gold: 'radial-gradient(circle at 50% 30%, rgba(212, 175, 55, 0.2), transparent 70%)',
    obsidian: 'radial-gradient(circle at 50% 30%, rgba(200, 220, 255, 0.12), transparent 70%)',
  };

  return (
    <div className="relative w-full aspect-[4/5] sm:aspect-square overflow-hidden rounded-sm border border-[#1A1A1A]/20 select-none shadow-2xl font-sans bg-black">
      {/* Dynamic Lighting Backdrop */}
      <div 
        className={`absolute inset-0 bg-gradient-to-b ${bgStyles[lightingMode]} transition-all duration-700`}
      />
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{ background: lightGradients[lightingMode] }}
      />

      {/* Grid Pattern overlay for CAD/Architectural Precision */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

      {/* Top HUD Overlay */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between text-[9px] uppercase tracking-widest text-[#F5F2ED]/80 pointer-events-none">
        <div className="flex items-center gap-2 bg-[#1A1A1A]/80 backdrop-blur-md px-2.5 py-1.5 border border-[#F5F2ED]/15 pointer-events-auto">
          <Compass className="w-3 h-3 text-[#D4AF37] animate-spin-slow" />
          <span className="font-mono text-[#D4AF37]">360° ATELIER STUDIO</span>
          <span className="text-[#F5F2ED]/40">|</span>
          <span className="font-mono">{Math.round(normalizedY)}° Y / {Math.round(rotX)}° X</span>
        </div>

        <div className="flex items-center gap-1 bg-[#1A1A1A]/80 backdrop-blur-md p-1 border border-[#F5F2ED]/15 pointer-events-auto">
          {(['studio', 'gold', 'obsidian'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setLightingMode(mode)}
              className={`px-2 py-0.5 text-[8px] tracking-wider uppercase transition-all ${
                lightingMode === mode 
                  ? 'bg-[#D4AF37] text-black font-semibold' 
                  : 'text-[#F5F2ED]/60 hover:text-[#F5F2ED]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Canvas Stage */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        className="w-full h-full relative flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: '1200px' }}
      >
        {/* 3D Rotating Object Vessel */}
        <div
          className="relative transition-transform duration-75 ease-out flex items-center justify-center"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${zoom})`,
          }}
        >
          {/* Main Product Image with High-End Lighting Glare */}
          <div className="relative max-w-[80%] max-h-[80%] flex items-center justify-center">
            <img
              src={currentImage}
              alt={product.name}
              draggable={false}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80';
              }}
              className="max-h-[320px] sm:max-h-[380px] w-auto object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] pointer-events-none"
            />

            {/* Dynamic Specular Metallic Light Reflection Overlay */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-60 transition-all duration-150"
              style={{
                background: `linear-gradient(${rotY + 45}deg, transparent 30%, rgba(255,255,255,0.7) 50%, transparent 70%)`,
              }}
            />
          </div>

          {/* Interactive Inspection Hotspots attached to 3D Stage */}
          {inspectionPoints.map((pt) => (
            <div
              key={pt.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveHotspot(activeHotspot === pt.id ? null : pt.id);
              }}
              style={{
                top: `${pt.y}%`,
                left: `${pt.x}%`,
                transform: 'translateZ(30px)',
              }}
              className="absolute z-30 cursor-pointer group/pin"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-6 h-6 rounded-full bg-[#D4AF37]/30 animate-ping" />
                <div className="w-4 h-4 rounded-full bg-[#D4AF37] text-black font-mono text-[8px] flex items-center justify-center font-bold shadow-lg border border-white/50">
                  +
                </div>
              </div>

              {/* Hotspot Tooltip */}
              {activeHotspot === pt.id && (
                <div className="absolute left-6 top-1/2 -translate-y-1/2 w-48 bg-[#1A1A1A]/95 text-[#F5F2ED] p-3 border border-[#D4AF37]/40 shadow-2xl backdrop-blur-md z-40 text-left animate-fadeIn">
                  <div className="flex items-center gap-1.5 text-[#D4AF37] text-[9px] uppercase font-mono tracking-widest mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{pt.title}</span>
                  </div>
                  <p className="text-[10px] text-[#F5F2ED]/80 leading-snug">{pt.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Drag Helper Cue on Canvas */}
        {!isDragging && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-[#F5F2ED]/20 text-[#F5F2ED] text-[9px] uppercase tracking-widest flex items-center gap-2 pointer-events-none opacity-80 animate-pulse">
            <RotateCcw className="w-3 h-3 text-[#D4AF37]" />
            <span>Drag horizontally to rotate 360°</span>
          </div>
        )}
      </div>

      {/* Bottom HUD Control Toolbar */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 bg-[#1A1A1A]/85 backdrop-blur-md p-2 border border-[#F5F2ED]/15 text-[#F5F2ED]">
        <div className="flex items-center gap-2">
          {/* Auto Rotate Toggle */}
          <button
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            className={`px-3 py-1.5 text-[9px] uppercase tracking-widest flex items-center gap-1.5 border transition-all ${
              isAutoRotating
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-semibold'
                : 'bg-transparent text-[#F5F2ED] border-[#F5F2ED]/20 hover:border-[#F5F2ED]'
            }`}
          >
            <RotateCcw className={`w-3 h-3 ${isAutoRotating ? 'animate-spin' : ''}`} />
            <span>{isAutoRotating ? 'Auto Orbiting' : 'Auto Rotate'}</span>
          </button>

          {/* Reset View Button */}
          <button
            onClick={handleReset}
            className="p-1.5 border border-[#F5F2ED]/20 text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:border-[#F5F2ED] transition-colors"
            title="Reset Angle & Zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom((z) => Math.max(0.8, z - 0.2))}
            className="p-1.5 border border-[#F5F2ED]/20 text-[#F5F2ED]/70 hover:text-[#F5F2ED] transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[9px] font-mono text-[#D4AF37] w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(2.2, z + 0.2))}
            className="p-1.5 border border-[#F5F2ED]/20 text-[#F5F2ED]/70 hover:text-[#F5F2ED] transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
