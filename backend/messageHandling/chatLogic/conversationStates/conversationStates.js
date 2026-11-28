
// default decisions
const confirmation = {
    yes: ['yes', 'yeah', 'sure', 'yep', 'please', 'of course', 'go ahead', "dont mind", 'if you want'],
    no: ['no', 'nope', 'nah', 'not really', 'no thanks']
};

const no = ['no', 'nope', 'nah', 'not really', 'no thanks'];



/** States are passed back with messages if the conversation can continue, this matches a keyword to an existing state */

const sharedStates = {
    awaitingUserMood: {
        positive: ['good','great','happy','amazing'],
        negative: ['bad','badly','sad', 'upset','terrible','not ok','not okay'],
        neutral: ['okay','ok','alright','fine']
    },
    awaitingUserAnimal: {
        mythical: ['cerberus','hydra','chimera','minotaur','pegasus','griffin','sphinx','phoenix','centaur','harpy','siren','gorgon','medusa','mythical','creature of myth','creatures of myth'],
        dog: ['dog','dogs','wolf','wolves','fox', 'foxes'],
        cat: ['cat','cats','lion','lions','tiger','tigers','panther','panthers'],
        bird: ['bird','birds','eagle','eagles','owl','parrot','hawk','falcon','pigeon','sparrow','sky'],
        sea: ['fish','fishes','dolphin','dolphins','shark','sharks','whale','whales','octopus','sea'],
        reptile: ['reptile','reptiles','snake','snakes','lizard','lizards','crocodile','crocodiles','turtle','turtles'],
        farm: ['horse','horses','pony','ponies','donkey','donkeys','cow','cows','chicken','chickens','duck','ducks']
    },
    awaitingFatherConfirm: confirmation,
    awaitingMotherConfirm: confirmation,
    awaitingSiblingConfirm: confirmation,
    awaitingChildrenConfirm: confirmation,
    awaitingLLMConfirm: confirmation,
};

/** These are unique per god, states are shared, but trigger words are different */
const uniqueStates = {
    zeus: {
        awaitingFamilyConfirm: {
            no: no,
            poseidon: ['poseidon','posiedon'],
            hades: ['hades'],
            hera: ['hera','wife'],
            demeter: ['demeter'],
            hestia: ['hestia'],
            rhea: ['rhea','mother','mum','mom'],
            kronos: ['kronos','cronos','kronus','father','dad']
        },
        awaitingBattleConfirm: {
            no: no,
            titanomachy: ['titanomachy', 'titan', 'titans', 'war against the titans', 'kronos', 'cronos'],
            gigantomachy: ['gigantomachy', 'giant', 'giants', 'war against the giants'],
            typhon: ['typhon', 'typhone', 'monster', 'monstrous creature']
        },
        awaitingTitanomachyDetail: {
            no: no,
            allies: ['allies', 'ally', 'cyclopes', 'cyclops', 'hundred-handed ones', 'hecatoncheires', 'who helped'],
            kronos: ['kronos', 'cronos', 'kronus', 'father', 'dad'],
            aftermath: ['aftermath', 'afterwards', 'after', 'victory', 'what happened next', 'what happened afterwards']
        },
        awaitingGigantomachyDetail: {
            no: no,
            giants: ['giants', 'giant', 'porphyrion', 'alcyoneus', 'who were they'],
            heracles: ['heracles', 'herakles', 'hercules', 'hero', 'mortal', 'son'],
            prophecy: ['prophecy', 'prophecies', 'prediction', 'fate', 'oracle']
        },
        awaitingTyphonDetail: {
            no: no,
            origins: ['origin', 'origins', 'birth', 'born', 'gaia', 'parents', 'where did he come from'],
            battle: ['battle', 'fight', 'fought', 'combat', 'defeat', 'how did you win'],
            imprisonment: ['imprisonment', 'imprisoned', 'prison', 'trapped', 'etna', 'tartarus', 'where is he now']
        },
        awaitingLegendConfirm: {
            no: no,
            prometheus: ['prometheus', 'fire', 'theft of fire', 'stolen fire'],
            athena: ['athena', 'birth of athena', 'your daughter', 'metis'],
            cosmos: ['cosmos', 'division', 'kingdoms', 'realms', 'drawing lots','draw lots']
        },
        awaitingPrometheusDetail: {
            no: no,
            theft: ['theft', 'fire', 'steal', 'stole', 'stolen', 'humanity'],
            punishment: ['punishment', 'punished', 'eagle', 'chained', 'chains'],
            freedom: ['freedom', 'freed', 'released', 'rescued', 'heracles', 'hercules']
        },
        awaitingAthenaBirthDetail: {
            no: no,
            metis: ['metis', 'mother', 'wife', 'marriage'],
            prophecy: ['prophecy', 'prediction', 'fate', 'overthrow'],
            birth: ['birth', 'born', 'head', 'headache', 'hephaestus', 'armour']
        },
        awaitingCosmosDetail: {
            no: no,
            lots: ['lots', 'drawing lots', 'chance', 'random', 'decided'],
            kingdoms: ['kingdoms', 'kingdom', 'realms', 'realm', 'poseidon', 'hades', 'sea', 'underworld', 'sky'],
            sharedLands: ['shared lands', 'shared', 'earth', 'land', 'olympus']
        },
    }
}


module.exports = {
    sharedStates,
    uniqueStates
}