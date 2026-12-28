type Coordinate = readonly [number, number];
type Point = { x: number; y: number; z: number };

// Simplified outlines for the illustrated globe, in longitude and latitude.
const LAND: readonly (readonly Coordinate[])[] = [
  [[-168, 65], [-145, 70], [-125, 58], [-110, 72], [-80, 68], [-58, 52], [-66, 44], [-81, 25], [-98, 19], [-108, 28], [-125, 40], [-135, 58]],
  [[-81, 12], [-70, 11], [-51, 4], [-35, -6], [-45, -23], [-56, -35], [-70, -55], [-76, -32], [-81, -8]],
  [[-54, 59], [-43, 60], [-20, 76], [-38, 83], [-60, 76]],
  [[-17, 36], [2, 37], [12, 33], [33, 31], [43, 12], [51, 11], [40, -12], [32, -30], [19, -35], [11, -17], [8, 4], [-5, 5], [-17, 15]],
  [[-10, 36], [-9, 44], [5, 51], [15, 59], [30, 70], [50, 67], [75, 73], [105, 72], [135, 63], [169, 66], [178, 52], [146, 43], [130, 32], [120, 21], [108, 20], [105, 5], [96, 16], [80, 8], [70, 24], [55, 26], [44, 13], [35, 30], [26, 40], [15, 37]],
  [[112, -11], [130, -12], [141, -10], [153, -27], [145, -39], [130, -34], [114, -34], [111, -22]],
  [[47, -13], [51, -17], [48, -25], [44, -24]],
];

const RAD = Math.PI / 180;
const TILT = 12 * RAD;
const TILT_SIN = Math.sin(TILT);
const TILT_COS = Math.cos(TILT);
const RADIUS = 90;

function vertex([lon, lat]: Coordinate): Point {
  const latitude = lat * RAD;
  const longitude = lon * RAD;
  return { x: Math.cos(latitude) * Math.sin(longitude), y: Math.sin(latitude), z: Math.cos(latitude) * Math.cos(longitude) };
}

function sampleOutline(outline: readonly Coordinate[]): Point[] {
  return outline.flatMap(([lon, lat], index) => {
    const [nextLon, nextLat] = outline[(index + 1) % outline.length];
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(nextLon - lon), Math.abs(nextLat - lat)) / 3));
    return Array.from({ length: steps }, (_, step) => vertex([lon + (nextLon - lon) * step / steps, lat + (nextLat - lat) * step / steps]));
  });
}

const outlines = LAND.map(sampleOutline);
const grid = [
  ...Array.from({ length: 12 }, (_, index) => Array.from({ length: 31 }, (_, step) => vertex([index * 30 - 180, step * 6 - 90]))),
  ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 61 }, (_, step) => vertex([step * 6 - 180, lat]))),
];

function horizon(a: Point, b: Point): Point {
  const t = a.z / (a.z - b.z);
  const x = a.x + (b.x - a.x) * t;
  const y = a.y + (b.y - a.y) * t;
  const length = Math.hypot(x, y) || 1;
  return { x: x / length, y: y / length, z: 0 };
}

function screen(point: Point): string {
  return `${(210 + RADIUS * point.x).toFixed(1)} ${(192 - RADIUS * point.y).toFixed(1)}`;
}

export function projectGlobe(angle: number): { land: string; grid: string } {
  const sin = Math.sin(angle * RAD);
  const cos = Math.cos(angle * RAD);
  const rotate = (point: Point): Point => {
    const z = point.z * cos - point.x * sin;
    return {
      x: point.x * cos + point.z * sin,
      y: point.y * TILT_COS - z * TILT_SIN,
      z: point.y * TILT_SIN + z * TILT_COS,
    };
  };
  const land = outlines.map((outline) => {
    const points = outline.map(rotate);
    const front: Point[] = [];
    points.forEach((point, index) => {
      const previous = points[(index + points.length - 1) % points.length];
      if ((previous.z >= 0) !== (point.z >= 0)) front.push(horizon(previous, point));
      if (point.z >= 0) front.push(point);
    });
    return front.length > 2 ? `M${front.map(screen).join("L")}Z` : "";
  }).join("");
  const lines = grid.map((line) => {
    const points = line.map(rotate);
    let path = points[0].z >= 0 ? `M${screen(points[0])}` : "";
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      if (a.z >= 0 && b.z >= 0) path += `L${screen(b)}`;
      else if (a.z >= 0) path += `L${screen(horizon(a, b))}`;
      else if (b.z >= 0) path += `M${screen(horizon(a, b))}L${screen(b)}`;
    }
    return path;
  }).join("");
  return { land, grid: lines };
}
