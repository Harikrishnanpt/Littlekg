// Worksheet Animation — only el, rc, sr shapes (no sh path shapes)
const worksheetAnimation = {
    v: "5.7.4", fr: 30, ip: 0, op: 120, w: 400, h: 400,
    nm: "Worksheet", ddd: 0, assets: [],
    layers: [
        {
            ddd: 0, ind: 1, ty: 4, nm: "Paper", sr: 1,
            ks: {
                o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [200, 215, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { ty: "rc", d: 1, s: { a: 0, k: [210, 270] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 18 }, nm: "Rect" },
                    { ty: "fl", c: { a: 0, k: [1, 0.97, 0.88, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "st", c: { a: 0, k: [1, 0.596, 0, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 5 }, lc: 2, lj: 2, nm: "Stroke" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Paper"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 2, ty: 4, nm: "Line 1", sr: 1,
            ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [200, 145, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { ty: "rc", d: 1, s: { a: 0, k: [140, 8] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 4 }, nm: "Rect" },
                    { ty: "fl", c: { a: 0, k: [1, 0.75, 0.3, 1] }, o: { a: 0, k: 60 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Line 1"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 3, ty: 4, nm: "Line 2", sr: 1,
            ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [200, 185, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { ty: "rc", d: 1, s: { a: 0, k: [140, 8] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 4 }, nm: "Rect" },
                    { ty: "fl", c: { a: 0, k: [1, 0.75, 0.3, 1] }, o: { a: 0, k: 60 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Line 2"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 4, ty: 4, nm: "Line 3", sr: 1,
            ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [190, 225, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { ty: "rc", d: 1, s: { a: 0, k: [120, 8] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 4 }, nm: "Rect" },
                    { ty: "fl", c: { a: 0, k: [1, 0.75, 0.3, 1] }, o: { a: 0, k: 60 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Line 3"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 5, ty: 4, nm: "Pencil Body", sr: 1,
            ks: {
                o: { a: 0, k: 100 }, r: { a: 0, k: -35 },
                p: {
                    a: 1, k: [
                        { i: { x: 0.5, y: 1 }, o: { x: 0.5, y: 0 }, t: 0, s: [135, 140, 0], to: [18, 8, 0], ti: [-18, -8, 0] },
                        { i: { x: 0.5, y: 1 }, o: { x: 0.5, y: 0 }, t: 40, s: [243, 188, 0], to: [-8, 14, 0], ti: [8, -14, 0] },
                        { i: { x: 0.5, y: 1 }, o: { x: 0.5, y: 0 }, t: 80, s: [147, 224, 0], to: [18, -5, 0], ti: [-18, 5, 0] },
                        { t: 120, s: [135, 140, 0] }
                    ]
                },
                a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] }
            },
            ao: 0,
            shapes: [
                {
                    ty: "gr", it: [
                        { ty: "rc", d: 1, s: { a: 0, k: [16, 110] }, p: { a: 0, k: [0, -10] }, r: { a: 0, k: 6 }, nm: "Body" },
                        { ty: "fl", c: { a: 0, k: [1, 0.84, 0.2, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                    ], nm: "Body"
                },
                {
                    ty: "gr", it: [
                        { ty: "rc", d: 1, s: { a: 0, k: [16, 22] }, p: { a: 0, k: [0, 55] }, r: { a: 0, k: 4 }, nm: "Tip" },
                        { ty: "fl", c: { a: 0, k: [0.6, 0.35, 0.1, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                    ], nm: "Tip"
                },
                {
                    ty: "gr", it: [
                        { d: 1, ty: "el", s: { a: 0, k: [12, 12] }, p: { a: 0, k: [0, 70] }, nm: "Lead" },
                        { ty: "fl", c: { a: 0, k: [0.2, 0.2, 0.2, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                    ], nm: "Lead"
                }
            ],
            ip: 0, op: 120, st: 0, bm: 0
        },
        {
            ddd: 0, ind: 6, ty: 4, nm: "Star badge", sr: 1,
            ks: {
                o: { a: 1, k: [{ i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] }, t: 20, s: [0] }, { t: 45, s: [100] }, { t: 100, s: [100] }, { t: 120, s: [0] }] },
                r: { a: 1, k: [{ i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] }, t: 20, s: [0] }, { t: 50, s: [360] }] },
                p: { a: 0, k: [310, 115, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [85, 85, 100] }
            },
            ao: 0,
            shapes: [{
                ty: "gr", it: [
                    { ty: "sr", sy: 1, d: 1, pt: { a: 0, k: 5 }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, ir: { a: 0, k: 18 }, is: { a: 0, k: 0 }, or: { a: 0, k: 35 }, os: { a: 0, k: 0 }, nm: "Star" },
                    { ty: "fl", c: { a: 0, k: [1, 0.596, 0, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" },
                    { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 }, nm: "Transform" }
                ], nm: "Star"
            }],
            ip: 0, op: 120, st: 0, bm: 0
        }
    ],
    markers: []
};
export default worksheetAnimation;
