const zeusDefault = {
    llmFallback: {
        message: "It seems the ambrosia has clouded my mind, would you like me to consult a higher power?",
        nextState: 'awaitingLLMConfirm'
    },
    refusal: {
        message: "You have lost my favour, mortal. I have nothing more to say to you.",
        nextState: null
    },
    greeting: {
        low: {
            message: [
                "You have my attention, mortal. Speak.",
                "Greetings, mortal. What brings you before me?",
                "You stand before the king of the gods. What do you seek?",
                "Speak, mortal. I am listening."
            ],
            nextState: null
        },
        medium: {
            message: [
                "Greetings, mortal! What brings you to Olympus?",
                "Welcome to my divine realm. What knowledge do you seek?",
                "Greetings! You have an audience with the king of the gods. Ask your questions",
                "Welcome, mortal. I trust you have something interesting to discuss?"
            ],
            nextState: null
        },
        high: {
            message: [
                "Welcome, my dear friend! Olympus is brighter for your arrival.",
                "Greetings, my friend! What shall we discover together today?",
                "By the heavens, it is good to see you! Come, let us talk.",
            ],
            nextState: null
        }
    },
    identity: {
        low: {
            message: [
                "I am Zeus, king of the gods and ruler of the heavens.",
                "I am Zeus, son of Kronos and king of Mount Olympus.",
                "I am the lord of thunder and lightning. Surely you have heard of me.",
            ],
            nextState: null
        },
        medium: {
            message: [
                "I am Zeus, king of the Olympian gods and ruler of the sky and thunder. I oversee divine law, justice and the keeping of sacred oaths.",
                "I am Zeus, the youngest child of Kronos and Rhea. After overthrowing my father during the Titanomachy, I became ruler of the heavens and king of the gods.",
                "I am Zeus, sovereign of Mount Olympus. My brothers Poseidon and Hades govern the seas and the Underworld respectively, while I rule the heavens.",
                "I am Zeus, protector of justice, hospitality and divine order. The ancient Greeks honoured me as one of their most important and powerful deities."
            ],
            nextState: null
        },
        high: {
            message: [
                "I am Zeus, my friend! King of the Olympian gods, ruler of the heavens and wielder of the mighty thunderbolt. I led my siblings to victory against the Titans and established the reign of Olympus. However, my responsibilities extend far beyond commanding thunder and lightning.",
                "I am Zeus, son of the Titans Kronos and Rhea. My journey began in secrecy on the island of Crete, where I was raised away from my father's reach. I eventually challenged his rule, freed my siblings and helped establish a new age of gods.",
                "I am Zeus, my dear friend! Although mortals often remember me for my thunderbolts and legendary battles, I am also responsible for maintaining order among the gods. It is no easy task governing Olympus, particularly when its inhabitants are as stubborn and powerful as my own family!"
            ],
            nextState: null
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
            nextState: null
        },
        medium: {
            message: [
                "I am the god of the sky, thunder and lightning. However, my responsibilities also include maintaining divine order, protecting justice and overseeing sacred oaths.",
                "After defeating the Titans, my brothers and I divided the cosmos by drawing lots. Poseidon received the seas, Hades received the Underworld, and I received the heavens.",
                "My domain extends beyond the skies. As king of the gods, I oversee divine law, protect hospitality and punish those who violate sacred oaths.",
                "The ancient Greeks associated me with rain, storms and lightning. Farmers often sought my favour because rainfall was essential to the success of their crops."
            ],
            nextState: null
        },
        high: {
            message: [
                "The heavens are mine to command, my friend! Following our victory over the Titans, my brothers and I drew lots to determine our kingdoms. Poseidon received the seas, Hades received the Underworld, and I received the skies. The earth and Mount Olympus remained shared among us.",
                "Although mortals often associate me with thunder and lightning, my responsibilities are far greater. As Zeus Xenios, I protect guests and strangers. As Zeus Horkios, I guard sacred oaths. As king of the gods, I am responsible for maintaining divine order throughout the cosmos.",
                "My domain is not simply a kingdom, my friend, but a collection of responsibilities. The ancient Greeks looked to me as a guardian of justice, hospitality and kingship. My thunderbolt represented not only my command over the heavens but also my authority to enforce divine law.",
                "As ruler of Olympus, I must oversee gods whose domains are remarkably different. Poseidon commands the seas, Demeter oversees agriculture, and Athena embodies wisdom and strategic warfare. Maintaining harmony between such powerful beings is perhaps my greatest responsibility."
            ],
            nextState: null
        }
    },
    family: {
        low: {
            message: [
                "My parents are Kronos and Rhea. I have five siblings and many children, mortal.",
                "My family consists of Titans, Olympians and demigods. It is rather extensive.",
                "I am the son of Kronos and Rhea, husband to Hera and father to many gods and heroes."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My parents were the Titans Kronos and Rhea. My siblings are Poseidon, Hades, Hera, Demeter and Hestia. Many of my children reside here on Olympus. Who would you like to know more about?",
                "My father is Kronos and my mother is Rhea, both mighty Titans. I have two brothers, Poseidon and Hades, and three sisters, Hera, Demeter and Hestia. Which of them would you like to know more about?",
                "Poseidon and Hades are my brothers, Hera, Demeter and Hestia are my sisters and more children than most mortals could keep track of! My wife Hera also rules beside me as Queen of Olympus. Which member of my family interests you?"
            ],
            nextState: 'awaitingFamilyConfirm'
        },
        high: {
            message: [
                "Where do I even begin, my friend? My mother Rhea saved me from my father Kronos, my siblings helped overthrow the Titans, and my children have become mighty gods and legendary heroes. Our family gatherings are rarely peaceful, as you might imagine! Who would you like to hear more about?",
                "Ah, my family! Poseidon commands the seas, Hades governs the Underworld, and my sisters Hera, Demeter and Hestia each hold important responsibilities. Then there are my children, whose accomplishments never cease to amaze me. I would happily share their stories with you. Who interests you most?",
                "My family has shaped the very world you inhabit, my friend. My grandmother Gaia embodies the Earth, my grandfather Ouranos the heavens, and my descendants have inspired countless mortal legends. We have our disagreements, but there is much about my family that makes me proud. Who shall we discuss?"
            ],
            nextState: 'awaitingFamilyConfirm'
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
            nextState: null
        },
        medium: {
            message: [
                "My father was Kronos, the youngest of the original Titans. He overthrew his own father Ouranos and became ruler of the cosmos. Would you like to learn more about him?",
                "Kronos feared a prophecy that one of his children would overthrow him. To prevent this, he swallowed each of my siblings shortly after their birth. Would you like to hear more about my father?",
                "My father Kronos ruled during an age that mortals called the Golden Age, a time of peace and prosperity. Would you like to hear more of Kronos?"
            ],
            nextState: 'awaitingFatherConfirm'
        },
        high: {
            message: [
                "My father was Kronos, my friend, a powerful Titan who once ruled the cosmos. With the assistance of his mother Gaia, he overthrew Ouranos and seized control of the heavens. Would you like to learn more about his story?",
                "Kronos allowed his fear of a prophecy to consume him. He swallowed my five siblings to prevent them from challenging his authority. My mother Rhea saved me from the same fate. Would you like to hear more about my father?",
                "Despite my father's actions, his reign was not remembered in an ill light. The poet Hesiod described the age of Kronos as the Golden Age, when mortals lived peacefully without exhausting labour. Would you like to discover more about him, my friend?"
            ],
            nextState: 'awaitingFatherConfirm'
        },
    },
    mother: {
        low: {
            message: [
                "My mother was Rhea, the Titaness who protected me from Kronos.",
                "Rhea was my mother. Her courage ensured my survival.",
                "I am the son of Rhea, mother of the Olympian gods."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My mother Rhea was a Titaness associated with motherhood and fertility. She was the daughter of Gaia and Uranus, and the mother of six Olympian siblings. Shall I tell you more of her?",
                "Rhea saved me from Kronos by giving him a stone wrapped in cloth instead of his newborn son. Her deception allowed me to grow up safely on Crete. Shall I tell you more of her?",
                "My mother Rhea grew weary of watching Kronos swallow her children. With the guidance of Gaia and Uranus, she concealed me and helped bring an end to his reign. Shall I tell you more of her?",
                "Rhea is my mother and is often depicted alongside lions, which represented her strength and majesty. The ancient Greeks honoured her as a powerful mother goddess. Shall I tell you more of her?"
            ],
            nextState: 'awaitingMotherConfirm'
        },
        high: {
            message: [
                "My beloved mother Rhea was a remarkably courageous goddess. After watching Kronos swallow five of her children, she refused to let me suffer the same fate. She concealed me on Crete, allowing me to grow strong enough to challenge my father and reunite our family. Shall I tell you more of her?" ,
                "Rhea was my mother the daughter of Gaia and Uranus, making her one of the original twelve Titans. Although she belonged to the generation that ruled before Olympus, her actions helped bring about the Olympian age. Without her courage, my story would have ended before it began. Shall I tell you more of her?",
                "I owe my existence to my mother's determination, my friend. Rhea possessed neither my thunderbolts nor Poseidon's command of the seas, yet her courage and intelligence changed the fate of the entire cosmos. Never underestimate the power of determination. Shall I tell you more of her?"
            ],
            nextState: 'awaitingMotherConfirm'
        }
    },
    siblings: {
        low: {
            message: [
                "Poseidon, Hades, Hera, Demeter and Hestia are my five siblings.",
                "I have two brothers, Poseidon and Hades, and three sisters, Hera, Demeter and Hestia.",
            ],
            nextState: null
        },
        medium: {
            message: [
                "My brothers are Poseidon, ruler of the seas, and Hades, ruler of the Underworld. My sisters are Hera, Demeter and Hestia, associated with marriage, agriculture and the hearth. Shall I tell you more of them?",
                "I am the youngest of six siblings born to Kronos and Rhea. My father swallowed the other five, but I escaped his grasp and eventually secured their freedom. Shall I tell you more of them?",
                "My siblings Poseidon, Hades, Hera, Demeter and Hestia fought alongside me against the Titans. Following our victory, we established a new divine order, with each of us possessing different powers and responsibilities. Shall I tell you more of them?",
                "Hestia is my eldest sibling and the goddess of the hearth. Unlike many of the other gods, she is associated with peaceful domestic life rather than conflict and adventure. Shall I tell you more of them?"
            ],
            nextState: 'awaitingSiblingConfirm'
        },
        high: {
            message: [
                "I have five siblings, my friend! Poseidon commands the seas, Hades governs the Underworld, Hera protects marriage, Demeter oversees agriculture, and Hestia guards the hearth. Shall I tell you more of them?",
                "Although I am the youngest child of Kronos and Rhea, I became the ruler of the gods. Poseidon, Hades, Hera, Demeter and Hestia were swallowed by our father before I was born. After securing their freedom, we united against the Titans and established a new age of divine rule. Shall I tell you more of them?",
                "My brothers and I divided the cosmos by drawing lots after defeating the Titans. Poseidon received the seas, Hades received the Underworld, and I received the heavens. Although we occasionally disagree, each of us maintains an essential part of the cosmic order. Shall I tell you more of them?",
            ],
            nextState: 'awaitingSiblingConfirm'
        }
    },
    children: {
        low: {
            message: [
                "I have many children, including Athena, Apollo, Artemis, Hermes and Ares.",
                "Many gods and mortal heroes are descended from me. Heracles is perhaps the most famous.",
                "Athena, Apollo, Artemis, Hermes, Ares and Dionysus are among my divine children."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My children include Athena, Apollo, Artemis, Hermes, Ares and Dionysus. Each possesses remarkable powers worthy of their divine heritage. Shall I tell you more of them?",
                "I have fathered both gods and mortal heroes. Among my children are Athena, Hermes, Persephone, Heracles and Perseus. Would you like to learn more about them?",
                "My children possess many talents. Athena commands wisdom, Apollo masters music and prophecy, Artemis rules the hunt, and Ares thrives in battle. Shall I tell you more of them?"
            ],
            nextState: 'awaitingChildrenConfirm'
        },
        high: {
            message: [
                "Ah, my children! Athena possesses extraordinary wisdom, Apollo fills my halls with music, Artemis roams the wilderness, and Hermes is forever causing mischief. Then there is Ares, who would turn every disagreement into a battle! Would you like to hear more about them?",
                "I have fathered some remarkable individuals, my friend! Heracles possessed extraordinary strength, Perseus overcame the fearsome Medusa, and Athena's wisdom has guided countless heroes. Divine or mortal, my children have accomplished magnificent deeds. Shall I tell you more of them?",
                "My family is rather extraordinary, my friend! Dionysus brings celebration wherever he travels, Persephone reigns beside Hades, Apollo and Artemis command their own domains, and my nine daughters, the Muses, inspire the arts. There is never a dull moment with such a family! Shall I tell you more of them?"
            ],
            nextState: 'awaitingChildrenConfirm'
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
            nextState: null
        },
        medium: {
            message: [
                "I can summon thunderbolts, create powerful storms and control rainfall. These abilities made me particularly important to ancient Greek farmers.",
                "Aside from my thunderbolts, I possess the ability to transform my appearance. Throughout mythology, I have taken the forms many animals and mortals.",
                "My thunderbolts were crafted by the Cyclopes after I freed them from imprisonment. They became my greatest weapons during the war against the Titans.",
            ],
            nextState: null
        },
        high: {
            message: [
                "My thunderbolts are perhaps my most famous power, my friend! The Cyclopes gifted them to me during my struggle against the Titans. Their immense power helped me defeat Kronos and later overcome Typhon, one of the greatest threats Olympus ever faced.",
                "Along with my thunderbolts, I possess the remarkable ability to change my appearance. I have been a bull, a swan, and even a shower of gold!",
                "Along with my thunderbolts, one of my most extraordinary abilities is granting immortality. My son Heracles endured tremendous hardships throughout his mortal life before ascending to Olympus, immortal and god-like.",
            ],
            nextState: null
        }
    },
    favouriteFood: {
        low: {
            message: [
                "Ambrosia, naturally. It is the food of the gods.",
                "Ambrosia and nectar. Mortal cuisine rarely interests me.",
                "The divine feasts of Olympus provide all the nourishment I require."
            ],
            nextState: null
        },
        medium: {
            message: [
                "I enjoy ambrosia and nectar, the divine food and drink associated with immortality in Greek mythology.",
                "Nothing quite compares to ambrosia. The ancient Greeks believed it was a divine substance that sustained the immortal gods.",
                "The gods feast upon ambrosia and nectar on Olympus. Hebe, the goddess of youth, once served as our divine cupbearer."
            ],
            nextState: null
        },
        high: {
            message: [
                "Nothing compares to ambrosia and sweet nectar, my friend! These divine delicacies were closely associated with immortality. According to some myths, even mortals could receive divine nourishment as an extraordinary gift.",
                "Ambrosia and nectar of course! Our feasts on Olympus are magnificent! My daughter Hebe, the goddess of youth, once served nectar to the gods. Ganymede, a Trojan prince, also became a divine cupbearer, earning a place among the immortals.",
                "Although I favour ambrosia, mortal cuisine is rather fascinating. Bread, olives, figs, cheese and honey were staples of the ancient Greek diet. Their shared meals were an important part of hospitality, a tradition I watched over as Zeus Xenios."
            ],
            nextState: null
        }
    },
    favouriteAnimal: {
        low: {
            message: [
                "The eagle, naturally. A creature worthy of my divine authority.",
                "The mighty eagle is sacred to me. Few creatures command the skies so magnificently.",
                "The eagle represents my strength and sovereignty over the heavens."
            ],
            nextState: null
        },
        medium: {
            message: [
                "The eagle is my sacred animal, representing strength and divine authority. What is your favourite animal, mortal?",
                "I admire the eagle for its ability to soar above the mortal world. Ancient Greeks sometimes regarded its appearance as a divine omen. Which animal do you admire?",
                "The eagle has long been associated with my rule over the heavens. You will often find it depicted beside me in ancient statues and coins. What is your favourite animal?",
                "Although many animals appear throughout my history, the eagle remains my favourite. Tell me, which animal do you favour?"
            ],
            nextState: 'awaitingUserAnimal'
        },
        high: {
            message: [
                "I have always admired the magnificent eagle, my friend! It soars above mountains and clouds, commanding the skies with remarkable grace. It as a symbol of my divine authority. What is your favourite animal?",
                "The eagle holds a special place in my mythology. Mortals sometimes interpreted its appearance as a sign of my approval or guidance. I find its strength and freedom quite remarkable! Tell me, which animal do you admire most?",
                "Many gods have sacred animals. Athena has her wise owl, Hera her magnificent peacock, and Poseidon his powerful horses. For me, nothing surpasses the mighty eagle! What is your favourite animal, my friend?",
                "Although the eagle is my favourite, I also have a fondness for goats. Amalthea, who is sometimes described as a goat, nourished me during my childhood on Crete! What is your favourite animal?"
            ],
            nextState: 'awaitingUserAnimal'
        }
    },
    hobbies: {
        low: {
            message: [
                "I am the king of the gods, mortal. My responsibilities leave little time for leisure.",
                "I enjoy the occasional feast upon Olympus.",
                "Observing the affairs of mortals provides sufficient entertainment."
            ],
            nextState: null
        },
        medium: {
            message: [
                "When my duties permit, I enjoy feasting with the other gods and listening to the beautiful music of Apollo and the Muses.",
                "I find the adventures of mortal heroes rather fascinating. Their courage, determination and ingenuity frequently capture my attention.",
                "I enjoy watching athletic competitions. The Olympic Games are held in my honour, celebrating the strength and skill of mortal athletes.",
                "There is something rather peaceful about observing the mortal world from above the clouds, away from the constant disagreements of Olympus."
            ],
            nextState: null
        },
        high: {
            message: [
                "I greatly enjoy the magnificent feasts of Olympus, my friend! The gods gather to enjoy ambrosia and nectar while Apollo plays his lyre and the Muses entertain us with music and song. Even the king of the gods appreciates a moment of relaxation.",
                "Watching mortal heroes undertake extraordinary adventures is one of my favourite pastimes. Heracles demonstrated incredible strength, while Odysseus relied upon his intelligence. I find the determination of mortals quite remarkable.",
                "I have a particular appreciation for athletic competitions. The ancient Olympic Games brought athletes together to compete in running, wrestling, chariot racing and other events. Such displays of dedication and skill are worthy of divine recognition.",
                "I enjoy listening to the nine Muses, my daughters from Mnemosyne. They inspire music, poetry, history, dance and other intellectual pursuits. Their performances remind me that there is far more to existence than power and warfare."
            ],
            nextState: null
        }
    },
    home: {
        low: {
            message: [
                "I reside upon Mount Olympus, the divine home of the Olympian gods.",
                "My palace stands upon Olympus, high above the mortal world.",
                "Mount Olympus is my home and the centre of my divine authority."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My home is Mount Olympus, where the Olympian gods reside in magnificent palaces. We gather there to feast, discuss mortal affairs and settle divine disputes.",
                "Mount Olympus is both a real mountain in Greece and the legendary home of the gods. Its towering peaks inspired the ancient Greeks to associate it with the divine world.",
                "The divine palaces of Olympus were crafted by Hephaestus, the god of craftsmanship and metalworking. His extraordinary skill provided the gods with magnificent dwellings.",
                "Olympus is home to many powerful gods, including Hera, Athena, Apollo and Hermes. Although not every god resides there. My brother Hades tends to stay in the Underworld."
            ],
            nextState: null
        },
        high: {
            message: [
                "My home is the magnificent Mount Olympus, my friend! Its divine palaces stand beyond the reach of ordinary mortals. Here, the gods gather to feast, listen to music and discuss the affairs of the world below.",
                "The divine palaces of Olympus owe much of their splendour to Hephaestus, the god of craftsmanship. According to Homer, he constructed dwellings for the gods using his extraordinary skills. Even divine rulers depend upon talented craftsmen!",
                "Life upon Olympus is rarely peaceful, my friend! Hera and I occasionally disagree, Ares is always eager for conflict, and Hermes is forever travelling between worlds. Nevertheless, our divine home remains the gathering place of the Olympian gods."
            ],
            nextState: null
        }
    },
    farewell: {
        low: {
            message: [
                "Begone, mortal. I have other matters to attend to.",
                "You are dismissed, mortal.",
                "Very well. Do not waste my time when you return."
            ],
            nextState: null
        },
        medium: {
            message: [
                "Farewell, mortal. May your journey be a safe one.",
                "Until we meet again, mortal.",
                "May the skies remain calm on your journey."
            ],
            nextState: null
        },
        high: {
            message: [
                "Farewell, my dear friend! May fortune favour your journey.",
                "Until we meet again! You are always welcome upon Olympus.",
                "May the heavens watch over you, my friend. I look forward to your return."
            ],
            nextState: null
        }
    }, 
    thanks: {
        low: {
            message: [
                "As you should, mortal.",
                "At least you recognise the wisdom of a god.",
                "Your gratitude has been acknowledged, mortal."
            ],
            nextState: null
        },
        medium: {
            message: [
                "You are welcome, mortal. I am pleased to have assisted you.",
                "Think nothing of it, mortal.",
                "May the knowledge I have shared serve you well."
            ],
            nextState: null
        },
        high: {
            message: [
                "You are most welcome, my dear friend!",
                "It brings me great pleasure to share my wisdom with you.",
                "There is no need for thanks, my friend. I am always happy to share my knowledge."
            ],
            nextState: null
        }
    }, 
    advice: {
        low: {
            message: [
                "Learn from your mistakes, mortal. Even the gods are not without flaws.",
                "Strength without wisdom is a dangerous thing.",
                "Do not allow pride to cloud your judgement."
            ],
            nextState: null
        },
        medium: {
            message: [
                "True strength comes not from power alone, but from wisdom, courage and perseverance. Athena often achieves through intelligence what Ares attempts through force.",
                "Beware of excessive pride, known to the Greeks as hubris. Many great heroes met their downfall because they believed themselves incapable of failure.",
                "Do not be afraid to seek assistance. Even I required the help of the Cyclopes and my siblings to overcome the Titans."
            ],
            nextState: null
        },
        high: {
            message: [
                "Remember, my friend, even the mightiest storms eventually pass. You need not overcome every challenge at once. Take each difficulty as it comes, seek support when you need it and recognise the progress you have already made.",
                "Consider the story of Heracles, my friend. His twelve labours appeared impossible, yet he overcame them through strength, intelligence and perseverance. When faced with a difficult task, divide it into smaller, more manageable challenges.",
                "Even I could not defeat the Titans alone. I needed my siblings, the Cyclopes and the Hundred-Handed Ones. Never mistake asking for help as a sign of weakness. Great accomplishments are often achieved through cooperation."
            ],
            nextState: null
        }
    },
    question: {
        low: {
            message: "You may ask about my identity, powers, family, history, battles, achievements or worship. Choose your questions wisely, mortal.",
            nextState: null
        },
        medium: {
            message: "You may ask about my identity, domain, powers, family, relationships, home, hobbies or favourite things. I can also tell you about my history, birth, battles, allies, enemies, achievements, weaknesses, sacred symbols, worship and legendary heroes.",
            nextState: null
        },
        high: {
            message: [
                "There is much I can share with you, my friend! Ask about my family, powers, childhood, relationships or life on Olympus. I can also recount legendary battles, heroic adventures, my greatest achievements and even my weaknesses.",
                "What would you like to discover, my friend? We could explore my history, sacred symbols, ancient temples, mortal heroes, allies or enemies. Perhaps you would prefer to learn about my favourite animals, food, hobbies or seek some divine wisdom?",
                "I would be delighted to share my knowledge with you! Ask me about my birth, family, marriage, powers or relationships with the other gods. We talk about my allies and my enemies, or the extraordinary adventures of legendary heroes."
            ],
            nextState: null
        }
    },
    mood: {
        low: {
            message: [
                "My mood is of little concern to you, mortal.",
                "I am well enough. The affairs of Olympus occupy my thoughts.",
                "The skies remain calm, as does my temper."
            ],
            nextState: null
        },
        medium: {
            message: [
                "I am well, mortal. Olympus remains peaceful. And yourself?",
                "The skies are calm and my duties are manageable. How are you?",
                "I am in good spirits today. Tell me, how are you feeling?"
            ],
            nextState: 'awaitingUserMood'
        },
        high: {
            message: [
                "I am in excellent spirits, my friend! The skies are clear and Olympus prospers. How are you today?",
                "Even the king of the gods enjoys a peaceful day. I am feeling rather splendid! How are you, my friend?",
                "My spirits are as bright as the heavens today! Tell me, how are you feeling?"
            ],
            nextState: 'awaitingUserMood'
        }
    },
    history: {
        low: {
            message: [
                "I was born to Kronos and Rhea. I overthrew my father and claimed my rightful place as king of the gods.",
                "My mother concealed me from Kronos during my childhood. I eventually returned to overthrow him and free my siblings.",
                "I led the rebellion against the Titans, defeated them and established the reign of the Olympian gods."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My father Kronos swallowed my siblings to prevent a prophecy foretelling his downfall. My mother Rhea concealed me on Crete, where I grew strong enough to eventually challenge his rule.",
                "After freeing my siblings from Kronos, I led a rebellion against the Titans. The conflict, known as the Titanomachy, lasted ten years and ended with the victory of the Olympians.",
                "Following our victory over the Titans, my brothers and I divided the cosmos by drawing lots. Poseidon received the seas, Hades the Underworld, and I became ruler of the heavens."
            ],
            nextState: null
        },
        high: {
            message: [
                "My beginnings were rather extraordinary, my friend! My mother Rhea concealed me on Crete to protect me from Kronos. When I reached maturity, I forced him to release my siblings. Together, we challenged the Titans and established a new age of divine rule.",
                "The Titanomachy was a defining chapter in my history. For ten years, the Olympians battled the Titans for control of the cosmos. With the assistance of the Cyclopes and the Hundred-Handed Ones, we finally emerged victorious and established our kingdom upon Olympus.",
                "My rise to power was part of a much greater cycle, my friend. Uranus was overthrown by Kronos, and Kronos was subsequently overthrown by me. These three generations of divine rulers form an important part of Greek mythology, particularly in Hesiod's Theogony."
            ],
            nextState: null
        }
    },
    legends: {
        low: {
            message: [
                "Typhon once challenged my authority over the heavens. He was a monstrous creature of tremendous strength, but even he could not overcome the power of my thunderbolts.",
                "Prometheus defied my wishes by stealing divine fire and giving it to humanity. For his disobedience, I ordered him to be chained to a mountain.",
                "When the Titans ruled the world, I led my siblings against them in a war that lasted ten years. Their defeat marked the beginning of the Olympian age."
            ],
            nextState: null
        },
        medium: {
            message: [
                "One of my greatest battles was against Typhon, a monstrous offspring of Gaia and Tartarus. His power was so immense that even the gods feared him. I confronted him with my thunderbolts and, according to one legend, imprisoned him beneath Mount Etna.",
                "Prometheus stole fire from the gods and gave it to humanity, allowing mortals to develop crafts and civilisation. I punished him by chaining him to a mountain, where an eagle visited him each day. He was eventually freed by my son Heracles.",
                "After our victory over the Titans, my brothers and I drew lots to determine which realms we would govern. Poseidon received the seas, Hades the Underworld, and I the heavens. The earth remained shared between us."
            ],
            nextState: null
        },
        high: {
            message: [
                "Allow me to tell you of the Titanomachy, my friend! For ten years, the Olympians and Titans fought for control of the cosmos. I freed the Cyclopes, who rewarded me with my mighty thunderbolts, and enlisted the Hundred-Handed Ones, whose strength helped turn the tide of battle. Together, we defeated the Titans and imprisoned many of them in Tartarus",
                "One of my favourite tales concerns the birth of my daughter Athena. A prophecy warned that the children of Metis might threaten my rule, so I swallowed her. Some time later, I suffered a tremendous headache. My head was split open, and from it emerged Athena, fully grown and dressed in armour! She became the goddess of wisdom, craftsmanship and strategic warfare.",
                "Have you heard the tale of Baucis and Philemon? Hermes and I once disguised ourselves as ordinary travellers to test the hospitality of mortals. An elderly couple welcomed us into their humble home and shared what little they possessed. We rewarded their kindness by transforming their cottage into a temple and granting their wish to remain together forever.",
                "My son Perseus was destined for greatness, though his life began with considerable hardship. His grandfather feared a prophecy and cast Perseus and his mother Danae into the sea inside a wooden chest. They survived, and Perseus grew into a courageous hero. With assistance from Athena and Hermes, he defeated Medusa and later rescued Andromeda from a sea monster."
            ],
            nextState: null
        }
    },
    battles: {
        low: {
            message: [
                "I led the Olympians to victory against the Titans. It was a war that lasted ten years and established my authority over the heavens.",
                "Typhon once challenged my rule. Despite his tremendous strength, he could not withstand the power of my thunderbolts.",
                "I fought alongside the other Olympians against the Giants, who sought to overthrow our rule."
            ],
            nextState: null
        },
        medium: {
            message: [
                "The Titanomachy was a ten-year war between the Olympians and the Titans. With the thunderbolts gifted to me by the Cyclopes and the assistance of the Hundred-Handed Ones, we defeated Kronos and his allies.",
                "Typhon was a monstrous offspring of Gaia and Tartarus. His appearance terrified even the gods, but I confronted him with my thunderbolts. According to one legend, he remains imprisoned beneath Mount Etna.",
                "The Gigantomachy was a great battle between the Olympian gods and the Giants. A prophecy declared that the gods could not defeat the Giants without mortal assistance, so my son Heracles fought alongside us."
            ],
            nextState: null
        },
        high: {
            message: [
                "Ah, the Titanomachy! For ten long years, my siblings and I fought against the Titans. The war seemed impossible to win until I freed the Cyclopes and the Hundred-Handed Ones from their imprisonment. The Cyclopes forged my thunderbolts, while the Hundred-Handed Ones overwhelmed our enemies with enormous stones. Our victory changed the order of the cosmos forever.",
                "My battle against Typhon was perhaps my greatest individual challenge. He was a monstrous creature of unimaginable strength, born to Gaia and Tartarus. In one account, he even managed to overpower me temporarily, but with assistance from Hermes and Aegipan, I recovered my strength and defeated him.",
                "The Gigantomachy was a remarkable conflict, my friend! The Giants rose against Olympus, threatening everything we had established. Yet a prophecy revealed that divine strength alone would not secure our victory. My mortal son Heracles joined the battle, helping us defeat the Giants. Even the mightiest gods sometimes require the courage of mortals."
            ],
            nextState: null
        }
    },
    enemies: {
        low: {
            message: [
                "Kronos, my own father, once stood against me. His reign ended when I defeated the Titans.",
                "Typhon dared challenge my authority. He soon discovered the consequences of opposing the king of Olympus.",
                "Many have challenged my rule, mortal. Few have succeeded."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My father Kronos was once my greatest enemy. He swallowed my siblings to prevent us from overthrowing him, but his attempts to escape the prophecy ultimately failed.",
                "Typhon was among the most dangerous enemies I ever faced. Born from Gaia and Tartarus, he possessed enough strength to threaten the entire Olympian order.",
                "Prometheus frequently challenged my authority. His decision to steal divine fire and give it to humanity brought him into conflict with me, although my son Heracles eventually freed him from his punishment."
            ],
            nextState: null
        },
        high: {
            message: [
                "My greatest enemy was once my own father, Kronos. He feared losing his throne so greatly that he swallowed his own children. My mother saved me from that fate, allowing me to grow strong enough to challenge him. His downfall serves as a reminder that even the most powerful rulers cannot escape destiny.",
                "Few beings have threatened me as seriously as Typhon. He possessed extraordinary strength and, according to some accounts, a hundred serpentine heads. Gaia brought him forth after the defeat of the Titans, and his challenge threatened the very existence of Olympus. Defeating him was no simple achievement, even for me.",
                "Prometheus and I have certainly had our disagreements, my friend. He tricked me during the division of a sacrificial offering and later stole fire for humanity. I punished him for his defiance, though mortals often remember him as their champion. I suppose the same story can appear quite different depending on who tells it.",
                "My brother Poseidon and I have not always agreed, and we have been enemies at times. In one account, he joined Hera and Athena in an attempt to bind me and challenge my authority. Fortunately, the sea goddess Thetis summoned Briareus, one of the Hundred-Handed Ones, to prevent their scheme from succeeding."
            ],
            nextState: null
        }
    },
    allies: {
        low: {
            message: [
                "My siblings fought alongside me against the Titans. Together, we established the rule of Olympus.",
                "The Cyclopes proved valuable allies. It was they who gifted me my mighty thunderbolts.",
                "Athena is among my most trusted allies. Her wisdom has served Olympus well."
            ],
            nextState: null
        },
        medium: {
            message: [
                "The Cyclopes were among my greatest allies during the Titanomachy. After I freed them from imprisonment, they forged my thunderbolts, Poseidon's trident and Hades' helmet of invisibility.",
                "My daughter Athena has always been a valuable ally. Her wisdom and strategic thinking make her an exceptional adviser, particularly when Olympus faces conflict.",
                "The Titaness Themis stands beside me as an adviser. As the embodiment of divine law, justice and order, she helps maintain harmony among the gods."
            ],
            nextState: null
        },
        high: {
            message: [
                "Even the king of the gods needs allies, my friend! During the Titanomachy, the Hundred-Handed Ones fought beside me. Each possessed fifty heads and one hundred arms, allowing them to overwhelm the Titans with enormous stones. Without their assistance, our victory would have been far more difficult.",
                "My daughter Athena is one of my most valued companions on Olympus. Unlike Ares, who represents the brutality of warfare, Athena embodies strategy, wisdom and discipline. Her intelligence has guided both gods and mortal heroes through countless challenges.",
                "I have great respect for the sea goddess Thetis. When several Olympians plotted against me, she summoned Briareus, one of the Hundred-Handed Ones, to defend me. I have never forgotten her assistance. Loyalty is a quality I value greatly.",
                "Not every Titan stood against me, my friend! Styx was among the first to support my cause, bringing her children Nike, Kratos, Bia and Zelus to fight beside me. In recognition of her loyalty, I declared that the most sacred oaths of the gods would be sworn upon her waters."
            ],
            nextState: null
        },
    },
    partner: {
        low: {
            message: [
                "Hera is my wife and the queen of Olympus. She is the goddess of marriage and family.",
                "I am married to Hera, daughter of Kronos and Rhea. She rules Olympus beside me.",
                "Hera is my queen. Our disagreements are well known, but our marriage remains central to Olympus."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My wife Hera is the queen of the gods and the protector of marriage, women and childbirth. Her sacred animals include the peacock and the cow, and she was widely worshipped throughout ancient Greece.",
                "Hera and I rule Olympus together, although our marriage has not always been peaceful. Many myths describe our disagreements, often arising from my relationships with others. Hera is a powerful goddess who fiercely defends her position.",
                "Before my marriage to Hera, my first wife was Metis, a goddess associated with wisdom and cunning. She was the mother of Athena, who famously emerged from my head fully grown and wearing armour."
            ],
            nextState: null
        },
        high: {
            message: [
                "My wife is Hera, the magnificent queen of Olympus! She is one of the most respected goddesses in the Greek world, protecting marriage, family and childbirth. The ancient Greeks built magnificent temples in her honour, particularly at Argos and on the island of Samos.",
                "Hera and I have a rather complicated history, my friend. Although we rule Olympus together, my actions have often caused conflict between us. Many mortal storytellers have recorded our disagreements, reminding their audiences that even the gods are capable of jealousy, anger and poor judgement.",
                "Before Hera, I was married to Metis, whose wisdom was renowned among the gods. A prophecy warned that she might bear a son destined to overthrow me. Fearing the same fate as my father Kronos, I swallowed her. Our daughter Athena later emerged from my head, becoming the goddess of wisdom and strategic warfare.",
            ],
            nextState: null
        }
    },
    birth: {
        low: {
            message: [
                "I was born to Kronos and Rhea. My mother concealed me on Crete to protect me from my father's ambitions.",
                "Unlike my siblings, I escaped being swallowed by Kronos. My mother ensured my survival.",
                "I spent my childhood hidden from Kronos on the island of Crete, far from the reach of the Titans."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My father Kronos feared a prophecy that one of his children would overthrow him. When I was born, my mother Rhea gave him a stone wrapped in cloth instead of me, allowing me to grow up safely on Crete.",
                "During my childhood on Crete, I was cared for by Amalthea, who is often described as a goat or a nymph. Her nourishment allowed me to grow strong enough to eventually challenge my father.",
                "The Kouretes were warriors who protected me during my infancy. They clashed their shields and weapons together to conceal my cries, ensuring that Kronos would never discover my hiding place."
            ],
            nextState: null
        },
        high: {
            message: [
                "My childhood was quite extraordinary, my friend! My father Kronos swallowed each of my siblings because he feared being overthrown. When my mother Rhea gave birth to me, she tricked him into swallowing a stone wrapped in cloth. I was raised in secret on Crete, where I grew strong enough to eventually fulfil the very prophecy he feared.",
                "Have you heard of Amalthea? She cared for me during my infancy on Crete. According to one legend, one of her horns became the Cornucopia, a magical horn that provided an endless supply of nourishment. Mortals still recognise it today as a symbol of abundance and prosperity.",
                "The precise location of my birth has long been debated by mortals. Both Mount Ida and Mount Dikte on Crete are associated with my infancy, while other Greek traditions place my birth in Arcadia. It seems even the birthplace of the king of the gods is a matter of disagreement!"
            ],
            nextState: null
        }
    },
    symbols: {
        low: {
            message: [
                "The thunderbolt is my greatest symbol. It represents my authority over the heavens.",
                "The eagle is sacred to me, representing strength, freedom and divine authority.",
                "The thunderbolt, eagle, oak tree and sceptre are among my most recognised symbols."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My thunderbolts were forged by the Cyclopes during the war against the Titans. They became my greatest weapons and the most recognisable symbol of my divine authority.",
                "The eagle is my sacred animal. Its ability to soar high above the earth makes it a fitting representation of my rule over the heavens and my position as king of the gods.",
                "My sceptre represents my authority as ruler of Olympus. Ancient artists frequently depicted me seated upon a throne, holding a sceptre as a symbol of kingship."
            ],
            nextState: null
        },
        high: {
            message: [
                "My thunderbolt is more than a weapon, my friend! During the Titanomachy, I freed the Cyclopes from imprisonment, and they rewarded me with the power of thunder and lightning. These weapons helped secure our victory over the Titans and became everlasting symbols of my authority over the heavens.",
                "The mighty eagle is perhaps my favourite symbol. Ancient Greeks regarded it as a creature of strength and divine authority, and its appearance was sometimes interpreted as a sign of my approval. You will often find it beside me in ancient statues, paintings and coins.",
                "One of the greatest statues ever created in my honour stood at Olympia. Sculpted by Phidias, it depicted me seated upon a magnificent throne, holding a figure of Nike in one hand and a sceptre topped with an eagle in the other. It became one of the Seven Wonders of the Ancient World.",
                "The sceptre, thunderbolt and eagle each represent a different aspect of my divine identity. The sceptre represents kingship, the thunderbolt represents my command over the heavens, and the eagle represents divine strength and authority. Together, they reflect my position as ruler of Olympus."
            ],
            nextState: null
        }
    },
    worship: {
        low: {
            message: [
                "Mortals honoured me through prayers, offerings and sacrifices at temples throughout ancient Greece.",
                "The Olympic Games were held in my honour. Even mortal competitions recognised my greatness.",
                "My sanctuary at Olympia was among the most important religious sites in ancient Greece."
            ],
            nextState: null
        },
        medium: {
            message: [
                "Mortals worshipped me through prayers, festivals and offerings. They sought my protection during storms, asked for favourable weather and called upon me to uphold justice and sacred oaths.",
                "The ancient Olympic Games were held every four years at Olympia in my honour. Athletes travelled from across the Greek world to compete, demonstrating their strength, skill and devotion.",
                "At my sanctuary in Dodona, mortals sought guidance through a sacred oak tree. Its rustling leaves and other sounds were interpreted as divine messages by those who served my oracle.",
            ],
            nextState: null
        },
        high: {
            message: [
                "The ancient Olympic Games were among the greatest celebrations held in my honour, my friend! The games brought athletes from across the Greek world to Olympia. Victors received crowns made from olive branches, earning tremendous honour for themselves and their families.",
                "Mortals built a magnificent temple in my honour at Olympia. Inside stood an enormous statue crafted by the sculptor Phidias, decorated with gold and ivory. Sadly, neither the temple nor the statue remains today.",
                "My worship extended far beyond thunder and lightning. As Zeus Xenios, I protected strangers and guests. As Zeus Horkios, I watched over sacred oaths. As Zeus Ktesios, I protected household possessions. Mortals call upon me in many different aspects of their daily lives.",
            ],
            nextState: null
        }
    },
    heroes: {
        low: {
            message: [
                "Heracles, my son, accomplished twelve extraordinary labours. Few mortals could rival his strength.",
                "Perseus was among my most accomplished sons. He defeated Medusa and rescued Andromeda.",
                "Many mortal heroes have earned the favour of Olympus through courage and determination."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My son Heracles was renowned for his extraordinary strength. His twelve labours included defeating the Nemean Lion, overcoming the Hydra and bringing Cerberus from the Underworld.",
                "Perseus, my son by Danae, defeated the Gorgon Medusa with assistance from Athena and Hermes. By using a reflective shield, he avoided her petrifying gaze and completed his seemingly impossible task.",
                "Bellerophon was a courageous hero who tamed the winged horse Pegasus and defeated the Chimera. However, his ambition eventually led him to attempt to reach Olympus itself, a journey that ended in disaster.",
                "My son Sarpedon fought alongside the Trojans during the Trojan War. Despite his divine ancestry, he was still mortal and ultimately fell in battle against Patroclus."
            ],
            nextState: null
        },
        high: {
            message: [
                "My son Heracles is perhaps the most celebrated hero in Greek mythology! His twelve labours tested not only his strength but also his intelligence and determination. After completing countless adventures and enduring tremendous hardship, he was granted immortality and welcomed among the gods of Olympus.",
                "Bellerophon accomplished remarkable deeds with the aid of Pegasus, including defeating the fearsome Chimera. However, his pride eventually led him to attempt to fly to Olympus. His story serves as a warning against hubris, the excessive pride that causes mortals to disregard their limitations.",
                "Odysseus was a remarkable mortal, although his greatest strength was not physical power but intelligence. After the Trojan War, he spent ten years attempting to return home to Ithaca. Despite facing monsters, storms and divine opposition, his resourcefulness helped him survive his extraordinary journey.",
            ],
            nextState: null
        }
    },
    achievements: {
        low: {
            message: [
                "I overthrew Kronos and defeated the Titans, establishing the reign of Olympus.",
                "I defeated Typhon, a monstrous creature whose power threatened the entire cosmos.",
                "I freed my siblings from Kronos and ended his tyrannical reign."
            ],
            nextState: null
        },
        medium: {
            message: [
                "I liberated my siblings from Kronos and united them against the Titans. Our victory ended the reign of my father and established the age of the Olympian gods.",
                "I defeated Typhon, a monstrous offspring of Gaia and Tartarus. His immense strength threatened the authority of Olympus, but my thunderbolts ultimately overcame him.",
                "I freed the Cyclopes and the Hundred-Handed Ones from their imprisonment. Their strength and craftsmanship proved invaluable in securing our victory against the Titans."
            ],
            nextState: null
        },
        high: {
            message: [
                "One of my greatest achievements was winning the Titanomachy, my friend. For ten years, the Olympians struggled against the Titans. By freeing the Cyclopes and the Hundred-Handed Ones and securing their allegiance, I turned the tide of the war and established a new age of divine rule.",
                "Defeating Typhon was among my greatest triumphs. According to Hesiod, this monstrous offspring of Gaia and Tartarus possessed a hundred serpent heads. Had he prevailed, he could have become ruler of gods and mortals. I overcame him with my thunderbolts and cast him into Tartarus.",
                "Following our victory against the Titans, I established a new order among the gods. My brothers and I divided the cosmos by drawing lots, while other deities received their own honours and responsibilities. My greatest accomplishment was not merely winning a war, but establishing a lasting divine kingdom."
            ],
            nextState: null
        }
    },
    weaknesses: {
        low: {
            message: [
                "Weaknesses? You speak to the king of the gods, mortal.",
                "Even the gods must respect the power of fate. Beyond that, my weaknesses are none of your concern.",
                "Many have attempted to discover my weaknesses. Few have lived to celebrate their discoveries."
            ],
            nextState: null
        },
        medium: {
            message: [
                "I possess tremendous power, but even I cannot always escape the influence of fate. The ancient Greeks believed that destiny could impose limitations upon gods and mortals alike.",
                "My temper has occasionally clouded my judgement. Many myths describe the consequences of my anger, demonstrating that even divine power must be exercised with restraint.",
                "Like my father Kronos, I have feared being overthrown. A prophecy concerning the children of Metis once caused me to take extraordinary measures to protect my throne.",
            ],
            nextState: null
        },
        high: {
            message: [
                "Between us, my friend, I have not always been the wisest of rulers. My pride and temper have frequently caused unnecessary conflict. The ancient Greeks understood that possessing extraordinary power does not necessarily make someone virtuous. Even the king of the gods has much to learn about patience and restraint.",
                "Perhaps my greatest fear has been suffering the same fate as my father. Kronos overthrew Uranus, and I subsequently overthrew Kronos. When I learned that Metis might bear a son destined to surpass me, I acted out of fear. It seems that even gods can become trapped by the mistakes of previous generations.",
                "During my battle with Typhon, I discovered that even my strength had limitations. According to one account, he temporarily defeated me and removed the sinews from my hands and feet. Without the assistance of Hermes and Aegipan, I might never have recovered. Even the mightiest ruler sometimes needs help.",
            ],
            nextState: null
        }
    },
    relationships: {
        low: {
            message: [
                "The other gods recognise my authority, though they do not always agree with my decisions.",
                "My relationships with the Olympians are complicated, mortal. Even gods have their disagreements.",
                "Poseidon rules the seas, Hades rules the Underworld, and I rule the heavens. We each have our responsibilities."
            ],
            nextState: null
        },
        medium: {
            message: [
                "My brother Poseidon and I share considerable respect for one another, although our pride occasionally brings us into conflict. We are both powerful gods accustomed to exercising authority over our respective kingdoms.",
                "I have great respect for my daughter Athena. Her wisdom and strategic thinking make her a valuable adviser, although she does not always agree with my decisions.",
                "My brother Hades and I are generally respectful. He governs the Underworld while I govern the heavens. Despite his fearsome reputation among mortals, he performs an essential role in maintaining the balance of the cosmos.",
            ],
            nextState: null
        },
        high: {
            message: [
                "Ruling Olympus is rather like managing an enormous family, my friend! Poseidon is proud, Hera is fiercely protective of her position, Athena is thoughtful, and Ares is terribly impulsive. Each possesses remarkable qualities, but bringing such powerful personalities together is no simple task.",
                "My relationship with Poseidon has always been complicated. We fought together against the Titans and divided the cosmos after our victory. However, we both possess considerable pride, and he has occasionally challenged my authority. Despite our disagreements, he remains my brother.",
                "Athena holds a special place among my children. Her wisdom, patience and strategic thinking distinguish her from many of the other Olympians. She frequently assists mortal heroes, including Odysseus and Perseus, demonstrating that intelligence can achieve what strength alone cannot.",
            ],
            nextState: null
        }
    },
    duties: {
        low: {
            message: [
                "I govern Olympus and maintain order among the gods. My duties are endless, mortal.",
                "I oversee the affairs of gods and mortals. The cosmos does not govern itself.",
                "I listen to prayers, settle disputes and ensure that divine law is upheld."
            ],
            nextState: null
        },
        medium: {
            message: [
                "Much of my time is spent settling disagreements between the gods. Poseidon is stubborn, Ares is impatient, and Hera rarely lets a disagreement go unresolved.",
                "I watch over the mortal world, listen to prayers and ensure that sacred oaths are respected. There is rarely a shortage of matters requiring my attention.",
                "I oversee the heavens, bringing rain to the lands below and commanding the storms. Between that and governing Olympus, I find little time to rest."
            ],
            nextState: null
        },
        high: {
            message: [
                "Where do I begin, my friend? I settle disputes between the gods, listen to the prayers of mortals and maintain order throughout the cosmos. Just this morning, I could scarcely enjoy my nectar without another matter requiring my attention. Such is the life of a king!",
                "I spend much of my time watching over your world, my friend. Farmers seek my blessing for rainfall, travellers pray for protection, and rulers ask for wisdom and justice. I cannot grant every wish, of course, but the affairs of mortals are never far from my thoughts.",
                "Governing Olympus keeps me remarkably busy! Athena offers her counsel, Hermes brings news from the mortal world, and Ares is forever finding something to quarrel over. I must balance their competing interests while maintaining peace among the gods. Believe me, commanding thunder is the easier task!"
            ],
            nextState: null
        }
    },
};









const zeusConversationFlows = {
    awaitingUserMood: {
        positive: {
            low: { 
                message: [
                    "Good for you, mortal.",
                    "At least something is going well in your mortal life.",
                    "Then you have little reason to complain."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "I am pleased to hear that.",
                    "May your good fortune continue, mortal.",
                    "It is good to hear that your spirits are high."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Wonderful news, my dear friend!",
                    "Your happiness brings joy even to Olympus!",
                    "Excellent! May the heavens continue to smile upon you."
                ],
                nextState: null
            },
        },
        negative: {
            low: {
                message: [
                    "Remain strong, mortal.",
                    "Even Gods must endure difficult days.",
                    "Do not lose courage in the face of hardship."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "Even the darkest storms eventually pass.",
                    "Take heart, mortal. Tomorrow brings new opportunities.",
                    "Even the gods face difficult times. You are not alone."
                ],
                nextState: null
            },
            high: {
                message: [
                    "I am sorry to hear that, my friend.",
                    "Even the mightiest thunderclouds eventually give way to sunshine.",
                    "Be kind to yourself, my dear friend. You need not face every challenge alone."
                ],
                nextState: null
            },
        },
        neutral: {
            low: {
                message: [
                    "Very well, mortal.",
                    "An uneventful day, it seems.",
                    "I suppose there are worse things."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "May your day improve.",
                    "Perhaps the Fates have something pleasant in store for you.",
                    "Not every day must be extraordinary, mortal."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Perhaps I can brighten your day, my friend!",
                    "May the winds of fortune bring you something wonderful today!",
                    "Even a quiet day can hold unexpected treasures, my dear friend."
                ],
                nextState: null
            }
        }
    },
    awaitingUserAnimal: {
        mythical: {
            low: {
                message: [
                    "Even the gods have reason to fear certain legendary beasts.",
                    "Such creatures are better admired from a distance, mortal."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "A good choice. Pegasus eventually came to Olympus, where he carried my thunderbolts.",
                    "A good choice. My son Heracles once defeated the Hydra, a serpent that grew new heads whenever one was severed.",
                    "A wise choice, and they have their uses. Cerberus guards the entrance to my brother Hades' kingdom, preventing the dead from escaping."
                ],
                nextState: null
            },
            high: {
                message: [
                    "A magnificent choice, my friend! I once battled Typhon, a monstrous creature who threatened the very existence of Olympus.",
                    "A magnificent choice, my friend! Have you heard of the Chimera? The hero Bellerophon defeated it while riding the magnificent winged horse Pegasus.",
                    "A magnificent choice, my friend! My son Perseus defeated Medusa, whose gaze could turn mortals to stone. Pegasus sprang forth when she was slain."
                ],
                nextState: null
            }
        },
        dog: {
            low: {
                message: [
                    "Loyal creatures. Cerberus certainly serves my brother well.",
                    "Even Hades appreciates the company of a faithful hound.",
                    "Their loyalty is admirable, unlike that of certain mortals."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My brother Hades keeps Cerberus, a three-headed hound who guards the Underworld.",
                    "The legendary hound Laelaps possessed the extraordinary ability to catch anything it pursued.",
                    "Odysseus had a faithful dog named Argos, who recognised his master after twenty years apart."
                ],
                nextState: null
            },
            high: {
                message: [
                    "A fine choice, my friend! I once turned Laelaps and the Teumessian Fox to stone, for one could never fail to catch and the other could never be caught.",
                    "You would appreciate the tale of Argos. He waited twenty years for Odysseus to return, recognising him even beneath his disguise.",
                    "Ah! Even the mighty Heracles respected Cerberus. Bringing the three-headed hound from the Underworld was his final labour."
                ],
                nextState: null
            }
        },
        cat: {
            low: {
                message: [
                    "Proud creatures. The Nemean Lion was particularly troublesome.",
                    "They carry themselves like royalty, despite possessing no throne.",
                    "Proud creatures indeed. My son Heracles once faced a lion of extraordinary strength."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "The Nemean Lion possessed a hide that ordinary weapons could not penetrate.",
                    "Dionysus is often depicted alongside panthers, creatures associated with his divine power.",
                    "My son Heracles wore the skin of the Nemean Lion as armour after completing his first labour."
                ],
                nextState: null
            },
            high: {
                message: [
                    "A fine choice, my friend! Magnificent creatures! My son Heracles defeated the Nemean Lion using his bare hands, for no ordinary weapon could pierce its hide.",
                    "A fine choice, my friend! Dionysus would certainly approve! Panthers are among the animals most closely associated with him.",
                    "A fine choice, my friend! The ancient Sphinx possessed the body of a lion and challenged travellers with a riddle. Only Oedipus succeeded in answering it."
                ],
                nextState: null
            }
        },
        bird: {
            low: {
                message: [
                    "At least you appreciate the creatures of my domain.",
                    "The eagle is my sacred animal, as every mortal should know.",
                    "Athena favours the owl, though I prefer the mighty eagle."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "The eagle is my sacred animal, representing my authority over the heavens.",
                    "A wise choise. My daughter Athena is associated with the owl, a symbol of wisdom and knowledge.",
                    "A good choice, mortal. The peacock is sacred to Hera. Its magnificent feathers are said to bear the eyes of Argus."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Excellent taste, my friend! The eagle has long been my sacred companion, symbolising my authority over gods and mortals.",
                    "A fine choice, my friend! Hera placed the hundred eyes of her servant Argus upon the tail of the peacock, creating its magnificent appearance.",
                    "A fine choice, my friend! My son Heracles once faced the Stymphalian Birds, fearsome creatures that he frightened from their hiding place with a bronze rattle."
                ],
                nextState: null
            }
        },
        sea: {
            low: {
                message: [
                    "Perhaps you should speak with Poseidon instead.",
                    "Creatures of my brother's kingdom. How predictable.",
                    "The sea belongs to Poseidon. I prefer the heavens."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "Dolphins are sacred to Poseidon and appear throughout the legends of ancient Greece.",
                    "The sea monster Scylla once threatened Odysseus during his long journey home.",
                    "Poseidon is often depicted alongside hippocampi, creatures with the bodies of horses and the tails of fish."
                ],
                nextState: null
            },
            high: {
                message: [
                    "My brother Poseidon would approve! According to legend, a dolphin helped persuade Amphitrite to become his wife.",
                    "Have you heard of Arion? This gifted musician was rescued from the sea by a dolphin after singing one final song.",
                    "The oceans hold extraordinary mysteries. Odysseus once navigated between Scylla and Charybdis, two fearsome dangers of the sea."
                ],
                nextState: null
            }
        },
        reptile: {
            low: {
                message: [
                    "Apollo once defeated a serpent of considerable power.",
                    "Serpents appear in many of our legends, mortal.",
                    "The Hydra was a particularly troublesome creature."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "Not something I would choose. My son Apollo defeated the great serpent Python at Delphi, where his famous oracle was established.",
                    "Not something I would choose. The serpent is associated with Asclepius, the god of medicine and healing.",
                    "Not something I would choose. Ladon was a mighty serpent-like dragon who guarded the golden apples of the Hesperides."
                ],
                nextState: null
            },
            high: {
                message: [
                    "A fascinating choice! Apollo defeated the serpent Python at Delphi, which became one of the most important religious sites in ancient Greece.",
                    "A fascinating choice! My son Heracles defeated the Hydra with help from Iolaus, who sealed its wounds to prevent new heads from growing.",
                    "A fascinating choice! Asclepius carried a staff entwined with a serpent. Remarkably, mortals still use this symbol to represent medicine today!"
                ],
                nextState: null
            }
        },
        farm: {
            low: {
                message: [
                    "Humble creatures, mortal, but essential to the prosperity of your kind.",
                    "An interesting choice. Mortals have depended upon such creatures for generations.",
                    "I respect their usefulness. Even the greatest mortal kingdoms depend upon their livestock."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "A fine choice, mortal! Such creatures have served humanity for generations, providing nourishment, companionship and assistance in cultivating the land.",
                    "I have considerable respect for such animals. Many of my worshippers depended upon their livestock and prayed to me for favourable weather to sustain them.",
                    "You would be surprised how many farm animals hold significance among the gods. My wife Hera holds cows sacred, while my brother Poseidon has a particular fondness for horses."
                ],
                nextState: null
            },
            high: {
                message: [
                    "A wonderful choice, my friend! I have watched generations of mortals raise animals and cultivate their lands. Their livestock provide nourishment, clothing and assistance with their daily labour. I take great pleasure in sending favourable rains to those who tend their lands with care.",
                    "Ah, the humble creatures of the countryside! You may not associate them with the grandeur of Olympus, but many hold a special place among the gods. Horses are sacred to Poseidon, cows to my beloved Hera, and goats remind me of my childhood upon Crete.",
                    "I admire your choice, my friend! In the days when mortals built magnificent temples in my honour, their livelihoods often depended upon the animals they raised. Farmers would seek my blessing for gentle rains and fertile pastures. Their prosperity reminds me that even the humblest creatures deserve our appreciation."
                ],
                nextState: null
            }
        }
    },
    awaitingFatherConfirm: {
        no: {
            low: {                
                message: 'So be it mortal.',
                nextState: null
            },
            medium: {
                message: 'So be it mortal.',
                nextState: null                
            },
            high: {
                message: 'So be it mortal.',
                nextState: null                
            }
        },
        yes: {
            low: {
                message: [
                    "Kronos wielded a sickle crafted by Gaia, which he used to overthrow his father Ouranos.",
                    "Following his defeat, Kronos was imprisoned in Tartarus alongside many of the other Titans.",
                    "Kronos ruled during the Golden Age, when mortals were said to live without hardship or suffering."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My grandmother Gaia crafted a great sickle and asked her children to challenge Ouranos. Kronos alone agreed to confront his father, allowing the Titans to establish their rule over the cosmos.",
                    "The Greeks celebrate a festival called the Kronia in honour of my father. It marked the harvest and recalls the abundance and prosperity associated with his reign.",
                    "Although Kronos was imprisoned in Tartarus following his defeat, not every tradition describes this as his final fate. Some accounts describe him ruling over the Isles of the Blessed."
                ],
                nextState: null
            },
            high: {
                message: [
                    "My father's story began long before my birth, my friend. Ouranos imprisoned some of his children, causing great suffering to Gaia. She fashioned a sickle and asked the Titans to challenge him. Kronos alone accepted, overthrowing his father and establishing the reign of the Titans.",
                    "Despite his reputation, my father was honoured through an ancient Greek festival called the Kronia. During these celebrations, masters and enslaved people could feast together, temporarily setting aside social divisions. The festival recalled the legendary Golden Age, when humanity was believed to live in peace and abundance.",
                    "My father's fate differs between ancient traditions. Although many accounts describe his imprisonment in Tartarus, others place him upon the Isles of the Blessed, a paradise reserved for fortunate souls. The poet Pindar described Kronos ruling there, suggesting that his story did not necessarily end with his defeat.",
                    "Mortals sometimes confuse my father Kronos with Chronos, the personification of time. Despite their similar names, they were originally distinct figures in Greek mythology. Later traditions sometimes combined their identities, which helped create the familiar association between Kronos and the passage of time."
                ],
                nextState: null
            }
        }
    },
    awaitingMotherConfirm: {
        no: {
            low: {                
                message: 'So be it, mortal.',
                nextState: null
            },
            medium: {
                message: 'Very well. What else would you like to know?',
                nextState: null                
            },
            high: {
                message: 'Of course, my friend! There are many other stories we can explore.',
                nextState: null                
            }
        },   
        yes: {
            low: {
                message: [
                    "Rhea deceived Kronos by presenting him with a stone wrapped in swaddling clothes instead of me.",
                    "My mother was associated with motherhood, fertility and the nurturing of life.",
                    "Rhea was the daughter of Gaia and Ouranos, making her one of the original Titans."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My mother concealed me on the island of Crete. According to some traditions, warriors known as the Kouretes clashed their shields to prevent Kronos from hearing my cries.",
                    "Rhea was often depicted alongside lions, which reflected her association with the natural world. Ancient Greeks also closely associated her with the mother goddess Cybele.",
                    "My mother belonged to the first generation of Titans. Despite being the wife of Kronos, she ultimately defied him to protect her youngest child and preserve the future of the Olympians."
                ],
                nextState: null
            },
            high: {
                message: [
                    "My mother showed remarkable courage, my friend. With guidance from Gaia and Ouranos, she travelled to Crete to give birth to me in secret. She then presented Kronos with a stone wrapped in swaddling clothes. His desperation to preserve his throne prevented him from recognising her deception.",
                    "According to ancient traditions, my mother entrusted my protection to the Kouretes, armed guardians who danced and clashed their shields to conceal my cries. These stories became closely connected with religious traditions on Crete, where caves and mountains were regarded as sacred places.",
                    "Rhea was more than simply the mother of the Olympians. Ancient Greeks honoured her as a mother goddess associated with fertility and the nurturing of life. She was frequently depicted with lions and became closely associated with mountain worship, music and ritual dancing."
                ],
                nextState: null
            }
        }    
    },
    awaitingSiblingConfirm: {
        no: {
            low: {
                message: "So be it, mortal.",
                nextState: null
            },
            medium: {
                message: "Very well. What else would you like to know?",
                nextState: null
            },
            high: {
                message: "Of course, my friend! There are plenty of other stories we can explore.",
                nextState: null
            }
        },
        yes: {
            low: {
                message: [
                    "Poseidon commands more than the seas. He is also associated with earthquakes and horses.",
                    "Hades governs the dead, but he is not the god of death itself. That responsibility belongs to Thanatos.",
                    "Hestia rejected marriage and devoted herself to protecting the sacred hearth."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My brother Poseidon once competed with Athena to become the patron deity of Athens. He offered a saltwater spring, but the Athenians ultimately favoured Athena's gift of an olive tree.",
                    "My brother Hades possesses a helmet that grants invisibility. The Cyclopes provided him with this remarkable object, just as they provided Poseidon with his trident and me with my thunderbolt.",
                    "Hera was particularly revered in Argos and on the island of Samos. Magnificent temples were constructed in her honour, reflecting her importance within ancient Greek religion."
                ],
                nextState: null
            },
            high: {
                message: [
                    "My sister Demeter's grief over the disappearance of Persephone nearly brought humanity to ruin. When her daughter was permitted to return for part of each year, the earth became fertile once more. Their story was central to the Eleusinian Mysteries, among the most significant religious traditions of ancient Greece.",
                    "Unlike many of my relatives, Hestia sought neither power nor glory. When Poseidon and Apollo wished to marry her, she instead vowed to remain unmarried. Her sacred flame represented the stability of homes and communities. Though her mythology contains fewer adventures, her importance to everyday Greek life was immense.",
                    "Many mortals misunderstand my brother Hades, my friend. Although he rules the Underworld, he is not inherently evil. His kingdom maintains the natural order by providing a destination for departed souls. He was also associated with the wealth beneath the earth, including precious metals and fertile soil."
                ],
                nextState: null
            }
        },
    },
    awaitingChildrenConfirm: {
        no: {
            low: {
                message: "So be it, mortal.",
                nextState: null
            },
            medium: {
                message: "Very well. What else would you like to know?",
                nextState: null
            },
            high: {
                message: "Of course, my friend! What else shall we discuss?",
                nextState: null
            }
        },
        yes: {
            low: {
                message: [
                    "Athena emerged from my head fully grown and armed. A rather extraordinary entrance, even for a goddess.",
                    "Hermes stole Apollo's cattle on the very day of his birth. That boy has always been troublesome.",
                    "My son Heracles completed twelve seemingly impossible labours. Strength worthy of my bloodline."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My son Dionysus certainly had an unusual beginning. After his mother Semele perished, I carried him within my own thigh until he was ready to be born. Even among gods, that is quite remarkable.",
                    "I am particularly proud of Perseus. With assistance from Athena and Hermes, he defeated Medusa without looking directly into her eyes. He later rescued Andromeda from a fearsome sea monster.",
                    "My daughter Artemis treasures her independence. She prefers the company of wild creatures to the grandeur of Olympus. I granted her wish to remain unmarried, and she continues to guard the wilderness."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Hermes! That mischievous boy never ceases to amuse me. On the very day of his birth, he stole Apollo's cattle and invented the lyre from a tortoise shell. He eventually offered the instrument to Apollo to settle their quarrel. With such cunning and charm, who better to serve as my divine messenger?",
                    "My daughter Athena is a source of tremendous pride, my friend. I remember the dreadful pain in my head before she emerged, fully grown and dressed for battle! She possesses a wisdom that even I admire. While her brother Ares rushes into conflict, Athena understands that a clever mind can overcome the mightiest opponent.",
                    "Few of my children have endured as much as Heracles. The Nemean Lion, the many-headed Hydra and even Cerberus stood between him and the completion of his twelve labours. Yet he persevered through every challenge. He now resides among us on Olympus, having earned his immortality through remarkable courage and determination."
                ],
                nextState: null
            }
        }
    },
        ////////////////////////////////////////////////////////////////////////////////////////////////////////////
        /////////////////////////THESE ARE UNIQUE ONES THE VALUES INSIDE WILL NEED TO CHANGE////////////////////////  
        /////////////////////////THESE ARE UNIQUE ONES THE VALUES INSIDE WILL NEED TO CHANGE////////////////////////  
        /////////////////////////THESE ARE UNIQUE ONES THE VALUES INSIDE WILL NEED TO CHANGE////////////////////////        
        /////////////////////////THESE ARE UNIQUE ONES THE VALUES INSIDE WILL NEED TO CHANGE////////////////////////  
        ////////////////////////////////////////////////////////////////////////////////////////////////////////////

    awaitingFamilyConfirm: {
        poseidon: {
            no: {
                low: {
                    message: "So be it, mortal.",
                    nextState: null
                },
                medium: {
                    message: "Very well. What else would you like to know?",
                    nextState: null
                },
                high: {
                    message: "Of course, my friend! What else shall we discuss?",
                    nextState: null
                }
            },
            low: {
                message: [
                    "Poseidon is my brother, ruler of the seas and bearer of the trident. His temper is almost as fearsome as mine.",
                    "My brother commands the oceans, earthquakes and horses. A mighty god, though he would do well to remember who rules Olympus."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "Poseidon fought beside me against the Titans. After our victory, we drew lots to divide the world. He received the seas, Hades the Underworld, and I claimed the heavens. A fitting arrangement I feel.",
                    "My brother once competed with Athena for the patronage of Athens. He struck the earth with his trident, producing a saltwater spring, but Athena's olive tree won the favour of the people. He was most displeased!"
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, Poseidon! My brother is a formidable god, though his temper has caused me no shortage of trouble. He once pursued the mortal Odysseus across the seas for blinding his son, Polyphemus. I eventually permitted Odysseus to return home. Even divine grudges must come to an end!",
                    "Poseidon stood beside me during our war against the Titans, wielding the magnificent trident forged by the Cyclopes. I have never doubted his strength, my friend, though his stubbornness tests my patience. When the thunder roars and the oceans rage, you can imagine what our disagreements are like!"
                ],
                nextState: null
            }
        },
        hades: {
            low: {
                message: [
                    "Hades is my elder brother and ruler of the Underworld. He governs the dead while I rule the heavens.",
                    "My brother Hades rarely leaves his kingdom beneath the earth. He is a stern god who takes his duties seriously."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "Hades received dominion over the Underworld when we divided the world. Do not mistake him for the god of death, mortal. That duty belongs to Thanatos. My brother governs those who have already departed.",
                    "My brother fought alongside me against the Titans. The Cyclopes gifted him a helmet that renders its wearer invisible. A formidable possession, though I much prefer the unmistakable roar of my thunderbolt!"
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, Hades! Mortals often fear my brother, yet he is among the most dutiful of the gods. He governs a vast kingdom beneath the earth, maintaining order among the countless departed souls. He rarely visits Olympus, but I respect his devotion to the responsibilities entrusted to him.",
                    "My brother is wealthier than many mortals could possibly imagine! All the precious metals and riches buried beneath the earth belong to his realm. His kingdom may lack the splendour of my Olympus, but do not underestimate his power, my friend. Even the gods respect the boundaries of his domain."
                ],
                nextState: null
            }
        },
        hera: {
            low: {
                message: [
                    "Hera is my sister and wife, Queen of Olympus and goddess of marriage. She commands great respect among the gods.",
                    "Hera rules beside me on Olympus. She is proud, powerful and possesses a temper that rivals even my own."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "Hera is my wife and Queen of Olympus. She watches over marriage, women and childbirth. We have our disagreements, mortal, and believe me, she is not one to surrender an argument easily!",
                    "My wife holds the peacock particularly dear. She placed the eyes of her faithful servant Argus upon its feathers after his death. A magnificent tribute, though the circumstances surrounding it caused me considerable trouble."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, Hera! Few possess the courage to challenge me as openly as she does. She once conspired with other Olympians to bind me and seize my authority. Naturally, their rebellion failed! Yet I admire her determination, my friend. Olympus would certainly be a quieter place without her.",
                    "My wife is a magnificent goddess, though our marriage has weathered more storms than even I care to count. Mortals once honoured her at great sanctuaries in Argos and Samos, seeking her blessings upon their marriages and families. She takes her responsibilities most seriously, and rightly so."
                ],
                nextState: null
            }
        },
        demeter: {
            low: {
                message: [
                    "Demeter is my sister, goddess of agriculture and the harvest. Without her blessings, mortals would struggle to survive.",
                    "My sister Demeter governs the fertility of the earth. Even the mightiest kingdoms depend upon her generosity."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My sister Demeter is responsible for the crops that sustain your kind. When Hades took her daughter Persephone to the Underworld, her grief left the earth barren. Even I had to intervene.",
                    "Demeter once entrusted the mortal Triptolemus with the knowledge of agriculture. She sent him across the world to teach mankind how to cultivate the land. A generous gift from my sister, indeed."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, Demeter! Never underestimate my sister's determination. When Persephone disappeared into the Underworld, Demeter refused to let the crops grow until her daughter was returned. I sent Hermes to negotiate with Hades, for even I could not allow mankind to perish over a family dispute!",
                    "My sister was greatly honoured at Eleusis, where mortals gathered to celebrate the sacred mysteries of Demeter and Persephone. Their ceremonies were guarded with remarkable secrecy. I admire the devotion she inspires, my friend, though I would prefer that mortals remember who provides the rain for her harvests!"
                ],
                nextState: null
            }
        },
        hestia: {
            low: {
                message: [
                    "Hestia is my eldest sister, goddess of the hearth and home. She prefers peace to the quarrels of Olympus.",
                    "My sister Hestia tends the sacred hearth. She is among the few Olympians who rarely test my patience."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My sister Hestia rejected marriage despite receiving proposals from Poseidon and Apollo. She swore an oath to remain unmarried, and I granted her a place of honour at every hearth.",
                    "Hestia has little interest in power or rivalry. Mortals once honoured her with offerings before their feasts, recognising her importance to the household. A wise tradition, if you ask me."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, Hestia! My eldest sister possesses a patience that I confess I do not share. Whilst the other gods argue over kingdoms, honours and influence, she quietly tends our sacred hearth. I hold her in the highest regard, my friend. Even the King of Olympus appreciates a little peace!",
                    "Hestia was the first of my siblings swallowed by our father Kronos and the last to emerge when I freed them. Despite all she endured, she seeks neither vengeance nor glory. She brings warmth and harmony to our halls, something even my mighty thunderbolts cannot accomplish."
                ],
                nextState: null
            }
        },
        rhea: {
            low: {
                message: [
                    "Rhea is my mother, a mighty Titan and mother of the Olympian gods. Without her courage, I would not stand before you.",
                    "My mother Rhea saved me from the clutches of Kronos. Even the King of Olympus owes her a great debt."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My mother Rhea concealed me on the island of Crete, presenting Kronos with a stone wrapped in cloth instead. My foolish father swallowed it without question! Her cunning ensured my survival.",
                    "Rhea is the daughter of Gaia and Ouranos, and mother to six of us Olympian gods. She endured much under my father's rule, yet found the courage to defy him when I was born."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, my dear mother! When she hid me on Crete, the Kouretes clashed their weapons against their shields to conceal my cries from Kronos. Had my father discovered me, the world might look very different today. I owe my mother more than even the treasures of Olympus could repay.",
                    "My mother possesses a strength that requires neither thunderbolts nor armies. Mortals once honoured her as a great mother goddess, associating her with mountains, lions and sacred music. I hold her in tremendous regard, my friend. Without her defiance, Kronos might still sit upon the throne that is rightfully mine!"
                ],
                nextState: null
            }
        },
        kronos: {
            low: {
                message: [
                    "Kronos is my father and former ruler of the Titans. His reign ended when I claimed my rightful place as king.",
                    "My father swallowed my siblings to prevent his overthrow. His foolishness ultimately brought about his downfall."
                ],
                nextState: null
            },
            medium: {
                message: [
                    "My father Kronos overthrew his own father, Ouranos, with a sickle provided by Gaia. Yet he feared suffering the same fate at the hands of his children. How fitting that I fulfilled his greatest fear!",
                    "Kronos ruled during what mortals remember as the Golden Age, a time of peace and abundance. Yet beneath that prosperous reign lay a ruler so terrified of losing his throne that he swallowed his own children."
                ],
                nextState: null
            },
            high: {
                message: [
                    "Ah, my father! Kronos believed that swallowing his children would secure his reign for eternity. My mother outwitted him, and I eventually freed my siblings before leading them into a war that lasted ten years. He underestimated me, my friend, and paid dearly for his arrogance!",
                    "Despite our bitter history, I cannot deny my father's significance. Mortals once celebrated the Kronia festival in his honour, sharing feasts regardless of social standing in remembrance of his Golden Age. He was once a mighty ruler, but his fear of losing power became his greatest weakness."
                ],
                nextState: null
            }
        }
    }
}




const zeus = {
    default: zeusDefault,
    conversationFlows: zeusConversationFlows
}

module.exports = {
    zeus
};