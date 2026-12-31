import {Color, Vector3} from 'three';

const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => value * value * (3 - 2 * value);

// Body, particles and moving ridge share the same two transition windows.
export function driftgrainPhase(progress) {
  const breaking = progress < .31;
  const reforming = progress > .72;
  const fraction = ease(clamp(breaking ? progress / .31 : (1 - progress) / .28));
  return {breaking, reforming, fraction};
}

// Use the actual dressed and posed captain. Keep the shard shader off every
// other actor, including instances that share the captain's original material.
export function driftgrainCostume() {
  const variants = new WeakMap();
  const active = [];
  const edge = {value: new Vector3()};
  const ochre = {value: new Color('#cbb18a')};

  function variant(original) {
    if (variants.has(original)) return variants.get(original);
    const material = original.clone();
    material.customProgramCacheKey = () => original.customProgramCacheKey() + ':driftgrain-body';
    material.onBeforeCompile = (shader, renderer) => {
      original.onBeforeCompile(shader, renderer);
      shader.uniforms.driftgrainEdge = edge;
      shader.uniforms.driftgrainOchre = ochre;
      shader.vertexShader = 'varying vec3 grainPosition;\n' + shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\ngrainPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;'
      );
      shader.fragmentShader = `
        varying vec3 grainPosition;
        uniform vec3 driftgrainEdge;
        uniform vec3 driftgrainOchre;
      ` + shader.fragmentShader.replace('#include <color_fragment>', `
        #include <color_fragment>
        vec3 cell = floor(grainPosition * 11.0);
        float grain = fract(sin(dot(cell, vec3(17.1, 73.7, 37.3))) * 43758.5453);
        float lip = (grainPosition.y - driftgrainEdge.x) * driftgrainEdge.y + (grain - 0.5) * 0.65;
        if (lip < 0.0) discard;
        diffuseColor.rgb = mix(driftgrainOchre, diffuseColor.rgb, smoothstep(0.0, 0.7, lip));
      `);
    };
    variants.set(original, material);
    return material;
  }

  return {
    restore() {
      for (const [mesh, material, shadow] of active) {
        mesh.material = material;
        mesh.castShadow = shadow;
      }
      active.length = 0;
    },
    apply(hero, progress) {
      const phase = driftgrainPhase(progress);
      if (!phase.breaking && !phase.reforming) {
        hero.visible = false;
        return;
      }
      const height = hero.position.y + (phase.breaking
        ? -0.35 + phase.fraction * 8.8 : 8.45 - phase.fraction * 8.8);
      edge.value.set(height, phase.breaking ? 1 : -1, 0);
      if (!hero.visible) return;
      hero.traverse(mesh => {
        if (!mesh.isMesh || !mesh.visible || !mesh.material) return;
        const material = mesh.material;
        active.push([mesh, material, mesh.castShadow]);
        mesh.material = Array.isArray(material) ? material.map(variant) : variant(material);
        mesh.castShadow = false;
      });
    }
  };
}
