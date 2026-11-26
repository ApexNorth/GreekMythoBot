
// This stores recognisable keywords

const intents = {
    greeting: ['hello','hi','hey','greetings',"what's up",'whats up','yo'],
    identity: ['who are you','your name','identity'],
    domain: ['god of','domain','rule'],
    father: ['father','dad'],
    mother: ['mother','mom','mum'],
    siblings: ['brother','sister', 'siblings'],
    children: ['children','your kids','offspring'],
    powers: ['powers','abilities'],
    favouriteFood: ['favourite food','favorite food','food','eat'],
    favouriteAnimal: ['favourite animal','favorite animal','pet'],
    hobbies: ['hobbies','for fun','free time','relax'],
    home: ['you live','your home','your house','home','house'],
    farewell: ['goodbye','cya','bye','see you','see ya'],
    thanks: ['thank you','thanks','cheers','ty','tyvm'],
    advice: ['give me advice', 'any advice', 'words of wisdom', 'life advice', 'give me a tip'],
    question: ['ask you', 'question','what can I'], // need to add to responses
    mood: ['how are you']
};



const intentWeights = {
    greeting: 1,
    identity: 3,
    domain: 3,
    father: 3,
    mother: 3,
    siblings: 3,
    children: 3,
    powers: 3,
    favouriteFood: 3,
    favouriteAnimal: 3,
    hobbies: 3,
    home: 3,
    farewell: 1,
    thanks: 1,
    advice: 3,
    question: 2,
    mood: 2
};



module.exports = {
    intents,
    intentWeights
};
