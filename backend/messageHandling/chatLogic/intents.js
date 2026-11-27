
// This stores recognisable keywords

const intents = {
    greeting: {
        weight: 1, keywords: ['hello','hi','hey','greetings',"what's up",'whats up','yo','hiya','howdy','good morning','good evening']
    },
    identity: {
        weight: 3, keywords: ['who are you','your name','identity','introduce yourself','tell me about yourself','what is your name']
    },
    domain: {
        weight: 3, keywords: ['god of','goddess of','domain','what do you rule','what do you control','what do you govern']
    },
    family: {weight: 2, keywords: ['family','family members','family tree','relatives','related to','your parents','ancestry','ancestors','descendants','lineage']
    },
    father: {
        weight: 3, keywords: ['father','dad','daddy']
    },
    mother: {
        weight: 3, keywords: ['mother','mom','mum','mummy','mommy']
    },
    siblings: {
        weight: 3, keywords: ['brother','brothers','sister','sisters','siblings','sibling']
    },
    children: {
        weight: 3, keywords: ['children','child','your kids','your kid','offspring','son','sons','daughter','daughters']
    },
    powers: {
        weight: 3, keywords: ['power','powers','ability','abilities','superpowers','how powerful','how strong','what can you do']
    },
    favouriteFood: {
        weight: 3, keywords: ['favourite food','favorite food','food','you eat','favourite meal','favorite meal']
    },
    favouriteAnimal: {
        weight: 3, keywords: ['favourite animal','favorite animal','pet','pets','what animals do you like']
    },
    hobbies: {
        weight: 3, keywords: ['hobby','hobbies','for fun','free time','relax','chill','pastime','pastimes']
    },
    home: {
        weight: 3, keywords: ['you live','your home','your house','where do you reside','where do you stay']
    },
    farewell: {
        weight: 1, keywords: ['goodbye','cya','bye','see you','see ya','farewell','goodnight','good night','got to go']
    },
    thanks: {
        weight: 1, keywords: ['thank you','thanks','cheers','ty','tyvm','much appreciated','thx']
    },
    advice: {
        weight: 2, keywords: ['advice','words of wisdom','give me a tip','wise words','guidance']
    },
    question: {
        weight: 3, keywords: ['ask you','question','questions','what can i ask','what can we talk about','what can you tell me','what can we discuss','conversation topics','answers','what do you know','learn','help']
    },
    mood: {
        weight: 2, keywords: ['how are you','how are things','how are you doing','how do you feel','how is your day']
    },
    history: {
        weight: 3, keywords: ['history','your past','backstory','origins','origin','your background']
    },
    legends: { 
        weight: 3, keywords: ['legend','legends','myth','myths','story','stories','tale','tales']
    },
    battles: {
        weight: 3, keywords: ['battle','battles','war','wars','fought','fight','fights','combat']
    },
    enemies: {
        weight: 3, keywords: ['enemy','enemies','rival','rivals','nemesis','foe','foes','archenemy']
    },
    allies: {
        weight: 3, keywords: ['ally','allies','your friends','your friend','who helped you','who supported you']
    },
    partner: {
        weight: 3, keywords: ['wife','husband','married','spouse','partner','marry','marriage','consort','lover']
    },
    birth: {
        weight: 3, keywords: ['born','birth','childhood','grew up','raised','when you were young','as a child']
    },
    symbols: {
        weight: 3, keywords: ['symbol','symbols','sacred objects','sacred object','represent you','emblem','emblems']
    },
    worship: {
        weight: 3, keywords: ['worship','worshipped','worshiped','temple','temples','followers','prayers','pray','offerings','sanctuary','sanctuaries']
    },
    heroes: {
        weight: 3, keywords: ['hero','heroes','demigod','demigods']
    },
    achievements: {
        weight: 3, keywords: ['achievement','achievements','accomplishment','accomplishments','accomplished','proud of','greatest achievement']
    },
    weaknesses: {
        weight: 3, keywords: ['weakness','weaknesses','your fears','afraid of','scared of','your fear','what do you fear','vulnerable']
    },
    relationships: {
        weight: 3, keywords: ['get along','other gods','relationship','relationships','what do you think of','how do you feel about']
    },
    duties: {
        weight: 3, keywords: ['what do you do','what do you do all day','what do you do every day','daily routine','daily life','daily activities','duties','responsibilities','your job','your role','how do you spend your time','what keeps you busy']
    }
};


module.exports = {
    intents
};
