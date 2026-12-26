import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { AnimationClip } from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";

globalThis.document = {
  createElementNS: () => ({
    addEventListener() {},
    removeEventListener() {},
    setAttribute() {},
  }),
};

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDirectory = resolve(projectRoot, "assets/character/3-animations");
const outputPath = resolve(projectRoot, "public/models/character-animations.json");
const files = [
  ["start-walking", "Start Walking.fbx"],
  ["opening", "Opening.fbx"],
  ["walking", "Walking.fbx"],
  ["left-turn", "Left Turn.fbx"],
  ["right-turn", "Right Turn.fbx"],
  ["walking-left-turn", "Walking Left Turn.fbx"],
  ["cheering", "Cheering.fbx"],
  ["walking-turn-180", "Walking Turn 180.fbx"],
];
const loader = new FBXLoader();
const clips = [];
let rigBones;

for (const [name, filename] of files) {
  const bytes = readFileSync(resolve(sourceDirectory, filename));
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const asset = loader.parse(buffer, "");
  const bones = [];
  asset.traverse((object) => {
    if (object.isBone) bones.push(object.name);
  });
  bones.sort();
  if (rigBones && JSON.stringify(bones) !== JSON.stringify(rigBones)) {
    throw new Error(`${filename} does not use the same character rig as the other clips.`);
  }
  rigBones ??= bones;

  const sourceClip = asset.animations[0];
  if (!sourceClip) throw new Error(`${filename} does not contain an animation clip.`);
  const clip = sourceClip.clone();
  clip.name = name;
  clips.push(AnimationClip.toJSON(clip));
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(clips)}\n`);
console.log(`Wrote ${clips.length} clips (${rigBones.length} matching rig bones) to public/models/character-animations.json.`);
