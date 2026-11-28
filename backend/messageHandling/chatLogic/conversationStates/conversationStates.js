
// default decisions
const confirmation = {
    yes: ['yes', 'yeah', 'sure', 'yep', 'please', 'of course', 'go ahead', "dont mind", 'if you want'],
    no: ['no', 'nope', 'nah', 'not really', 'no thanks']
};



/** States are passed back with messages if the conversation can continue, this matches a keyword to an existing state */

const sharedStates = {
    awaitingUserMood: {
        positive: ['good','great','happy','amazing'],
        negative: ['bad','badly','sad', 'upset','terrible','not ok','not okay'],
        neutral: ['okay','ok','alright','fine']
    },
    awaitingUserAnimal: {
        mythical: ['cerberus','hydra','chimera','minotaur','pegasus','griffin','sphinx','phoenix','centaur','harpy','siren','gorgon','medusa'],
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
            no: ['no', 'nope', 'nah', 'not really', 'no thanks'],
            poseidon: ['poseidon','posiedon'],
            hades: ['hades'],
            hera: ['hera','wife'],
            demeter: ['demeter'],
            hestia: ['hestia'],
            rhea: ['rhea','mother','mum','mom'],
            kronos: ['kronos','cronos','kronus','father','dad']
        }
    }
}


module.exports = {
    sharedStates,
    uniqueStates
}