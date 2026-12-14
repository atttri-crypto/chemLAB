// =====================================================================
//  ChemLab LITE  -  fx.ts
//  Particles: jump and landing dust, pickup sparkles, hit sparks, stomp
//  bursts, low-health warning. Everything triggers by itself.
//  Call Fx.init() once in main.ts.
// =====================================================================
namespace Fx {
    let dots: Image[] = []
    let lastHero: Sprite = null
    let prevVy: number = 0
    let prevHearts: number = -1
    let prevFlasks: number = 0
    let prevRare: number = 0
    let prevLogs: number = 0
    let prevStomps: number = 0
    let lowT: number = 0
    let started: boolean = false

    function dot(col: number): Image {
        if (dots[col] == null) {
            const im = image.create(2, 2)
            im.fill(col)
            dots[col] = im
        }
        return dots[col]
    }
    // a spray of little sparks
    export function burst(x: number, y: number, col: number, n: number) {
        for (let i = 0; i < n; i++) {
            const s = sprites.create(dot(i % 3 == 0 ? C.White : col), K.Fx)
            s.setFlag(SpriteFlag.Ghost, true)
            s.setPosition(x, y); s.z = 12
            s.vx = randint(-45, 45); s.vy = randint(-70, -15); s.ay = 140
            s.lifespan = randint(260, 520)
        }
    }
    // an expanding ring of sparks (flask bomb)
    export function ring(x: number, y: number, col: number) {
        for (let i = 0; i < 18; i++) {
            const a = i * 0.349
            const s = sprites.create(dot(i % 2 == 0 ? C.White : col), K.Fx)
            s.setFlag(SpriteFlag.Ghost, true)
            s.setPosition(x, y); s.z = 12
            s.vx = Math.cos(a) * 85; s.vy = Math.sin(a) * 85
            s.lifespan = 320
        }
    }
    // soft grey puffs at the feet
    export function dust(x: number, y: number) {
        for (let i = 0; i < 4; i++) {
            const s = sprites.create(dot(i % 2 == 0 ? C.White : C.Gray), K.Fx)
            s.setFlag(SpriteFlag.Ghost, true)
            s.setPosition(x + randint(-4, 4), y - 1); s.z = 9
            s.vx = (i < 2 ? -1 : 1) * randint(10, 32); s.vy = randint(-14, -3)
            s.lifespan = randint(200, 340)
        }
    }

    function tick() {
        if (Game.state != Game.PLAY || Player.hero == null) return
        const h = Player.hero
        const t = game.runtime()
        // a new hero (new level or restart): just resync, no effects
        if (h != lastHero) {
            lastHero = h
            prevVy = 0; prevHearts = Player.hearts
            prevFlasks = Game.stats[2]; prevRare = Game.stats[3]; prevLogs = Game.stats[4]; prevStomps = Game.stats[5]
            lowT = t
            return
        }
        if (prevVy >= 0 && h.vy < -100) dust(h.x, h.bottom)                       // jump
        if (prevVy > 90 && h.vy <= 2) { dust(h.x, h.bottom); Sound.land() }       // landing
        if (Game.stats[2] > prevFlasks) burst(h.x, h.y - 4, C.Yellow, 6)           // flask
        if (Game.stats[3] > prevRare) burst(h.x, h.y - 6, C.LBlue, 14)             // rare element
        if (Game.stats[4] > prevLogs) burst(h.x, h.y - 4, C.Teal, 8)               // lab log
        if (Game.stats[5] > prevStomps) burst(h.x, h.bottom, C.Orange, 8)          // stomp
        if (Player.hearts < prevHearts) burst(h.x, h.y, C.Red, 10)                 // hit
        else if (Player.hearts > prevHearts) burst(h.x, h.y - 4, C.Pink, 8)        // med-kit
        if (Player.hearts == 1 && t - lowT > 1800) { lowT = t; Sound.warn() }      // low health beep
        prevVy = h.vy
        prevHearts = Player.hearts
        prevFlasks = Game.stats[2]; prevRare = Game.stats[3]; prevLogs = Game.stats[4]; prevStomps = Game.stats[5]
    }

    export function init() {
        if (started) return
        started = true
        for (let i = 0; i < 16; i++) dots.push(null)
        game.onUpdate(tick)
    }
}