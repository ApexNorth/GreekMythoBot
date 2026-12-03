
/**
 * Defines reusable confirmation and rejection inents and 
 * their associated keywords. Shared across conversation
 * states that require a yes or no from the user.
 * 
 * @type {Object <string, string[]>}
 */
const confirmation = {
    no: ['no', 'nope', 'nah', 'not really', 'no thanks','not sure','not good'],
    yes: ['yes', 'yeah', 'sure', 'yep', 'go ahead', "dont mind", 'if you want']
};



/**
 * Defines conversation states and their intent keywords shared
 * across all Gods.
 * 
 * Used by the state intent checker and secondary intent search
 * to identify conversation branch intents.
 * 
 * Each state contains a collection of intents and their
 * associated keywords. Confirmation based states resuse the 
 * confirmation object to maintain consistency and reduce code
 * duplication.
 * 
 * @type {Object <string, Object <string, string[]>>}
 * 
 */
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