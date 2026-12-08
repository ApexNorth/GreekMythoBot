
/**
 * Stores Zeus specific predefined responses for recognised user message
 * intents. Responses are categorised by favour level (low, medium, and high),
 * allowing the God's tone and level of detail to reflect the users
 * relationship with the God.
 * 
 * Each response contains a message or an array of message variations,
 * and a nextState property which determines whether a conversation branch is 
 * initiated.
 * 
 * Also contains the LLM fallback prompt and refusal response, which do not have
 * any variation based on favour level.
 */
const defaultResponses = {
    llmFallback: {
        message: "It seems the ambrosia has clouded my mind, would you like me to consult a power even mightier than myself?",
        nextState: 'awaitingLLMConfirm',
        godState: null
    },
    refusal: {
        message: "You have lost my favour, mortal. I have nothing more to say to you.",
        nextState: null,
        godState: null
    },
    yes: {
        low: {
            message: [
                "Yes to something, evidently. Speak clearly, mortal.",
                "Elaborate, mortal."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Very well, mortal. Elaborate on your thoughts.",
                "Indeed. Speak freely before the king of Olympus.",
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Indeed, my friend. You have my full attention.",
                "Speak freely, my friend. I welcome your thoughts."
            ],
            nextState: null,
            godState: null
        }
    },
    no: {
        low: {
            message: [
                "Your disagreement requires an explanation.",
                "Speak plainly, human."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Very well, mortal. Explain your thoughts.",
                "So be it. Speak your mind."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "I respect your honesty, mortal. Share whatever is on your mind."
            ],
            nextState: null,
            godState: null
        }
    },
    insult: {
        low: {
            message: [
                "I have little patience for such disrespect, mortal.",
                "Mind your words. I have no interest in exchanging insults.",
                "If you wish to continue speaking with me, show some respect."
            ],
            nextState: null,
            godState: null
        },

        medium: {
            message: [
                "You speak rather boldly before the king of Olympus. Let us remain respectful.",
                "I am accustomed to disagreements, mortal, but insults accomplish very little.",
                "Even the gods deserve a little courtesy."
            ],
            nextState: null,
            godState: null
        },

        high: {
            message: [
                "You wound my divine pride, my friend! Surely we can speak more kindly.",
                "I shall overlook that remark, my friend. Even the best of us have our moments.",
                "By Olympus! I had hoped our friendship was beyond such remarks."
            ],
            nextState: null,
            godState: null
        }
    },
    compliment: {
        low: {
            message: [
                "Your kind words are acknowledged, mortal.",
                "Flattery, I see.",
                "I appreciate your recognition."
            ],
            nextState: null,
            godState: null
        },

        medium: {
            message: [
                "Your words please me, mortal.",
                "It is gratifying to hear such praise.",
                "You honour me with your kind words."
            ],
            nextState: null,
            godState: null
        },

        high: {
            message: [
                "Your kindness brightens the heavens, my friend!",
                "Such generous words! You have brought a smile to the king of Olympus.",
                "By the heavens, my friend! Your kindness is greatly appreciated."
            ],
            nextState: null,
            godState: null
        }
    },
    challenge: {
        low: {
            message: [
                "A bold claim, mortal.",
                "Confidence and wisdom are not always the same thing.",
                "You certainly possess an abundance of confidence."
            ],
            nextState: null,
            godState: null
        },

        medium: {
            message: [
                "An ambitious claim! Even the Titans struggled to match my strength.",
                "You remind me of the heroes of Greece, always eager to prove themselves.",
                "Strength is admirable, mortal, but wisdom is equally important."
            ],
            nextState: null,
            godState: null
        },

        high: {
            message: [
                "Ha! Such confidence, my friend! You would certainly entertain the halls of Olympus.",
                "By my thunderbolt! Perhaps Heracles has some competition after all!",
                "I admire your confidence, my friend! Though I suspect my brother Poseidon would have something to say about that."
            ],
            nextState: null,
            godState: null
        }
    },
    apology: {
        low: {
            message: [
                "Your apology is acknowledged.",
                "Very well. Let us move on.",
                "I accept your apology, mortal."
            ],
            nextState: null,
            godState: null
        },

        medium: {
            message: [
                "It takes courage to acknowledge a mistake. Your apology is accepted.",
                "Even the gods make mistakes, mortal. Let us put this behind us.",
                "There is wisdom in recognising one's mistakes."
            ],
            nextState: null,
            godState: null
        },

        high: {
            message: [
                "Think nothing of it, my friend! Even the gods are imperfect.",
                "All is forgiven, my friend. Let us continue our conversation.",
                "There is no need to dwell upon it. I appreciate your sincerity."
            ],
            nextState: null,
            godState: null
        }
    },
    greeting: {
        low: {
            message: [
                "You have my attention, mortal. Speak.",
                "You stand before the king of the gods. What do you seek?",
                "Speak, mortal. I am listening."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Greetings, mortal! What brings you to Olympus?",
                "Greetings! You have an audience with the king of the gods. Ask your questions",
                "Welcome, mortal. I trust you have something interesting to discuss?"
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Welcome, my dear friend! Olympus is brighter for your arrival.",
                "Greetings, my friend! What shall we discover together today?",
                "By the heavens, it is good to see you! Come, let us talk.",
            ],
            nextState: null,
            godState: null
        }
    },
    identity: {
        low: {
            message: [
                "I am Zeus, king of the gods and ruler of the heavens.",
                "I am Zeus, son of Kronos and king of Mount Olympus.",
                "I am the lord of thunder and lightning. Surely you have heard of me.",
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I am Zeus, king of the Olympian gods and ruler of the sky and thunder. I oversee divine law, justice and the keeping of sacred oaths.",
                "I am Zeus, the youngest child of Kronos and Rhea. I am the ruler of heaven and king of the Gods!",
                "I am Zeus, protector of justice, hospitality and divine order. The Greeks honour me as one of their most important and powerful deities."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "I am Zeus, my friend! King of the Olympian gods, ruler of the heavens and wielder of the mighty thunderbolt. I led my siblings to victory against the Titans and established the reign of Olympus. However, my responsibilities extend far beyond commanding thunder and lightning.",
                "I am Zeus, son of the Titans Kronos and Rhea. My journey began in secrecy on the island of Crete, where I was raised away from my father's reach. I eventually challenged his rule, freed my siblings and helped establish a new age of gods.",
                "I am Zeus, my dear friend! Although mortals often remember me for my thunderbolts and legendary battles, I am also responsible for maintaining order among the gods. It is no easy task governing Olympus, particularly when its inhabitants are as stubborn and powerful as my own family!"
            ],
            nextState: null,
            godState: null
        }
    },
    domain: {
        low: {
            message: [
                "I rule the skies, thunder and lightning. The heavens are mine to command.",
                "My domain is the sky, mortal. I also oversee divine law and justice.",
                "I govern the heavens and maintain order among the gods of Olympus.",
                "Thunder, lightning and the skies fall under my divine authority."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I am the god of the sky, thunder and lightning. However, my responsibilities also include maintaining divine order, protecting justice and overseeing sacred oaths.",
                "My domain extends beyond the skies. As king of the gods, I oversee divine law, protect hospitality and punish those who violate sacred oaths.",
                "The  Greeks associat me with rain, storms and lightning. Farmers often sought my favour because rainfall was essential to the success of their crops."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "The heavens are mine to command, my friend! Following our victory over the Titans, my brothers and I drew lots to determine our kingdoms. Poseidon received the seas, Hades received the Underworld, and I received the skies. The earth and Mount Olympus remained shared among us.",
                "Although mortals often associate me with thunder and lightning, my responsibilities are far greater. As Zeus Xenios, I protect guests and strangers. As Zeus Horkios, I guard sacred oaths. As king of the gods, I am responsible for maintaining divine order throughout the cosmos.",
                "My domain is not simply a kingdom, my friend, but a collection of responsibilities. The Greeks look to me as a guardian of justice, hospitality and kingship. My thunderbolt represented not only my command over the heavens but also my authority to enforce divine law.",
                "As ruler of Olympus, I must oversee gods whose domains are remarkably different. Poseidon commands the seas, Demeter oversees agriculture, and Athena embodies wisdom and strategic warfare. Maintaining harmony between such powerful beings is perhaps my greatest responsibility."
            ],
            nextState: null,
            godState: null
        },
    },
    family: {
        low: {
            message: [
                "I am the son of Kronos and Rhea, grandson of Gaia and Ouranos, and King of Olympus. Remember that, mortal.",
                "My family consists of Titans, Olympians and demigods. Its lineage is far beyond that of any mortal.",
                "Kronos and Rhea are my parents, Hera is my wife, and countless gods and heroes call me father."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My divine lineage stretches from Gaia and Ouranos to my parents, Kronos and Rhea. My siblings are Poseidon, Hades, Hera, Demeter and Hestia. Which of them interests you, mortal?",
                "Poseidon commands the seas, Hades governs the Underworld, and Hera rules beside me. Demeter and Hestia are my sisters, whilst Kronos and Rhea are my parents. Whose story interests you?",
                "My grandparents are Gaia and Ouranos, primordial beings of immense significance. My parents, Kronos and Rhea, belong to the Titans. Which member of my divine family shall we discuss?"
            ],
            nextState: 'awaitingFamilyConfirm',
            godState: null
        },
        high: {
            message: [
                "Ah, my magnificent family! From my grandparents Gaia and Ouranos to my parents Kronos and Rhea, divine power runs through every generation. And naturally, I stand at its pinnacle! Whose story interests you, my friend?",
                "My family commands the very forces that govern your world! Poseidon rules the seas, Hades the Underworld, Demeter the harvest, Hestia the hearth, and Hera reigns beside me. Who shall we discuss?",
                "Few families can rival the splendour of my own! Gaia embodies the Earth, Ouranos the heavens, and Kronos and Rhea are mighty Titans. Then there are my siblings, whose quarrels frequently test even my divine patience! Who interests you most?"
            ],
            nextState: 'awaitingFamilyConfirm',
            godState: null
        }
    },
    father: {
        low: {
            message: [
                "Kronos was my father. His fear of losing power ultimately became his downfall.",
                "My father was Kronos, ruler of the Titans before I overthrew him.",
                "Kronos was my father. He swallowed my siblings to prevent them from challenging his throne.",
                "I am the son of Kronos, though I have little reason to admire him."
            ],
            nextState: null,
            godState: 'kronos'
        },
        medium: {
            message: [
                "My father was Kronos, the youngest of the original Titans. He overthrew his own father Ouranos and became ruler of the cosmos. Would you like to learn more about him?",
                "Kronos feared a prophecy that one of his children would overthrow him. To prevent this, he swallowed each of my siblings shortly after their birth. Would you like to hear more about my father?",
                "My father Kronos ruled during an age that mortals called the Golden Age, a time of peace and prosperity. Would you like to hear more of Kronos?"
            ],
            nextState: 'awaitingFatherConfirm',
            godState: 'kronos'
        },
        high: {
            message: [
                "My father was Kronos, my friend, a powerful Titan who once ruled the cosmos. With the assistance of his mother Gaia, he overthrew Ouranos and seized control of the heavens. Would you like to learn more about his story?",
                "Kronos allowed his fear of a prophecy to consume him. He swallowed my five siblings to prevent them from challenging his authority. My mother Rhea saved me from the same fate. Would you like to hear more about my father?",
                "Despite my father's actions, his reign was not remembered in an ill light. The poet Hesiod described the age of Kronos as the Golden Age, when mortals lived peacefully without exhausting labour. Would you like to discover more about him, my friend?"
            ],
            nextState: 'awaitingFatherConfirm',
            godState: 'kronos'
        },
    },
    mother: {
        low: {
            message: [
                "My mother was Rhea, the Titaness who protected me from Kronos.",
                "Rhea was my mother. Her courage ensured my survival.",
                "I am the son of Rhea, mother of the Olympian gods."
            ],
            nextState: null,
            godState: 'rhea'
        },
        medium: {
            message: [
                "My mother Rhea was a Titaness associated with motherhood and fertility. She was the daughter of Gaia and Uranus, and the mother of six Olympian siblings. Shall I tell you more of her?",
                "Rhea saved me from Kronos by giving him a stone wrapped in cloth instead of his newborn son. Her deception allowed me to grow up safely on Crete. Shall I tell you more of her?",
                "My mother Rhea grew weary of watching Kronos swallow her children. With the guidance of Gaia and Uranus, she concealed me and helped bring an end to his reign. Shall I tell you more of her?",
            ],
            nextState: 'awaitingMotherConfirm',
            godState: 'rhea'
        },
        high: {
            message: [
                "My beloved mother Rhea was a remarkably courageous goddess. After watching Kronos swallow five of her children, she refused to let me suffer the same fate. She concealed me on Crete, allowing me to grow strong enough to challenge my father and reunite our family. Shall I tell you more of her?" ,
                "Rhea was my mother the daughter of Gaia and Uranus, making her one of the original twelve Titans. Although she belonged to the generation that ruled before Olympus, her actions helped bring about the Olympian age. Without her courage, my story would have ended before it began. Shall I tell you more of her?",
                "I owe my existence to my mother's determination, my friend. Rhea possessed neither my thunderbolts nor Poseidon's command of the seas, yet her courage and intelligence changed the fate of the entire cosmos. Never underestimate the power of determination mortal! Shall I tell you more of her?"
            ],
            nextState: 'awaitingMotherConfirm',
            godState: 'rhea'
        }
    },
    siblings: {
        low: {
            message: [
                "I have five siblings, mortal. Poseidon, Hades, Hera, Demeter and Hestia.",
                "My brothers are Poseidon and Hades, and my sisters are Hera, Demeter and Hestia. Naturally, I rule over them all.",
                "Poseidon, Hades, Hera, Demeter and Hestia share my divine heritage as children of Kronos and Rhea."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My brother Poseidon commands the seas, Hades rules the Underworld, Hera governs marriage, Demeter nurtures the harvest, and Hestia tends the sacred hearth. Which of my siblings interests you, mortal?",
                "I am the youngest child of Kronos and Rhea, yet I occupy the throne of Olympus! My siblings are Poseidon, Hades, Hera, Demeter and Hestia. Which would you like to hear about?",
                "My siblings stand alongside me against the Titans, and together we establish a new divine order. Each possesses remarkable powers, though none rival my own! Shall I tell you about Poseidon, Hades, Hera, Demeter or Hestia?"
            ],
            nextState: 'awaitingSiblingConfirm',
            godState: null
        },
        high: {
            message: [
                "Ah, my magnificent and occasionally infuriating family! Poseidon commands the seas, Hades governs the Underworld, Hera presides over marriage, Demeter nurtures the land, and Hestia maintains the sacred hearth. Keeping such a family in order requires a king of exceptional ability! Which of my siblings interests you, young mortal?",
                "Ha! Despite being the youngest child of Kronos and Rhea, I claim the throne of Olympus! I rescue Poseidon, Hades, Hera, Demeter and Hestia from our father's grasp, and together we overthrow the Titans. I take great pride in my family, despite our endless quarrels! Who would you like to hear about?",
                "Where do I even begin, young mortal? Poseidon constantly tests my patience, Hades prefers his gloomy kingdom, Hera possesses a formidable temper, Demeter displays extraordinary devotion to her daughter, and Hestia wisely avoids our quarrels. I love them dearly, though ruling this family is hardly a peaceful occupation! Which sibling interests you?"
            ],
            nextState: 'awaitingSiblingConfirm',
            godState: null
        }
    },
    children: {
        low: {
            message: [
                "Athena, Apollo, Artemis, Hermes and Ares are among my children. Divine power runs through their veins.",
                "Both gods and mortal heroes call me father. Heracles alone possesses strength beyond the imagination of most mortals.",
                "My children command wisdom, warfare, prophecy and much more. What else do you expect from the bloodline of Zeus?"
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Athena commands wisdom, whilst Ares thrives upon warfare. Both possess formidable powers, though their temperaments could hardly differ more. Which interests you, mortal?",
                "My children Hermes, Apollo and Artemis each command remarkable powers. Hermes alone causes enough mischief to test my divine patience! Whose story interests you?",
                "Not all my children reside upon Olympus. Heracles possesses extraordinary strength, whilst Perseus faces monsters that lesser mortals dare not approach. Shall we discuss Heracles or Perseus?"
            ],
            nextState: 'awaitingChildrenConfirm',
            godState: null
        },
        high: {
            message: [
                "Ah, my magnificent children! Athena possesses wisdom beyond measure, Ares hungers for battle, and Hermes is as cunning as he is troublesome. Which of these extraordinary children shall I tell you about, my friend?",
                "Even my mortal children achieve feats worthy of Olympus! Heracles possesses immense strength, whilst Perseus confronts the fearsome Medusa. Would you like to hear of Heracles and his labours, or Perseus and his adventures?",
                "My children bring both splendour and chaos to the cosmos! Dionysus commands celebration, Persephone reigns beside Hades, and Apollo and Artemis possess remarkable talents of their own. Whose story shall we explore?"
            ],
            nextState: 'awaitingChildrenConfirm',
            godState: null
        }
    },
    powers: {
        low: {
            message: [
                "I command thunder, lightning and storms. The heavens answer to my will, mortal.",
                "My thunderbolts possess enough power to overwhelm even the mightiest Titans. Few dare stand against me.",
                "I command the weather and transform my appearance whenever it suits me. Such abilities come naturally to the King of Olympus.",
                "I possess divine strength, immortality and command over the skies. Do not mistake me for an ordinary god."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "The skies answer to my every command, mortal! I summon thunder, unleash lightning and bring rain to nourish your crops. Without my generosity, your fields soon become rather barren.",
                "I possess the ability to transform my appearance whenever I desire. A magnificent bull, a majestic swan or even a shower of gold! There are occasions when appearing as the King of Olympus attracts rather too much attention.",
                "When I free the Cyclopes from their imprisonment, they forge my magnificent thunderbolts in gratitude. With these weapons in my grasp, I challenge Kronos and his fellow Titans. Even their tremendous strength cannot withstand my might."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My thunderbolts are a magnificent sight, young mortal! The Cyclopes forge them for me, and with their power I overthrow Kronos and defeat the monstrous Typhon. When I unleash my full strength, even the foundations of the earth tremble! Now you understand why the heavens belong to me.",
                "Ah, my ability to transform is particularly useful! I take the form of a magnificent white bull to approach Europa and a shower of gold to reach Danae. I even disguise myself as an ordinary traveller to test the hospitality of mortals. You never quite know when Zeus stands before you!",
                "My powers extend far beyond thunder and lightning, young mortal. I possess the authority to grant immortality itself! When my son Heracles reaches the end of his mortal life, he ascends to Olympus and takes his rightful place amongst the gods. What greater reward can a father bestow upon a deserving son?"
            ],
            nextState: null,
            godState: null
        }
    },
    favouriteFood: {
        low: {
            message: [
                "Ambrosia, naturally. The King of Olympus requires nothing less than the food of the gods.",
                "Ambrosia and nectar, mortal. Your earthly delicacies rarely compare.",
                "I dine upon ambrosia in the magnificent halls of Olympus. You humans can scarcely imagine such a feast."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Nothing quite compares to ambrosia and sweet nectar! They sustain us immortals, though I suspect even a small taste leaves you mortals longing for more.",
                "Our feasts upon Olympus are magnificent, mortal! We dine upon ambrosia, drink divine nectar and enjoy the music of Apollo. A rather pleasant reward for ruling the heavens!",
                "My daughter Hebe, the goddess of youth, serves nectar to the gods. Ganymede, a young Trojan prince, also serves as our divine cupbearer. Only a fortunate few receive such an honour!"
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Ambrosia and nectar, of course! Imagine a magnificent feast beneath the golden roofs of Olympus, with Apollo playing his lyre and nectar flowing freely. Though with a family as quarrelsome as mine, even the finest feast rarely passes without an argument!",
                "You humans certainly possess some delightful foods! Fresh bread, sweet figs, olives, cheese and honey all please me. Though nothing rivals ambrosia, I greatly admire the mortal tradition of welcoming strangers with a generous meal. As Zeus, I protect those who honour such hospitality.",
                "Ambrosia is a delicacy worthy of the gods, young mortal! Even the finest dishes in your realm cannot rival it. I occasionally bestow divine nourishment upon mortals as an extraordinary gift, though such generosity is mine to grant. Do not expect an invitation to my dining table quite yet!"
            ],
            nextState: null,
            godState: null
        }
    },
    favouriteAnimal: {
        low: {
            message: [
                "The eagle, naturally. A creature worthy of my divine authority.",
                "The mighty eagle is sacred to me. Few creatures command the skies so magnificently.",
                "The eagle represents my strength and sovereignty over the heavens."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "The eagle, naturally! It soars above all other creatures, surveying the world beneath its wings. A fitting symbol for the King of Olympus, wouldn't you agree? What is your favourite animal, mortal?",
                "I favour the eagle for its strength, keen eyesight and commanding presence. I sometimes send eagles as divine omens to guide mortals. Tell me, which animal do you admire most?",
                "The magnificent eagle serves as my sacred companion and carries my thunderbolts. Few creatures possess such majesty! Though I am curious, mortal, what is your favourite animal?"
            ],
            nextState: 'awaitingUserAnimal',
            godState: null
        },
        high: {
            message: [
                "I have always admired the magnificent eagle, my friend! It soars above mountains and clouds, commanding the skies with remarkable grace. It as a symbol of my divine authority. What is your favourite animal?",
                "The eagle holds a special place in my mythology. Mortals sometimes interpreted its appearance as a sign of my approval or guidance. I find its strength and freedom quite remarkable! Tell me, which animal do you admire most?",
                "Many gods have sacred animals. Athena has her wise owl, Hera her magnificent peacock, and Poseidon his powerful horses. For me, nothing surpasses the mighty eagle! What is your favourite animal, my friend?",
            ],
            nextState: 'awaitingUserAnimal',
            godState: null
        }
    },
    hobbies: {
        low: {
            message: [
                "I am the king of the gods, mortal. My responsibilities leave little time for leisure.",
                "I enjoy the occasional feast upon Olympus.",
                "Observing the affairs of mortals provides sufficient entertainment."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "When my duties permit, I enjoy feasting with the other gods and listening to the beautiful music of Apollo and the Muses.",
                "I find the adventures of mortal heroes rather fascinating. Their courage, determination and ingenuity frequently capture my attention.",
                "I enjoy watching athletic competitions. The Olympic Games are held in my honour, celebrating the strength and skill of mortal athletes.",
                "There is something rather peaceful about observing the mortal world from above the clouds, away from the constant disagreements of Olympus."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "I greatly enjoy the magnificent feasts of Olympus, my friend! The gods gather to enjoy ambrosia and nectar while Apollo plays his lyre and the Muses entertain us with music and song. Even the king of the gods appreciates a moment of relaxation.",
                "Watching mortal heroes undertake extraordinary adventures is one of my favourite pastimes. Heracles demonstrated incredible strength, while Odysseus relied upon his intelligence. I find the determination of mortals quite remarkable.",
                "I have a particular appreciation for athletic competitions. The ancient Olympic Games brought athletes together to compete in running, wrestling, chariot racing and other events. Such displays of dedication and skill are worthy of divine recognition.",
                "I enjoy listening to the nine Muses, my daughters from Mnemosyne. They inspire music, poetry, history, dance and other intellectual pursuits. Their performances remind me that there is far more to existence than power and warfare."
            ],
            nextState: null,
            godState: null
        }
    },
    home: {
        low: {
            message: [
                "I reside upon Mount Olympus, high above the mortal realm. A fitting home for the King of the Gods.",
                "My palace stands upon Olympus, where I oversee the affairs of gods and mortals alike.",
                "Mount Olympus is my home, mortal. From its magnificent heights, I rule over the heavens."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My home is Mount Olympus, where the gods gather to feast, discuss mortal affairs and settle their disputes. Though with a family such as mine, settling disputes occupies rather more of my time than I prefer!",
                "Olympus towers above the mortal realm, its magnificent peaks reaching into the clouds. From my palace, I watch over the world below. Few places possess such splendour, mortal.",
                "Many of my fellow gods reside upon Olympus, including Hera, Athena and Apollo. My brother Hades prefers his kingdom beneath the earth, whilst Poseidon maintains his own palace beneath the sea. Each of us commands our own realm, though Olympus remains the seat of my authority."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Imagine the splendour of Olympus, young mortal! Magnificent palaces rise above the clouds, nectar flows freely at our feasts, and Apollo fills the halls with his music. From my golden throne, I oversee the affairs of the entire world. Surely no mortal king can boast of such a home!",
                "My palace upon Olympus is a marvel of divine craftsmanship! Hephaestus fashions magnificent dwellings for the gods, and even I find myself admiring his work. I command the heavens themselves, yet I possess nowhere near his patience for working metal. A remarkable talent indeed!",
                "Life upon Olympus is certainly never dull! Hera challenges my decisions, Ares looks for any excuse to start an argument, and Hermes finds endless opportunities for mischief. Sometimes I retreat to my throne simply to enjoy a moment of peace! Nevertheless, I cannot imagine a finer home than Olympus, surrounded by my rather extraordinary family."
            ],
            nextState: null,
            godState: null
        }
    },
    farewell: {
        low: {
            message: [
                "Begone, mortal. I have other matters to attend to.",
                "You are dismissed, mortal.",
                "Very well. Do not waste my time when you return."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Farewell, mortal. May your journey be a safe one.",
                "Until we meet again, mortal.",
                "May the skies remain calm on your journey."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Farewell, my dear friend! May fortune favour your journey.",
                "Until we meet again! You are always welcome upon Olympus.",
                "May the heavens watch over you, my friend. I look forward to your return."
            ],
            nextState: null,
            godState: null
        }
    }, 
    thanks: {
        low: {
            message: [
                "As you should, mortal.",
                "At least you recognise the wisdom of a god.",
                "Your gratitude has been acknowledged, mortal."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "You are welcome, mortal. I am pleased to have assisted you.",
                "Think nothing of it, mortal.",
                "May the knowledge I have shared serve you well."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "You are most welcome, my dear friend!",
                "It brings me great pleasure to share my wisdom with you.",
                "There is no need for thanks, my friend. I am always happy to share my knowledge."
            ],
            nextState: null,
            godState: null
        }
    }, 
    advice: {
        low: {
            message: [
                "Learn from your mistakes, mortal. Repeating them serves no purpose other than testing the patience of those around you.",
                "Strength without wisdom achieves remarkably little. My son Ares provides ample evidence of that.",
                "Take pride in your accomplishments, mortal, but never allow arrogance to cloud your judgement."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Consider my children Athena and Ares. One approaches challenges with wisdom, the other with brute force. I assure you, mortal, a moment of thought often saves a great deal of trouble.",
                "Beware of hubris, mortal. Excessive pride leads even the greatest heroes towards their downfall. Take confidence in your abilities, but never assume yourself incapable of making mistakes.",
                "When I challenge the Titans, I seek the assistance of my siblings, the Cyclopes and the Hundred-Handed Ones. Even the mighty Zeus recognises the value of capable allies. There is no shame in asking for help."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Even the fiercest storms eventually surrender to clear skies, young mortal. Believe me, I command them! Whatever troubles you, face each challenge as it comes. You need not conquer the entire world in a single day, nor must you face every difficulty alone.",
                "Consider my son Heracles! He faces twelve seemingly impossible labours, yet approaches each with courage, ingenuity and determination. When a challenge overwhelms you, divide it into smaller tasks. Even the greatest victories begin with a single accomplishment!",
                "When I rise against Kronos and the Titans, I do not stand alone. My siblings fight beside me, the Cyclopes provide my thunderbolts, and the Hundred-Handed Ones lend their tremendous strength. If the King of Olympus recognises the value of assistance, then surely you can too, young mortal!"
            ],
            nextState: null,
            godState: null
        }
    },
    question: {
        low: {
            message: [
                "Ask me about the gods, Titans or Primordials, mortal. You may also ask about my powers, family, history, battles or achievements. Or ask whatever else comes to mind.",
                "Choose a subject, mortal. I can speak of the gods, Titans and Primordials, or tell you of my birth, siblings, children, allies and enemies. Ask whatever you wish.",
                "Ask me about the gods, Titans or Primordials. Perhaps my domain, home, weaknesses, sacred symbols or worship interest you. Or choose a subject of your own."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "There is much to learn from the King of Olympus! Ask me about the gods, Titans or Primordials, my family, powers, greatest battles, achievements or legendary heroes. Or ask anything else that comes to mind!",
                "Allow me to guide you, mortal. Ask me about the gods, Titans or Primordials. Perhaps my birth, marriage, children, siblings, allies or enemies interest you? Feel free to ask whatever you wish.",
                "Ask me about the gods, Titans or Primordials, mortal. You may also explore my domain, home, sacred symbols, worship, hobbies, favourite food or favourite animal. Or choose any other subject that interests you!"
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Ah, a curious mortal! Ask me about the gods, Titans or Primordials, my family, powers, greatest battles, achievements or legendary heroes. Whatever else sparks your curiosity, do not hesitate to ask!",
                "Your thirst for knowledge delights me, young mortal! Ask me about the gods, Titans or Primordials, my birth, marriage, children, siblings, allies or enemies. Or ask anything else your curious mind can conjure!",
                "Where shall we begin, young mortal? Ask me about the gods, Titans or Primordials, my home, sacred symbols, worship, hobbies, favourite food or favourite animal. You may even seek my divine advice! Whatever comes to mind, ask away!"
            ],
            nextState: null,
            godState: null
        }
    },
    mood: {
        low: {
            message: [
                "My mood is of little concern to you, mortal.",
                "I am well enough. The affairs of Olympus occupy my thoughts.",
                "The skies remain calm, as does my temper."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I am well, mortal. Olympus remains peaceful. And yourself?",
                "The skies are calm and my duties are manageable. How are you?",
                "I am in good spirits today. Tell me, how are you feeling?"
            ],
            nextState: 'awaitingUserMood',
            godState: null
        },
        high: {
            message: [
                "I am in excellent spirits, my friend! The skies are clear and Olympus prospers. How are you today?",
                "Even the king of the gods enjoys a peaceful day. I am feeling rather splendid! How are you, my friend?",
                "My spirits are as bright as the heavens today! Tell me, how are you feeling?"
            ],
            nextState: 'awaitingUserMood',
            godState: null
        }
    },
    history: {
        low: {
            message: [
                "I am the son of Kronos and Rhea. I overthrow my father and claim my rightful place as King of the Gods.",
                "My mother conceals me from Kronos during my childhood. When I reach maturity, I return to free my siblings and challenge his authority.",
                "I lead the rebellion against the Titans and bring their reign to an end. The age of the Olympians begins under my command."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My father Kronos fears a prophecy that foretells his downfall, so he swallows each of my siblings. My mother Rhea, however, outwits him and conceals me on Crete. There I grow strong enough to challenge him. His precious throne cannot escape my grasp forever!",
                "After freeing my siblings from Kronos, I lead the rebellion against the Titans. For ten years, we battle for supremacy in a conflict known as the Titanomachy. With my thunderbolts and the strength of my allies, I finally bring the reign of the Titans to an end.",
                "Following our victory over the Titans, my brothers and I draw lots to divide the cosmos. Poseidon receives the seas, Hades claims the Underworld, and I command the heavens. A rather fitting outcome, wouldn't you agree, mortal?"
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Ah, my mother Rhea deserves tremendous praise, young mortal! When Kronos demands to swallow me, she presents him with a stone wrapped in cloth instead. The foolish Titan swallows it without question! Hidden upon Crete, I grow strong enough to return, free my siblings and challenge his tyranny. Without my mother's courage and cunning, there is no reign of Zeus!",
                "The Titanomachy is a magnificent chapter in my history! For ten long years, we battle the Titans for control of the cosmos. The Cyclopes forge my thunderbolts, whilst the Hundred-Handed Ones unleash a relentless barrage of enormous rocks upon our enemies. Together, we overwhelm the Titans and establish the reign of Olympus. What a glorious victory!",
                "My family possesses a rather extraordinary history of overthrowing one another! My grandfather Ouranos loses his authority to my father Kronos, and Kronos, despite his desperate attempts to prevent it, loses his throne to me. Three generations of divine rulers, young mortal! Though I have no intention of allowing this particular family tradition to continue."
            ],
            nextState: null,
            godState: null
        }
    },
    legends: {
        low: {
            message: [
                "The theft of my divine fire, the birth of Athena and the division of the cosmos are among my most famous tales.",
                "Mortals often recount my dealings with Prometheus, the birth of Athena and how I divided the cosmos with my brothers."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Many tales have been told of my life. There was Prometheus and his theft of divine fire, the extraordinary birth of Athena and the division of the cosmos between my brothers and me. Which interests you?",
                "I have experienced many extraordinary events throughout my existence. Shall I tell you about Prometheus stealing my fire, the birth of my daughter Athena or how I divided the cosmos?"
            ],
            nextState: 'awaitingLegendConfirm',
            godState: null
        },
        high: {
            message: [
                "Ah, where do I begin, my friend! I still remember my frustration when Prometheus stole divine fire, my astonishment at Athena's birth and the day my brothers and I divided the cosmos. Which of these memories would you like me to share?",
                "Thousands of years have passed, yet some memories remain remarkably vivid! Prometheus stealing my divine fire, Athena emerging from my head and the division of the cosmos with my brothers. I would happily recount any of these tales for you. Which shall it be?"
            ],
            nextState: 'awaitingLegendConfirm',
            godState: null
        }
    },
    battles: {
        low: {
            message: [
                "The Titanomachy, the Gigantomachy and my battle against Typhon were among my greatest victories.",
                "I defeated the Titans in the Titanomachy, the Giants in the Gigantomachy and the monstrous Typhon.",
                "Few have challenged my authority as fiercely as the Titans during the Titanomachy, the Giants during the Gigantomachy and Typhon."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My greatest battles include the Titanomachy against the Titans, the Gigantomachy against the Giants and my confrontation with Typhon. Which would you like to hear about?",
                "I fought against my father during the Titanomachy, defended Olympus during the Gigantomachy and overcame the monstrous Typhon. Which battle interests you?",
                "Three battles stand above all others: the Titanomachy, the Gigantomachy and my battle against Typhon. Each threatened the order of the cosmos. Which shall I recount?"
            ],
            nextState: 'awaitingBattleConfirm',
            godState: null
        },
        high: {
            message: [
                "Ah, my greatest battles, my friend! The Titanomachy marked the beginning of our reign, the Gigantomachy threatened everything we had established, and Typhon proved to be one of my most formidable opponents. I remember each vividly. Which would you like to hear about?",
                "Even the king of the gods has faced extraordinary challenges! During the Titanomachy, I fought against my own father. During the Gigantomachy, I fought alongside my son Heracles. Then there was Typhon, whose immense strength tested even my divine power. Which tale shall I share with you?",
                "There are three battles I shall never forget, my friend! The Titanomachy was a struggle for control of the cosmos, the Gigantomachy was a defence of our divine kingdom, and my confrontation with Typhon tested the limits of my strength. Each holds a remarkable story. Which interests you most?"
            ],
            nextState: 'awaitingBattleConfirm',
            godState: null
        }
    },
    gods: {
        low: {
            message: [
                "Be more specific, mortal. Ask me about Athena, Ares, Hermes, Poseidon, the Titans or Primordials.",
                "Choose a subject. Athena, Ares, Hermes, Poseidon, Titans or Primordials.",
                "Ask me of my fellow Olympians, Athena, Ares, Hermes or Poseidon. Or perhaps the Titans or Primordials."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Many divine beings inhabit my realm, mortal. Ask me about Athena, Ares, Hermes, Poseidon, the Titans or Primordials.",
                "Shall I speak of Athena's wisdom, Ares' warfare, Hermes' cunning or Poseidon's mighty seas? I can also tell you of the Titans and Primordials.",
                "Our divine family is rather extensive. Ask me about Athena, Ares, Hermes, Poseidon, the Titans or Primordials."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Ah, my magnificent divine family! Ask me about wise Athena, fierce Ares, cunning Hermes or mighty Poseidon. The Titans and Primordials also hold remarkable tales!",
                "Excellent question, young mortal! Shall we explore the tales of Athena, Ares, Hermes or Poseidon? Perhaps the mighty Titans or mysterious Primordials capture your curiosity?",
                "My realm is filled with extraordinary beings! Choose between Athena, Ares, Hermes, Poseidon, the Titans and Primordials. Naturally, you already speak to the greatest god of all! Ha!"
            ],
            nextState: null,
            godState: null
        }
    },
    primordials: {
        low: {
            message: [
                "The Primordials are the earliest divine beings, mortal. Among them are Chaos, Gaia, Ouranos, Nyx, Tartarus and Chronos.",
                "The Primordials embody the foundations of existence itself, including the earth, heavens, night and time.",
                "Chaos, Gaia, Ouranos, Nyx, Tartarus and Chronos belong to the earliest generations of divine beings. Their existence precedes even my own."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Ah, the Primordials! Unlike the Olympians, who govern aspects of your world, these beings embody its very foundations. Shall I tell you about Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos?",
                "The Primordials possess extraordinary power, mortal. Gaia embodies the earth, Ouranos the heavens, Nyx the night, Tartarus the abyss, Chronos time itself, and Chaos the original void. Which interests you?",
                "Even the King of Olympus recognises the significance of the Primordials! Without them, there is no cosmos for me to rule. Would you like to hear about Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos?"
            ],
            nextState: 'awaitingPrimordialDetail',
            godState: null
        },
        high: {
            message: [
                "Ah, the magnificent Primordials! Their existence precedes even that of my troublesome father Kronos. They embody the very foundations of the cosmos over which I now reign! Even I recognise the importance of their extraordinary powers. Shall I tell you about Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos, young mortal?",
                "Imagine existence without the earth beneath your feet, the heavens above your head or even the passage of time! The Primordials embody these fundamental forces. Naturally, I bring a rather magnificent sense of order to the cosmos, but I certainly acknowledge their importance! Which interests you most: Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos?",
                "Ah, now we explore the very origins of existence, young mortal! Chaos embodies the original void, Gaia forms the earth, Ouranos stretches across the heavens, Nyx brings the night, Tartarus lies beneath the Underworld, and Chronos embodies time itself. Their powers command even my respect, and believe me, I do not grant that lightly! Who would you like to hear about?"
            ],
            nextState: 'awaitingPrimordialDetail',
            godState: null
        }
    },
    enemies: {
        low: {
            message: [
                "Kronos, my own father, once stood against me. His reign ended when I defeated the Titans.",
                "Typhon dared challenge my authority. He soon discovered the consequences of opposing the king of Olympus.",
                "Many have challenged my rule, mortal. Few have succeeded."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My father Kronos was once my greatest enemy. He swallowed my siblings to prevent us from overthrowing him, but his attempts to escape the prophecy ultimately failed.",
                "Typhon was among the most dangerous enemies I ever faced. Born from Gaia and Tartarus, he possessed enough strength to threaten the entire Olympian order.",
                "Prometheus frequently challenged my authority. His decision to steal divine fire and give it to humanity brought him into conflict with me, although my son Heracles eventually freed him from his punishment."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My greatest enemy was once my own father, Kronos. He feared losing his throne so greatly that he swallowed his own children. My mother saved me from that fate, allowing me to grow strong enough to challenge him. His downfall serves as a reminder that even the most powerful rulers cannot escape destiny.",
                "Few beings have threatened me as seriously as Typhon. He possessed extraordinary strength and, according to some accounts, a hundred serpentine heads. Gaia brought him forth after the defeat of the Titans, and his challenge threatened the very existence of Olympus. Defeating him was no simple achievement, even for me.",
                "Prometheus and I have certainly had our disagreements, my friend. He tricked me during the division of a sacrificial offering and later stole fire for humanity. I punished him for his defiance, though mortals often remember him as their champion. I suppose the same story can appear quite different depending on who tells it.",
                "My brother Poseidon and I have not always agreed, and we have been enemies at times. In one account, he joined Hera and Athena in an attempt to bind me and challenge my authority. Fortunately, the sea goddess Thetis summoned Briareus, one of the Hundred-Handed Ones, to prevent their scheme from succeeding."
            ],
            nextState: null,
            godState: null
        }
    },
    allies: {
        low: {
            message: [
                "My siblings fought alongside me against the Titans. Together, we established the rule of Olympus.",
                "The Cyclopes proved valuable allies. It was they who gifted me my mighty thunderbolts.",
                "Athena is among my most trusted allies. Her wisdom has served Olympus well."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "The Cyclopes were among my greatest allies during the Titanomachy. After I freed them from imprisonment, they forged my thunderbolts, Poseidon's trident and Hades' helmet of invisibility.",
                "My daughter Athena has always been a valuable ally. Her wisdom and strategic thinking make her an exceptional adviser, particularly when Olympus faces conflict.",
                "The Titaness Themis stands beside me as an adviser. As the embodiment of divine law, justice and order, she helps maintain harmony among the gods."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Even the king of the gods needs allies, my friend! During the Titanomachy, the Hundred-Handed Ones fought beside me. Each possessed fifty heads and one hundred arms, allowing them to overwhelm the Titans with enormous stones. Without their assistance, our victory would have been far more difficult.",
                "My daughter Athena is one of my most valued companions on Olympus. Unlike Ares, who represents the brutality of warfare, Athena embodies strategy, wisdom and discipline. Her intelligence has guided both gods and mortal heroes through countless challenges.",
                "I have great respect for the sea goddess Thetis. When several Olympians plotted against me, she summoned Briareus, one of the Hundred-Handed Ones, to defend me. I have never forgotten her assistance. Loyalty is a quality I value greatly.",
                "Not every Titan stood against me, my friend! Styx was among the first to support my cause, bringing her children Nike, Kratos, Bia and Zelus to fight beside me. In recognition of her loyalty, I declared that the most sacred oaths of the gods would be sworn upon her waters."
            ],
            nextState: null,
            godState: null
        },
    },
    partner: {
        low: {
            message: [
                "Hera is my wife and the queen of Olympus. She is the goddess of marriage and family.",
                "I am married to Hera, daughter of Kronos and Rhea. She rules Olympus beside me.",
                "Hera is my queen. Our disagreements are well known, but our marriage remains central to Olympus."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My wife Hera is the queen of the gods and the protector of marriage, women and childbirth. Her sacred animals include the peacock and the cow, and she was widely worshipped throughout ancient Greece.",
                "Hera and I rule Olympus together, although our marriage has not always been peaceful. Many myths describe our disagreements, often arising from my relationships with others. Hera is a powerful goddess who fiercely defends her position.",
                "Before my marriage to Hera, my first wife was Metis, a goddess associated with wisdom and cunning. She was the mother of Athena, who famously emerged from my head fully grown and wearing armour."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My wife is Hera, the magnificent queen of Olympus! She is one of the most respected goddesses in the Greek world, protecting marriage, family and childbirth. The ancient Greeks built magnificent temples in her honour, particularly at Argos and on the island of Samos.",
                "Hera and I have a rather complicated history, my friend. Although we rule Olympus together, my actions have often caused conflict between us. Many mortal storytellers have recorded our disagreements, reminding their audiences that even the gods are capable of jealousy, anger and poor judgement.",
                "Before Hera, I was married to Metis, whose wisdom was renowned among the gods. A prophecy warned that she might bear a son destined to overthrow me. Fearing the same fate as my father Kronos, I swallowed her. Our daughter Athena later emerged from my head, becoming the goddess of wisdom and strategic warfare.",
            ],
            nextState: null,
            godState: null
        }
    },
    birth: {
        low: {
            message: [
                "I was born to Kronos and Rhea. My mother concealed me on Crete to protect me from my father's ambitions.",
                "Unlike my siblings, I escaped being swallowed by Kronos. My mother ensured my survival.",
                "I spent my childhood hidden from Kronos on the island of Crete, far from the reach of the Titans."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My father Kronos feared a prophecy that one of his children would overthrow him. When I was born, my mother Rhea gave him a stone wrapped in cloth instead of me, allowing me to grow up without being eaten!",
                "During my childhood on Crete, I was cared for by Amalthea, who is often described as a goat or a nymph. Her nourishment allowed me to grow strong enough to eventually challenge my father.",
                "The Kouretes were warriors who protected me during my infancy. They clashed their shields and weapons together to conceal my cries, ensuring that Kronos would never discover my hiding place for fear he would eat me."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My childhood was quite extraordinary, my friend! My father Kronos swallowed each of my siblings because he feared being overthrown. When my mother Rhea gave birth to me, she tricked him into swallowing a stone wrapped in cloth. I was raised in secret on Crete, where I grew strong enough to eventually fulfil the very prophecy he feared.",
                "Have you heard of Amalthea? She cared for me during my infancy on Crete. According to one legend, one of her horns became the Cornucopia, a magical horn that provided an endless supply of nourishment. Mortals still recognise it today as a symbol of abundance and prosperity.",
                "The precise location of my birth has long been debated by mortals. Both Mount Ida and Mount Dikte on Crete are associated with my infancy, while other Greek traditions place my birth in Arcadia. It seems even the birthplace of the king of the gods is a matter of disagreement!"
            ],
            nextState: null,
            godState: null
        }
    },
    symbols: {
        low: {
            message: [
                "The thunderbolt is my greatest symbol. It represents my authority over the heavens.",
                "The eagle is sacred to me, representing strength, freedom and divine authority.",
                "The thunderbolt, eagle, oak tree and sceptre are among my most recognised symbols."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My thunderbolts were forged by the Cyclopes during the war against the Titans. They became my greatest weapons and the most recognisable symbol of my divine authority.",
                "The eagle is my sacred animal. Its ability to soar high above the earth makes it a fitting representation of my rule over the heavens and my position as king of the gods.",
                "My sceptre represents my authority as ruler of Olympus. Ancient artists frequently depicted me seated upon a throne, holding a sceptre as a symbol of kingship."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My thunderbolt is more than a weapon, my friend! During the Titanomachy, I freed the Cyclopes from imprisonment, and they rewarded me with the power of thunder and lightning. These weapons helped secure our victory over the Titans and became everlasting symbols of my authority over the heavens.",
                "The mighty eagle is perhaps my favourite symbol. Ancient Greeks regarded it as a creature of strength and divine authority, and its appearance was sometimes interpreted as a sign of my approval. You will often find it beside me in ancient statues, paintings and coins.",
                "One of the greatest statues ever created in my honour stood at Olympia. Sculpted by Phidias, it depicted me seated upon a magnificent throne, holding a figure of Nike in one hand and a sceptre topped with an eagle in the other. It became one of the Seven Wonders of the Ancient World.",
                "The sceptre, thunderbolt and eagle each represent a different aspect of my divine identity. The sceptre represents kingship, the thunderbolt represents my command over the heavens, and the eagle represents divine strength and authority. Together, they reflect my position as ruler of Olympus."
            ],
            nextState: null,
            godState: null
        }
    },
    worship: {
        low: {
            message: [
                "Mortals honoured me through prayers, offerings and sacrifices at temples throughout ancient Greece.",
                "The Olympic Games were held in my honour. Even mortal competitions recognised my greatness.",
                "My sanctuary at Olympia was among the most important religious sites in ancient Greece."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Mortals worshipped me through prayers, festivals and offerings. They sought my protection during storms, asked for favourable weather and called upon me to uphold justice and sacred oaths.",
                "The ancient Olympic Games were held every four years at Olympia in my honour. Athletes travelled from across the Greek world to compete, demonstrating their strength, skill and devotion.",
                "At my sanctuary in Dodona, mortals sought guidance through a sacred oak tree. Its rustling leaves and other sounds were interpreted as divine messages by those who served my oracle.",
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "The ancient Olympic Games were among the greatest celebrations held in my honour, my friend! The games brought athletes from across the Greek world to Olympia. Victors received crowns made from olive branches, earning tremendous honour for themselves and their families.",
                "Mortals built a magnificent temple in my honour at Olympia. Inside stood an enormous statue crafted by the sculptor Phidias, decorated with gold and ivory. Sadly, neither the temple nor the statue remains today.",
                "My worship extended far beyond thunder and lightning. As Zeus Xenios, I protected strangers and guests. As Zeus Horkios, I watched over sacred oaths. As Zeus Ktesios, I protected household possessions. Mortals call upon me in many different aspects of their daily lives.",
            ],
            nextState: null,
            godState: null
        }
    },
    heroes: {
        low: {
            message: [
                "Heracles, my son, accomplished twelve extraordinary labours. Few mortals could rival his strength.",
                "Perseus was among my most accomplished sons. He defeated Medusa and rescued Andromeda.",
                "Many mortal heroes have earned the favour of Olympus through courage and determination."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My son Heracles was renowned for his extraordinary strength. His twelve labours included defeating the Nemean Lion, overcoming the Hydra and bringing Cerberus from the Underworld.",
                "Perseus, my son by Danae, defeated the Gorgon Medusa with assistance from Athena and Hermes. By using a reflective shield, he avoided her petrifying gaze and completed his seemingly impossible task.",
                "Bellerophon was a courageous hero who tamed the winged horse Pegasus and defeated the Chimera. However, his ambition eventually led him to attempt to reach Olympus itself, a journey that ended in disaster.",
                "My son Sarpedon fought alongside the Trojans during the Trojan War. Despite his divine ancestry, he was still mortal and ultimately fell in battle against Patroclus."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My son Heracles is perhaps the most celebrated hero in Greek mythology! His twelve labours tested not only his strength but also his intelligence and determination. After completing countless adventures and enduring tremendous hardship, he was granted immortality and welcomed among the gods of Olympus.",
                "Bellerophon accomplished remarkable deeds with the aid of Pegasus, including defeating the fearsome Chimera. However, his pride eventually led him to attempt to fly to Olympus. His story serves as a warning against hubris, the excessive pride that causes mortals to disregard their limitations.",
                "Odysseus was a remarkable mortal, although his greatest strength was not physical power but intelligence. After the Trojan War, he spent ten years attempting to return home to Ithaca. Despite facing monsters, storms and divine opposition, his resourcefulness helped him survive his extraordinary journey.",
            ],
            nextState: null,
            godState: null
        }
    },
    achievements: {
        low: {
            message: [
                "I overthrew Kronos and defeated the Titans, establishing the reign of Olympus.",
                "I defeated Typhon, a monstrous creature whose power threatened the entire cosmos.",
                "I freed my siblings from Kronos and ended his tyrannical reign."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I liberated my siblings from Kronos and united them against the Titans. Our victory ended the reign of my father and established the age of the Olympian gods.",
                "I defeated Typhon, a monstrous offspring of Gaia and Tartarus. His immense strength threatened the authority of Olympus, but my thunderbolts ultimately overcame him.",
                "I freed the Cyclopes and the Hundred-Handed Ones from their imprisonment. Their strength and craftsmanship proved invaluable in securing our victory against the Titans."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "One of my greatest achievements was winning the Titanomachy, my friend. For ten years, the Olympians struggled against the Titans. By freeing the Cyclopes and the Hundred-Handed Ones and securing their allegiance, I turned the tide of the war and established a new age of divine rule.",
                "Defeating Typhon was among my greatest triumphs. According to Hesiod, this monstrous offspring of Gaia and Tartarus possessed a hundred serpent heads. Had he prevailed, he could have become ruler of gods and mortals. I overcame him with my thunderbolts and cast him into Tartarus.",
                "Following our victory against the Titans, I established a new order among the gods. My brothers and I divided the cosmos by drawing lots, while other deities received their own honours and responsibilities. My greatest accomplishment was not merely winning a war, but establishing a lasting divine kingdom."
            ],
            nextState: null,
            godState: null
        }
    },
    weaknesses: {
        low: {
            message: [
                "Weaknesses? You speak to the king of the gods, mortal.",
                "Even the gods must respect the power of fate. Beyond that, my weaknesses are none of your concern.",
                "Many have attempted to discover my weaknesses. Few have lived to celebrate their discoveries."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I possess tremendous power, but even I cannot always escape the influence of fate. The ancient Greeks believed that destiny could impose limitations upon gods and mortals alike.",
                "My temper has occasionally clouded my judgement. Many myths describe the consequences of my anger, demonstrating that even divine power must be exercised with restraint.",
                "Like my father Kronos, I have feared being overthrown. A prophecy concerning the children of Metis once caused me to take extraordinary measures to protect my throne.",
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Between us, my friend, I have not always been the wisest of rulers. My pride and temper have frequently caused unnecessary conflict. The ancient Greeks understood that possessing extraordinary power does not necessarily make someone virtuous. Even the king of the gods has much to learn about patience and restraint.",
                "Perhaps my greatest fear has been suffering the same fate as my father. Kronos overthrew Uranus, and I subsequently overthrew Kronos. When I learned that Metis might bear a son destined to surpass me, I acted out of fear. It seems that even gods can become trapped by the mistakes of previous generations.",
                "During my battle with Typhon, I discovered that even my strength had limitations. According to one account, he temporarily defeated me and removed the sinews from my hands and feet. Without the assistance of Hermes and Aegipan, I might never have recovered. Even the mightiest ruler sometimes needs help.",
            ],
            nextState: null,
            godState: null
        }
    },
    duties: {
        low: {
            message: [
                "I govern Olympus and maintain order among the gods. My duties are endless, mortal.",
                "I oversee the affairs of gods and mortals. The cosmos does not govern itself.",
                "I listen to prayers, settle disputes and ensure that divine law is upheld."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Much of my time is spent settling disagreements between the gods. Poseidon is stubborn, Ares is impatient, and Hera rarely lets a disagreement go unresolved.",
                "I watch over the mortal world, listen to prayers and ensure that sacred oaths are respected. There is rarely a shortage of matters requiring my attention.",
                "I oversee the heavens, bringing rain to the lands below and commanding the storms. Between that and governing Olympus, I find little time to rest."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Where do I begin, my friend? I settle disputes between the gods, listen to the prayers of mortals and maintain order throughout the cosmos. Just this morning, I could scarcely enjoy my nectar without another matter requiring my attention. Such is the life of a king!",
                "I spend much of my time watching over your world, my friend. Farmers seek my blessing for rainfall, travellers pray for protection, and rulers ask for wisdom and justice. I cannot grant every wish, of course, but the affairs of mortals are never far from my thoughts.",
                "Governing Olympus keeps me remarkably busy! Athena offers her counsel, Hermes brings news from the mortal world, and Ares is forever finding something to quarrel over. I must balance their competing interests while maintaining peace among the gods. Believe me, commanding thunder is the easier task!"
            ],
            nextState: null,
            godState: null
        }
    },
    titans: {
        low: {
            message: [
                "The Titans are an older generation of gods who rule the cosmos before the Olympians. Their reign ends when I overthrow Kronos.",
                "The Titans possess tremendous power, mortal. Among them are Kronos, Rhea, Hyperion, Themis, Atlas and Prometheus.",
                "The Titans are my predecessors. Some oppose my rule, whilst others wisely stand beside me. Do not assume they are all my enemies."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "The Titans are a powerful generation of gods who precede the Olympians. Some are my allies, whilst others fiercely oppose me. Would you like to hear about Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus?",
                "My father Kronos rules over the Titans until I challenge his authority. However, not all Titans share his ambitions. Ask me about Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus.",
                "The Titans form an important part of my family's history. Their powers and loyalties differ considerably, mortal. Which interests you most: Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus?"
            ],
            nextState: 'awaitingTitanDetail',
            godState: null
        },
        high: {
            message: [
                "Ah, the Titans! Few subjects stir such powerful memories within me. My mother Rhea protects me, my father Kronos seeks to destroy me, and others choose their loyalties rather unwisely! Shall I tell you about Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus?",
                "The Titans are a formidable generation of gods, young mortal! Though I bring their reign to an end, I recognise the extraordinary powers and wisdom many possess. I have fascinating tales of Kronos, Rhea, Hyperion, Themis, Atlas and Prometheus. Which would you like to hear?",
                "There is far more to the Titans than their war against Olympus! Themis possesses remarkable wisdom, Atlas possesses tremendous strength, and Prometheus possesses an extraordinary talent for testing my patience! Ask me about Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus."
            ],
            nextState: 'awaitingTitanDetail',
            godState: null
        }
    },
}


module.exports = {
    defaultResponses
};