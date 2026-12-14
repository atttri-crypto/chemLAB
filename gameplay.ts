// =====================================================================
//  ChemLab LITE  -  gameplay.ts
//  Two new moves that change how the game plays:
//   * AIR JUMP: press A (or UP) once more while in the air.
//   * NEUTRALIZER: flasks, rare elements and stomps fill a meter.
//     When it is full, press B to throw a flask that neutralizes every
//     slime, fume, drone, barrel and acid drop near where it lands.
//  Call Gameplay.init() once in main.ts.
// =====================================================================
namespace Gameplay {
    const NEED = 8
    export let charge: number = 0
    let canAir: boolean = true
    let air: number = 0
    let still: number = 0
    let prevA: boolean = false
    let prevB: boolean = false
    let prevFlasks: number = 0
    let prevRare: number = 0
    let prevStomps: number = 0
    let lastHero: Sprite = null
    let face: number = 1
    let shot: Sprite = null
    let shotAt: number = 0
    let tipShown: boolean = false
    let started: boolean = false

    function touching(a: Sprite, b: Sprite): boolean {
        return a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom
    }
    function isCreature(t: number): boolean { return t == S.Slime || t == S.Fume || t == S.Drone || t == S.Barrel }
    function isHazard(t: number): boolean { return isCreature(t) || t == S.Proj || t == S.Drop || t == S.Puddle }

    function explode(x: number, y: number) {
        if (shot != null) shot.destroy()
        shot = null
        scene.cameraShake(3, 220)
        Fx.ring(x, y, C.LBlue)
        Fx.burst(x, y, C.Green, 12)
        Sound.boom()
        let n = 0
        for (let i = Ents.list.length - 1; i >= 0; i--) {
            const e = Ents.list[i]
            if (!e.alive || e.s == null || !isHazard(e.t)) continue
            const dx = e.s.x - x, dy = e.s.y - y
            if (dx * dx + dy * dy < 44 * 44) {
                if (isCreature(e.t)) { n++; Game.addScore(50, e.s.x, e.s.top) }
                e.alive = false
                e.s.destroy(effects.disintegrate, 200)
            }
        }
        if (n > 0) Game.toast("NEUTRALIZED x" + n)
    }

    function launch(h: Sprite) {
        shot = sprites.create(Art.flasks[3], K.Fx)
        shot.setFlag(SpriteFlag.Ghost, true)
        shot.setPosition(h.x + face * 6, h.y - 4)
        shot.vx = face * 105 + h.vx * 0.3
        shot.vy = -85
        shot.ay = 320
        shot.z = 12
        shotAt = game.runtime()
        charge = 0
        Sound.toss()
    }

    function tick() {
        // button edges are tracked even when paused, so holding a button
        // through a menu never counts as a new press
        const aNow = controller.A.isPressed() || controller.up.isPressed()
        const bNow = controller.B.isPressed()
        const pressedA = aNow && !prevA
        const pressedB = bNow && !prevB
        prevA = aNow
        prevB = bNow
        if (Game.state != Game.PLAY || Player.hero == null) return
        const h = Player.hero
        const t = game.runtime()

        // a new hero (new level): start fresh
        if (h != lastHero) {
            lastHero = h
            charge = 0; shot = null; canAir = true; air = 0; still = 0
            prevFlasks = Game.stats[2]; prevRare = Game.stats[3]; prevStomps = Game.stats[5]
            if (!tipShown && Game.level == 0) {
                tipShown = true
                Game.radio("HALDEN", "New: press A again in mid-air for a second jump. Fill the flask meter, then press B to throw a bomb!")
            }
            return
        }

        // ---- air jump ----
        if (Math.abs(h.vy) < 1) still++
        else still = 0
        const grounded = h.isHittingTile(CollisionDirection.Bottom) || still >= 3
        if (grounded) { air = 0; canAir = true }
        else air++
        if (pressedA && !grounded && air >= 4 && canAir) {
            canAir = false
            h.vy = -150
            Fx.dust(h.x, h.bottom)
            Fx.burst(h.x, h.bottom, C.LBlue, 6)
            Sound.hop()
        }

        // ---- neutralizer meter ----
        const before = charge
        if (Game.stats[2] > prevFlasks) charge += Game.stats[2] - prevFlasks
        if (Game.stats[3] > prevRare) charge += 3 * (Game.stats[3] - prevRare)
        if (Game.stats[5] > prevStomps) charge += Game.stats[5] - prevStomps
        prevFlasks = Game.stats[2]; prevRare = Game.stats[3]; prevStomps = Game.stats[5]
        if (charge > NEED) charge = NEED
        if (before < NEED && charge >= NEED) { Game.toast("NEUTRALIZER READY: PRESS B"); Sound.hop() }

        // ---- throw ----
        const sx = controller.right.isPressed() ? 1 : controller.left.isPressed() ? -1 : 0
        if (sx != 0) face = sx
        else if (Math.abs(h.vx) > 8) face = h.vx > 0 ? 1 : -1
        if (pressedB && shot == null) {
            if (charge >= NEED) launch(h)
            else { Sound.deny(); Game.toast("NEED " + (NEED - charge) + " MORE FLASKS") }
        }

        // ---- the flying flask ----
        if (shot != null) {
            let boom = false
            const c = Levels.get(Math.idiv(shot.x, 16), Math.idiv(shot.y, 16))
            const f = Levels.get(Math.idiv(shot.x, 16), Math.idiv(shot.bottom, 16))
            if (Art.isSolid(c) || Art.isSolid(f) || f == Art.T.LiqTop || f == Art.T.Liq || (f == Art.T.Plat && shot.vy > 0) || shot.y > Levels.Dim.H * 16) boom = true
            if (t - shotAt > 1800) boom = true
            for (let i = 0; i < Ents.list.length && !boom; i++) {
                const e = Ents.list[i]
                if (e.alive && e.s != null && isCreature(e.t) && touching(shot, e.s)) boom = true
            }
            if (boom) explode(shot.x, shot.y)
        }
    }

    export function init() {
        if (started) return
        started = true
        game.onUpdate(tick)
        // flask-bomb meter on the HUD
        scene.createRenderable(205, (target: Image, camera: scene.Camera) => {
            if (Player.hero == null || (Game.state != Game.PLAY && Game.state != Game.PAUSED)) return
            const ready = charge >= NEED
            const blink = Math.idiv(game.runtime(), 160) % 2 == 0
            target.fillRect(98, 11, 60, 10, C.Black)
            target.drawRect(98, 11, 60, 10, ready ? (blink ? C.Yellow : C.Green) : C.DPurple)
            target.drawTransparentImage(Art.flasks[3], 100, 11)
            target.fillRect(109, 14, 38, 4, C.DPurple)
            target.fillRect(109, 14, Math.idiv(38 * charge, NEED), 4, ready ? (blink ? C.Yellow : C.Green) : C.Teal)
            target.print("B", 150, 13, ready ? C.White : C.Gray, image.font5)
        })
    }
}