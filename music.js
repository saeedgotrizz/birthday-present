/* Tayar dhun ki files (art/*.m4a): phone ko live music nahi banana parta */
window.Music = (() => {
  let ctx, on = false, mode = 'soft', cur, song; const buf = {}, btn = document.getElementById('music');
  const load = m => buf[m] ||= fetch(`art/${m}.m4a`).then(r => r.arrayBuffer()).then(a => new Promise((y, n) => ctx.decodeAudioData(a, y, n)));
  function fade(c) { if (!c) return; c.g.gain.setTargetAtTime(0, ctx.currentTime, .4); c.n.stop(ctx.currentTime + 2.5); }
  async function swap() {
    const m = mode; let b; try { b = await load(m); } catch { delete buf[m]; return; }
    if (!on || m !== mode || cur?.m === m) return;
    fade(cur); const n = ctx.createBufferSource(), g = ctx.createGain(); n.buffer = b; n.loop = true; n.loopStart = .25; n.loopEnd = Math.min(b.duration, .25 + { soft: 53.76, sad: 16.32, cake: 16.24 }[m]);
    g.gain.value = 0; g.gain.setTargetAtTime(.8, ctx.currentTime, .3); n.connect(g).connect(ctx.destination); n.start(0, .25); cur = { n, g, m };
  }
  const show = () => { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on'); if (on) btn.classList.add('used'); };
  return {
    get on() { return on; },
    async play(v) {
      if (window.SONG) { song ||= Object.assign(new Audio(window.SONG), { loop: true }); if (v) { try { await song.play(); } catch { return; } } else song.pause(); on = v; show(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx ||= new AC();
      if (!v) { on = false; show(); ctx.suspend(); return; }
      ctx.resume().then(() => { on = true; show(); swap(); });
    },
    mode(m) { if (m === mode) return; mode = m; if (on && !window.SONG) swap(); }
  };
})();
