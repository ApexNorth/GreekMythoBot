const no = ['no', 'nope', 'nah', 'not really', 'no thanks'];

const uniqueStates = {
    awaitingFamilyConfirm: {
        no: no,
        poseidon: ['yes','poseidon','posiedon'],
        hades: ['hades'],
        hera: ['hera','wife'],
        demeter: ['demeter'],
        hestia: ['hestia'],
        rhea: ['rhea','mother','mum','mom'],
        kronos: ['kronos','cronos','kronus','father','dad']
    },
    awaitingBattleConfirm: {
        no: no,
        titanomachy: ['yes','titanomachy', 'titan', 'titans', 'war against the titans', 'kronos', 'cronos'],
        gigantomachy: ['gigantomachy', 'giant', 'giants', 'war against the giants'],
        typhon: ['typhon', 'typhone', 'monster', 'monstrous creature']
    },
    awaitingTitanomachyDetail: {
        no: no,
        allies: ['yes','allies', 'ally', 'cyclopes', 'cyclops', 'hundred handed ones', 'hecatoncheires', 'who helped','hundred'],
        kronos: ['kronos', 'cronos', 'kronus', 'father', 'dad'],
        aftermath: ['aftermath', 'afterwards', 'after', 'victory', 'what happened next', 'what happened afterwards']
    },
    awaitingGigantomachyDetail: {
        no: no,
        giants: ['yes','giants', 'giant', 'porphyrion', 'alcyoneus', 'who were they'],
        heracles: ['heracles', 'herakles', 'hercules', 'hero', 'mortal', 'son'],
        prophecy: ['prophecy', 'prophecies', 'prediction', 'fate', 'oracle']
    },
    awaitingTyphonDetail: {
        no: no,
        origins: ['yes','origin', 'origins', 'birth', 'born', 'gaia', 'parents', 'where did he come from'],
        battle: ['battle', 'fight', 'fought', 'combat', 'defeat', 'how did you win'],
        imprisonment: ['imprisonment', 'imprisoned', 'prison', 'trapped', 'etna', 'tartarus', 'where is he now']
    },
    awaitingLegendConfirm: {
        no: no,
        prometheus: ['yes','prometheus', 'fire', 'theft of fire', 'stolen fire'],
        athena: ['yes','athena', 'birth of athena', 'your daughter', 'metis'],
        cosmos: ['cosmos', 'division', 'kingdoms', 'realms', 'drawing lots','draw lots']
    },
    awaitingPrometheusDetail: {
        no: no,
        theft: ['yes','theft', 'fire', 'steal', 'stole', 'stolen', 'humanity'],
        punishment: ['punishment', 'punished', 'eagle', 'chained', 'chains'],
        freedom: ['freedom', 'freed', 'released', 'rescued', 'heracles', 'hercules']
    },
    awaitingAthenaBirthDetail: {
        no: no,
        metis: ['yes','metis', 'mother', 'wife', 'marriage'],
        prophecy: ['prophecy', 'prediction', 'fate', 'overthrow'],
        birth: ['birth', 'born', 'head', 'headache', 'hephaestus', 'armour']
    },
    awaitingCosmosDetail: {
        no: no,
        lots: ['yes','lots', 'drawing lots', 'chance', 'random', 'decided'],
        kingdoms: ['kingdoms', 'kingdom', 'realms', 'realm', 'poseidon', 'hades', 'sea', 'underworld', 'sky'],
        sharedLands: ['shared lands', 'shared', 'earth', 'land', 'olympus']
    },
}

module.exports = {
    uniqueStates
}