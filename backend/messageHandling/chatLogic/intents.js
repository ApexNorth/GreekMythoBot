
// This stores recognisable keywords

const intents = {
    greeting: ['hello','hi','hey','greetings',"what's up"],
    identity: ['who are you','your name'],
    domain: ['god of','domain','rule'],
    father: ['father','dad'],
    mother: ['mother','mom','mum'],
    siblings: ['brother','sister', 'siblings'],
    children: ['children','your kids','offspring'],
    powers: ['powers','abilities'],
    favouriteFood: ['favourite food','favorite food'],
    favouriteAnimal: ['favourite animal','favorite animal'],
    hobbies: ['hobbies','for fun','free time','relax'],
    home: ['you live','your home','your house','home','house'],
    farewell: ['goodbye','cya','bye','see you','see ya'],
    thanks: ['thank you','thanks','cheers'],
    advice: ['give me advice', 'any advice', 'words of wisdom', 'life advice', 'give me a tip'],
    question: ['ask you', 'question','what can I'] // need to add to responses
};

module.exports = {
    intents
};
