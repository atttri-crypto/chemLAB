// =====================================================================
//  ChemLab LITE  -  scenery.ts
//  New parallax backgrounds with the same layer sizes (far 128x128,
//  mid 320x128) and the same animation anchors as art.ts, so every
//  animated part (bubbles, fans, beacons, LEDs...) and the lightning
//  flash keep working. Storm / toxic-night city behind the windows,
//  a glowing reactor in the Core, shaded lab furniture, steel ceiling.
//  Hook: in Art.setTheme replace  buildBackground(level)  with  Scenery.build(level)
// =====================================================================
namespace Scenery {
    let seed: number = 1
    let mid: Image
    let th: Theme

    function rnd(n: number): number { seed = (seed * 75 + 74) % 65537; return seed % n }
    function anim(k: number, x: number, y: number) { Art.animK.push(k); Art.animX.push(x); Art.animY.push(y) }
    function stripes(im: Image, x: number, y: number, w: number, h: number, a: number) {
        for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) im.setPixel(i, j, ((i + j) % 6) < 3 ? a : C.Black)
    }
    // vertical gradient, dithered where the bands meet
    function gradient(im: Image, x: number, y: number, w: number, h: number, ramp: number[]) {
        const n = ramp.length
        for (let yy = 0; yy < h; yy++) {
            const k = Math.min(n - 1, Math.idiv(yy * n, h))
            const frac = (yy * n) % h
            for (let xx = 0; xx < w; xx++) {
                let c = ramp[k]
                if (k < n - 1 && frac * 4 > h * 3 && ((xx + yy) & 1) == 0) c = ramp[k + 1]
                im.setPixel(x + xx, y + yy, c)
            }
        }
    }
    function cloud(im: Image, x: number, y: number, w: number, col: number) {
        for (let i = 0; i < w; i += 3) {
            const r = 3 + rnd(2)
            for (let yy = -r; yy <= 0; yy++) for (let xx = -r; xx <= r; xx++) {
                if (xx * xx + yy * yy > r * r) continue
                const px = x + i + xx, py = y + yy
                if (px < 40 || px > 87 || py < 16 || py > 53) continue
                if (((px + py) & 1) == 0 || yy < -1) im.setPixel(px, py, col)
            }
        }
    }
    function skyline(im: Image, base: number, body: number, win: number, minH: number, maxH: number) {
        let bx = 40
        while (bx < 88) {
            const bw = 4 + rnd(6), bh = minH + rnd(maxH - minH)
            const ww = Math.min(bw, 88 - bx)
            im.fillRect(bx, base - bh, ww, bh, body)
            im.fillRect(bx, base - bh, ww, 1, C.DPurple)
            for (let j = 0; j < 3; j++) im.setPixel(bx + 1 + rnd(Math.max(1, ww - 2)), base - bh + 2 + rnd(Math.max(1, bh - 3)), win)
            if (rnd(4) == 0) { im.fillRect(bx + (ww >> 1), base - bh - 3, 1, 3, body); im.setPixel(bx + (ww >> 1), base - bh - 4, C.Red) }
            bx += bw + 1
        }
    }

    // ------------------------------------------------------------------
    //  FAR LAYER (128x128, tiled every 128 px)
    // ------------------------------------------------------------------
    function farLayer(level: number): Image {
        const im = image.create(128, 128)
        im.fill(C.Black)
        for (let px = 0; px < 128; px += 32) for (let py = 0; py < 128; py += 32) {
            for (let y = py + 2; y < py + 31; y += 2) for (let x = px + 2 + (y % 4 == 0 ? 0 : 2); x < px + 31; x += 4) im.setPixel(x, y, th.wallDot)
            im.fillRect(px + 1, py + 1, 30, 1, th.wallDot); im.fillRect(px + 1, py + 1, 1, 30, th.wallDot)
            im.setPixel(px + 3, py + 3, C.Gray); im.setPixel(px + 28, py + 3, C.Gray)
        }
        if (th.windows) {
            // window frame 37..90 x 13..56, glass (40,16) 48x38 (the lightning flash fills this)
            const ramps = [[C.Black, C.DPurple, C.DPurple, C.Blue, C.Blue], [C.Black, C.DPurple, C.Teal, C.Teal, C.Green]]
            im.fillRect(37, 13, 54, 44, C.Black)
            gradient(im, 40, 16, 48, 38, ramps[level])
            for (let i = 0; i < 10; i++) im.setPixel(40 + rnd(48), 16 + rnd(14), C.White)
            cloud(im, 38, 32, 26, C.DPurple); cloud(im, 62, 28, 28, C.DPurple)
            skyline(im, 54, C.DPurple, C.Yellow, 8, 22)
            skyline(im, 54, C.Black, C.Orange, 4, 12)
            if (level == 1) { im.fillRect(78, 34, 3, 20, C.Black); for (let i = 0; i < 7; i++) im.setPixel(78 + rnd(3), 31 - i * 2, C.Green) }
            for (let i = 0; i < 16; i++) { const rx = 40 + rnd(46), ry = 16 + rnd(34); im.setPixel(rx, ry, C.LBlue); im.setPixel(rx + 1, ry + 2, C.LBlue) }
            im.drawRect(37, 13, 54, 44, C.Gray); im.fillRect(37, 13, 54, 1, C.White)
            im.fillRect(63, 16, 3, 38, C.DPurple); im.fillRect(63, 16, 1, 38, C.Gray)
            im.fillRect(40, 33, 48, 2, C.DPurple); im.fillRect(40, 33, 48, 1, C.Gray)
            im.fillRect(35, 57, 58, 3, C.Gray); im.fillRect(35, 57, 58, 1, C.White)
        } else {
            // glowing reactor
            for (let r = 44; r > 8; r -= 4) im.drawCircle(64, 50, r, r % 12 == 8 ? C.Teal : C.DPurple)
            for (let r = 32; r > 8; r -= 10) im.drawCircle(64, 50, r, C.Teal)
            im.fillCircle(64, 50, 9, C.DPurple); im.fillCircle(64, 50, 7, C.Teal); im.fillCircle(64, 50, 4, C.LBlue); im.fillCircle(64, 50, 2, C.White)
            for (let a = 0; a < 8; a++) {
                const ang = a * 0.785
                im.drawLine(64 + Math.round(Math.cos(ang) * 10), 50 + Math.round(Math.sin(ang) * 10), 64 + Math.round(Math.cos(ang) * 42), 50 + Math.round(Math.sin(ang) * 42), C.DPurple)
            }
            for (let i = 0; i < 16; i++) im.setPixel(rnd(128), 6 + rnd(90), C.Teal)
        }
        // support column + hazy floor glow + dark floor band
        im.fillRect(0, 0, 8, 128, C.Black); im.fillRect(2, 0, 1, 128, th.topB); im.fillRect(6, 0, 1, 128, C.DPurple)
        for (let y = 8; y < 128; y += 20) { im.setPixel(4, y, th.topA); im.setPixel(4, y + 1, th.topA) }
        gradient(im, 8, 80, 120, 24, [C.Black, C.Black, C.DPurple])
        for (let x = 8; x < 128; x++) if ((x * 7) % 5 == 0) im.setPixel(x, 103, th.topB)
        im.fillRect(0, 104, 128, 24, C.Black)
        return im
    }

    // ------------------------------------------------------------------
    //  MID LAYER furniture (320x128, floor line at y = 104)
    // ------------------------------------------------------------------
    function tank(tx: number, ty: number, h: number, liquid: number, shade: number) {
        const top = ty + (h >> 2)
        mid.fillRect(tx - 1, ty - 1, 20, h + 2, C.Black)
        mid.fillRect(tx, ty, 18, h, C.DPurple)
        mid.fillRect(tx, top, 18, ty + h - top, liquid)
        for (let y = top + 2; y < ty + h; y++) for (let x = tx; x < tx + 18; x++) if (((x + y) % 3) == 0) mid.setPixel(x, y, shade)
        mid.fillRect(tx, top, 18, 1, C.White)
        mid.fillRect(tx + 2, ty + 1, 1, h - 2, C.White); mid.fillRect(tx + 3, ty + 3, 1, h >> 2, C.LBlue)
        mid.fillRect(tx + 15, ty + 1, 1, h - 2, shade)
        for (let k = 0; k < 2; k++) {
            const cy = k == 0 ? ty - 4 : ty + h
            mid.fillRect(tx - 3, cy, 24, 4, C.Gray); mid.fillRect(tx - 3, cy, 24, 1, C.White); mid.fillRect(tx - 3, cy + 3, 24, 1, C.DPurple)
        }
        for (let y = ty + 6; y < ty + h - 4; y += 8) mid.fillRect(tx + 13, y, 2, 1, C.Black)
        mid.fillRect(tx + 8, 14, 2, ty - 18, C.Gray); mid.fillRect(tx + 8, 14, 1, ty - 18, C.White)
        anim(Art.A.Bubbles, tx, ty + h)
    }
    function jar(x: number, bottom: number, w: number, h: number, liquid: number) {
        mid.fillRect(x, bottom - h, w, h, C.Black)
        mid.fillRect(x + 1, bottom - Math.idiv(h * 2, 3), w - 2, Math.idiv(h * 2, 3) - 1, liquid)
        mid.setPixel(x + 1, bottom - h + 2, C.White)
        mid.fillRect(x, bottom - h - 1, w, 1, C.Gray)
    }
    function flask(cx: number, bottom: number, liquid: number) {
        mid.fillRect(cx - 1, bottom - 9, 3, 3, C.LBlue)
        for (let i = 0; i < 6; i++) { const half = 1 + (i >> 1); mid.fillRect(cx - half, bottom - 6 + i, half * 2 + 1, 1, i >= 3 ? liquid : C.LBlue) }
        mid.setPixel(cx - 1, bottom - 4, C.White)
    }
    function shelf(x: number, F: number) {
        mid.fillRect(x, 44, 60, F - 44, C.Black)
        mid.fillRect(x, 44, 3, F - 44, C.Gray); mid.fillRect(x, 44, 1, F - 44, C.White)
        mid.fillRect(x + 57, 44, 3, F - 44, C.Gray); mid.fillRect(x + 59, 44, 1, F - 44, C.DPurple)
        mid.fillRect(x, 44, 60, 2, C.Gray); mid.fillRect(x, 44, 60, 1, C.White)
        for (let s = 0; s < 3; s++) {
            const sy = 64 + s * 18
            mid.fillRect(x + 3, sy, 54, 2, C.Gray); mid.fillRect(x + 3, sy, 54, 1, C.White)
            let jx = x + 5
            while (jx < x + 50) {
                const w = 4 + rnd(3), q = 6 + rnd(6), liq = th.glass[rnd(th.glass.length)]
                if (rnd(3) == 0) flask(jx + 3, sy, liq); else jar(jx, sy, w, q, liq)
                jx += w + 3
            }
        }
    }
    function periodic(x: number) {
        mid.fillRect(x - 1, 29, 48, 30, C.Black)
        mid.fillRect(x, 30, 46, 28, C.Tan); mid.drawRect(x, 30, 46, 28, C.Brown)
        const cc = [C.Red, C.Orange, C.Yellow, C.Green, C.Teal, C.LBlue, C.Purple]
        for (let u = 0; u < 5; u++) for (let c = 0; c < 18; c++) {
            if (u == 0 && c > 0 && c < 17) continue
            if ((u == 1 || u == 2) && c > 1 && c < 12) continue
            mid.fillRect(x + 2 + c * 2 + Math.idiv(c, 6), 36 + u * 4, 2, 3, cc[c % 7])
        }
        mid.fillRect(x + 4, 32, 24, 2, C.Black)
    }
    function phPoster(x: number) {
        mid.fillRect(x - 1, 29, 52, 22, C.Black)
        mid.fillRect(x, 30, 50, 20, C.Tan)
        const pc = [C.Red, C.Orange, C.Yellow, C.Green, C.Teal, C.LBlue, C.Blue, C.Purple]
        for (let v = 0; v < 15; v++) { mid.fillRect(x + 3 + v * 3, 38, 3, 8, pc[v >> 1]); mid.setPixel(x + 3 + v * 3, 38, C.White) }
        mid.fillRect(x + 4, 32, 20, 2, C.Black)
    }
    function hood(x: number, F: number) {
        mid.fillRect(x, 46, 56, F - 46, C.Gray); mid.fillRect(x, 46, 56, 2, C.White); mid.fillRect(x + 54, 48, 2, F - 48, C.DPurple)
        mid.fillRect(x + 4, 53, 48, 34, C.Black); mid.fillRect(x + 5, 54, 46, 32, C.DPurple)
        for (let y = 55; y < 67; y++) for (let xx = x + 6; xx < x + 50; xx++) if (((xx + y) % 4) == 0) mid.setPixel(xx, y, C.LBlue)
        mid.fillRect(x + 5, 85, 46, 2, C.Gray); mid.fillRect(x + 5, 85, 46, 1, C.White)
        flask(x + 14, 85, th.glass[0]); jar(x + 24, 85, 6, 9, th.glass[1]); flask(x + 38, 85, th.glass[2])
    }
    function fan(x: number) {
        mid.fillCircle(x, 40, 14, C.Black); mid.fillCircle(x, 40, 13, C.DPurple); mid.drawCircle(x, 40, 13, C.Gray)
        for (let a = 0; a < 12; a++) mid.setPixel(x + Math.round(Math.cos(a * 0.52) * 12), 40 + Math.round(Math.sin(a * 0.52) * 12), C.White)
        anim(Art.A.Fan, x, 40)
    }
    function monitor(x: number) {
        mid.fillRect(x - 1, 43, 38, 26, C.Black)
        mid.fillRect(x, 44, 36, 24, C.DPurple); mid.fillRect(x, 44, 36, 1, C.Gray)
        mid.fillRect(x + 2, 46, 32, 20, C.Black)
        for (let a = 0; a < 32; a++) mid.setPixel(x + 2 + a, 56 + Math.round(Math.sin(a * 0.45) * 4), C.Green)
        for (let y = 47; y < 66; y += 5) for (let xx = x + 3; xx < x + 33; xx += 6) mid.setPixel(xx, y, C.DPurple)
        mid.fillRect(x + 16, 68, 4, 6, C.DPurple); mid.fillRect(x + 10, 74, 16, 2, C.DPurple)
        anim(Art.A.Monitor, x + 2, 46)
    }
    function vpipes(x: number, F: number, col: number) {
        mid.fillRect(x, 14, 5, F - 14, col); mid.fillRect(x, 14, 1, F - 14, C.White); mid.fillRect(x + 1, 14, 1, F - 14, C.LBlue); mid.fillRect(x + 4, 14, 1, F - 14, C.Black)
        mid.fillRect(x + 8, 14, 3, F - 14, C.Gray); mid.fillRect(x + 8, 14, 1, F - 14, C.White); mid.fillRect(x + 10, 14, 1, F - 14, C.DPurple)
        for (let y = 26; y < F; y += 24) {
            mid.fillRect(x - 2, y, 9, 3, C.DPurple); mid.fillRect(x - 2, y, 9, 1, C.Gray)
            mid.fillRect(x + 7, y - 1, 5, 5, C.DPurple); mid.fillRect(x + 8, y, 3, 3, C.Red); mid.setPixel(x + 8, y, C.Pink)
        }
    }
    function servers(x: number, F: number) {
        for (let b = 0; b < 2; b++) {
            const rx = x + b * 22
            mid.fillRect(rx - 1, 39, 22, F - 39, C.Gray)
            mid.fillRect(rx, 40, 20, F - 40, C.Black); mid.drawRect(rx, 40, 20, F - 40, C.DPurple); mid.fillRect(rx, 40, 20, 1, C.White)
            for (let y = 46; y < F - 4; y += 8) { mid.fillRect(rx + 3, y, 14, 1, C.DPurple); mid.fillRect(rx + 3, y + 1, 14, 1, C.Black) }
            anim(Art.A.Leds, rx + 3, 44)
        }
    }
    function ring(x: number) {
        mid.drawCircle(x + 24, 52, 25, C.Black); mid.drawCircle(x + 24, 52, 24, C.DPurple)
        mid.drawCircle(x + 24, 52, 18, C.Teal); mid.drawCircle(x + 24, 52, 17, C.DPurple)
        mid.fillCircle(x + 24, 52, 7, C.Black); mid.drawCircle(x + 24, 52, 7, C.Gray)
        anim(Art.A.Ring, x + 24, 52)
    }
    function mixScreen(x: number) {
        mid.fillRect(x - 1, 33, 42, 32, C.Black)
        mid.fillRect(x, 34, 40, 30, C.DPurple); mid.fillRect(x, 34, 40, 1, C.Gray)
        mid.fillRect(x + 3, 37, 34, 24, C.Black)
        anim(Art.A.MixEye, x + 3, 37)
    }
    function sign(cx: number, top: number, size: number, col: number) {
        for (let j = 0; j < size; j++) {
            const half = (j >> 1) + 1
            mid.fillRect(cx - half, top + j, half * 2, 1, (j == size - 1 || j == 0) ? C.Black : col)
            mid.setPixel(cx - half, top + j, C.Black); mid.setPixel(cx + half - 1, top + j, C.Black)
        }
        mid.fillRect(cx - 1, top + 4, 1, size - 8, C.Black)
        mid.setPixel(cx - 1, top + size - 3, C.Black)
    }
    function beaconSign(bx: number, by: number, cx: number, top: number, col: number) {
        mid.fillRect(bx - 1, by - 1, 8, 5, C.Black); mid.fillRect(bx - 1, by - 1, 8, 1, C.Gray)
        mid.fillRect(cx, by + 4, 1, top - by - 4, C.Gray)
        sign(cx, top, 14, col)
        anim(Art.A.Beacon, bx, by)
    }
    function ceiling() {
        mid.fillRect(0, 3, 320, 8, C.Gray); mid.fillRect(0, 3, 320, 1, C.White); mid.fillRect(0, 5, 320, 3, C.DPurple); mid.fillRect(0, 10, 320, 1, C.Black)
        for (let x = 16; x < 320; x += 40) { mid.fillRect(x, 2, 4, 10, C.Gray); mid.fillRect(x, 2, 4, 1, C.White); mid.fillRect(x + 1, 5, 2, 1, C.Black) }
        mid.fillRect(0, 11, 320, 3, C.Black)
        mid.fillRect(0, 11, 320, 2, th.topB); mid.fillRect(0, 11, 320, 1, th.topA)
        for (let x = 0; x < 320; x += 8) mid.setPixel(x, 13, C.Black)
        for (let x = 0; x < 320; x += 40) for (let i = 0; i < 28; i++) mid.setPixel(x + 6 + i, 15 + Math.round(Math.sin(i / 28 * 3.14) * 3), C.DPurple)
    }

    // ------------------------------------------------------------------
    //  entry point (replaces Art.buildBackground)
    // ------------------------------------------------------------------
    export function build(level: number) {
        th = Art.th
        seed = 7 + level * 13
        Art.hasWindow = th.windows
        Art.far = farLayer(level)
        mid = image.create(320, 128)
        Art.animK = []; Art.animX = []; Art.animY = []
        const F = 104
        ceiling()
        if (level == 0) {
            shelf(6, F); tank(76, 40, 64, C.Green, C.Teal); periodic(104); beaconSign(163, 22, 166, 40, C.Yellow)
            hood(186, F); fan(258); monitor(280)
        } else if (level == 1) {
            tank(8, 40, 64, C.Yellow, C.Green); phPoster(36); beaconSign(101, 22, 104, 40, C.Yellow)
            vpipes(124, F, C.Green); anim(Art.A.Drip, 128, 22); tank(150, 44, 60, C.Orange, C.Red); fan(196); shelf(220, F)
        } else {
            servers(8, F); ring(64); servers(118, F); mixScreen(170); tank(222, 40, 64, C.Teal, C.Blue); beaconSign(259, 22, 262, 40, C.Pink); servers(278, F)
        }
        mid.fillRect(0, F + 3, 320, 21, C.Black)
        stripes(mid, 0, F, 320, 3, th.stripe)
        Art.mid = mid
    }
}