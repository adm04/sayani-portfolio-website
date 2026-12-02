"use client";

import { useEffect } from "react";

const N = 16; // trail points fed to the shader

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
uniform sampler2D tex;uniform vec2 res,img,pos;uniform float time;uniform vec3 pts[${N}];
vec2 cover(vec2 uv){float ca=res.x/res.y,ia=img.x/img.y;
 if(ia>ca){float s=ca/ia;uv.x=pos.x*(1.-s)+uv.x*s;}else{float s=ia/ca;uv.y=pos.y*(1.-s)+uv.y*s;}return uv;}
void main(){vec2 px=gl_FragCoord.xy;vec2 off=vec2(0.);
 for(int i=0;i<${N};i++){vec3 q=pts[i];if(q.z<.005)continue;vec2 d=px-q.xy;float r=length(d);
  float f=exp(-r*r/(9000.))*q.z;off+=d/(r+1.)*f*sin(r*.06-time*9.)*14.;}
 vec2 uv=px/res;vec2 o=off/res;
 float rr=texture2D(tex,cover(uv-o*1.25)).r,gg=texture2D(tex,cover(uv-o)).g,bb=texture2D(tex,cover(uv-o*.75)).b;
 gl_FragColor=vec4(rr,gg,bb,1.);}`;

// Water-drop distortion with chromatic fringing on [data-ripple] images, like bergberg's WebGL hover.
export function Ripple() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;pointer-events:none;display:block";
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false });
    if (!gl) return;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const [uRes, uImg, uPos, uTime, uPts] = ["res", "img", "pos", "time", "pts"].map(u);

    const pts = new Float32Array(N * 3);
    let head = 0;
    let img: HTMLImageElement | null = null;
    let last: { x: number; y: number } | null = null;
    let raf = 0;
    const dpr = Math.min(devicePixelRatio, 1.5);

    const attach = (next: HTMLImageElement) => {
      img = next;
      img.after(canvas);
      pts.fill(0);
      last = null;
      const pct = getComputedStyle(img).objectPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
      gl.uniform2f(uPos, pct[0], 1 - pct[1]);
      gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    };

    const frame = (t: number) => {
      if (!img) return;
      // Sit exactly on the image, including its hover zoom and centring transform.
      const cs = getComputedStyle(img);
      Object.assign(canvas.style, {
        left: `${img.offsetLeft}px`,
        top: `${img.offsetTop}px`,
        width: `${img.offsetWidth}px`,
        height: `${img.offsetHeight}px`,
        transform: cs.transform,
        transformOrigin: cs.transformOrigin,
      });
      const w = Math.round(img.offsetWidth * dpr);
      const h = Math.round(img.offsetHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      let alive = false;
      for (let i = 2; i < pts.length; i += 3) {
        pts[i] *= 0.95;
        if (pts[i] > 0.005) alive = true;
      }
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, t / 1000);
      gl.uniform3fv(uPts, pts);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (alive) raf = requestAnimationFrame(frame);
      else {
        canvas.remove();
        img = null;
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const box = (e.target as Element).closest?.("[data-ripple]");
      if (!box) return (last = null);
      const target =
        box.querySelector<HTMLImageElement>('[data-active="true"] [data-ripple-target]') ??
        box.querySelector<HTMLImageElement>("[data-ripple-target]") ??
        box.querySelector<HTMLImageElement>("img");
      if (!target?.complete || !target.naturalWidth) return;
      if (target !== img) attach(target);
      const r = canvas.getBoundingClientRect();
      if (!r.width) return;
      const x = ((e.clientX - r.left) / r.width) * canvas.width;
      const y = (1 - (e.clientY - r.top) / r.height) * canvas.height;
      const speed = last ? Math.hypot(x - last.x, y - last.y) : 0;
      last = { x, y };
      if (speed < 2) return;
      pts.set([x, y, Math.min(1, speed / 60)], (head++ % N) * 3);
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      canvas.remove();
    };
  }, []);

  return null;
}
