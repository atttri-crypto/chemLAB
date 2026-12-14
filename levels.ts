// =====================================================================
//  ChemLab: The Chemical Crisis (LITE, 3 levels)  —  levels.ts
//  Map builder + the three level layouts. Each map is 200 x 12 tiles
//  (3200 px, ~45 s of non-stop running) and is stored as a byte Buffer
//  that is handed straight to the tilemap (saves a lot of memory).
//  No top-level code: call Levels.build(level).
// =====================================================================
enum S { Mover = 0, Lift = 1, Crumble = 2, Flame = 3, Drip = 4, Spawner = 5, Slime = 6, Fume = 7, Drone = 8, Flask = 9, Rare = 10, Log = 11, Heart = 12, Cp = 13, Boss = 14, Console = 15, Lamp = 16, Prop = 17, Barrel = 18, Drop = 19, Proj = 20, Puddle = 21 }

namespace Levels {
    export enum Dim { W = 200, H = 12 }
    export let map: Buffer        // tilemap data: 4-byte header + W*H tile bytes
    export let w: number          // last column used by the layout
    export let sk: number[]       // spawn list: kind, x, y, a, b
    export let sx: number[]
    export let sy: number[]
    export let sa: number[]
    export let sb: number[]
    export let doorCols: number[]
    export let exitCol: number
    export let arenaA: number
    export let arenaG: number
    let cur: number
    let g: number
    let rareN: number
    let logN: number
    let seed: number

    function rnd(n: number): number { seed = (seed * 75 + 74) % 65537; return seed % n }
    export function get(c: number, r: number): number {
        if (c < 0 || c >= Dim.W || r < 0 || r >= Dim.H) return 0
        return map.getUint8(4 + c + r * Dim.W)
    }
    export function set(c: number, r: number, t: number) { if (c >= 0 && c < Dim.W && r >= 0 && r < Dim.H) map.setUint8(4 + c + r * Dim.W, t) }
    function col(c: number, top: number, t: number) { for (let r = top; r < Dim.H; r++) set(c, r, t) }
    function spawn(k: number, x: number, y: number, a: number, b: number) { sk.push(k); sx.push(x); sy.push(y); sa.push(a); sb.push(b) }
    function flaskAt(c: number, r: number) { spawn(S.Flask, c * 16 + 8, Math.max(1, r) * 16 + 8, c % 4, 0) }

    // ---------------- terrain ----------------
    function G(n: number) { for (let i = 0; i < n; i++) { set(cur + i, g, Art.T.Top); col(cur + i, g + 1, Art.T.Fill) } cur += n }
    function up(k: number) { g = Math.max(5, g - k) }
    function down(k: number) { g = Math.min(10, g + k) }
    function gap(n: number) {
        flaskAt(cur + Math.idiv(n, 2), g - 3)
        cur += n
    }
    function steps(k: number, len: number, dir: number) { for (let j = 0; j < k; j++) { if (dir > 0) up(1); else down(1); G(len) } }
    // stones: 1 platforms, 2 crumbling, 3 moving platform
    function pool(n: number, stones: number, fume: boolean, rare: boolean) {
        const x0 = cur
        for (let i = 0; i < n; i++) { set(x0 + i, g, Art.T.LiqTop); set(x0 + i, g + 1, Art.T.Liq); col(x0 + i, g + 2, Art.T.Fill) }
        if (stones == 3) spawn(S.Mover, x0 * 16, (g - 1) * 16, x0 * 16, (x0 + n) * 16 - 32)
        else for (let i = 1; i < n - 1; i += (stones == 1 ? 4 : 3)) {
            for (let j = 0; j < 2 && i + j < n - 1; j++) {
                if (stones == 1) set(x0 + i + j, g - 1, Art.T.Plat)
                else spawn(S.Crumble, (x0 + i + j) * 16, (g - 1) * 16, 0, 0)
            }
        }
        if (fume) spawn(S.Fume, (x0 + Math.idiv(n, 2)) * 16, (g - 4) * 16, (Math.idiv(n, 2) - 1) * 16, 0)
        if (rare) rareAt(x0 + Math.idiv(n, 2), g - 4)
        for (let i = 2; i < n - 1; i += 4) flaskAt(x0 + i, g - 3)
        cur += n
    }
    function mover(n: number) { spawn(S.Mover, cur * 16, g * 16, cur * 16, (cur + n) * 16 - 32); flaskAt(cur + Math.idiv(n, 2), g - 2); cur += n }
    function lift(k: number) { spawn(S.Lift, cur * 16, g * 16, g * 16, (g - k) * 16); cur += 2; up(k) }
    function crumbles(n: number) { for (let i = 0; i < n; i++) spawn(S.Crumble, (cur + i) * 16, g * 16, 0, 0); flaskAt(cur + Math.idiv(n, 2), g - 2); cur += n }
    function flames(n: number, every: number) {
        const x0 = cur; G(n)
        let k = 0
        for (let i = 2; i < n - 1; i += every) { spawn(S.Flame, (x0 + i) * 16 + 4, g * 16, k * 700, 0); k++ }
    }
    function shards(n: number) { G(n); for (let i = 2; i < n - 2; i++) set(cur - n + i, g - 1, Art.T.Shards); flaskAt(cur - Math.idiv(n, 2), g - 4) }
    function crates(w2: number, h: number) {
        for (let i = 0; i < w2; i++) { set(cur + i, g, Art.T.Top); col(cur + i, g + 1, Art.T.Fill); for (let j = 1; j <= h; j++) set(cur + i, g - j, Art.T.Crate) }
        flaskAt(cur, g - h - 1); cur += w2
    }
    function plats(n: number, dcs: number[], drs: number[]) {
        for (let k = 0; k < dcs.length; k++) { set(cur + dcs[k], g - drs[k], Art.T.Plat); set(cur + dcs[k] + 1, g - drs[k], Art.T.Plat) }
        flaskAt(cur + dcs[1], g - drs[1] - 1)
        cur += n
    }
    function cp() { G(3); spawn(S.Cp, (cur - 2) * 16, g * 16, 0, 0) }
    function door() {
        const c = cur; G(1)
        set(c, g - 1, Art.T.DoorBot); set(c, g - 2, Art.T.DoorMid); set(c, g - 3, Art.T.DoorTop)
        for (let r = 0; r < g - 3; r++) set(c, r, Art.T.Metal)
        doorCols.push(c)
        G(2)
    }
    function exit() {
        G(4)
        for (let r = g - 3; r < g; r++) { set(cur, r, Art.T.Exit); set(cur + 1, r, Art.T.Exit) }
        exitCol = cur
        G(4)
        sealRest()
    }
    function sealRest() { for (let c = cur; c < Dim.W; c++) col(c, 0, Art.T.Metal) }
    function arena() {
        while (g < 9) { down(1); G(2) }
        cp(); G(2)
        const a = cur
        G(22)
        set(a + 6, g - 2, Art.T.Plat); set(a + 7, g - 2, Art.T.Plat); set(a + 14, g - 2, Art.T.Plat); set(a + 15, g - 2, Art.T.Plat)
        arenaA = a; arenaG = g
        spawn(S.Boss, (a + 11) * 16, (g - 4) * 16, 0, 0)
        spawn(S.Console, (a + 3) * 16 + 8, g * 16, 0, 0)
        spawn(S.Console, (a + 11) * 16 + 8, g * 16, 1, 0)
        spawn(S.Console, (a + 19) * 16 + 8, g * 16, 2, 0)
        exitCol = a + 16
        sealRest()
    }
    // ---------------- creatures & items ----------------
    function slime(dc: number) { spawn(S.Slime, (cur + dc) * 16 + 8, g * 16 - 5, 0, 0) }
    function fume(dc: number, dr: number) { spawn(S.Fume, (cur + dc) * 16, (g - dr) * 16, 40, 0) }
    function drone(dc: number, dr: number, range: number) { spawn(S.Drone, (cur + dc) * 16, (g - dr) * 16, range * 16, 0) }
    function drip(dc: number) { spawn(S.Drip, (cur + dc) * 16 + 8, Math.max(1, g - 5) * 16, 1300 + rnd(700), 0) }
    function barrels(dc: number, ms: number) { spawn(S.Spawner, (cur + dc) * 16, g * 16, ms, 0) }
    function rareAt(c: number, r: number) { spawn(S.Rare, c * 16 + 8, r * 16 + 8, rareN, 0); rareN++ }
    function rare(dc: number, dr: number) { rareAt(cur + dc, g - dr) }
    function log(dc: number) { spawn(S.Log, (cur + dc) * 16 + 8, (g - 1) * 16 + 6, logN, 0); logN++ }
    function heart(dc: number) { spawn(S.Heart, (cur + dc) * 16 + 8, (g - 1) * 16 + 8, 0, 0) }

    export function build(lv: number) {
        seed = 99 + lv * 31
        map = control.createBuffer(4 + Dim.W * Dim.H)
        map.setNumber(NumberFormat.UInt16LE, 0, Dim.W)
        map.setNumber(NumberFormat.UInt16LE, 2, Dim.H)
        sk = []; sx = []; sy = []; sa = []; sb = []
        doorCols = []; exitCol = 0; arenaA = 0; arenaG = 0
        cur = 0; g = 9; rareN = 0; logN = 0
        if (lv == 0) level1()
        else if (lv == 1) level2()
        else level3()
        w = cur
        decorate()
    }

    // ---- 1: STORAGE WING — barrels, sludge, slimes, crates, drips ----
    function level1() {
        G(10); log(-6)
        crates(2, 1); G(5); slime(-3)
        gap(3); G(5)
        steps(2, 3, 1); G(4); slime(-3)
        pool(9, 1, false, true); G(4)
        cp(); door(); G(3)
        steps(2, 3, 1); G(9); barrels(-1, 2800); G(2)
        down(2); G(6); slime(-2); slime(-4)
        mover(9); G(4); heart(-2)
        crates(1, 1); crates(1, 2); G(3)
        G(8); drip(-6); drip(-3)
        gap(3); G(2); gap(3); G(4); log(-2)
        cp(); door(); G(3)
        plats(12, [1, 4, 7, 10], [1, 2, 2, 1]); rare(-6, 5); G(5); slime(-2)
        shards(7); G(3)
        pool(11, 3, true, false); G(4); slime(-2)
        crates(2, 2); rare(-1, 4); G(3)
        cp(); door(); G(3)
        gap(3); G(5); slime(-3)
        exit()
    }
    // ---- 2: ACID BASIN — acid lakes, crumbling walkways, burners, acid rain ----
    function level2() {
        G(10); log(-6)
        pool(6, 1, false, false); G(4); slime(-2)
        crumbles(5); G(4)
        flames(9, 3); G(2)
        G(8); drip(-7); drip(-4); drip(-1)
        pool(10, 2, false, true); G(3)
        cp(); door(); G(3)
        mover(9); G(3); slime(-1)
        flames(10, 3); log(-2)
        lift(3); G(5); rare(-2, 3); steps(2, 3, -1); G(3); heart(-2)
        crumbles(7); G(4); drone(-2, 3, 2)
        cp(); door(); G(3)
        pool(12, 2, true, false); G(3)
        flames(8, 3)
        mover(9); G(3); slime(-2)
        cp(); door(); G(3)
        pool(10, 2, true, true); G(4)
        exit()
    }
    // ---- 3: CORE REACTOR — a bit of everything, then M.I.X. ----
    function level3() {
        G(10); log(-6)
        flames(9, 3); G(2)
        pool(9, 2, true, false); G(3); slime(-2)
        cp(); door(); G(3)
        mover(9); drone(-5, 3, 3); G(3)
        crumbles(6); G(3); slime(-1)
        pool(10, 1, true, true); G(3); log(-2)
        cp(); door(); G(3)
        lift(3); G(9); barrels(-1, 2400); G(2); steps(2, 3, -1); G(3); heart(-2)
        shards(7); gap(3); G(3); rare(-2, 4)
        cp(); door(); G(3)
        flames(9, 3); crumbles(5); G(3); drone(-2, 3, 2); rare(-3, 3)
        arena()
    }

    // ---- background props and a few hanging lamps ----
    function decorate() {
        for (let c = 2; c < w - 4; c++) {
            let top = -1
            for (let r = 0; r < Dim.H; r++) { const v = get(c, r); if (v == Art.T.Metal) continue; if (v != 0) { top = r; break } }
            if (top < 1 || get(c, top) != Art.T.Top || get(c + 1, top) != Art.T.Top || get(c + 2, top) != Art.T.Top) continue
            if (get(c, top - 1) != 0 || get(c + 2, top - 1) != 0) continue
            if (doorCols.indexOf(c - 1) >= 0 || doorCols.indexOf(c + 3) >= 0 || (c >= exitCol - 2 && c <= exitCol + 3)) continue
            if (rnd(100) < 22) { spawn(S.Prop, c * 16 + 2, top * 16, rnd(4), 0); c += 4 + rnd(3) }
        }
        for (let c = 10; c < w - 4; c += 24 + rnd(10)) spawn(S.Lamp, c * 16, 0, 0, 0)
    }
}

