/**
 * @module backend/services/chatLogic/godResponses/zeus/uniqueStates
 * @description Zeus' conversation states and their intent keywords
 */

/**
 * Reusable negative response keywords shared across Zeus'
 * conversation states.
 * 
 * @type {string[]}
 */
const no = ['no', 'nope', 'nah', 'not really', 'no thanks'];


/**
 * Reusable positive response keywords shared across Zeus'
 * conversation states.
 * 
 * @type {string[]}
 */
const yes = ['yes', 'yeah', 'sure', 'of course', 'tell me more'];


/**
 * Defines Zeus specific conversation states and their intent keywords.
 * Used by the state intent checker and the secondary intent search to 
 * identify conversation branch intentions. Each state contains a 
 * collection of intents and their keywords.
 * 
 * @type {Object <string, Object <string, string[]>>}
 */
const uniqueStates = {
    awaitingFamilyConfirm: {
        poseidon: ['yes','poseidon','posiedon'],
        hades: ['hades'],
        hera: ['hera','wife'],
        demeter: ['demeter'],
        hestia: ['hestia'],
        rhea: ['rhea','mother','mum','mom'],
        kronos: ['kronos','cronos','kronus','father','dad'],
        gaia: ['gaia', 'gaea', 'gaiya', 'grandmother', 'grandma'],
        ouranos: ['ouranos', 'uranus', 'ouranus', 'grandfather', 'grandad'],
        no: no
    },
    awaitingChildrenConfirm: {
        athena: ['athena', 'wisdom', 'strategy'],
        ares: ['ares', 'warfare'],
        hermes: ['hermes', 'messenger', 'mischief'],
        apollo: ['apollo', 'music', 'prophecy'],
        artemis: ['artemis', 'hunt', 'hunting', 'wilderness'],
        heracles: ['heracles', 'herakles', 'hercules', 'labours', 'strength'],
        perseus: ['perseus', 'medusa', 'andromeda'],
        dionysus: ['dionysus', 'wine', 'celebration', 'theatre'],
        persephone: ['persephone', 'seasons'],
        yes: yes,
        no: no
    },
    awaitingSiblingConfirm: {
        poseidon: ["poseidon", "sea", "seas", "ocean", "trident", "earthquakes"],
        hades: ["hades", "underworld", "dead", "afterlife"],
        yes: yes,
        no: no
    },
    awaitingPoseidonDetail: {
        athens: ["athens", "athena", "contest", "olive", "tree", "spring", "saltwater", "competition"],
        odysseus: ["odysseus", "odyssey", "polyphemus", "cyclops", "revenge", "grudge", "rivalry", "pursuit", "ithaca"],
        yes: yes,
        no: no
    },
    awaitingHadesDetail: {
        persephone: ["persephone", "marriage", "wife", "demeter", "pomegranate", "seeds", "seasons", "winter", "spring"],
        cerberus: ["cerberus", "heracles", "hercules", "dog", "hound", "guardian", "labour", "labours", "three headed","threeheaded"],
        yes: yes,
        no: no
    },
    awaitingBattleConfirm: {
        titanomachy: ['titanomachy', 'titan', 'titans', 'war against the titans', 'kronos', 'cronos'],
        gigantomachy: ['gigantomachy', 'giant', 'giants', 'war against the giants'],
        typhon: ['yes','typhon', 'typhone', 'monster', 'monstrous creature'],
        no: no
    },
    awaitingTitanomachyDetail: {
        allies: ['allies', 'ally', 'cyclopes', 'cyclops', 'hundredhandedones','hundred handed ones', 'hecatoncheires', 'who helped','hundred'],
        kronos: ['kronos', 'cronos', 'kronus', 'father', 'dad'],
        aftermath: ['yes','aftermath', 'afterwards', 'after', 'victory', 'what happened next', 'what happened afterwards'],
        no: no
    },
    awaitingGigantomachyDetail: {
        giants: ['giants', 'giant', 'porphyrion', 'alcyoneus', 'who were they'],
        heracles: ['heracles', 'herakles', 'hercules', 'hero', 'mortal', 'son'],
        prophecy: ['yes','prophecy', 'prophecies', 'prediction', 'fate', 'oracle'],
        no: no
    },
    awaitingTyphonDetail: {
        origins: ['origin', 'origins', 'birth', 'born', 'gaia', 'parents', 'where did he come from'],
        battle: ['battle', 'fight', 'fought', 'combat', 'defeat', 'how did you win'],
        imprisonment: ['yes','imprisonment', 'imprisoned', 'prison', 'trapped', 'etna', 'tartarus', 'where is he now'],
        no: no
    },
    awaitingLegendConfirm: {
        prometheus: ['prometheus', 'fire', 'theft of fire', 'stolen fire'],
        athena: ['athena', 'birth of athena', 'your daughter', 'metis'],
        cosmos: ['yes','cosmos', 'division', 'kingdoms', 'realms', 'drawing lots','draw lots'],
        no: no
    },
    awaitingPrometheusDetail: {
        theft: ['theft', 'fire', 'steal', 'stole', 'stolen', 'humanity'],
        punishment: ['punishment', 'punished', 'eagle', 'chained', 'chains'],
        freedom: ['yes','freedom', 'freed', 'released', 'rescued', 'heracles', 'hercules'],
        no: no
    },
    awaitingAthenaBirthDetail: {
        metis: ['metis', 'mother', 'wife', 'marriage'],
        prophecy: ['prophecy', 'prediction', 'fate', 'overthrow'],
        birth: ['yes','birth', 'born', 'head', 'headache', 'hephaestus', 'armour'],
        no: no
    },
    awaitingCosmosDetail: {
        lots: ['lots', 'drawing lots', 'chance', 'random', 'decided'],
        kingdoms: ['kingdoms', 'kingdom', 'realms', 'realm', 'poseidon', 'hades', 'sea', 'underworld', 'sky'],
        sharedLands: ['yes','shared lands', 'shared', 'earth', 'land', 'olympus'],
        no: no
    },
    awaitingAthenaDetail: {
        birth: ['birth', 'born', 'head', 'metis'],
        athens: ['athens', 'poseidon', 'olive', 'city'],
        medusa: ['medusa', 'perseus', 'shield', 'gorgon'],
        odysseus: ['odysseus', 'odyssey', 'journey', 'ithaca'],
        arachne: ['arachne', 'weaving', 'spider', 'weaver'],
        yes: yes,
        no: no
    },
    awaitingAresDetail: {
        aphrodite: ['aphrodite', 'goddess of love', 'goddess of beauty'],
        trojanWar: ['trojan', 'troy', 'war', 'diomedes', 'defeat', 'wounded'],
        imprisonment: ['imprisonment', 'imprisoned', 'bronze', 'jar', 'giants', 'trapped', 'otus', 'ephialtes'],
        yes: yes,
        no: no
    },
    awaitingHermesDetail: {
        cattle: ['apollo', 'cattle', 'cows', 'theft', 'steal', 'steals', 'stolen', 'lyre'],
        argus: ['argus', 'io', 'giant', 'hundred', 'eyes', 'rescue', 'panoptes'],
        yes: yes,
        no: no
    },
    awaitingTitanDetail: {
        kronos: ["kronos", "cronus","cronos", "father"],
        rhea: ["rhea", "mother"],
        hyperion: ["hyperion", "light"],
        themis: ["themis", "justice", "law"],
        atlas: ["atlas"],
        prometheus: ["prometheus", "fire"],
        yes: yes,
        no: no
    },
    awaitingKronosDetail: {
        ouranos: ["ouranos", "uranus", "overthrow", "sickle", "rise", "grandfather"],
        imprisonment: ["imprisonment", "imprisoned", "prison", "tartarus", "punishment", "downfall"],
        yes: yes,
        no: no
    },
    awaitingRheaDetail: {
        rescue: ["rescue", "save", "saves", "saved", "saving", "protect", "protection", "stone", "crete", "curetes", "deception", "outwits"],
        lions: ["lion", "lions", "chariot", "animal", "animals"],
        yes: yes,
        no: no
    },
    awaitingHyperionDetail: {
        helios: ["helios", "sun", "phaethon", "solar"],
        selene: ["selene", "moon", "endymion", "lunar"],
        yes: yes,
        no: no
    },
    awaitingThemisDetail: {
        fates: ["fate", "fates", "moirai", "clotho", "lachesis", "atropos", "thread", "threads", "daughters"],
        thetis: ["thetis", "prophecy", "peleus", "achilles", "nymph"],
        yes: yes,
        no: no
    },
    awaitingPrometheusDetails: {
        fire: ["fire", "theft", "steal", "stole", "stolen", "mecone", "fennel", "trick", "deception"],
        punishment: ["punishment", "punished", "punish", "eagle", "liver", "chains", "chained", "caucasus", "heracles", "hercules", "imprisonment"],
        yes: yes,
        no: no
    },
    awaitingAtlasDetail: {
        punishment: ["punishment", "punished", "punish", "heavens", "sky", "earth", "burden", "shoulders", "titanomachy", "condemned"],
        heracles: ["heracles", "hercules", "apples", "golden apples", "hesperides", "encounter", "labour", "labours", "trick", "outsmarted"],
        yes: ["yes", "yeah", "sure", "okay", "please", "of course", "tell me", "go ahead"],
        no: ["no", "nope", "nah", "no thanks", "not interested", "maybe later"]
    },
    awaitingPrimordialDetail: {
        chaos: ["chaos", "khaos", "void"],
        gaia: ["gaia", "gaea", "earth"],
        ouranos: ["ouranos", "uranus", "heavens", "sky"],
        nyx: ["nyx", "night"],
        tartarus: ["tartarus", "abyss"],
        chronos: ["chronos", "khronos", "time"],
        yes: yes,
        no: no
    },
    awaitingChaosDetail: {
        creation: ["creation", "origins", "origin", "beginning", "existence", "cosmos", "universe"],
        children: ["children","kids","kid", "child", "offspring", "erebus", "nyx", "aether", "hemera", "darkness", "night"],
        yes: yes,
        no: no
    },
    awaitingGaiaDetail: {
        titans: ["titans", "titan", "birth", "children", "offspring", "ouranos", "uranus", "cyclopes", "cyclops", "hundred handed ones", "hecatoncheires"],
        giants: ["giants", "giant", "gigantomachy", "war", "battle", "heracles", "hercules", "prophecy"],
        yes: yes,
        no: no
    },
    awaitingOuranosDetail: {
        children: ["children", "child", "offspring", "titans", "titan", "cyclopes", "cyclops", "hundred handed ones", "hecatoncheires"],
        overthrow: ["overthrow", "overthrown", "kronos", "cronus", "cronos", "sickle", "defeat", "rebellion", "betrayal"],
        yes: yes,
        no: no
    },
    awaitingNyxDetail: {
        children: ["children", "child", "offspring", "hypnos", "thanatos", "nemesis", "eris", "sleep", "death", "retribution", "strife"],
        challenge: ["challenge", "fear", "afraid", "scared", "refuse", "respect", "caution", "hera", "anger", "provoke", "why"],
        yes: yes,
        no: no
    },
    awaitingTartarusDetail: {
        imprisonment: ["imprisonment", "imprisoned", "prison", "titans", "titan", "kronos", "cronus", "cronos", "bronze gates", "guards", "hundred handed ones"],
        typhon: ["typhon", "typhoeus", "monster", "monstrous", "battle", "fight", "creature", "serpent"],
        yes: yes,
        no: no
    },
    awaitingChronosDetail: {
        cosmicEgg: ["cosmic egg", "egg", "phanes", "hatch", "hatching", "life"],
        aetherChaos: ["aether", "ether", "chaos", "erebus", "birth", "void", "darkness", "upper air"],
        yes: yes,
        no: no
    },
    awaitingAphroditeDetail: {
        birth: ['birth','born','creation','origin','origins','sea','foam','sea foam','ouranos','kronos'],
        judgementOfParis: ['judgement','judgment','paris','golden apple','apple','competition','helen','trojan war','troy','beauty contest'],
        yes: yes,
        no: no
    }
}

module.exports = {
    uniqueStates
}