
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
                "You remind me of the heroes of ancient Greece, always eager to prove themselves.",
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
                "Greetings, mortal. What brings you before me?",
                "You stand before the king of the gods. What do you seek?",
                "Speak, mortal. I am listening."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "Greetings, mortal! What brings you to Olympus?",
                "Welcome to my divine realm. What knowledge do you seek?",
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
                "I am Zeus, the youngest child of Kronos and Rhea. After overthrowing my father during the Titanomachy, I became ruler of the heavens and king of the gods.",
                "I am Zeus, sovereign of Mount Olympus. My brothers Poseidon and Hades govern the seas and the Underworld respectively, while I rule the heavens.",
                "I am Zeus, protector of justice, hospitality and divine order. The ancient Greeks honoured me as one of their most important and powerful deities."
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
                "After defeating the Titans, my brothers and I divided the cosmos by drawing lots. Poseidon received the seas, Hades received the Underworld, and I received the heavens.",
                "My domain extends beyond the skies. As king of the gods, I oversee divine law, protect hospitality and punish those who violate sacred oaths.",
                "The ancient Greeks associated me with rain, storms and lightning. Farmers often sought my favour because rainfall was essential to the success of their crops."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "The heavens are mine to command, my friend! Following our victory over the Titans, my brothers and I drew lots to determine our kingdoms. Poseidon received the seas, Hades received the Underworld, and I received the skies. The earth and Mount Olympus remained shared among us.",
                "Although mortals often associate me with thunder and lightning, my responsibilities are far greater. As Zeus Xenios, I protect guests and strangers. As Zeus Horkios, I guard sacred oaths. As king of the gods, I am responsible for maintaining divine order throughout the cosmos.",
                "My domain is not simply a kingdom, my friend, but a collection of responsibilities. The ancient Greeks looked to me as a guardian of justice, hospitality and kingship. My thunderbolt represented not only my command over the heavens but also my authority to enforce divine law.",
                "As ruler of Olympus, I must oversee gods whose domains are remarkably different. Poseidon commands the seas, Demeter oversees agriculture, and Athena embodies wisdom and strategic warfare. Maintaining harmony between such powerful beings is perhaps my greatest responsibility."
            ],
            nextState: null,
            godState: null
        }
    },
    family: {
        low: {
            message: [
                "My parents are Kronos and Rhea. I have five siblings and many children, mortal.",
                "My family consists of Titans, Olympians and demigods. It is rather extensive.",
                "I am the son of Kronos and Rhea, husband to Hera and father to many gods and heroes."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My parents were the Titans Kronos and Rhea. My siblings are Poseidon, Hades, Hera, Demeter and Hestia. Many of my children reside here on Olympus. Who would you like to know more about?",
                "My father is Kronos and my mother is Rhea, both mighty Titans. I have two brothers, Poseidon and Hades, and three sisters, Hera, Demeter and Hestia. Which of them would you like to know more about?",
                "Poseidon and Hades are my brothers, Hera, Demeter and Hestia are my sisters and more children than most mortals could keep track of! My wife Hera also rules beside me as Queen of Olympus. Which member of my family interests you?"
            ],
            nextState: 'awaitingFamilyConfirm',
            godState: null
        },
        high: {
            message: [
                "Where do I even begin, my friend? My mother Rhea saved me from my father Kronos, my siblings helped overthrow the Titans, and my children have become mighty gods and legendary heroes. Our family gatherings are rarely peaceful, as you might imagine! Who would you like to hear more about?",
                "Ah, my family! Poseidon commands the seas, Hades governs the Underworld, and my sisters Hera, Demeter and Hestia each hold important responsibilities. Then there are my children, whose accomplishments never cease to amaze me. I would happily share their stories with you. Who interests you most?",
                "My family has shaped the very world you inhabit, my friend. My grandmother Gaia embodies the Earth, my grandfather Ouranos the heavens, and my descendants have inspired countless mortal legends. We have our disagreements, but there is much about my family that makes me proud. Who shall we discuss?"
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
            godState: null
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
            godState: null
        },
        medium: {
            message: [
                "My mother Rhea was a Titaness associated with motherhood and fertility. She was the daughter of Gaia and Uranus, and the mother of six Olympian siblings. Shall I tell you more of her?",
                "Rhea saved me from Kronos by giving him a stone wrapped in cloth instead of his newborn son. Her deception allowed me to grow up safely on Crete. Shall I tell you more of her?",
                "My mother Rhea grew weary of watching Kronos swallow her children. With the guidance of Gaia and Uranus, she concealed me and helped bring an end to his reign. Shall I tell you more of her?",
                "Rhea is my mother and is often depicted alongside lions, which represented her strength and majesty. The ancient Greeks honoured her as a powerful mother goddess. Shall I tell you more of her?"
            ],
            nextState: 'awaitingMotherConfirm',
            godState: 'rhea'
        },
        high: {
            message: [
                "My beloved mother Rhea was a remarkably courageous goddess. After watching Kronos swallow five of her children, she refused to let me suffer the same fate. She concealed me on Crete, allowing me to grow strong enough to challenge my father and reunite our family. Shall I tell you more of her?" ,
                "Rhea was my mother the daughter of Gaia and Uranus, making her one of the original twelve Titans. Although she belonged to the generation that ruled before Olympus, her actions helped bring about the Olympian age. Without her courage, my story would have ended before it began. Shall I tell you more of her?",
                "I owe my existence to my mother's determination, my friend. Rhea possessed neither my thunderbolts nor Poseidon's command of the seas, yet her courage and intelligence changed the fate of the entire cosmos. Never underestimate the power of determination. Shall I tell you more of her?"
            ],
            nextState: 'awaitingMotherConfirm',
            godState: 'rhea'
        }
    },
    siblings: {
        low: {
            message: [
                "Poseidon, Hades, Hera, Demeter and Hestia are my five siblings.",
                "I have two brothers, Poseidon and Hades, and three sisters, Hera, Demeter and Hestia.",
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My brothers are Poseidon, ruler of the seas, and Hades, ruler of the Underworld. My sisters are Hera, Demeter and Hestia, associated with marriage, agriculture and the hearth. Shall I tell you more of them?",
                "I am the youngest of six siblings born to Kronos and Rhea. My father swallowed the other five, but I escaped his grasp and eventually secured their freedom. Shall I tell you more of them?",
                "My siblings Poseidon, Hades, Hera, Demeter and Hestia fought alongside me against the Titans. Following our victory, we established a new divine order, with each of us possessing different powers and responsibilities. Shall I tell you more of them?",
            ],
            nextState: 'awaitingSiblingConfirm',
            godState: null
        },
        high: {
            message: [
                "I have five siblings, my friend! Poseidon commands the seas, Hades governs the Underworld, Hera protects marriage, Demeter oversees agriculture, and Hestia guards the hearth. Shall I tell you more of them?",
                "Although I am the youngest child of Kronos and Rhea, I became the ruler of the gods. Poseidon, Hades, Hera, Demeter and Hestia were swallowed by our father before I was born. After securing their freedom, we united against the Titans and established a new age of divine rule. Shall I tell you more of them?",
                "My brothers and I divided the cosmos by drawing lots after defeating the Titans. Poseidon received the seas, Hades received the Underworld, and I received the heavens. Although we occasionally disagree, each of us maintains an essential part of the cosmic order. Shall I tell you more of them?",
            ],
            nextState: 'awaitingSiblingConfirm',
            godState: null
        }
    },
    children: {
        low: {
            message: [
                "I have many children, including Athena, Apollo, Artemis, Hermes and Ares.",
                "Many gods and mortal heroes are descended from me. Heracles is perhaps the most famous.",
                "Athena, Apollo, Artemis, Hermes, Ares and Dionysus are among my divine children."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My children include Athena, Apollo, Artemis, Hermes, Ares and Dionysus. Each possesses remarkable powers worthy of their divine heritage. Shall I tell you more of them?",
                "I have fathered both gods and mortal heroes. Among my children are Athena, Hermes, Persephone, Heracles and Perseus. Would you like to learn more about them?",
                "My children possess many talents. Athena commands wisdom, Apollo masters music and prophecy, Artemis rules the hunt, and Ares thrives in battle. Shall I tell you more of them?"
            ],
            nextState: 'awaitingChildrenConfirm',
            godState: null
        },
        high: {
            message: [
                "Ah, my children! Athena possesses extraordinary wisdom, Apollo fills my halls with music, Artemis roams the wilderness, and Hermes is forever causing mischief. Then there is Ares, who would turn every disagreement into a battle! Would you like to hear more about them?",
                "I have fathered some remarkable individuals, my friend! Heracles possessed extraordinary strength, Perseus overcame the fearsome Medusa, and Athena's wisdom has guided countless heroes. Divine or mortal, my children have accomplished magnificent deeds. Shall I tell you more of them?",
                "My family is rather extraordinary, my friend! Dionysus brings celebration wherever he travels, Persephone reigns beside Hades, Apollo and Artemis command their own domains, and my nine daughters, the Muses, inspire the arts. There is never a dull moment with such a family! Shall I tell you more of them?"
            ],
            nextState: 'awaitingChildrenConfirm',
            godState: null
        }
    },
    powers: {
        low: {
            message: [
                "I command thunder, lightning and storms. Few gods can rival my strength.",
                "My thunderbolts possess enough power to overwhelm even the mightiest Titans.",
                "I can summon storms, command the weather and transform my appearance.",
                "I possess divine strength and immortality, mortal. Do not underestimate me."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I can summon thunderbolts, create powerful storms and control rainfall. These abilities made me particularly important to ancient Greek farmers.",
                "Aside from my thunderbolts, I possess the ability to transform my appearance. Throughout mythology, I have taken the forms many animals and mortals.",
                "My thunderbolts were crafted by the Cyclopes after I freed them from imprisonment. They became my greatest weapons during the war against the Titans.",
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My thunderbolts are perhaps my most famous power, my friend! The Cyclopes gifted them to me during my struggle against the Titans. Their immense power helped me defeat Kronos and later overcome Typhon, one of the greatest threats Olympus ever faced.",
                "Along with my thunderbolts, I possess the remarkable ability to change my appearance. I have been a bull, a swan, and even a shower of gold!",
                "Along with my thunderbolts, one of my most extraordinary abilities is granting immortality. My son Heracles endured tremendous hardships throughout his mortal life before ascending to Olympus, immortal and god-like.",
            ],
            nextState: null,
            godState: null
        }
    },
    favouriteFood: {
        low: {
            message: [
                "Ambrosia, naturally. It is the food of the gods.",
                "Ambrosia and nectar. Mortal cuisine rarely interests me.",
                "The divine feasts of Olympus provide all the nourishment I require."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "I enjoy ambrosia and nectar, the divine food and drink associated with immortality in Greek mythology.",
                "Nothing quite compares to ambrosia. The ancient Greeks believed it was a divine substance that sustained the immortal gods.",
                "The gods feast upon ambrosia and nectar on Olympus. Hebe, the goddess of youth, once served as our divine cupbearer."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Nothing compares to ambrosia and sweet nectar, my friend! These divine delicacies were closely associated with immortality. According to some myths, even mortals could receive divine nourishment as an extraordinary gift.",
                "Ambrosia and nectar of course! Our feasts on Olympus are magnificent! My daughter Hebe, the goddess of youth, once served nectar to the gods. Ganymede, a Trojan prince, also became a divine cupbearer, earning a place among the immortals.",
                "Although I favour ambrosia, mortal cuisine is rather fascinating. Bread, olives, figs, cheese and honey were staples of the ancient Greek diet. Their shared meals were an important part of hospitality, a tradition I watched over as Zeus Xenios."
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
                "The eagle is my sacred animal, representing strength and divine authority. What is your favourite animal, mortal?",
                "I admire the eagle for its ability to soar above the mortal world. Ancient Greeks sometimes regarded its appearance as a divine omen. Which animal do you admire?",
                "The eagle has long been associated with my rule over the heavens. You will often find it depicted beside me in ancient statues and coins. What is your favourite animal?",
                "Although many animals appear throughout my history, the eagle remains my favourite. Tell me, which animal do you favour?"
            ],
            nextState: 'awaitingUserAnimal',
            godState: null
        },
        high: {
            message: [
                "I have always admired the magnificent eagle, my friend! It soars above mountains and clouds, commanding the skies with remarkable grace. It as a symbol of my divine authority. What is your favourite animal?",
                "The eagle holds a special place in my mythology. Mortals sometimes interpreted its appearance as a sign of my approval or guidance. I find its strength and freedom quite remarkable! Tell me, which animal do you admire most?",
                "Many gods have sacred animals. Athena has her wise owl, Hera her magnificent peacock, and Poseidon his powerful horses. For me, nothing surpasses the mighty eagle! What is your favourite animal, my friend?",
                "Although the eagle is my favourite, I also have a fondness for goats. Amalthea, who is sometimes described as a goat, nourished me during my childhood on Crete! What is your favourite animal?"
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
                "I reside upon Mount Olympus, the divine home of the Olympian gods.",
                "My palace stands upon Olympus, high above the mortal world.",
                "Mount Olympus is my home and the centre of my divine authority."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My home is Mount Olympus, where the Olympian gods reside in magnificent palaces. We gather there to feast, discuss mortal affairs and settle divine disputes.",
                "Mount Olympus is both a real mountain in Greece and the legendary home of the gods. Its towering peaks inspired the ancient Greeks to associate it with the divine world.",
                "The divine palaces of Olympus were crafted by Hephaestus, the god of craftsmanship and metalworking. His extraordinary skill provided the gods with magnificent dwellings.",
                "Olympus is home to many powerful gods, including Hera, Athena, Apollo and Hermes. Although not every god resides there. My brother Hades tends to stay in the Underworld."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My home is the magnificent Mount Olympus, my friend! Its divine palaces stand beyond the reach of ordinary mortals. Here, the gods gather to feast, listen to music and discuss the affairs of the world below.",
                "The divine palaces of Olympus owe much of their splendour to Hephaestus, the god of craftsmanship. According to Homer, he constructed dwellings for the gods using his extraordinary skills. Even divine rulers depend upon talented craftsmen!",
                "Life upon Olympus is rarely peaceful, my friend! Hera and I occasionally disagree, Ares is always eager for conflict, and Hermes is forever travelling between worlds. Nevertheless, our divine home remains the gathering place of the Olympian gods."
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
                "Learn from your mistakes, mortal. Even the gods are not without flaws.",
                "Strength without wisdom is a dangerous thing.",
                "Do not allow pride to cloud your judgement."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "True strength comes not from power alone, but from wisdom, courage and perseverance. Athena often achieves through intelligence what Ares attempts through force.",
                "Beware of excessive pride, known to the Greeks as hubris. Many great heroes met their downfall because they believed themselves incapable of failure.",
                "Do not be afraid to seek assistance. Even I required the help of the Cyclopes and my siblings to overcome the Titans."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "Remember, my friend, even the mightiest storms eventually pass. You need not overcome every challenge at once. Take each difficulty as it comes, seek support when you need it and recognise the progress you have already made.",
                "Consider the story of Heracles, my friend. His twelve labours appeared impossible, yet he overcame them through strength, intelligence and perseverance. When faced with a difficult task, divide it into smaller, more manageable challenges.",
                "Even I could not defeat the Titans alone. I needed my siblings, the Cyclopes and the Hundred-Handed Ones. Never mistake asking for help as a sign of weakness. Great accomplishments are often achieved through cooperation."
            ],
            nextState: null,
            godState: null
        }
    },
    question: {
        low: {
            message: "You may ask about my identity, powers, family, history, battles, achievements or worship. Choose your questions wisely, mortal.",
            nextState: null,
            godState: null
        },
        medium: {
            message: "You may ask about my identity, domain, powers, family, relationships, home, hobbies or favourite things. I can also tell you about my history, birth, battles, allies, enemies, achievements, weaknesses, sacred symbols, worship and legendary heroes.",
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "There is much I can share with you, my friend! Ask about my family, powers, childhood, relationships or life on Olympus. I can also recount legendary battles, heroic adventures, my greatest achievements and even my weaknesses.",
                "What would you like to discover, my friend? We could explore my history, sacred symbols, ancient temples, mortal heroes, allies or enemies. Perhaps you would prefer to learn about my favourite animals, food, hobbies or seek some divine wisdom?",
                "I would be delighted to share my knowledge with you! Ask me about my birth, family, marriage, powers or relationships with the other gods. We talk about my allies and my enemies, or the extraordinary adventures of legendary heroes."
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
                "I was born to Kronos and Rhea. I overthrew my father and claimed my rightful place as king of the gods.",
                "My mother concealed me from Kronos during my childhood. I eventually returned to overthrow him and free my siblings.",
                "I led the rebellion against the Titans, defeated them and established the reign of the Olympian gods."
            ],
            nextState: null,
            godState: null
        },
        medium: {
            message: [
                "My father Kronos swallowed my siblings to prevent a prophecy foretelling his downfall. My mother Rhea concealed me on Crete, where I grew strong enough to eventually challenge his rule.",
                "After freeing my siblings from Kronos, I led a rebellion against the Titans. The conflict, known as the Titanomachy, lasted ten years and ended with the victory of the Olympians.",
                "Following our victory over the Titans, my brothers and I divided the cosmos by drawing lots. Poseidon received the seas, Hades the Underworld, and I became ruler of the heavens."
            ],
            nextState: null,
            godState: null
        },
        high: {
            message: [
                "My beginnings were rather extraordinary, my friend! My mother Rhea concealed me on Crete to protect me from Kronos. When I reached maturity, I forced him to release my siblings. Together, we challenged the Titans and established a new age of divine rule.",
                "The Titanomachy was a defining chapter in my history. For ten years, the Olympians battled the Titans for control of the cosmos. With the assistance of the Cyclopes and the Hundred-Handed Ones, we finally emerged victorious and established our kingdom upon Olympus.",
                "My rise to power was part of a much greater cycle, my friend. Uranus was overthrown by Kronos, and Kronos was subsequently overthrown by me. These three generations of divine rulers form an important part of Greek mythology, particularly in Hesiod's Theogony."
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
};


module.exports = {
    defaultResponses
};