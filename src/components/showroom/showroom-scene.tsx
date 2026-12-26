"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { clone as cloneSkeleton } from "three/addons/utils/SkeletonUtils.js";
import {
  ACESFilmicToneMapping,
  AnimationAction,
  AnimationClip,
  AnimationLoader,
  Box3,
  DataTexture,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  LoopRepeat,
  LoopOnce,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NoToneMapping,
  Object3D,
  PerspectiveCamera,
  RepeatWrapping,
  RGBAFormat,
  SRGBColorSpace,
  UnsignedByteType,
  Vector3,
} from "three";
import { showroomEffectConfig } from "./effects/showroom-effect-config";
import { ShowroomDepthFog, ShowroomSoftboxLighting } from "./effects/showroom-effects";
import { FuturisticFx, futuristicStageCss, PauseOffscreen } from "./effects/showroom-futuristic";

type SceneMotionProps = {
  progress: MutableRefObject<number>;
  reducedMotion: boolean;
};

export type CharacterAnimationName =
  | "start-walking"
  | "opening"
  | "walking"
  | "left-turn"
  | "right-turn"
  | "walking-left-turn"
  | "cheering"
  | "walking-turn-180";

type ShowroomSceneProps = SceneMotionProps & { animation: CharacterAnimationName };

const animationFiles: Record<CharacterAnimationName, string> = {
  "start-walking": "/models/character-animations/start-walking.fbx",
  opening: "/models/character-animations/opening.fbx",
  walking: "/models/character-animations/walking.fbx",
  "left-turn": "/models/character-animations/left-turn.fbx",
  "right-turn": "/models/character-animations/right-turn.fbx",
  "walking-left-turn": "/models/character-animations/walking-left-turn.fbx",
  cheering: "/models/character-animations/cheering.fbx",
  "walking-turn-180": "/models/character-animations/walking-turn-180.fbx",
};

const animationRigFile = animationFiles["start-walking"];
const animationClipsFile = "/models/character-animations.json";
const shutterOpeningStartsAt = 0.09;
const shutterOpeningDuration = 0.11;
const characterEntryBuffer = 0.01;
const characterEntryStartsAt = shutterOpeningStartsAt + shutterOpeningDuration + characterEntryBuffer;
const characterEntryDuration = 0.18;
const characterEntryCompletesAt = characterEntryStartsAt + characterEntryDuration;
const shutterClosingStartsAt = 0.97;
const shutterClosingDuration = 1 - shutterClosingStartsAt;
const baseCameraFov = 38;

const characterRoute: Array<{
  at: number;
  position: [number, number, number];
  rotation: number;
}> = [
  { at: 0, position: [-1.4, 0.02, 11.2], rotation: Math.PI },
  { at: shutterOpeningStartsAt, position: [-0.8, 0.02, 8.35], rotation: Math.PI },
  { at: characterEntryStartsAt, position: [-0.8, 0.02, 8.35], rotation: Math.PI },
  { at: characterEntryCompletesAt, position: [1.1, 0.02, 0.7], rotation: Math.PI * 0.72 },
  { at: 0.52, position: [-1.0, 0.02, 0.2], rotation: -Math.PI * 0.45 },
  { at: 0.63, position: [0, 0.02, -1.2], rotation: 0 },
  { at: 0.72, position: [0.1, 0.02, -2.5], rotation: 0 },
  { at: 0.79, position: [0.8, 0.02, -3.4], rotation: Math.PI * 0.55 },
  { at: 0.83, position: [0.8, 0.02, -0.8], rotation: Math.PI },
  { at: 0.89, position: [-0.8, 0.02, 6.8], rotation: Math.PI },
  { at: 1, position: [-2.4, 0.02, 11.7], rotation: Math.PI },
];

type FabricTextures = {
  bumpMap: DataTexture;
  colorMap: DataTexture;
  roughnessMap: DataTexture;
};

type ShutterSlatMotion = {
  object: Object3D;
  position: Vector3;
  scale: Vector3;
};

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function characterPoseAt(progress: number, position: Vector3) {
  const value = Math.max(0, Math.min(1, progress));
  const index = characterRoute.findIndex((stop, stopIndex) =>
    !characterRoute[stopIndex + 1] || value < characterRoute[stopIndex + 1].at,
  );
  const stop = characterRoute[Math.max(0, index)];
  const next = characterRoute[Math.min(characterRoute.length - 1, index + 1)];
  const span = next.at - stop.at;
  const travel = smoothstep(span > 0 ? (value - stop.at) / span : 0);
  const turn = Math.atan2(Math.sin(next.rotation - stop.rotation), Math.cos(next.rotation - stop.rotation));

  position.set(
    stop.position[0] + (next.position[0] - stop.position[0]) * travel,
    stop.position[1] + (next.position[1] - stop.position[1]) * travel,
    stop.position[2] + (next.position[2] - stop.position[2]) * travel,
  );
  return stop.rotation + turn * travel;
}

function shutterOpeningAt(progress: number) {
  const open = smoothstep((progress - shutterOpeningStartsAt) / shutterOpeningDuration);
  const close = 1 - smoothstep((progress - shutterClosingStartsAt) / shutterClosingDuration);
  return open * close;
}

function keepAnimationInPlace(clip: AnimationClip, suppressRootTurn: boolean) {
  const inPlaceClip = clip.clone();
  const rootPosition = inPlaceClip.tracks.find((track) =>
    /hips\.position$/i.test(track.name),
  );
  if (rootPosition && rootPosition.getValueSize() >= 3) {
    const values = rootPosition.values;
    const valueSize = rootPosition.getValueSize();
    const initialX = values[0];
    const initialZ = values[2];
    for (let i = 0; i < values.length; i += valueSize) {
      values[i] = initialX;
      values[i + 2] = initialZ;
    }
  }

  if (suppressRootTurn) {
    const rootRotation = inPlaceClip.tracks.find((track) =>
      /hips\.quaternion$/i.test(track.name),
    );
    if (rootRotation && rootRotation.getValueSize() === 4) {
      const values = rootRotation.values;
      const [x, y, z, w] = values;
      for (let i = 0; i < values.length; i += 4) {
        values[i] = x;
        values[i + 1] = y;
        values[i + 2] = z;
        values[i + 3] = w;
      }
    }
  }
  return inPlaceClip;
}

function transitionAnimationAction(
  action: AnimationAction,
  previous: AnimationAction | null,
  loops: boolean,
) {
  action.reset();
  action.setLoop(loops ? LoopRepeat : LoopOnce, loops ? Infinity : 1);
  action.clampWhenFinished = !loops;
  action.setEffectiveWeight(1);
  action.play();
  const canCrossfade = previous && previous !== action && previous.isRunning();
  if (previous && previous !== action && !canCrossfade) {
    previous.stop();
  }
  if (canCrossfade) {
    action.crossFadeFrom(previous, 0.24, true);
  } else {
    action.fadeIn(0.18);
  }
}

function createFabricTextures(): FabricTextures {
  const { proceduralNoise, roughnessVariation } = showroomEffectConfig;
  const resolution = proceduralNoise.resolution;
  const weavePeriod = proceduralNoise.weavePeriod;
  const colorPixels = new Uint8Array(resolution * resolution * 4);
  const bumpPixels = new Uint8Array(resolution * resolution * 4);
  const roughnessPixels = new Uint8Array(resolution * resolution * 4);
  const clampByte = (value: number) => Math.max(0, Math.min(255, value));

  for (let y = 0; y < resolution; y += 1) {
    for (let x = 0; x < resolution; x += 1) {
      const warp = proceduralNoise.enabled
        ? Math.pow(Math.max(0, Math.cos(((x % weavePeriod) / weavePeriod) * Math.PI * 2)), 4)
        : 0;
      const weft = proceduralNoise.enabled
        ? Math.pow(Math.max(0, Math.cos(((y % weavePeriod) / weavePeriod) * Math.PI * 2)), 4)
        : 0;
      const crossoverCell = (Math.floor(x / weavePeriod) + Math.floor(y / weavePeriod)) % 2 === 0;
      const crossover = proceduralNoise.enabled ? (crossoverCell ? 1 : -1) : 0;
      const fiberVariation = proceduralNoise.enabled
        ? Math.sin(x * 2.37 + y * 0.61) * proceduralNoise.fiberAmplitude * 0.57 +
          Math.sin(y * 1.83 - x * 0.43) * proceduralNoise.fiberAmplitude * 0.43
        : 0;
      const height = clampByte(128 + warp * 18 + weft * 18 + crossover * 4 + fiberVariation);
      const shade = clampByte(
        238 +
          warp * proceduralNoise.colorAmplitude +
          weft * proceduralNoise.colorAmplitude +
          crossover * 3 +
          fiberVariation * 0.45,
      );
      const roughness = roughnessVariation.enabled
        ? clampByte(
            roughnessVariation.base +
              (warp + weft) * roughnessVariation.amplitude * 0.35 +
              crossover * 1.5 +
              fiberVariation * 0.3,
          )
        : 255;
      const offset = (y * resolution + x) * 4;

      colorPixels[offset] = Math.min(255, shade + 2);
      colorPixels[offset + 1] = shade;
      colorPixels[offset + 2] = Math.max(0, shade - 2);
      colorPixels[offset + 3] = 255;
      bumpPixels[offset] = height;
      bumpPixels[offset + 1] = height;
      bumpPixels[offset + 2] = height;
      bumpPixels[offset + 3] = 255;
      roughnessPixels[offset] = roughness;
      roughnessPixels[offset + 1] = roughness;
      roughnessPixels[offset + 2] = roughness;
      roughnessPixels[offset + 3] = 255;
    }
  }

  const finishTexture = (pixels: Uint8Array) => {
    const texture = new DataTexture(pixels, resolution, resolution, RGBAFormat, UnsignedByteType);
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(proceduralNoise.repeat, proceduralNoise.repeat);
    texture.magFilter = LinearFilter;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
    return texture;
  };
  const colorMap = finishTexture(colorPixels);
  colorMap.colorSpace = SRGBColorSpace;

  return {
    colorMap,
    bumpMap: finishTexture(bumpPixels),
    roughnessMap: finishTexture(roughnessPixels),
  };
}

function textileMaterial(source: MeshStandardMaterial, fabricTextures: FabricTextures) {
  const effects = showroomEffectConfig;
  const material = new MeshPhysicalMaterial({
    color: source.color.clone(),
    map: source.map ?? (effects.proceduralNoise.enabled ? fabricTextures.colorMap : null),
    roughness: Math.max(0.88, source.roughness),
    metalness: 0,
    side: source.side,
    transparent: source.transparent,
    opacity: source.opacity,
    alphaMap: source.alphaMap,
    alphaTest: source.alphaTest,
    vertexColors: source.vertexColors,
    emissive: source.emissive.clone(),
  });
  material.name = source.name;
  if (effects.bumpMapping.enabled) {
    material.bumpMap = fabricTextures.bumpMap;
    material.bumpScale = effects.bumpMapping.scale;
  }
  if (effects.roughnessVariation.enabled) {
    material.roughnessMap = fabricTextures.roughnessMap;
  }
  material.sheen = 0.32;
  material.sheenColor = source.color.clone().multiplyScalar(0.72);
  material.sheenRoughness = 0.92;
  material.depthWrite = source.depthWrite;
  return material;
}

function CameraJourney({ progress, reducedMotion }: SceneMotionProps) {
  const { camera, size } = useThree();
  const position = useMemo(() => new Vector3(), []);
  const target = useMemo(() => new Vector3(), []);
  const characterPosition = useMemo(() => new Vector3(), []);
  const smoothedTarget = useMemo(() => new Vector3(0, 2.45, 1), []);
  const cameraInitialized = useRef(false);

  useFrame(({ pointer }, delta) => {
    const p = reducedMotion ? 0 : progress.current;
    const aspect = size.width / Math.max(size.height, 1);
    const portraitAmount = Math.max(0, Math.min(1, (1.2 - aspect) / 0.74));
    const outsideShot = 1 - smoothstep((p - shutterOpeningStartsAt) / shutterOpeningDuration);
    const bannerFocus = portraitAmount * outsideShot;
    const cameraFov = baseCameraFov + portraitAmount * (12 + outsideShot * 8);
    if (camera instanceof PerspectiveCamera && Math.abs(camera.fov - cameraFov) > 0.01) {
      const focalLength = camera.getFilmHeight() / (2 * Math.tan(cameraFov * Math.PI / 360));
      camera.setFocalLength(focalLength);
    }
    characterPoseAt(p, characterPosition);
    const horizontalOffset = -0.95 * (1 - portraitAmount);
    const entranceProgress = smoothstep((p - characterEntryStartsAt) / characterEntryDuration);
    const cameraDistance = 8.2 - entranceProgress * 3.6 + portraitAmount * (0.9 + outsideShot * 4.9);
    const landscapeFocusHeight = 2.1 - entranceProgress * 1.05;
    const portraitFocusHeight = 1.55 - entranceProgress * 0.15 + outsideShot * 0.35;
    const cameraElevation = 0.2 - portraitAmount * 0.06;
    const focusHeight = landscapeFocusHeight
      + (portraitFocusHeight - landscapeFocusHeight) * portraitAmount;
    const focusX = characterPosition.x + horizontalOffset - characterPosition.x * bannerFocus;
    target.set(focusX, characterPosition.y + focusHeight, characterPosition.z);
    // Subtle depth as the mouse moves
    const swayX = reducedMotion ? 0 : pointer.x * 0.35;
    const swayY = reducedMotion ? 0 : pointer.y * 0.18;
    position.set(
      focusX + swayX,
      characterPosition.y + focusHeight + cameraDistance * cameraElevation + swayY,
      characterPosition.z + cameraDistance,
    );

    if (!cameraInitialized.current) {
      camera.position.copy(position);
      smoothedTarget.copy(target);
      cameraInitialized.current = true;
    } else {
      const follow = 1 - Math.exp(-delta * 8);
      camera.position.lerp(position, follow);
      smoothedTarget.lerp(target, follow);
    }
    camera.lookAt(smoothedTarget);
  });

  return null;
}

function ShowroomModel({ progress, reducedMotion }: SceneMotionProps) {
  const { scene } = useGLTF("/models/verma-showroom-realistic.glb");
  const fabricTextures = useMemo(() => createFabricTextures(), []);
  const showroom = useMemo(() => {
    const model = scene.clone(true);
    model.updateMatrixWorld(true);
    const shutterSlats: ShutterSlatMotion[] = [];
    const doorFrames: Object3D[] = [];
    model.traverse((object) => {
      const normalizedName = object.name.toLowerCase().replace(/[^a-z0-9]+/g, " ");
      if (normalizedName.includes("aluminium door frames")) {
        doorFrames.push(object);
      }
      if (object.name.startsWith("Shutter_Slat_")) {
        shutterSlats.push({
          object,
          position: object.position.clone(),
          scale: object.scale.clone(),
        });
      }
    });
    if (shutterSlats.length === 0) {
      console.error("The showroom model has no Shutter_Slat_ meshes to animate.");
    }
    if (doorFrames.length === 0) {
      console.error("The showroom model has no aluminium door frames to hide after entry.");
    }
    model.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
        const updateMaterial = (material: MeshStandardMaterial) =>
          /cloth|fabric|apparel|clothing/i.test(material.name)
            ? textileMaterial(material, fabricTextures)
            : material;
        if (Array.isArray(object.material)) {
          object.material = object.material.map((material) =>
            material instanceof MeshStandardMaterial ? updateMaterial(material) : material,
          );
        } else if (object.material instanceof MeshStandardMaterial) {
          object.material = updateMaterial(object.material);
        }
      }
    });
    return { model, shutterSlats, doorFrames };
  }, [fabricTextures, scene]);
  const shutterSlatsRef = useRef(showroom.shutterSlats);
  const doorFramesRef = useRef(showroom.doorFrames);
  const doorFramesHidden = useRef(false);

  useFrame(() => {
    const hideDoorFrames = reducedMotion || progress.current >= characterEntryCompletesAt;
    if (doorFramesHidden.current !== hideDoorFrames) {
      doorFramesRef.current.forEach((object) => {
        object.visible = !hideDoorFrames;
      });
      doorFramesHidden.current = hideDoorFrames;
    }
    const opening = reducedMotion ? 1 : shutterOpeningAt(progress.current);
    const compression = 1 - opening * 0.72;
    shutterSlatsRef.current.forEach(({ object, position, scale }) => {
      object.position.set(position.x, position.y * compression + opening * 3.55, position.z);
      object.scale.set(scale.x, scale.y * compression, scale.z);
    });
  });

  return <primitive object={showroom.model} />;
}

function normalizedCharacter(source: Group) {
  const clone = cloneSkeleton(source);
  clone.updateMatrixWorld(true);
  const bounds = new Box3().setFromObject(clone);
  const size = bounds.getSize(new Vector3());
  const center = bounds.getCenter(new Vector3());
  const scale = 1.82 / Math.max(size.y, 0.01);
  clone.scale.multiplyScalar(scale);
  clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  clone.traverse((object) => {
    if (object instanceof Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });
  return clone;
}

function CharacterPlacement({
  children,
  progress,
  reducedMotion,
}: SceneMotionProps & { children: ReactNode }) {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;
    const value = reducedMotion ? 0 : Math.max(0, Math.min(1, progress.current));
    group.rotation.y = characterPoseAt(value, group.position);
  });

  return <group ref={groupRef}>{children}</group>;
}

function StaticFigure({ progress, reducedMotion }: SceneMotionProps) {
  const { scene } = useGLTF("/models/verma-figure.glb");
  const figure = useMemo(() => normalizedCharacter(scene), [scene]);

  return (
    <CharacterPlacement progress={progress} reducedMotion={reducedMotion}>
      <primitive object={figure} />
    </CharacterPlacement>
  );
}

function AnimatedFigure({ progress, reducedMotion, animation }: ShowroomSceneProps) {
  const source = useLoader(FBXLoader, animationRigFile);
  const figure = useMemo(() => normalizedCharacter(source), [source]);
  const sourceClips = useLoader(AnimationLoader, animationClipsFile);
  const clips = useMemo(
    () => sourceClips.map((clip) =>
      keepAnimationInPlace(
        clip,
        clip.name === "left-turn" || clip.name === "right-turn" || clip.name === "walking-turn-180",
      ),
    ),
    [sourceClips],
  );
  const { actions } = useAnimations(clips, figure);
  const previousAction = useRef<AnimationAction | null>(null);

  useEffect(() => {
    const action = actions[animation];
    if (!action) {
      console.error(`The "${animation}" showroom animation clip is missing.`);
      return;
    }
    const previous = previousAction.current;
    const loops = animation === "walking" || animation === "start-walking" || animation === "cheering";
    if (reducedMotion) {
      previous?.stop();
      action.stop();
      previousAction.current = null;
      return;
    }
    transitionAnimationAction(action, previous, loops);
    previousAction.current = action;
  }, [actions, animation, reducedMotion]);

  useEffect(() => () => {
    previousAction.current?.stop();
    previousAction.current = null;
  }, [actions]);

  return (
    <CharacterPlacement progress={progress} reducedMotion={reducedMotion}>
      <primitive object={figure} />
    </CharacterPlacement>
  );
}

function Figure(props: ShowroomSceneProps) {
  return (
    <Suspense fallback={<StaticFigure progress={props.progress} reducedMotion={props.reducedMotion} />}>
      <AnimatedFigure {...props} />
    </Suspense>
  );
}

function ShowroomWorld({ progress, reducedMotion, animation }: ShowroomSceneProps) {
  return (
    <>
      <color attach="background" args={[showroomEffectConfig.volumetricFog.color]} />
      <ShowroomSoftboxLighting />
      <ShowroomDepthFog />
      <FuturisticFx progress={progress} reducedMotion={reducedMotion} poseAt={characterPoseAt} entryStart={characterEntryStartsAt} entryEnd={characterEntryCompletesAt} />
      <PauseOffscreen />
      <CameraJourney progress={progress} reducedMotion={reducedMotion} />
      <ShowroomModel progress={progress} reducedMotion={reducedMotion} />
      <Figure progress={progress} reducedMotion={reducedMotion} animation={animation} />
    </>
  );
}

export function ShowroomScene({ progress, reducedMotion, animation }: ShowroomSceneProps) {
  const colorGrade = showroomEffectConfig.bloomColorGrading;
  return (
    <>
    <style>{futuristicStageCss}</style>
    <Canvas
      camera={{ position: [0, 4.5, 18], fov: baseCameraFov, near: 0.1, far: 60 }}
      dpr={[1, 1.5]}
      shadows="percentage"
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: colorGrade.enabled ? ACESFilmicToneMapping : NoToneMapping,
        toneMappingExposure: colorGrade.enabled ? colorGrade.toneMappingExposure : 1,
      }}
      fallback={<div className="vh-stage__fallback" aria-hidden="true" />}
    >
      <Suspense fallback={null}>
        <ShowroomWorld progress={progress} reducedMotion={reducedMotion} animation={animation} />
      </Suspense>
    </Canvas>
    </>
  );
}

useGLTF.preload("/models/verma-showroom-realistic.glb");
useGLTF.preload("/models/verma-figure.glb");
useLoader.preload(FBXLoader, animationRigFile);
useLoader.preload(AnimationLoader, animationClipsFile);