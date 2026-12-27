import { useMemo } from "react";
import { FogExp2 } from "three";
import { showroomEffectConfig } from "./showroom-effect-config";

export function ShowroomSoftboxLighting() {
  const lighting = showroomEffectConfig.softboxKeyLight;
  if (!lighting.enabled) return null;

  return (
    <>
      <hemisphereLight args={["#fff7e9", "#525d4c", lighting.hemisphereIntensity]} />
      <ambientLight color="#f6efe2" intensity={lighting.ambientIntensity} />
      <directionalLight
        castShadow
        position={[-5, 9, 7]}
        intensity={lighting.keyIntensity}
        color="#fff0d7"
        shadow-mapSize-width={lighting.shadowMapSize}
        shadow-mapSize-height={lighting.shadowMapSize}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={11}
        shadow-camera-bottom={-7}
        shadow-camera-near={0.5}
        shadow-camera-far={38}
        shadow-bias={-0.00025}
        shadow-normalBias={0.025}
      />
      <directionalLight position={[5, 5, -4]} intensity={lighting.fillIntensity} color="#dce5d8" />
      <spotLight
        position={[0, 7, 3]}
        angle={0.72}
        penumbra={0.82}
        intensity={lighting.rimIntensity}
        color="#fff3de"
      />
    </>
  );
}

export function ShowroomDepthFog() {
  const fogSettings = showroomEffectConfig.volumetricFog;
  const fog = useMemo(
    () => new FogExp2(fogSettings.color, fogSettings.density),
    [fogSettings.color, fogSettings.density],
  );

  return fogSettings.enabled ? <primitive attach="fog" object={fog} /> : null;
}
