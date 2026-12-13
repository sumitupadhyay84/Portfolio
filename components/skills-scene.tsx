"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Cpu, Grid3X3, Orbit, Sparkles, Zap } from "lucide-react";
import { MutableRefObject, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { skills } from "@/constants/site";

type Skill = (typeof skills)[number];
type SkillCategory = "all" | "ai" | "frontend" | "backend" | "cloud";
type PhysicsMode = "orbit" | "grid";
type Breakpoint = "mobile" | "tablet" | "desktop";

type Ball = {
  id: number;
  x: number;
  y: number;
  z: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  spinSpeed: number;
  interacted: boolean;
};

type SkillMeta = {
  category: Exclude<SkillCategory, "all">;
  role: string;
};

const SKILL_META: Record<string, SkillMeta> = {
  React: { category: "frontend", role: "Interactive SPA & component architecture" },
  "Next.js": { category: "frontend", role: "SSR, App Router & full-stack web apps" },
  TypeScript: { category: "frontend", role: "End-to-end type-safe engineering" },
  JavaScript: { category: "frontend", role: "Async runtime & browser ecosystems" },
  "Tailwind CSS": { category: "frontend", role: "Rapid responsive design systems" },
  Redux: { category: "frontend", role: "Predictable client state management" },
  "Shadcn UI": { category: "frontend", role: "Accessible composable UI primitives" },
  Responsive: { category: "frontend", role: "Fluid multi-viewport UX engineering" },
  "Node.js": { category: "backend", role: "High-throughput event-driven APIs" },
  Express: { category: "backend", role: "Modular REST & middleware services" },
  PostgreSQL: { category: "backend", role: "Multi-tenant relational schemas & tuning" },
  MongoDB: { category: "backend", role: "Document modeling & indexed queries" },
  Prisma: { category: "backend", role: "Type-safe ORM & schema migrations" },
  MySQL: { category: "backend", role: "Structured transactional data stores" },
  MVC: { category: "backend", role: "Clean separation of domain layers" },
  Postman: { category: "backend", role: "API contract testing & automation" },
  Python: { category: "ai", role: "AI agents, automation & backend ML" },
  FastAPI: { category: "ai", role: "Async Python microservices & AI endpoints" },
  RAG: { category: "ai", role: "Grounded retrieval & LLM context pipelines" },
  "C++": { category: "ai", role: "Algorithms & performance-critical compute" },
  Microservices: { category: "ai", role: "Distributed fault-tolerant architecture" },
  Redis: { category: "ai", role: "Sub-ms caching, pub/sub & task queues" },
  Docker: { category: "cloud", role: "Reproducible containerized deployments" },
  AWS: { category: "cloud", role: "Scalable cloud compute & storage" },
  Git: { category: "cloud", role: "Clean branching & release workflows" },
  GitHub: { category: "cloud", role: "PR reviews & collaborative engineering" },
  "CI/CD": { category: "cloud", role: "Automated testing & zero-downtime pipelines" },
  Agile: { category: "cloud", role: "Iterative sprint delivery & shipping" },
};

const CATEGORY_TABS: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "All Nodes" },
  { id: "ai", label: "AI & Systems" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & DB" },
  { id: "cloud", label: "Cloud & Ops" },
];

const CATEGORY_COLORS: Record<Exclude<SkillCategory, "all">, string> = {
  ai: "#22d3ee",
  frontend: "#60a5fa",
  backend: "#34d399",
  cloud: "#a78bfa",
};

const HEMISPHERE_SEGMENTS: [number, number, number, number, number, number][] = [
  [14, 14, Math.PI / 2 - 0.5, 1, Math.PI / 2 - 0.5, 1],
  [14, 14, Math.PI * 1.5 - 0.5, 1, Math.PI / 2 - 0.5, 1],
  [14, 14, -0.5, 1, Math.PI / 2 - 0.5, 1],
  [14, 14, Math.PI - 0.5, 1, Math.PI / 2 - 0.5, 1],
];

type SharedGeometries = {
  baseSphere: THREE.SphereGeometry;
  hemispheres: THREE.SphereGeometry[];
};

const SKILL_BADGES: Record<string, string> = {
  Python: "PY",
  "C++": "C++",
  MySQL: "SQL",
  "CI/CD": "CI/CD",
  FastAPI: "API",
  Microservices: "μS",
  MVC: "MVC",
  Postman: "PM",
  RAG: "RAG",
  Redis: "RDS",
  Agile: "AGL",
  Redux: "RDX",
  "Shadcn UI": "UI",
  Responsive: "RWD",
};

function getBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 768) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

function getRadiusForBreakpoint(bp: Breakpoint): number {
  return bp === "mobile" ? 0.52 : bp === "tablet" ? 0.74 : 1.04;
}

function buildGrid(allSkills: Skill[], bp: Breakpoint): Ball[] {
  const radius = getRadiusForBreakpoint(bp);
  const cols = bp === "mobile" ? 4 : bp === "tablet" ? 5 : 7;
  const spacingX = radius * 2.25;
  const spacingY = radius * 2.65;

  return allSkills.map((_, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const totalRows = Math.ceil(allSkills.length / cols);
    const homeX = -((cols - 1) * spacingX) / 2 + col * spacingX;
    const homeY = ((totalRows - 1) * spacingY) / 2 - row * spacingY;
    return {
      id: index,
      x: homeX,
      y: homeY,
      z: 0,
      homeX,
      homeY,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      vz: (Math.random() - 0.5) * 0.04,
      r: radius,
      spinSpeed: Math.random() * 0.03,
      interacted: true,
    };
  });
}

function createBadgeTexture(name: string, accentColor: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 256, 256);

  ctx.strokeStyle = accentColor;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(128, 128, 86, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 1;
  const label = SKILL_BADGES[name] ?? name.slice(0, 3).toUpperCase();
  ctx.fillStyle = "#f0f9ff";
  ctx.font = `800 ${label.length > 3 ? 44 : 56}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 132);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function useSkillTexture(icon: string, name: string, accentColor: string): THREE.Texture | null {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    let loadedTexture: THREE.Texture | null = null;

    if (!icon) {
      const badgeTex = createBadgeTexture(name, accentColor);
      if (badgeTex) {
        loadedTexture = badgeTex;
        setTexture(badgeTex);
      }
      return () => {
        active = false;
        loadedTexture?.dispose();
      };
    }

    const loadDirect = (url: string) => {
      new THREE.TextureLoader().load(
        url,
        (loaded) => {
          if (!active) {
            loaded.dispose();
            return;
          }
          loaded.colorSpace = THREE.SRGBColorSpace;
          loaded.needsUpdate = true;
          loadedTexture = loaded;
          setTexture(loaded);
        },
        undefined,
        () => {
          if (active) setTexture(null);
        }
      );
    };

    fetch(icon)
      .then((res) => {
        if (!res.ok) throw new Error("SVG fetch failed");
        return res.text();
      })
      .then((svg) => {
        const patched = svg
          .replace(/width="[^"]*"/g, "")
          .replace(/height="[^"]*"/g, "")
          .replace("<svg ", '<svg width="256" height="256" ');
        const dataUrl = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(patched)))}`;
        loadDirect(dataUrl);
      })
      .catch(() => {
        if (active) setTexture(null);
      });

    return () => {
      active = false;
      loadedTexture?.dispose();
    };
  }, [icon, name, accentColor]);

  return texture;
}

function NeuralSynapseLinks({
  ballsRef,
  allSkills,
  activeCategory,
  breakpointRef,
}: {
  ballsRef: MutableRefObject<Ball[]>;
  allSkills: Skill[];
  activeCategory: SkillCategory;
  breakpointRef: MutableRefObject<Breakpoint>;
}) {
  const maxPairs = (allSkills.length * (allSkills.length - 1)) / 2;

  const { geometry, positions, colors } = useMemo(() => {
    const pos = new Float32Array(maxPairs * 6);
    const col = new Float32Array(maxPairs * 6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geo.setDrawRange(0, 0);
    return { geometry: geo, positions: pos, colors: col };
  }, [maxPairs]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    const balls = ballsRef.current;
    const bp = breakpointRef.current;
    const maxDist = bp === "mobile" ? 2.2 : bp === "tablet" ? 2.9 : 3.9;
    const maxDistSq = maxDist * maxDist;
    const t = state.clock.elapsedTime;

    let ptr = 0;
    let vertexCount = 0;

    for (let i = 0; i < balls.length; i++) {
      const a = balls[i];
      const catA = SKILL_META[allSkills[i].name]?.category ?? "ai";
      const matchA = activeCategory === "all" || catA === activeCategory;
      const ay = a.y + Math.sin(t * 1.5 + a.id) * 0.1;

      for (let j = i + 1; j < balls.length; j++) {
        const b = balls[j];
        const by = b.y + Math.sin(t * 1.5 + b.id) * 0.1;
        const dx = b.x - a.x;
        const dy = by - ay;
        const dz = b.z - a.z;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq) {
          const catB = SKILL_META[allSkills[j].name]?.category ?? "ai";
          const matchB = activeCategory === "all" || catB === activeCategory;
          const fade = 1 - Math.sqrt(distSq) / maxDist;
          const strength = matchA && matchB ? fade * 0.55 : fade * 0.12;

          positions[ptr] = a.x;
          positions[ptr + 1] = ay;
          positions[ptr + 2] = a.z;
          positions[ptr + 3] = b.x;
          positions[ptr + 4] = by;
          positions[ptr + 5] = b.z;

          // Cyan -> blue synapse tint
          colors[ptr] = 0.08 * strength;
          colors[ptr + 1] = 0.78 * strength;
          colors[ptr + 2] = 0.95 * strength;
          colors[ptr + 3] = 0.18 * strength;
          colors[ptr + 4] = 0.58 * strength;
          colors[ptr + 5] = 0.98 * strength;

          ptr += 6;
          vertexCount += 2;
        }
      }
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
    geometry.setDrawRange(0, vertexCount);
  });

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial vertexColors transparent opacity={0.85} depthWrite={false} />
    </lineSegments>
  );
}

function SkillBall({
  skill,
  index,
  radius,
  highlighted,
  dimmed,
  ballsRef,
  geometries,
  onHover,
}: {
  skill: Skill;
  index: number;
  radius: number;
  highlighted: boolean;
  dimmed: boolean;
  ballsRef: MutableRefObject<Ball[]>;
  geometries: SharedGeometries;
  onHover: (skillName: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meta = SKILL_META[skill.name] ?? { category: "ai", role: "Engineering stack" };
  const accentColor = CATEGORY_COLORS[meta.category];
  const texture = useSkillTexture(skill.icon, skill.name, accentColor);
  const hasIcon = Boolean(skill.icon);

  useFrame((state, delta) => {
    const currentBall = ballsRef.current[index];
    if (!groupRef.current || !currentBall) return;

    const dt = Math.min(delta, 0.05) * 60;
    const targetZ = highlighted ? currentBall.z + 1.1 : dimmed ? currentBall.z - 0.8 : currentBall.z;

    groupRef.current.position.set(
      currentBall.x,
      currentBall.y + Math.sin(state.clock.elapsedTime * 1.5 + currentBall.id) * 0.1,
      THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1)
    );

    if (currentBall.interacted) {
      groupRef.current.rotation.x += currentBall.vy * 0.12 * dt;
      groupRef.current.rotation.y += currentBall.vx * 0.12 * dt;
    } else {
      groupRef.current.rotation.set(0, 0, 0);
    }

    if (currentBall.spinSpeed > 0.001) {
      groupRef.current.rotation.z += currentBall.spinSpeed * dt;
      currentBall.spinSpeed *= Math.pow(0.95, dt);
    }
  });

  const displayScale = highlighted ? radius * 1.12 : dimmed ? radius * 0.86 : radius;

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(skill.name);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        onHover(skill.name);
        const currentBall = ballsRef.current[index];
        if (!currentBall) return;
        currentBall.interacted = true;
        currentBall.spinSpeed = 0.42;
        currentBall.vz = (Math.random() - 0.5) * 0.45;
        currentBall.vx += (Math.random() - 0.5) * 0.5;
        currentBall.vy += (Math.random() - 0.5) * 0.5;
      }}
    >
      <mesh geometry={geometries.baseSphere} scale={displayScale}>
        <meshStandardMaterial
          color={hasIcon ? (dimmed ? "#52525b" : "#e5e7eb") : dimmed ? "#0f172a" : "#0f1e3a"}
          emissive={highlighted ? accentColor : "#000000"}
          emissiveIntensity={highlighted ? 0.25 : 0}
          metalness={hasIcon ? 0.05 : 0.35}
          roughness={hasIcon ? 0.28 : 0.32}
        />
      </mesh>

      {texture &&
        geometries.hemispheres.map((geo, i) => (
          <mesh key={`${skill.name}-seg-${i}`} geometry={geo} scale={displayScale}>
            <meshStandardMaterial
              map={texture}
              transparent
              opacity={dimmed ? 0.32 : 1}
              depthWrite={false}
              roughness={0.3}
              metalness={0.1}
              color="#ffffff"
            />
          </mesh>
        ))}

      <Html
        position={[0, -(displayScale + 0.34), 0]}
        center
        distanceFactor={10}
        zIndexRange={[0, 10]}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            background: highlighted ? "rgba(8, 51, 68, 0.94)" : "rgba(9, 9, 11, 0.92)",
            border: `1px solid ${highlighted ? accentColor : "rgba(6,182,212,0.32)"}`,
            borderRadius: "6px",
            padding: "2px 7px",
            color: dimmed ? "#71717a" : "#f4f4f5",
            fontSize: "9px",
            fontFamily: "var(--font-body), sans-serif",
            fontWeight: 600,
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
            userSelect: "none",
            opacity: dimmed ? 0.45 : 1,
            transition: "opacity 150ms ease, border-color 150ms ease",
          }}
        >
          {skill.name}
        </div>
      </Html>
    </group>
  );
}

function SkillsPhysics({
  allSkills,
  activeCategory,
  mode,
  pulseTick,
  onHover,
}: {
  allSkills: Skill[];
  activeCategory: SkillCategory;
  mode: PhysicsMode;
  pulseTick: number;
  onHover: (skillName: string | null) => void;
}) {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(() => getBreakpoint());
  const ballsRef = useRef<Ball[]>(buildGrid(allSkills, breakpoint));
  const breakpointRef = useRef<Breakpoint>(breakpoint);
  const modeRef = useRef<PhysicsMode>(mode);
  modeRef.current = mode;

  const geometries = useMemo<SharedGeometries>(() => {
    return {
      baseSphere: new THREE.SphereGeometry(1, 24, 24),
      hemispheres: HEMISPHERE_SEGMENTS.map(
        (seg) => new THREE.SphereGeometry(1.01, seg[0], seg[1], seg[2], seg[3], seg[4], seg[5])
      ),
    };
  }, []);

  useEffect(() => {
    return () => {
      geometries.baseSphere.dispose();
      geometries.hemispheres.forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Trigger radial AI pulse shockwave whenever user clicks "AI Pulse"
  useEffect(() => {
    if (pulseTick === 0) return;
    const balls = ballsRef.current;
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      const len = Math.hypot(b.x, b.y) || 1;
      b.vx += (b.x / len) * 0.28 + (Math.random() - 0.5) * 0.16;
      b.vy += (b.y / len) * 0.28 + (Math.random() - 0.5) * 0.16;
      b.vz += (Math.random() - 0.5) * 0.24;
      b.spinSpeed = 0.35;
      b.interacted = true;
    }
  }, [pulseTick]);

  useEffect(() => {
    const onResize = () => {
      const nextBp = getBreakpoint();
      if (nextBp !== breakpointRef.current) {
        breakpointRef.current = nextBp;
        ballsRef.current = buildGrid(allSkills, nextBp);
        setBreakpoint(nextBp);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [allSkills]);

  useFrame(({ viewport, pointer }, delta) => {
    const dt = Math.min(delta, 0.05) * 60;
    const balls = ballsRef.current;
    const mx = pointer.x * (viewport.width / 2);
    const my = pointer.y * (viewport.height / 2);
    const isActive = Math.abs(pointer.x) > 0.01 || Math.abs(pointer.y) > 0.01;

    const bp = breakpointRef.current;
    const mobile = bp === "mobile";
    const tablet = bp === "tablet";
    const attractRadius = mobile ? 2.4 : tablet ? 3.5 : 5.2;
    const isGrid = modeRef.current === "grid";
    const damping = Math.pow(isGrid ? 0.88 : isActive ? 0.97 : 0.992, dt);
    const boundsX = viewport.width / 2 - (mobile ? 0.7 : tablet ? 0.9 : 1.2);
    const boundsY = viewport.height / 2 - (mobile ? 1.1 : tablet ? 1.0 : 1.2);

    for (let i = 0; i < balls.length; i++) {
      const ball = balls[i];

      if (isGrid) {
        // Spring cleanly to home matrix position
        ball.vx += (ball.homeX - ball.x) * 0.018 * dt;
        ball.vy += (ball.homeY - ball.y) * 0.018 * dt;
        ball.vz += -ball.z * 0.04 * dt;
      } else {
        // Gentle orbital swirl + center pull
        ball.vx += (-ball.x * 0.00045 - ball.y * 0.00028) * dt;
        ball.vy += (-ball.y * 0.00045 + ball.x * 0.00028) * dt;
        ball.vz += -ball.z * 0.01 * dt;
      }

      if (isActive) {
        const dx = ball.x - mx;
        const dy = ball.y - my;
        const distSq = dx * dx + dy * dy;
        if (distSq < attractRadius * attractRadius && distSq > 0) {
          const dist = Math.sqrt(distSq);
          ball.interacted = true;
          const force = (attractRadius - dist) * (isGrid ? 0.012 : 0.02) * dt;
          ball.vx += (dx / dist) * force;
          ball.vy += (dy / dist) * force;
        }
      }

      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.z += ball.vz * dt;
      ball.vx *= damping;
      ball.vy *= damping;
      ball.vz *= damping;

      if (ball.x > boundsX) {
        ball.x = boundsX;
        ball.vx *= -0.85;
      } else if (ball.x < -boundsX) {
        ball.x = -boundsX;
        ball.vx *= -0.85;
      }
      if (ball.y > boundsY) {
        ball.y = boundsY;
        ball.vy *= -0.85;
      } else if (ball.y < -boundsY) {
        ball.y = -boundsY;
        ball.vy *= -0.85;
      }
      if (ball.z > 2) {
        ball.z = 2;
        ball.vz *= -0.8;
      } else if (ball.z < -2) {
        ball.z = -2;
        ball.vz *= -0.8;
      }
    }

    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i];
        const b = balls[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const distSq = dx * dx + dy * dy + dz * dz;
        const minDist = a.r + b.r;

        if (distSq < minDist * minDist && distSq > 0) {
          const dist = Math.sqrt(distSq);
          if (a.interacted || b.interacted) {
            a.interacted = true;
            b.interacted = true;
          }
          const overlap = (minDist - dist) * 0.05 * dt;
          const nx = dx / dist;
          const ny = dy / dist;
          const nz = dz / dist;
          a.vx -= nx * overlap;
          a.vy -= ny * overlap;
          a.vz -= nz * overlap;
          b.vx += nx * overlap;
          b.vy += ny * overlap;
          b.vz += nz * overlap;
        }
      }
    }
  });

  const radius = getRadiusForBreakpoint(breakpoint);

  return (
    <>
      <ambientLight intensity={2} />
      <directionalLight position={[5, 10, 7]} intensity={1.5} />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} />
      <pointLight position={[0, 0, 10]} intensity={0.8} />
      <NeuralSynapseLinks
        ballsRef={ballsRef}
        allSkills={allSkills}
        activeCategory={activeCategory}
        breakpointRef={breakpointRef}
      />
      {allSkills.map((skill, index) => {
        const cat = SKILL_META[skill.name]?.category ?? "ai";
        const highlighted = activeCategory !== "all" && cat === activeCategory;
        const dimmed = activeCategory !== "all" && cat !== activeCategory;
        return (
          <SkillBall
            key={skill.name}
            skill={skill}
            index={index}
            radius={radius}
            highlighted={highlighted}
            dimmed={dimmed}
            ballsRef={ballsRef}
            geometries={geometries}
            onHover={onHover}
          />
        );
      })}
    </>
  );
}

export function SkillsScene() {
  const [everVisible, setEverVisible] = useState(false);
  const [inView, setInView] = useState(false);
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");
  const [mode, setMode] = useState<PhysicsMode>("orbit");
  const [pulseTick, setPulseTick] = useState(0);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef<string | null>(null);
  const allSkills = useMemo(() => skills, []);

  const handleHover = useCallback((name: string | null) => {
    if (hoveredRef.current !== name) {
      hoveredRef.current = name;
      setHoveredName(name);
    }
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setEverVisible(true);
        }
      },
      { threshold: 0, rootMargin: "250px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeMeta = hoveredName ? SKILL_META[hoveredName] : null;

  return (
    <div className="flex w-full flex-col gap-4">
      {/* AI Matrix Control Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-3 sm:flex-row sm:items-center sm:px-4">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                  active
                    ? "border border-cyan-400/50 bg-cyan-500/15 text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.18)]"
                    : "border border-white/[0.06] bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Physics Mode & Pulse Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("orbit")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              mode === "orbit"
                ? "border-cyan-400/40 bg-cyan-950/40 text-cyan-300"
                : "border-white/[0.06] bg-zinc-950/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Orbit className="h-3.5 w-3.5" />
            Orbit
          </button>
          <button
            type="button"
            onClick={() => setMode("grid")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              mode === "grid"
                ? "border-cyan-400/40 bg-cyan-950/40 text-cyan-300"
                : "border-white/[0.06] bg-zinc-950/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            Align
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("orbit");
              setPulseTick((c) => c + 1);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300 transition-all hover:bg-emerald-500/20 active:scale-95"
          >
            <Zap className="h-3.5 w-3.5" />
            AI Pulse
          </button>
        </div>
      </div>

      {/* 3D Neural Skill Arena */}
      <div
        ref={containerRef}
        className="relative flex h-[48rem] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)] sm:rounded-3xl md:h-[42rem] lg:h-[46rem]"
      >
        {/* Lightweight AI neural core radial glow & grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.11) 0%, rgba(59, 130, 246, 0.04) 42%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.08) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(circle at 50% 50%, black 25%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 25%, transparent 80%)",
          }}
        />

        {/* Subtle HUD corner ticks */}
        <span className="pointer-events-none absolute left-4 top-4 z-10 h-4 w-4 border-l-2 border-t-2 border-cyan-400/40" />
        <span className="pointer-events-none absolute right-4 top-4 z-10 h-4 w-4 border-r-2 border-t-2 border-cyan-400/40" />
        <span className="pointer-events-none absolute bottom-4 left-4 z-10 h-4 w-4 border-b-2 border-l-2 border-cyan-400/40" />
        <span className="pointer-events-none absolute bottom-4 right-4 z-10 h-4 w-4 border-b-2 border-r-2 border-cyan-400/40" />

        {/* Top-left live telemetry chip */}
        <div className="pointer-events-none absolute left-5 top-5 z-10 hidden items-center gap-2 rounded-full border border-white/[0.08] bg-zinc-950/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400 sm:inline-flex">
          <Cpu className="h-3 w-3 text-cyan-400" />
          <span>Neural Matrix {"//"} {allSkills.length} Nodes</span>
        </div>

        {everVisible ? (
          <Canvas
            className="relative z-[5]"
            frameloop={inView ? "always" : "never"}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 40], fov: 20 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <SkillsPhysics
              allSkills={allSkills}
              activeCategory={activeCategory}
              mode={mode}
              pulseTick={pulseTick}
              onHover={handleHover}
            />
          </Canvas>
        ) : (
          <div className="h-full w-full bg-zinc-950" />
        )}

        {/* Bottom Live Node Inspector */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-center">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/10 bg-zinc-950/90 px-4 py-1.5 font-mono text-[11px] text-zinc-300 shadow-lg">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            {hoveredName && activeMeta ? (
              <span className="truncate">
                <strong className="text-cyan-300">{hoveredName}</strong>
                <span className="mx-2 text-zinc-600">{"//"}</span>
                <span className="text-zinc-300">{activeMeta.role}</span>
              </span>
            ) : (
              <span className="truncate text-zinc-400">
                Hover or click any node to inspect • Drag cursor to scatter synapses
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
