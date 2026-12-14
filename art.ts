enum C { Clear = 0, White = 1, Red = 2, Pink = 3, Orange = 4, Yellow = 5, Teal = 6, Green = 7, Blue = 8, LBlue = 9, Purple = 10, Gray = 11, DPurple = 12, Tan = 13, Brown = 14, Black = 15 }
class Theme {
    wallDot: number; accent: number; topA: number; topB: number
    liquid: number; liquidShade: number; liquidHi: number; slime: number; slimeShade: number
    fume: number; stripe: number; windows: boolean; glass: number[]
}
namespace Art {
    export enum T { Empty = 0, Top = 1, Fill = 2, Plat = 3, Crate = 4, LiqTop = 5, Liq = 6, Metal = 7, Shards = 8, DoorTop = 9, DoorMid = 10, DoorBot = 11, Exit = 12 }
    export enum A { Bubbles = 0, Fan = 1, Beacon = 2, Monitor = 3, Leds = 4, Ring = 5, MixEye = 6, Drip = 7 }
    export let th: Theme
    export let tiles: Image[]
    export let tLiqTop: Image
    export let far: Image
    export let mid: Image
    export let animK: number[]
    export let animX: number[]
    export let animY: number[]
    export let hasWindow: boolean
    export let heroR: Image[]
    export let heroL: Image[]
    export let slime: Image[]
    export let fume: Image
    export let drone: Image[]
    export let flasks: Image[]
    export let rareBase: Image
    export let logPad: Image
    export let medkit: Image
    export let flame: Image[]
    export let drop: Image
    export let barrel: Image[]
    export let spawner: Image
    export let pipe: Image
    export let mover: Image
    export let crumble: Image[]
    export let shower: Image[]
    export let props: Image[]
    export let lamp: Image
    export let boss: Image[]
    export let consoleImg: Image[]
    export let proj: Image
    export let puddle: Image
    export let portraitHalden: Image
    export let portraitMix: Image
    export let heartFull: Image
    export let heartEmpty: Image
    export let titleBig: Image

    export function isSolid(t: number): boolean {
        return t == T.Top || t == T.Fill || t == T.Crate || t == T.Metal || t == T.DoorTop || t == T.DoorMid || t == T.DoorBot
    }

    // ---------------- helpers ----------------
    export function dither(im: Image, x: number, y: number, w: number, h: number, c: number, step: number) {
        for (let yy = y; yy < y + h; yy++)
            for (let xx = x; xx < x + w; xx++)
                if ((xx + yy) % step == 0) im.setPixel(xx, yy, c)
    }
    function dots(im: Image, x: number, y: number, w: number, h: number, c: number) {
        for (let yy2 = y; yy2 < y + h; yy2 += 2)
            for (let xx2 = x + (yy2 % 4 == 0 ? 0 : 1); xx2 < x + w; xx2 += 2) im.setPixel(xx2, yy2, c)
    }
    function stripes(im: Image, x: number, y: number, w: number, h: number, a: number) {
        for (let yy3 = y; yy3 < y + h; yy3++)
            for (let xx3 = x; xx3 < x + w; xx3++)
                im.setPixel(xx3, yy3, ((xx3 + yy3) % 6) < 3 ? a : C.Black)
    }
    function jar(im: Image, x: number, bottom: number, w: number, h: number, liquid: number) {
        im.fillRect(x, bottom - h, w, h, C.Black)
        im.fillRect(x + 1, bottom - Math.idiv(h * 2, 3), w - 2, Math.idiv(h * 2, 3) - 1, liquid)
        im.setPixel(x + 1, bottom - h + 2, C.White)
        im.fillRect(x, bottom - h - 1, w, 1, C.Gray)
    }
    function flask(im: Image, cx: number, bottom: number, liquid: number) {
        im.fillRect(cx - 1, bottom - 9, 3, 3, C.LBlue)
        for (let i = 0; i < 6; i++) {
            const half = 1 + Math.idiv(i, 2)
            im.fillRect(cx - half, bottom - 6 + i, half * 2 + 1, 1, i >= 3 ? liquid : C.LBlue)
        }
        im.setPixel(cx - 1, bottom - 4, C.White)
    }
    function sign(im: Image, cx: number, top: number, size: number, col: number) {
        for (let j = 0; j < size; j++) {
            const half2 = Math.idiv(j, 2) + 1
            im.fillRect(cx - half2, top + j, half2 * 2, 1, (j == size - 1 || j == 0) ? C.Black : col)
            im.setPixel(cx - half2, top + j, C.Black); im.setPixel(cx + half2 - 1, top + j, C.Black)
        }
        im.fillRect(cx - 1, top + 4, 1, size - 8, C.Black)
        im.setPixel(cx - 1, top + size - 3, C.Black)
    }
    function tank(tx: number, ty: number, h: number, liquid: number, shade: number) {
        mid.fillRect(tx - 3, ty - 4, 24, 4, C.Gray); mid.fillRect(tx - 3, ty + h, 24, 4, C.Gray)
        mid.fillRect(tx, ty, 18, h, C.Black)
        mid.fillRect(tx + 1, ty + Math.idiv(h, 4), 16, h - Math.idiv(h, 4), liquid)
        dither(mid, tx + 1, ty + Math.idiv(h, 2), 16, h - Math.idiv(h, 2), shade, 3)
        mid.fillRect(tx + 3, ty, 1, h, C.White)
        mid.fillRect(tx + 8, 14, 2, ty - 18, C.Gray)
        anim(A.Bubbles, tx, ty + h)
    }
    function anim(k: number, x: number, y: number) { animK.push(k); animX.push(x); animY.push(y) }

    // ---------------- themes ----------------
    export function setTheme(level: number) {
        const t = new Theme()
        t.wallDot = [C.Blue, C.DPurple, C.DPurple][level]
        t.accent = [C.Teal, C.Yellow, C.Teal][level]
        t.topA = [C.LBlue, C.Yellow, C.LBlue][level]
        t.topB = [C.Teal, C.Green, C.Teal][level]
        t.liquid = [C.Green, C.Yellow, C.Pink][level]
        t.liquidShade = [C.Teal, C.Green, C.Purple][level]
        t.liquidHi = [C.Yellow, C.White, C.White][level]
        t.slime = [C.Green, C.Yellow, C.Pink][level]
        t.slimeShade = [C.Teal, C.Orange, C.Purple][level]
        t.fume = [C.Green, C.Yellow, C.Pink][level]
        t.stripe = [C.Yellow, C.Yellow, C.Teal][level]
        t.windows = level < 2
        t.glass = [[C.Green, C.Yellow, C.Pink, C.LBlue], [C.Red, C.Orange, C.Yellow, C.Green], [C.Teal, C.Pink, C.Yellow, C.LBlue]][level]
        th = t
        buildTiles()
        buildBackground(level)
        recolorThemed()
    }

    // ---------------- tiles (16x16) ----------------
    function buildTiles() {
        const top = image.create(16, 16)
        top.fill(C.Black); dots(top, 0, 0, 16, 16, th.wallDot)
        top.fillRect(0, 0, 16, 1, th.topA); top.fillRect(0, 1, 16, 2, th.topB); stripes(top, 0, 3, 16, 2, th.stripe)
        top.fillRect(15, 0, 1, 16, C.Black)
        const fill = image.create(16, 16)
        fill.fill(C.Black); dots(fill, 0, 0, 16, 16, th.wallDot); fill.setPixel(2, 2, th.topB)
        const plat = image.create(16, 16)
        plat.fillRect(0, 0, 16, 1, th.topA); plat.fillRect(0, 1, 16, 2, th.topB); stripes(plat, 0, 3, 16, 2, th.stripe)
        plat.fillRect(2, 5, 2, 4, C.DPurple); plat.fillRect(12, 5, 2, 4, C.DPurple)
        const crate = image.create(16, 16)
        crate.fill(C.Brown); crate.drawRect(0, 0, 16, 16, C.Black); crate.drawRect(1, 1, 14, 14, C.Tan)
        crate.drawLine(2, 2, 13, 13, C.Tan); crate.drawLine(13, 2, 2, 13, C.Tan)
        tLiqTop = image.create(16, 16)
        const liq = image.create(16, 16)
        liq.fill(th.liquid); dither(liq, 0, 0, 16, 16, th.liquidShade, 3)
        const metal = image.create(16, 16)
        metal.fill(C.DPurple); for (let k = -16; k < 16; k += 4) metal.drawLine(k, 15, k + 15, 0, C.Gray)
        metal.drawRect(0, 0, 16, 16, C.Black)
        const shards = image.create(16, 16)
        for (let l = 0; l < 5; l++) { const sx = 1 + l * 3, sh = 5 + (l * 7) % 6; shards.drawLine(sx, 15, sx + 1, 15 - sh, C.LBlue); shards.drawLine(sx + 1, 15, sx + 1, 15 - sh, C.White) }
        const dTop = image.create(16, 16), dMid = image.create(16, 16), dBot = image.create(16, 16)
        const dl = [dTop, dMid, dBot]
        for (let m = 0; m < 3; m++) {
            const d = dl[m]
            d.fill(C.Gray); d.fillRect(0, 0, 2, 16, C.Black); d.fillRect(14, 0, 2, 16, C.Black); d.fillRect(3, 0, 1, 16, C.White)
        }
        dTop.fillRect(5, 4, 6, 3, C.Red)
        dMid.fillRect(4, 3, 8, 10, C.Black); dMid.fillRect(6, 5, 4, 1, th.accent); dMid.fillRect(9, 6, 1, 2, th.accent); dMid.fillRect(7, 8, 2, 1, th.accent); dMid.setPixel(7, 11, th.accent)
        stripes(dBot, 2, 8, 12, 7, C.Yellow)
        const ex = image.create(16, 16)
        ex.fill(C.DPurple); ex.fillRect(7, 0, 2, 16, C.Black); ex.drawRect(0, 0, 16, 16, C.Black)
        for (let n = 0; n < 4; n++) ex.fillRect(4 + n, 9 - n, 8 - n * 2, 1, C.Green)
        tiles = [image.create(16, 16), top, fill, plat, crate, tLiqTop, liq, metal, shards, dTop, dMid, dBot, ex]
        animateTiles(0)
    }
    export function animateTiles(wave: number) {
        tLiqTop.fill(0)
        for (let x = 0; x < 16; x++) {
            const h = 4 + Math.round(Math.sin((x + wave) * 0.8) * 1.5)
            tLiqTop.fillRect(x, h, 1, 16 - h, th.liquid)
            tLiqTop.setPixel(x, h, (x + wave) % 5 == 0 ? C.White : th.liquidHi)
        }
        dither(tLiqTop, 0, 9, 16, 7, th.liquidShade, 3)
    }

    // ---------------- parallax: far 128x128 (opaque), mid 320x128 (transparent) ----------------
    function buildBackground(level: number) {
        far = image.create(128, 128)
        far.fill(C.Black)
        for (let px = 0; px < 128; px += 32)
            for (let py = 0; py < 128; py += 32) {
                for (let yy4 = py + 2; yy4 < py + 31; yy4 += 2) for (let xx4 = px + 2 + (yy4 % 4 == 0 ? 0 : 2); xx4 < px + 31; xx4 += 4) far.setPixel(xx4, yy4, th.wallDot)
                far.fillRect(px + 1, py + 1, 30, 1, th.wallDot)
            }
        hasWindow = th.windows
        if (th.windows) {
            far.fillRect(37, 13, 54, 44, C.Black)
            for (let o = 0; o < 12; o++) far.setPixel(40 + randint(0, 47), 16 + randint(0, 20), C.White)
            let bx = 40
            while (bx < 88) {
                const bw = 5 + randint(0, 6), bh = 8 + randint(0, 16)
                far.fillRect(bx, 54 - bh, Math.min(bw, 88 - bx), bh, C.DPurple)
                far.setPixel(bx + 2, 56 - bh, C.Yellow)
                bx += bw + 1
            }
            for (let p = 0; p < 16; p++) { const rx = 40 + randint(0, 46), ry = 16 + randint(0, 34); far.setPixel(rx, ry, C.LBlue); far.setPixel(rx + 1, ry + 2, C.LBlue) }
            far.fillRect(63, 16, 2, 38, th.wallDot)
        } else {
            for (let r = 40; r > 10; r -= 10) far.drawCircle(64, 50, r, r % 20 == 0 ? C.Teal : C.DPurple)
            far.fillCircle(64, 50, 6, C.Teal); far.fillCircle(64, 50, 3, C.White)
        }
        far.fillRect(0, 0, 8, 128, C.Black); far.fillRect(2, 0, 1, 128, th.topB)
        far.fillRect(0, 104, 128, 24, C.Black)

        mid = image.create(320, 128)
        animK = []; animX = []; animY = []
        const F = 104
        mid.fillRect(0, 3, 320, 5, C.Gray); mid.fillRect(0, 4, 320, 1, C.White)
        mid.fillRect(0, 11, 320, 2, th.topB)
        if (level == 0) {
            shelf(6, F); tank(76, 40, 64, C.Green, C.Teal); periodic(104); sign(mid, 166, 40, 14, C.Yellow); anim(A.Beacon, 163, 22)
            hood(186, F); fan(258); monitor(280)
        } else if (level == 1) {
            tank(8, 40, 64, C.Yellow, C.Green); phPoster(36); sign(mid, 104, 40, 14, C.Yellow); anim(A.Beacon, 101, 22)
            vpipes(124, F, C.Green); anim(A.Drip, 128, 22); tank(150, 44, 60, C.Orange, C.Red); fan(196); shelf(220, F)
        } else {
            servers(8, F); ring(64); servers(118, F); mixScreen(170); tank(222, 40, 64, C.Teal, C.Blue); sign(mid, 262, 40, 14, C.Pink); anim(A.Beacon, 259, 22); servers(278, F)
        }
        mid.fillRect(0, F + 3, 320, 21, C.Black)
        stripes(mid, 0, F, 320, 3, th.stripe)
    }
    function shelf(x: number, F: number) {
        mid.fillRect(x, 44, 60, F - 44, C.Brown); mid.fillRect(x + 2, 46, 56, F - 48, C.Black)
        for (let s = 0; s < 3; s++) {
            const sy = 64 + s * 18
            mid.fillRect(x + 2, sy, 56, 2, C.Gray)
            let jx = x + 4
            while (jx < x + 52) {
                const w = 4 + randint(0, 2), q = 6 + randint(0, 6)
                const liq2 = th.glass[randint(0, th.glass.length - 1)]
                if (randint(0, 2) == 0) flask(mid, jx + 3, sy, liq2); else jar(mid, jx, sy, w, q, liq2)
                jx += w + 3
            }
        }
    }
    function periodic(x: number) {
        mid.fillRect(x, 30, 46, 28, C.Tan); mid.drawRect(x, 30, 46, 28, C.Brown)
        const cc = [C.Red, C.Orange, C.Yellow, C.Green, C.Teal, C.LBlue, C.Purple]
        for (let u = 0; u < 5; u++) for (let c = 0; c < 18; c++) {
            if (u == 0 && c > 0 && c < 17) continue
            if ((u == 1 || u == 2) && c > 1 && c < 12) continue
            mid.fillRect(x + 2 + c * 2 + Math.idiv(c, 6), 36 + u * 4, 2, 3, cc[c % 7])
        }
    }
    function phPoster(x: number) {
        mid.fillRect(x, 30, 50, 20, C.Tan)
        const pc = [C.Red, C.Orange, C.Yellow, C.Green, C.Teal, C.LBlue, C.Blue, C.Purple]
        for (let v = 0; v < 15; v++) mid.fillRect(x + 3 + v * 3, 38, 3, 8, pc[Math.idiv(v, 2)])
        mid.fillRect(x + 4, 32, 20, 2, C.Black)
    }
    function hood(x: number, F: number) {
        mid.fillRect(x, 46, 56, F - 46, C.Gray); mid.fillRect(x, 46, 56, 2, C.White)
        mid.fillRect(x + 5, 54, 46, 32, C.Black); dither(mid, x + 6, 55, 44, 12, C.LBlue, 4)
        flask(mid, x + 14, 85, th.glass[0]); jar(mid, x + 24, 85, 6, 9, th.glass[1]); flask(mid, x + 38, 85, th.glass[2])
    }
    function fan(x: number) { mid.fillCircle(x, 40, 13, C.Black); mid.drawCircle(x, 40, 13, C.DPurple); anim(A.Fan, x, 40) }
    function monitor(x: number) {
        mid.fillRect(x, 44, 36, 24, C.DPurple); mid.fillRect(x + 2, 46, 32, 20, C.Black)
        for (let a = 0; a < 32; a++) mid.setPixel(x + 2 + a, 56 + Math.round(Math.sin(a * 0.45) * 4), C.Green)
        mid.fillRect(x + 16, 68, 4, 6, C.DPurple)
        anim(A.Monitor, x + 2, 46)
    }
    function vpipes(x: number, F: number, col: number) {
        mid.fillRect(x, 14, 5, F - 14, col); mid.fillRect(x + 1, 14, 1, F - 14, C.White)
        mid.fillRect(x + 8, 14, 3, F - 14, C.Gray)
        for (let y = 26; y < F; y += 24) mid.fillRect(x - 2, y, 9, 3, C.DPurple)
    }
    function servers(x: number, F: number) {
        for (let b = 0; b < 2; b++) {
            mid.fillRect(x + b * 22, 40, 20, F - 40, C.Black); mid.drawRect(x + b * 22, 40, 20, F - 40, C.DPurple)
            for (let y2 = 46; y2 < F - 4; y2 += 8) mid.fillRect(x + b * 22 + 3, y2, 14, 1, C.DPurple)
            anim(A.Leds, x + b * 22 + 3, 44)
        }
    }
    function ring(x: number) { mid.drawCircle(x + 24, 52, 24, C.DPurple); mid.drawCircle(x + 24, 52, 18, C.Teal); mid.fillCircle(x + 24, 52, 7, C.Black); anim(A.Ring, x + 24, 52) }
    function mixScreen(x: number) { mid.fillRect(x, 34, 40, 30, C.DPurple); mid.fillRect(x + 3, 37, 34, 24, C.Black); anim(A.MixEye, x + 3, 37) }

    // ---------------- sprites ----------------
    function flipped(src: Image): Image { const e = src.clone(); e.flipX(); return e }
    function fromRows(rows: string[]): Image {
        const f = rows.length, g = Math.idiv(rows[0].length + 1, 2)
        const im = image.create(g, f)
        for (let y3 = 0; y3 < f; y3++) for (let x2 = 0; x2 < g; x2++) {
            const ch = rows[y3].charAt(x2 * 2)
            if (ch != ".") im.setPixel(x2, y3, "0123456789abcdef".indexOf(ch))
        }
        return im
    }
    export function initSprites() {
        const upper = [
            ". . . . e e e e . . . .",
            ". . . e e e e e e . . .",
            ". . e e e e e e e e . .",
            ". . e e d d f 9 9 f . .",
            ". . e d d d d 9 9 d . .",
            ". . . d d d d d d . . .",
            ". . . . d d d d . . . .",
            ". . 1 1 1 1 1 1 1 . . .",
            ". 1 1 1 1 1 6 1 1 1 1 .",
            ". d 1 1 1 1 1 1 1 1 d .",
            ". . 1 1 1 1 1 1 1 . . .",
            ". . 1 1 1 1 1 1 1 1 . ."]
        const legs = [
            [". . . 8 8 . . 8 8 . . .", ". . . 8 8 . . 8 8 . . .", ". . . 8 8 . . 8 8 . . .", ". . f f f . . f f f . ."],
            [". . . 8 8 . . 8 8 . . .", ". . 8 8 . . . . 8 8 . .", ". . 8 . . . . . . 8 . .", ". f f . . . . . . f f ."],
            [". . . . 8 8 8 8 . . . .", ". . . . 8 8 8 8 . . . .", ". . . . 8 8 8 . . . . .", ". . . f f f f f . . . ."],
            [". . . 8 8 . . 8 8 . . .", ". . 8 8 . . . . 8 8 . .", ". . 8 . . . . . . 8 . .", ". . f . . . . . . f . ."]]
        heroR = []; heroL = []
        for (let f2 = 0; f2 < 4; f2++) { const im2 = fromRows(upper.concat(legs[f2])); heroR.push(im2); heroL.push(flipped(im2)) }
        props = [benchImg(), barrelProp(), cylinders(), cabinet()]
        flasks = []
        const fc = [C.Green, C.Yellow, C.Pink, C.LBlue]
        for (let i2 = 0; i2 < fc.length; i2++) { const f3 = image.create(7, 10); flask(f3, 3, 10, fc[i2]); flasks.push(f3) }
        rareBase = image.create(14, 14)
        rareBase.fill(C.Black); rareBase.drawRect(0, 0, 14, 14, C.LBlue); rareBase.drawRect(1, 1, 12, 12, C.Teal)
        logPad = image.create(9, 11)
        logPad.fill(C.DPurple); logPad.fillRect(1, 1, 7, 8, C.Teal); for (let i3 = 0; i3 < 3; i3++) logPad.fillRect(2, 2 + i3 * 2, 5 - (i3 % 2) * 2, 1, C.Black)
        medkit = image.create(10, 9)
        medkit.fill(C.White); medkit.drawRect(0, 1, 10, 8, C.Gray); medkit.fillRect(4, 2, 2, 6, C.Red); medkit.fillRect(2, 4, 6, 2, C.Red)
        flame = []
        for (let k2 = 0; k2 < 4; k2++) {
            const f4 = image.create(8, 40)
            f4.fillRect(0, 37, 8, 3, C.DPurple); f4.fillRect(2, 36, 4, 1, k2 == 1 ? C.Yellow : C.Gray)
            if (k2 >= 2) for (let y4 = 0; y4 < 36; y4++) {
                const w2 = Math.max(1, Math.round(3.5 * (y4 / 36) + (Math.sin(y4 * 0.7 + k2 * 2) + 1)))
                f4.fillRect(4 - Math.idiv(w2, 2) - (k2 % 2), y4, w2, 1, y4 > 26 ? C.Yellow : y4 > 13 ? C.Orange : C.Red)
            }
            flame.push(f4)
        }
        barrel = []
        for (let k3 = 0; k3 < 2; k3++) {
            const b2 = image.create(12, 12)
            b2.fillCircle(6, 6, 5, C.Blue); b2.drawCircle(6, 6, 5, C.Black)
            if (k3 == 0) b2.fillRect(5, 1, 2, 10, C.Yellow); else b2.fillRect(1, 5, 10, 2, C.Yellow)
            barrel.push(b2)
        }
        spawner = image.create(20, 28)
        spawner.fill(C.DPurple); spawner.drawRect(0, 0, 20, 28, C.Black); stripes(spawner, 1, 23, 18, 4, C.Yellow); spawner.fillRect(0, 10, 5, 13, C.Black)
        pipe = image.create(10, 6)
        pipe.fillRect(0, 2, 10, 3, C.Gray); pipe.fillRect(0, 2, 10, 1, C.White); pipe.fillRect(3, 0, 4, 2, C.Gray)
        mover = image.create(32, 6)
        mover.fill(C.DPurple); mover.fillRect(0, 0, 32, 1, C.LBlue); stripes(mover, 1, 2, 30, 2, C.Yellow)
        crumble = []
        for (let k4 = 0; k4 < 2; k4++) {
            const c2 = image.create(16, 7)
            c2.fill(C.Brown); c2.fillRect(0, 0, 16, 2, C.Tan); c2.drawLine(4, 0, 6, 4, C.Black); c2.drawLine(11, 1, 10, 5, C.Black)
            if (k4 == 1) { c2.drawLine(1, 2, 8, 6, C.Black); c2.drawLine(14, 0, 13, 6, C.Black) }
            crumble.push(c2)
        }
        shower = []
        for (let k5 = 0; k5 < 2; k5++) {
            const s2 = image.create(14, 30)
            s2.fillRect(3, 2, 2, 28, C.Gray); s2.fillRect(3, 2, 10, 2, C.Gray); s2.fillRect(9, 4, 5, 2, C.White)
            s2.fillRect(0, 9, 7, 7, k5 == 1 ? C.Green : C.DPurple); s2.fillRect(3, 10, 1, 5, C.White); s2.fillRect(1, 12, 5, 1, C.White)
            if (k5 == 1) for (let i4 = 0; i4 < 5; i4++) s2.setPixel(9 + (i4 % 3) * 2, 8 + i4 * 4, C.LBlue)
            shower.push(s2)
        }
        lamp = image.create(32, 60)
        lamp.fillRect(15, 0, 1, 14, C.Black); lamp.fillRect(11, 14, 10, 2, C.DPurple); lamp.fillRect(9, 16, 14, 2, C.DPurple); lamp.fillRect(12, 18, 8, 1, C.Yellow)
        for (let y5 = 0; y5 < 40; y5++) {
            const half3 = 4 + Math.idiv(y5 * 3, 8), step = y5 < 10 ? 3 : y5 < 24 ? 5 : 9
            for (let x3 = 16 - half3; x3 < 16 + half3; x3++) if ((x3 * 3 + y5 * 7) % step == 0) lamp.setPixel(x3, 20 + y5, y5 < 9 ? C.Yellow : C.Tan)
        }
        boss = [bossImg(0), bossImg(1), bossImg(2)]
        consoleImg = []
        for (let k6 = 0; k6 < 3; k6++) {
            const c3 = image.create(14, 20)
            c3.fillRect(2, 6, 10, 14, C.DPurple); c3.fillRect(0, 2, 14, 6, C.Black)
            c3.fillRect(1, 3, 12, 4, k6 == 0 ? C.Black : k6 == 1 ? C.Teal : C.Green)
            if (k6 == 1) c3.fillRect(5, 0, 4, 2, C.Pink)
            consoleImg.push(c3)
        }
        proj = image.create(7, 10); flask(proj, 3, 10, C.Pink)
        portraitHalden = halden()
        portraitMix = mixFace()
        heartFull = heart(C.Red); heartEmpty = heart(C.DPurple)
        const small = image.create(48, 8)
        small.print("CHEM", 0, 0, C.White, image.font8)
        small.print("LAB", 25, 0, C.Green, image.font8)
        titleBig = image.create(96, 16)
        for (let y6 = 0; y6 < 8; y6++) for (let x4 = 0; x4 < 48; x4++) { const c4 = small.getPixel(x4, y6); if (c4 != 0) titleBig.fillRect(x4 * 2, y6 * 2, 2, 2, c4) }
        slime = []; drone = []
        fume = image.create(16, 12); drop = image.create(4, 6); puddle = image.create(20, 4)
    }
    function heart(c: number): Image {
        const im3 = image.create(7, 6)
        im3.fillRect(1, 0, 2, 1, c); im3.fillRect(4, 0, 2, 1, c); im3.fillRect(0, 1, 7, 2, c); im3.fillRect(1, 3, 5, 1, c); im3.fillRect(2, 4, 3, 1, c); im3.setPixel(3, 5, c)
        return im3
    }
    function recolorThemed() {
        const base = [
            [". . . . 7 7 7 7 . . . .", ". . 7 7 7 7 7 7 7 7 . .", ". 7 7 1 1 7 7 1 1 7 7 .", ". 7 1 1 f 7 7 1 f f 7 .", "7 7 7 f f 7 7 f f 7 7 7", "7 7 7 7 7 7 7 7 7 7 7 7", "7 7 7 6 6 6 6 6 6 7 7 7", "7 6 7 7 7 7 7 7 7 7 6 7", "6 6 6 6 6 6 6 6 6 6 6 6"],
            [". . . . . . . . . . . .", ". . . . 7 7 7 7 . . . .", ". 7 7 7 7 7 7 7 7 7 7 .", "7 7 1 1 7 7 7 1 1 7 7 7", "7 7 1 f f 7 7 1 f f 7 7", "7 7 7 f f 7 7 f f 7 7 7", "7 7 7 6 6 6 6 6 6 7 7 7", "6 7 7 7 7 7 7 7 7 7 7 6", "6 6 6 6 6 6 6 6 6 6 6 6"]]
        slime = []
        for (let k7 = 0; k7 < 2; k7++) {
            const s3 = fromRows(base[k7])
            for (let y7 = 0; y7 < s3.height; y7++) for (let x5 = 0; x5 < s3.width; x5++) {
                const c5 = s3.getPixel(x5, y7)
                if (c5 == 7) s3.setPixel(x5, y7, th.slime); else if (c5 == 6) s3.setPixel(x5, y7, th.slimeShade)
            }
            slime.push(s3)
        }
        fume = image.create(16, 12)
        fume.fillCircle(5, 6, 4, th.fume); fume.fillCircle(10, 5, 5, th.fume); fume.fillCircle(8, 8, 3, th.fume)
        dither(fume, 0, 0, 16, 12, 0, 3)
        fume.fillRect(5, 4, 2, 2, C.Black); fume.fillRect(10, 4, 2, 2, C.Black); fume.fillRect(6, 8, 5, 1, C.Black)
        drone = []
        for (let k8 = 0; k8 < 2; k8++) {
            const d2 = image.create(14, 9)
            d2.fillRect(1, 3, 12, 6, C.Gray); d2.fillRect(1, 3, 12, 1, C.White); d2.fillRect(3, 5, 8, 3, C.Black)
            d2.fillRect(k8 == 0 ? 8 : 4, 6, 2, 1, C.Red); d2.fillRect(6, 1, 2, 2, C.DPurple); d2.fillRect(1, 0, 12, 1, C.LBlue)
            drone.push(d2)
        }
        drop = image.create(4, 6); drop.fillRect(1, 0, 2, 2, th.liquid); drop.fillRect(0, 2, 4, 3, th.liquid); drop.setPixel(1, 2, C.White)
        puddle = image.create(20, 4); puddle.fillRect(2, 0, 16, 4, th.liquid); puddle.fillRect(0, 2, 20, 2, th.liquid)
    }
    export function rareCard(sym: string): Image {
        const im4 = rareBase.clone()
        im4.print(sym, sym.length == 1 ? 5 : 2, 4, C.LBlue, image.font5)
        return im4
    }
    function benchImg(): Image {
        const im5 = image.create(30, 16)
        im5.fillRect(0, 6, 30, 2, C.Black); im5.fillRect(0, 5, 30, 1, C.Gray); im5.fillRect(2, 8, 2, 8, C.DPurple); im5.fillRect(26, 8, 2, 8, C.DPurple)
        flask(im5, 6, 5, C.Green); jar(im5, 11, 5, 5, 5, C.Yellow); flask(im5, 20, 5, C.Pink)
        return im5
    }
    function barrelProp(): Image {
        const im6 = image.create(10, 14)
        im6.fillRect(0, 1, 10, 13, C.Blue); im6.fillRect(2, 1, 2, 13, C.LBlue); im6.fillRect(0, 4, 10, 1, C.Black); im6.fillRect(0, 10, 10, 1, C.Black)
        im6.fillRect(4, 6, 3, 3, C.Yellow)
        return im6
    }
    function cylinders(): Image {
        const im7 = image.create(14, 22)
        const cc2 = [C.Green, C.Red, C.Blue]
        for (let i5 = 0; i5 < 3; i5++) { im7.fillRect(i5 * 5, 4 + i5, 4, 18 - i5, cc2[i5]); im7.fillRect(i5 * 5 + 1, 4 + i5, 1, 18 - i5, C.White); im7.fillRect(i5 * 5 + 1, 1 + i5, 2, 3, C.Gray) }
        return im7
    }
    function cabinet(): Image {
        const im8 = image.create(14, 24)
        im8.fillRect(0, 0, 14, 24, C.Yellow); im8.fillRect(6, 1, 1, 23, C.Orange); im8.drawRect(0, 0, 14, 24, C.Brown)
        im8.fillRect(4, 8, 6, 5, C.Red); im8.fillRect(2, 3, 10, 2, C.Black)
        return im8
    }
    function bossImg(mode: number): Image {   // 0 normal, 1 hit flash, 2 stunned
        const im9 = image.create(44, 36)
        im9.drawLine(6, 14, 1, 24, C.DPurple); im9.drawLine(37, 14, 42, 24, C.DPurple)
        flask(im9, 2, 35, C.Green); flask(im9, 41, 35, C.Pink)
        im9.fillCircle(22, 15, 14, mode == 1 ? C.White : C.Gray); im9.drawCircle(22, 15, 14, C.Black)
        stripes(im9, 12, 25, 20, 3, C.Yellow)
        im9.fillCircle(22, 17, 6, C.LBlue); im9.fillCircle(22, 18, 5, mode == 2 ? C.Teal : C.Pink); im9.setPixel(20, 15, C.White)
        im9.fillRect(13, 3, 18, 6, C.Black)
        if (mode == 2) { im9.drawLine(15, 4, 18, 7, C.Teal); im9.drawLine(18, 4, 15, 7, C.Teal); im9.drawLine(25, 4, 28, 7, C.Teal); im9.drawLine(28, 4, 25, 7, C.Teal) }
        else { im9.fillRect(15, 5, 4, 2, C.Red); im9.fillRect(25, 5, 4, 2, C.Red) }
        im9.fillRect(20, 30, 4, 3, C.LBlue); im9.fillRect(21, 33, 2, 2, C.White)
        return im9
    }
    function halden(): Image {
        const im10 = image.create(32, 32)
        im10.fill(C.Blue)
        im10.fillRect(6, 24, 20, 8, C.White); im10.fillRect(20, 27, 3, 3, C.Teal)
        im10.fillCircle(16, 11, 8, C.Gray); im10.fillRect(8, 11, 3, 8, C.Gray); im10.fillRect(21, 11, 3, 8, C.Gray)
        im10.fillRect(10, 13, 13, 9, C.Tan)
        im10.drawRect(10, 14, 5, 4, C.Black); im10.drawRect(17, 14, 5, 4, C.Black); im10.fillRect(15, 15, 2, 1, C.Black)
        im10.fillRect(14, 20, 4, 1, C.Brown)
        im10.drawRect(0, 0, 32, 32, C.Teal)
        return im10
    }
    function mixFace(): Image {
        const im11 = image.create(32, 32)
        im11.fill(C.Black)
        im11.fillCircle(16, 17, 13, C.Gray)
        im11.fillRect(7, 10, 18, 6, C.Black); im11.fillRect(9, 12, 4, 2, C.Red); im11.fillRect(19, 12, 4, 2, C.Red)
        im11.fillCircle(16, 23, 4, C.Pink)
        im11.drawRect(0, 0, 32, 32, C.Red)
        return im11
    }
}
