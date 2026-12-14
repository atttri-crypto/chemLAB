// =====================================================================
//  ChemLab LITE  -  sound.ts
//  8 pieces of original chiptune music that follow the game by themselves:
//  title, one theme per sector, a boss fight, a calm quiz theme, plus
//  victory and game-over jingles. Also a few extra sound effects.
//  Call Sound.init() once in main.ts.
// =====================================================================
namespace Sound {
    let cur: string = ""
    let prevState: number = -1
    let victoryUntil: number = 0
    let started: boolean = false

    // each track = lead + bass, 32 steps each, same tempo (4 bars of 8)
    function bars(a: string, b: string, c: string, d: string): string { return [a, b, c, d].join(" ") }
    function lead(n: string): string {
        if (n == "title") return bars("A4 C5 E5 A5 E5 C5 E5 R", "F4 A4 C5 F5 C5 A4 C5 R", "G4 B4 D5 G5 D5 B4 D5 R", "E5 D5 C5 B4 A4 R E4 R")
        if (n == "l0") return bars("D5 R F5 R A5 R F5 R", "E5 R G5 R B5 R G5 R", "C5 R E5 R G5 R E5 R", "A4 R C5 R E5 D5 C5 R")
        if (n == "l1") return bars("E5 R R G5 R R F#5 R", "E5 R R B4 R R D5 R", "C5 R R E5 R R D#5 R", "B4 R R F#4 R E4 R R")
        if (n == "l2") return bars("E5 B4 E5 G5 R E5 B4 E5", "D5 A4 D5 F#5 R D5 A4 D5", "C5 G4 C5 E5 R C5 G4 C5", "B4 F#4 B4 D#5 R B4 F#4 B4")
        if (n == "boss") return bars("A5 G5 E5 G5 A5 G5 E5 G5", "F5 E5 C5 E5 F5 E5 C5 E5", "D5 C5 A4 C5 D5 C5 A4 C5", "E5 D#5 E5 B4 E5 D#5 E5 R")
        if (n == "quiz") return bars("C5 R E5 R G5 R E5 R", "A4 R C5 R E5 R C5 R", "F4 R A4 R C5 R A4 R", "G4 R B4 R D5 R B4 R")
        return ""
    }
    function bass(n: string): string {
        if (n == "title") return bars("A3 R A3 R E3 R E3 R", "F3 R F3 R C3 R C3 R", "G3 R G3 R D3 R D3 R", "E3 R E3 R A3 R A3 R")
        if (n == "l0") return bars("D3 R D3 R A3 R A3 R", "E3 R E3 R B3 R B3 R", "C3 R C3 R G3 R G3 R", "A3 R A3 R E3 R E3 R")
        if (n == "l1") return bars("E3 R E3 R E3 R E3 R", "E3 R E3 R E3 R E3 R", "C3 R C3 R C3 R C3 R", "B3 R B3 R E3 R E3 R")
        if (n == "l2") return bars("E3 R E3 R E3 R E3 R", "D3 R D3 R D3 R D3 R", "C3 R C3 R C3 R C3 R", "B3 R B3 R B3 R B3 R")
        if (n == "boss") return bars("A3 A3 A3 A3 A3 A3 A3 A3", "F3 F3 F3 F3 F3 F3 F3 F3", "D3 D3 D3 D3 D3 D3 D3 D3", "E3 E3 E3 E3 E3 E3 E3 E3")
        if (n == "quiz") return bars("C3 R R R G3 R R R", "A3 R R R E3 R R R", "F3 R R R C3 R R R", "G3 R R R D3 R R R")
        return ""
    }
    function tempoOf(n: string): number {
        if (n == "title") return 130
        if (n == "l0") return 118
        if (n == "l1") return 100
        if (n == "l2") return 112
        if (n == "quiz") return 96
        return 165
    }

    function set(n: string) {
        if (n == cur) return
        cur = n
        music.stopAllSounds()
        if (n == "none") return
        if (n == "victory") { music.play(music.stringPlayable("C5 E5 G5 C6 R G5 E5 C6", 170), music.PlaybackMode.InBackground); return }
        if (n == "gameover") { music.play(music.stringPlayable("A4 G4 E4 D4 R C4 R R", 90), music.PlaybackMode.InBackground); return }
        music.play(music.stringPlayable(lead(n), tempoOf(n)), music.PlaybackMode.LoopingInBackground)
        music.play(music.stringPlayable(bass(n), tempoOf(n)), music.PlaybackMode.LoopingInBackground)
    }

    // pick the piece that fits what the game is doing right now
    function follow() {
        const st = Game.state
        const t = game.runtime()
        let want = "title"
        if (prevState == Game.PLAY && st == Game.MENU) victoryUntil = t + 4200
        prevState = st
        if (t < victoryUntil) want = "victory"
        else if (st == Game.PLAY) want = (Ents.bossActive && !Ents.bossDead) ? "boss" : "l" + Game.level
        else if (st == Game.PAUSED) want = (Player.hero != null && Player.hearts <= 0) ? "gameover" : "quiz"
        set(want)
    }

    export function init() {
        if (started) return
        started = true
        forever(function () {
            follow()
            pause(150)
        })
    }

    // ---------------- extra sound effects ----------------
    export function land() {
        music.play(music.createSoundEffect(WaveShape.Noise, 900, 120, 110, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    }
    export function warn() {
        music.play(music.createSoundEffect(WaveShape.Square, 880, 620, 150, 0, 150, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    export function hop() {
        music.play(music.createSoundEffect(WaveShape.Triangle, 400, 950, 190, 0, 110, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    export function toss() {
        music.play(music.createSoundEffect(WaveShape.Sawtooth, 300, 760, 160, 0, 130, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    export function boom() {
        music.play(music.createSoundEffect(WaveShape.Noise, 1600, 180, 240, 0, 280, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    }
    export function deny() {
        music.play(music.createSoundEffect(WaveShape.Square, 220, 150, 130, 0, 110, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
}