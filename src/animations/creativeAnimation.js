// Creative / Art Animation — only el, rc, sr shapes (no sh path shapes)
const creativeAnimation = {
    v: "5.7.4", fr: 30, ip: 0, op: 120, w: 400, h: 400,
    nm: "Creative Art", ddd: 0, assets: [],
    layers: [
        {
            ddd: 0, ind: 1, ty: 4, nm: "BG Glow", sr: 1,
            ks: {
                o: { a: 1, k: [{ t: 0, s: [25] }, { t: 60, s: [55] }, { t: 120, s: [25] }] },
                r: { a: 0, k: 0 }, p: { a: 0, k: [200, 200, 0] }, a: { a: 0, k: [0, 0, 0] },
                s: { a: 1, k: [{ i: { x: [0.5, 0.5], y: [1, 1] }, o: { x: [0.5, 0.5], y: [0, 0] }, t: 0, s: [90, 90, 100] }, { t: 60, s: [110, 110, 100] }, { t: 120, s: [90, 90, 100] }] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { d: 1, ty: "el", s: { a: 0, k: [280, 280] }, p: { a: 0, k: [0, 0] }, nm: "Ellipse" },
                    { ty: "fl", c: { a: 0, k: [1, 0.596, 0, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "BG"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 2, ty: 4, nm: "Palette", sr: 1,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 1, k: [{ i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] }, t: 0, s: [-8] }, { t: 60, s: [8] }, { t: 120, s: [-8] }] },
                p: { a: 0, k: [200, 215, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { d: 1, ty: "el", s: { a: 0, k: [160, 140] }, p: { a: 0, k: [0, 0] }, nm: "Palette" },
                    { ty: "fl", c: { a: 0, k: [1, 0.97, 0.88, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "st", c: { a: 0, k: [1, 0.596, 0, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 6 }, lc: 2, lj: 2, nm: "Stroke" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Palette"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 3, ty: 4, nm: "Dot Red", sr: 1,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 1, k: [{ t: 0, s: [0] }, { t: 120, s: [360] }] },
                p: { a: 0, k: [150, 175, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { d: 1, ty: "el", s: { a: 0, k: [36, 36] }, p: { a: 0, k: [0, 0] }, nm: "Dot" },
                    { ty: "fl", c: { a: 0, k: [1, 0.35, 0.1, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Dot Red"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 4, ty: 4, nm: "Dot Yellow", sr: 1,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 1, k: [{ t: 0, s: [0] }, { t: 120, s: [-360] }] },
                p: { a: 0, k: [258, 175, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { d: 1, ty: "el", s: { a: 0, k: [36, 36] }, p: { a: 0, k: [0, 0] }, nm: "Dot" },
                    { ty: "fl", c: { a: 0, k: [1, 0.84, 0.1, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Dot Yellow"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 5, ty: 4, nm: "Dot Deep Orange", sr: 1,
            ks: {
                o: { a: 0, k: 100 }, r: { a: 0, k: 0 },
                p: {
                    a: 1, k: [
                        { i: { x: 0.5, y: 1 }, o: { x: 0.5, y: 0 }, t: 0, s: [200, 265, 0], to: [0, -8, 0], ti: [0, 8, 0] },
                        { t: 60, s: [200, 217, 0] },
                        { i: { x: 0.5, y: 1 }, o: { x: 0.5, y: 0 }, t: 60, s: [200, 217, 0], to: [0, 8, 0], ti: [0, -8, 0] },
                        { t: 120, s: [200, 265, 0] }
                    ]
                },
                a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { d: 1, ty: "el", s: { a: 0, k: [36, 36] }, p: { a: 0, k: [0, 0] }, nm: "Dot" },
                    { ty: "fl", c: { a: 0, k: [0.878, 0.349, 0, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Dot Deep"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 6, ty: 4, nm: "Brush", sr: 1,
            ks: {
                o: { a: 0, k: 100 },
                r: { a: 1, k: [{ t: 0, s: [-18] }, { t: 30, s: [18] }, { t: 60, s: [-18] }, { t: 90, s: [18] }, { t: 120, s: [-18] }] },
                p: { a: 0, k: [200, 205, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [
                {
                    ty: "gr", it: [
                        { ty: "rc", d: 1, s: { a: 0, k: [12, 100] }, p: { a: 0, k: [0, -25] }, r: { a: 0, k: 6 }, nm: "Handle" },
                        { ty: "fl", c: { a: 0, k: [0.55, 0.32, 0.08, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                    ], nm: "Handle"
                },
                {
                    ty: "gr", it: [
                        { ty: "rc", d: 1, s: { a: 0, k: [14, 30] }, p: { a: 0, k: [0, 40] }, r: { a: 0, k: 7 }, nm: "Bristle" },
                        { ty: "fl", c: { a: 0, k: [1, 0.596, 0, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                    ], nm: "Bristle"
                }
            ],
            ip: 0, op: 120, st: 0, bm: 0
        }
    ],
    markers: []
};
export default creativeAnimation;
