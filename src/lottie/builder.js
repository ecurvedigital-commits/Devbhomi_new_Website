// Tiny helpers for writing Lottie (Bodymovin) JSON in code, so every animation on the
// site is original, brand-coloured and needs no external file or network request.

export const C = {
  navy: [0.043, 0.145, 0.271, 1],
  blue: [0.118, 0.435, 0.851, 1],
  sky: [0.31, 0.702, 1, 1],
  cyan: [0.055, 0.647, 0.914, 1],
  green: [0.059, 0.616, 0.541, 1],
  indigo: [0.31, 0.275, 0.898, 1],
  white: [1, 1, 1, 1],
  light: [0.91, 0.945, 0.988, 1],
  line: [0.827, 0.89, 0.965, 1],
};

const EASE = { i: { x: 0.25, y: 1 }, o: { x: 0.6, y: 0 } };
const LINEAR = { i: { x: 1, y: 1 }, o: { x: 0, y: 0 } };

/** Static property. */
export const v = (k) => ({ a: 0, k });

/**
 * Animated property from [[time, value], ...]. Values may be numbers or arrays.
 * opts.linear for constant speed; a frame written as [t, value, "hold"] jumps to the next value.
 */
export const anim = (frames, opts = {}) => ({
  a: 1,
  k: frames.map(([t, val, hold], idx) => {
    const s = Array.isArray(val) ? val : [val];
    if (idx === frames.length - 1) return { t, s };
    return { t, s, ...(hold ? { h: 1 } : opts.linear ? LINEAR : EASE) };
  }),
});

export const tr = ({ p = [0, 0], a = [0, 0], s = [100, 100], r = 0, o = 100 } = {}) => ({
  ty: "tr",
  p: p.a !== undefined ? p : v(p),
  a: v(a),
  s: s.a !== undefined ? s : v(s),
  r: r.a !== undefined ? r : v(r),
  o: o.a !== undefined ? o : v(o),
  sk: v(0),
  sa: v(0),
});

export const group = (items, transform) => ({ ty: "gr", it: [...items, tr(transform)] });
export const rect = (w, h, r = 0, p = [0, 0]) => ({ ty: "rc", d: 1, s: v([w, h]), p: v(p), r: v(r) });
export const ellipse = (w, h = w, p = [0, 0]) => ({ ty: "el", d: 1, s: w.a !== undefined ? w : v([w, h]), p: v(p) });
export const fill = (c, o = 100) => ({ ty: "fl", c: v(c), o: o.a !== undefined ? o : v(o), r: 1 });
export const stroke = (c, w = 4, o = 100) => ({ ty: "st", c: v(c), o: o.a !== undefined ? o : v(o), w: v(w), lc: 2, lj: 2, ml: 4 });
export const trim = (s, e, o = 0) => ({ ty: "tm", s: s.a !== undefined ? s : v(s), e: e.a !== undefined ? e : v(e), o: o.a !== undefined ? o : v(o), m: 1 });
export const star = (points, outer, inner, roundness = 0) => ({
  ty: "sr", sy: 1, d: 1, pt: v(points), p: v([0, 0]), r: v(0), ir: v(inner), is: v(roundness), or: v(outer), os: v(roundness),
});

/**
 * Path from vertices; `inT`/`outT` are optional bezier tangents per vertex.
 * Arrays are copied: lottie-web converts tangents to absolute values in place,
 * so two paths sharing one array would be offset twice.
 */
const copyPts = (pts) => pts.map((p) => [...p]);
export const path = (verts, closed = false, inT, outT) => ({
  ty: "sh",
  ks: v({ c: closed, v: copyPts(verts), i: inT ? copyPts(inT) : verts.map(() => [0, 0]), o: outT ? copyPts(outT) : verts.map(() => [0, 0]) }),
});

let layerIndex = 0;
/** Shapes are listed back-to-front (Lottie itself draws the first shape on top). */
export const layer = (name, shapes, { p = [0, 0], s = [100, 100], r = 0, o = 100, op = 600 } = {}) => ({
  ddd: 0,
  ind: ++layerIndex,
  ty: 4,
  nm: name,
  sr: 1,
  ks: {
    o: o.a !== undefined ? o : v(o),
    r: r.a !== undefined ? r : v(r),
    p: p.a !== undefined ? p : v([...p, 0]),
    a: v([0, 0, 0]),
    s: s.a !== undefined ? s : v([...s, 100]),
  },
  ao: 0,
  shapes: [...shapes].reverse(),
  ip: 0,
  op,
  st: 0,
  bm: 0,
});

/** Lottie layers draw first-on-top, so pass them back-to-front and they are reversed here. */
export const composition = (name, w, h, op, layers) => ({
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op,
  w,
  h,
  nm: name,
  ddd: 0,
  assets: [],
  layers: [...layers].reverse().map((l) => ({ ...l, op })),
});
