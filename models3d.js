// Real-Time 3D ASCII Surface & Mesh Rasterizer
// Renders interactive rotating 3D models (Torus, Chrono Ring/Hourglass, Server Matrix,
// Dark-Fantasy Crown & Blade, and Blocky Asterisk Emblem) into an ASCII character grid.

window.ASCII3D = (() => {
  const ASCII_RAMP = " .:-=+*x%#MW@";
  const BLOCK_RAMP = " ░▒▓█";

  function rotatePoint(x, y, z, rx, ry, rz) {
    // Rotate X
    let y1 = y * Math.cos(rx) - z * Math.sin(rx);
    let z1 = y * Math.sin(rx) + z * Math.cos(rx);
    let x1 = x;
    // Rotate Y
    let x2 = x1 * Math.cos(ry) + z1 * Math.sin(ry);
    let z2 = -x1 * Math.sin(ry) + z1 * Math.cos(ry);
    let y2 = y1;
    // Rotate Z
    let x3 = x2 * Math.cos(rz) - y2 * Math.sin(rz);
    let y3 = x2 * Math.sin(rz) + y2 * Math.cos(rz);
    return [x3, y3, z2];
  }

  // Generate sample point clouds with surface normals for crisp shaded 3D ASCII rendering
  function buildTorusPoints() {
    const pts = [];
    const R = 1.55;
    const r = 0.56;
    for (let theta = 0; theta < Math.PI * 2; theta += 0.14) {
      for (let phi = 0; phi < Math.PI * 2; phi += 0.22) {
        const ct = Math.cos(theta), st = Math.sin(theta);
        const cp = Math.cos(phi), sp = Math.sin(phi);
        const cx = R + r * cp;
        const x = cx * ct;
        const y = r * sp;
        const z = cx * st;
        const nx = cp * ct;
        const ny = sp;
        const nz = cp * st;
        pts.push({ x, y, z, nx, ny, nz });
      }
    }
    return pts;
  }

  // Slot 1: Chrono Ring + Hourglass Core (for Current Project: Get Stuff Done Quickly)
  function buildChronoPoints() {
    const pts = [];
    // Outer precision ring
    const R = 1.72, r = 0.2;
    for (let t = 0; t < Math.PI * 2; t += 0.11) {
      for (let p = 0; p < Math.PI * 2; p += 0.36) {
        const ct = Math.cos(t), st = Math.sin(t);
        const cp = Math.cos(p), sp = Math.sin(p);
        pts.push({
          x: (R + r * cp) * ct,
          y: (R + r * cp) * st,
          z: r * sp,
          nx: cp * ct,
          ny: cp * st,
          nz: sp,
        });
      }
    }
    // Inner tilted hourglass cones
    for (let h = -1.1; h <= 1.1; h += 0.11) {
      const rad = 0.16 + Math.abs(h) * 0.72;
      for (let a = 0; a < Math.PI * 2; a += 0.24) {
        pts.push({
          x: Math.cos(a) * rad,
          y: h,
          z: Math.sin(a) * rad,
          nx: Math.cos(a),
          ny: h >= 0 ? -0.4 : 0.4,
          nz: Math.sin(a),
        });
      }
    }
    // Floating spark ticks
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      pts.push({ x: Math.cos(a) * 1.28, y: Math.sin(a) * 1.28, z: 0, nx: 0, ny: 0, nz: 1, bright: true });
    }
    return pts;
  }

  // Slot 2: Modular Server Cube + Orbiting MCP Nodes (for Coding & Mod Tools)
  function buildServerMatrixPoints() {
    const pts = [];
    const addBox = (cx, cy, cz, sx, sy, sz, step = 0.18) => {
      for (let u = -sx; u <= sx; u += step) {
        for (let v = -sy; v <= sy; v += step) {
          pts.push({ x: cx + u, y: cy + v, z: cz + sz, nx: 0, ny: 0, nz: 1 });
          pts.push({ x: cx + u, y: cy + v, z: cz - sz, nx: 0, ny: 0, nz: -1 });
        }
      }
      for (let u = -sx; u <= sx; u += step) {
        for (let w = -sz; w <= sz; w += step) {
          pts.push({ x: cx + u, y: cy + sy, z: cz + w, nx: 0, ny: 1, nz: 0 });
          pts.push({ x: cx + u, y: cy - sy, z: cz + w, nx: 0, ny: -1, nz: 0 });
        }
      }
      for (let v = -sy; v <= sy; v += step) {
        for (let w = -sz; w <= sz; w += step) {
          pts.push({ x: cx + sx, y: cy + v, z: cz + w, nx: 1, ny: 0, nz: 0 });
          pts.push({ x: cx - sx, y: cy + v, z: cz + w, nx: -1, ny: 0, nz: 0 });
        }
      }
    };

    // Three stacked terminal/server slabs
    addBox(0, -0.95, 0, 1.05, 0.24, 0.85, 0.21);
    addBox(0, 0.0, 0, 1.05, 0.24, 0.85, 0.21);
    addBox(0, 0.95, 0, 1.05, 0.24, 0.85, 0.21);

    // Orbiting MCP satellite ring + nodes
    for (let a = 0; a < Math.PI * 2; a += 0.16) {
      pts.push({
        x: Math.cos(a) * 1.95,
        y: Math.sin(a) * 0.45,
        z: Math.sin(a) * 1.95,
        nx: Math.cos(a),
        ny: 0.4,
        nz: Math.sin(a),
      });
    }
    return pts;
  }

  // Slot 3: Greatsword & Radiant Tree Halo (for Art & Dark Fantasy Gallery)
  function buildDarkFantasyPoints() {
    const pts = [];
    // Massive vertical Black Blade greatsword
    for (let y = -1.75; y <= 1.2; y += 0.09) {
      const taper = y < -1.1 ? Math.max(0.05, (y + 1.78) * 0.65) : 0.36;
      for (let x = -taper; x <= taper; x += 0.09) {
        const z = 0.11 * (1 - Math.abs(x) / (taper + 0.05));
        pts.push({ x, y, z, nx: x * 1.5, ny: 0, nz: 1 });
        pts.push({ x, y, z: -z, nx: x * 1.5, ny: 0, nz: -1 });
      }
    }
    // Crossguard
    for (let x = -1.05; x <= 1.05; x += 0.1) {
      for (let y = 0.72; y <= 0.92; y += 0.1) {
        pts.push({ x, y, z: 0.14, nx: 0, ny: 0.2, nz: 1, bright: true });
        pts.push({ x, y, z: -0.14, nx: 0, ny: 0.2, nz: -1, bright: true });
      }
    }
    // Hilt + Pommel
    for (let y = 0.94; y <= 1.65; y += 0.1) {
      for (let a = 0; a < Math.PI * 2; a += 0.6) {
        pts.push({ x: Math.cos(a) * 0.12, y, z: Math.sin(a) * 0.12, nx: Math.cos(a), ny: 0, nz: Math.sin(a) });
      }
    }
    // Radiant Elden-style intersecting golden rings behind the blade
    const addRing = (radius, tiltX, tiltZ) => {
      for (let a = 0; a < Math.PI * 2; a += 0.1) {
        const [x, y, z] = rotatePoint(Math.cos(a) * radius, Math.sin(a) * radius, 0, tiltX, 0, tiltZ);
        pts.push({ x, y: y - 0.15, z: z - 0.15, nx: 0, ny: 0, nz: 1, bright: true });
      }
    };
    addRing(1.55, 0.25, 0.0);
    addRing(1.22, -0.35, 0.5);
    addRing(1.22, 0.35, -0.5);
    return pts;
  }

  // Top-Left Rotating 3D Blocky Asterisk Emblem
  function buildAsteriskPoints() {
    const pts = [];
    const addBar = (angle) => {
      for (let t = -1.2; t <= 1.2; t += 0.16) {
        for (let w = -0.22; w <= 0.22; w += 0.16) {
          for (let d = -0.22; d <= 0.22; d += 0.16) {
            const ca = Math.cos(angle), sa = Math.sin(angle);
            const x = t * ca - w * sa;
            const y = t * sa + w * ca;
            pts.push({ x, y, z: d, nx: 0, ny: 0, nz: d >= 0 ? 1 : -1 });
          }
        }
      }
    };
    addBar(0);
    addBar(Math.PI / 3);
    addBar((2 * Math.PI) / 3);
    return pts;
  }

  // Saki-Bomb Character: spherical bomb body, two bright oval eyes, chunky dome feet,
  // top cap + curved sparking fuse, and animated spinning figure-8 wind-up key on the back.
  function buildSakiBombDynamicPoints(timeSec) {
    const pts = [];

    // 1. Spherical body with high-contrast bright vertical oval eyes on +Z front face
    const R = 1.0;
    for (let lat = -Math.PI / 2; lat <= Math.PI / 2; lat += 0.085) {
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const lonStep = Math.max(0.085, 0.085 / Math.max(0.22, cosLat));
      for (let lon = 0; lon < Math.PI * 2; lon += lonStep) {
        const x = R * cosLat * Math.sin(lon);
        const y = R * sinLat + 0.06;
        const z = R * cosLat * Math.cos(lon);
        const nx = cosLat * Math.sin(lon);
        const ny = sinLat;
        const nz = cosLat * Math.cos(lon);

        // Two tall oval eyes on front face (+z)
        let customLum = null;
        if (z > 0.32) {
          const leftD = Math.pow((x + 0.34) / 0.16, 2) + Math.pow((y + 0.05) / 0.34, 2);
          const rightD = Math.pow((x - 0.34) / 0.16, 2) + Math.pow((y + 0.05) / 0.34, 2);
          const minD = Math.min(leftD, rightD);
          if (minD < 1.0) {
            // Blazing bright oval eye
            customLum = 1.0;
          } else if (minD < 1.85) {
            // Crisp dark border around each eye so eyes pop instantly
            customLum = 0.0;
          }
        }

        if (customLum === 0.0) continue;

        pts.push({
          x,
          y,
          z,
          nx,
          ny,
          nz,
          customLum,
          bodyDim: customLum === null,
        });
      }
    }

    // 2. Two chunky rounded dome feet underneath (+y is down) with clear separation
    const walkBob = Math.sin(timeSec * 4.2) * 0.055;
    const addFoot = (fx, fz, bob) => {
      const rx = 0.34, ry = 0.26, rz = 0.44;
      for (let lat = -Math.PI / 2; lat <= Math.PI / 4; lat += 0.16) {
        const cL = Math.cos(lat), sL = Math.sin(lat);
        for (let lon = 0; lon < Math.PI * 2; lon += 0.2) {
          const lx = rx * cL * Math.cos(lon);
          const ly = ry * sL;
          const lz = rz * cL * Math.sin(lon);
          pts.push({
            x: fx + lx,
            y: 1.12 + bob + ly,
            z: fz + lz,
            nx: cL * Math.cos(lon),
            ny: sL,
            nz: cL * Math.sin(lon),
            bright: true,
          });
        }
      }
    };
    addFoot(-0.56, 0.20, walkBob);
    addFoot(0.56, 0.20, -walkBob);

    // 3. Cylindrical fuse cap on top (-y is up)
    for (let y = -1.20; y <= -0.84; y += 0.08) {
      for (let a = 0; a < Math.PI * 2; a += 0.2) {
        pts.push({
          x: Math.cos(a) * 0.36,
          y,
          z: Math.sin(a) * 0.36,
          nx: Math.cos(a),
          ny: -0.2,
          nz: Math.sin(a),
          bright: true,
        });
      }
    }
    // Cap top disc
    for (let r = 0.08; r <= 0.36; r += 0.11) {
      for (let a = 0; a < Math.PI * 2; a += 0.32) {
        pts.push({ x: Math.cos(a) * r, y: -1.20, z: Math.sin(a) * r, nx: 0, ny: -1, nz: 0, bright: true });
      }
    }

    // 4. Curved bent fuse rising from cap and curving backward (-z)
    for (let t = 0; t <= 1.0; t += 0.07) {
      const fx = Math.sin(t * 1.0) * 0.04;
      const fy = -1.20 - t * 0.46 - Math.sin(t * Math.PI) * 0.16;
      const fz = -t * t * 0.56;
      for (let a = 0; a < Math.PI * 2; a += 0.5) {
        pts.push({
          x: fx + Math.cos(a) * 0.11,
          y: fy + Math.sin(a) * 0.07,
          z: fz + Math.sin(a) * 0.11,
          nx: Math.cos(a),
          ny: -0.5,
          nz: Math.sin(a),
          bright: true,
        });
      }
    }

    // Animated crackling spark burst at the fuse tip
    const tipX = Math.sin(1.0) * 0.04;
    const tipY = -1.66;
    const tipZ = -0.56;
    const sparkPulse = 0.15 + 0.11 * Math.abs(Math.sin(timeSec * 14.0));
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + timeSec * 7.0;
      const r = (i % 2 === 0 ? 1.0 : 0.55) * sparkPulse;
      pts.push({
        x: tipX + Math.cos(a) * r,
        y: tipY + Math.sin(a) * r,
        z: tipZ + Math.cos(a * 1.7) * r * 0.6,
        nx: 0,
        ny: 0,
        nz: 1,
        customLum: 1.0,
      });
    }

    // 5. Bold Figure-8 Wind-Up Key sticking out the back (-z) with clear hollow holes
    const keyWobble = Math.sin(timeSec * 2.4) * 0.22;
    const cosK = Math.cos(keyWobble);
    const sinK = Math.sin(keyWobble);
    const pushKeyPt = (kx, ky, kz, nx, ny, nz) => {
      const rx = kx * cosK - ky * sinK;
      const ry = kx * sinK + ky * cosK;
      const rnx = nx * cosK - ny * sinK;
      const rny = nx * sinK + ny * cosK;
      pts.push({ x: rx, y: ry + 0.04, z: kz, nx: rnx, ny: rny, nz, customLum: 0.96 });
    };

    // Stem along -z
    for (let z = -0.96; z >= -1.46; z -= 0.07) {
      for (let a = 0; a < Math.PI * 2; a += 0.55) {
        pushKeyPt(Math.cos(a) * 0.11, Math.sin(a) * 0.11, z, Math.cos(a), Math.sin(a), 0);
      }
    }

    // Two large hollow circular loops (figure-8 paddle in YZ plane)
    const addKeyLoop = (cy, cz) => {
      const loopR = 0.40;
      const tubeR = 0.09;
      for (let t = 0; t < Math.PI * 2; t += 0.16) {
        for (let p = 0; p < Math.PI * 2; p += 0.65) {
          const ct = Math.cos(t), st = Math.sin(t);
          const cp = Math.cos(p), sp = Math.sin(p);
          const ky = cy + (loopR + tubeR * cp) * ct;
          const kz = cz + (loopR + tubeR * cp) * st;
          const kx = tubeR * sp;
          pushKeyPt(kx, ky, kz, sp, cp * ct, cp * st);
        }
      }
    };
    addKeyLoop(-0.38, -1.86);
    addKeyLoop(0.38, -1.86);

    return pts;
  }

  const MESHES = {
    torus: buildTorusPoints(),
    chrono: buildChronoPoints(),
    server: buildServerMatrixPoints(),
    fantasy: buildDarkFantasyPoints(),
    asterisk: buildAsteriskPoints(),
  };

  function renderMeshToGrid(meshName, cols, rows, rx, ry, rz, zoom, rasterMode, timeSec = 0) {
    const pts = meshName === "sakibomb" ? buildSakiBombDynamicPoints(timeSec) : (MESHES[meshName] || MESHES.torus);
    const ramp = rasterMode === "blocks" ? BLOCK_RAMP : ASCII_RAMP;
    const size = cols * rows;
    const zBuf = new Float32Array(size);
    zBuf.fill(-1e9);
    const lumBuf = new Float32Array(size);

    const lx = 0.45, ly = -0.55, lz = 0.72;
    const fov = Math.min(cols * 0.56, rows * 1.08) * zoom;
    const dist = 4.6;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const [x, y, z] = rotatePoint(p.x, p.y, p.z, rx, ry, rz);
      const [nx, ny, nz] = rotatePoint(p.nx, p.ny, p.nz, rx, ry, rz);

      const invZ = 1 / (dist - z);
      const sx = Math.floor(cols * 0.5 + x * fov * invZ * 1.85);
      const sy = Math.floor(rows * 0.5 + y * fov * invZ * 0.92);

      if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) continue;
      const idx = sy * cols + sx;
      if (invZ > zBuf[idx]) {
        zBuf[idx] = invZ;
        let lum;
        if (typeof p.customLum === "number") {
          lum = p.customLum;
        } else {
          lum = Math.max(0.2, nx * lx + ny * ly + nz * lz);
          if (p.bodyDim) lum = Math.min(0.50, lum * 0.52);
          if (p.bright) lum = Math.min(1.0, lum + 0.32);
        }
        lumBuf[idx] = Math.min(1.0, lum);
      }
    }

    const lines = new Array(rows);
    for (let r = 0; r < rows; r++) {
      let rowStr = "";
      const rowOff = r * cols;
      for (let c = 0; c < cols; c++) {
        const l = lumBuf[rowOff + c];
        if (l <= 0.01) {
          rowStr += " ";
        } else {
          const ci = Math.min(ramp.length - 1, Math.max(1, Math.floor(l * (ramp.length - 1))));
          rowStr += ramp[ci];
        }
      }
      lines[r] = rowStr;
    }
    return lines;
  }

  return { renderMeshToGrid };
})();
