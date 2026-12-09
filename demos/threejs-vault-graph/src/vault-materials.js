import {
  DoubleSide,
  LineBasicMaterial,
  MeshBasicMaterial,
  MeshStandardMaterial,
} from "three";

export function createVaultMaterials() {
  return {
    node: new MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 0.4,
      roughness: 0.45,
      metalness: 0.05,
    }),
    selected: new MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.32,
      metalness: 0.08,
    }),
    edge: new LineBasicMaterial({
      color: 0xcbd5e1,
      transparent: true,
      opacity: 0.45,
    }),
    halo: new MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.3,
      side: DoubleSide,
      depthWrite: false,
    }),
  };
}
