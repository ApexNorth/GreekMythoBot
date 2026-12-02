
/** default decisions */

const confirmation = {
    no: ['no', 'nope', 'nah', 'not really', 'no thanks','not sure','not good'],
    yes: ['yes', 'yeah', 'sure', 'yep', 'go ahead', "dont mind", 'if you want']
};


/** States are passed back with messages if the conversation can continue, this matches a keyword to an existing state */

const sharedStates = {
    awaitingUserMood: {
        negative: ['bad','badly','sad', 'upset','terrible','not ok','not okay','not good','not great','not happy','not great','nothing good'],
        positive: ['good','great','happy','amazing','best day','nothing bad'],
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



module.exports = {
    sharedStates
}