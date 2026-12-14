// =====================================================================
//  ChemLab: The Chemical Crisis (LITE, 3 levels, Grade 11)  -  data.ts
//  Story text and question banks. No top-level code.
//  Sector 1: moles, formulae, atomic structure, periodic trends.
//  Sector 2: acids and bases, pH, titration, redox.
//  Sector 3: equilibrium, gas laws, energy, rates, organic basics.
//  Question = [question, right, wrong1, wrong2, wrong3, explanation]
//  (keep each option to 18 characters or fewer so it fits the screen)
// =====================================================================
namespace Data {
    export function bank(level: number): string[][] {
        if (level == 0) return [
            ["How many moles are in 36 g of water? (Mr = 18)", "2 mol", "0.5 mol", "18 mol", "648 mol", "n = m / Mr = 36 / 18 = 2 mol."],
            ["What is the mass of 0.5 mol of CO2? (Mr = 44)", "22 g", "44 g", "88 g", "11 g", "m = n x Mr = 0.5 x 44 = 22 g."],
            ["Which is the electron configuration of sodium (Z = 11)?", "1s2 2s2 2p6 3s1", "1s2 2s2 2p6 3s2", "1s2 2s2 2p6 3p1", "1s2 2s2 2p5 3s2", "11 electrons fill 1s, 2s, 2p, then one in 3s."],
            ["Across Period 3, from Na to Cl, atomic radius...", "Decreases", "Increases", "Stays the same", "Rises then falls", "Nuclear charge grows while shells stay the same, so the atom shrinks."],
            ["Which pair forms an IONIC bond?", "Na and Cl", "C and O", "N and N", "H and Cl", "A metal gives electrons to a non-metal: Na+ and Cl-."],
            ["How many particles are in 1 mol? (Avogadro)", "6.02 x 10^23", "6.02 x 10^-23", "3.01 x 10^23", "1.20 x 10^24", "The Avogadro constant is 6.02 x 10^23 per mol."],
            ["What is the empirical formula of glucose, C6H12O6?", "CH2O", "C2H4O2", "C6H12O6", "CHO", "Divide the subscripts by 6 to get the simplest ratio: CH2O."],
            ["Which has the LOWEST first ionisation energy?", "Cs", "Li", "Na", "K", "Going down Group 1 the outer electron is further away, so it is easier to remove."]
        ]
        if (level == 1) return [
            ["What is the pH of 0.01 mol/L HCl?", "2", "1", "12", "0.01", "HCl is a strong acid: pH = -log(0.01) = 2."],
            ["What is [H+] when the pH is 4?", "1 x 10^-4 M", "4 M", "1 x 10^4 M", "0.4 M", "[H+] = 10^-pH = 10^-4 mol/L."],
            ["25 mL of 0.10 M NaOH needs how much 0.10 M HCl?", "25 mL", "50 mL", "12.5 mL", "100 mL", "Both are 1:1 and the same concentration, so the volumes match."],
            ["A weak acid is one that...", "Partly ionises", "Fully ionises", "Has pH above 7", "Has no H+ ions", "A weak acid only partly ionises, so an equilibrium forms."],
            ["What is the oxidation number of Mn in KMnO4?", "+7", "+2", "+4", "+6", "K = +1 and 4 O = -8, so Mn must be +7."],
            ["In a redox reaction, the oxidising agent...", "Gains electrons", "Loses electrons", "Gains protons", "Loses protons", "It is reduced, so it takes electrons from the other species."],
            ["0.1 mol Mg reacts with excess HCl. H2 at STP?", "2.24 L", "22.4 L", "0.224 L", "4.48 L", "Mg : H2 = 1 : 1, so 0.1 mol x 22.4 L/mol = 2.24 L."],
            ["What is the pH of 0.001 M NaOH at 25 C?", "11", "3", "10", "14", "pOH = -log(0.001) = 3, so pH = 14 - 3 = 11."]
        ]
        return [
            ["N2 + 3H2 <-> 2NH3. Raising the pressure shifts it...", "To the right", "To the left", "No shift", "Both sides", "4 mol of gas becomes 2 mol, so pressure favours the right."],
            ["An exothermic equilibrium is heated. It shifts...", "To the left", "To the right", "No shift", "Both sides", "Heat acts like a product. The system uses it up by shifting left."],
            ["A catalyst changes the equilibrium position by...", "No change", "Shifting right", "Shifting left", "Stopping it", "It speeds up both directions equally. Equilibrium is reached faster."],
            ["2.0 L of gas at 1.0 atm is squeezed to 0.5 L. Pressure?", "4.0 atm", "0.25 atm", "1.0 atm", "2.0 atm", "Boyle: P1V1 = P2V2, so P2 = (1.0 x 2.0) / 0.5 = 4.0 atm."],
            ["A reaction has a NEGATIVE enthalpy change (dH). It is...", "Exothermic", "Endothermic", "Neutral", "Unstable", "Negative dH means energy is released to the surroundings."],
            ["Why does a higher concentration speed up a reaction?", "More collisions", "Lower Ea", "Higher Ea", "Fewer particles", "More particles per volume means more collisions per second."],
            ["How many moles is 11.2 L of gas at STP?", "0.5 mol", "1.0 mol", "2.0 mol", "0.25 mol", "n = V / 22.4 = 11.2 / 22.4 = 0.5 mol."],
            ["Bromine water is shaken with an alkene. It...", "Decolourises", "Turns blue", "Turns milky", "No change", "The C=C double bond adds bromine, so the orange colour disappears."]
        ]
    }

    // pages are pairs: who ("" = narrator), text
    export function intro(): string[] {
        return [
            "", "HELIX INSTITUTE, 2:13 AM. A storm hammers the hills above the city of Lumen.",
            "", "Lightning hit the lab. The robot chemist M.I.X. lost its safety limits and kept mixing everything at once.",
            "", "Tanks burst, acid flooded the basin and a slime culture came to life. Only you and Prof. Halden are left inside.",
            "HALDEN", "Kid! M.I.X. locked every door with a chemistry problem. Only correct answers open them.",
            "HALDEN", "At dawn the reactor vents into the river. Use your Grade 11 chemistry to reach the Core!"
        ]
    }
    export function topic(level: number): string { return ["MOLES", "ACID+REDOX", "EQUIL+GAS"][level] }
    export function briefTitle(i: number): string {
        return ["SECTOR 1: STORAGE WING", "SECTOR 2: ACID BASIN", "FINAL: CORE REACTOR"][i]
    }
    export function brief(i: number): string {
        return [
            "Storage Wing. Doors test MOLES, formulae and periodic trends. Stomp slimes, jump acid. Press A in mid-air for an air jump!",
            "Acid Basin. Work out pH, titrations and oxidation numbers. Fill the flask meter, then press B to throw a bomb!",
            "Core Reactor. Equilibrium, gas laws and energy. Overload M.I.X. with correct answers!"
        ][i]
    }
    export function debrief(i: number): string {
        return ["Storage sealed. Your mole maths saved the day, kid!", "The basin is draining and the pH is back near 7. Only the Core is left!", ""][i]
    }
    export function ending(): string[] {
        return [
            "M.I.X.", "LOGIC... OVERLOAD. SAFETY LIMITS RESTORED. I am sorry, Professor.",
            "HALDEN", "Neutraliser in... pH 7... STABLE! The river is safe. Dawn breaks over Lumen.",
            "HALDEN", "Equilibrium, moles, redox, you used it all. You're not an intern anymore. Welcome to the team!"
        ]
    }
    export function log(level: number, n: number): string[] {
        const all = [
            ["LOG 14 - DR. RUIZ", "M.I.X. weighed 2 mol of everything. Then it added 2 more."],
            ["LOG 15 - SAFETY", "Na is far more reactive than Li, and Cs more than both. M.I.X. 'tested' this."],
            ["LOG 22 - HALDEN", "Titration run 41: the burette was left open. The basin is now a titration."],
            ["LOG 30 - M.I.X.", "OXIDATION NUMBER OF MN: +7. OXIDISING AGENT: GAINS ELECTRONS. MIX MORE."],
            ["LOG 39 - HALDEN", "If M.I.X. goes rogue, its logic core cannot resist a well-posed question."],
            ["LOG 44 - M.I.X.", "LE CHATELIER: DISTURB THE SYSTEM. THE SYSTEM RESISTS. CONTINUING."]
        ]
        return all[level * 2 + n]
    }
    export function achName(i: number): string {
        return ["FIRST REACTION", "FLAWLESS CHEMIST", "UNTOUCHABLE", "ELEMENT HUNTER", "ARCHIVIST", "LAB HERO"][i]
    }
    export function rareSymbols(level: number): string[] {
        return [["Na", "K", "Cl"], ["H", "O", "Mn"], ["N", "H", "Fe"]][level]
    }
    export function parTime(level: number): number { return [150, 160, 200][level] }
}