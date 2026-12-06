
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
        yes: ['yes', 'yeah', 'sure', 'of course', 'tell me more'],
        no: no
    },
    awaitingBattleConfirm: {
        titanomachy: ['titanomachy', 'titan', 'titans', 'war against the titans', 'kronos', 'cronos'],
        gigantomachy: ['gigantomachy', 'giant', 'giants', 'war against the giants'],
        typhon: ['yes','typhon', 'typhone', 'monster', 'monstrous creature'],
        no: no
    },
    awaitingTitanomachyDetail: {
        allies: ['allies', 'ally', 'cyclopes', 'cyclops', 'hundred handed ones', 'hecatoncheires', 'who helped','hundred'],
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
        kronos: ["kronos", "cronus", "cronos", "father"],
        rhea: ["rhea", "mother"],
        hyperion: ["hyperion", "light"],
        themis: ["themis", "justice", "law"],
        atlas: ["atlas"],
        prometheus: ["prometheus", "fire"],
        yes: ["yes", "yeah", "sure", "okay", "please", "of course", "tell me", "go ahead"],
        no: ["no", "nope", "nah", "no thanks", "not interested", "maybe later"]
    },
}

module.exports = {
    uniqueStates
}