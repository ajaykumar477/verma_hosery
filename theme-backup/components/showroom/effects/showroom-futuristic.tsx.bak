import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { AdditiveBlending, DoubleSide, Group, Mesh, Points, Vector3 } from "three";

type Props = {
  progress: MutableRefObject<number>;
  reducedMotion: boolean;
  poseAt: (progress: number, position: Vector3) => number;
  entryStart: number;
  entryEnd: number;
};

const LIME = "#c9ef83";
const CYAN = "#6fe8ff";
const COUNT = 700;

const glow = { transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, toneMapped: false } as const;

// Repeatable pseudo-random numbers, so particles stay put between renders
const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

export function FuturisticFx({ progress, reducedMotion, poseAt, entryStart, entryEnd }: Props) {
  const follow = useRef<Group>(null);
  const spinner = useRef<Group>(null);
  const scan = useRef<Mesh>(null);
  const dust = useRef<Points>(null);

  const positions = useMemo(() => {
    const data = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i += 1) {
      data[i * 3] = (noise(i + 1) - 0.5) * 18;
      data[i * 3 + 1] = noise(i + 1001) * 6;
      data[i * 3 + 2] = noise(i + 2001) * 20 - 7;
    }
    return data;
  }, []);

  useFrame(({ clock }) => {
    const p = reducedMotion ? 0 : progress.current;
    const time = reducedMotion ? 0 : clock.elapsedTime;
    if (follow.current) poseAt(p, follow.current.position);
    if (spinner.current) {
      spinner.current.rotation.y = time * 0.6;
      spinner.current.scale.setScalar(1 + Math.sin(time * 2) * 0.04);
    }
    if (scan.current) {
      const entering = p > entryStart && p < entryEnd;
      scan.current.visible = entering && !reducedMotion;
      scan.current.position.y = (time * 1.1) % 2;
    }
    if (dust.current) {
      dust.current.position.y = Math.sin(time * 0.35) * 0.18;
      dust.current.position.x = Math.sin(time * 0.12) * 0.3;
    }
  });

  return (
    <>
      <group ref={follow}>
        <group ref={spinner} position={[0, 0.03, 0]}>
          {[0.62, 0.86, 1.14].map((radius, index) => (
            <mesh key={radius} rotation={[-Math.PI / 2, 0, index * 2.1]}>
              <ringGeometry args={[radius, radius + 0.018, 96, 1, 0, Math.PI * (2 - index * 0.55)]} />
              <meshBasicMaterial {...glow} color={index === 1 ? CYAN : LIME} opacity={0.85 - index * 0.2} />
            </mesh>
          ))}
        </group>
        <mesh ref={scan} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
          <ringGeometry args={[0.55, 0.6, 96]} />
          <meshBasicMaterial {...glow} color={CYAN} opacity={0.75} />
        </mesh>
        <pointLight position={[-1.2, 1.6, 0.6]} color={LIME} intensity={5} distance={5} />
        <pointLight position={[1.3, 1.2, -0.6]} color={CYAN} intensity={6} distance={5} />
      </group>
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial {...glow} color={LIME} size={0.035} opacity={0.7} fog={false} />
      </points>
    </>
  );
}

// Stops drawing when the 3D stage is scrolled out of view, keeping the rest of the page smooth
export function PauseOffscreen() {
  const gl = useThree((state) => state.gl);
  const setFrameloop = useThree((state) => state.setFrameloop);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setFrameloop(entry.isIntersecting ? "always" : "never"));
    observer.observe(gl.domElement);
    return () => observer.disconnect();
  }, [gl, setFrameloop]);
  return null;
}

export const futuristicStageCss = `
.vh-journey .vh-stage { background: #0a1512; }
.vh-journey .vh-stage .vh-stage__fallback { background: radial-gradient(ellipse at 70% 45%, #1e3d2c, #0a1512 65%); }
.vh-journey .vh-stage .vh-stage__shade { background: linear-gradient(90deg, rgba(4,10,8,.55), transparent 55%), linear-gradient(0deg, rgba(4,10,8,.5), transparent 30%); }
.vh-journey .vh-stage .vh-stage__story { border: 1px solid rgba(201,239,131,.28); border-left: 2px solid #c9ef83; border-radius: 18px; background: rgba(10,22,18,.72); color: #f2f7ee; box-shadow: 0 0 50px rgba(111,232,255,.12), 0 24px 60px rgba(0,0,0,.45); backdrop-filter: blur(18px); }
.vh-journey .vh-stage .vh-stage__story em, .vh-journey .vh-stage .vh-stage__caption strong { color: #c9ef83; }
.vh-journey .vh-stage .vh-eyebrow, .vh-journey .vh-stage .vh-chapter__copy, .vh-journey .vh-stage .vh-chapter__index { color: #b9c8bd; }
.vh-journey .vh-stage .vh-stage__topline, .vh-journey .vh-stage .vh-stage__topline span, .vh-journey .vh-stage .vh-stage__caption, .vh-journey .vh-stage .vh-stage__caption span, .vh-journey .vh-stage .vh-stage__side-note { color: #d5e2d8; }
.vh-journey .vh-stage .vh-stage__progress { background: rgba(255,255,255,.2); }
.vh-journey .vh-stage .vh-stage__progress span { background: linear-gradient(90deg, #6fe8ff, #c9ef83); }
.vh-journey .vh-stage .vh-button { border-color: #c9ef83; border-radius: 999px; background: #c9ef83; color: #10241a; box-shadow: 0 0 24px rgba(201,239,131,.35); }
`;