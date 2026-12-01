// WebGL Curved Monochrome Phosphor CRT Post-Processing Renderer
// Takes a 2D offscreen terminal canvas and renders it with spherical barrel lens curvature,
// phosphor bloom/glow, horizontal scanlines, subtle dark-blue CRT tube reflection, and vignette.

window.CRTRenderer = class CRTRenderer {
  constructor(canvas, bufferCanvas) {
    this.canvas = canvas;
    this.bufferCanvas = bufferCanvas;
    this.gl = canvas.getContext("webgl", { alpha: false, antialias: true, preserveDrawingBuffer: false });

    if (!this.gl) {
      this.fallback2d = canvas.getContext("2d");
      return;
    }

    this._initGL();
  }

  _compileShader(type, source) {
    const gl = this.gl;
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("CRT shader compile error:", gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  _initGL() {
    const gl = this.gl;

    const vertSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        vUv.y = 1.0 - vUv.y;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision highp float;
      varying vec2 vUv;

      uniform sampler2D uTex;
      uniform vec2 uResolution;
      uniform vec3 uPhosphor;
      uniform float uCurvature;
      uniform float uScanlines;
      uniform float uGlow;
      uniform float uGain;
      uniform float uTime;

      vec2 warpUv(vec2 uv, float curveAmount) {
        vec2 cc = uv * 2.0 - 1.0;
        float k = curveAmount * 0.00145;
        vec2 offset = cc.yx * cc.yx * k;
        cc = cc + cc * offset;
        // Slight scale so warped corners breathe nicely inside the frame
        cc *= (1.0 + curveAmount * 0.00055);
        return cc * 0.5 + 0.5;
      }

      void main() {
        vec2 uv = warpUv(vUv, uCurvature);

        // Soft rounded CRT tube mask
        vec2 edge = abs(uv * 2.0 - 1.0);
        float corner = length(max(edge - vec2(0.925, 0.905), 0.0));
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || corner > 0.088) {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
          return;
        }

        float edgeFade = smoothstep(0.088, 0.025, corner);
        float borderVignette = smoothstep(1.0, 0.87, edge.x) * smoothstep(1.0, 0.86, edge.y);

        // Sample crisp monochrome luminance from terminal buffer
        float baseLum = texture2D(uTex, uv).r;

        // Multi-ring phosphor bloom
        vec2 texel = 1.0 / uResolution;
        float blur1 = 0.0;
        blur1 += texture2D(uTex, uv + vec2(texel.x * 2.0, 0.0)).r;
        blur1 += texture2D(uTex, uv - vec2(texel.x * 2.0, 0.0)).r;
        blur1 += texture2D(uTex, uv + vec2(0.0, texel.y * 2.0)).r;
        blur1 += texture2D(uTex, uv - vec2(0.0, texel.y * 2.0)).r;
        blur1 += texture2D(uTex, uv + vec2(texel.x * 1.5, texel.y * 1.5)).r;
        blur1 += texture2D(uTex, uv + vec2(-texel.x * 1.5, texel.y * 1.5)).r;
        blur1 += texture2D(uTex, uv + vec2(texel.x * 1.5, -texel.y * 1.5)).r;
        blur1 += texture2D(uTex, uv + vec2(-texel.x * 1.5, -texel.y * 1.5)).r;
        blur1 /= 8.0;

        float blur2 = 0.0;
        blur2 += texture2D(uTex, uv + vec2(texel.x * 6.0, 0.0)).r;
        blur2 += texture2D(uTex, uv - vec2(texel.x * 6.0, 0.0)).r;
        blur2 += texture2D(uTex, uv + vec2(0.0, texel.y * 6.0)).r;
        blur2 += texture2D(uTex, uv - vec2(0.0, texel.y * 6.0)).r;
        blur2 += texture2D(uTex, uv + vec2(texel.x * 4.5, texel.y * 4.5)).r;
        blur2 += texture2D(uTex, uv + vec2(-texel.x * 4.5, texel.y * 4.5)).r;
        blur2 += texture2D(uTex, uv + vec2(texel.x * 4.5, -texel.y * 4.5)).r;
        blur2 += texture2D(uTex, uv + vec2(-texel.x * 4.5, -texel.y * 4.5)).r;
        blur2 /= 8.0;

        float bloom = (blur1 * 0.58 + blur2 * 0.42) * uGlow;

        // Horizontal CRT scanlines (subtle enough to keep text razor-sharp and legible)
        float scan = 1.0;
        if (uScanlines > 0.5) {
          float linePhase = sin(uv.y * uResolution.y * 3.14159265 * 0.72);
          scan = 0.84 + 0.16 * (linePhase * linePhase);
        }

        // Subtle animated vertical refresh hum
        float flicker = 0.985 + 0.015 * sin(uTime * 14.0 + uv.y * 6.0);

        // Combine sharp phosphor + warm/bright core + bloom halo
        float core = baseLum * uGain * scan * flicker;
        vec3 phosphorCol = uPhosphor * (core + bloom * 0.92 * uGain);

        // Hotter highlight tint on dense solid phosphor blocks
        vec3 hotHighlight = mix(uPhosphor, vec3(1.0, 0.97, 0.90), 0.42);
        phosphorCol += hotHighlight * pow(max(baseLum, 0.0), 2.4) * 0.26 * uGain * scan;

        // Faint deep-blue/indigo glass tube ambient reflection like a real CRT
        float centerDist = length(uv - vec2(0.5, 0.48));
        vec3 glassBack = vec3(0.012, 0.022, 0.048) * smoothstep(0.85, 0.1, centerDist);
        glassBack += uPhosphor * 0.032 * smoothstep(0.9, 0.15, centerDist) * (0.4 + bloom);

        vec3 finalCol = (glassBack + phosphorCol) * borderVignette * edgeFade;

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `;

    const vs = this._compileShader(gl.VERTEX_SHADER, vertSrc);
    const fs = this._compileShader(gl.FRAGMENT_SHADER, fragSrc);

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);
    this.program = prog;

    const verts = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    this.uResolution = gl.getUniformLocation(prog, "uResolution");
    this.uPhosphor = gl.getUniformLocation(prog, "uPhosphor");
    this.uCurvature = gl.getUniformLocation(prog, "uCurvature");
    this.uScanlines = gl.getUniformLocation(prog, "uScanlines");
    this.uGlow = gl.getUniformLocation(prog, "uGlow");
    this.uGain = gl.getUniformLocation(prog, "uGain");
    this.uTime = gl.getUniformLocation(prog, "uTime");
  }

  // Maps client pointer coordinates through the same lens warp so hits match curved glyphs
  mapPointerToBuffer(clientX, clientY, curvature) {
    const rect = this.canvas.getBoundingClientRect();
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;

    let cx = nx * 2 - 1;
    let cy = ny * 2 - 1;
    const k = curvature * 0.00145;
    const ox = cy * cy * k;
    const oy = cx * cx * k;
    cx = (cx + cx * ox) * (1 + curvature * 0.00055);
    cy = (cy + cy * oy) * (1 + curvature * 0.00055);

    const u = cx * 0.5 + 0.5;
    const v = cy * 0.5 + 0.5;

    return {
      x: u * this.bufferCanvas.width,
      y: v * this.bufferCanvas.height,
      inside: u >= 0 && u <= 1 && v >= 0 && v <= 1,
    };
  }

  resize(cssWidth, cssHeight) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(cssWidth * dpr));
    const h = Math.max(240, Math.floor(cssHeight * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      if (this.gl) {
        this.gl.viewport(0, 0, w, h);
      }
    }
  }

  render(config, timeSec) {
    if (!this.gl) {
      if (this.fallback2d) {
        this.fallback2d.drawImage(this.bufferCanvas, 0, 0, this.canvas.width, this.canvas.height);
      }
      return;
    }

    const gl = this.gl;
    gl.useProgram(this.program);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bufferCanvas);

    const rgb = config.phosphorRgb;
    gl.uniform2f(this.uResolution, this.bufferCanvas.width, this.bufferCanvas.height);
    gl.uniform3f(this.uPhosphor, rgb[0], rgb[1], rgb[2]);
    gl.uniform1f(this.uCurvature, config.curvature);
    gl.uniform1f(this.uScanlines, config.scanlines ? 1.0 : 0.0);
    gl.uniform1f(this.uGlow, config.glow / 100);
    gl.uniform1f(this.uGain, config.gain / 100);
    gl.uniform1f(this.uTime, timeSec);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
};
