// Natural Earth 1:110m land (public domain), sampled as latitude and pairs of
// west/east longitudes. Only the land silhouette is used, without borders.
import land from './assets/land-ranges.json';

type Point = [number, number, number];
const rad = Math.PI / 180;
const tau = 2 * Math.PI;
const rotationSeconds = 120;

function sphere(lon: number, lat: number): Point {
  const r = Math.cos(lat * rad);
  return [r * Math.sin(lon * rad), Math.sin(lat * rad), r * Math.cos(lon * rad)];
}

const dots: Point[] = [];
for (const [lat, ...ranges] of land) {
  const step = 0.8 / Math.cos(lat * rad);
  for (let i = 0; i < ranges.length; i += 2) {
    for (let lon = Math.ceil(ranges[i] / step) * step; lon < ranges[i + 1]; lon += step) {
      dots.push(sphere(lon, lat));
    }
  }
}

const grid: Point[][] = [];
for (let lat = -75; lat <= 75; lat += 15) {
  grid.push(Array.from({ length: 181 }, (_, i) => sphere(i * 2, lat)));
}
for (let lon = 0; lon < 360; lon += 15) {
  grid.push(Array.from({ length: 91 }, (_, i) => sphere(lon, i * 2 - 90)));
}

// Decorative routes rise above the sphere between pairs of hubs.
const hubs = {
  london: sphere(0, 51), madrid: sphere(-4, 40), lagos: sphere(3, 6),
  nairobi: sphere(37, -1), dubai: sphere(55, 25), singapore: sphere(104, 1),
  shanghai: sphere(121, 31), tokyo: sphere(140, 36), seoul: sphere(127, 38),
  hongKong: sphere(114, 22), berlin: sphere(13, 52), helsinki: sphere(25, 60),
  newYork: sphere(-74, 41), toronto: sphere(-79, 44), seattle: sphere(-122, 48),
  sanFrancisco: sphere(-122, 38), mexicoCity: sphere(-99, 19), bogota: sphere(-74, 5),
  honolulu: sphere(-158, 21), guam: sphere(145, 13), sydney: sphere(151, -34),
};

function route(a: Point, b: Point, height: number) {
  return Array.from({ length: 81 }, (_, i): Point => {
    const t = i / 80;
    const x = a[0] * (1 - t) + b[0] * t;
    const y = a[1] * (1 - t) + b[1] * t;
    const z = a[2] * (1 - t) + b[2] * t;
    const scale = (1 + height * Math.sin(t * Math.PI)) / Math.hypot(x, y, z);
    return [x * scale, y * scale, z * scale];
  });
}

const routes = [
  route(hubs.london, hubs.lagos, 0.25), route(hubs.lagos, hubs.madrid, 0.1),
  route(hubs.madrid, hubs.berlin, 0.13), route(hubs.london, hubs.helsinki, 0.17),
  route(hubs.lagos, hubs.nairobi, 0.1), route(hubs.nairobi, hubs.dubai, 0.15),
  route(hubs.berlin, hubs.tokyo, 0.07), route(hubs.helsinki, hubs.seoul, 0.09),
  route(hubs.tokyo, hubs.singapore, 0.33), route(hubs.singapore, hubs.shanghai, 0.14),
  route(hubs.hongKong, hubs.tokyo, 0.13), route(hubs.seoul, hubs.shanghai, 0.09),
  route(hubs.hongKong, hubs.dubai, 0.16),
  route(hubs.london, hubs.newYork, 0.17), route(hubs.madrid, hubs.bogota, 0.19),
  route(hubs.newYork, hubs.seattle, 0.16), route(hubs.toronto, hubs.mexicoCity, 0.1),
  route(hubs.newYork, hubs.bogota, 0.12), route(hubs.bogota, hubs.mexicoCity, 0.09),
  route(hubs.mexicoCity, hubs.sanFrancisco, 0.11), route(hubs.sanFrancisco, hubs.toronto, 0.09),
  route(hubs.seattle, hubs.tokyo, 0.15), route(hubs.honolulu, hubs.sanFrancisco, 0.13),
  route(hubs.tokyo, hubs.honolulu, 0.18), route(hubs.honolulu, hubs.guam, 0.1),
  route(hubs.guam, hubs.tokyo, 0.1), route(hubs.sydney, hubs.guam, 0.12),
];

export function drawGlobe(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, dy: number) {
  if (!w || !h) return;
  const small = w <= 800;
  const radius = Math.min(w * (small ? 0.49 : 0.42), 675);
  const cx = w / 2;
  const cy = radius + (small ? Math.max(24, radius * 0.12) : 64);
  const turn = (time % rotationSeconds) / rotationSeconds;
  const yaw = 66 * rad - turn * tau;
  const pitch = (-8 + dy * 6) * rad;
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const tilt = Math.sin(pitch), up = Math.cos(pitch);

  // Rotate the same 3D coordinates for land, meridians and signals.
  function project([x, y, z]: Point): Point {
    const depth = x * sin + z * cos;
    return [cx + radius * (x * cos - z * sin), cy - radius * (y * up - depth * tilt), y * tilt + depth * up];
  }

  // Fade near the horizon so routes never show through the back of the globe.
  function visibility(depth: number) {
    return Math.max(0, Math.min(1, depth / 0.16));
  }

  ctx.clearRect(0, 0, w, h);
  ctx.globalAlpha = 1;
  ctx.lineCap = 'butt';
  const ink = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
  ink.addColorStop(0, '#ee3747');
  ink.addColorStop(0.48, '#f58050');
  ink.addColorStop(1, '#8650ee');
  const air = ctx.createRadialGradient(cx, cy, radius * 0.66, cx, cy, radius * 1.09);
  air.addColorStop(0, 'rgba(155,157,252,0)');
  air.addColorStop(0.83, 'rgba(147,140,240,0.1)');
  air.addColorStop(1, 'rgba(155,157,252,0)');
  ctx.fillStyle = air;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;
  for (const r of [1, 1.012, 1.055]) {
    ctx.globalAlpha = r === 1 ? 0.45 : 0.16;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * r, 0, tau);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = '#9796cf';
  ctx.beginPath();
  for (const line of grid) {
    let visible = false;
    for (const point of line) {
      const [x, y, z] = project(point);
      if (z > 0) visible ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      visible = z > 0;
    }
  }
  ctx.stroke();

  ctx.globalAlpha = 0.5;
  ctx.fillStyle = ink;
  for (const point of dots) {
    const [x, y, z] = project(point);
    if (z < 0.025 || y > h) continue;
    const r = Math.min(1.6, radius * 0.003) * Math.sqrt(z);
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  ctx.strokeStyle = ink;
  ctx.lineCap = 'round';
  routes.forEach((route, i) => {
    const opacity = visibility(Math.min(project(route[0])[2], project(route[route.length - 1])[2]));
    if (!opacity) return;
    const path = route.map(project);
    // Whole trips per turn keep the signals in sync across the loop boundary.
    const phase = (turn * (32 - (i % 4) * 4) + i * 0.37) % 1;
    const signal = opacity * Math.min(1, phase * 12, (1 - phase) * 8);
    const position = phase * (path.length - 1);
    const head = Math.floor(position);
    ctx.globalAlpha = opacity * 0.44;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (const [x, y] of path) ctx.lineTo(x, y);
    ctx.stroke();
    // Interpolate between samples so the light travels smoothly on longer routes.
    const t = position - head;
    const x = path[head][0] * (1 - t) + path[head + 1][0] * t;
    const y = path[head][1] * (1 - t) + path[head + 1][1] * t;
    for (let j = 0; j <= Math.min(head, 15); j++) {
      const [x0, y0] = path[head - j];
      const [x1, y1] = j ? path[head - j + 1] : [x, y];
      ctx.globalAlpha = signal * (1 - (j + t) / 16) * 0.85;
      ctx.lineWidth = small ? 1.6 : 2.8;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
    ctx.globalAlpha = signal;
    ctx.beginPath();
    ctx.arc(x, y, small ? 1.6 : 2.6, 0, tau);
    ctx.fill();
  });

  for (const point of Object.values(hubs)) {
    const [x, y, z] = project(point);
    if (z <= 0) continue;
    const r = small ? 2.2 : 3.9;
    ctx.globalAlpha = visibility(z) * 0.18;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.8, 0, tau);
    ctx.fill();
    ctx.globalAlpha = visibility(z);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}
