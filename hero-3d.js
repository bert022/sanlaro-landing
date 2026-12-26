(() => {
    const t = document.getElementById("hero-3d");
    if (!t) return;
    const o = t.getContext("2d", {
        alpha: !1
    });
    if (!o) return;
    const a = t.parentElement,
        e = window.matchMedia("(prefers-reduced-motion: reduce)"),
        n = window.matchMedia("(pointer: coarse)"),
        r = (t, o, a) => ({
            x: t,
            y: o,
            z: a
        }),
        s = (t, o) => r(t.x + o.x, t.y + o.y, t.z + o.z),
        i = (t, o) => r(t.x - o.x, t.y - o.y, t.z - o.z),
        c = (t, o) => r(t.x * o, t.y * o, t.z * o),
        h = (t, o) => t.x * o.x + t.y * o.y + t.z * o.z,
        l = t => {
            const o = Math.hypot(t.x, t.y, t.z) || 1;
            return r(t.x / o, t.y / o, t.z / o)
        },
        d = (t, o, a) => Math.max(o, Math.min(a, t)),
        p = (t, o, a) => t + (o - t) * a,
        f = (t, o) => {
            const a = Math.cos(o),
                e = Math.sin(o);
            return r(t.x, t.y * a - t.z * e, t.y * e + t.z * a)
        },
        u = (t, o) => {
            const a = Math.cos(o),
                e = Math.sin(o);
            return r(t.x * a + t.z * e, t.y, -t.x * e + t.z * a)
        },
        y = (t, o, a, e) => ((t, o) => {
            const a = Math.cos(o),
                e = Math.sin(o);
            return r(t.x * a - t.y * e, t.x * e + t.y * a, t.z)
        })(f(u(t, o), a), e),
        M = t => {
            const o = parseInt(t.slice(1), 16);
            return [o >> 16 & 255, o >> 8 & 255, 255 & o]
        },
        g = (t, o, a) => [p(t[0], o[0], a), p(t[1], o[1], a), p(t[2], o[2], a)],
        x = (t, o) => "rgba(" + (0 | t[0]) + "," + (0 | t[1]) + "," + (0 | t[2]) + "," + o + ")",
        m = M("#84CC16"),
        b = M("#BEF264"),
        P = [255, 255, 255],
        S = l(r(-.45, .75, -.6)),
        v = {
            t: 8.47,
            yaw: 0,
            pitch: .18,
            targetYaw: 0,
            targetPitch: .18,
            trails: [
                [],
                [],
                [],
                []
            ],
            sparks: [],
            last: 0,
            reduced: e.matches
        };
    let w = 0,
        C = !1,
        z = !0,
        I = 1,
        F = 1;

    function k(t, o) {
        const a = f(u(o, t.yaw), t.pitch);
        return r(a.x, a.y, a.z + t.D)
    }

    function R(t, o) {
        const a = t.f / Math.max(.2, o.z);
        return {
            x: t.cx + o.x * a,
            y: t.cy - o.y * a,
            s: a,
            z: o.z
        }
    }

    function D(t, o) {
        return R(t, k(t, o))
    }

    function E(t, o) {
        return {
            z: t,
            draw: o
        }
    }

    function T(t, a, e, n, r) {
        const s = o.createRadialGradient(t, a, 0, t, a, e);
        s.addColorStop(0, x(n, r)), s.addColorStop(.45, x(n, .35 * r)), s.addColorStop(1, x(n, 0)), o.fillStyle = s, o.beginPath(), o.arc(t, a, e, 0, 2 * Math.PI), o.fill()
    }

    function B(t, a, e, n, r, s) {
        o.lineCap = "round", o.lineJoin = "round", o.strokeStyle = n;
        let i = !1;
        const c = a.length,
            h = s ? c : c - 1;
        for (let n = 0; n < h; n++) {
            const s = (n + 1) % c;
            if (e && (!e(n) || !e(s))) {
                i && (o.stroke(), i = !1);
                continue
            }
            const h = D(t, a[n]),
                l = D(t, a[s]);
            o.lineWidth = Math.max(.6, r * (h.s + l.s) * .5), i || (o.beginPath(), o.moveTo(h.x, h.y), i = !0), o.lineTo(l.x, l.y)
        }
        i && o.stroke()
    }

    function A(t, o, a) {
        const e = k(t, o),
            n = R(t, e);
        return {
            cv: e,
            pc: n,
            R: a * n.s * (e.z / Math.sqrt(Math.max(.01, e.z * e.z - a * a)))
        }
    }

    function G(t, a, e, n, h, d) {
        const {
            cv: M,
            pc: g,
            R: x
        } = A(t, a, e);
        o.save();
        const m = g.x + S.x * x * .55,
            b = g.y - S.y * x * .55,
            P = o.createRadialGradient(m, b, .05 * x, g.x, g.y, 1.05 * x);
        P.addColorStop(0, "#FFFFFF"), P.addColorStop(.4, "#F1F5F9"), P.addColorStop(.75, "#CBD5E1"), P.addColorStop(1, "#64748B"), o.beginPath(), o.arc(g.x, g.y, x, 0, 2 * Math.PI), o.fillStyle = P, o.fill();
        const v = o => {
                const e = l(i(o, a));
                return f(u(e, t.yaw), t.pitch).z < .06
            },
            w = [{
                n: r(1, 0, 0),
                u: r(0, 1, 0),
                v: r(0, 0, 1),
                flip: !1
            }, {
                n: r(-1, 0, 0),
                u: r(0, 1, 0),
                v: r(0, 0, 1),
                flip: !1
            }, {
                n: r(0, 1, 0),
                u: r(0, 0, 1),
                v: r(1, 0, 0),
                flip: !0
            }, {
                n: r(0, -1, 0),
                u: r(0, 0, 1),
                v: r(1, 0, 0),
                flip: !0
            }, {
                n: r(0, 0, 1),
                u: r(1, 0, 0),
                v: r(0, 1, 0),
                flip: !1
            }, {
                n: r(0, 0, -1),
                u: r(1, 0, 0),
                v: r(0, 1, 0),
                flip: !1
            }],
            C = (t, o, r) => {
                return i = s(t.n, s(c(t.u, o), c(t.v, r))), s(a, c(y(l(i), n, h, d), 1.003 * e));
                var i
            },
            z = [];
        for (const t of w) {
            for (const o of [-1 / 3, 1 / 3]) {
                const a = [];
                for (let e = 0; e <= 22; e++) {
                    const n = 2 * e / 22 - 1;
                    a.push(t.flip ? C(t, n, o) : C(t, o, n))
                }
                z.push({
                    pts: a,
                    w: .034,
                    col: "rgba(15,23,42,0.9)"
                })
            }
            if (t.n.x + t.n.y + t.n.z > 0)
                for (const o of [
                        [-1, -1, 1, -1],
                        [1, -1, 1, 1],
                        [1, 1, -1, 1],
                        [-1, 1, -1, -1]
                    ]) {
                    const a = [];
                    for (let e = 0; e <= 22; e++) {
                        const n = e / 22;
                        a.push(C(t, p(o[0], o[2], n), p(o[1], o[3], n)))
                    }
                    z.push({
                        pts: a,
                        w: .034,
                        col: "rgba(15,23,42,0.9)"
                    })
                }
        }
        o.save(), o.beginPath(), o.arc(g.x, g.y, x, 0, 2 * Math.PI), o.clip(), w.forEach((a, e) => {
            const n = e % 3 == 0 ? [
                [-1, -1 / 3, "rgba(132,204,22,0.20)"],
                [1 / 3, 1, "rgba(100,116,139,0.22)"]
            ] : e % 3 == 1 ? [
                [-1 / 3, 1 / 3, "rgba(100,116,139,0.20)"]
            ] : [
                [-1, -1 / 3, "rgba(71,85,105,0.18)"],
                [1 / 3, 1, "rgba(132,204,22,0.14)"]
            ];
            for (const e of n) {
                const n = [],
                    r = 8;
                for (let t = 0; t <= r; t++) {
                    const o = 2 * t / r - 1;
                    n.push(a.flip ? C(a, o, e[0]) : C(a, e[0], o))
                }
                for (let t = r; t >= 0; t--) {
                    const o = 2 * t / r - 1;
                    n.push(a.flip ? C(a, o, e[1]) : C(a, e[1], o))
                }
                n.every(t => v(t)) && (o.beginPath(), n.forEach((a, e) => {
                    const n = D(t, a);
                    0 === e ? o.moveTo(n.x, n.y) : o.lineTo(n.x, n.y)
                }), o.closePath(), o.fillStyle = e[2], o.fill())
            }
        }), o.restore();
        for (const o of z) B(t, o.pts, t => v(o.pts[t]), o.col, e * o.w, !1);
        o.save(), o.beginPath(), o.arc(g.x, g.y, x, 0, 2 * Math.PI), o.clip();
        const I = o.createRadialGradient(m, b, .3 * x, g.x + .25 * x, g.y + .3 * x, 1.25 * x);
        I.addColorStop(0, "rgba(11,18,32,0)"), I.addColorStop(.7, "rgba(11,18,32,0.10)"), I.addColorStop(1, "rgba(11,18,32,0.55)"), o.fillStyle = I, o.fillRect(g.x - x, g.y - x, 2 * x, 2 * x);
        const F = o.createRadialGradient(m, b, 0, m, b, .32 * x);
        F.addColorStop(0, "rgba(255,255,255,0.75)"), F.addColorStop(1, "rgba(255,255,255,0)"), o.fillStyle = F, o.fillRect(g.x - x, g.y - x, 2 * x, 2 * x), o.restore(), o.beginPath(), o.arc(g.x, g.y, x, 0, 2 * Math.PI), o.strokeStyle = "rgba(190,242,100,0.55)", o.lineWidth = Math.max(1, .035 * x), o.stroke(), o.restore()
    }

    function q(t, a, e, n, w) {
        const C = [];
        ! function(t, a, e, n) {
            const s = .78,
                i = (t, o, a) => {
                    const e = [];
                    for (let n = 0; n < 64; n++) {
                        const s = n / 64 * Math.PI * 2;
                        e.push(f(r(Math.cos(s) * t, o, Math.sin(s) * t), a))
                    }
                    return e
                },
                c = 1 + .06 * Math.sin(3.2 * a) * e;
            n.push(E(t.D, () => {
                const o = D(t, r(0, 0, 0));
                T(o.x, o.y, 1.9 * o.s * c, m, .28)
            }));
            const h = i(1.25 * s * c, 0, 1.15),
                l = i(s * c, 0, 1.15),
                d = i(1.05 * s * c, 0, .35),
                p = (o, a) => e => {
                    const n = k(t, o[e]);
                    return a ? n.z >= t.D : n.z < t.D
                };
            for (const a of [!0, !1]) {
                const e = a ? t.D + .5 : t.D - .5;
                n.push(E(e, () => {
                    o.save(), o.shadowColor = "rgba(132,204,22,0.9)", o.shadowBlur = a ? 6 : 16, B(t, h, p(h, a), a ? "rgba(30,58,95,0.9)" : "rgba(15,23,42,1)", .16, !0), B(t, h, p(h, a), a ? "rgba(132,204,22,0.35)" : "rgba(190,242,100,0.95)", .05, !0), B(t, l, p(l, a), a ? "rgba(132,204,22,0.25)" : "rgba(132,204,22,0.9)", .035, !0), o.restore()
                }))
            }
            n.push(E(t.D - .6, () => {
                o.save(), o.setLineDash([6, 10]), o.lineDashOffset = 30 * -a * e, B(t, d, p(d, !1), "rgba(190,242,100,0.55)", .02, !0), o.restore()
            }));
            const u = [];
            for (let t = 0; t < 96; t++) {
                const o = t / 96 * Math.PI * 2;
                u.push(r(2.15 * Math.cos(o), 0, 1.42 * Math.sin(o)))
            }
            n.push(E(t.D + 3, () => {
                o.save(), o.setLineDash([2, 8]), B(t, u, null, "rgba(148,163,184,0.28)", .012, !0), o.restore()
            }))
        }(t, a, Math.max(.3, e), C);
        const z = function(t, o) {
            const a = [];
            for (let e = 0; e < 4; e++) {
                const n = 1.05 * t + e * Math.PI * 2 / 4,
                    s = Math.abs(Math.sin(3.1 * t + 1.7 * e)),
                    i = s * s * .7 * (.3 + .7 * o) - .3 + .08 * Math.sin(1.3 * t + e);
                a.push({
                    p: r(2.15 * Math.cos(n), i, 1.42 * Math.sin(n)),
                    a: n,
                    hop: s
                })
            }
            return a
        }(a, e);
        z.forEach((t, o) => {
            if (w)
                for (v.trails[o].push(t.p); v.trails[o].length > 26;) v.trails[o].shift()
        });
        const I = [b, M("#FDBA74"), P, M("#FDE047")];
        if (z.forEach((a, n) => {
                C.push(E(k(t, a.p).z + .01, () => function(t, a, e, n, r) {
                    if (!(a.length < 2 || r <= 0)) {
                        o.save(), o.lineCap = "round";
                        for (let s = 1; s < a.length; s++) {
                            const i = D(t, a[s - 1]),
                                c = D(t, a[s]),
                                h = s / a.length;
                            o.strokeStyle = x(e, .55 * h * h * r), o.lineWidth = Math.max(.5, n * h * (i.s + c.s) * .5), o.beginPath(), o.moveTo(i.x, i.y), o.lineTo(c.x, c.y), o.stroke()
                        }
                        o.restore()
                    }
                }(t, v.trails[n], I[n], 2 === n ? .05 : .09, e)))
            }), w && e > .5 && Math.random() < .9) {
            const t = Math.floor(4 * Math.random()),
                o = z[t].p;
            v.sparks.push({
                p: s(o, r(.3 * (Math.random() - .5), .3 * (Math.random() - .5), .3 * (Math.random() - .5))),
                life: 1,
                vx: .6 * (Math.random() - .5),
                vy: .5 * Math.random(),
                c: 1 === t ? M("#FDBA74") : 3 === t ? M("#FDE047") : b
            })
        }
        v.sparks = v.sparks.filter(t => t.life > 0);
        for (const o of v.sparks) o.life -= 1.6 * n, o.p = s(o.p, r(o.vx * n, o.vy * n, 0)), C.push(E(k(t, o.p).z, () => T(D(t, o.p).x, D(t, o.p).y, .09 * D(t, o.p).s, o.c, .9 * Math.max(0, o.life))));
        z.forEach(a => C.push(E(t.D + 4, () => function(t, a, e, n) {
            const s = D(t, r(a.x, -1.75, a.z));
            o.save(), o.translate(s.x, s.y), o.scale(1, .28);
            const i = e * s.s * 1.25,
                c = o.createRadialGradient(0, 0, 0, 0, 0, i);
            c.addColorStop(0, "rgba(0,0,0," + n + ")"), c.addColorStop(1, "rgba(0,0,0,0)"), o.fillStyle = c, o.beginPath(), o.arc(0, 0, i, 0, 2 * Math.PI), o.fill(), o.restore()
        }(t, a.p, .55, .45 * (1 - .5 * a.hop)))));
        const F = 2.4 * a;
        C.push(E(k(t, z[0].p).z, () => G(t, z[0].p, .56, .8 * F, .35, .2))), C.push(E(k(t, z[1].p).z, () => function(t, a, e, n, h, d) {
            const {
                pc: p,
                R: M
            } = A(t, a, e);
            o.save();
            const g = p.x + S.x * M * .55,
                x = p.y - S.y * M * .55,
                m = o.createRadialGradient(g, x, .05 * M, p.x, p.y, 1.05 * M);
            m.addColorStop(0, "#FDBA74"), m.addColorStop(.3, "#FB923C"), m.addColorStop(.62, "#F97316"), m.addColorStop(.88, "#C2410C"), m.addColorStop(1, "#7C2D12"), o.beginPath(), o.arc(p.x, p.y, M, 0, 2 * Math.PI), o.fillStyle = m, o.fill(), o.save(), o.beginPath(), o.arc(p.x, p.y, .98 * M, 0, 2 * Math.PI), o.clip(), o.fillStyle = "rgba(124,45,18,0.16)";
            for (let t = 0; t < 70; t++) {
                const a = 2.39996 * t,
                    e = Math.sqrt(t / 70) * M * .95;
                o.beginPath(), o.arc(p.x + Math.cos(a) * e, p.y + Math.sin(a) * e, Math.max(.5, .012 * M), 0, 2 * Math.PI), o.fill()
            }
            o.restore();
            const b = t => s(a, c(y(t, n, h, d), 1.004 * e)),
                P = o => {
                    const e = l(i(o, a));
                    return f(u(e, t.yaw), t.pitch).z < .08
                },
                v = "rgba(11,18,32,0.92)",
                w = .05 * e,
                C = [],
                z = [],
                I = [];
            for (let t = 0; t < 72; t++) {
                const o = t / 72 * Math.PI * 2;
                C.push(b(r(Math.cos(o), 0, Math.sin(o)))), z.push(b(r(Math.cos(o), Math.sin(o), 0))), I.push(b(r(0, Math.sin(o), Math.cos(o))))
            }
            for (const o of [C, z, I]) B(t, o, t => P(o[t]), v, w, !0);
            for (const o of [-.6, .6]) {
                const a = Math.sqrt(1 - o * o),
                    e = [];
                for (let t = 0; t < 72; t++) {
                    const n = t / 72 * Math.PI * 2;
                    e.push(b(r(o, a * Math.sin(n), a * Math.cos(n))))
                }
                B(t, e, t => P(e[t]), v, w, !0)
            }
            o.save(), o.beginPath(), o.arc(p.x, p.y, M, 0, 2 * Math.PI), o.clip();
            const F = o.createRadialGradient(g, x, .35 * M, p.x + .3 * M, p.y + .35 * M, 1.3 * M);
            F.addColorStop(0, "rgba(67,20,7,0)"), F.addColorStop(1, "rgba(67,20,7,0.45)"), o.fillStyle = F, o.fillRect(p.x - M, p.y - M, 2 * M, 2 * M);
            const k = o.createRadialGradient(g, x, 0, g, x, .28 * M);
            k.addColorStop(0, "rgba(255,247,237,0.85)"), k.addColorStop(1, "rgba(255,247,237,0)"), o.fillStyle = k, o.fillRect(p.x - M, p.y - M, 2 * M, 2 * M), o.restore(), o.beginPath(), o.arc(p.x, p.y, M, 0, 2 * Math.PI), o.strokeStyle = "rgba(190,242,100,0.35)", o.lineWidth = Math.max(1, .03 * M), o.stroke(), o.restore()
        }(t, z[1].p, .58, -F, .25, -.3)));
        const q = z[2],
            L = l(r(2.15 * -Math.sin(q.a), .8 * Math.cos(3.1 * a + 3.4), 1.42 * Math.cos(q.a))),
            W = c(L, -1),
            Y = -Math.atan2(W.x, 0 === W.y && 0 === W.x ? 1 : Math.sqrt(W.y * W.y + W.z * W.z) * Math.sign(W.y || 1)),
            O = Math.atan2(W.z, W.y);
        (function(t, a, e, n, m, b, v) {
            const w = t => s(a, c(y(t, n, m, b), e)),
                C = l(y(r(0, 1, 0), n, m, b)),
                z = 14,
                I = -.18,
                F = .95,
                T = .2,
                A = .62,
                G = (t, o, a, e) => {
                    const n = a / z * Math.PI * 2,
                        s = o * (e && a % 2 == 1 ? .93 : 1);
                    return w(r(Math.cos(n) * s, t, Math.sin(n) * s))
                };
            for (let n = 0; n < z; n++) {
                const p = w(r(Math.cos(n / z * Math.PI * 2) * T, I, Math.sin(n / z * Math.PI * 2) * T)),
                    y = w(r(Math.cos((n + 1) / z * Math.PI * 2) * T, I, Math.sin((n + 1) / z * Math.PI * 2) * T)),
                    m = G(F, A, n + 1, !0),
                    b = G(F, A, n, !0),
                    R = c(s(s(p, y), s(b, m)), .25),
                    B = l(i(R, s(a, c(C, h(i(R, a), C))))),
                    q = -f(u(B, t.yaw), t.pitch).z,
                    L = d(h(B, S), 0, 1),
                    W = q >= 0 ? g(M("#94A3B8"), P, .45 + .55 * L) : g(M("#475569"), M("#CBD5E1"), .35 + .4 * L),
                    Y = k(t, R).z + (q >= 0 ? -.002 : .002);
                v.push(E(Y, () => {
                    const a = D(t, p),
                        n = D(t, y),
                        r = D(t, m),
                        h = D(t, b);
                    o.save(), o.globalAlpha = q >= 0 ? .98 : .8, o.beginPath(), o.moveTo(a.x, a.y), o.lineTo(n.x, n.y), o.lineTo(r.x, r.y), o.lineTo(h.x, h.y), o.closePath(), o.fillStyle = x(W, 1), o.fill();
                    const l = D(t, c(s(p, y), .5)),
                        d = D(t, c(s(b, m), .5));
                    o.beginPath(), o.moveTo(l.x, l.y), o.lineTo(d.x, d.y), o.strokeStyle = q >= 0 ? "rgba(100,116,139,0.75)" : "rgba(51,65,85,0.6)", o.lineWidth = Math.max(.6, d.s * e * .025), o.stroke(), o.strokeStyle = q >= 0 ? "rgba(148,163,184,0.45)" : "rgba(71,85,105,0.35)", o.lineWidth = .6;
                    for (let a = 1; a <= 3; a++) {
                        const e = a / 4,
                            n = D(t, s(c(s(p, y), .5), c(i(b, p), e))),
                            r = D(t, s(y, c(i(m, y), e))),
                            h = D(t, s(p, c(i(b, p), e)));
                        o.beginPath(), o.moveTo(r.x, r.y), o.lineTo(n.x, n.y), o.lineTo(h.x, h.y), o.stroke()
                    }
                    o.restore()
                }))
            }
            const q = [];
            for (let t = 0; t <= 28; t++) q.push(G(F, A, t / 2, !1));
            const L = [];
            for (let t = 0; t < 28; t++) {
                const o = t / 28 * Math.PI * 2,
                    a = .42,
                    e = p(T, A, (a - I) / 1.13);
                L.push(w(r(Math.cos(o) * e, a, Math.sin(o) * e)))
            }
            const W = s(a, c(C, .4 * e));
            v.push(E(k(t, W).z - .7 * e, () => {
                o.beginPath(), q.forEach((a, e) => {
                    const n = D(t, a);
                    0 === e ? o.moveTo(n.x, n.y) : o.lineTo(n.x, n.y)
                }), o.strokeStyle = "rgba(226,232,240,0.95)", o.lineWidth = Math.max(1, D(t, W).s * e * .035), o.stroke(), B(t, L, null, "rgba(132,204,22,0.95)", .05 * e, !0)
            }));
            const Y = w(r(0, -.36, 0)),
                O = .27 * e;
            v.push(E(k(t, Y).z - O, () => {
                const a = k(t, Y),
                    e = R(t, a),
                    n = O * e.s * 1.05,
                    r = e.x + S.x * n * .5,
                    s = e.y - S.y * n * .5,
                    i = o.createRadialGradient(r, s, .05 * n, e.x, e.y, 1.1 * n);
                i.addColorStop(0, "#FFF7E6"), i.addColorStop(.45, "#F1DDB8"), i.addColorStop(.8, "#C9A878"), i.addColorStop(1, "#8A6A42"), o.beginPath(), o.arc(e.x, e.y, n, 0, 2 * Math.PI), o.fillStyle = i, o.fill(), o.strokeStyle = "rgba(120,83,45,0.55)", o.lineWidth = Math.max(.8, .06 * n), o.stroke()
            }));
            const H = [];
            for (let t = 0; t < 28; t++) {
                const o = t / 28 * Math.PI * 2;
                H.push(w(r(.23 * Math.cos(o), -.16, .23 * Math.sin(o))))
            }
            v.push(E(k(t, w(r(0, I, 0))).z - .3 * e, () => {
                B(t, H, null, "rgba(132,204,22,0.95)", .07 * e, !0)
            }))
        })(t, q.p, .86, 3 * a, O, Y, C);
        const pickle = z[3];
        C.push(E(k(t, pickle.p).z, () => drawPickleball(t, pickle.p, .46, 1.6 * a, .4, .25)));
        return C
    }

    function drawPickleball(t, a, e, n, h, d) {
        const {
            pc: p,
            R: M
        } = A(t, a, e);
        o.save();
        const g = p.x + S.x * M * .55,
            x = p.y - S.y * M * .55,
            ball = o.createRadialGradient(g, x, .05 * M, p.x, p.y, 1.05 * M);
        ball.addColorStop(0, "#F7FEE7"), ball.addColorStop(.28, "#D9F99D"), ball.addColorStop(.58, "#A3E635"), ball.addColorStop(.82, "#65A30D"), ball.addColorStop(1, "#3F6212"), o.beginPath(), o.arc(p.x, p.y, M, 0, 2 * Math.PI), o.fillStyle = ball, o.fill();
        const map = q => s(a, c(y(q, n, h, d), 1.004 * e)),
            facing = q => {
                const e = l(i(q, a));
                return f(u(e, t.yaw), t.pitch).z < .1
            };
        o.save(), o.beginPath(), o.arc(p.x, p.y, .98 * M, 0, 2 * Math.PI), o.clip();
        const holes = [
            [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0],
            [.7, .7, 0], [-.7, .7, 0], [.7, -.7, 0], [-.7, -.7, 0],
            [.7, 0, .7], [-.7, 0, .7], [.7, 0, -.7], [-.7, 0, -.7],
            [0, .7, .7], [0, -.7, .7], [0, .7, -.7], [0, -.7, -.7]
        ];
        for (const hole of holes) {
            const nrm = l(r(hole[0], hole[1], hole[2]));
            if (!facing(map(nrm))) continue;
            const pt = D(t, map(c(nrm, .92)));
            const hr = Math.max(1.1, .13 * M);
            o.beginPath(), o.arc(pt.x, pt.y, hr, 0, 2 * Math.PI), o.fillStyle = "rgba(15,23,42,0.55)", o.fill();
            o.beginPath(), o.arc(pt.x - hr * .18, pt.y - hr * .18, hr * .45, 0, 2 * Math.PI), o.fillStyle = "rgba(190,242,100,0.18)", o.fill()
        }
        o.restore();
        o.save(), o.beginPath(), o.arc(p.x, p.y, M, 0, 2 * Math.PI), o.clip();
        const shade = o.createRadialGradient(g, x, .35 * M, p.x + .3 * M, p.y + .35 * M, 1.3 * M);
        shade.addColorStop(0, "rgba(20,40,8,0)"), shade.addColorStop(1, "rgba(20,40,8,0.42)"), o.fillStyle = shade, o.fillRect(p.x - M, p.y - M, 2 * M, 2 * M);
        const spec = o.createRadialGradient(g, x, 0, g, x, .28 * M);
        spec.addColorStop(0, "rgba(255,255,255,0.8)"), spec.addColorStop(1, "rgba(255,255,255,0)"), o.fillStyle = spec, o.fillRect(p.x - M, p.y - M, 2 * M, 2 * M), o.restore(), o.beginPath(), o.arc(p.x, p.y, M, 0, 2 * Math.PI), o.strokeStyle = "rgba(190,242,100,0.45)", o.lineWidth = Math.max(1, .03 * M), o.stroke();
        const paddle = s(a, c(y(r(.78, -.08, .12), n, h, d), 1));
        const face = D(t, paddle);
        const pw = .62 * face.s * e * 2.1,
            ph = .78 * face.s * e * 2.1;
        o.save(), o.translate(face.x, face.y), o.rotate(.35 + .15 * Math.sin(n));
        o.beginPath();
        o.moveTo(-pw * .42, -ph * .48);
        o.quadraticCurveTo(0, -ph * .62, pw * .42, -ph * .48);
        o.lineTo(pw * .48, ph * .18);
        o.quadraticCurveTo(0, ph * .34, -pw * .48, ph * .18);
        o.closePath();
        const paddleFill = o.createLinearGradient(-pw, -ph, pw, ph);
        paddleFill.addColorStop(0, "#1E293B"), paddleFill.addColorStop(.5, "#0F172A"), paddleFill.addColorStop(1, "#334155"), o.fillStyle = paddleFill, o.fill();
        o.strokeStyle = "rgba(190,242,100,0.85)", o.lineWidth = Math.max(1.2, .04 * M), o.stroke();
        o.fillStyle = "rgba(132,204,22,0.22)", o.fill();
        o.fillStyle = "#84CC16", o.fillRect(-pw * .08, ph * .22, pw * .16, ph * .42);
        o.fillStyle = "#0B1220", o.fillRect(-pw * .1, ph * .58, pw * .2, ph * .16);
        o.restore(), o.restore()
    }

    function L() {
        const e = a.getBoundingClientRect(),
            n = Math.min(window.devicePixelRatio || 1, 2);
        I = Math.max(1, Math.round(e.width)), F = Math.max(1, Math.round(e.height));
        const r = Math.round(I * n),
            s = Math.round(F * n);
        t.width === r && t.height === s || (t.width = r, t.height = s), o.setTransform(n, 0, 0, n, 0, 0)
    }

    function W(t) {
        const a = Math.min(.05, (t - (v.last || t)) / 1e3);
        v.last = t;
        const e = !v.reduced;
        e && (v.t += a);
        v.yaw += .22 * (v.targetYaw - v.yaw), v.pitch += .22 * (v.targetPitch - v.pitch);
        const n = o.createRadialGradient(.5 * I, .45 * F, 10, .5 * I, .5 * F, .75 * Math.max(I, F));
        n.addColorStop(0, "#13203A"), n.addColorStop(.55, "#0B1220"), n.addColorStop(1, "#060B14"), o.fillStyle = n, o.fillRect(0, 0, I, F);
        const r = q(function(t, o, a, e) {
            const n = o > .85 * t;
            return {
                w: t,
                h: o,
                f: Math.min(t * (n ? 1.28 : 1.4), o * (n ? 1.62 : 2.2)),
                cx: .5 * t,
                cy: .5 * o,
                D: n ? 7.15 : 7.05,
                yaw: a,
                pitch: e
            }
        }(I, F, v.yaw, v.pitch), v.t, e ? 1 : 0, a, e);
        r.sort((t, o) => o.z - t.z);
        for (const t of r) t.draw()
    }

    function Y() {
        C = !1, w && cancelAnimationFrame(w), w = 0
    }

    function O(t) {
        C && (W(t), w = requestAnimationFrame(O))
    }

    function H() {
        v.reduced || !z || document.hidden ? Y() : v.reduced || C || !z || document.hidden || (C = !0, v.last = performance.now(), w = requestAnimationFrame(O))
    }

    function J() {
        Y(),         v.trails = [
            [],
            [],
            [],
            []
        ], v.sparks = [], v.yaw = 0, v.pitch = .18, v.targetYaw = 0, v.targetPitch = .18, L(), W(performance.now())
    }

    function X() {
        v.reduced = e.matches, v.reduced ? J() : H()
    }
    t.style.touchAction = "pan-y", t.addEventListener("pointermove", function(o) {
        if (v.reduced || n.matches) return;
        const a = t.getBoundingClientRect(),
            e = (o.clientX - a.left) / a.width * 2 - 1,
            r = (o.clientY - a.top) / a.height * 2 - 1;
        v.targetYaw = .42 * e, v.targetPitch = .18 + .22 * r
    }, {
        passive: !0
    }), t.addEventListener("pointerleave", function() {
        v.reduced || (v.targetYaw = 0, v.targetPitch = .18)
    }), window.addEventListener("scroll", function() {
        if (v.reduced || !n.matches) return;
        const t = a.getBoundingClientRect(),
            o = t.top + .5 * t.height,
            e = d((.5 * window.innerHeight - o) / window.innerHeight, -1, 1);
        v.targetPitch = .18 + .12 * e, v.targetYaw = .16 * e
    }, {
        passive: !0
    }), document.addEventListener("visibilitychange", () => {
        document.hidden ? Y() : H()
    }), e.addEventListener("change", X);
    new ResizeObserver(() => {
        L(), (v.reduced || !z || document.hidden) && W(performance.now())
    }).observe(a);
    new IntersectionObserver(t => {
        z = t.some(t => t.isIntersecting), v.reduced ? z && J() : H()
    }, {
        threshold: .05
    }).observe(a);
    const j = () => {
        L(), X(), v.reduced || W(performance.now())
    };
    "complete" === document.readyState ? requestAnimationFrame(j) : window.addEventListener("load", () => requestAnimationFrame(j), {
        once: !0
    })
})();