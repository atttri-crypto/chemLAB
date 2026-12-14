// =====================================================================
//  ChemLab: The Chemical Crisis  —  analytics.ts
//  Consent screen + anonymous gameplay log + end-of-game report.
//  (No top-level code: call Analytics.init() once at game start.)
// =====================================================================
namespace Analytics {
    export let enabled: boolean = false
    let events: number[] = []     // compact log: [event, value, seconds, ...]
    let startT: number = 0

    // event ids
    export enum Ev {
        LevelStart = 1,
        LevelDone = 2,
        Hurt = 3,
        Fall = 4,
        Flask = 5,
        QuizRight = 6,
        QuizWrong = 7,
        GameOver = 8
    }

    // Full-screen page drawn as ONE image, so lines can never overlap.
    // Each line must be 24 characters or fewer.
    function page(title: string, lines: string[], footer: string): Sprite {
        const im = image.create(160, 120)
        im.fill(15)
        im.drawRect(2, 2, 156, 116, 9)
        im.printCenter(title, 8, 5, image.font8)
        let y = 28
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].length > 0) im.printCenter(lines[i], y, 1, image.font5)
            y += 10
        }
        im.printCenter(footer, 102, 7, image.font5)
        const s = sprites.create(im)
        s.setFlag(SpriteFlag.RelativeToCamera, true)
        s.setFlag(SpriteFlag.Ghost, true)
        s.setPosition(80, 60)
        s.z = 1000
        return s
    }

    function waitRelease() {
        pauseUntil(() => !controller.A.isPressed() && !controller.B.isPressed())
    }

    export function init() {
        startT = game.runtime()
        events = []
        askConsent()      // asked on every launch
    }

    export function askConsent() {
        const s = page("ANALYTICS", [
            "This game can record",
            "anonymous gameplay data:",
            "levels, hits, quizzes.",
            "",
            "No names or personal",
            "data are stored."
        ], "A = YES      B = NO")
        waitRelease()
        pauseUntil(() => controller.A.isPressed() || controller.B.isPressed())
        enabled = controller.A.isPressed()
        waitRelease()
        s.destroy()
    }

    export function log(ev: number, val: number) {
        if (!enabled) return
        if (events.length > 600) return          // keep memory small
        const sec = Math.idiv(game.runtime() - startT, 1000)
        events.push(ev)
        events.push(val)
        events.push(sec)
    }

    function count(ev: number): number {
        let n = 0
        for (let i = 0; i < events.length; i += 3) if (events[i] == ev) n++
        return n
    }

    // short code the player can read out or write down
    export function reportCode(): string {
        let sum = 0
        for (let i = 0; i < events.length; i++) sum = (sum * 31 + events[i]) % 1000003
        return "" + Math.idiv(events.length, 3) + "-" + sum
    }

    export function showReport() {
        if (!enabled) return
        const s = page("RESULTS", [
            "Levels done: " + count(Ev.LevelDone),
            "Hits: " + count(Ev.Hurt) + "  Falls: " + count(Ev.Fall),
            "Quiz right: " + count(Ev.QuizRight) + " wrong: " + count(Ev.QuizWrong),
            "",
            "Report code:",
            reportCode()
        ], "Give code to teacher (A)")
        waitRelease()
        pauseUntil(() => controller.A.isPressed())
        waitRelease()
        s.destroy()
    }
}