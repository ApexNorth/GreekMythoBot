/**
 * @module backend/services/chatLogic/intentRecognition/defaultIntents
 * @description Default intents with their keywords and weights
 */

/**
 * Defines the predefined intents used for keyword based intent recognition.
 * Each intent contains a collection of keywords and a priority weight.
 * Higher weights take priority when multiple intents are matched.
 * 
 * @type {Object <string,{weight: number, keywords: string[]}>}
 */
const intents = {
    insult: {
        weight: 4, keywords: ['you are stupid', 'youre stupid','you are an idiot', 'youre an idiot','i hate you', 'you suck','you are useless', 'youre useless','shut up', 'stupid god','you are pathetic', 'youre pathetic']
    },
    compliment: {
        weight: 3, keywords: ['you are amazing', 'youre amazing','you are awesome', 'youre awesome','i like you', 'you are cool','your cool','youre cool','favourite god', 'favorite god','you are the best', 'youre the best','i love you']
    },
    apology: {
        weight: 2, keywords: ['sorry', 'i apologise', 'i apologize','forgive me', 'my apologies','my fault', 'i didnt mean it']
    },
    challenge: {
        weight: 3, keywords: ['im stronger than you','i am stronger than you','i could beat you','i challenge you','you are weak', 'youre weak','im more powerful than you']
    },
    greeting: {
        weight: 1, keywords: ['hello','hi','hey','greetings','whats up','yo','hiya','howdy','good morning','good evening']
    },
    domain: {
        weight: 3, keywords: ['god of','goddess of','domain','what do you rule','what do you control','what do you govern','what are you the god of','your kingdom','your realm']
    },
    identity: {
        weight: 3, keywords: ['what are you','who are you','your name','identity','introduce yourself','tell me about yourself','what is your name','who exactly are you']
    },
    family: {
        weight: 2, keywords: ['bloodline','relatives','family','family members','family tree','related to','your parents','ancestry','ancestors','descendants','lineage']
    },
    father: {
        weight: 3, keywords: ['father','dad','daddy']
    },
    mother: {
        weight: 3, keywords: ['mother','mom','mum','mummy','mommy']
    },
    gods: {
        weight: 2, keywords: ['gods','deities','tell me about the gods','divine beings','divinities','olympians']
    },
    primordials:{
        weight: 3, keywords: ["primordial", "primordials", "primordial gods", "primordial beings", "primordial deities", "protogenoi", "first gods", "original gods"],
    },
    siblings: {
        weight: 3, keywords: ['brother','brothers','sister','sisters','siblings','sibling']
    },
    children: {
        weight: 3, keywords: ['children','your kids','your kid','offspring','son','sons','daughter','daughters','any kids']
    },
    powers: {
        weight: 3, keywords: ['magic','your strength','power','powers','ability','abilities','superpowers','how powerful','how strong','what can you do']
    },
    favouriteFood: {
        weight: 3, keywords: ['favourite food','favorite food','food','you eat','favourite meal','favorite meal','favourite drink','favorite drink','hungry']
    },
    favouriteAnimal: {
        weight: 3, keywords: ['favourite animal','favorite animal','pet','pets','what animals do you like','have a pet','creature']
    },
    hobbies: {
        weight: 3, keywords: ['hobby','hobbies','for fun','free time','relax','chill','pastime','pastimes']
    },
    home: {
        weight: 3, keywords: ['you live','your home','your house','where do you reside','where do you stay','your palace','residence','home']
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
        weight: 2, keywords: ['wondering about','ask you','question','questions','what can i ask','what can we talk about','what can you tell me','what can we discuss','conversation topics','answers','what do you know','learn','help','info','information','can you do','can we do','what can you','speak of']
    },
    mood: {
        weight: 2, keywords: ['how are you','how are things','how are you doing','how do you feel','how is your day']
    },
    history: {
        weight: 3, keywords: ['history','your past','backstory','origins','origin','your background','your life','life story']
    },
    legends: { 
        weight: 3, keywords: ['legend','legends','myth','myths','story','stories','tale','tales','mythology','folklore','mythological']
    },
    battles: {
        weight: 3, keywords: ['battle','battles','war','wars','fought','fight','fights','combat','warfare','conflict','greatest fight','opponents']
    },
    enemies: {
        weight: 3, keywords: ['enemy','enemies','rival','rivals','nemesis','foe','foes','archenemy','do you hate']
    },
    allies: {
        weight: 3, keywords: ['ally','allies','your friends','your friend','who helped you','who supported you','friends']
    },
    partner: {
        weight: 3, keywords: ['wife','husband','married','spouse','partner','marry','marriage','consort','lover','relationship','girlfriend','boyfriend','who do you love']
    },
    birth: {
        weight: 3, keywords: ['born','birth','childhood','grew up','raised','when you were young','as a child','birthday']
    },
    symbols: {
        weight: 3, keywords: ['symbol','symbols','sacred objects','sacred object','represent you','emblem','emblems','your weapon']
    },
    worship: {
        weight: 3, keywords: ['worship','worshipped','worshiped','temple','temples','followers','prayers','pray','offerings','sanctuary','sanctuaries','religion']
    },
    heroes: {
        weight: 3, keywords: ['hero','heroes','demigod','demigods']
    },
    achievements: {
        weight: 3, keywords: ['achievement','achievements','accomplishment','accomplishments','accomplished','proud of','greatest achievement','success']
    },
    weaknesses: {
        weight: 3, keywords: ['weakness','weaknesses','your fears','afraid of','scared of','your fear','what do you fear','vulnerable']
    },
    duties: {
        weight: 3, keywords: ['what do you do','what do you do all day','what do you do every day','daily routine','daily life','daily activities','duties','responsibilities','your job','your role','how do you spend your time','what keeps you busy','occupation','your purpose','what is your job']
    },
    titans: {
        weight: 3, keywords: ["titan", "titans", "titaness", "titanesses"]
    },
    yes: { 
        weight: 0, keywords: ['yes', 'yeah', 'yep', 'sure', 'of course', 'indeed','dont mind', 'do not mind','thats cool']
    },
    no: {
        weight: 0, keywords:  ['no', 'nope', 'nah', 'not really']
    },
    quiz: {
        weight: 4, keywords: ["quiz", "quizzes", "test me", "test my knowledge", "challenge me", "trivia", "knowledge test","give me a test"],
    }
};


module.exports = {
    intents
};
