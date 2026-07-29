import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaRedo, FaTimes, FaInfoCircle, FaLightbulb, FaBookOpen } from 'react-icons/fa';
import type { VisualizationKey } from '../data/curriculum';
import { audio } from '../utils/audio';
import { SplineScene } from './SplineScene';
import { getSplineSceneConfig } from '../utils/splineRegistry';
import StellarVoyageEngine from '../engine/StellarVoyageEngine';

interface Props {
  vizKey: VisualizationKey;
  onClose: () => void;
  airaText?: string;
}

export interface HotspotInfo {
  id: string;
  name: string;
  desc: string;
  fact: string; // "Did You Know?" fact
  x: number; // % from left
  y: number; // % from top
  radius: number; // Click detection radius in %
}

type VizRenderer = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  t: number,
  interaction: { mouseX: number; mouseY: number; isDragging: boolean; activeObject: string | null }
) => void;

const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
};

// ============================================================
// 1. SUNLIGHT JOURNEY (Quiz 1) — Enhanced Quality Pass
// ============================================================
const createSunlightJourney = (): VizRenderer => {
  let photons: { x: number; y: number; speed: number; size: number; trail: { x: number; y: number }[]; hue: number }[] = [];
  let INIT = false;

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    if (!INIT) {
      photons = Array.from({ length: 20 }, (_, i) => ({
        x: 130 + i * 18,
        y: H / 2 + (Math.random() - 0.5) * 70,
        speed: 2.5 + Math.random() * 2,
        size: 2.5 + Math.random() * 2,
        trail: [],
        hue: 40 + Math.random() * 30,
      }));
      INIT = true;
    }

    // Deep space cinematic background
    const bg = ctx.createLinearGradient(0, 0, W, 0);
    bg.addColorStop(0, '#1a0800');
    bg.addColorStop(0.4, '#040410');
    bg.addColorStop(1, '#020d22');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Rich starfield with twinkle
    for (let i = 0; i < 100; i++) {
      const sx = (Math.sin(i * 127.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 73.1) * 0.5 + 0.5) * H;
      const ss = Math.abs(Math.sin(i + t * 0.0008)) * 1.8 + 0.2;
      const alpha = 0.3 + Math.abs(Math.sin(i * 3 + t * 0.001)) * 0.5;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ss, 0, Math.PI * 2);
      ctx.fill();
    }

    const sunX = 90, sunY = H / 2;
    const isSunActive = interaction.activeObject === 'sun';

    // Volumetric outer corona
    const coronaOuter = ctx.createRadialGradient(sunX, sunY, 40, sunX, sunY, isSunActive ? 220 : 180);
    coronaOuter.addColorStop(0, 'rgba(255,200,50,0.25)');
    coronaOuter.addColorStop(0.4, 'rgba(255,120,0,0.12)');
    coronaOuter.addColorStop(0.7, 'rgba(255,80,0,0.06)');
    coronaOuter.addColorStop(1, 'transparent');
    ctx.fillStyle = coronaOuter;
    ctx.fillRect(0, 0, W, H);

    // Inner solar glow
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, isSunActive ? 130 : 105);
    sunGlow.addColorStop(0, 'rgba(255,240,150,0.9)');
    sunGlow.addColorStop(0.4, 'rgba(255,165,0,0.6)');
    sunGlow.addColorStop(0.7, 'rgba(255,80,0,0.3)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, W, H);

    // Solar flares (rotating)
    for (let f = 0; f < 6; f++) {
      const flareAngle = t * 0.0004 + f * (Math.PI / 3);
      const flareLen = 30 + Math.sin(t * 0.002 + f) * 15;
      const fx1 = sunX + Math.cos(flareAngle) * 52;
      const fy1 = sunY + Math.sin(flareAngle) * 52;
      const fx2 = sunX + Math.cos(flareAngle) * (52 + flareLen);
      const fy2 = sunY + Math.sin(flareAngle) * (52 + flareLen);
      const flareGrad = ctx.createLinearGradient(fx1, fy1, fx2, fy2);
      flareGrad.addColorStop(0, 'rgba(255,200,50,0.7)');
      flareGrad.addColorStop(1, 'transparent');
      ctx.strokeStyle = flareGrad;
      ctx.lineWidth = 3 + Math.sin(t * 0.003 + f) * 1.5;
      ctx.beginPath();
      ctx.moveTo(fx1, fy1);
      ctx.lineTo(fx2, fy2);
      ctx.stroke();
    }

    // Sun body with premium radial gradient
    const sunR = isSunActive ? 58 : 52;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    const sunBody = ctx.createRadialGradient(sunX - 18, sunY - 18, 0, sunX, sunY, sunR);
    sunBody.addColorStop(0, '#fffde4');
    sunBody.addColorStop(0.3, '#ffe566');
    sunBody.addColorStop(0.65, '#ffaa00');
    sunBody.addColorStop(1, '#ff6600');
    ctx.fillStyle = sunBody;
    ctx.fill();

    // Sun surface shimmer
    for (let s = 0; s < 8; s++) {
      const sAngle = t * 0.001 * (s % 2 === 0 ? 1 : -1) + s;
      const sx2 = sunX + Math.cos(sAngle) * (sunR * 0.55);
      const sy2 = sunY + Math.sin(sAngle) * (sunR * 0.55);
      ctx.fillStyle = `rgba(255,255,180,${0.15 + Math.sin(t * 0.003 + s) * 0.1})`;
      ctx.beginPath();
      ctx.arc(sx2, sy2, 8 + Math.sin(t * 0.002 + s) * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sun label
    ctx.fillStyle = 'rgba(255,220,50,0.9)';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('☀ THE SUN', sunX, sunY + sunR + 20);

    // Earth
    const earthX = W - 110, earthY = H / 2;
    const isEarthActive = interaction.activeObject === 'earth';
    const eR = isEarthActive ? 46 : 40;
    // Atmosphere glow
    const atmoGlow = ctx.createRadialGradient(earthX, earthY, eR - 4, earthX, earthY, eR + 22);
    atmoGlow.addColorStop(0, 'rgba(56,189,248,0.45)');
    atmoGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = atmoGlow;
    ctx.beginPath();
    ctx.arc(earthX, earthY, eR + 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(earthX, earthY, eR, 0, Math.PI * 2);
    const earthGrad = ctx.createRadialGradient(earthX - 12, earthY - 12, 0, earthX, earthY, eR);
    earthGrad.addColorStop(0, '#4fc3f7');
    earthGrad.addColorStop(0.4, '#1976d2');
    earthGrad.addColorStop(0.7, '#0d47a1');
    earthGrad.addColorStop(1, '#012d6b');
    ctx.fillStyle = earthGrad;
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.arc(earthX - eR * 0.15, earthY, eR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(100,220,255,0.85)';
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌍 EARTH', earthX, earthY + eR + 18);

    // Photon beam path line
    ctx.strokeStyle = 'rgba(255,200,50,0.15)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(sunX + 55, H / 2);
    ctx.lineTo(earthX - 45, H / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Distance label
    ctx.fillStyle = 'rgba(255,200,50,0.7)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('150,000,000 km', (sunX + earthX) / 2, H / 2 - 14);

    // Photon particles
    photons.forEach((photon) => {
      photon.trail.push({ x: photon.x, y: photon.y });
      if (photon.trail.length > 24) photon.trail.shift();

      photon.trail.forEach((pt, i) => {
        const alpha = (i / photon.trail.length) * 0.7;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, photon.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${photon.hue},100%,70%,${alpha})`;
        ctx.fill();
      });

      const pGlow = ctx.createRadialGradient(photon.x, photon.y, 0, photon.x, photon.y, photon.size * 4);
      pGlow.addColorStop(0, `hsla(${photon.hue},100%,90%,0.95)`);
      pGlow.addColorStop(0.5, `hsla(${photon.hue},100%,70%,0.4)`);
      pGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = pGlow;
      ctx.beginPath();
      ctx.arc(photon.x, photon.y, photon.size * 4, 0, Math.PI * 2);
      ctx.fill();

      photon.x += photon.speed;
      if (photon.x >= W - 155) {
        photon.x = 130 + Math.random() * 20;
        photon.y = H / 2 + (Math.random() - 0.5) * 70;
        photon.trail = [];
      }
    });

    // Timer panel
    const elapsed = Math.min((t * 0.0002) * 8, 8);
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    roundRect(ctx, W / 2 - 120, H - 72, 240, 50, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,200,50,0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 13px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`⏱ ${elapsed.toFixed(1)} / 8.3 minutes`, W / 2, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText('Sunlight travelling 150 million km to Earth', W / 2, H - 30);
  };
};

// ============================================================
// 2. SOUND IN SPACE (Quiz 2 - Continuous Pixar-Style Cinematic Educational Film)
// ============================================================
const createSoundInSpaceSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;

    // 24-Second Continuous Storytelling Cycle
    const loopT = (t % 24000) / 24000;

    // ── CONTINUOUS CINEMATIC CAMERA PANNING & EASING ──
    // Smooth camera tracking across the spacewalk mission
    const camPanX = Math.sin(loopT * Math.PI * 2) * 25;
    const camPanY = Math.cos(loopT * Math.PI * 2) * 12;

    // Deep Space Background with Atmospheric Horizon Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#01040f');
    bgGrad.addColorStop(0.6, '#060d24');
    bgGrad.addColorStop(1, '#020614');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Dynamic Starfield with Soft Scintillation
    for (let i = 0; i < 120; i++) {
      const sx = (Math.sin(i * 193.3 + camPanX * 0.05) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 83.1 + camPanY * 0.05) * 0.5 + 0.5) * H;
      const ss = Math.abs(Math.sin(i + t * 0.0012)) * 1.5 + 0.3;
      ctx.fillStyle = `rgba(255,255,255,${0.35 + Math.sin(i + t * 0.001) * 0.3})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ss, 0, Math.PI * 2);
      ctx.fill();
    }

    // Slowly Rotating Planet Earth in Deep Background
    const earthRot = t * 0.0003;
    const eX = W * 0.2 + Math.sin(earthRot) * 10, eY = H * 0.88, eR = 280;
    const earthGrad = ctx.createRadialGradient(eX - 40, eY - 40, 50, eX, eY, eR);
    earthGrad.addColorStop(0, '#38bdf8');
    earthGrad.addColorStop(0.4, '#1d4ed8');
    earthGrad.addColorStop(0.8, '#0f172a');
    earthGrad.addColorStop(1, '#021024');
    ctx.fillStyle = earthGrad;
    ctx.beginPath();
    ctx.arc(eX, eY, eR, 0, Math.PI * 2);
    ctx.fill();

    // Atmosphere Cyan Rim Glow
    const atmoGlow = ctx.createRadialGradient(eX, eY, eR - 10, eX, eY, eR + 30);
    atmoGlow.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    atmoGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = atmoGlow;
    ctx.beginPath();
    ctx.arc(eX, eY, eR + 30, 0, Math.PI * 2);
    ctx.fill();

    // Detailed Space Station Module & Truss Structure
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.4)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(W * 0.05 + camPanX * 0.1, H * 0.2 + camPanY * 0.1);
    ctx.lineTo(W * 0.95 + camPanX * 0.1, H * 0.2 + camPanY * 0.1);
    ctx.stroke();

    // Solar Arrays with metallic sheen
    ctx.fillStyle = 'rgba(0, 150, 255, 0.35)';
    ctx.fillRect(W * 0.1 + camPanX * 0.1, H * 0.12 + camPanY * 0.1, 80, 42);
    ctx.fillRect(W * 0.8 + camPanX * 0.1, H * 0.12 + camPanY * 0.1, 80, 42);

    const a1X = W * 0.32 + camPanX * 0.3;
    const a2X = W * 0.68 + camPanX * 0.3;
    const astroY = H * 0.52 + camPanY * 0.3;

    // Safety Tethers attached to Space Station
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(a1X, astroY + 20);
    ctx.quadraticCurveTo(a1X - 50, H * 0.3, W * 0.2, H * 0.2);
    ctx.moveTo(a2X, astroY + 20);
    ctx.quadraticCurveTo(a2X + 50, H * 0.3, W * 0.8, H * 0.2);
    ctx.stroke();

    // ── CONTINUOUS AIR BUBBLE COMPARISON (35% to 65% of loop) ──
    const inAirPhase = loopT >= 0.40 && loopT <= 0.70;
    const bubbleFadingOut = loopT > 0.65 && loopT <= 0.70;
    const bubbleOpacity = bubbleFadingOut ? (0.70 - loopT) / 0.05 : inAirPhase ? 0.85 : 0;

    if (bubbleOpacity > 0) {
      const bCX = W * 0.5 + camPanX * 0.3, bCY = astroY;
      const bRad = 205;

      const bGrad = ctx.createRadialGradient(bCX, bCY, 40, bCX, bCY, bRad);
      bGrad.addColorStop(0, `rgba(0, 212, 255, ${0.18 * bubbleOpacity})`);
      bGrad.addColorStop(0.85, `rgba(0, 212, 255, ${0.28 * bubbleOpacity})`);
      bGrad.addColorStop(1, `rgba(0, 212, 255, ${0.04 * bubbleOpacity})`);
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bCX, bCY, bRad, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(0, 212, 255, ${0.7 * bubbleOpacity})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Drifting Air Particles
      for (let i = 0; i < 50; i++) {
        const px = bCX + Math.cos(i * 1.7 + t * 0.002) * (20 + (i * 4) % 155);
        const py = bCY + Math.sin(i * 2.3 + t * 0.002) * (15 + (i * 3.5) % 140);
        ctx.fillStyle = i % 2 === 0 ? `rgba(0, 212, 255, ${0.75 * bubbleOpacity})` : `rgba(255, 255, 255, ${0.75 * bubbleOpacity})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ── ASTRONAUT 1 (Red Suit Accents & Backpack Thrusters) ──
    const isAstro1Active = interaction.activeObject === 'astro1';
    const float1 = Math.sin(t * 0.0025) * 6;

    // Backpack Thruster (PLSS)
    ctx.fillStyle = '#64748b';
    roundRect(ctx, a1X - 32, astroY + 10 + float1, 14, 45, 6);
    ctx.fill();

    // Suit Body A1
    ctx.fillStyle = isAstro1Active ? '#ffffff' : '#f8fafc';
    roundRect(ctx, a1X - 22, astroY + 18 + float1, 44, 52, 12);
    ctx.fill();
    ctx.fillStyle = '#ef4444'; // NASA Red Insignia
    roundRect(ctx, a1X - 12, astroY + 28 + float1, 24, 10, 4);
    ctx.fill();

    // Helmet A1 & Pixar Visor
    ctx.fillStyle = isAstro1Active ? '#ffffff' : '#e2e8f0';
    ctx.beginPath();
    ctx.arc(a1X, astroY - 10 + float1, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(a1X + 6, astroY - 10 + float1, 20, 0, Math.PI * 2);
    ctx.fill();

    // Friendly Face Visor Detail
    ctx.fillStyle = '#ffedd5'; // Skin tone
    ctx.beginPath();
    ctx.arc(a1X + 4, astroY - 10 + float1, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0284c7'; // Eyes
    ctx.beginPath();
    ctx.arc(a1X + 8, astroY - 12 + float1, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8'; // Curved Glass Specular Highlight
    ctx.beginPath();
    ctx.arc(a1X + 4, astroY - 16 + float1, 7, 0, Math.PI * 2);
    ctx.fill();

    // Animated Waving/Pointing Arm
    const isWavingUrgent = loopT >= 0.15 && loopT < 0.35;
    const waveFreq = isWavingUrgent ? 0.015 : 0.007;
    const waveArmY = astroY + 25 + float1 + Math.sin(t * waveFreq) * (isWavingUrgent ? 26 : 14);
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a1X + 15, astroY + 25 + float1);
    ctx.lineTo(a1X + 42, waveArmY);
    ctx.stroke();

    // ── ASTRONAUT 2 (Blue Suit Accents & Backpack Thrusters) ──
    const isAstro2Active = interaction.activeObject === 'astro2';
    const float2 = Math.cos(t * 0.0025) * 6;

    // Backpack Thruster (PLSS)
    ctx.fillStyle = '#64748b';
    roundRect(ctx, a2X + 18, astroY + 10 + float2, 14, 45, 6);
    ctx.fill();

    // Suit Body A2
    ctx.fillStyle = isAstro2Active ? '#ffffff' : '#f8fafc';
    roundRect(ctx, a2X - 22, astroY + 18 + float2, 44, 52, 12);
    ctx.fill();
    ctx.fillStyle = '#3b82f6'; // Blue Insignia
    roundRect(ctx, a2X - 12, astroY + 28 + float2, 24, 10, 4);
    ctx.fill();

    // Helmet A2 & Pixar Visor
    ctx.fillStyle = isAstro2Active ? '#ffffff' : '#e2e8f0';
    ctx.beginPath();
    ctx.arc(a2X, astroY - 10 + float2, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(a2X - 6, astroY - 10 + float2, 20, 0, Math.PI * 2);
    ctx.fill();

    // Friendly Face Visor Detail
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(a2X - 4, astroY - 10 + float2, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(a2X - 8, astroY - 12 + float2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Head turn response when Astronaut 2 notices visual hand gestures
    if (loopT >= 0.20) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(a2X - 18, astroY - 22 + float2, 10, Math.PI * 0.8, Math.PI * 1.5);
      ctx.stroke();
    }

    // ── CONTINUOUS SCIENTIFIC STORYTELLING NARRATIVE CAPTIONS ──
    let captionTitle = '';
    let captionText = '';
    let captionColor = '#00d4ff';

    if (loopT < 0.12) {
      captionTitle = '👨‍🚀 Spacewalk Outside International Space Station';
      captionText = 'Two astronauts perform a joint EVA mission floating close together in low Earth orbit.';
      captionColor = '#00d4ff';

    } else if (loopT >= 0.12 && loopT < 0.25) {
      // Sound waves dissolving in vacuum
      for (let i = 0; i < 3; i++) {
        const wR = ((t * 0.08 + i * 25) % 65);
        const opacity = 1 - (wR / 65);
        ctx.strokeStyle = `rgba(239, 68, 68, ${opacity})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(a1X + 25, astroY - 10 + float1, wR, -Math.PI * 0.35, Math.PI * 0.35);
        ctx.stroke();
      }
      captionTitle = '🔇 Shouting in Vacuum — No Sound Reaches Helmet';
      captionText = 'Astronaut 1 shouts, but sound waves instantly dissolve. Astronaut 2 hears nothing.';
      captionColor = '#ef4444';

    } else if (loopT >= 0.25 && loopT < 0.40) {
      // Freeze frame vacuum highlight
      ctx.fillStyle = 'rgba(239, 68, 68, 0.12)';
      roundRect(ctx, W * 0.18 + camPanX * 0.3, H * 0.36 + camPanY * 0.3, W * 0.64, H * 0.3, 16);
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      captionTitle = '❄️ Space is a Vacuum — Particle Density = 0';
      captionText = 'Space has no air molecules to vibrate or carry acoustic energy from person to person.';
      captionColor = '#fca5a5';

    } else if (loopT >= 0.40 && loopT < 0.65) {
      // Air bubble comparison
      for (let i = 0; i < 4; i++) {
        const wR = ((t * 0.14 + i * 40) % 185);
        ctx.strokeStyle = 'rgba(34, 197, 94, 0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(a1X + 20, astroY - 10 + float1, wR, -Math.PI * 0.35, Math.PI * 0.35);
        ctx.stroke();
      }
      captionTitle = '✅ Air Medium Comparison — Sound Waves Travel Smoothly';
      captionText = 'Inside an air-filled bubble, vibrating gas molecules transfer acoustic sound waves clearly!';
      captionColor = '#22c55e';

    } else if (loopT >= 0.65 && loopT < 0.75) {
      captionTitle = '🫧 Air Bubble Removed — Silence Returns Instantly';
      captionText = 'Without air particles, sound waves immediately stop propagating across space.';
      captionColor = '#f97316';

    } else if (loopT >= 0.75 && loopT < 0.90) {
      // Futuristic radio waves
      ctx.strokeStyle = '#00d4ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = a1X + 25; x <= a2X - 25; x += 5) {
        const y = astroY - 40 + float1 + Math.sin((x - a1X) * 0.08 - t * 0.02) * 8;
        x === a1X + 25 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      const sigX = a1X + 25 + ((t % 1000) / 1000) * (a2X - a1X - 50);
      ctx.fillStyle = '#00d4ff';
      ctx.beginPath();
      ctx.arc(sigX, astroY - 40 + float1, 6, 0, Math.PI * 2);
      ctx.fill();

      captionTitle = '📻 Radio Wave Communication System Active';
      captionText = 'Astronauts communicate using helmet radio signals (electromagnetic waves that travel in vacuum)!';
      captionColor = '#00d4ff';

    } else {
      captionTitle = '✨ Scientific Takeaway';
      captionText = 'Sound needs particles to travel. Space is a vacuum, so astronauts communicate using radio systems.';
      captionColor = '#ffffff';
    }

    // Elegant Bottom-Bar Caption Card
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    roundRect(ctx, W * 0.1, H - 75, W * 0.8, 55, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = captionColor;
    ctx.font = 'bold 13px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 52);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 32);
  };
};

// ============================================================
// 3. ISS 16 SUNRISES & SUNSETS (Quiz 3 - Scientifically Accurate Cinematic Simulation)
// ============================================================
const createISSOrbitsSequence = (): VizRenderer => {
  let orbitCount = 0;
  let lastAngle = 0;

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycleT = (t % 30000); // 30-second full educational cycle

    // ── 1. FIXED SUN LIGHT SOURCE (Right side) ──
    const sunX = W * 0.9, sunY = H * 0.5, sunR = 80;
    const isSunActive = interaction.activeObject === 'sun';

    // Deep Space Background with Dynamic Sunlight Scattering
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#02040b');
    bg.addColorStop(0.7, '#070f26');
    bg.addColorStop(1, '#02040b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars (Brighter in dark shadow regions)
    for (let i = 0; i < 110; i++) {
      const sx = (Math.sin(i * 143.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 93.1) * 0.5 + 0.5) * H;
      const starAlpha = sx < W * 0.5 ? 0.8 : 0.3; // Stars brighter on dark night side
      ctx.fillStyle = `rgba(255, 255, 255, ${starAlpha * (0.4 + Math.sin(i + t * 0.001) * 0.3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Solar Corona Volumetric Glow
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, sunR * 2.5);
    sunGlow.addColorStop(0, '#ffffff');
    sunGlow.addColorStop(0.3, 'rgba(255, 255, 255, 0.9)');
    sunGlow.addColorStop(0.6, 'rgba(255, 235, 180, 0.3)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(sunX, sunY, isSunActive ? sunR + 10 : sunR, 0, Math.PI * 2);
    ctx.fill();

    // ── 2. REALISTIC ROTATING EARTH & EARTH'S SHADOW CONE ──
    const eX = W * 0.4, eY = H * 0.5;
    const isEarthActive = interaction.activeObject === 'earth';
    const eRadius = isEarthActive ? 120 : 110;

    // Slow Earth Rotation (slower than ISS orbit)
    const earthRot = t * 0.0002;

    // Shadow Cone extending away from Sun (to the left)
    const isShadowActive = interaction.activeObject === 'shadow';
    ctx.fillStyle = isShadowActive ? 'rgba(0, 0, 0, 0.65)' : 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.moveTo(eX, eY - eRadius);
    ctx.lineTo(0, eY - eRadius * 1.8);
    ctx.lineTo(0, eY + eRadius * 1.8);
    ctx.lineTo(eX, eY + eRadius);
    ctx.closePath();
    ctx.fill();

    // Day Side (facing Sun on Right) vs Night Side (Shadow on Left)
    const earthDayGrad = ctx.createLinearGradient(eX - eRadius, eY, eX + eRadius, eY);
    earthDayGrad.addColorStop(0, '#020617'); // Night side (city lights)
    earthDayGrad.addColorStop(0.4, '#0c4a6e'); // Terminator line transition
    earthDayGrad.addColorStop(0.8, '#38bdf8'); // Day side
    earthDayGrad.addColorStop(1, '#93c5fd');
    ctx.fillStyle = earthDayGrad;
    ctx.beginPath();
    ctx.arc(eX, eY, eRadius, 0, Math.PI * 2);
    ctx.fill();

    // Continents & Moving Clouds Layer (Simulated slow rotation)
    ctx.fillStyle = 'rgba(34, 197, 94, 0.4)';
    for (let i = 0; i < 4; i++) {
      const cAngle = earthRot + i * 1.57;
      const cx = eX + Math.cos(cAngle) * (eRadius * 0.65);
      const cy = eY + Math.sin(cAngle * 0.8) * (eRadius * 0.5);
      if (cx > eX - eRadius * 0.85 && cx < eX + eRadius * 0.85) {
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Atmosphere Blue Glow Rim
    const atmoGlow = ctx.createRadialGradient(eX, eY, eRadius - 5, eX, eY, eRadius + 18);
    atmoGlow.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    atmoGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = atmoGlow;
    ctx.beginPath();
    ctx.arc(eX, eY, eRadius + 18, 0, Math.PI * 2);
    ctx.fill();

    // ── 3. INCLINED ORBITAL PATH & TRAIL (51.6° Inclination) ──
    const orbitRX = 180, orbitRY = 75;
    const inclAngle = -Math.PI * 0.22; // ~51.6° Inclination visual
    const isOrbitActive = interaction.activeObject === 'shadow' || interaction.activeObject === 'orbit';

    ctx.strokeStyle = isOrbitActive ? 'rgba(0, 212, 255, 0.9)' : 'rgba(0, 212, 255, 0.45)';
    ctx.lineWidth = isOrbitActive ? 3 : 1.8;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.ellipse(eX, eY, orbitRX, orbitRY, inclAngle, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // ── 4. SPEED PROGRESSION & ACCELERATED COUNT UP TO 16 ORBITS ──
    const speedMult = cycleT < 8000 ? 0.002 : cycleT < 20000 ? 0.007 : 0.002;
    const angle = (t * speedMult) % (Math.PI * 2);

    if (angle < lastAngle) {
      orbitCount = (orbitCount + 1) % 17;
      if (orbitCount === 0) orbitCount = 1;
    }
    lastAngle = angle;

    const unrotX = Math.cos(angle) * orbitRX;
    const unrotY = Math.sin(angle) * orbitRY;
    const issX = eX + unrotX * Math.cos(inclAngle) - unrotY * Math.sin(inclAngle);
    const issY = eY + unrotX * Math.sin(inclAngle) + unrotY * Math.cos(inclAngle);

    // Determine if ISS is in Earth's Shadow Cone (Night side on left)
    const inShadow = issX < eX - 15;

    // ── 5. RECOGNIZABLE ISS MODEL WITH SOLAR PANELS & LABEL ──
    const isISSActive = interaction.activeObject === 'iss';
    const issSize = isISSActive ? 14 : 10;

    // Solar Panel Arrays
    ctx.fillStyle = inShadow ? '#1e293b' : '#38bdf8';
    roundRect(ctx, issX - issSize * 1.5, issY - 3, issSize * 3, 6, 2);
    ctx.fill();

    // Main Module Trunk
    ctx.fillStyle = isISSActive ? '#ffffff' : '#f8fafc';
    ctx.beginPath();
    ctx.arc(issX, issY, issSize * 0.7, 0, Math.PI * 2);
    ctx.fill();

    // Metallic Rim / Lighting
    ctx.strokeStyle = inShadow ? '#00d4ff' : '#facc15';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // ISS Tag Label
    ctx.fillStyle = '#00d4ff';
    ctx.font = '9px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛰️ ISS', issX, issY - 12);

    // ── 6. DYNAMIC SUNRISE & SUNSET COUNTER HUD NOTIFICATION ──
    const currentTally = Math.max(1, Math.min(16, orbitCount === 0 ? 1 : orbitCount));

    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    roundRect(ctx, W - 250, 20, 230, 115, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.4)';
    ctx.stroke();

    ctx.fillStyle = '#00d4ff';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`🛰️ ORBIT: ${currentTally} / 16 (~90 min)`, W - 135, 42);

    ctx.fillStyle = inShadow ? '#f97316' : '#eab308';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.fillText(inShadow ? `🌇 Sunset #${currentTally}` : `🌄 Sunrise #${currentTally}`, W - 135, 68);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(`Sunrises: ${currentTally} | Sunsets: ${currentTally}`, W - 135, 92);
    ctx.fillText(inShadow ? 'Entering Earth shadow' : 'Exiting shadow into sunlight', W - 135, 108);

    // ── 7. ENDING SUMMARY SEQUENCE (Orbits ~16) ──
    if (cycleT > 22000) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
      roundRect(ctx, W * 0.05, H - 80, W * 0.9, 60, 14);
      ctx.fill();
      ctx.strokeStyle = '#00d4ff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✨ AIRA: "The ISS completes one orbit around Earth approximately every 90 minutes. During each orbit,', W * 0.5, H - 52);
      ctx.fillText('it enters Earth\'s shadow and returns to sunlight, creating ~16 sunrises & sunsets in 24 hours!"', W * 0.5, H - 34);
    }
  };
};

// ============================================================
// 4. SUN'S TRUE COLOR (Quiz 4) — Full Spec Rebuild
// Interactive: Drag atmosphere across Sun to see White→Yellow→Orange
// ============================================================
const createSunTrueColorSequence = (): VizRenderer => {
  let autoAtmoX = -1; // auto-animate atmo before user touches it

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cy = H * 0.5;

    // -- Background: deep space --
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#010208');
    bg.addColorStop(1, '#050a18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let i = 0; i < 90; i++) {
      const sx = (Math.sin(i * 177.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 83.1) * 0.5 + 0.5) * H;
      const ss = Math.abs(Math.sin(i + t * 0.0006)) * 1.4 + 0.25;
      ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.abs(Math.sin(i * 2 + t * 0.001)) * 0.4})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ss, 0, Math.PI * 2);
      ctx.fill();
    }

    const sunX = W * 0.35, sunY = cy;
    const isSunActive = interaction.activeObject === 'sun';
    const sunR = isSunActive ? 82 : 74;

    // Auto-animate atmosphere sliding in and out if user hasn't interacted
    const userAtmo = interaction.mouseX > 10;
    if (!userAtmo) {
      // Slowly sweep atmo across in 8 second cycle
      autoAtmoX = sunX + Math.sin(t * 0.0004) * (W * 0.25);
    }
    const atmoX = userAtmo
      ? Math.max(W * 0.12, Math.min(W * 0.88, interaction.mouseX))
      : autoAtmoX < 0 ? sunX + W * 0.18 : autoAtmoX;

    // overlap 0..1 controls color shift
    const dist = Math.abs(atmoX - sunX);
    const overlapRaw = Math.max(0, 1 - dist / (sunR + 120));
    const overlap = overlapRaw;

    // -- Solar Corona (outer) --
    const coronaOut = ctx.createRadialGradient(sunX, sunY, sunR * 0.8, sunX, sunY, sunR * 3.2);
    coronaOut.addColorStop(0, `rgba(255,210,80,0.28)`);
    coronaOut.addColorStop(0.5, `rgba(255,120,10,0.10)`);
    coronaOut.addColorStop(1, 'transparent');
    ctx.fillStyle = coronaOut;
    ctx.fillRect(0, 0, W, H);

    // -- Animated solar flares --
    for (let f = 0; f < 5; f++) {
      const fa = t * 0.0003 + f * 1.26;
      const fLen = 22 + Math.sin(t * 0.002 + f) * 12;
      const fx1 = sunX + Math.cos(fa) * sunR;
      const fy1 = sunY + Math.sin(fa) * sunR;
      const fx2 = sunX + Math.cos(fa) * (sunR + fLen);
      const fy2 = sunY + Math.sin(fa) * (sunR + fLen);
      const fg = ctx.createLinearGradient(fx1, fy1, fx2, fy2);
      fg.addColorStop(0, 'rgba(255,220,80,0.65)');
      fg.addColorStop(1, 'transparent');
      ctx.strokeStyle = fg;
      ctx.lineWidth = 3 + Math.sin(t * 0.003 + f) * 1.2;
      ctx.beginPath();
      ctx.moveTo(fx1, fy1); ctx.lineTo(fx2, fy2);
      ctx.stroke();
    }

    // -- Sun Body: White base, then colour shift based on overlap --
    // r=255, g shifts 255→200, b shifts 255→80
    const r = 255;
    const g = Math.round(255 - overlap * 95);
    const b = Math.round(255 - overlap * 175);
    const sunBody = ctx.createRadialGradient(sunX - sunR * 0.3, sunY - sunR * 0.3, 0, sunX, sunY, sunR);
    sunBody.addColorStop(0, `rgb(${r},${g},${Math.min(255, b + 40)})`);
    sunBody.addColorStop(0.55, `rgb(${r},${g},${b})`);
    sunBody.addColorStop(1, `rgb(${Math.round(255 - overlap * 30)},${Math.round(g - 40)},${Math.max(0, b - 30)})`);
    ctx.fillStyle = sunBody;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    // Sun label
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('☀ Sun (Observed from Space)', sunX, sunY - sunR - 14);

    // -- Animated light rays from Sun --
    const rayCount = 8;
    for (let r2 = 0; r2 < rayCount; r2++) {
      const rayAngle = (r2 / rayCount) * Math.PI * 2 + t * 0.0002;
      // Only rays going toward right (toward atmosphere)
      if (Math.cos(rayAngle) < -0.2) continue;
      const rayProgress = ((t * 0.0008 + r2 * 0.13) % 1);
      const rayStartX = sunX + Math.cos(rayAngle) * (sunR + 2);
      const rayStartY = sunY + Math.sin(rayAngle) * (sunR + 2);
      const rayEndX = rayStartX + Math.cos(rayAngle) * rayProgress * (W * 0.35);
      const rayEndY = rayStartY + Math.sin(rayAngle) * rayProgress * (H * 0.28);

      const inAtmo = Math.hypot(rayEndX - atmoX, rayEndY - sunY) < 130;

      const rayG = ctx.createLinearGradient(rayStartX, rayStartY, rayEndX, rayEndY);
      if (inAtmo && overlap > 0.1) {
        // Blue photons scatter
        rayG.addColorStop(0, `rgba(255,${g},${b},0.55)`);
        rayG.addColorStop(0.5, `rgba(100,180,255,0.4)`);
        rayG.addColorStop(1, 'transparent');

        // Blue scatter particle
        const isLightRayActive = interaction.activeObject === 'lightray';
        ctx.fillStyle = isLightRayActive ? 'rgba(120,200,255,0.9)' : 'rgba(80,160,255,0.75)';
        ctx.beginPath();
        ctx.arc(rayEndX + Math.cos(rayAngle + 1.4) * 12, rayEndY + Math.sin(rayAngle + 1.4) * 12, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        rayG.addColorStop(0, `rgba(255,${g},${b},0.5)`);
        rayG.addColorStop(1, 'transparent');
      }
      ctx.strokeStyle = rayG;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rayStartX, rayStartY);
      ctx.lineTo(rayEndX, rayEndY);
      ctx.stroke();
    }

    // -- Atmosphere layer --
    const isAtmoActive = interaction.activeObject === 'atmo';
    const atmoR = 130;
    const atmoAlpha = isAtmoActive ? 0.5 : 0.32;
    const atmoGrad = ctx.createRadialGradient(atmoX, sunY, 20, atmoX, sunY, atmoR);
    atmoGrad.addColorStop(0, `rgba(56,189,248,${atmoAlpha})`);
    atmoGrad.addColorStop(0.6, `rgba(30,120,200,${atmoAlpha * 0.7})`);
    atmoGrad.addColorStop(1, `rgba(10,60,150,${atmoAlpha * 0.2})`);
    ctx.fillStyle = atmoGrad;
    ctx.beginPath();
    ctx.arc(atmoX, sunY, atmoR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(100,210,255,${0.5 + overlap * 0.3})`;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(atmoX, sunY, atmoR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving air particles inside atmosphere
    for (let p = 0; p < 28; p++) {
      const pAngle = t * 0.001 * (p % 2 === 0 ? 1 : -1.3) + p * 0.36;
      const pR = 20 + (p * 7) % 100;
      const px = atmoX + Math.cos(pAngle) * pR;
      const py = sunY + Math.sin(pAngle * 0.9) * pR * 0.7;
      if (Math.hypot(px - atmoX, py - sunY) > atmoR) continue;
      ctx.fillStyle = p % 3 === 0 ? 'rgba(100,200,255,0.7)' : 'rgba(200,230,255,0.5)';
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Atmosphere label
    ctx.fillStyle = 'rgba(100,210,255,0.9)';
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("Earth's Atmosphere", atmoX, sunY + atmoR + 16);

    // -- Drag instruction hint --
    if (!userAtmo) {
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('← Move your mouse to drag the atmosphere across the Sun', W * 0.5, H - 90);
    }

    // -- Split-screen labels when overlap is low (atmosphere away from sun) --
    if (overlap < 0.15) {
      // Left label: Space view
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🚀 From Space: WHITE', sunX, sunY + sunR + 36);

      // Right label: Earth view
      const earthSunX = atmoX;
      ctx.fillStyle = 'rgba(255,180,30,0.9)';
      ctx.fillText('🌍 From Earth: YELLOW / ORANGE', earthSunX, sunY + atmoR + 36);
    }

    // -- Caption bar --
    ctx.fillStyle = 'rgba(10,14,30,0.88)';
    roundRect(ctx, W * 0.1, H - 72, W * 0.8, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56,189,248,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const captionTitle = overlap > 0.5
      ? '🌈 Atmosphere Scattering — Blue wavelengths scatter away'
      : overlap > 0.15
      ? '💡 Sunlight passing through atmosphere changes colour'
      : '☀️ Pure white sunlight — No atmosphere, no scattering';
    const captionText = overlap > 0.5
      ? 'Short blue wavelengths scatter outward. Longer yellow & orange wavelengths continue through.'
      : overlap > 0.15
      ? "Earth's atmosphere filters sunlight. Drag the atmosphere to compare!"
      : 'Without an atmosphere, the Sun radiates pure white light across all visible wavelengths equally.';

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// 5. CHANDRAYAAN-3 LANDING AT SHIV SHAKTI POINT (Quiz 5) — Full Spec Rebuild
// Cinematic Pixar-style landing simulation with telemetry
// ============================================================
const createChandrayaanLandingSequence = (): VizRenderer => {
  let dustParticles: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number }[] = [];
  let INIT = false;

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const totalCycle = 18000; // 18 second full cycle
    const cycle = (t % totalCycle) / totalCycle; // 0..1
    const seq = cycle; // alias

    // -- Background --
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#010208');
    bg.addColorStop(1, '#040812');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let i = 0; i < 100; i++) {
      const sx = (Math.sin(i * 177.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 83.1) * 0.5 + 0.5) * H * 0.7;
      const ss = Math.abs(Math.sin(i + t * 0.0005)) * 1.3 + 0.2;
      ctx.fillStyle = `rgba(255,255,255,${0.25 + Math.abs(Math.sin(i * 2 + t * 0.001)) * 0.35})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ss, 0, Math.PI * 2);
      ctx.fill();
    }

    // -- Realistic Moon surface --
    const moonCenterY = H * 0.74;
    const moonRX = W * 0.75, moonRY = H * 0.44;

    // Moon base
    const moonGrad = ctx.createRadialGradient(W * 0.5 + moonRX * 0.15, moonCenterY - moonRY * 0.25, 10, W * 0.5, moonCenterY, moonRX);
    moonGrad.addColorStop(0, '#c8c0b0');
    moonGrad.addColorStop(0.4, '#8a8070');
    moonGrad.addColorStop(0.75, '#4a4440');
    moonGrad.addColorStop(1, '#1a1815');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.ellipse(W * 0.5, moonCenterY, moonRX, moonRY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Moon craters
    const craters = [
      { cx: W * 0.28, cy: moonCenterY - 30, r: 22, depth: 0.35 },
      { cx: W * 0.62, cy: moonCenterY - 15, r: 16, depth: 0.3 },
      { cx: W * 0.44, cy: moonCenterY + 20, r: 12, depth: 0.25 },
      { cx: W * 0.72, cy: moonCenterY - 38, r: 10, depth: 0.2 },
      { cx: W * 0.35, cy: moonCenterY - 50, r: 18, depth: 0.28 },
    ];
    craters.forEach(cr => {
      const cGrad = ctx.createRadialGradient(cr.cx - cr.r * 0.3, cr.cy - cr.r * 0.3, 0, cr.cx, cr.cy, cr.r);
      cGrad.addColorStop(0, `rgba(30,25,20,${cr.depth})`);
      cGrad.addColorStop(0.7, `rgba(50,45,38,${cr.depth * 0.5})`);
      cGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(cr.cx, cr.cy, cr.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // South pole subtle glow
    const spoleGlow = ctx.createRadialGradient(W * 0.5, moonCenterY - moonRY * 0.6, 0, W * 0.5, moonCenterY - moonRY * 0.6, 80);
    spoleGlow.addColorStop(0, 'rgba(255,255,220,0.18)');
    spoleGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = spoleGlow;
    ctx.beginPath();
    ctx.arc(W * 0.5, moonCenterY - moonRY * 0.6, 80, 0, Math.PI * 2);
    ctx.fill();

    // Mission labels positions
    const shivX = W * 0.52, shivY = moonCenterY - moonRY * 0.62;
    const tirangaX = W * 0.28, tirangaY = moonCenterY - moonRY * 0.35;
    const isShivActive = interaction.activeObject === 'shivshakti';
    const isTirangaActive = interaction.activeObject === 'tiranga';
    const isMoonActive = interaction.activeObject === 'moon';

    // -- Mission Timeline (Sequence 1: 0..0.12) --
    if (seq < 0.12) {
      const tlAlpha = seq < 0.04 ? seq / 0.04 : seq > 0.10 ? (0.12 - seq) / 0.02 : 1;
      ctx.globalAlpha = tlAlpha;
      ctx.fillStyle = 'rgba(10,15,30,0.85)';
      roundRect(ctx, W * 0.28, H * 0.18, W * 0.44, H * 0.45, 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,212,255,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const items = [
        { y: 0, label: '2019', sub: 'Chandrayaan-2 Mission', color: '#38bdf8' },
        { y: 1, label: '⬇', sub: 'Lessons Learned', color: '#94a3b8' },
        { y: 2, label: '2023', sub: 'Chandrayaan-3 Launch', color: '#22c55e' },
        { y: 3, label: '⬇', sub: 'Precision Descent', color: '#94a3b8' },
        { y: 4, label: '📍', sub: 'Shiv Shakti Point — SUCCESS', color: '#fbbf24' },
      ];
      items.forEach((item, idx) => {
        const iy = H * 0.25 + idx * (H * 0.08);
        ctx.fillStyle = item.color;
        ctx.font = `bold ${idx % 2 === 0 ? 14 : 10}px Orbitron, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(item.label, W * 0.5, iy);
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText(item.sub, W * 0.5, iy + 16);
      });
      ctx.globalAlpha = 1;
    }

    // -- Spacecraft Approach & Landing (Sequence 2-4: 0.12..0.80) --
    const landerProgress = seq < 0.12 ? 0 : seq > 0.75 ? 1 : (seq - 0.12) / 0.63;
    const altKm = Math.round((1 - landerProgress) * 120);
    const velMs = Math.round((1 - landerProgress) * 1680);

    const startLanderY = H * 0.12;
    const endLanderY = shivY - 20;
    const landerY = startLanderY + landerProgress * (endLanderY - startLanderY);
    const landerX = W * 0.52;
    const isLanderActive = interaction.activeObject === 'vikram';

    if (seq >= 0.12 && seq < 0.82) {
      // Propulsion module (separates at 40%)
      if (landerProgress < 0.40) {
        ctx.fillStyle = '#64748b';
        roundRect(ctx, landerX - 12, landerY - 36, 24, 20, 5);
        ctx.fill();
        // Solar panels on propulsion module
        ctx.fillStyle = '#38bdf8';
        roundRect(ctx, landerX - 38, landerY - 30, 28, 10, 3);
        ctx.fill();
        roundRect(ctx, landerX + 10, landerY - 30, 28, 10, 3);
        ctx.fill();
        ctx.strokeStyle = 'rgba(100,200,255,0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(landerX, landerY - 16);
        ctx.lineTo(landerX, landerY);
        ctx.stroke();
      }

      // Vikram Lander body
      ctx.fillStyle = isLanderActive ? '#ffffff' : '#e8eaf0';
      roundRect(ctx, landerX - 14, landerY - 14, 28, 22, 6);
      ctx.fill();
      ctx.fillStyle = '#334155';
      roundRect(ctx, landerX - 10, landerY - 10, 20, 14, 3);
      ctx.fill();

      // Landing legs (extend near landing)
      if (landerProgress > 0.55) {
        const legExtend = Math.min(1, (landerProgress - 0.55) / 0.25);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        // Left leg
        ctx.beginPath();
        ctx.moveTo(landerX - 12, landerY + 8);
        ctx.lineTo(landerX - 22 - legExtend * 6, landerY + 14 + legExtend * 8);
        ctx.stroke();
        // Right leg
        ctx.beginPath();
        ctx.moveTo(landerX + 12, landerY + 8);
        ctx.lineTo(landerX + 22 + legExtend * 6, landerY + 14 + legExtend * 8);
        ctx.stroke();
      }

      // Thruster fire (near touchdown)
      if (landerProgress > 0.30) {
        const thrustAlpha = Math.min(1, (landerProgress - 0.30) / 0.15) * (1 - Math.max(0, (landerProgress - 0.92) / 0.08));
        const thrustFlicker = 0.7 + Math.sin(t * 0.04) * 0.3;
        const tGrad = ctx.createLinearGradient(landerX, landerY + 10, landerX, landerY + 10 + 40 * thrustFlicker);
        tGrad.addColorStop(0, `rgba(255,180,50,${0.9 * thrustAlpha})`);
        tGrad.addColorStop(0.4, `rgba(255,100,20,${0.65 * thrustAlpha})`);
        tGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = tGrad;
        ctx.beginPath();
        ctx.moveTo(landerX - 8, landerY + 10);
        ctx.lineTo(landerX + 8, landerY + 10);
        ctx.lineTo(landerX + 4 + Math.sin(t * 0.06) * 3, landerY + 10 + 40 * thrustFlicker);
        ctx.lineTo(landerX - 4 + Math.sin(t * 0.06) * 2, landerY + 10 + 40 * thrustFlicker);
        ctx.fill();
      }

      // Dust particles on touchdown
      if (landerProgress > 0.80 && !INIT) {
        INIT = true;
        for (let d = 0; d < 40; d++) {
          const dAngle = Math.random() * Math.PI * 2;
          const spd = 0.5 + Math.random() * 2.5;
          dustParticles.push({
            x: shivX, y: shivY,
            vx: Math.cos(dAngle) * spd,
            vy: -Math.abs(Math.sin(dAngle) * spd) - 1,
            life: 0, maxLife: 80 + Math.random() * 60
          });
        }
      }
    }

    // -- Dust particles --
    dustParticles.forEach(dp => {
      dp.x += dp.vx;
      dp.y += dp.vy;
      dp.vy += 0.04; // gravity
      dp.life++;
      const alpha = Math.max(0, 1 - dp.life / dp.maxLife) * 0.7;
      ctx.fillStyle = `rgba(180,165,145,${alpha})`;
      ctx.beginPath();
      ctx.arc(dp.x, dp.y, 2 + Math.random(), 0, Math.PI * 2);
      ctx.fill();
    });
    dustParticles = dustParticles.filter(dp => dp.life < dp.maxLife);

    // -- Landing markers (Sequence 5+: 0.78+) --
    if (seq >= 0.78) {
      const markerAlpha = Math.min(1, (seq - 0.78) / 0.06);
      ctx.globalAlpha = markerAlpha;

      // Shiv Shakti Point marker
      const ssgR = isShivActive ? 12 : 8;
      const ssgGlow = ctx.createRadialGradient(shivX, shivY, 0, shivX, shivY, 28);
      ssgGlow.addColorStop(0, 'rgba(34,197,94,0.6)');
      ssgGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = ssgGlow;
      ctx.beginPath();
      ctx.arc(shivX, shivY, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isShivActive ? '#4ade80' : '#22c55e';
      ctx.beginPath();
      ctx.arc(shivX, shivY, ssgR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('📍 Shiv Shakti Point', shivX, shivY - 20);
      ctx.fillStyle = 'rgba(34,197,94,0.85)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('Chandrayaan-3 — 2023', shivX, shivY - 8);

      // Tiranga Point marker
      const tgR = isTirangaActive ? 10 : 7;
      ctx.fillStyle = isTirangaActive ? '#60a5fa' : '#38bdf8';
      ctx.beginPath();
      ctx.arc(tirangaX, tirangaY, tgR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(200,220,255,0.9)';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('📍 Tiranga Point', tirangaX, tirangaY - 16);
      ctx.fillStyle = 'rgba(100,180,255,0.8)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('Chandrayaan-2 — 2019', tirangaX, tirangaY - 4);

      // Connection line between markers
      const lineAlpha = Math.min(1, (seq - 0.82) / 0.04);
      if (lineAlpha > 0) {
        ctx.globalAlpha = markerAlpha * lineAlpha;
        ctx.strokeStyle = 'rgba(250,204,21,0.7)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(tirangaX, tirangaY);
        ctx.lineTo(shivX, shivY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.globalAlpha = 1;
    }

    // -- Communication beam (Sequence 6: 0.88+) --
    if (seq >= 0.88) {
      const beamAlpha = Math.min(1, (seq - 0.88) / 0.05);
      const beamProgress = ((t * 0.0003) % 1);
      const beamStartX = shivX, beamStartY = shivY - 5;
      const beamEndX = W * 0.92, beamEndY = H * 0.1;
      const beamCurX = beamStartX + (beamEndX - beamStartX) * beamProgress;
      const beamCurY = beamStartY + (beamEndY - beamStartY) * beamProgress;

      ctx.globalAlpha = beamAlpha;
      ctx.strokeStyle = 'rgba(0,200,255,0.35)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.moveTo(beamStartX, beamStartY);
      ctx.lineTo(beamEndX, beamEndY);
      ctx.stroke();
      ctx.setLineDash([]);

      const isCBeamActive = interaction.activeObject === 'combeam';
      ctx.fillStyle = isCBeamActive ? '#ffffff' : '#00d4ff';
      ctx.beginPath();
      ctx.arc(beamCurX, beamCurY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,212,255,0.85)';
      ctx.font = 'bold 9px Orbitron, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('📡 Mission Confirmed', beamEndX, beamEndY - 10);
      ctx.globalAlpha = 1;
    }

    // -- Moon body clickable overlay (invisible but captures clicks) --
    if (isMoonActive) {
      ctx.strokeStyle = 'rgba(100,200,255,0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, moonCenterY, moonRX, moonRY, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // -- Telemetry HUD (during descent 0.12..0.82) --
    if (seq >= 0.12 && seq < 0.85) {
      ctx.fillStyle = 'rgba(8,14,30,0.88)';
      roundRect(ctx, 14, 14, 195, 110, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,212,255,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#00d4ff';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('🛸 VIKRAM TELEMETRY', 24, 34);

      const hudItems = [
        { label: 'ALTITUDE', value: `${altKm} km`, color: '#22c55e' },
        { label: 'VELOCITY', value: `${velMs} m/s`, color: '#fbbf24' },
        { label: 'DESCENT', value: landerProgress > 0.30 ? 'POWERED' : 'FREE FALL', color: landerProgress > 0.30 ? '#ef4444' : '#94a3b8' },
        { label: 'THRUSTERS', value: landerProgress > 0.30 ? 'FIRING ✓' : 'OFFLINE', color: landerProgress > 0.30 ? '#f97316' : '#94a3b8' },
      ];
      hudItems.forEach((item, i) => {
        ctx.fillStyle = 'rgba(148,163,184,0.8)';
        ctx.font = '9px Inter, sans-serif';
        ctx.fillText(item.label, 24, 54 + i * 16);
        ctx.fillStyle = item.color;
        ctx.font = 'bold 9px Orbitron, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(item.value, 195, 54 + i * 16);
        ctx.textAlign = 'left';
      });
    }

    // -- Caption bar --
    const captionTitle = seq < 0.12
      ? '📅 Mission Timeline: 2019 → 2023'
      : seq < 0.40
      ? '🚀 Chandrayaan-3 Vikram Lander — Powered Descent'
      : seq < 0.78
      ? '🔥 Thrusters Firing — Altitude Decreasing...'
      : seq < 0.88
      ? '✅ Successful Soft Landing — Shiv Shakti Point!'
      : '📡 India Makes History — 1st South Pole Moon Landing';
    const captionText = seq < 0.12
      ? 'Every mission teaches scientists something valuable for the next.'
      : seq < 0.40
      ? 'Vikram separates from propulsion module. Autonomous descent begins.'
      : seq < 0.78
      ? 'Thrusters slow descent speed. Landing legs extend for touchdown.'
      : seq < 0.88
      ? '"Every success is built on lessons learned from previous missions."'
      : 'Chandrayaan-3 landed near the Moon south pole on August 23, 2023.';

    ctx.fillStyle = 'rgba(8,14,30,0.9)';
    roundRect(ctx, W * 0.08, H - 72, W * 0.84, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,212,255,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// 6. URANUS AXIAL TILT & ROTATION (Quiz 6) — Enhanced Quality Pass
// ============================================================
const createUranusTiltSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const uX = W * 0.5, uY = H * 0.5;
    const uR = 75;

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#010a10');
    bg.addColorStop(1, '#04152a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Rich twinkling stars
    for (let i = 0; i < 90; i++) {
      const sx = (Math.sin(i * 143.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 33.1) * 0.5 + 0.5) * H;
      const ss = Math.abs(Math.sin(i + t * 0.0007)) * 1.6 + 0.15;
      const alpha = 0.25 + Math.abs(Math.sin(i * 2.5 + t * 0.0008)) * 0.45;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ss, 0, Math.PI * 2);
      ctx.fill();
    }

    const isUranusActive = interaction.activeObject === 'uranus';
    const activeR = isUranusActive ? uR + 10 : uR;
    const slowRot = t * 0.0002;

    // Outer atmosphere glow
    const atmoGlow = ctx.createRadialGradient(uX, uY, activeR - 5, uX, uY, activeR + 32);
    atmoGlow.addColorStop(0, 'rgba(165,243,252,0.35)');
    atmoGlow.addColorStop(0.6, 'rgba(6,182,212,0.12)');
    atmoGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = atmoGlow;
    ctx.beginPath();
    ctx.arc(uX, uY, activeR + 32, 0, Math.PI * 2);
    ctx.fill();

    // Ring shadow behind planet (draw before planet body)
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.25)';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.ellipse(uX, uY, 155, 22, Math.PI * 0.48, Math.PI * 0.55, Math.PI * 1.45);
    ctx.stroke();

    // Uranus body with atmospheric bands
    const uGrad = ctx.createRadialGradient(uX - activeR * 0.28, uY - activeR * 0.28, 0, uX, uY, activeR);
    uGrad.addColorStop(0, '#e0fffe');
    uGrad.addColorStop(0.25, '#a5f3fc');
    uGrad.addColorStop(0.55, '#06b6d4');
    uGrad.addColorStop(0.85, '#0e4f6a');
    uGrad.addColorStop(1, '#032535');
    ctx.fillStyle = uGrad;
    ctx.beginPath();
    ctx.arc(uX, uY, activeR, 0, Math.PI * 2);
    ctx.fill();

    // Atmospheric band lines (horizontal across planet)
    for (let b = 0; b < 5; b++) {
      const by = uY - activeR * 0.6 + b * (activeR * 0.3);
      const bw = Math.sqrt(Math.max(0, activeR * activeR - Math.pow(by - uY, 2)));
      ctx.strokeStyle = `rgba(${b % 2 === 0 ? '200,248,255' : '100,200,220'},${0.12 + b * 0.02})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(uX - bw, by);
      ctx.lineTo(uX + bw, by);
      ctx.stroke();
    }

    // Specular highlight
    const specGrad = ctx.createRadialGradient(uX - activeR * 0.35, uY - activeR * 0.35, 0, uX - activeR * 0.2, uY - activeR * 0.2, activeR * 0.55);
    specGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
    specGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.arc(uX, uY, activeR, 0, Math.PI * 2);
    ctx.fill();

    // Ring front (draw after planet body)
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.65)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(uX, uY, 155, 22, Math.PI * 0.48, Math.PI * 1.45, Math.PI * 0.55 + Math.PI * 2);
    ctx.stroke();
    // Thin ring outline
    ctx.strokeStyle = 'rgba(200,248,255,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(uX, uY, 175, 27, Math.PI * 0.48, 0, Math.PI * 2);
    ctx.stroke();

    // 98° Axis line with animated rotation
    const tiltAngle = Math.PI * 0.48 + slowRot * 0.5;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(uX - 130 * Math.cos(tiltAngle), uY - 130 * Math.sin(tiltAngle));
    ctx.lineTo(uX + 130 * Math.cos(tiltAngle), uY + 130 * Math.sin(tiltAngle));
    ctx.stroke();
    ctx.setLineDash([]);

    // Axis endpoints
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(uX - 130 * Math.cos(tiltAngle), uY - 130 * Math.sin(tiltAngle), 5, 0, Math.PI * 2);
    ctx.arc(uX + 130 * Math.cos(tiltAngle), uY + 130 * Math.sin(tiltAngle), 5, 0, Math.PI * 2);
    ctx.fill();

    // Tilt angle label
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 13px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('98° AXIAL TILT', uX, uY - activeR - 38);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText('Uranus spins almost completely on its side', uX, uY - activeR - 22);

    // Caption bar
    ctx.fillStyle = 'rgba(8,15,30,0.88)';
    roundRect(ctx, W * 0.1, H - 68, W * 0.8, 48, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(6,182,212,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#a5f3fc';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🪐 Uranus — 98° Axial Tilt causes extreme 42-year seasons', uX, H - 46);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText('Click Uranus to explore its unique properties', uX, H - 28);
  };
};

// ============================================================
// 7. LIGHT SPEED BENCHMARK (Quiz 7) — Full Spec Rebuild
// Photon laps 1→7.5 around Earth, timer, slow-motion, comparison panel
// ============================================================
const createLightSpeedSequence = (): VizRenderer => {
  let lapTrail: { x: number; y: number; age: number }[] = [];
  let totalLaps = 0;
  let lastAngle = -999;
  let phase = 'racing'; // 'racing' | 'slowmo' | 'compare' — reserved for future phases
  void phase; // suppress unused warning

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycleMs = 12000;
    const cycleT = (t % cycleMs) / cycleMs;

    // Phase management (reset every cycle)
    if (cycleT < 0.02) {
      lapTrail = [];
      totalLaps = 0;
      lastAngle = -999;
    }

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#020510');
    bg.addColorStop(1, '#080e24');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars with aurora shimmer
    for (let i = 0; i < 110; i++) {
      const sx = (Math.sin(i * 137.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(i * 89.1) * 0.5 + 0.5) * H;
      const ss = Math.abs(Math.sin(i + t * 0.0006)) * 1.5 + 0.2;
      const alpha = 0.2 + Math.abs(Math.sin(i * 2 + t * 0.0009)) * 0.45;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, ss, 0, Math.PI * 2);
      ctx.fill();
    }

    // Aurora-style shimmer at bottom
    const auroraGrad = ctx.createLinearGradient(0, H * 0.7, 0, H);
    auroraGrad.addColorStop(0, 'transparent');
    auroraGrad.addColorStop(0.5, `rgba(0,255,150,${0.04 + Math.sin(t * 0.001) * 0.02})`);
    auroraGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = auroraGrad;
    ctx.fillRect(0, 0, W, H);

    const eX = W * 0.5, eY = H * 0.5;
    const isEarthActive = interaction.activeObject === 'earth';
    const eR = isEarthActive ? 78 : 70;
    const earthRot = t * 0.0001; // very slow Earth rotation

    // Atmosphere glow
    const atmoGlow = ctx.createRadialGradient(eX, eY, eR - 5, eX, eY, eR + 30);
    atmoGlow.addColorStop(0, 'rgba(56,189,248,0.4)');
    atmoGlow.addColorStop(0.5, 'rgba(30,120,200,0.15)');
    atmoGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = atmoGlow;
    ctx.beginPath();
    ctx.arc(eX, eY, eR + 30, 0, Math.PI * 2);
    ctx.fill();

    // Earth body
    const earthGrad = ctx.createRadialGradient(eX - eR * 0.3, eY - eR * 0.3, 0, eX, eY, eR);
    earthGrad.addColorStop(0, '#60d4f8');
    earthGrad.addColorStop(0.35, '#1d6fcf');
    earthGrad.addColorStop(0.7, '#0d3a8a');
    earthGrad.addColorStop(1, '#06205e');
    ctx.fillStyle = earthGrad;
    ctx.beginPath();
    ctx.arc(eX, eY, eR, 0, Math.PI * 2);
    ctx.fill();

    // Continents
    ctx.fillStyle = 'rgba(40,180,80,0.5)';
    for (let c = 0; c < 5; c++) {
      const ca = earthRot + c * 1.26;
      const cX2 = eX + Math.cos(ca) * (eR * 0.55);
      const cY2 = eY + Math.sin(ca * 0.85) * (eR * 0.45);
      if (cX2 < eX - eR || cX2 > eX + eR) continue;
      ctx.beginPath();
      ctx.arc(cX2, cY2, 14 + (c * 5) % 12, 0, Math.PI * 2);
      ctx.fill();
    }
    // Night side shadow
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.arc(eX + eR * 0.12, eY, eR, 0, Math.PI * 2);
    ctx.fill();

    // Earth circumference label
    ctx.fillStyle = 'rgba(100,210,255,0.75)';
    ctx.font = '9px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Circumference: 40,075 km', eX, eY + eR + 18);

    // -- Photon orbit calculation --
    const orbitR = eR + 42;
    const isSlowMo = totalLaps >= 7;
    const speedFactor = isSlowMo ? 0.08 : 7.5;
    const angle = (t * 0.001 * speedFactor * Math.PI * 2) % (Math.PI * 2);

    // Count laps
    if (lastAngle !== -999 && angle < lastAngle - 5) {
      totalLaps = Math.min(8, totalLaps + 1);
    }
    lastAngle = angle;
    const displayLaps = Math.min(7.5, totalLaps + angle / (Math.PI * 2));

    const beamX = eX + Math.cos(angle) * orbitR;
    const beamY = eY + Math.sin(angle) * orbitR;

    // Photon trail
    lapTrail.push({ x: beamX, y: beamY, age: 0 });
    lapTrail.forEach(p => p.age++);
    lapTrail = lapTrail.filter(p => p.age < 60);

    const isPhotonTrailActive = interaction.activeObject === 'photontrail';
    // Orbit path ring
    ctx.strokeStyle = isPhotonTrailActive ? 'rgba(250,204,21,0.55)' : 'rgba(250,204,21,0.22)';
    ctx.lineWidth = isPhotonTrailActive ? 3 : 1.5;
    ctx.beginPath();
    ctx.arc(eX, eY, orbitR, 0, Math.PI * 2);
    ctx.stroke();

    // Glowing trail
    lapTrail.forEach((pt) => {
      const trailAlpha = (1 - pt.age / 60) * 0.85;
      const trailSize = (1 - pt.age / 60) * 5;
      const tgGrad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, trailSize * 2);
      tgGrad.addColorStop(0, `rgba(250,230,50,${trailAlpha})`);
      tgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = tgGrad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, trailSize * 2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Photon particle
    const isPhotonActive = interaction.activeObject === 'photon';
    const photonR = isPhotonActive ? 12 : 9;
    const photonGlow = ctx.createRadialGradient(beamX, beamY, 0, beamX, beamY, photonR * 3);
    photonGlow.addColorStop(0, 'rgba(255,240,80,0.95)');
    photonGlow.addColorStop(0.4, 'rgba(255,180,20,0.5)');
    photonGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = photonGlow;
    ctx.beginPath();
    ctx.arc(beamX, beamY, photonR * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffde4';
    ctx.beginPath();
    ctx.arc(beamX, beamY, photonR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,240,80,0.9)';
    ctx.font = 'bold 9px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('💡', beamX, beamY - 16);

    // -- Lap counter HUD (top right) --
    const isTimerActive = interaction.activeObject === 'timer';
    ctx.fillStyle = 'rgba(8,14,30,0.9)';
    roundRect(ctx, W - 218, 14, 200, 95, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(250,204,21,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('💡 PHOTON SPEED TRACKER', W - 118, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px Orbitron, sans-serif';
    ctx.fillText(`${displayLaps.toFixed(1)} / 7.5`, W - 118, 62);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '9px Inter, sans-serif';
    ctx.fillText('Earth laps in 1 second', W - 118, 76);
    ctx.fillStyle = isTimerActive ? '#ffffff' : 'rgba(100,210,255,0.8)';
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.fillText(`⏱ ${Math.min(1.0, displayLaps / 7.5).toFixed(2)}s`, W - 118, 94);

    // -- Slow-motion panel (when laps >= 7) --
    if (totalLaps >= 7) {
      const panelAlpha = Math.min(1, (totalLaps - 7) * 0.5);
      ctx.globalAlpha = panelAlpha;

      ctx.fillStyle = 'rgba(8,14,30,0.92)';
      roundRect(ctx, 14, H * 0.22, 220, 155, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250,204,21,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ SPEED COMPARISON', 124, H * 0.22 + 24);

      const comparisons = [
        { icon: '🌍', label: 'Earth Rotation', value: '24 hours = 1 day', color: '#38bdf8' },
        { icon: '💡', label: 'Speed of Light', value: '7.5 laps in 1 sec', color: '#fbbf24' },
        { icon: '📏', label: 'Distance Covered', value: '~300,690 km/sec', color: '#22c55e' },
      ];
      comparisons.forEach((c2, idx) => {
        const cy2 = H * 0.22 + 48 + idx * 36;
        ctx.fillStyle = c2.color;
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`${c2.icon} ${c2.label}`, 22, cy2);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(c2.value, 225, cy2);
        // Separator
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(22, cy2 + 10);
        ctx.lineTo(225, cy2 + 10);
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
    }

    // -- Caption bar --
    const captionTitle = totalLaps >= 7
      ? '🎉 7.5 Earth Laps in Just 1 Second!'
      : totalLaps > 0
      ? `⚡ Lap ${totalLaps + 1} — Light Moving at 299,792 km/s`
      : '💡 A photon of light begins orbiting Earth at the speed of light...';
    const captionText = totalLaps >= 7
      ? 'Light is so fast it circles Earth 7.5 times in one second. Earth rotation takes 24 hours.'
      : 'Watch the photon trail. Each complete loop = once around Earth (40,075 km circumference).';

    ctx.fillStyle = 'rgba(8,14,30,0.9)';
    roundRect(ctx, W * 0.08, H - 72, W * 0.84, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(250,204,21,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 1 — ASTEROID IMPACT (Chicxulub, 66 MYA)
// Cinematic: Prehistoric Earth → Asteroid approach → Impact → Extinction
// ============================================================
const createAsteroidImpactSequence = (): VizRenderer => {
  let debrisParticles: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; color: string }[] = [];
  let INIT = false;

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 22000) / 22000; // 22s full cycle
    const isImpactActive = interaction.activeObject === 'asteroid';
    void (interaction.activeObject === 'earth'); // earth used in caption logic
    const isCraterActive = interaction.activeObject === 'crater';
    const isDustActive = interaction.activeObject === 'dust';

    // Reset debris every cycle
    if (cycle < 0.01 && INIT) { debrisParticles = []; INIT = false; }

    // ── BACKGROUND ──
    const skyColor = cycle < 0.45
      ? `rgba(${Math.round(8 + cycle * 20)},${Math.round(4 + cycle * 10)},${Math.round(12 + cycle * 20)},1)`
      : cycle < 0.60
      ? '#180808'
      : `rgba(${Math.round(24 - (cycle - 0.6) * 40)},${Math.round(8 - (cycle - 0.6) * 12)},${Math.round(28 - (cycle - 0.6) * 40)},1)`;
    ctx.fillStyle = skyColor;
    ctx.fillRect(0, 0, W, H);

    // ── SEQUENCE 1: Prehistoric Earth (0..0.18) ──
    if (cycle < 0.18) {
      const alphaFade = cycle < 0.04 ? cycle / 0.04 : 1;

      // Green forest floor
      const forestGrad = ctx.createLinearGradient(0, H * 0.6, 0, H);
      forestGrad.addColorStop(0, 'rgba(22,101,52,0.9)');
      forestGrad.addColorStop(1, 'rgba(15,60,30,0.95)');
      ctx.fillStyle = forestGrad;
      ctx.fillRect(0, H * 0.6, W, H * 0.4);

      // Trees silhouettes
      for (let tree = 0; tree < 14; tree++) {
        const tx = (tree / 13) * W + Math.sin(tree * 37.1) * 30;
        const th = 60 + (tree * 17) % 80;
        ctx.fillStyle = `rgba(${14 + (tree * 5) % 20},${70 + (tree * 3) % 40},${28 + (tree * 7) % 20},${alphaFade})`;
        ctx.beginPath();
        ctx.moveTo(tx, H * 0.6);
        ctx.lineTo(tx - 20, H * 0.6 - th);
        ctx.lineTo(tx + 20, H * 0.6 - th);
        ctx.fill();
        ctx.fillStyle = `rgba(10,45,18,${alphaFade})`;
        ctx.fillRect(tx - 4, H * 0.6 - th, 8, th);
      }

      // Stars (night sky)
      for (let s = 0; s < 60; s++) {
        const sx = (Math.sin(s * 177.3) * 0.5 + 0.5) * W;
        const sy = (Math.cos(s * 83.1) * 0.5 + 0.5) * H * 0.55;
        ctx.fillStyle = `rgba(255,255,255,${alphaFade * (0.3 + Math.abs(Math.sin(s + t * 0.001)) * 0.4)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Animated "Dinosaurs" - simplified silhouette shapes
      const dino1X = W * 0.25 + Math.sin(t * 0.0005) * 20;
      const dino2X = W * 0.65 + Math.cos(t * 0.0004) * 15;
      [{ x: dino1X, size: 28 }, { x: dino2X, size: 20 }].forEach(d => {
        ctx.fillStyle = `rgba(10,50,20,${alphaFade})`;
        // Body
        ctx.beginPath();
        ctx.ellipse(d.x, H * 0.6 - d.size * 0.5, d.size, d.size * 0.6, 0.2, 0, Math.PI * 2);
        ctx.fill();
        // Neck + head
        ctx.beginPath();
        ctx.ellipse(d.x + d.size * 0.7, H * 0.6 - d.size * 1.2, d.size * 0.25, d.size * 0.5, -0.5, 0, Math.PI * 2);
        ctx.fill();
        // Tail
        ctx.beginPath();
        ctx.moveTo(d.x - d.size, H * 0.6 - d.size * 0.5);
        ctx.quadraticCurveTo(d.x - d.size * 1.5, H * 0.6 - d.size, d.x - d.size * 1.8, H * 0.6 - d.size * 0.4);
        ctx.lineWidth = 4;
        ctx.strokeStyle = `rgba(10,50,20,${alphaFade})`;
        ctx.stroke();
      });

      ctx.fillStyle = `rgba(0,212,255,${alphaFade})`;
      ctx.font = 'bold 13px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🌿 Prehistoric Earth — 66 Million Years Ago', W * 0.5, H * 0.55);
    }

    // ── SEQUENCE 2: Asteroid Approaches (0.18..0.48) ──
    if (cycle >= 0.15 && cycle < 0.55) {
      const s2Progress = Math.min(1, (cycle - 0.15) / 0.35);
      // Asteroid travels from top-right toward center-bottom
      const astX = W * 0.9 - s2Progress * W * 0.55;
      const astY = H * 0.05 + s2Progress * H * 0.55;
      const astR = 14 + s2Progress * 10;

      // Trajectory line
      ctx.strokeStyle = 'rgba(239,68,68,0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(W * 0.92, H * 0.04);
      ctx.lineTo(W * 0.35, H * 0.62);
      ctx.stroke();
      ctx.setLineDash([]);

      // Fire trail
      for (let f = 0; f < 12; f++) {
        const frac = f / 12;
        const trailX = astX + frac * W * 0.2;
        const trailY = astY - frac * H * 0.22;
        const tGrad = ctx.createRadialGradient(trailX, trailY, 0, trailX, trailY, astR * (1 - frac) * 1.5);
        tGrad.addColorStop(0, `rgba(255,${Math.round(100 + frac * 100)},0,${(1 - frac) * 0.8})`);
        tGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = tGrad;
        ctx.beginPath();
        ctx.arc(trailX, trailY, astR * (1 - frac) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Asteroid body
      const astGrad = ctx.createRadialGradient(astX - astR * 0.3, astY - astR * 0.3, 0, astX, astY, astR);
      astGrad.addColorStop(0, '#d1a96a');
      astGrad.addColorStop(0.5, '#8b6040');
      astGrad.addColorStop(1, '#3d2810');
      const activeAst = isImpactActive;
      ctx.fillStyle = activeAst ? '#e8c07a' : astGrad;
      ctx.beginPath();
      ctx.arc(astX, astY, activeAst ? astR * 1.2 : astR, 0, Math.PI * 2);
      ctx.fill();

      // Impact glow on asteroid
      const iastGlow = ctx.createRadialGradient(astX, astY, 0, astX, astY, astR * 2.5);
      iastGlow.addColorStop(0, `rgba(255,150,30,${0.3 * s2Progress})`);
      iastGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = iastGlow;
      ctx.beginPath();
      ctx.arc(astX, astY, astR * 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`☄️ ~10–15 km Asteroid — Approaching at High Speed`, W * 0.5, H * 0.1);
    }

    // ── SEQUENCE 3: IMPACT (0.48..0.62) ──
    if (cycle >= 0.48 && cycle < 0.65) {
      const impactProg = (cycle - 0.48) / 0.14;
      const impX = W * 0.5, impY = H * 0.62;

      // Shockwave rings
      for (let ring = 0; ring < 4; ring++) {
        const rProg = Math.max(0, impactProg - ring * 0.12);
        const rR = rProg * W * 0.55;
        const rAlpha = Math.max(0, 1 - rProg * 1.4);
        ctx.strokeStyle = `rgba(255,${Math.round(80 + ring * 40)},0,${rAlpha})`;
        ctx.lineWidth = 5 - ring;
        ctx.beginPath();
        ctx.ellipse(impX, impY, rR, rR * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crater
      const craterR = 50 + impactProg * 80;
      const cGrad = ctx.createRadialGradient(impX, impY + 10, 5, impX, impY, craterR);
      cGrad.addColorStop(0, '#1a1210');
      cGrad.addColorStop(0.4, '#3d2810');
      cGrad.addColorStop(0.8, '#6b4423');
      cGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = isCraterActive ? 'rgba(255,100,30,0.7)' : cGrad;
      ctx.beginPath();
      ctx.ellipse(impX, impY + 10, craterR, craterR * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Spawn debris on impact
      if (impactProg > 0.02 && debrisParticles.length < 60 && !INIT) {
        INIT = true;
        for (let d = 0; d < 60; d++) {
          const dAngle = Math.random() * Math.PI * 2;
          const spd = 2 + Math.random() * 8;
          debrisParticles.push({
            x: impX, y: impY,
            vx: Math.cos(dAngle) * spd,
            vy: -Math.abs(Math.sin(dAngle) * spd) * 1.5 - 2,
            life: 0, maxLife: 100 + Math.random() * 100,
            color: ['#ef4444','#f97316','#fbbf24','#6b4423'][Math.floor(Math.random() * 4)]
          });
        }
      }

      // Flash
      const flashAlpha = Math.max(0, 0.9 - impactProg * 3);
      ctx.fillStyle = `rgba(255,200,80,${flashAlpha})`;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 13px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💥 Chicxulub Impact — Yucatán Peninsula, 66 Million Years Ago', W * 0.5, H * 0.12);
    }

    // Debris particles (persist across sequences)
    debrisParticles.forEach(dp => {
      dp.x += dp.vx;
      dp.y += dp.vy;
      dp.vy += 0.08;
      dp.vx *= 0.99;
      dp.life++;
      const alpha = Math.max(0, 1 - dp.life / dp.maxLife) * 0.9;
      ctx.fillStyle = dp.color.replace(')', `,${alpha})`).replace('rgb', 'rgba');
      ctx.beginPath();
      ctx.arc(dp.x, dp.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    debrisParticles = debrisParticles.filter(d => d.life < d.maxLife);

    // ── SEQUENCE 4: Dust & Extinction (0.62..0.88) ──
    if (cycle >= 0.60) {
      const dustProg = Math.min(1, (cycle - 0.60) / 0.28);

      // Thick dust cloud covering sky
      const dustAlpha = dustProg * 0.82;
      const dustGrad = ctx.createLinearGradient(0, 0, 0, H * 0.7);
      dustGrad.addColorStop(0, `rgba(60,30,10,${dustAlpha})`);
      dustGrad.addColorStop(0.5, `rgba(40,20,5,${dustAlpha * 0.7})`);
      dustGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = dustGrad;
      ctx.fillRect(0, 0, W, H);

      // Drifting dust particles
      for (let p = 0; p < 40; p++) {
        const px = ((Math.sin(p * 73.3) * 0.5 + 0.5) * W + t * 0.02 * (p % 2 === 0 ? 1 : -1)) % W;
        const py = (Math.cos(p * 43.1) * 0.5 + 0.5) * H * 0.65 + Math.sin(t * 0.0003 + p) * 15;
        const ps = 2 + (p * 7) % 8;
        ctx.fillStyle = `rgba(${100 + (p * 5) % 60},${50 + (p * 3) % 30},${20 + (p * 4) % 20},${isDustActive ? 0.9 : dustAlpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(px, py, ps, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(239,68,68,${dustProg * 0.9})`;
      ctx.font = 'bold 12px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('☁️ Dust Blocks Sunlight — Global Climate Change Begins', W * 0.5, H * 0.15);
    }

    // ── SEQUENCE 5: Timeline (0.85..1.0) ──
    if (cycle >= 0.84) {
      const tlAlpha = Math.min(1, (cycle - 0.84) / 0.06);
      ctx.globalAlpha = tlAlpha;
      ctx.fillStyle = 'rgba(10,5,20,0.88)';
      roundRect(ctx, W * 0.2, H * 0.2, W * 0.6, H * 0.58, 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(239,68,68,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const tlItems = [
        { label: '66 Million Years Ago', color: '#fbbf24' },
        { label: 'Asteroid Impact', color: '#ef4444' },
        { label: 'Dust Blocks Sunlight', color: '#f97316' },
        { label: 'Global Climate Change', color: '#dc2626' },
        { label: 'Mass Extinction', color: '#991b1b' },
      ];
      tlItems.forEach((item, i) => {
        const iy = H * 0.28 + i * H * 0.10;
        ctx.fillStyle = item.color;
        ctx.font = `bold ${i === 4 ? 14 : 11}px Orbitron, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(item.label, W * 0.5, iy);
        if (i < tlItems.length - 1) {
          ctx.fillStyle = 'rgba(255,255,255,0.35)';
          ctx.font = '12px Inter, sans-serif';
          ctx.fillText('↓', W * 0.5, iy + 14);
        }
      });
      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.18 ? '🌿 Prehistoric Earth — Dense forests, Dinosaurs, Flying Reptiles'
      : cycle < 0.48 ? '☄️ Giant Asteroid Detected — 10–15 km Wide, On Collision Course'
      : cycle < 0.65 ? '💥 Impact! Massive Crater Forms — Shockwave Spreads Globally'
      : cycle < 0.85 ? '☁️ Dust & Debris Fill Atmosphere — Sunlight Fades, Plants Wither'
      : '📅 Timeline: 66 MYA Asteroid Impact → Dust → Extinction';
    const captionText = cycle < 0.18 ? 'Earth teems with life: dense forests cover the continents while dinosaurs roam freely.'
      : cycle < 0.48 ? 'A rocky asteroid ~10–15 km across glows as it enters Earth\'s atmosphere at tremendous speed.'
      : cycle < 0.65 ? 'The Chicxulub impact releases energy equivalent to billions of nuclear bombs.'
      : cycle < 0.85 ? 'Dust blocks sunlight for years. Temperature drops. Plants die. Food chains collapse.'
      : '"About 66 million years ago, a giant asteroid struck Earth, causing a mass extinction event."';

    ctx.fillStyle = 'rgba(8,4,20,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(239,68,68,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 2 — VALLES MARINERIS CANYON (Mars)
// Cinematic: Mars reveal → Canyon fly-through → Geological history → Ancient water
// ============================================================
const createMarsCanyonSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 20000) / 20000;
    const isMarsActive = interaction.activeObject === 'mars';
    const isCanyonActive = interaction.activeObject === 'canyon';
    const isRocksActive = interaction.activeObject === 'rocks';
    const isVolcanoActive = interaction.activeObject === 'volcano';
    const isWaterActive = interaction.activeObject === 'water';

    // Background deep space
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#080208');
    bg.addColorStop(1, '#120508');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let s = 0; s < 80; s++) {
      const sx = (Math.sin(s * 177.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 83.1) * 0.5 + 0.5) * H * 0.7;
      ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.abs(Math.sin(s + t * 0.0006)) * 0.35})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Sequence 1: Mars Rotating Globe (0..0.25) ──
    if (cycle < 0.28) {
      const alphaShow = cycle < 0.04 ? cycle / 0.04 : 1;
      const mX = W * 0.5, mY = H * 0.45;
      const mR = isMarsActive ? 105 : 95;

      // Atmosphere glow
      const atmoGlow = ctx.createRadialGradient(mX, mY, mR - 5, mX, mY, mR + 25);
      atmoGlow.addColorStop(0, `rgba(200,80,30,${0.3 * alphaShow})`);
      atmoGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = atmoGlow;
      ctx.beginPath();
      ctx.arc(mX, mY, mR + 25, 0, Math.PI * 2);
      ctx.fill();

      // Mars body
      const marsGrad = ctx.createRadialGradient(mX - mR * 0.3, mY - mR * 0.3, 0, mX, mY, mR);
      marsGrad.addColorStop(0, '#e8705a');
      marsGrad.addColorStop(0.5, '#c44c35');
      marsGrad.addColorStop(1, '#7a2515');
      ctx.fillStyle = marsGrad;
      ctx.globalAlpha = alphaShow;
      ctx.beginPath();
      ctx.arc(mX, mY, mR, 0, Math.PI * 2);
      ctx.fill();

      // Valles Marineris scar — the defining feature
      ctx.strokeStyle = isCanyonActive ? 'rgba(255,200,100,0.9)' : 'rgba(120,40,20,0.85)';
      ctx.lineWidth = isCanyonActive ? 8 : 6;
      ctx.beginPath();
      ctx.moveTo(mX - mR * 0.7, mY + mR * 0.1);
      ctx.quadraticCurveTo(mX, mY + mR * 0.22, mX + mR * 0.7, mY + mR * 0.05);
      ctx.stroke();

      // Canyon label glow
      if (isCanyonActive) {
        ctx.fillStyle = 'rgba(255,200,100,0.85)';
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Valles Marineris', mX, mY + mR * 0.38);
      }

      // Distance ruler
      const rulerProgress = Math.min(1, (cycle - 0.05) / 0.15);
      if (rulerProgress > 0) {
        const rulerY = mY + mR + 32;
        ctx.strokeStyle = `rgba(249,115,22,${alphaShow})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mX - mR * 0.65, rulerY);
        ctx.lineTo(mX - mR * 0.65 + rulerProgress * mR * 1.3, rulerY);
        ctx.stroke();
        ctx.fillStyle = `rgba(249,115,22,${alphaShow})`;
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`📏 ${Math.round(rulerProgress * 4000)} km`, mX, rulerY + 18);
      }

      ctx.globalAlpha = 1;
    }

    // ── Sequence 2: Canyon Fly-Through (0.22..0.50) ──
    if (cycle >= 0.20 && cycle < 0.55) {
      const flyAlpha = cycle < 0.24 ? (cycle - 0.20) / 0.04 : cycle > 0.50 ? (0.55 - cycle) / 0.05 : 1;
      ctx.globalAlpha = flyAlpha;

      // Canyon floor (wide trench perspective)
      const cFloor = ctx.createLinearGradient(0, H * 0.35, 0, H * 0.85);
      cFloor.addColorStop(0, '#5a2010');
      cFloor.addColorStop(0.5, '#3a1508');
      cFloor.addColorStop(1, '#200c04');
      ctx.fillStyle = cFloor;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.35);
      ctx.lineTo(W, H * 0.35);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();

      // Sky above canyon (thin Martian sky)
      const martSky = ctx.createLinearGradient(0, 0, 0, H * 0.35);
      martSky.addColorStop(0, '#220a04');
      martSky.addColorStop(1, '#8b3520');
      ctx.fillStyle = martSky;
      ctx.fillRect(0, 0, W, H * 0.35);

      // Left cliff wall
      const leftWall = ctx.createLinearGradient(0, 0, W * 0.25, 0);
      leftWall.addColorStop(0, '#8b4520');
      leftWall.addColorStop(1, '#c25535');
      ctx.fillStyle = leftWall;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W * 0.22, 0);
      ctx.lineTo(W * 0.32, H * 0.35);
      ctx.lineTo(0, H * 0.45);
      ctx.fill();

      // Right cliff wall
      const rightWall = ctx.createLinearGradient(W * 0.75, 0, W, 0);
      rightWall.addColorStop(0, '#c25535');
      rightWall.addColorStop(1, '#6b3018');
      ctx.fillStyle = rightWall;
      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(W * 0.78, 0);
      ctx.lineTo(W * 0.68, H * 0.35);
      ctx.lineTo(W, H * 0.45);
      ctx.fill();

      // Rock layering on walls
      for (let layer = 0; layer < 6; layer++) {
        const ly = layer * H * 0.055;
        const layerAlpha = isRocksActive ? 0.6 : 0.25 + layer * 0.04;
        ctx.strokeStyle = `rgba(${160 + layer * 8},${80 + layer * 5},${30 + layer * 4},${layerAlpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, ly + H * 0.04);
        ctx.lineTo(W * 0.28 + layer * 4, H * 0.35 - layer * 5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(W, ly + H * 0.04);
        ctx.lineTo(W * 0.72 - layer * 4, H * 0.35 - layer * 5);
        ctx.stroke();
      }

      // Atmospheric dust drifting through canyon
      for (let d = 0; d < 20; d++) {
        const dX = ((Math.sin(d * 37) * 0.5 + 0.5) * W * 0.6 + W * 0.2 + t * 0.015 * (d % 2 ? 1 : -1)) % (W * 0.6) + W * 0.2;
        const dY = H * 0.1 + (Math.cos(d * 53) * 0.5 + 0.5) * H * 0.25;
        ctx.fillStyle = `rgba(200,100,50,${0.12 + Math.sin(t * 0.001 + d) * 0.06})`;
        ctx.beginPath();
        ctx.arc(dX, dY, 6 + (d * 7) % 15, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 12px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏞️ Valles Marineris Canyon — Towering 7 km Cliffs', W * 0.5, H * 0.12);
      ctx.globalAlpha = 1;
    }

    // ── Sequence 3: Volcanic Formation (0.48..0.72) ──
    if (cycle >= 0.48 && cycle < 0.76) {
      const volAlpha = cycle < 0.52 ? (cycle - 0.48) / 0.04 : cycle > 0.72 ? (0.76 - cycle) / 0.04 : 1;
      ctx.globalAlpha = volAlpha;

      // Mars surface
      ctx.fillStyle = '#3a1508';
      ctx.fillRect(0, H * 0.55, W, H * 0.45);

      // Volcano silhouette
      const vX = W * 0.35, vY = H * 0.55;
      ctx.fillStyle = isVolcanoActive ? '#b45030' : '#6b2510';
      ctx.beginPath();
      ctx.moveTo(vX - 120, vY);
      ctx.lineTo(vX - 30, vY - 150);
      ctx.lineTo(vX + 30, vY - 150);
      ctx.lineTo(vX + 120, vY);
      ctx.fill();

      // Eruption lava
      const erupt = Math.abs(Math.sin(t * 0.002));
      const lavaGrad = ctx.createRadialGradient(vX, vY - 145, 0, vX, vY - 145, 40 * erupt);
      lavaGrad.addColorStop(0, 'rgba(255,180,30,0.9)');
      lavaGrad.addColorStop(0.5, 'rgba(255,80,10,0.6)');
      lavaGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = lavaGrad;
      ctx.beginPath();
      ctx.arc(vX, vY - 145, 40 * erupt, 0, Math.PI * 2);
      ctx.fill();

      // Glowing cracks across Mars surface
      for (let c = 0; c < 5; c++) {
        const crackProgress = Math.min(1, (cycle - 0.5) / 0.12);
        ctx.strokeStyle = `rgba(255,${60 + c * 20},0,${0.6 * crackProgress})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W * 0.4 + c * W * 0.08, H * 0.55);
        ctx.lineTo(W * 0.4 + c * W * 0.08 + Math.sin(c * 1.2) * 40, H * 0.55 + 60 + c * 20);
        ctx.stroke();
      }

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('"Volcanic and tectonic forces shaped much of Valles Marineris."', W * 0.5, H * 0.18);
      ctx.globalAlpha = 1;
    }

    // ── Sequence 4: Ancient Water (0.70..0.90) ──
    if (cycle >= 0.70 && cycle < 0.94) {
      const waterAlpha = cycle < 0.74 ? (cycle - 0.70) / 0.04 : cycle > 0.90 ? (0.94 - cycle) / 0.04 : 1;
      ctx.globalAlpha = waterAlpha;

      // Canyon floor now shows water streams
      ctx.fillStyle = '#3a1508';
      ctx.fillRect(0, H * 0.5, W, H * 0.5);

      // Water stream channels
      for (let stream = 0; stream < 4; stream++) {
        const sx = W * (0.3 + stream * 0.12);
        const streamProg = Math.sin(t * 0.001 + stream) * 0.5 + 0.5;
        const waterGrad = ctx.createLinearGradient(sx, H * 0.5, sx, H * 0.75);
        waterGrad.addColorStop(0, `rgba(30,100,180,${isWaterActive ? 0.9 : 0.6})`);
        waterGrad.addColorStop(1, `rgba(20,60,120,${isWaterActive ? 0.7 : 0.4})`);
        ctx.strokeStyle = waterGrad;
        ctx.lineWidth = 5 + stream * 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, H * 0.5);
        ctx.quadraticCurveTo(
          sx + Math.sin(stream * 2.3) * 30, H * 0.63,
          sx + Math.cos(stream * 1.7) * 20, H * 0.75
        );
        ctx.stroke();

        // Water ripple particles
        const rippleX = sx + Math.cos(t * 0.002 + stream) * 10;
        const rippleY = H * 0.62 + stream * 15;
        ctx.strokeStyle = `rgba(100,180,255,${0.4 * streamProg})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rippleX, rippleY, 8 + streamProg * 10, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 11px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('"Scientists continue studying evidence that liquid water may once have flowed here."', W * 0.5, H * 0.2);
      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.25 ? '🔴 Mars — Valles Marineris: One of the Largest Canyon Systems in the Solar System'
      : cycle < 0.52 ? '🏞️ Canyon Fly-Through — 7 km Deep, Layered Ancient Rock Formations'
      : cycle < 0.74 ? '🌋 Volcanic & Tectonic Activity Shaped the Canyon Billions of Years Ago'
      : cycle < 0.92 ? '💧 Ancient Water Evidence — Scientists Study Early Mars Hydrology'
      : '📍 Valles Marineris — Over 4,000 km Long, One of Solar System\'s Greatest Canyons';
    const captionText = cycle < 0.25 ? 'Valles Marineris stretches 4,000 km — roughly as wide as a large continent on Earth.'
      : cycle < 0.52 ? 'Towering cliffs rise 7 km on both sides, with layered sedimentary rocks telling Mars\'s geological history.'
      : cycle < 0.74 ? 'Volcanic eruptions and the stretching of the Martian crust created the canyon system over millions of years.'
      : cycle < 0.92 ? 'Features in the canyon floor suggest that liquid water may have once flowed through parts of Valles Marineris.'
      : 'A cinematic fly-over of Valles Marineris: ancient volcanoes, layered rocks, ancient water — Modern Mars.';

    ctx.fillStyle = 'rgba(20,5,5,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(239,68,68,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 3 — TIME DILATION (ISS vs Earth Clocks)
// Cinematic: Split-screen clocks → ISS orbit speed → Clock comparison → Einstein visual
// ============================================================
const createTimeDilationSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 18000) / 18000;
    const isEarthActive = interaction.activeObject === 'earth';
    const isISSActive = interaction.activeObject === 'iss';
    const isClockActive = interaction.activeObject === 'clock';
    const isOrbitActive = interaction.activeObject === 'orbit';
    const isSpeedActive = interaction.activeObject === 'speed';

    // Deep space background
    ctx.fillStyle = '#040812';
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let s = 0; s < 90; s++) {
      const sx = (Math.sin(s * 157.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 97.1) * 0.5 + 0.5) * H;
      ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.abs(Math.sin(s * 2 + t * 0.0007)) * 0.35})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Divider line
    ctx.strokeStyle = 'rgba(139,92,246,0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(W * 0.5, 0);
    ctx.lineTo(W * 0.5, H * 0.85);
    ctx.stroke();
    ctx.setLineDash([]);

    // ── LEFT SIDE: Earth ──
    const eX = W * 0.25, eY = H * 0.42;

    // Earth label
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌍 On Earth', W * 0.25, H * 0.1);

    // Earth globe
    const eR = isEarthActive ? 50 : 44;
    const earthGrad = ctx.createRadialGradient(eX - eR * 0.3, eY - eR * 0.3, 0, eX, eY, eR);
    earthGrad.addColorStop(0, '#4fc3f7');
    earthGrad.addColorStop(0.5, '#1976d2');
    earthGrad.addColorStop(1, '#0d47a1');
    ctx.fillStyle = earthGrad;
    ctx.beginPath();
    ctx.arc(eX, eY, eR, 0, Math.PI * 2);
    ctx.fill();

    // Earth atmosphere glow
    const eAtmo = ctx.createRadialGradient(eX, eY, eR - 3, eX, eY, eR + 12);
    eAtmo.addColorStop(0, 'rgba(56,189,248,0.35)');
    eAtmo.addColorStop(1, 'transparent');
    ctx.fillStyle = eAtmo;
    ctx.beginPath();
    ctx.arc(eX, eY, eR + 12, 0, Math.PI * 2);
    ctx.fill();

    // Earth person silhouette
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(eX, eY + eR + 14, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(eX - 4, eY + eR + 20, 8, 16);

    // Earth digital clock
    const earthTime = (t * 0.001) % 86400; // seconds
    const eH = Math.floor(earthTime / 3600) % 24;
    const eM = Math.floor((earthTime % 3600) / 60);
    const eS = Math.floor(earthTime % 60);
    const clockX = eX, clockY = eY - eR - 32;
    ctx.fillStyle = 'rgba(8,15,30,0.9)';
    roundRect(ctx, clockX - 52, clockY - 18, 104, 32, 8);
    ctx.fill();
    ctx.strokeStyle = isClockActive ? '#00d4ff' : 'rgba(56,189,248,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 14px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${String(eH).padStart(2,'0')}:${String(eM).padStart(2,'0')}:${String(eS).padStart(2,'0')}`, clockX, clockY);

    // ── RIGHT SIDE: ISS ──
    const issOrbitCenterX = W * 0.75;
    const issOrbitCenterY = H * 0.42;
    const issOrbitR = 60;

    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛰️ International Space Station', W * 0.75, H * 0.1);

    // Small Earth for ISS orbit
    const issEarthR = 28;
    const issEarthGrad = ctx.createRadialGradient(issOrbitCenterX - 8, issOrbitCenterY - 8, 0, issOrbitCenterX, issOrbitCenterY, issEarthR);
    issEarthGrad.addColorStop(0, '#4fc3f7');
    issEarthGrad.addColorStop(1, '#0d47a1');
    ctx.fillStyle = issEarthGrad;
    ctx.beginPath();
    ctx.arc(issOrbitCenterX, issOrbitCenterY, issEarthR, 0, Math.PI * 2);
    ctx.fill();

    // Orbit path
    ctx.strokeStyle = isOrbitActive ? 'rgba(167,139,250,0.7)' : 'rgba(167,139,250,0.35)';
    ctx.lineWidth = isOrbitActive ? 2 : 1;
    ctx.beginPath();
    ctx.arc(issOrbitCenterX, issOrbitCenterY, issOrbitR, 0, Math.PI * 2);
    ctx.stroke();

    // ISS position (7x faster than Earth rotation in display)
    const issAngle = (t * 0.004) % (Math.PI * 2);
    const issX = issOrbitCenterX + Math.cos(issAngle) * issOrbitR;
    const issY = issOrbitCenterY + Math.sin(issAngle) * issOrbitR;

    // ISS model
    ctx.fillStyle = isISSActive ? '#ffffff' : '#e2e8f0';
    roundRect(ctx, issX - 10, issY - 4, 20, 8, 3);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    roundRect(ctx, issX - 16, issY - 2, 6, 4, 1);
    ctx.fill();
    roundRect(ctx, issX + 10, issY - 2, 6, 4, 1);
    ctx.fill();

    // Speed indicator
    const speedY = issOrbitCenterY + issOrbitR + 22;
    ctx.fillStyle = 'rgba(8,15,30,0.88)';
    roundRect(ctx, W * 0.62, speedY, 140, 26, 8);
    ctx.fill();
    ctx.strokeStyle = isSpeedActive ? '#a78bfa' : 'rgba(139,92,246,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ ≈28,000 km/h', W * 0.75, speedY + 17);

    // ISS clock (slightly slower — illustration)
    const issTimeFactor = 0.9999997; // time dilation is tiny — nearly same
    const issTime = (t * 0.001 * issTimeFactor) % 86400;
    const iH = Math.floor(issTime / 3600) % 24;
    const iM = Math.floor((issTime % 3600) / 60);
    const iS = Math.floor(issTime % 60);
    const issClockY = issOrbitCenterY - issOrbitR - 32;
    ctx.fillStyle = 'rgba(8,15,30,0.9)';
    roundRect(ctx, W * 0.75 - 52, issClockY - 18, 104, 32, 8);
    ctx.fill();
    ctx.strokeStyle = isClockActive ? '#a78bfa' : 'rgba(139,92,246,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 14px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${String(iH).padStart(2,'0')}:${String(iM).padStart(2,'0')}:${String(iS).padStart(2,'0')}`, W * 0.75, issClockY);

    // ── Comparison Panel (cycle 0.6+) ──
    if (cycle >= 0.55) {
      const panelAlpha = Math.min(1, (cycle - 0.55) / 0.08);
      ctx.globalAlpha = panelAlpha;
      ctx.fillStyle = 'rgba(8,12,30,0.92)';
      roundRect(ctx, W * 0.22, H * 0.68, W * 0.56, H * 0.18, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(139,92,246,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#8b5cf6';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⏱ Einstein\'s Special Relativity — Time Dilation', W * 0.5, H * 0.705);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('Very High Speed → Time moves slightly SLOWER', W * 0.5, H * 0.725);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText('After 6 months ISS: Astronaut is ~0.005s younger!', W * 0.5, H * 0.743);
      ctx.fillStyle = '#22c55e';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.fillText('🌍 Earth Clock → Normal', W * 0.35, H * 0.762);
      ctx.fillStyle = '#a78bfa';
      ctx.fillText('🛰 ISS Clock → Slightly Slower', W * 0.68, H * 0.762);
      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.35 ? '⏱ Split-Screen Time Comparison — Earth vs. International Space Station'
      : cycle < 0.65 ? '🚀 ISS Speed ≈28,000 km/h — Causes Measurable Time Dilation'
      : '🧪 Einstein\'s Relativity: High Speed = Time Moves Slightly Slower for ISS';
    const captionText = cycle < 0.35 ? 'Both clocks start perfectly synchronized. Watch what happens as the ISS accelerates.'
      : cycle < 0.65 ? 'Because the ISS travels so fast, time passes SLIGHTLY slower for astronauts aboard.'
      : 'After 6 months, an ISS astronaut is about 0.005 seconds YOUNGER than people on Earth!';

    ctx.fillStyle = 'rgba(6,10,24,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(139,92,246,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#8b5cf6';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 4 — SATURN RINGS (Galileo → Voyager → Cassini)
// Cinematic: Historical timeline → Modern ring revelation → Ice particles
// ============================================================
const createSaturnRingsSequence = (): VizRenderer => {
  let ringParticles: { angle: number; r: number; speed: number; size: number; alpha: number }[] = [];
  let RINIT = false;

  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 22000) / 22000;
    const isSaturnActive = interaction.activeObject === 'saturn';
    const isRingActive = interaction.activeObject === 'rings';
    const isTelescopeActive = interaction.activeObject === 'telescope';

    if (!RINIT) {
      ringParticles = Array.from({ length: 200 }, () => ({
        angle: Math.random() * Math.PI * 2,
        r: 90 + Math.random() * 110,
        speed: 0.0005 + Math.random() * 0.001,
        size: 1 + Math.random() * 3,
        alpha: 0.4 + Math.random() * 0.5,
      }));
      RINIT = true;
    }

    // Deep space background
    ctx.fillStyle = '#030610';
    ctx.fillRect(0, 0, W, H);

    for (let s = 0; s < 100; s++) {
      const sx = (Math.sin(s * 137.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 89.1) * 0.5 + 0.5) * H;
      ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.abs(Math.sin(s + t * 0.0006)) * 0.4})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    const satX = W * 0.5, satY = H * 0.44;
    const satR = isSaturnActive ? 85 : 75;

    // ── Sequence 1: Galileo view (0..0.22) ── blurry telescope view
    if (cycle < 0.25) {
      const galileoAlpha = cycle < 0.04 ? cycle / 0.04 : cycle > 0.22 ? (0.25 - cycle) / 0.03 : 1;
      ctx.globalAlpha = galileoAlpha;

      // Vignette telescope frame
      const vigGrad = ctx.createRadialGradient(satX, satY, H * 0.18, satX, satY, H * 0.7);
      vigGrad.addColorStop(0, 'transparent');
      vigGrad.addColorStop(0.7, 'rgba(0,0,0,0.4)');
      vigGrad.addColorStop(1, 'rgba(0,0,0,0.92)');
      ctx.fillStyle = vigGrad;
      ctx.fillRect(0, 0, W, H);

      // Blurry Saturn
      ctx.filter = 'blur(4px)';
      const blurSatGrad = ctx.createRadialGradient(satX - 20, satY - 20, 0, satX, satY, satR * 0.9);
      blurSatGrad.addColorStop(0, '#e8d5a0');
      blurSatGrad.addColorStop(1, '#8b6820');
      ctx.fillStyle = blurSatGrad;
      ctx.beginPath();
      ctx.arc(satX, satY, satR * 0.9, 0, Math.PI * 2);
      ctx.fill();

      // Blurry "ear" bumps (Galileo's view of rings)
      ctx.fillStyle = '#c4a050';
      ctx.beginPath();
      ctx.ellipse(satX - satR * 1.5, satY, satR * 0.4, satR * 0.2, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(satX + satR * 1.5, satY, satR * 0.4, satR * 0.2, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.filter = 'none';

      // Speech bubble
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      roundRect(ctx, satX - 110, satY + satR + 20, 220, 36, 10);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('"I do not understand what these are."', satX, satY + satR + 42);

      // Galileo silhouette (telescope)
      if (isTelescopeActive) {
        ctx.strokeStyle = 'rgba(250,204,21,0.6)';
        ctx.lineWidth = 2;
        ctx.strokeRect(satX - 110, satY + satR + 18, 222, 40);
      }

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 12px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔭 1610 — Galileo Observes Saturn', satX, H * 0.1);
      ctx.globalAlpha = 1;
    }

    // ── Sequence 2: Saturn + Ring System (0.20+) ──
    if (cycle >= 0.18) {
      const modAlpha = cycle < 0.22 ? (cycle - 0.18) / 0.04 : 1;
      ctx.globalAlpha = modAlpha;

      // Ring shadow behind Saturn
      ctx.strokeStyle = `rgba(${isRingActive ? 255 : 210},${isRingActive ? 220 : 180},${isRingActive ? 100 : 80},0.3)`;
      ctx.lineWidth = 28;
      ctx.beginPath();
      ctx.ellipse(satX, satY, satR * 2.6, satR * 0.38, 0.15, Math.PI * 0.4, Math.PI * 1.6);
      ctx.stroke();
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.ellipse(satX, satY, satR * 3.1, satR * 0.46, 0.15, Math.PI * 0.4, Math.PI * 1.6);
      ctx.stroke();

      // Saturn globe
      const satGrad = ctx.createRadialGradient(satX - satR * 0.28, satY - satR * 0.28, 0, satX, satY, satR);
      satGrad.addColorStop(0, '#f4e8a0');
      satGrad.addColorStop(0.4, '#c8a830');
      satGrad.addColorStop(0.75, '#8b6818');
      satGrad.addColorStop(1, '#4a3508');
      ctx.fillStyle = satGrad;
      ctx.beginPath();
      ctx.arc(satX, satY, satR, 0, Math.PI * 2);
      ctx.fill();

      // Saturn atmospheric bands
      for (let b = 0; b < 5; b++) {
        const by = satY - satR * 0.6 + b * (satR * 0.3);
        const bw = Math.sqrt(Math.max(0, satR * satR - Math.pow(by - satY, 2)));
        ctx.strokeStyle = `rgba(${200 + b * 8},${170 + b * 5},${60 + b * 8},0.18)`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(satX - bw, by);
        ctx.lineTo(satX + bw, by);
        ctx.stroke();
      }

      // Ring front bands
      const ringColors = [
        [240, 220, 140, 0.7], [220, 200, 110, 0.5], [200, 180, 90, 0.65],
        [180, 160, 75, 0.45], [240, 220, 140, 0.55],
      ];
      const ringWidths = [22, 12, 30, 18, 16];
      const ringRadii = [1.45, 1.75, 2.1, 2.55, 2.95];
      ringColors.forEach((c, i) => {
        const alpha = isRingActive ? c[3] * 1.4 : c[3];
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, alpha)})`;
        ctx.lineWidth = ringWidths[i];
        ctx.beginPath();
        ctx.ellipse(satX, satY, satR * ringRadii[i], satR * 0.42, 0.15, Math.PI * 1.45, Math.PI * 0.55 + Math.PI * 2);
        ctx.stroke();
      });

      // ── Ice particle visualization (cycle 0.55+) ──
      if (cycle >= 0.52) {
        const iceAlpha = Math.min(1, (cycle - 0.52) / 0.06);
        ringParticles.forEach(p => {
          p.angle += p.speed;
          if (p.angle > Math.PI * 2) p.angle -= Math.PI * 2;
          const px = satX + Math.cos(p.angle) * p.r;
          const py = satY + Math.sin(p.angle) * p.r * 0.42 * Math.cos(0.15);
          if (py > satY + 5 || py < satY - 5) {
            ctx.fillStyle = `rgba(200,230,255,${iceAlpha * p.alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Cassini label (cycle 0.65+)
      if (cycle >= 0.62) {
        const cassAlpha = Math.min(1, (cycle - 0.62) / 0.06);
        ctx.globalAlpha = cassAlpha * modAlpha;
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 11px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🛰 2004 — Cassini Enters Saturn Orbit', satX, H * 0.1);
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '9px Inter, sans-serif';
        ctx.fillText('"Cassini transformed our understanding of Saturn\'s rings."', satX, H * 0.145);
      }

      ctx.globalAlpha = 1;
    }

    // ── Comparison panel (cycle 0.78+) ──
    if (cycle >= 0.76) {
      const compAlpha = Math.min(1, (cycle - 0.76) / 0.06);
      ctx.globalAlpha = compAlpha;
      ctx.fillStyle = 'rgba(8,12,30,0.92)';
      roundRect(ctx, W * 0.1, H * 0.72, W * 0.8, H * 0.16, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250,204,21,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('1610 Galileo: Observed "bumps" — could not explain rings', satX, H * 0.745);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText('↓', satX, H * 0.76);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('Voyager 1&2 (1980-81) + Cassini (2004-17): Billions of ice particles revealed!', satX, H * 0.775);
      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.22 ? '🔭 1610 — Galileo Sees Saturn But Cannot Identify the Rings'
      : cycle < 0.55 ? '🪐 Modern Saturn — Stunning Ring System Made of Billions of Ice Particles'
      : cycle < 0.75 ? '❄️ Ring Particles — Water Ice Ranging from Dust Grains to House-Sized Chunks'
      : '🚀 Voyager & Cassini Missions Transformed Our Understanding of Saturn\'s Rings';
    const captionText = cycle < 0.22 ? 'Galileo\'s early telescope only showed two strange "ears" on either side of Saturn.'
      : cycle < 0.55 ? 'Saturn\'s rings stretch 282,000 km but are only 10-100 meters thin — like a razor blade in space!'
      : cycle < 0.75 ? 'Approximately 90-95% of the ring material is water ice, mixed with rocky debris and dust.'
      : 'Cassini orbited Saturn 294 times revealing ring structures, shepherd moons, and ring gaps in stunning detail.';

    ctx.fillStyle = 'rgba(6,8,28,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(250,204,21,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 5 — MARS GRAVITY (38% of Earth, Mass vs Weight)
// Cinematic: Split-screen Earth/Mars, lifting crate, jump comparison
// ============================================================
const createMarsGravitySequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 16000) / 16000;
    const isAstroActive = interaction.activeObject === 'astro';
    const isCrateActive = interaction.activeObject === 'crate';
    const isGravMeterActive = interaction.activeObject === 'gravmeter';

    // Split-screen backgrounds
    // Earth side (left) - blue sky
    const earthBg = ctx.createLinearGradient(0, 0, 0, H);
    earthBg.addColorStop(0, '#0c1a3a');
    earthBg.addColorStop(0.7, '#1a3a6a');
    earthBg.addColorStop(1, '#2d5016');
    ctx.fillStyle = earthBg;
    ctx.fillRect(0, 0, W * 0.5, H);

    // Mars side (right) - reddish
    const marsBg = ctx.createLinearGradient(W * 0.5, 0, W, H);
    marsBg.addColorStop(0, '#1c0a04');
    marsBg.addColorStop(0.7, '#3a1008');
    marsBg.addColorStop(1, '#6b2808');
    ctx.fillStyle = marsBg;
    ctx.fillRect(W * 0.5, 0, W * 0.5, H);

    // Ground
    ctx.fillStyle = '#1a3a08';
    ctx.fillRect(0, H * 0.78, W * 0.5, H * 0.22);
    ctx.fillStyle = '#5a1c08';
    ctx.fillRect(W * 0.5, H * 0.78, W * 0.5, H * 0.22);

    // Section labels
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 13px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌍 Earth', W * 0.25, H * 0.1);
    ctx.fillStyle = '#f97316';
    ctx.fillText('🔴 Mars', W * 0.75, H * 0.1);

    // Divider
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(W * 0.5, 0);
    ctx.lineTo(W * 0.5, H * 0.82);
    ctx.stroke();
    ctx.setLineDash([]);

    // ── Astronaut & Crate animations ──
    const groundY = H * 0.78;

    // Earth astronaut (straining to lift)
    const earthAstroX = W * 0.25;
    const earthStrainY = groundY - 80 + Math.sin(t * 0.002) * 3; // tiny wobble, can barely lift
    const earthCrateY = groundY - 30; // crate barely off ground

    // Mars astronaut (easily lifting, bouncing)
    const marsAstroX = W * 0.75;
    const marsJumpY = groundY - 80 - Math.abs(Math.sin(t * 0.002)) * 35; // much higher bounce
    const marsCrateY = marsJumpY - 30; // crate above head

    // Draw crates
    const crateColor = isCrateActive ? '#fcd34d' : '#e2a020';
    // Earth crate
    ctx.fillStyle = crateColor;
    roundRect(ctx, earthAstroX - 20, earthCrateY, 40, 28, 4);
    ctx.fill();
    ctx.fillStyle = '#7c3a04';
    ctx.font = 'bold 9px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('100 kg', earthAstroX, earthCrateY + 17);

    // Mars crate (above head)
    ctx.fillStyle = crateColor;
    roundRect(ctx, marsAstroX - 20, marsCrateY, 40, 28, 4);
    ctx.fill();
    ctx.fillStyle = '#7c3a04';
    ctx.fillText('100 kg', marsAstroX, marsCrateY + 17);

    // Draw astronaut silhouettes
    const astroColor = isAstroActive ? '#ffffff' : '#c8d0e0';
    // Earth astronaut (hunched, straining)
    ctx.fillStyle = astroColor;
    ctx.beginPath();
    ctx.arc(earthAstroX, earthStrainY - 15, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(earthAstroX - 8, earthStrainY - 5, 16, 22);
    // Arms raised struggling
    ctx.strokeStyle = astroColor;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(earthAstroX - 8, earthStrainY + 5);
    ctx.lineTo(earthAstroX - 20, earthCrateY + 20);
    ctx.moveTo(earthAstroX + 8, earthStrainY + 5);
    ctx.lineTo(earthAstroX + 20, earthCrateY + 20);
    ctx.stroke();
    ctx.fillRect(earthAstroX - 5, earthStrainY + 17, 6, 18); // legs

    // Mars astronaut (upright, holding crate up high)
    ctx.fillStyle = astroColor;
    ctx.beginPath();
    ctx.arc(marsAstroX, marsJumpY - 15, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(marsAstroX - 8, marsJumpY - 5, 16, 22);
    ctx.strokeStyle = astroColor;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(marsAstroX - 8, marsJumpY + 2);
    ctx.lineTo(marsAstroX - 20, marsCrateY + 28);
    ctx.moveTo(marsAstroX + 8, marsJumpY + 2);
    ctx.lineTo(marsAstroX + 20, marsCrateY + 28);
    ctx.stroke();
    ctx.fillRect(marsAstroX - 5, marsJumpY + 17, 6, 18);

    // Gravity meters
    const gravY = groundY + 22;
    // Earth meter
    ctx.fillStyle = 'rgba(8,15,30,0.85)';
    roundRect(ctx, W * 0.1, gravY, W * 0.28, 34, 8);
    ctx.fill();
    ctx.strokeStyle = isGravMeterActive ? '#22c55e' : 'rgba(34,197,94,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⬇ Earth Gravity = 100%', W * 0.25, gravY + 20);

    // Mars meter
    ctx.fillStyle = 'rgba(8,15,30,0.85)';
    roundRect(ctx, W * 0.62, gravY, W * 0.28, 34, 8);
    ctx.fill();
    ctx.strokeStyle = isGravMeterActive ? '#f97316' : 'rgba(249,115,22,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⬇ Mars Gravity ≈ 38%', W * 0.75, gravY + 20);

    // Mass vs Weight table (cycle 0.55+)
    if (cycle >= 0.50) {
      const tableAlpha = Math.min(1, (cycle - 0.50) / 0.08);
      ctx.globalAlpha = tableAlpha;
      ctx.fillStyle = 'rgba(8,12,30,0.92)';
      roundRect(ctx, W * 0.2, H * 0.12, W * 0.6, H * 0.22, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250,204,21,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const cols = ['Property', '🌍 Earth', '🔴 Mars'];
      const rows = [
        ['Mass', '100 kg', '100 kg'],
        ['Weight', '980 N (Heavy)', '374 N (Light!)'],
      ];
      const colW = W * 0.6 / 3;
      const startX = W * 0.2;
      const startY = H * 0.14;

      // Headers
      cols.forEach((col, ci) => {
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(col, startX + ci * colW + colW / 2, startY + 16);
      });

      // Rows
      rows.forEach((row, ri) => {
        row.forEach((cell, ci) => {
          const isGreenRow = ri === 0;
          ctx.fillStyle = isGreenRow ? '#22c55e' : (ci === 2 ? '#f97316' : ci === 1 ? '#ef4444' : '#94a3b8');
          ctx.font = isGreenRow ? 'bold 10px Orbitron, sans-serif' : '10px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(cell, startX + ci * colW + colW / 2, startY + 30 + ri * 18);
        });
      });

      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.35 ? '⚖️ Earth (100%) vs Mars (38% Gravity) — Same 100 kg Crate, Very Different Weight!'
      : cycle < 0.65 ? '🦘 Mars Low Gravity — Jump Higher, Throw Farther, Fall More Slowly'
      : '📊 Mass vs Weight: Mass NEVER Changes. Weight Depends on Gravity.';
    const captionText = cycle < 0.35 ? 'On Earth the crate is very heavy. On Mars it\'s easy to lift above your head!'
      : cycle < 0.65 ? 'Mars gravity is only 38% of Earth\'s. You could jump nearly 3x higher on Mars!'
      : '"Mass is amount of matter (always same). Weight is gravity\'s force on that mass — changes with planet!"';

    ctx.fillStyle = 'rgba(8,5,18,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(249,115,22,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 6 — RED GIANT SUN (Solar Evolution Timeline)
// Cinematic: Solar System → Sun aging → Red Giant expansion → White Dwarf
// ============================================================
const createRedGiantSunSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 24000) / 24000;
    const isSunActive = interaction.activeObject === 'sun';
    const isEarthActive = interaction.activeObject === 'earth';
    const isRedGiantActive = interaction.activeObject === 'redgiant';
    const isNebulaActive = interaction.activeObject === 'nebula';

    // Background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#030610');
    bg.addColorStop(1, '#08041a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let s = 0; s < 100; s++) {
      const sx = (Math.sin(s * 147.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 97.1) * 0.5 + 0.5) * H;
      ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.abs(Math.sin(s + t * 0.0006)) * 0.35})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    const cX = W * 0.5, cY = H * 0.44;

    // Timeline progression
    // 0..0.20: Today (bright yellow Sun)
    // 0.20..0.45: Sun aging (turns orange, grows slightly)
    // 0.45..0.70: Red Giant (massive expansion)
    // 0.70..0.88: Earth fate (engulfed)
    // 0.88..1.0: White Dwarf + Nebula

    // ── Sun size & color based on cycle ──
    let sunR = 60;
    let sunColorH = 50, sunColorS = 100, sunColorL = 65;

    if (cycle < 0.20) {
      sunR = isSunActive ? 68 : 60;
      sunColorH = 48; // yellow
    } else if (cycle < 0.45) {
      const prog = (cycle - 0.20) / 0.25;
      sunR = 60 + prog * 30;
      sunColorH = 48 - prog * 20; // yellow → orange
      sunColorL = 65 - prog * 10;
    } else if (cycle < 0.70) {
      const prog = (cycle - 0.45) / 0.25;
      sunR = 90 + prog * 140; // rapid expansion
      sunColorH = 28 - prog * 15; // orange → deep red
      sunColorL = 55 - prog * 15;
    } else if (cycle < 0.88) {
      sunR = 230; // full red giant
      sunColorH = 10;
      sunColorL = 40;
    } else {
      // Collapse to white dwarf
      const prog = (cycle - 0.88) / 0.12;
      sunR = Math.max(18, 230 - prog * 212);
      sunColorH = 200; // white
      sunColorL = 90;
    }

    // Sun/RedGiant glow
    const glowR = sunR * 2.5;
    const glowGrad = ctx.createRadialGradient(cX, cY, sunR * 0.5, cX, cY, glowR);
    glowGrad.addColorStop(0, `hsla(${sunColorH},${sunColorS}%,${sunColorL}%,0.4)`);
    glowGrad.addColorStop(0.5, `hsla(${sunColorH - 5},${sunColorS}%,${sunColorL - 15}%,0.15)`);
    glowGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, W, H);

    // Solar flares (during star phase)
    if (cycle < 0.88) {
      for (let f = 0; f < 6; f++) {
        const fa = t * 0.0003 + f * (Math.PI / 3);
        const fLen = 20 + Math.sin(t * 0.002 + f) * 15 + sunR * 0.25;
        const fx1 = cX + Math.cos(fa) * sunR;
        const fy1 = cY + Math.sin(fa) * sunR;
        const fx2 = cX + Math.cos(fa) * (sunR + fLen);
        const fy2 = cY + Math.sin(fa) * (sunR + fLen);
        const fg = ctx.createLinearGradient(fx1, fy1, fx2, fy2);
        fg.addColorStop(0, `hsla(${sunColorH + 10},100%,${sunColorL + 10}%,0.65)`);
        fg.addColorStop(1, 'transparent');
        ctx.strokeStyle = fg;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(fx1, fy1);
        ctx.lineTo(fx2, fy2);
        ctx.stroke();
      }
    }

    // Sun / Red Giant body
    const activeR = (cycle >= 0.45 && cycle < 0.88 ? isRedGiantActive : isSunActive) ? sunR * 1.08 : sunR;
    const sunBody = ctx.createRadialGradient(cX - activeR * 0.3, cY - activeR * 0.3, 0, cX, cY, activeR);
    sunBody.addColorStop(0, `hsl(${sunColorH + 20},100%,${sunColorL + 15}%)`);
    sunBody.addColorStop(0.55, `hsl(${sunColorH},${sunColorS}%,${sunColorL}%)`);
    sunBody.addColorStop(1, `hsl(${sunColorH - 10},${sunColorS}%,${sunColorL - 20}%)`);
    ctx.fillStyle = sunBody;
    ctx.beginPath();
    ctx.arc(cX, cY, activeR, 0, Math.PI * 2);
    ctx.fill();

    // ── Planets orbiting (cycle 0..0.45) ──
    if (cycle < 0.45) {
      const planetData = [
        { r: 30, orbitR: 95, color: '#b0b0b0', name: 'Mercury' },
        { r: 25, orbitR: 130, color: '#e8a060', name: 'Venus' },
        { r: 28, orbitR: 170, color: '#3a8ad4', name: 'Earth', active: isEarthActive },
        { r: 18, orbitR: 215, color: '#c04020', name: 'Mars' },
      ];
      planetData.forEach((p, i) => {
        const pAngle = t * (0.0008 - i * 0.00015) + i * 1.5;
        const px = cX + Math.cos(pAngle) * p.orbitR;
        const py = cY + Math.sin(pAngle) * p.orbitR * 0.5;
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cX, cY, p.orbitR, p.orbitR * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = p.active ? '#ffffff' : p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 0.25, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // ── Earth engulfed (cycle 0.70..0.88) ──
    if (cycle >= 0.68 && cycle < 0.88) {
      const engulf = Math.min(1, (cycle - 0.68) / 0.12);
      const eOrbit = 170 - engulf * 160;
      const eAngle = t * 0.001;
      const eX = cX + Math.cos(eAngle) * eOrbit;
      const eY = cY + Math.sin(eAngle) * eOrbit * 0.5;
      const earthAlpha = Math.max(0, 1 - engulf * 1.2);
      ctx.fillStyle = `rgba(58,138,212,${earthAlpha})`;
      ctx.beginPath();
      ctx.arc(eX, eY, Math.max(0, 7 - engulf * 7), 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Planetary Nebula + White Dwarf (cycle 0.88+) ──
    if (cycle >= 0.86) {
      const nebulaAlpha = Math.min(1, (cycle - 0.86) / 0.06);
      for (let n = 0; n < 8; n++) {
        const nAngle = n * (Math.PI / 4) + t * 0.0001;
        const nR = (cycle - 0.86) / 0.14 * (80 + n * 25);
        const nColor = [`rgba(100,30,200,${nebulaAlpha * 0.35})`, `rgba(200,50,150,${nebulaAlpha * 0.3})`, `rgba(50,100,255,${nebulaAlpha * 0.35})`][n % 3];
        ctx.strokeStyle = isNebulaActive ? nColor.replace(',0.3', ',0.7') : nColor;
        ctx.lineWidth = 20;
        ctx.beginPath();
        ctx.arc(cX + Math.cos(nAngle) * nR * 0.1, cY + Math.sin(nAngle) * nR * 0.1, nR, nAngle, nAngle + Math.PI * 0.35);
        ctx.stroke();
      }

      ctx.fillStyle = '#e0f0ff';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⭐ White Dwarf', cX, cY + activeR + 20);
    }

    // Timeline label
    const timeLabel = cycle < 0.20 ? '☀️ Today — Main Sequence Star'
      : cycle < 0.45 ? '🕐 Billions of Years Later — Sun Aging, Hydrogen Decreasing'
      : cycle < 0.70 ? '🔴 5 Billion Years — Red Giant Phase!'
      : cycle < 0.88 ? '🌍 Earth\'s Orbit Engulfed by Red Giant'
      : '⭐ Final Stage — Planetary Nebula + White Dwarf';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(timeLabel, W * 0.5, H * 0.1);

    // Caption bar
    const captionTitle = cycle < 0.22 ? '☀️ Our Sun Today — Main Sequence Star, Fusing Hydrogen Into Helium'
      : cycle < 0.47 ? '⏳ Over Billions of Years — Hydrogen Fuel Slowly Decreases'
      : cycle < 0.72 ? '🔴 Red Giant Phase — Sun Expands 200x, Affects Inner Planets!'
      : cycle < 0.89 ? '🌍 Earth\'s Future — Oceans Evaporate as Red Giant Expands'
      : '⭐ White Dwarf — The Sun\'s Final Form After Shedding Outer Layers';
    const captionText = cycle < 0.22 ? 'The Sun has been burning for about 4.6 billion years and has about 5 billion years left.'
      : cycle < 0.47 ? 'As hydrogen decreases, the Sun slowly brightens and expands over billions of years.'
      : cycle < 0.72 ? 'In ~5 billion years, the Sun will expand to 200x its size — potentially reaching Earth\'s orbit!'
      : cycle < 0.89 ? 'The expanding Red Giant will first engulf Mercury, then Venus, then affect Earth.'
      : '"The Sun will not become a black hole — it will become a White Dwarf, a small dense cooling star."';

    ctx.fillStyle = 'rgba(6,4,20,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(239,68,68,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 7 — MARS MAGNETIC FIELD / RADIATION
// Cinematic: Split-screen Earth shield vs Mars exposed → Habitat solution
// ============================================================
const createMarsRadiationSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 18000) / 18000;
    const isEarthActive = interaction.activeObject === 'earth';
    const isMarsActive = interaction.activeObject === 'mars';
    const isMagActive = interaction.activeObject === 'magnetic';
    const isRadActive = interaction.activeObject === 'radiation';
    const isHabitatActive = interaction.activeObject === 'habitat';

    // Split backgrounds
    const earthBg = ctx.createLinearGradient(0, 0, 0, H);
    earthBg.addColorStop(0, '#050e28');
    earthBg.addColorStop(1, '#0a1e40');
    ctx.fillStyle = earthBg;
    ctx.fillRect(0, 0, W * 0.5, H);

    const marsBg = ctx.createLinearGradient(W * 0.5, 0, W, H);
    marsBg.addColorStop(0, '#150505');
    marsBg.addColorStop(1, '#2a0a05');
    ctx.fillStyle = marsBg;
    ctx.fillRect(W * 0.5, 0, W * 0.5, H);

    // Stars
    for (let s = 0; s < 60; s++) {
      const sx = (Math.sin(s * 177.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 83.1) * 0.5 + 0.5) * H * 0.5;
      ctx.fillStyle = `rgba(255,255,255,${0.25 + Math.abs(Math.sin(s + t * 0.0008)) * 0.35})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Labels
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌍 Earth — Protected', W * 0.25, H * 0.09);
    ctx.fillStyle = '#f97316';
    ctx.fillText('🔴 Mars — Exposed', W * 0.75, H * 0.09);

    // Divider
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(W * 0.5, 0);
    ctx.lineTo(W * 0.5, H * 0.85);
    ctx.stroke();
    ctx.setLineDash([]);

    const groundY = H * 0.75;

    // ── EARTH SIDE ──
    const eX = W * 0.25, eY = H * 0.35;
    const eR = isEarthActive ? 52 : 46;

    // Magnetic field lines (blue arcs)
    for (let m = 0; m < 6; m++) {
      const mR = eR + 28 + m * 18;
      const alpha = (1 - m / 6) * (isMagActive ? 0.8 : 0.45);
      ctx.strokeStyle = `rgba(56,189,248,${alpha})`;
      ctx.lineWidth = isMagActive ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.arc(eX, eY, mR, Math.PI * 1.3, Math.PI * 1.7 + Math.PI * 0.4 * Math.sin(t * 0.0004 + m));
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(eX, eY, mR, Math.PI * 0.3 - Math.PI * 0.4 * Math.sin(t * 0.0004 + m), Math.PI * 0.7);
      ctx.stroke();
    }

    // Earth globe
    const earthGrad = ctx.createRadialGradient(eX - 14, eY - 14, 0, eX, eY, eR);
    earthGrad.addColorStop(0, '#60d4f8');
    earthGrad.addColorStop(0.5, '#1d6fcf');
    earthGrad.addColorStop(1, '#0d3a8a');
    ctx.fillStyle = earthGrad;
    ctx.beginPath();
    ctx.arc(eX, eY, eR, 0, Math.PI * 2);
    ctx.fill();

    // Atmosphere glow on Earth
    const eAtmo = ctx.createRadialGradient(eX, eY, eR - 3, eX, eY, eR + 18);
    eAtmo.addColorStop(0, 'rgba(56,189,248,0.4)');
    eAtmo.addColorStop(1, 'transparent');
    ctx.fillStyle = eAtmo;
    ctx.beginPath();
    ctx.arc(eX, eY, eR + 18, 0, Math.PI * 2);
    ctx.fill();

    // Solar particles hitting Earth (deflected)
    for (let p = 0; p < 8; p++) {
      const pPhase = ((t * 0.001 + p * 0.125) % 1);
      const pStartX = 0;
      const pEndX = eX - eR - 80;
      const pY = eY - 60 + p * 15;
      const pX = pStartX + pPhase * pEndX * 0.9; // stops before reaching Earth
      if (pX < pEndX) {
        const rGrad = ctx.createLinearGradient(pX, pY, pX + 30, pY);
        rGrad.addColorStop(0, `rgba(255,200,50,${isRadActive ? 0.85 : 0.55})`);
        rGrad.addColorStop(1, 'transparent');
        ctx.strokeStyle = rGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pX, pY);
        ctx.lineTo(pX + 25, pY);
        ctx.stroke();
      }
    }

    // Shield icon on astronaut
    const eAstroX = eX + eR + 28, eAstroY = groundY - 38;
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(eAstroX, eAstroY - 12, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(eAstroX - 5, eAstroY - 5, 10, 14);
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛡', eAstroX, eAstroY - 28);

    // ── MARS SIDE ──
    const mX = W * 0.75, mY = H * 0.35;
    const mR = isMarsActive ? 52 : 46;

    // Mars globe
    const marsGrad = ctx.createRadialGradient(mX - 14, mY - 14, 0, mX, mY, mR);
    marsGrad.addColorStop(0, '#e8705a');
    marsGrad.addColorStop(0.5, '#c44c35');
    marsGrad.addColorStop(1, '#7a2515');
    ctx.fillStyle = marsGrad;
    ctx.beginPath();
    ctx.arc(mX, mY, mR, 0, Math.PI * 2);
    ctx.fill();

    // Very thin atmosphere (barely visible)
    const mAtmo = ctx.createRadialGradient(mX, mY, mR - 2, mX, mY, mR + 8);
    mAtmo.addColorStop(0, 'rgba(200,80,30,0.25)');
    mAtmo.addColorStop(1, 'transparent');
    ctx.fillStyle = mAtmo;
    ctx.beginPath();
    ctx.arc(mX, mY, mR + 8, 0, Math.PI * 2);
    ctx.fill();

    // Solar particles hitting Mars (pass through)
    for (let p = 0; p < 8; p++) {
      const pPhase = ((t * 0.001 + p * 0.125) % 1);
      const pStartX = W;
      const pY = mY - 60 + p * 15;
      const pX = pStartX - pPhase * (pStartX - W * 0.5); // right-to-left
      const rGrad = ctx.createLinearGradient(pX, pY, pX - 30, pY);
      rGrad.addColorStop(0, `rgba(255,${isRadActive ? 250 : 150},0,${isRadActive ? 0.9 : 0.7})`);
      rGrad.addColorStop(1, 'transparent');
      ctx.strokeStyle = rGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pX, pY);
      ctx.lineTo(pX - 30, pY);
      ctx.stroke();
    }

    // Radiation meter (rising to red)
    const radMeterX = mX + mR + 22, radMeterY = H * 0.28;
    const radLevel = 0.6 + Math.sin(t * 0.002) * 0.2; // 60-80% red
    ctx.fillStyle = 'rgba(8,14,28,0.85)';
    roundRect(ctx, radMeterX, radMeterY, 35, 80, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(239,68,68,0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    const meterFillH = 80 * radLevel;
    const meterGrad = ctx.createLinearGradient(radMeterX, radMeterY + 80, radMeterX, radMeterY + 80 - meterFillH);
    meterGrad.addColorStop(0, '#22c55e');
    meterGrad.addColorStop(0.5, '#f59e0b');
    meterGrad.addColorStop(1, '#ef4444');
    ctx.fillStyle = meterGrad;
    roundRect(ctx, radMeterX + 4, radMeterY + 80 - meterFillH, 27, meterFillH, 4);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 8px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RAD', radMeterX + 17, radMeterY + 10);
    ctx.fillText('☢️', radMeterX + 17, radMeterY + 25);

    // Mars astronaut with warning
    const mAstroX = mX - mR - 28, mAstroY = groundY - 38;
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(mAstroX, mAstroY - 12, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(mAstroX - 5, mAstroY - 5, 10, 14);
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚠️', mAstroX, mAstroY - 28);

    // ── Habitat Solution (cycle 0.60+) ──
    if (cycle >= 0.58) {
      const habAlpha = Math.min(1, (cycle - 0.58) / 0.08);
      ctx.globalAlpha = habAlpha;
      ctx.fillStyle = 'rgba(8,14,28,0.92)';
      roundRect(ctx, W * 0.58, H * 0.58, W * 0.38, H * 0.22, 12);
      ctx.fill();
      ctx.strokeStyle = isHabitatActive ? 'rgba(34,197,94,0.8)' : 'rgba(34,197,94,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏗 Future Mars Protection:', W * 0.77, H * 0.61);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('• Underground Lava Tube Habitats', W * 0.77, H * 0.637);
      ctx.fillText('• Martian Soil Shielding', W * 0.77, H * 0.657);
      ctx.fillText('• Radiation-Proof Structures', W * 0.77, H * 0.677);
      ctx.globalAlpha = 1;
    }

    // Comparison panel (cycle 0.75+)
    if (cycle >= 0.72) {
      const compAlpha = Math.min(1, (cycle - 0.72) / 0.06);
      ctx.globalAlpha = compAlpha;
      ctx.fillStyle = 'rgba(8,14,28,0.92)';
      roundRect(ctx, W * 0.06, H * 0.58, W * 0.44, H * 0.22, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(56,189,248,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🌍 Earth: Strong Magnetic Field', W * 0.28, H * 0.61);
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('+ Thick Atmosphere = Natural Protection', W * 0.28, H * 0.633);
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W * 0.1, H * 0.655);
      ctx.lineTo(W * 0.46, H * 0.655);
      ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.fillText('🔴 Mars: Weak Magnetic Field', W * 0.28, H * 0.672);
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('+ Thin Atmosphere = Engineering Needed', W * 0.28, H * 0.693);
      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.35 ? '🛡 Earth\'s Magnetic Field — Deflects Most Harmful Solar Radiation'
      : cycle < 0.65 ? '☢️ Mars Has No Global Magnetic Shield — Radiation Reaches the Surface'
      : '🏗 Future Mars Habitats Will Use Underground Shelters & Soil Shielding';
    const captionText = cycle < 0.35 ? 'Earth\'s magnetic field and thick atmosphere protect all life from harmful solar and cosmic radiation.'
      : cycle < 0.65 ? 'Mars lost its global magnetic field billions of years ago. Radiation levels on Mars are much higher than Earth.'
      : '"Future Mars astronauts will need underground lava tubes or thick Martian soil shielding to stay safe."';

    ctx.fillStyle = 'rgba(5,8,20,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(249,115,22,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 8 — BLUE STARS (Hottest, Largest, Most Massive)
// Cinematic: 4-star comparison → Temperature scale → Size reveal → Lifespan
// ============================================================
const createBlueStarsSequence = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 20000) / 20000;
    const isRedActive = interaction.activeObject === 'redstar';
    const isOrangeActive = interaction.activeObject === 'orangestar';
    const isYellowActive = interaction.activeObject === 'yellowstar';
    const isBlueActive = interaction.activeObject === 'bluestar';

    // Deep space with nebula
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#030510');
    bg.addColorStop(0.5, '#080318');
    bg.addColorStop(1, '#040810');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Nebula background
    for (let nb = 0; nb < 4; nb++) {
      const nbX = W * (0.2 + nb * 0.2);
      const nbY = H * 0.4;
      const nbGrad = ctx.createRadialGradient(nbX, nbY, 0, nbX, nbY, W * 0.18);
      nbGrad.addColorStop(0, `rgba(${[80, 60, 20, 10][nb]},${[20, 30, 40, 60][nb]},${[40, 80, 120, 200][nb]},0.06)`);
      nbGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = nbGrad;
      ctx.fillRect(0, 0, W, H);
    }

    // Stars
    for (let s = 0; s < 80; s++) {
      const sx = (Math.sin(s * 157.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 97.1) * 0.5 + 0.5) * H;
      ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.abs(Math.sin(s + t * 0.0007)) * 0.3})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Star data (size grows with cycle)
    const sizeScale = cycle < 0.30 ? 1 : cycle < 0.55 ? 1 + (cycle - 0.30) / 0.25 * 1.8 : 2.8;
    const stars = [
      { id: 'redstar', label: '🔴 Red Star', temp: '3,000°C', cx: W * 0.16, color: '#ef4444', glow: '#ff6060', baseR: 24, finalR: 28 * sizeScale * 0.7, active: isRedActive },
      { id: 'orangestar', label: '🟠 Orange Star', temp: '4,500°C', cx: W * 0.38, color: '#f97316', glow: '#ff9040', baseR: 30, finalR: 35 * sizeScale * 0.85, active: isOrangeActive },
      { id: 'yellowstar', label: '🟡 Sun (Yellow)', temp: '5,500°C', cx: W * 0.62, color: '#fbbf24', glow: '#ffe060', baseR: 36, finalR: 42 * sizeScale, active: isYellowActive },
      { id: 'bluestar', label: '🔵 Blue Star', temp: '25,000°C+', cx: W * 0.85, color: '#60a5fa', glow: '#a0d0ff', baseR: 44, finalR: 62 * sizeScale * 1.5, active: isBlueActive },
    ];

    const starY = H * 0.42;

    stars.forEach(star => {
      const R = Math.min(star.finalR, W * 0.18);
      const activeR = star.active ? R * 1.12 : R;

      // Outer glow
      const glowGrad = ctx.createRadialGradient(star.cx, starY, 0, star.cx, starY, activeR * 3.5);
      glowGrad.addColorStop(0, `${star.glow}66`);
      glowGrad.addColorStop(0.4, `${star.glow}22`);
      glowGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(star.cx, starY, activeR * 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Star body
      const starGrad = ctx.createRadialGradient(star.cx - activeR * 0.3, starY - activeR * 0.3, 0, star.cx, starY, activeR);
      starGrad.addColorStop(0, '#ffffff');
      starGrad.addColorStop(0.2, star.glow);
      starGrad.addColorStop(0.7, star.color);
      starGrad.addColorStop(1, `${star.color}88`);
      ctx.fillStyle = starGrad;
      ctx.beginPath();
      ctx.arc(star.cx, starY, activeR, 0, Math.PI * 2);
      ctx.fill();

      // Plasma tendrils (blue star more energetic)
      const tendrils = star.id === 'bluestar' ? 8 : star.id === 'yellowstar' ? 5 : 3;
      for (let f = 0; f < tendrils; f++) {
        const fa = t * 0.0003 * (star.id === 'bluestar' ? 2 : 1) + f * (Math.PI * 2 / tendrils);
        const fl = 14 + Math.sin(t * 0.002 + f) * 8 + (star.id === 'bluestar' ? 20 : 0);
        const fx1 = star.cx + Math.cos(fa) * activeR;
        const fy1 = starY + Math.sin(fa) * activeR;
        const flGrad = ctx.createLinearGradient(fx1, fy1, fx1 + Math.cos(fa) * fl, fy1 + Math.sin(fa) * fl);
        flGrad.addColorStop(0, `${star.color}cc`);
        flGrad.addColorStop(1, 'transparent');
        ctx.strokeStyle = flGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(fx1, fy1);
        ctx.lineTo(fx1 + Math.cos(fa) * fl, fy1 + Math.sin(fa) * fl);
        ctx.stroke();
      }

      // Label
      ctx.fillStyle = star.active ? '#ffffff' : 'rgba(255,255,255,0.85)';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(star.label, star.cx, starY + Math.min(activeR + 16, W * 0.18 + 16));
      ctx.fillStyle = star.color;
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText(star.temp, star.cx, starY + Math.min(activeR + 28, W * 0.18 + 28));
    });

    // ── Temperature thermometers (cycle 0.22+) ──
    if (cycle >= 0.20) {
      const thermAlpha = Math.min(1, (cycle - 0.20) / 0.06);
      stars.forEach((star, si) => {
        const tempFraction = [0.22, 0.38, 0.55, 1.0][si];
        const thermX = star.cx;
        const thermY = H * 0.72;
        const thermH = 45;
        ctx.globalAlpha = thermAlpha;
        ctx.fillStyle = 'rgba(8,14,28,0.8)';
        roundRect(ctx, thermX - 10, thermY, 20, thermH, 6);
        ctx.fill();
        const fillGrad = ctx.createLinearGradient(thermX, thermY + thermH, thermX, thermY + thermH - tempFraction * thermH);
        fillGrad.addColorStop(0, star.color);
        fillGrad.addColorStop(1, star.glow);
        ctx.fillStyle = fillGrad;
        roundRect(ctx, thermX - 6, thermY + thermH - tempFraction * thermH, 12, tempFraction * thermH, 4);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    }

    // ── Lifespan panel (cycle 0.65+) ──
    if (cycle >= 0.62) {
      const lifeAlpha = Math.min(1, (cycle - 0.62) / 0.07);
      ctx.globalAlpha = lifeAlpha;
      ctx.fillStyle = 'rgba(8,12,28,0.92)';
      roundRect(ctx, W * 0.1, H * 0.14, W * 0.8, H * 0.2, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(96,165,250,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#60a5fa';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⏳ Lifespan Comparison', W * 0.5, H * 0.165);
      const lifeItems = [
        { label: '🔴 Red Star', life: 'Trillions of years', color: '#ef4444' },
        { label: '🟡 Sun', life: '~10 Billion Years', color: '#fbbf24' },
        { label: '🔵 Blue Star', life: '~10 Million Years!', color: '#60a5fa' },
      ];
      lifeItems.forEach((item, i) => {
        ctx.fillStyle = item.color;
        ctx.font = 'bold 9px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${item.label}: ${item.life}`, W * 0.5, H * 0.19 + i * H * 0.035);
      });
      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.28 ? '⭐ Star Color = Temperature: Red (Cool) → Orange → Yellow → Blue (Hottest)'
      : cycle < 0.58 ? '📏 Size Reveal — Blue Stars Are the LARGEST & Most Massive, Not Smallest!'
      : cycle < 0.80 ? '⚡ Energy Output: Blue Stars Burn Brightest — But Run Out of Fuel Fastest'
      : '❌ Bluff! "Blue stars are the smallest" — Actually the HOTTEST, LARGEST, Most Massive!';
    const captionText = cycle < 0.28 ? '"Hotter Stars → Bluer Colour. Blue stars surface temperature exceeds 25,000°C!"'
      : cycle < 0.58 ? 'Blue supergiants can be 10–100x larger than our Sun. They dominate the galaxy in brightness!'
      : cycle < 0.80 ? 'Blue stars burn fuel so fast they only last millions of years (vs Sun\'s billions).'
      : '"Blue stars are among the hottest, brightest and most massive stars. Not the smallest!"';

    ctx.fillStyle = 'rgba(4,5,22,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(96,165,250,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#60a5fa';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// ============================================================
// TRUTH OR BLUFF 9 — OLYMPUS MONS (Correct Name + Height Comparison)
// Note: ToB8 on star temperature uses createStarTemperatureSequence key,
// ToB9 olympus-mons uses createOlympusMonsSequence key
// We swap the 8-star sim to star-temperature, and Olympus to olympus-mons
// ============================================================
const createOlympusMonsFull = (): VizRenderer => {
  return (ctx, canvas, t, interaction) => {
    const W = canvas.width, H = canvas.height;
    const cycle = (t % 22000) / 22000;
    const isMarsActive = interaction.activeObject === 'mars';
    const isVolcanoActive = interaction.activeObject === 'olympus';
    const isEverestActive = interaction.activeObject === 'everest';
    const isHeightActive = interaction.activeObject === 'height';
    const isMagmaActive = interaction.activeObject === 'magma';

    // Mars reddish background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#080205');
    bg.addColorStop(1, '#150605');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let s = 0; s < 70; s++) {
      const sx = (Math.sin(s * 167.3) * 0.5 + 0.5) * W;
      const sy = (Math.cos(s * 79.1) * 0.5 + 0.5) * H * 0.5;
      ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.abs(Math.sin(s + t * 0.0006)) * 0.3})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Sequence 1-3: Mars rotating with landmarks (0..0.35) ──
    if (cycle < 0.40) {
      const marsAlpha = cycle < 0.04 ? cycle / 0.04 : cycle > 0.35 ? (0.40 - cycle) / 0.05 : 1;
      ctx.globalAlpha = marsAlpha;
      const mX = W * 0.5, mY = H * 0.42;
      const mR = isMarsActive ? 105 : 95;

      // Atmosphere glow
      const atmo = ctx.createRadialGradient(mX, mY, mR - 4, mX, mY, mR + 22);
      atmo.addColorStop(0, 'rgba(200,80,30,0.3)');
      atmo.addColorStop(1, 'transparent');
      ctx.fillStyle = atmo;
      ctx.beginPath();
      ctx.arc(mX, mY, mR + 22, 0, Math.PI * 2);
      ctx.fill();

      // Mars body
      const marsGrad = ctx.createRadialGradient(mX - 28, mY - 28, 0, mX, mY, mR);
      marsGrad.addColorStop(0, '#e8705a');
      marsGrad.addColorStop(0.5, '#c44c35');
      marsGrad.addColorStop(1, '#7a2515');
      ctx.fillStyle = marsGrad;
      ctx.beginPath();
      ctx.arc(mX, mY, mR, 0, Math.PI * 2);
      ctx.fill();

      // Landmark markers
      // Wrong label flashes then corrects
      const showWrong = cycle < 0.15;
      const olympusX = mX + mR * 0.2, olympusY = mY - mR * 0.3;

      if (showWrong) {
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('❌ Olympus Everest?', olympusX, olympusY - 16);
      } else {
        const correctAlpha = Math.min(1, (cycle - 0.15) / 0.05);
        ctx.fillStyle = `rgba(34,197,94,${correctAlpha})`;
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✅ Olympus Mons!', olympusX, olympusY - 16);
      }

      // Volcano dot on Mars
      ctx.fillStyle = isVolcanoActive ? '#fbbf24' : '#f97316';
      ctx.beginPath();
      ctx.arc(olympusX, olympusY, isVolcanoActive ? 9 : 6, 0, Math.PI * 2);
      ctx.fill();

      // Craters
      [{ x: mX - mR * 0.5, y: mY + mR * 0.2, r: 12 }, { x: mX + mR * 0.55, y: mY + mR * 0.1, r: 8 }].forEach(cr => {
        const crGrad = ctx.createRadialGradient(cr.x, cr.y, 0, cr.x, cr.y, cr.r);
        crGrad.addColorStop(0, 'rgba(30,10,5,0.6)');
        crGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = crGrad;
        ctx.beginPath();
        ctx.arc(cr.x, cr.y, cr.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    }

    // ── Sequence 4-5: Close-up Volcano + Height Comparison (0.32..0.80) ──
    if (cycle >= 0.30) {
      const volAlpha = cycle < 0.34 ? (cycle - 0.30) / 0.04 : 1;
      ctx.globalAlpha = volAlpha;

      // Mars surface
      const marsGround = ctx.createLinearGradient(0, H * 0.5, 0, H);
      marsGround.addColorStop(0, '#5a1c08');
      marsGround.addColorStop(1, '#2a0c04');
      ctx.fillStyle = marsGround;
      ctx.fillRect(0, H * 0.5, W, H * 0.5);

      // Thin Martian sky
      const marsSky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
      marsSky.addColorStop(0, '#0a0305');
      marsSky.addColorStop(1, '#6b2010');
      ctx.fillStyle = marsSky;
      ctx.fillRect(0, 0, W, H * 0.5);

      const groundY = H * 0.5;

      // ── Height comparison (left side: Everest, right side: Olympus Mons) ──
      const compMode = cycle >= 0.52;
      if (compMode) {
        const compAlpha = Math.min(1, (cycle - 0.52) / 0.06);
        ctx.globalAlpha = compAlpha * volAlpha;

        // Everest (smaller, left)
        const evH = H * 0.25; // 8.8 km scale
        const evX = W * 0.25;
        ctx.fillStyle = '#6b7280';
        ctx.beginPath();
        ctx.moveTo(evX - 50, groundY);
        ctx.lineTo(evX - 10, groundY - evH);
        ctx.lineTo(evX + 10, groundY - evH);
        ctx.lineTo(evX + 50, groundY);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        roundRect(ctx, evX - 30, groundY - evH - 1, 60, 8, 3);
        ctx.fill(); // snow cap
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isEverestActive ? '🏔 Mt. Everest (Active)' : '🏔 Mt. Everest', evX, groundY - evH - 14);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '9px Inter, sans-serif';
        ctx.fillText('8.8 km', evX, groundY - evH - 26);

        // Olympus Mons (much taller, right) — 22-25 km
        const omH = H * 0.70; // ~3x taller in display
        const omX = W * 0.7;
        const olvActiveAlpha = isVolcanoActive ? 1 : 0.9;
        const omGrad = ctx.createLinearGradient(omX, groundY, omX, groundY - omH);
        omGrad.addColorStop(0, `rgba(180,70,30,${olvActiveAlpha})`);
        omGrad.addColorStop(0.5, `rgba(140,50,20,${olvActiveAlpha})`);
        omGrad.addColorStop(1, `rgba(100,35,12,${olvActiveAlpha})`);
        ctx.fillStyle = omGrad;
        ctx.beginPath();
        ctx.moveTo(omX - 140, groundY);
        ctx.lineTo(omX - 20, groundY - omH);
        ctx.lineTo(omX + 20, groundY - omH);
        ctx.lineTo(omX + 140, groundY);
        ctx.fill();

        // Summit lava glow
        const sumGlow = ctx.createRadialGradient(omX, groundY - omH + 10, 0, omX, groundY - omH + 10, 35);
        sumGlow.addColorStop(0, 'rgba(255,100,20,0.5)');
        sumGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = sumGlow;
        ctx.beginPath();
        ctx.arc(omX, groundY - omH + 10, 35, 0, Math.PI * 2);
        ctx.fill();

        // Atmosphere clouds around Olympus Mons
        for (let cl = 0; cl < 4; cl++) {
          const clY = groundY - omH * (0.3 + cl * 0.18);
          const clAlpha = 0.15 + Math.sin(t * 0.001 + cl) * 0.05;
          ctx.fillStyle = `rgba(200,100,50,${clAlpha})`;
          ctx.beginPath();
          ctx.ellipse(omX + Math.cos(t * 0.0002 + cl) * 20, clY, 55 - cl * 8, 12, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = isHeightActive ? '#fbbf24' : '#f97316';
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌋 Olympus Mons', omX, groundY - omH - 14);
        ctx.fillStyle = '#22c55e';
        ctx.font = '9px Inter, sans-serif';
        ctx.fillText('≈22–25 km', omX, groundY - omH - 26);
        ctx.fillStyle = '#fbbf24';
        ctx.fillText('Nearly 3× Taller!', omX, groundY - omH - 40);

        ctx.globalAlpha = volAlpha;
      } else {
        // Before comparison: just show Olympus Mons on Mars surface
        const omH = H * 0.45;
        const omX = W * 0.5;
        const omGrad = ctx.createLinearGradient(omX, groundY, omX, groundY - omH);
        omGrad.addColorStop(0, '#c44c35');
        omGrad.addColorStop(1, '#7a2515');
        ctx.fillStyle = omGrad;
        ctx.beginPath();
        ctx.moveTo(omX - 160, groundY);
        ctx.lineTo(omX - 18, groundY - omH);
        ctx.lineTo(omX + 18, groundY - omH);
        ctx.lineTo(omX + 160, groundY);
        ctx.fill();

        ctx.fillStyle = '#f97316';
        ctx.font = 'bold 12px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌋 Olympus Mons — Tallest Volcano in the Solar System', W * 0.5, H * 0.12);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('≈22–25 km high | 600 km wide', W * 0.5, H * 0.16);
      }

      ctx.globalAlpha = 1;
    }

    // ── Sequence 6: Underground Cutaway Magma (0.72..0.90) ──
    if (cycle >= 0.72 && cycle < 0.92) {
      const magAlpha = cycle < 0.76 ? (cycle - 0.72) / 0.04 : cycle > 0.88 ? (0.92 - cycle) / 0.04 : 1;
      ctx.globalAlpha = magAlpha;

      ctx.fillStyle = 'rgba(8,12,28,0.88)';
      roundRect(ctx, W * 0.05, H * 0.58, W * 0.5, H * 0.22, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(249,115,22,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 10px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🌋 Why So Tall?', W * 0.3, H * 0.605);
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('Mars: No moving tectonic plates', W * 0.3, H * 0.625);
      ctx.fillStyle = isMagmaActive ? '#fbbf24' : 'rgba(255,150,30,0.85)';
      ctx.fillText('🔥 Lava erupts from SAME spot', W * 0.3, H * 0.645);
      ctx.fillText('  for millions of years → volcano', W * 0.3, H * 0.662);
      ctx.fillText('  keeps growing taller & taller!', W * 0.3, H * 0.677);

      ctx.globalAlpha = 1;
    }

    // Caption bar
    const captionTitle = cycle < 0.32 ? '❌ Bluff! "Olympus Everest" Does Not Exist — The Volcano is Called Olympus Mons!'
      : cycle < 0.55 ? '🌋 Olympus Mons — Tallest Volcano in the Entire Solar System (≈22–25 km)'
      : cycle < 0.75 ? '🏔 Height Comparison: Olympus Mons is Nearly 3× Taller Than Mt. Everest!'
      : '🔥 No Tectonic Plates on Mars → Lava Erupts Same Spot → Volcano Grows Enormously';
    const captionText = cycle < 0.32 ? 'The tallest volcano on Mars is Olympus Mons — NOT "Olympus Everest" which does not exist!'
      : cycle < 0.55 ? 'At ~22–25 km high and 600 km wide, Olympus Mons dwarfs anything on Earth.'
      : cycle < 0.75 ? 'Mt. Everest is 8.8 km tall. Olympus Mons is approximately 22-25 km — nearly 3 times higher!'
      : '"Because Mars has no moving tectonic plates, magma erupts in the same location for millions of years."';

    ctx.fillStyle = 'rgba(8,3,5,0.9)';
    roundRect(ctx, W * 0.06, H - 72, W * 0.88, 52, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(249,115,22,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 11px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(captionTitle, W * 0.5, H - 50);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(captionText, W * 0.5, H - 30);
  };
};

// 1-TO-1 INDEPENDENT VIZ FACTORY REGISTRY
const VIZ_FACTORY: Record<VisualizationKey, () => VizRenderer> = {
  'sunlight-journey': createSunlightJourney,
  'sound-in-space': createSoundInSpaceSequence,
  'iss-orbit': createISSOrbitsSequence,
  'sun-color-reveal': createSunTrueColorSequence,
  'chandrayaan-landing': createChandrayaanLandingSequence,
  'uranus-tilt': createUranusTiltSequence,
  'light-speed': createLightSpeedSequence,
  'asteroid-impact': createAsteroidImpactSequence,
  'mars-canyon': createMarsCanyonSequence,
  'time-dilation': createTimeDilationSequence,
  'saturn-rings': createSaturnRingsSequence,
  'mars-gravity': createMarsGravitySequence,
  'mars-radiation': createMarsRadiationSequence,
  'red-giant-sun': createRedGiantSunSequence,
  'star-temperature': createBlueStarsSequence,
  'olympus-mons': createOlympusMonsFull,
};


export const HOTSPOTS: Record<VisualizationKey, HotspotInfo[]> = {
  'sunlight-journey': [
    { id: 'sun', name: 'The Sun', desc: 'Nuclear fusion engine emitting photons.', fact: 'Sunlight takes 8 minutes and 20 seconds to travel 150 million km to Earth.', x: 15, y: 50, radius: 14 },
    { id: 'earth', name: 'Planet Earth', desc: 'Target planet receiving solar radiation.', fact: 'Light travels at 300,000 km per second in vacuum!', x: 85, y: 50, radius: 14 },
  ],
  'sound-in-space': [
    { id: 'astro1', name: 'Astronaut 1 (Shouting)', desc: 'Attempting to speak in space. Sound waves require air molecules to travel.', fact: 'Sound waves are mechanical vibrations of air molecules. In empty space, density is 0 so sound cannot travel!', x: 32, y: 50, radius: 12 },
    { id: 'astro2', name: 'Astronaut 2 (Listening)', desc: 'Receives no acoustic sound wave directly through the vacuum.', fact: 'Even if astronauts stand face-to-face in space, they hear zero voice sounds without radio equipment!', x: 68, y: 50, radius: 12 },
    { id: 'vacuum', name: 'Space Vacuum', desc: 'Empty region between astronauts containing zero air molecules.', fact: 'Outer space is a near-perfect vacuum (~1 particle per cubic cm), making direct sound impossible.', x: 50, y: 25, radius: 15 },
    { id: 'radio', name: 'Helmet Radio Headset', desc: 'Converts voice sound into electromagnetic radio signals.', fact: 'Radio waves are electromagnetic radiation (like light) and travel perfectly through vacuum at 300,000 km/s!', x: 50, y: 72, radius: 12 },
  ],
  'iss-orbit': [
    { id: 'iss', name: 'International Space Station', desc: 'Orbits Earth at an altitude of ~400 km at a speed of 28,000 km/h.', fact: 'The ISS completes one full orbit around Earth every 90 minutes!', x: 45, y: 40, radius: 10 },
    { id: 'earth', name: 'Rotating Earth', desc: 'Rotates slowly beneath the ISS orbital path.', fact: 'Earth rotates 15 degrees every hour, so the ISS flies over new regions on every single orbit.', x: 38, y: 55, radius: 18 },
    { id: 'sun', name: 'The Sun', desc: 'Fixed solar light source illuminating half of planet Earth.', fact: 'The Sun stays fixed while the ISS orbits into and out of Earth shadow 16 times every 24 hours!', x: 88, y: 50, radius: 15 },
    { id: 'shadow', name: 'Earth Shadow (Night Side)', desc: 'The region where Earth blocks direct sunlight.', fact: 'Astronauts experience 45 minutes of day and 45 minutes of night on every orbit pass.', x: 22, y: 50, radius: 14 },
  ],
  'sun-color-reveal': [
    { id: 'sun', name: 'The Sun (In Space)', desc: 'The Sun emits all visible light wavelengths equally, appearing pure brilliant white from space.', fact: 'Without an atmosphere filtering it, the Sun radiates pure white light across all visible wavelengths — astronauts confirm this!', x: 35, y: 50, radius: 16 },
    { id: 'atmo', name: "Earth's Atmosphere", desc: 'Gas layer scattering shorter blue wavelengths through Rayleigh scattering.', fact: 'Rayleigh scattering scatters blue light in all directions, leaving warmer yellow/orange wavelengths to dominate our view of the Sun from Earth.', x: 62, y: 50, radius: 18 },
    { id: 'lightray', name: 'Light Rays & Blue Scatter', desc: 'Individual photons of different wavelengths travelling from the Sun.', fact: 'Blue photons (shorter wavelength, ~450nm) scatter 5.5× more than red photons. This is why the sky is blue AND the Sun looks yellow!', x: 50, y: 35, radius: 12 },
  ],
  'chandrayaan-landing': [
    { id: 'vikram', name: 'Vikram Lander', desc: 'Autonomous lunar lander with 4 throttleable engines and 4 landing legs.', fact: 'Vikram executed a fully autonomous powered descent and soft landing near the lunar South Pole on August 23, 2023!', x: 52, y: 30, radius: 10 },
    { id: 'shivshakti', name: 'Shiv Shakti Point', desc: 'Official ISRO landing site designation for Chandrayaan-3 at the lunar south pole.', fact: 'Prime Minister Modi named the landing site Shiv Shakti Point. India became the 1st country to land near the Moon south pole!', x: 52, y: 56, radius: 10 },
    { id: 'tiranga', name: 'Tiranga Point', desc: 'The location where Chandrayaan-2 contact was lost during its 2019 landing attempt.', fact: 'Data and lessons from Chandrayaan-2 directly informed the improvements that made Chandrayaan-3 a success!', x: 28, y: 62, radius: 10 },
    { id: 'moon', name: 'The Moon (South Pole)', desc: 'Permanently shadowed craters near the south pole may contain water ice.', fact: 'The Moon south pole holds the promise of water ice in permanently shadowed craters — critical for future human missions!', x: 50, y: 78, radius: 18 },
    { id: 'combeam', name: 'Earth–Moon Communication', desc: 'Radio signals travel between Vikram Lander and ISRO Mission Control.', fact: 'Radio signals take about 1.3 seconds to travel between Earth and Moon at the speed of light!', x: 80, y: 22, radius: 10 },
  ],
  'uranus-tilt': [
    { id: 'uranus', name: 'Uranus Planet Body', desc: 'Ice giant with a unique 98° axial tilt — it orbits the Sun rolling on its side.', fact: 'Uranus rotates almost completely on its side, causing extreme 42-year long seasons where one pole faces the Sun for 21 consecutive years!', x: 50, y: 50, radius: 22 },
  ],
  'light-speed': [
    { id: 'earth', name: 'Planet Earth', desc: 'Circumference ~40,075 km. Rotates once every 24 hours.', fact: 'Earth takes 24 hours for one full rotation — light covers the same distance 7.5 times in just one second!', x: 50, y: 50, radius: 18 },
    { id: 'photon', name: 'Photon (Light Particle)', desc: 'A single massless particle of electromagnetic radiation travelling at c = 299,792,458 m/s.', fact: 'Nothing in the universe can travel faster than light in a vacuum. This speed limit is a fundamental law of physics!', x: 65, y: 35, radius: 8 },
    { id: 'photontrail', name: 'Photon Trail', desc: 'The glowing path left by the photon as it orbits Earth at light speed.', fact: 'In 1 second, a photon covers ~7.5 Earth circumferences — equivalent to travelling from New York to Los Angeles 67,000 times!', x: 72, y: 50, radius: 10 },
    { id: 'timer', name: 'Timer Display', desc: 'Counting time as the photon completes its laps around Earth.', fact: 'Scientists use the speed of light to define the meter: 1 meter is the distance light travels in 1/299,792,458 of a second!', x: 88, y: 22, radius: 12 },
  ],
  'asteroid-impact': [
    { id: 'asteroid', name: '☄️ The Asteroid', desc: 'The Chicxulub asteroid was 10–15 km wide — about the size of a city.', fact: 'Travelling at ~20 km/s, it released energy equivalent to billions of nuclear bombs on impact 66 million years ago!', x: 72, y: 20, radius: 12 },
    { id: 'earth', name: '🌍 Prehistoric Earth', desc: 'Earth 66 million years ago, covered in dense forests and teeming with dinosaur life.', fact: 'After the impact, dust and debris blocked sunlight for years, causing a "nuclear winter" that destroyed food chains globally.', x: 40, y: 60, radius: 16 },
    { id: 'crater', name: '💥 Impact Crater', desc: 'The Chicxulub crater is 150 km wide and now buried under the Yucatán Peninsula in Mexico.', fact: 'Scientists confirmed the Chicxulub impact as the cause of the K-Pg extinction only after drilling into the crater in 2016!', x: 50, y: 62, radius: 14 },
    { id: 'dust', name: '☁️ Dust Cloud', desc: 'Billions of tons of dust and soot entered the atmosphere after impact, blocking sunlight globally.', fact: 'The dust cloud triggered global cooling by 15-20°C, devastating plant life and collapsing food chains worldwide.', x: 50, y: 22, radius: 16 },
  ],
  'mars-canyon': [
    { id: 'mars', name: '🔴 Planet Mars', desc: 'The Red Planet, home to the largest canyon system in the Solar System.', fact: 'Mars is roughly half the size of Earth, but Valles Marineris is nearly 10× longer than the Grand Canyon!', x: 50, y: 45, radius: 22 },
    { id: 'canyon', name: '🏞️ Valles Marineris', desc: 'Over 4,000 km long, 200 km wide, and up to 7 km deep.', fact: 'Valles Marineris is so wide it would stretch across the entire United States coast to coast!', x: 50, y: 55, radius: 18 },
    { id: 'rocks', name: '🪨 Layered Rock Formations', desc: 'Ancient sedimentary layers in the canyon walls reveal billions of years of Mars geological history.', fact: 'Each layer represents a different geological era — scientists study them like pages in a history book of Mars!', x: 25, y: 42, radius: 12 },
    { id: 'volcano', name: '🌋 Ancient Volcanoes', desc: 'Volcanic activity and tectonic stretching helped form Valles Marineris billions of years ago.', fact: 'Olympus Mons, the solar system\'s tallest volcano, is located on the same volcanic plateau as Valles Marineris!', x: 35, y: 55, radius: 12 },
    { id: 'water', name: '💧 Ancient Water Channels', desc: 'Scientists study features suggesting that liquid water may have once flowed through the canyon.', fact: 'Evidence of ancient water channels in Valles Marineris supports the theory that Mars once had liquid water on its surface!', x: 55, y: 65, radius: 12 },
  ],
  'time-dilation': [
    { id: 'earth', name: '🌍 Earth Clock', desc: 'A digital clock on Earth, tracking normal time at standard gravity and speed.', fact: 'Einstein showed that gravity also affects time — a clock at sea level runs slightly slower than one on a mountain top!', x: 25, y: 42, radius: 16 },
    { id: 'iss', name: '🛰 International Space Station', desc: 'The ISS orbits at ~400 km altitude at a speed of approximately 28,000 km/h.', fact: 'The ISS completes one full orbit every 90 minutes and travels about 42,672 km — more than Earth\'s circumference — in that time!', x: 75, y: 42, radius: 14 },
    { id: 'clock', name: '⏱ Clock Comparison', desc: 'Both clocks show nearly identical times. The difference is real but tiny — fractions of a second per year.', fact: 'After 6 months on the ISS, an astronaut is about 0.005 seconds YOUNGER than if they had stayed on Earth!', x: 75, y: 28, radius: 12 },
    { id: 'orbit', name: '🔵 Orbital Path', desc: 'The glowing orbital path showing the ISS trajectory around Earth.', fact: 'The ISS needs to travel at exactly 7.7 km/s (27,720 km/h) to maintain its circular orbit at 400 km altitude.', x: 75, y: 55, radius: 14 },
    { id: 'speed', name: '⚡ Speed Indicator', desc: 'The ISS speed of approximately 28,000 km/h causes measurable time dilation.', fact: 'According to Special Relativity, anything with mass gets heavier at high speed. The ISS is fractionally "heavier" than when stationary!', x: 75, y: 70, radius: 12 },
  ],
  'saturn-rings': [
    { id: 'telescope', name: '🔭 Galileo\'s View (1610)', desc: 'Galileo\'s blurry telescope showed Saturn with two strange "ears" he could not explain.', fact: 'Galileo thought Saturn might be a triple planet! He described "ears" or "appendages" on either side — these were the rings.', x: 50, y: 75, radius: 14 },
    { id: 'saturn', name: '🪐 Saturn Planet', desc: 'The 6th planet from the Sun, a gas giant with a mass 95 times that of Earth.', fact: 'Saturn is so light (relative to size) that it would float in a large enough body of water — its density is less than water!', x: 50, y: 44, radius: 22 },
    { id: 'rings', name: '🌈 Ring System', desc: 'Saturn\'s spectacular rings span 282,000 km but are only 10-100 meters thick.', fact: '90-95% of Saturn\'s ring material is water ice particles ranging from tiny dust grains to chunks as large as houses!', x: 22, y: 48, radius: 14 },
  ],
  'mars-gravity': [
    { id: 'earth', name: '🌍 Earth (100% Gravity)', desc: 'Earth\'s standard surface gravity — what we experience every day.', fact: 'Earth\'s gravitational acceleration is 9.8 m/s². The 100 kg crate weighs 980 Newtons on Earth!', x: 25, y: 45, radius: 16 },
    { id: 'mars', name: '🔴 Mars (38% Gravity)', desc: 'Mars has a surface gravity of only 3.72 m/s² — about 38% of Earth\'s.', fact: 'A person who weighs 80 kg on Earth would weigh just 30 kg on Mars. You could jump nearly 3 times higher!', x: 75, y: 45, radius: 16 },
    { id: 'astro', name: '👨‍🚀 Astronaut', desc: 'The same astronaut on both planets — demonstrating how gravity changes physical capability.', fact: 'On Mars, astronauts could potentially jump over 3 metres high with a single running jump!', x: 50, y: 50, radius: 12 },
    { id: 'crate', name: '📦 100 kg Crate', desc: 'The same 100 kg crate on both Earth and Mars. Mass unchanged — only weight differs!', fact: 'Mass measures the amount of matter (always the same). Weight measures gravity\'s force on that mass — it changes with gravity!', x: 50, y: 60, radius: 12 },
    { id: 'gravmeter', name: '⚖️ Gravity Meter', desc: 'Measures the gravitational acceleration at the surface of each planet.', fact: 'Mars gravity is weaker partly because Mars is smaller and less massive than Earth — so it pulls with less force at its surface.', x: 25, y: 85, radius: 10 },
  ],
  'mars-radiation': [
    { id: 'earth', name: '🌍 Earth', desc: 'Earth with its global magnetic field and thick atmosphere protecting life from solar radiation.', fact: 'Earth\'s magnetic field deflects most solar wind particles, while the atmosphere absorbs harmful ultraviolet radiation.', x: 25, y: 35, radius: 14 },
    { id: 'mars', name: '🔴 Mars', desc: 'Mars without a global magnetic field and with only a very thin atmosphere, exposing its surface to radiation.', fact: 'Mars lost its global magnetic field approximately 4 billion years ago. Its atmosphere is only 1% as thick as Earth\'s!', x: 75, y: 35, radius: 14 },
    { id: 'magnetic', name: '🔵 Earth\'s Magnetic Shield', desc: 'The glowing blue magnetic field lines surrounding Earth, deflecting harmful solar particles away.', fact: 'Earth\'s magnetic field extends 60,000 km into space on the side facing the Sun — an invisible planetary shield!', x: 25, y: 30, radius: 16 },
    { id: 'radiation', name: '☢️ Solar Radiation', desc: 'Harmful charged particles streaming from the Sun at 400-800 km/s.', fact: 'Solar radiation includes X-rays, ultraviolet rays, and energetic particles that would damage DNA without protection!', x: 10, y: 40, radius: 12 },
    { id: 'habitat', name: '🏗 Mars Habitat', desc: 'Future Mars habitats may use underground lava tubes or thick soil layers for radiation protection.', fact: 'Scientists believe ancient Martian lava tubes (underground tunnels) could provide natural radiation shielding for future astronauts!', x: 75, y: 65, radius: 12 },
  ],
  'red-giant-sun': [
    { id: 'sun', name: '☀️ Our Sun Today', desc: 'The Sun is currently a Main Sequence star, fusing hydrogen into helium in its core.', fact: 'The Sun has been burning for 4.6 billion years and has approximately 5 billion years of hydrogen fuel remaining.', x: 50, y: 44, radius: 18 },
    { id: 'earth', name: '🌍 Planet Earth', desc: 'Earth orbits the Sun at 150 million km. In 5 billion years, the expanding Red Giant may engulf this orbit.', fact: 'If the Sun expands to 200× its current size, the inner planets Mercury and Venus would definitely be engulfed!', x: 65, y: 50, radius: 8 },
    { id: 'redgiant', name: '🔴 Red Giant Phase', desc: 'In about 5 billion years, the Sun will expand dramatically as hydrogen in its core runs out.', fact: 'During the Red Giant phase the Sun will be so large it could swallow Mercury, Venus and potentially reach Earth\'s orbit!', x: 50, y: 44, radius: 22 },
    { id: 'nebula', name: '🌌 Planetary Nebula', desc: 'After the Red Giant phase, the Sun will shed its outer layers forming a beautiful glowing nebula.', fact: 'A planetary nebula has nothing to do with planets! It gets its name from the round glow that resembles a planet in a telescope.', x: 50, y: 44, radius: 24 },
  ],
  'star-temperature': [
    { id: 'earth', name: '🌍 Earth', desc: 'Earth with its global magnetic field and thick atmosphere protecting life from solar radiation.', fact: 'Earth\'s magnetic field deflects most solar wind particles, while the atmosphere absorbs harmful ultraviolet radiation.', x: 25, y: 35, radius: 14 },
    { id: 'mars', name: '🔴 Mars', desc: 'Mars without a global magnetic field and with only a very thin atmosphere, exposing its surface to radiation.', fact: 'Mars lost its global magnetic field approximately 4 billion years ago. Its atmosphere is only 1% as thick as Earth\'s!', x: 75, y: 35, radius: 14 },
    { id: 'magnetic', name: '🔵 Earth\'s Magnetic Shield', desc: 'The glowing blue magnetic field lines surrounding Earth, deflecting harmful solar particles away.', fact: 'Earth\'s magnetic field extends 60,000 km into space on the side facing the Sun — an invisible planetary shield!', x: 25, y: 30, radius: 16 },
    { id: 'radiation', name: '☢️ Solar Radiation', desc: 'Harmful charged particles streaming from the Sun at 400-800 km/s.', fact: 'Solar radiation includes X-rays, ultraviolet rays, and energetic particles that would damage DNA without protection!', x: 10, y: 40, radius: 12 },
    { id: 'habitat', name: '🏗 Mars Habitat', desc: 'Future Mars habitats may use underground lava tubes or thick soil layers for radiation protection.', fact: 'Scientists believe ancient Martian lava tubes (underground tunnels) could provide natural radiation shielding for future astronauts!', x: 75, y: 65, radius: 12 },
  ],
  'olympus-mons': [
    { id: 'mars', name: '🔴 Planet Mars', desc: 'The Red Planet, home to Olympus Mons — the tallest volcano in the Solar System.', fact: 'Mars is about half the size of Earth but hosts a volcano nearly 3 times the height of Mount Everest!', x: 50, y: 42, radius: 22 },
    { id: 'olympus', name: '🌋 Olympus Mons', desc: 'Approximately 22–25 km high and 600 km wide — the tallest volcano in the Solar System.', fact: 'Olympus Mons is so wide that if you stood at its summit, the edges would be beyond the horizon — it would look completely flat!', x: 50, y: 42, radius: 18 },
    { id: 'everest', name: '🏔 Mount Everest', desc: 'Earth\'s highest mountain at 8.8 km — about one-third the height of Olympus Mons.', fact: 'Olympus Mons is approximately 22-25 km tall — nearly 3 times the height of Everest and 3× the height of any Earthly mountain!', x: 25, y: 65, radius: 12 },
    { id: 'height', name: '📏 Height Scale', desc: 'The dramatic height comparison between Mount Everest and Olympus Mons.', fact: 'If you scaled Olympus Mons to fit inside Earth\'s atmosphere, its peak would be far above the stratosphere!', x: 60, y: 50, radius: 10 },
    { id: 'magma', name: '🔥 Magma Chamber', desc: 'Mars has no active moving tectonic plates, allowing magma to erupt in the same spot for millions of years.', fact: 'On Earth, tectonic plates move and volcanoes drift away from their heat source. On Mars, the same spot gets layers of lava for millions of years!', x: 50, y: 72, radius: 12 },
  ],

};

const VIZ_INFO: Record<VisualizationKey, { title: string; desc: string; question: string }> = {
  'sunlight-journey': { title: 'Sunlight Journey to Earth', desc: 'Photons travelling 150,000,000 km through space in 8.3 minutes', question: 'Why does sunlight take 8 minutes to reach us even though light is so fast?' },
  'sound-in-space': { title: 'Sound & Vacuum Simulation', desc: 'Why astronauts cannot hear direct speech in space without radio comms', question: 'Why do sound waves disappear instantly in a vacuum?' },
  'iss-orbit': { title: 'ISS 16 Sunrises & Sunsets', desc: '90-minute orbital path producing 16 daily day/night transitions', question: 'Why do astronauts see 16 sunrises a day while we on Earth see only 1?' },
  'sun-color-reveal': { title: 'Sun Color & Atmospheric Scattering', desc: 'Interactive atmosphere drag: Pure White in space vs Yellowish from Earth', question: 'What color is the Sun when viewed from space without an atmosphere?' },
  'chandrayaan-landing': { title: 'Chandrayaan-3 Landing Simulation', desc: 'Descent telemetry to Shiv Shakti Point near the Moon South Pole', question: 'Why is landing near the Moon South Pole so important?' },
  'uranus-tilt': { title: 'Uranus 98° Axial Tilt', desc: 'Extreme 98-degree axial tilt planetary rotation', question: 'How does an extreme tilt affect planetary seasons?' },
  'light-speed': { title: 'Speed of Light Benchmark', desc: '299,792 km/s light propagation vs Earth circumference', question: 'What travels faster than light in the universe?' },
  'asteroid-impact': { title: 'Chicxulub Asteroid Impact', desc: '10-15 km wide city-sized asteroid impact simulation', question: 'How big was the asteroid that wiped out the dinosaurs?' },
  'mars-canyon': { title: 'Valles Marineris Exploration', desc: '4,000 km deep canyon terrain on Mars', question: 'How big is Mars grandest canyon?' },
  'time-dilation': { title: 'Relativity & Time Dilation', desc: 'High-speed time dilation on the ISS', question: 'Does time tick slower in gravity?' },
  'saturn-rings': { title: 'Saturn Ring Ice Particles', desc: 'Water ice particles orbiting Saturn', question: 'What are Saturn rings made of?' },
  'mars-gravity': { title: 'Martian Surface Gravity', desc: '0.38g gravity comparison vs Earth', question: 'How high could you jump on Mars?' },
  'mars-radiation': { title: 'Mars Magnetic Field & Radiation', desc: 'Split-screen Earth natural shield vs Mars exposed surface', question: 'Why does Mars receive more solar radiation than Earth?' },
  'red-giant-sun': { title: 'Red Giant Stellar Evolution', desc: '5 billion year solar expansion phase', question: 'What happens when the Sun runs out of fuel?' },
  'star-temperature': { title: 'Star Spectra & Surface Heat', desc: 'Blue hot vs Red cool star surface temperatures', question: 'Which stars are hotter — blue or red?' },
  'olympus-mons': { title: 'Olympus Mons Volcano', desc: '21.9 km height Martian supervolcano', question: 'Why can volcanoes grow so huge on Mars?' },
};

// ============================================================
// VISUALIZATION MODAL COMPONENT (ISOLATED CANVAS & OVERLAY MODAL)
// ============================================================

const VisualizationModal: React.FC<Props> = ({ vizKey, onClose, airaText }) => {
  if (vizKey === 'iss-orbit') {
    return <StellarVoyageEngine vizKey={vizKey} onClose={onClose} airaText={airaText} />;
  }

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<HotspotInfo | null>(null);
  const [showLearnMoreOverlay, setShowLearnMoreOverlay] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const rendererRef = useRef<VizRenderer | null>(null);
  const interactionRef = useRef({ mouseX: 0, mouseY: 0, isDragging: false, activeObject: null as string | null });

  const vizInfo = VIZ_INFO[vizKey] || { title: vizKey, desc: '', question: '' };
  const hotspots = HOTSPOTS[vizKey] || [];

  const localTRef = useRef<number>(0);

  const isPlayingRef = useRef<boolean>(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // ALWAYS RE-CREATE RENDERER INSTANCE ON VIZKEY CHANGE
  useEffect(() => {
    rendererRef.current = VIZ_FACTORY[vizKey] ? VIZ_FACTORY[vizKey]() : null;
    setActiveHotspot(null);
    interactionRef.current.activeObject = null;
    setShowLearnMoreOverlay(false);
    setIsPlaying(true);
    localTRef.current = 0;
  }, [vizKey]);

  // Handle direct click on 3D Canvas objects
  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / canvas.clientWidth) * 100;
    const clickY = ((e.clientY - rect.top) / canvas.clientHeight) * 100;

    const hit = hotspots.find(hs => {
      const dx = clickX - hs.x;
      const dy = clickY - hs.y;
      return Math.sqrt(dx * dx + dy * dy) <= hs.radius;
    });

    if (hit) {
      audio.click();
      setActiveHotspot(hit);
      interactionRef.current.activeObject = hit.id;
      setIsPlaying(false);
    } else {
      setActiveHotspot(null);
      interactionRef.current.activeObject = null;
      setIsPlaying(true);
    }
  }, [hotspots]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    interactionRef.current.mouseX = e.clientX - rect.left;
    interactionRef.current.mouseY = e.clientY - rect.top;
  }, []);

  const handleReplay = () => {
    audio.click();
    rendererRef.current = VIZ_FACTORY[vizKey] ? VIZ_FACTORY[vizKey]() : null;
    setActiveHotspot(null);
    interactionRef.current.activeObject = null;
    localTRef.current = 0;
    setIsPlaying(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const loop = () => {
      if (isPlayingRef.current) localTRef.current += 16;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (rendererRef.current) {
        rendererRef.current(ctx, canvas, localTRef.current, interactionRef.current);
      }
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [vizKey]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="glass-strong rounded-3xl p-6 w-[92vw] max-w-6xl h-[84vh] flex flex-col relative overflow-hidden shadow-[0_0_60px_rgba(0,212,255,0.25)] border border-cyan-500/30"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-700/50 flex-shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest">
                  Observe → Interact → Discover
                </span>
              </div>
              <h3 className="font-orbitron text-xl font-bold text-white mt-0.5">{vizInfo.title}</h3>
            </div>

            <div className="flex items-center gap-3">
              {/* Lightweight Overlay Toggle for Learn More */}
              <button
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-orbitron text-xs font-bold transition-all ${
                  showLearnMoreOverlay
                    ? 'bg-cyan-500 text-white shadow-[0_0_15px_rgba(0,212,255,0.5)]'
                    : 'glass text-slate-300 hover:text-white'
                }`}
                onClick={() => { audio.click(); setShowLearnMoreOverlay(!showLearnMoreOverlay); }}
              >
                <FaBookOpen className="text-xs" />
                {showLearnMoreOverlay ? 'Close Details' : 'Learn More'}
              </button>

              <button
                onClick={onClose}
                className="glass w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-red-500 transition-all"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* SIMULATION CONTAINER WITH SPLINE ENGINE SUPPORT */}
          <div className="relative flex-1 min-h-0 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
            {getSplineSceneConfig(vizKey).splineUrl ? (
              <SplineScene
                sceneUrl={getSplineSceneConfig(vizKey).splineUrl}
                className="w-full h-full"
                onObjectClick={(objName) => {
                  const hit = hotspots.find(hs => hs.name.toLowerCase().includes(objName.toLowerCase()));
                  if (hit) {
                    audio.click();
                    setActiveHotspot(hit);
                    setIsPlaying(false);
                  }
                }}
              />
            ) : (
              <canvas
                ref={canvasRef}
                className="w-full h-full block cursor-pointer"
                onMouseMove={handleMouseMove}
                onClick={handleCanvasClick}
              />
            )}

            {/* Direct Object Click Hint Badge */}
            <div className="absolute top-3 left-3 z-20 glass-strong px-3 py-1.5 rounded-full text-[11px] font-orbitron text-slate-300 flex items-center gap-2 pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Click 3D objects in scene to inspect details
            </div>

            {/* Contextual Floating Glassmorphism Information Card */}
            <AnimatePresence>
              {activeHotspot && (
                <motion.div
                  className="absolute z-30 w-80 glass-strong rounded-2xl p-4 border border-cyan-400/60 shadow-[0_10px_35px_rgba(0,212,255,0.35)]"
                  style={{
                    left: `${Math.min(65, Math.max(10, activeHotspot.x))}%`,
                    top: `${Math.min(60, Math.max(10, activeHotspot.y))}%`,
                  }}
                  initial={{ opacity: 0, scale: 0.85, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-700/50">
                    <div className="flex items-center gap-1.5 text-cyan-400 font-orbitron text-xs font-bold">
                      <FaInfoCircle /> {activeHotspot.name}
                    </div>
                    <button
                      className="text-slate-400 hover:text-white text-xs font-bold"
                      onClick={() => {
                        setActiveHotspot(null);
                        interactionRef.current.activeObject = null;
                        setIsPlaying(true);
                      }}
                    >
                      ✕
                    </button>
                  </div>

                  <p className="text-xs text-slate-200 font-inter leading-relaxed mb-3">{activeHotspot.desc}</p>

                  <div className="rounded-xl p-2.5 bg-yellow-500/10 border border-yellow-500/30">
                    <div className="flex items-center gap-1.5 text-yellow-400 font-orbitron text-[10px] font-bold mb-1 uppercase tracking-wider">
                      <FaLightbulb className="text-xs" /> Did You Know?
                    </div>
                    <p className="text-[11px] text-yellow-100 font-inter leading-normal">{activeHotspot.fact}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* AIRA Reflection Question Banner (Dynamic Smart Placement System & Flying Animation) */}
            {airaText && (
              <motion.div
                className={`absolute z-30 glass-strong rounded-2xl p-3.5 max-w-xs md:max-w-sm border border-cyan-500/50 shadow-[0_8px_32px_rgba(0,212,255,0.3)] bg-slate-950/90 backdrop-blur-md ${
                  (vizKey as string) === 'iss-orbit'
                    ? 'bottom-4 left-4' // Avoid top-right HUD counter & middle Earth/ISS
                    : (vizKey as string) === 'sunlight-journey'
                    ? 'top-4 right-4'
                    : 'top-4 right-4'
                }`}
                initial={{ opacity: 0, x: 100, y: 100, scale: 0.4 }}
                animate={{ opacity: 0.95, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, y: 100, scale: 0.4 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              >
                <div className="flex items-start gap-3">
                  {/* Actual AIRA SVG Avatar Head */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <motion.svg
                      width="42"
                      height="42"
                      viewBox="0 0 100 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ filter: 'drop-shadow(0 2px 10px rgba(0, 212, 255, 0.6))' }}
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <defs>
                        <radialGradient id="airaHeadGradModal" cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="60%" stopColor="#e1f1fc" />
                          <stop offset="100%" stopColor="#b6dcf7" />
                        </radialGradient>
                        <linearGradient id="airaEarGradModal" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="100%" stopColor="#9ecded" />
                        </linearGradient>
                        <radialGradient id="airaScreenGradModal" cx="40%" cy="35%" r="65%">
                          <stop offset="0%" stopColor="#1e2a3a" />
                          <stop offset="70%" stopColor="#111823" />
                          <stop offset="100%" stopColor="#090d14" />
                        </radialGradient>
                        <linearGradient id="airaGlowLightModal" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#80f3ff" />
                          <stop offset="100%" stopColor="#00d4ff" />
                        </linearGradient>
                      </defs>
                      <path d="M 22 28 C 18 16, 26 8, 28 10 C 30 12, 28 26, 26 36 Z" fill="url(#airaEarGradModal)" />
                      <ellipse cx="23" cy="38" rx="5" ry="8" fill="#9ecded" />
                      <path d="M 78 28 C 82 16, 74 8, 72 10 C 70 12, 72 26, 74 36 Z" fill="url(#airaEarGradModal)" />
                      <ellipse cx="77" cy="38" rx="5" ry="8" fill="#9ecded" />
                      <rect x="12" y="14" width="76" height="72" rx="36" fill="url(#airaHeadGradModal)" />
                      <path d="M 24 24 Q 50 16 76 24" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
                      <rect x="22" y="28" width="56" height="44" rx="20" fill="url(#airaScreenGradModal)" stroke="#8bc5eb" strokeWidth="1.2" strokeOpacity="0.6" />
                      <path d="M 26 34 Q 38 30 50 32" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
                      <ellipse cx="38" cy="48" rx="5.5" ry="8" fill="url(#airaGlowLightModal)" />
                      <ellipse cx="62" cy="48" rx="5.5" ry="8" fill="url(#airaGlowLightModal)" />
                      <path d="M 43 59 Q 50 65 57 59" stroke="url(#airaGlowLightModal)" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </motion.svg>
                    <span className="font-orbitron text-[9px] font-bold text-cyan-300 tracking-wider">AIRA</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      <span className="font-orbitron text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">AIRA Reflection</span>
                    </div>
                    <p className="text-xs text-cyan-100 font-inter leading-relaxed">{airaText}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* LIGHTWEIGHT OVERLAY FOR LEARN MORE (PRESERVES LIVE SIMULATION UNDERNEATH) */}
            <AnimatePresence>
              {showLearnMoreOverlay && (
                <motion.div
                  className="absolute inset-0 z-40 p-6 glass-strong bg-slate-950/90 backdrop-blur-md overflow-y-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <div className="flex items-center justify-between mb-4 border-b border-slate-700/50 pb-3">
                    <h4 className="font-orbitron text-lg font-bold text-cyan-400">Deep Learning & Scientific Context</h4>
                    <button
                      className="text-slate-400 hover:text-white font-orbitron text-xs font-bold glass px-3 py-1.5 rounded-lg"
                      onClick={() => setShowLearnMoreOverlay(false)}
                    >
                      Close Overlay ✕
                    </button>
                  </div>

                  <p className="text-sm text-slate-200 font-inter leading-relaxed mb-6">{vizInfo.desc}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {hotspots.map((hs) => (
                      <div key={hs.id} className="glass rounded-xl p-4 border border-slate-700/60">
                        <div className="font-orbitron text-sm font-bold text-white mb-1.5 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-cyan-400" /> {hs.name}
                        </div>
                        <p className="text-xs text-slate-300 font-inter leading-relaxed mb-2">{hs.desc}</p>
                        <div className="text-xs text-yellow-300 font-inter bg-yellow-500/10 p-2 rounded-lg border border-yellow-500/20">
                          💡 <strong>Did You Know?</strong> {hs.fact}
                        </div>
                      </div>
                    ))}
                  </div>

                  {vizInfo.question && (
                    <div className="glass rounded-xl p-4 border border-purple-500/40 bg-purple-950/20">
                      <span className="font-orbitron text-xs text-purple-400 uppercase tracking-widest block mb-1">AIRA Reflective Challenge</span>
                      <p className="font-orbitron text-sm text-white font-bold">"{vizInfo.question}"</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls Bar */}
          <div className="flex items-center justify-between pt-3 mt-2 flex-shrink-0">
            <div className="text-xs text-slate-400 font-orbitron flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Direct 3D Object Click Active
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleReplay}
                className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-cyan-400 hover:text-white hover:border-cyan-400 transition-all text-xs font-orbitron font-bold"
              >
                <FaRedo className="text-xs" />
                Replay
              </button>

              <button
                onClick={() => { audio.click(); setIsPlaying(!isPlaying); }}
                className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-purple-400 hover:text-white transition-all text-xs font-orbitron font-bold"
              >
                <FaPlay className="text-xs" />
                {isPlaying ? 'Pause' : 'Play'}
              </button>

              <button
                onClick={onClose}
                className="btn-primary px-6 py-2 text-xs font-orbitron font-bold"
              >
                Continue Mission →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default VisualizationModal;
