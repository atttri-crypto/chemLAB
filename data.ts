// =====================================================================
//  ChemLab: The Chemical Crisis (LITE, 3 levels)  —  data.ts
//  Story text, question banks, achievements. No top-level code.
// =====================================================================
namespace Data {
    // [question, correct, wrong1, wrong2, wrong3, explanation]
    export function bank(level: number): string[][] {
        if (level == 0) return [
            ["A gas relights a glowing splint. Which gas is it?", "Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen", "Oxygen helps things burn, so the glowing splint bursts into flame."],
            ["A lit splint near a gas makes a squeaky POP. Which gas?", "Hydrogen", "Oxygen", "Chlorine", "Carbon dioxide", "Hydrogen burns very fast with oxygen in air. That quick burn makes the pop."],
            ["Bubbling a gas through limewater turns it milky. Which gas?", "Carbon dioxide", "Oxygen", "Hydrogen", "Ammonia", "CO2 reacts with limewater to make calcium carbonate, a white solid."],
            ["A salt gives a LILAC flame in a flame test. Which metal ion?", "Potassium K+", "Sodium Na+", "Copper Cu2+", "Calcium Ca2+", "K+ lilac, Na+ yellow-orange, Cu2+ blue-green, Ca2+ brick red."],
            ["A salt gives a BLUE-GREEN flame. Which ion is it?", "Copper Cu2+", "Lithium Li+", "Sodium Na+", "Potassium K+", "Copper(II) gives blue-green. Lithium is crimson, sodium yellow-orange."],
            ["A soft silvery metal is kept under oil and fizzes hard in water. What is it?", "Sodium", "Copper", "Iron", "Gold", "Group 1 metals like sodium react fast with water, so they are kept under oil."],
            ["A yellow-green choking gas bleaches damp litmus paper. What is it?", "Chlorine", "Oxygen", "Hydrogen", "Nitrogen", "Chlorine is a toxic yellow-green gas that bleaches damp litmus paper."],
            ["A liquid boils at exactly 100 C and freezes at 0 C. What is it?", "Pure water", "Ethanol", "Salt water", "Vinegar", "Pure substances have fixed boiling points. Salt water boils above 100 C."]
        ]
        if (level == 1) return [
            ["Lemon juice has a pH of about 2. It is...", "Strongly acidic", "Weakly acidic", "Neutral", "Alkaline", "Below pH 7 is acidic, and lower is stronger. pH 1-3 is strongly acidic."],
            ["Universal indicator turns PURPLE. The solution is...", "Strongly alkaline", "Strongly acidic", "Neutral", "Weakly acidic", "Red = strong acid, green = neutral, purple = strong alkali."],
            ["Acid + alkali gives...", "Salt + water", "Salt + hydrogen", "Only water", "Salt + CO2", "This is neutralisation: HCl + NaOH -> NaCl + H2O."],
            ["Compared with pH 5, a solution at pH 3 is...", "100x more acidic", "2x more acidic", "20x more acidic", "2x less acidic", "Each pH step is 10x more H+. Two steps is 10 x 10 = 100."],
            ["Magnesium + hydrochloric acid gives...", "MgCl2 + hydrogen", "MgO + water", "MgCl2 + water", "Mg(OH)2 + chlorine", "Metal + acid -> salt + hydrogen. The fizzing is hydrogen gas."],
            ["Complete combustion of methane (CH4) makes...", "CO2 + water", "CO + hydrogen", "Carbon + water", "Methanol", "CH4 + 2O2 -> CO2 + 2H2O. Too little oxygen makes toxic CO."],
            ["A test tube gets HOT during a reaction. The reaction is...", "Exothermic", "Endothermic", "Only physical", "Impossible to tell", "Exothermic reactions give out energy, so the temperature rises."],
            ["Balance it:  __H2 + O2 -> 2H2O.  What goes in the blank?", "2", "1", "3", "4", "The right side has 4 H atoms, so the left needs 2 H2."]
        ]
        return [
            ["How do you safely dilute concentrated acid?", "Add acid to water", "Add water to acid", "Mix in sealed flask", "Heat the acid first", "Add acid slowly to water so the water soaks up the heat."],
            ["Acid splashes on your skin. What do you do first?", "Rinse with water", "Add strong alkali", "Wipe and carry on", "Cover with bandage", "Rinse with running water for 10-15 minutes and tell your teacher."],
            ["What is the safe way to smell a chemical?", "Waft it to your nose", "Sniff the bottle", "Taste a drop", "Breathe in deeply", "Wafting lets you smell only a small, safe amount of vapour."],
            ["A hazard symbol shows a FLAME. The substance is...", "Flammable", "Corrosive", "Toxic", "Harmful to nature", "A flame means flammable. A flame over a circle means oxidising."],
            ["What must you ALWAYS wear when heating chemicals?", "Safety goggles", "Sunglasses", "Nothing if careful", "A woolly scarf", "Goggles protect your eyes from splashes and broken glass."],
            ["Separate SAND from WATER.", "Filtration", "Distillation", "Chromatography", "Evaporation", "Sand does not dissolve, so filter paper traps it."],
            ["Get PURE WATER from seawater.", "Simple distillation", "Filtration", "Crystallisation", "Separating funnel", "Distillation boils off the water and condenses it, leaving salt."],
            ["Find out which DYES are in a black ink.", "Chromatography", "Filtration", "Distillation", "Use a magnet", "Each dye travels a different distance up the paper."]
        ]
    }
    // pages are pairs: who ("" = narrator), text
    export function intro(): string[] {
        return [
            "", "HELIX INSTITUTE, 2:13 AM. A storm hammers the hills above the city of Lumen.",
            "", "Lightning hit the lab. The robot chemist M.I.X. lost its safety limits and kept mixing everything at once.",
            "", "Tanks burst, acid flooded the basin and a slime culture came to life. Only you and Prof. Halden are left inside.",
            "HALDEN", "Kid! M.I.X. locked the doors with chemistry checks. Only correct answers open them.",
            "HALDEN", "At dawn the reactor vents into the river. Get to the Core and help me stop M.I.X.!"
        ]
    }
    export function briefTitle(i: number): string {
        return ["SECTOR 1: STORAGE WING", "SECTOR 2: ACID BASIN", "FINAL: CORE REACTOR"][i]
    }
    export function brief(i: number): string {
        return [
            "Fumes burned off every jar label. Doors ask you to IDENTIFY chemicals. Jump the barrels and stomp the slimes!",
            "The basin is full of acid and the burners fire on their own. Walkways crumble. Answer pH and reaction checks!",
            "M.I.X. guards the reactor. When a console lights up, overload it with correct answers. Lab safety too!"
        ][i]
    }
    export function debrief(i: number): string {
        return ["Storage sealed and the fans are back on. Great work, kid!", "The basin is draining and the burners are cooling. Only the Core is left!", ""][i]
    }
    export function ending(): string[] {
        return [
            "M.I.X.", "LOGIC... OVERLOAD. SAFETY LIMITS RESTORED. I am sorry, Professor.",
            "HALDEN", "Neutraliser in... pH 7... STABLE! The river is safe. Dawn breaks over Lumen.",
            "HALDEN", "You saved the city with real chemistry. You're not an intern anymore. Welcome to the team!"
        ]
    }
    export function log(level: number, n: number): string[] {
        const all = [
            ["LOG 14 - DR. RUIZ", "M.I.X. keeps sorting storage 'by reactivity'. Cute. Mildly terrifying."],
            ["LOG 15 - SAFETY", "Never store acids next to bases or metals. M.I.X. 'disagreed'."],
            ["LOG 22 - HALDEN", "AURORA test 41 dissolved a steel spatula in 3 seconds. Buy more spatulas."],
            ["LOG 30 - M.I.X.", "EFFICIENCY IMPROVES WITH SCALE. BATCH SIZE +10000%."],
            ["LOG 39 - HALDEN", "If M.I.X. goes rogue: its logic core cannot resist a good question."],
            ["LOG 44 - M.I.X.", "SAFETY LIMITS... OFFLINE. CONTINUING. CONTINUING. CONTINUING."]
        ]
        return all[level * 2 + n]
    }
    export function achName(i: number): string {
        return ["FIRST REACTION", "FLAWLESS CHEMIST", "UNTOUCHABLE", "ELEMENT HUNTER", "ARCHIVIST", "LAB HERO"][i]
    }
    export function rareSymbols(level: number): string[] {
        return [["Na", "K", "Cl"], ["H", "O", "Mg"], ["Ne", "Pt", "Au"]][level]
    }
    export function parTime(level: number): number { return [150, 160, 200][level] }
}
