import { C, anim, group, rect, ellipse, fill, stroke, trim, star, path, layer, composition } from "./builder";

/* ---------- Analytics: dashboard card with growing bars and a line that draws itself ---------- */
export const analytics = (() => {
  const OP = 240;
  const bars = [46, 72, 58, 96, 80].map((h, i) => {
    const t0 = 20 + i * 10;
    return group(
      [rect(18, h, 5, [0, -h / 2]), fill(i === 3 ? C.blue : i % 2 ? C.sky : C.line)],
      {
        p: [-64 + i * 32, 70],
        s: anim([[0, [100, 0]], [t0, [100, 0]], [t0 + 40, [100, 100]], [190, [100, 100]], [225, [100, 0]], [OP, [100, 0]]]),
      }
    );
  });
  const line = group(
    [
      path([[-80, 10], [-48, -18], [-16, -4], [16, -44], [48, -26], [80, -62]]),
      stroke(C.indigo, 4.5),
      trim(0, anim([[0, 0], [60, 0], [130, 100], [190, 100], [225, 0], [OP, 0]])),
    ],
    {}
  );
  const dot = group([ellipse(12), fill(C.indigo), ellipse(22), stroke(C.indigo, 2, 35)], {
    p: [80, -62],
    s: anim([[0, [0, 0]], [125, [0, 0]], [145, [115, 115]], [155, [100, 100]], [195, [100, 100]], [215, [0, 0]], [OP, [0, 0]]]),
  });
  return composition("analytics", 240, 200, OP, [
    layer("card", [group([rect(208, 176, 18), fill(C.white), stroke(C.line, 2)], {})], { p: [120, 100] }),
    layer("header", [group([rect(54, 8, 4, [-62, -68]), fill(C.navy, 80)], {}), group([rect(30, 8, 4, [-24, -68]), fill(C.line)], {})], { p: [120, 100] }),
    layer("grid", [group([path([[-84, 70], [84, 70]]), stroke(C.line, 2)], {})], { p: [120, 100] }),
    layer("bars", bars, { p: [120, 100] }),
    layer("line", [line], { p: [120, 100] }),
    layer("dot", [dot], { p: [120, 100] }),
  ]);
})();

/* ---------- Shield: pops in, outline draws, tick appears, protective rings pulse ---------- */
export const shield = (() => {
  const OP = 240;
  const verts = [[0, -62], [50, -44], [50, 0], [0, 64], [-50, 0], [-50, -44]];
  const inT = [[0, 0], [0, 0], [0, 0], [28, -18], [0, 30], [0, 0]];
  const outT = [[0, 0], [0, 0], [0, 30], [-28, -18], [0, 0], [0, 0]];
  const ring = (delay) =>
    layer("ring", [group([ellipse(120), stroke(C.sky, 3)], {})], {
      p: [100, 100],
      s: anim([[0, [80, 80, 100]], [delay, [80, 80, 100]], [delay + 90, [150, 150, 100]], [OP, [150, 150, 100]]]),
      o: anim([[0, 0], [delay, 0], [delay + 5, 70], [delay + 90, 0], [OP, 0]]),
    });
  return composition("shield", 200, 200, OP, [
    ring(60),
    ring(130),
    layer(
      "shield",
      [
        group([path(verts, true, inT, outT), fill(C.blue)], {}),
        group([path(verts, true, inT, outT), stroke(C.sky, 5), trim(0, anim([[0, 0], [10, 0], [60, 100], [OP, 100]]))], {}),
      ],
      { p: [100, 100], s: anim([[0, [0, 0, 100]], [22, [112, 112, 100]], [34, [100, 100, 100]], [OP, [100, 100, 100]]]) }
    ),
    layer(
      "tick",
      [group([path([[-20, 2], [-6, 17], [22, -14]]), stroke(C.white, 8), trim(0, anim([[0, 0], [40, 0], [70, 100], [OP, 100]]))], {})],
      { p: [100, 100] }
    ),
  ]);
})();

/* ---------- Network: one central hub connected to six services, with signals flowing out ---------- */
export const network = (() => {
  const OP = 360;
  const R = 72;
  const colors = [C.blue, C.cyan, C.green, C.indigo, C.sky, C.blue];
  const nodes = colors.map((c, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * R;
    const y = Math.sin(a) * R;
    const t0 = (i * 40) % OP;
    return [
      group([path([[0, 0], [x, y]]), stroke(C.line, 2.5)], {}),
      group([ellipse(8), fill(c)], {
        // Signal travels hub → node between t0 and t0+60, hidden the rest of the loop.
        p: anim([...(t0 ? [[0, [0, 0], "hold"]] : []), [t0, [0, 0]], [t0 + 60, [x, y], "hold"], [t0 + 61, [0, 0], "hold"], [OP, [0, 0]]], { linear: true }),
        o: anim([...(t0 ? [[0, 0, "hold"]] : []), [t0, 100, "hold"], [t0 + 60, 0, "hold"], [OP, 0]]),
      }),
      group([ellipse(28), fill(C.white), stroke(c, 4)], { p: [x, y] }),
      group([ellipse(10), fill(c)], { p: [x, y] }),
    ];
  });
  return composition("network", 220, 220, OP, [
    layer("orbit", [group([ellipse(R * 2), stroke(C.line, 1.5, 70)], {})], { p: [110, 110] }),
    layer("nodes", nodes.flat(), { p: [110, 110], r: anim([[0, 0], [OP, 60]], { linear: true }) }),
    layer("halo", [group([ellipse(46), fill(C.sky, 35)], {})], {
      p: [110, 110],
      s: anim([[0, [100, 100, 100]], [90, [150, 150, 100]], [180, [100, 100, 100]], [270, [150, 150, 100]], [OP, [100, 100, 100]]]),
    }),
    layer("hub", [group([ellipse(44), fill(C.navy)], {}), group([star(4, 11, 4.5, 0), fill(C.white)], {})], {
      p: [110, 110],
      r: anim([[0, 0], [OP, 90]]),
    }),
  ]);
})();

/* ---------- Gears: two meshing gears (implementation / configuration) ---------- */
export const gears = (() => {
  const OP = 240;
  // Round body + rectangular teeth + a centre hole (shapes listed back-to-front).
  const gear = (teeth, r, c, hole) => [
    ...Array.from({ length: teeth }, (_, i) => group([rect(r * 0.42, r * 0.5, 3, [0, -r]), fill(c)], { r: (360 / teeth) * i })),
    group([ellipse(r * 2), fill(c)], {}),
    group([ellipse(hole * 2), fill(C.white)], {}),
    group([ellipse(hole * 0.9), fill(c)], {}),
  ];
  return composition("gears", 220, 180, OP, [
    layer("big", gear(10, 50, C.blue, 18), { p: [86, 98], r: anim([[0, 0], [OP, 72]], { linear: true }) }),
    layer("small", gear(8, 32, C.sky, 11), { p: [158, 58], r: anim([[0, 22.5], [OP, 22.5 - 90]], { linear: true }) }),
  ]);
})();

/* ---------- Success: circle draws, fills, tick appears (plays once) ---------- */
export const success = composition("success", 160, 160, 100, [
  layer("ring", [group([ellipse(112), stroke(C.green, 6), trim(0, anim([[0, 0], [35, 100]]))], {})], { p: [80, 80], r: -90 }),
  layer("disc", [group([ellipse(112), fill(C.green)], {})], {
    p: [80, 80],
    s: anim([[0, [0, 0, 100]], [30, [0, 0, 100]], [50, [108, 108, 100]], [60, [100, 100, 100]]]),
  }),
  layer("tick", [group([path([[-24, 2], [-7, 20], [26, -16]]), stroke(C.white, 9), trim(0, anim([[0, 0], [50, 0], [80, 100]]))], {})], {
    p: [80, 80],
  }),
]);

/* ---------- Pulse: radar rings (live status / support) ---------- */
export const pulse = (() => {
  const OP = 180;
  const ring = (offset) => {
    // Each ring grows 0→100% of its cycle; offset rings start part-way so the loop is seamless.
    const f = offset / OP;
    const mid = 30 + 70 * (1 - f);
    const keys = offset
      ? [[0, [mid, mid, 100]], [offset, [100, 100, 100], "hold"], [offset + 1, [30, 30, 100]], [OP, [mid, mid, 100]]]
      : [[0, [30, 30, 100]], [OP, [100, 100, 100]]];
    const okeys = offset
      ? [[0, 80 * f], [offset, 0, "hold"], [offset + 1, 80], [OP, 80 * f]]
      : [[0, 80], [OP, 0]];
    return layer("ring", [group([ellipse(100), fill(C.green, 40)], {})], {
      p: [60, 60],
      s: anim(keys, { linear: true }),
      o: anim(okeys, { linear: true }),
    });
  };
  return composition("pulse", 120, 120, OP, [
    ring(0),
    ring(60),
    ring(120),
    layer("core", [group([ellipse(26), fill(C.green)], {}), group([ellipse(26), stroke(C.white, 4)], {})], { p: [60, 60] }),
  ]);
})();

/* ---------- Heartbeat: ECG line sweeping across (healthcare) ---------- */
export const heartbeat = (() => {
  const OP = 150;
  const pts = [[-90, 0], [-40, 0], [-30, -10], [-20, 0], [-10, 0], [-2, 30], [8, -48], [18, 18], [26, 0], [44, 0], [54, -14], [66, 0], [90, 0]];
  return composition("heartbeat", 200, 120, OP, [
    layer("track", [group([path(pts), stroke(C.line, 4)], {})], { p: [100, 60] }),
    layer(
      "beat",
      [
        group(
          [
            path(pts),
            stroke(C.blue, 5),
            trim(anim([[0, 0], [30, 0], [OP, 100]], { linear: true }), anim([[0, 0], [OP - 30, 100], [OP, 100]], { linear: true })),
          ],
          {}
        ),
      ],
      { p: [100, 60] }
    ),
  ]);
})();

/* ---------- Scroll cue: mouse outline with a moving wheel dot ---------- */
export const scrollCue = composition("scroll", 60, 90, 90, [
  layer("mouse", [group([rect(30, 48, 15), stroke(C.navy, 3, 70)], {})], { p: [30, 45] }),
  layer("wheel", [group([rect(5, 10, 2.5), fill(C.blue)], {})], {
    p: anim([[0, [30, 33, 0]], [55, [30, 48, 0]], [90, [30, 48, 0]]]),
    o: anim([[0, 100], [45, 100], [60, 0], [90, 0]]),
  }),
]);

export default { analytics, shield, network, gears, success, pulse, heartbeat, scrollCue };
