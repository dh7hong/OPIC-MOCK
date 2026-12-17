/**
 * Slows speech down without lowering its pitch (WSOLA: waveform-similarity
 * overlap-add). Playing a buffer at a lower playbackRate would make the
 * voice drop like a tape running slow; this instead repeats short stretches
 * of the waveform, each one placed where it lines up with the last, so the
 * voice keeps its pitch and only the pace changes.
 *
 * `tempo` is the speed relative to the original: 0.7 plays at 70% speed,
 * making the audio about 1.43 times as long.
 */
export function timeStretch(ac: BaseAudioContext, input: AudioBuffer, tempo: number): AudioBuffer {
  if (!(tempo > 0) || Math.abs(tempo - 1) < 0.01) return input;

  const sr = input.sampleRate;
  const channels = input.numberOfChannels;
  const len = input.length;
  const src = Array.from({ length: channels }, (_, c) => input.getChannelData(c));

  // Frames are matched on a mono mix.
  const mono = new Float32Array(len);
  for (const data of src) for (let i = 0; i < len; i++) mono[i] += data[i] / channels;

  const frame = Math.max(64, Math.round(sr * 0.04) & ~1); // 40 ms
  const synthHop = frame / 2;
  const analysisHop = synthHop * tempo;
  const tolerance = Math.round(sr * 0.01); // search ±10 ms for the best fit

  const win = new Float32Array(frame);
  for (let i = 0; i < frame; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / frame);

  const outLen = Math.ceil(len / tempo) + frame;
  const out = Array.from({ length: channels }, () => new Float32Array(outLen));
  const norm = new Float32Array(outLen);

  let prev = 0;
  let written = 0;
  for (let k = 0; ; k++) {
    const outPos = k * synthHop;
    const nominal = Math.round(k * analysisHop);
    if (nominal >= len || outPos + frame > outLen) break;

    let best = Math.min(nominal, Math.max(0, len - frame));
    if (k > 0) {
      // Where the previous frame would naturally have continued.
      const target = prev + synthHop;
      const lo = Math.max(0, nominal - tolerance);
      const hi = Math.min(len - frame, nominal + tolerance);
      let bestScore = -Infinity;
      // Coarse steps keep this fast; speech is smooth enough at this scale.
      for (let p = lo; p <= hi; p += 2) {
        let score = 0;
        for (let i = 0; i < frame; i += 4) {
          const t = target + i;
          if (t >= len) break;
          score += mono[t] * mono[p + i];
        }
        if (score > bestScore) {
          bestScore = score;
          best = p;
        }
      }
    }

    for (let i = 0; i < frame; i++) {
      const s = best + i;
      if (s >= len) break;
      const w = win[i];
      for (let c = 0; c < channels; c++) out[c][outPos + i] += w * src[c][s];
      norm[outPos + i] += w;
    }
    written = outPos + frame;
    prev = best;
  }

  const finalLen = Math.max(1, Math.min(outLen, written));
  const result = ac.createBuffer(channels, finalLen, sr);
  for (let c = 0; c < channels; c++) {
    const data = out[c];
    for (let i = 0; i < finalLen; i++) if (norm[i] > 1e-3) data[i] /= norm[i];
    result.copyToChannel(data.subarray(0, finalLen), c);
  }
  return result;
}
