import * as THREE from "three";

export type Triple = [number, number, number];

export interface NetworkNode {
  position: Triple;
  size: number;
  rotation: Triple;
}

export interface NetworkPulse {
  position: Triple;
  radius: number;
  /** Signal rings per second. */
  cycle: number;
  /** 0..1 offset so pulses never fire in sync. */
  phase: number;
  /** Core breathing speed in radians per second. */
  pulseRate: number;
}

export interface NetworkLattice {
  lineGeometry: THREE.BufferGeometry;
  nodes: NetworkNode[];
  pulses: NetworkPulse[];
}

/* Four lattice clusters placed along the camera flight path (world -Z). */
const CLUSTER_DEFS = [
  { center: [0.95, 0.1, -0.6], spacing: 1.86, pulses: 3 },
  { center: [-0.7, -0.15, -12.6], spacing: 1.94, pulses: 3 },
  { center: [0.45, 0.15, -25.2], spacing: 2.02, pulses: 3 },
  { center: [-0.55, -0.1, -37.8], spacing: 2.02, pulses: 3 },
] as const;

const GRID_COORDS = [-2, -1, 0, 1, 2] as const;
/* Keeps grid points up to (±2, ±1, 0): 57 nodes per cluster. */
const MAX_GRID_DISTANCE = 2.32;
const JITTER = 0.3;
const DIAGONAL_CHANCE = 0.24;
const BRIDGE_LIMIT = 9;

const LINE_DARK = new THREE.Color("#343d50");
const LINE_LIGHT = new THREE.Color("#4a566d");
const PULSE_TINT = new THREE.Color("#e11d48").lerp(LINE_LIGHT, 0.15);

const EDGE_STEPS: ReadonlyArray<readonly [number, number, number]> = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
  // Face diagonals, added selectively for a braced truss feel.
  [1, 1, 0],
  [1, -1, 0],
  [1, 0, 1],
  [1, 0, -1],
  [0, 1, 1],
  [0, 1, -1],
];

interface GridNode {
  position: THREE.Vector3;
  grid: [number, number, number];
  gridDistance: number;
  cluster: number;
}

function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds the whole wireframe network procedurally: no models, no textures.
 * One line-segments geometry holds every edge, one instanced mesh draws every
 * metallic node, and pulses are a short list of crimson accent points.
 */
export function buildNetworkLattice(): NetworkLattice {
  const random = createRandom(0x5eed1e);

  const clusters: GridNode[][] = [];
  const edges: Array<[THREE.Vector3, THREE.Vector3]> = [];
  const pulses: NetworkPulse[] = [];
  const pulsePositions: THREE.Vector3[] = [];
  const pulseNodes = new Set<GridNode>();

  CLUSTER_DEFS.forEach((definition, clusterIndex) => {
    const { spacing } = definition;
    const center = new THREE.Vector3(...definition.center);
    const nodes: GridNode[] = [];
    const lookup = new Map<string, GridNode>();

    for (const i of GRID_COORDS) {
      for (const j of GRID_COORDS) {
        for (const k of GRID_COORDS) {
          const gridDistance = Math.hypot(i, j, k);
          if (gridDistance > MAX_GRID_DISTANCE) continue;

          const nodePosition = new THREE.Vector3(
            center.x + i * spacing + (random() - 0.5) * 2 * JITTER * spacing,
            center.y + j * spacing + (random() - 0.5) * 2 * JITTER * spacing,
            center.z + k * spacing + (random() - 0.5) * 2 * JITTER * spacing,
          );
          const node: GridNode = {
            position: nodePosition,
            grid: [i, j, k],
            gridDistance,
            cluster: clusterIndex,
          };
          nodes.push(node);
          lookup.set(`${i},${j},${k}`, node);
        }
      }
    }

    // Axis edges plus a share of the face diagonals.
    for (const node of nodes) {
      const [i, j, k] = node.grid;
      for (const [di, dj, dk] of EDGE_STEPS) {
        const neighbor = lookup.get(`${i + di},${j + dj},${k + dk}`);
        if (!neighbor) continue;

        const isDiagonal = Math.abs(di) + Math.abs(dj) + Math.abs(dk) > 1;
        if (isDiagonal && random() > DIAGONAL_CHANCE) continue;

        edges.push([node.position, neighbor.position]);
      }
    }

    // Pick pulse nodes on the outer shell, spread with farthest-point sampling.
    const pool = nodes
      .filter((node) => node.gridDistance >= 1.5)
      .map((node) => ({ node, order: random() }))
      .sort((a, b) => a.order - b.order)
      .map((entry) => entry.node);
    const chosen: GridNode[] = [];
    if (pool.length > 0) chosen.push(pool[0]);

    while (chosen.length < definition.pulses && chosen.length < pool.length) {
      let best: GridNode | null = null;
      let bestScore = -1;
      for (const candidate of pool) {
        if (chosen.includes(candidate)) continue;
        let nearest = Infinity;
        for (const selected of chosen) {
          nearest = Math.min(
            nearest,
            candidate.position.distanceTo(selected.position),
          );
        }
        const score = nearest + random() * spacing * 0.35;
        if (score > bestScore) {
          bestScore = score;
          best = candidate;
        }
      }
      if (!best) break;
      chosen.push(best);
    }

    chosen.forEach((node, pulseIndex) => {
      pulseNodes.add(node);
      pulsePositions.push(node.position.clone());
      pulses.push({
        position: [node.position.x, node.position.y, node.position.z],
        radius: 0.078 + 0.012 * ((clusterIndex + pulseIndex) % 2),
        cycle: 0.105 + 0.02 * ((clusterIndex + pulseIndex) % 3),
        phase: (clusterIndex * 0.29 + pulseIndex * 0.37) % 1,
        pulseRate: 1.15 + 0.17 * ((clusterIndex + pulseIndex) % 3),
      });
    });

    clusters.push(nodes);
  });

  // Trunk edges between neighbouring clusters so the network reads as one piece.
  for (let index = 0; index < clusters.length - 1; index += 1) {
    const currentCenter = CLUSTER_DEFS[index].center;
    const nextCenter = CLUSTER_DEFS[index + 1].center;
    const currentSpacing = CLUSTER_DEFS[index].spacing;
    const nextSpacing = CLUSTER_DEFS[index + 1].spacing;
    const currentNodes = clusters[index].filter(
      (node) => node.position.z < currentCenter[2],
    );
    const nextNodes = clusters[index + 1].filter(
      (node) => node.position.z > nextCenter[2],
    );
    const maxBridge = (currentSpacing + nextSpacing) * 1.18;

    const pairs: Array<{ a: GridNode; b: GridNode; distance: number }> = [];
    for (const a of currentNodes) {
      for (const b of nextNodes) {
        const distance = a.position.distanceTo(b.position);
        if (distance < maxBridge) pairs.push({ a, b, distance });
      }
    }
    pairs.sort((left, right) => left.distance - right.distance);

    const usage = new Map<GridNode, number>();
    let placed = 0;
    for (const pair of pairs) {
      if (placed >= BRIDGE_LIMIT) break;
      if ((usage.get(pair.a) ?? 0) >= 2 || (usage.get(pair.b) ?? 0) >= 2) {
        continue;
      }
      edges.push([pair.a.position, pair.b.position]);
      usage.set(pair.a, (usage.get(pair.a) ?? 0) + 1);
      usage.set(pair.b, (usage.get(pair.b) ?? 0) + 1);
      placed += 1;
    }
  }

  // Pack every edge into one buffer. Vertices near a pulse pick up a crimson
  // tint so the accent nodes feel wired into the lattice.
  const positions: number[] = [];
  const colors: number[] = [];
  const baseColor = new THREE.Color();
  const vertexColor = new THREE.Color();
  const tintRadius = 2.9;

  const writeVertexColor = (
    point: THREE.Vector3,
    brightness: number,
    target: THREE.Color,
  ) => {
    baseColor
      .copy(LINE_DARK)
      .lerp(LINE_LIGHT, random())
      .multiplyScalar(brightness);

    let heat = 0;
    for (const pulse of pulsePositions) {
      const distance = point.distanceTo(pulse);
      if (distance < tintRadius) {
        heat = Math.max(heat, Math.pow(1 - distance / tintRadius, 1.6));
      }
    }
    target.copy(baseColor).lerp(PULSE_TINT, heat * 0.85);
  };

  for (const [from, to] of edges) {
    const brightness = 0.72 + random() * 0.42;
    positions.push(from.x, from.y, from.z, to.x, to.y, to.z);

    writeVertexColor(from, brightness, vertexColor);
    colors.push(vertexColor.r, vertexColor.g, vertexColor.b);
    writeVertexColor(to, brightness, vertexColor);
    colors.push(vertexColor.r, vertexColor.g, vertexColor.b);
  }

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  lineGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3),
  );
  lineGeometry.computeBoundingSphere();

  // Metallic nodes, excluding the points reserved for crimson pulses.
  const nodes: NetworkNode[] = [];
  for (const cluster of clusters) {
    for (const node of cluster) {
      if (pulseNodes.has(node)) continue;
      const isHub = random() < 0.12;
      nodes.push({
        position: [node.position.x, node.position.y, node.position.z],
        size: isHub ? 0.064 + random() * 0.022 : 0.03 + random() * 0.026,
        rotation: [
          random() * Math.PI * 2,
          random() * Math.PI * 2,
          random() * Math.PI * 2,
        ],
      });
    }
  }

  return { lineGeometry, nodes, pulses };
}
