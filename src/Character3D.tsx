import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = `${import.meta.env.BASE_URL}models/miss-minutes.glb`;

// Pointer position across the whole window, normalised to -1..1.
const pointer = { x: 0, y: 0 };

const damp = THREE.MathUtils.damp;

type ArmRig = {
  upper: THREE.Bone;
  fore: THREE.Bone | null;
  upperBase: THREE.Quaternion;
  foreBase: THREE.Quaternion | null;
  side: number; // +1 when the arm extends towards +x in model space
  angle: number;
  bend: number;
};

const Z = new THREE.Vector3(0, 0, 1);
const qRoot = new THREE.Quaternion();
const qParent = new THREE.Quaternion();
const qRot = new THREE.Quaternion();
const tmpV = new THREE.Vector3();
const rootPos = new THREE.Vector3();

/* Rotate a bone about an axis expressed in the model's own space,
   so poses stay correct regardless of how the armature is oriented. */
function rotateInModelSpace(
  root: THREE.Object3D,
  bone: THREE.Bone,
  base: THREE.Quaternion,
  axis: THREE.Vector3,
  angle: number,
) {
  bone.quaternion.copy(base);
  root.getWorldQuaternion(qRoot).invert();
  bone.parent!.getWorldQuaternion(qParent).premultiply(qRoot); // parent relative to root
  qRot.setFromAxisAngle(axis, angle);
  // delta = P^-1 * R * P
  const delta = qParent.clone().invert().multiply(qRot).multiply(qParent);
  bone.quaternion.premultiply(delta);
}

function MissMinutes({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<THREE.Group>(null);
  const jumpStart = useRef(-10);
  const jumpRequested = useRef(false);
  const baseYaw = useRef(0);

  const arms = useMemo(() => {
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const m = o as THREE.SkinnedMesh;
        m.frustumCulled = false;
        m.castShadow = true;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat && "roughness" in mat) {
          mat.roughness = 0.42;
          mat.metalness = 0.05;
        }
      }
    });
    scene.updateMatrixWorld(true);
    scene.getWorldPosition(rootPos);
    const rig = (suffix: "L" | "R"): ArmRig | null => {
      const upper = scene.getObjectByName(`upper_arm${suffix}`) as THREE.Bone | undefined;
      const hand = scene.getObjectByName(`hand${suffix}`);
      if (!upper || !hand || !upper.parent) return null;
      const fore = (scene.getObjectByName(`forearm${suffix}`) as THREE.Bone | undefined) ?? null;
      hand.getWorldPosition(tmpV).sub(rootPos);
      return {
        upper,
        fore,
        upperBase: upper.quaternion.clone(),
        foreBase: fore ? fore.quaternion.clone() : null,
        side: Math.sign(tmpV.x) || 1,
        angle: 0,
        bend: 0,
      };
    };
    return [rig("L"), rig("R")].filter(Boolean) as ArmRig[];
  }, [scene]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const motion = reduced ? 0.25 : 1;

    // Hop and spin when clicked.
    if (jumpRequested.current) {
      jumpRequested.current = false;
      if (t - jumpStart.current > 0.95) jumpStart.current = t;
    }
    const jp = Math.min((t - jumpStart.current) / 0.95, 1);
    const jumping = jp < 1;
    const hop = jumping ? Math.sin(Math.PI * jp) * 0.75 : 0;
    const spin = jumping ? (1 - Math.pow(1 - jp, 3)) * Math.PI * 2 : 0;

    g.position.y = -1.5 + Math.sin(t * 1.7) * 0.07 * motion + hop;
    baseYaw.current = damp(baseYaw.current, pointer.x * 0.55, 4, dt);
    g.rotation.y = baseYaw.current + spin;
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.16, 4, dt);
    g.rotation.z = Math.sin(t * 0.9) * 0.035 * motion;
    const squash = jumping
      ? 1 + Math.sin(Math.PI * 2 * jp) * 0.05
      : 1 + Math.sin(t * 3.4) * 0.008 * motion;
    g.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));

    // Arms: one relaxed and swinging, the other waving every few seconds.
    const cycle = t % 7;
    const waving = !reduced && cycle < 2.6;
    arms.forEach((arm, i) => {
      const isWaver = i === arms.length - 1;
      let target = -1.12 + Math.sin(t * 1.7 + i) * 0.06 * motion; // lowered from T-pose
      let bend = Math.sin(t * 1.7 + i * 2) * 0.12 * motion;
      if (isWaver && waving) {
        target = 0.95;
        bend = 0.35 + Math.sin(t * 10) * 0.5;
      }
      if (jumping) {
        target = 1.1;
        bend = 0.2;
      }
      arm.angle = damp(arm.angle, target, 7, dt);
      arm.bend = damp(arm.bend, bend, 12, dt);
      rotateInModelSpace(scene, arm.upper, arm.upperBase, Z, arm.angle * arm.side);
      if (arm.fore && arm.foreBase)
        rotateInModelSpace(scene, arm.fore, arm.foreBase, Z, arm.bend * arm.side);
    });
  });

  return (
    <group
      ref={group}
      position={[0, -1.5, 0]}
      onClick={(e) => {
        e.stopPropagation();
        jumpRequested.current = true;
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

export default function Character3D() {
  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <Canvas
      className="s-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0.15, 7.6], fov: 34 }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.NeutralToneMapping }}
      aria-label="Interactive 3D Miss Minutes character. Click to make her jump."
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 6]} intensity={1.7} />
      <pointLight position={[-4, 1.5, 2]} intensity={8} color="#ffc08a" />
      <pointLight position={[4, 2, -3]} intensity={14} color="#ffd9b0" />
      <Suspense fallback={null}>
        <MissMinutes reduced={reduced} />
        <Environment resolution={128}>
          <Lightformer intensity={2.2} position={[0, 4, 5]} scale={[8, 4, 1]} />
          <Lightformer intensity={1.4} color="#ff9a4d" position={[-5, 0, 2]} scale={[2, 6, 1]} />
          <Lightformer intensity={1} position={[5, 1, -2]} scale={[3, 6, 1]} />
        </Environment>
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.38}
          scale={7}
          blur={2.6}
          far={3}
          color={"#3a1a06"}
        />
      </Suspense>
    </Canvas>
  );
}
