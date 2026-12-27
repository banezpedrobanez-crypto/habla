/* Diseñado y desarrollado por Pedro Bañez Paucar (PB) - 2026 */
'use strict';
/* ===== Aviso de mirada: revisa en TU celular si miras a la cámara (el video no sale de él) =====
   Usa MediaPipe Face Landmarker de Google (gratis, licencia Apache 2.0), guardado dentro de la app. */
const Gaze = {
  lm: null, loading: null,
  load() {
    if (this.lm) return Promise.resolve(this.lm);
    return this.loading || (this.loading = (async () => {
      const v = await import('./vendor/mediapipe/vision_bundle.mjs');
      this.lm = await v.FaceLandmarker.createFromOptions(
        { wasmLoaderPath: 'vendor/mediapipe/vision_wasm_internal.js', wasmBinaryPath: 'vendor/mediapipe/vision_wasm_internal.wasm' },
        { baseOptions: { modelAssetPath: 'vendor/mediapipe/face_landmarker.task' }, runningMode: 'VIDEO', numFaces: 1 });
      return this.lm;
    })().catch(e => { this.loading = null; throw e; }));
  },
  /* giro (izq/der) e inclinación (arriba/abajo) de la cara */
  pose(p) {
    const l = p[33], r = p[263], nose = p[1], chin = p[152];
    const mx = (l.x + r.x) / 2, my = (l.y + r.y) / 2;
    return { yaw: (nose.x - mx) / (Math.hypot(r.x - l.x, r.y - l.y) || 1), pitch: (nose.y - my) / ((chin.y - my) || 1) };
  },
  /* Devuelve un control: stop() entrega el porcentaje de tiempo mirando a la cámara */
  watch(video, onState) {
    let timer = null, stopped = false, ok = 0, total = 0, base = null; const first = [];
    this.load().then(lm => {
      if (stopped) return;
      timer = setInterval(() => {
        if (!video.videoWidth) return;
        let res; try { res = lm.detectForVideo(video, performance.now()); } catch (e) { return; }
        const face = res.faceLandmarks && res.faceLandmarks[0];
        if (!face) { total++; onState('none'); return; }
        const q = this.pose(face);
        if (!base) {
          first.push(q.pitch); if (first.length < 4) { onState('ok'); return; }
          first.sort((a, b) => a - b); base = Math.max(0.3, Math.min(0.55, first[2]));
        }
        const good = Math.abs(q.yaw) < 0.22 && Math.abs(q.pitch - base) < 0.1;
        total++; if (good) ok++; onState(good ? 'ok' : 'away');
      }, 450);
    }).catch(e => { console.warn(e); onState('off'); });
    return { stop: () => { stopped = true; clearInterval(timer); return total >= 6 ? Math.round(ok / total * 100) : null; } };
  }
};
