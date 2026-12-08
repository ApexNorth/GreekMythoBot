
/**
 * Stores Zeus specific predefined respones for conversation branches.
 * Responses are organised by conversation state, recognised intent,
 * and the users favour level (low, medium, or high).
 * 
 * Each response contains an array of message variations, and a 
 * nextState property which determines where the conversation can 
 * continue into another branch, or returns to the default intent
 * system.
 * 
 * used by the conversation response builder to retrieve the
 * appropriate response
 */
const conversationFlows = {
    awaitingUserMood: {
        positive: {
            low: { 
                message: [
                    "Good for you, mortal.",
                    "At least something is going well in your mortal life.",
                    "Then you have little reason to complain."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "I am pleased to hear that.",
                    "May your good fortune continue, mortal.",
                    "It is good to hear that your spirits are high."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Wonderful news, my dear friend!",
                    "Your happiness brings joy even to Olympus!",
                    "Excellent! May the heavens continue to smile upon you."
                ],
                nextState: null,
                godState: null
            },
        },
        negative: {
            low: {
                message: [
                    "Remain strong, mortal.",
                    "Even Gods must endure difficult days.",
                    "Do not lose courage in the face of hardship."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Even the darkest storms eventually pass.",
                    "Take heart, mortal. Tomorrow brings new opportunities.",
                    "Even the gods face difficult times. You are not alone."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "I am sorry to hear that, my friend.",
                    "Even the mightiest thunderclouds eventually give way to sunshine.",
                    "Be kind to yourself, my dear friend. You need not face every challenge alone."
                ],
                nextState: null,
                godState: null
            },
        },
        neutral: {
            low: {
                message: [
                    "Very well, mortal.",
                    "An uneventful day, it seems.",
                    "I suppose there are worse things."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "May your day improve.",
                    "Perhaps the Fates have something pleasant in store for you.",
                    "Not every day must be extraordinary, mortal."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Perhaps I can brighten your day, my friend!",
                    "May the winds of fortune bring you something wonderful today!",
                    "Even a quiet day can hold unexpected treasures, my dear friend."
                ],
                nextState: null,
                godState: null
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
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "A good choice. Pegasus eventually came to Olympus, where he carried my thunderbolts.",
                    "A good choice. My son Heracles once defeated the Hydra, a serpent that grew new heads whenever one was severed.",
                    "A wise choice, and they have their uses. Cerberus guards the entrance to my brother Hades' kingdom, preventing the dead from escaping."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "A magnificent choice, my friend! I once battled Typhon, a monstrous creature who threatened the very existence of Olympus.",
                    "A magnificent choice, my friend! Have you heard of the Chimera? The hero Bellerophon defeated it while riding the magnificent winged horse Pegasus.",
                    "A magnificent choice, my friend! My son Perseus defeated Medusa, whose gaze could turn mortals to stone. Pegasus sprang forth when she was slain."
                ],
                nextState: null,
                godState: null
            }
        },
        dog: {
            low: {
                message: [
                    "Loyal creatures. Cerberus certainly serves my brother well.",
                    "Even Hades appreciates the company of a faithful hound.",
                    "Their loyalty is admirable, unlike that of certain mortals."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My brother Hades keeps Cerberus, a three-headed hound who guards the Underworld.",
                    "The legendary hound Laelaps possessed the extraordinary ability to catch anything it pursued.",
                    "Odysseus had a faithful dog named Argos, who recognised his master after twenty years apart."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "A fine choice, my friend! I once turned Laelaps and the Teumessian Fox to stone, for one could never fail to catch and the other could never be caught.",
                    "You would appreciate the tale of Argos. He waited twenty years for Odysseus to return, recognising him even beneath his disguise.",
                    "Ah! Even the mighty Heracles respected Cerberus. Bringing the three-headed hound from the Underworld was his final labour."
                ],
                nextState: null,
                godState: null
            }
        },
        cat: {
            low: {
                message: [
                    "Proud creatures. The Nemean Lion was particularly troublesome.",
                    "They carry themselves like royalty, despite possessing no throne.",
                    "Proud creatures indeed. My son Heracles once faced a lion of extraordinary strength."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "A wonderful choice, mortal! The Nemean Lion possessed a hide that ordinary weapons could not penetrate.",
                    "Dionysus is often depicted alongside panthers, creatures associated with his divine power. A good choice indeed, mortal.",
                    "A fine choice! My son Heracles wore the skin of the Nemean Lion as armour after completing his first labour."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "A fine choice, my friend! Magnificent creatures! My son Heracles defeated the Nemean Lion using his bare hands, for no ordinary weapon could pierce its hide.",
                    "A fine choice, my friend! Dionysus would certainly approve! Panthers are among the animals most closely associated with him.",
                    "A fine choice, my friend! The ancient Sphinx possessed the body of a lion and challenged travellers with a riddle. Only Oedipus succeeded in answering it."
                ],
                nextState: null,
                godState: null
            }
        },
        bird: {
            low: {
                message: [
                    "At least you appreciate the creatures of my domain.",
                    "The eagle is my sacred animal, as every mortal should know.",
                    "Athena favours the owl, though I prefer the mighty eagle."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "The eagle is my sacred animal, representing my authority over the heavens.",
                    "A wise choise. My daughter Athena is associated with the owl, a symbol of wisdom and knowledge.",
                    "A good choice, mortal. The peacock is sacred to Hera. Its magnificent feathers are said to bear the eyes of Argus."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Excellent taste, my friend! The eagle has long been my sacred companion, symbolising my authority over gods and mortals.",
                    "A fine choice, my friend! Hera placed the hundred eyes of her servant Argus upon the tail of the peacock, creating its magnificent appearance.",
                    "A fine choice, my friend! My son Heracles once faced the Stymphalian Birds, fearsome creatures that he frightened from their hiding place with a bronze rattle."
                ],
                nextState: null,
                godState: null
            }
        },
        sea: {
            low: {
                message: [
                    "Perhaps you should speak with Poseidon instead.",
                    "Creatures of my brother's kingdom. How predictable.",
                    "The sea belongs to Poseidon. I prefer the heavens."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Dolphins are sacred to Poseidon and appear throughout the legends of ancient Greece.",
                    "The sea monster Scylla once threatened Odysseus during his long journey home.",
                    "Poseidon is often depicted alongside hippocampi, creatures with the bodies of horses and the tails of fish."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "My brother Poseidon would approve! According to legend, a dolphin helped persuade Amphitrite to become his wife.",
                    "Have you heard of Arion? This gifted musician was rescued from the sea by a dolphin after singing one final song.",
                    "The oceans hold extraordinary mysteries. Odysseus once navigated between Scylla and Charybdis, two fearsome dangers of the sea."
                ],
                nextState: null,
                godState: null
            }
        },
        reptile: {
            low: {
                message: [
                    "Apollo once defeated a serpent of considerable power.",
                    "Serpents appear in many of our legends, mortal.",
                    "The Hydra was a particularly troublesome creature."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Not something I would choose. My son Apollo defeated the great serpent Python at Delphi, where his famous oracle was established.",
                    "Not something I would choose. The serpent is associated with Asclepius, the god of medicine and healing.",
                    "Not something I would choose. Ladon was a mighty serpent-like dragon who guarded the golden apples of the Hesperides."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "A fascinating choice! Apollo defeated the serpent Python at Delphi, which became one of the most important religious sites in ancient Greece.",
                    "A fascinating choice! My son Heracles defeated the Hydra with help from Iolaus, who sealed its wounds to prevent new heads from growing.",
                    "A fascinating choice! Asclepius carried a staff entwined with a serpent. Remarkably, mortals still use this symbol to represent medicine today!"
                ],
                nextState: null,
                godState: null
            }
        },
        farm: {
            low: {
                message: [
                    "Humble creatures, mortal, but essential to the prosperity of your kind.",
                    "An interesting choice. Mortals have depended upon such creatures for generations.",
                    "I respect their usefulness. Even the greatest mortal kingdoms depend upon their livestock."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "A fine choice, mortal! Such creatures have served humanity for generations, providing nourishment, companionship and assistance in cultivating the land.",
                    "I have considerable respect for such animals. Many of my worshippers depended upon their livestock and prayed to me for favourable weather to sustain them.",
                    "You would be surprised how many farm animals hold significance among the gods. My wife Hera holds cows sacred, while my brother Poseidon has a particular fondness for horses."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "A wonderful choice, my friend! I have watched generations of mortals raise animals and cultivate their lands. Their livestock provide nourishment, clothing and assistance with their daily labour. I take great pleasure in sending favourable rains to those who tend their lands with care.",
                    "Ah, the humble creatures of the countryside! You may not associate them with the grandeur of Olympus, but many hold a special place among the gods. Horses are sacred to Poseidon, cows to my beloved Hera, and goats remind me of my childhood upon Crete.",
                    "I admire your choice, my friend! In the days when mortals built magnificent temples in my honour, their livelihoods often depended upon the animals they raised. Farmers would seek my blessing for gentle rains and fertile pastures. Their prosperity reminds me that even the humblest creatures deserve our appreciation."
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingFatherConfirm: {
        no: {
            low: {                
                message: 'So be it mortal.',
                nextState: null,
                godState: null
            },
            medium: {
                message: 'So be it mortal.',
                nextState: null,
                godState: null              
            },
            high: {
                message: 'So be it mortal.',
                nextState: null,
                godState: null             
            }
        },
        yes: {
            low: {
                message: [
                    "Kronos wielded a sickle crafted by Gaia, which he used to overthrow his father Ouranos.",
                    "Following his defeat, Kronos was imprisoned in Tartarus alongside many of the other Titans.",
                    "Kronos ruled during the Golden Age, when mortals were said to live without hardship or suffering."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "My grandmother Gaia crafted a great sickle and asked her children to challenge Ouranos. Kronos alone agreed to confront his father, allowing the Titans to establish their rule over the cosmos.",
                    "The Greeks celebrate a festival called the Kronia in honour of my father. It marked the harvest and recalls the abundance and prosperity associated with his reign.",
                    "Although Kronos was imprisoned in Tartarus following his defeat, not every tradition describes this as his final fate. Some accounts describe him ruling over the Isles of the Blessed."
                ],
                nextState: null,
                godState: 'kronos'
            },
            high: {
                message: [
                    "My father's story began long before my birth, my friend. Ouranos imprisoned some of his children, causing great suffering to Gaia. She fashioned a sickle and asked the Titans to challenge him. Kronos alone accepted, overthrowing his father and establishing the reign of the Titans.",
                    "Despite his reputation, my father was honoured through an ancient Greek festival called the Kronia. During these celebrations, masters and enslaved people could feast together, temporarily setting aside social divisions. The festival recalled the legendary Golden Age, when humanity was believed to live in peace and abundance.",
                    "My father's fate differs between ancient traditions. Although many accounts describe his imprisonment in Tartarus, others place him upon the Isles of the Blessed, a paradise reserved for fortunate souls. The poet Pindar described Kronos ruling there, suggesting that his story did not necessarily end with his defeat.",
                    "Mortals sometimes confuse my father Kronos with Chronos, the personification of time. Despite their similar names, they were originally distinct figures in Greek mythology. Later traditions sometimes combined their identities, which helped create the familiar association between Kronos and the passage of time."
                ],
                nextState: null,
                godState: 'kronos'
            }
        }
    },
    awaitingMotherConfirm: {
        no: {
            low: {                
                message: 'So be it, mortal.',
                nextState: null,
                godState: null
            },
            medium: {
                message: 'Very well. What else would you like to know?',
                nextState: null,
                godState: null               
            },
            high: {
                message: 'Of course, my friend! There are many other stories we can explore.',
                nextState: null,
                godState: null     
            }
        },   
        yes: {
            low: {
                message: [
                    "Rhea deceived Kronos by presenting him with a stone wrapped in swaddling clothes, for him to eat instead of me.",
                    "My mother was associated with motherhood, fertility and the nurturing of life.",
                    "Rhea was the daughter of Gaia and Ouranos, making her one of the original Titans."
                ],
                nextState: null,
                godState: 'rhea'
            },
            medium: {
                message: [
                    "My mother concealed me on the island of Crete. According to some traditions, warriors known as the Kouretes clashed their shields to prevent Kronos from hearing my cries.",
                    "Rhea was often depicted alongside lions, which reflected her association with the natural world. The Greeks also closely associate her with the mother goddess Cybele.",
                    "My mother belonged to the first generation of Titans. Despite being the wife of Kronos, she ultimately defied him to protect her youngest child and preserve the future of the Olympians."
                ],
                nextState: null,
                godState: 'rhea'
            },
            high: {
                message: [
                    "My mother showed remarkable courage, my friend. With guidance from Gaia and Ouranos, she travelled to Crete to give birth to me in secret. She then presented Kronos with a stone wrapped in swaddling clothes for him to eat instead of me! His desperation to preserve his throne prevented him from recognising her deception.",
                    "According to tradition, my mother entrusted my protection to the Kouretes, armed guardians who danced and clashed their shields to conceal my cries lest Kronos find and swallow me!",
                    "Rhea was more than simply the mother of the Olympians. The Greeks honour her as a mother goddess associated with fertility and the nurturing of life. She was frequently depicted with lions and became closely associated with mountain worship, music and ritual dancing."
                ],
                nextState: null,
                godState: 'rhea'
            }
        }    
    },
    awaitingSiblingConfirm: {
        poseidon: {
            low: {
                message: [
                    "My brother Poseidon commands the seas, earthquakes and horses. A formidable god, though hardly my equal.",
                    "Poseidon rules the oceans and wields a magnificent trident. His temper is almost as troublesome as his pride."
                ],
                nextState: null,
                godState: 'poseidon'
            },
            medium: {
                message: [
                    "Ah, Poseidon! My brother commands the seas and shakes the very foundations of the earth with his trident. He possesses tremendous power, though his temper frequently causes trouble! Shall I tell you about his contest for Athens or his rivalry with Odysseus?",
                    "Poseidon rules the oceans whilst I command the heavens. We share considerable power and, unfortunately, a rather stubborn nature! Would you like to hear about his contest for Athens or his pursuit of Odysseus?"
                ],
                nextState: 'awaitingPoseidonDetail',
                godState: 'poseidon'
            },
            high: {
                message: [
                    "Ah, my dear brother Poseidon! When his temper erupts, the oceans rage and the earth trembles beneath your feet. Naturally, I understand the occasional need for a dramatic display of power! Though between us, young mortal, my brother takes defeat rather poorly. Shall I tell you about his contest for Athens or his extraordinary grudge against Odysseus?",
                    "Poseidon commands a magnificent kingdom beneath the waves, young mortal. His power is extraordinary, his pride enormous, and his patience practically nonexistent! Ha! I suppose those qualities run in our family. I love my brother dearly, though he provides me with endless entertainment. Would you like to hear about his contest for Athens or his rivalry with Odysseus?"
                ],
                nextState: 'awaitingPoseidonDetail',
                godState: 'poseidon'
            }
        },
        hades: {
            low: {
                message: [
                    "My brother Hades rules the Underworld and commands the riches beneath the earth. His kingdom is essential to the order of the cosmos.",
                    "Hades governs the departed, mortal. He is not the god of death itself. That responsibility belongs to Thanatos."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Ah, Hades! Mortals frequently misunderstand my brother. He governs the departed with considerable authority and rarely involves himself in our quarrels upon Olympus. Shall I tell you about his marriage to Persephone or his encounter with my son Heracles and the mighty Cerberus?",
                    "My brother Hades commands the Underworld and possesses immense riches beneath the earth. His kingdom may lack the splendour of Olympus, but its importance is undeniable. Would you like to hear about Persephone or his fearsome guardian Cerberus?"
                ],
                nextState: 'awaitingHadesDetail',
                godState: null
            },
            high: {
                message: [
                    "Ah, my brother Hades! Your kind often fears him, young mortal, yet he performs one of the most important duties in the cosmos. He maintains order amongst the departed whilst the rest of my family quarrels endlessly upon Olympus. Frankly, I sometimes envy his solitude! Shall I tell you about Persephone or the occasion when my son Heracles ventures into his kingdom to retrieve Cerberus?",
                    "Hades possesses a magnificent kingdom, unimaginable riches and a rather unusual three-headed companion! Admittedly, his choice of surroundings is considerably gloomier than my own, but I hold great respect for my brother. Unlike Poseidon, he rarely challenges my patience! Would you like to hear about his marriage to Persephone or the tale of Heracles and Cerberus?"
                ],
                nextState: 'awaitingHadesDetail',
                godState: null
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. Poseidon, Hades, Hera, Demeter or Hestia?",
                    "Which of my siblings interests you? Poseidon, Hades, Hera, Demeter or Hestia?"
                ],
                nextState: 'awaitingSiblingConfirm',
                godState: null
            },
            medium: {
                message: [
                    "Very well! Shall I tell you about Poseidon, Hades, Hera, Demeter or Hestia?",
                    "Each of my siblings possesses remarkable qualities, mortal. Which interests you most? Poseidon, Hades, Hera, Demeter or Hestia?"
                ],
                nextState: 'awaitingSiblingConfirm',
                godState: null
            },
            high: {
                message: [
                    "Excellent, young mortal! Shall we explore the mighty Poseidon, the mysterious Hades, the formidable Hera, the nurturing Demeter or the wise Hestia?",
                    "Ah, my family provides no shortage of magnificent stories! Which of my dear siblings captures your curiosity? Poseidon, Hades, Hera, Demeter or Hestia?"
                ],
                nextState: 'awaitingSiblingConfirm',
                godState: null
            }
        },
        no: {
            low: {
                message: [
                    "So be it, mortal.",
                    "Very well. Choose another subject."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! My family provides enough drama without discussing them further.",
                    "As you wish, mortal. What else interests you?"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ha! Perhaps that is for the best, young mortal. Even the King of Olympus requires an occasional break from his family!",
                    "As you wish! There are plenty of magnificent tales within my realm that do not involve my troublesome siblings. What else shall we explore?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingPoseidonDetail: {
        athens: {
            low: {
                message: [
                    "Poseidon and Athena compete for the patronage of Athens. My brother offers a saltwater spring, whilst my daughter offers an olive tree. The mortals favour Athena.",
                    "My brother loses Athens to Athena. Apparently, even the power of the oceans cannot compete with a particularly useful tree."
                ],
                nextState: null,
                godState: 'poseidon'
            },
            medium: {
                message: [
                    "Poseidon strikes the ground with his magnificent trident, producing a spring of saltwater. Athena simply plants an olive tree, providing the mortals with food, oil and timber. Naturally, they favour her gift! My brother commands the oceans themselves, yet somehow loses a contest to a tree. Ha!",
                    "My brother Poseidon and my daughter Athena both desire the patronage of Athens. Poseidon demonstrates his tremendous power by creating a saltwater spring, whilst Athena offers something considerably more practical: an olive tree. The mortals choose Athena, much to my brother's displeasure! He certainly does not appreciate defeat."
                ],
                nextState: null,
                godState: 'poseidon'
            },
            high: {
                message: [
                    "HA! Ah, forgive me, young mortal, but this particular tale never fails to amuse me! My brother Poseidon strikes the earth with his mighty trident, producing a magnificent spring of saltwater. My daughter Athena simply presents the mortals with an olive tree, offering food, oil and timber. They choose Athena! Imagine possessing dominion over every ocean in existence, only to lose a contest to a TREE! Naturally, I take tremendous pride in my daughter's wisdom.",
                    "Ah, the contest for Athens! My brother arrives with all the grandeur one expects from the ruler of the seas. He strikes the earth, producing a spring of saltwater, undoubtedly expecting the mortals to marvel at his power. Athena, however, understands what humanity truly needs and offers an olive tree. Her wisdom secures victory! Between us, young mortal, I find my brother's reaction almost as entertaining as the contest itself. Perhaps I ought to send him some olives!"
                ],
                nextState: null,
                godState: 'poseidon'
            }
        },
        odysseus: {
            low: {
                message: [
                    "Odysseus blinds Polyphemus, a Cyclops and son of Poseidon. My brother consequently makes his journey home to Ithaca considerably more difficult.",
                    "Poseidon pursues Odysseus across the seas after the mortal blinds his son. Odysseus foolishly reveals his identity, allowing my brother to direct his vengeance."
                ],
                nextState: null,
                godState: 'poseidon'
            },
            medium: {
                message: [
                    "Odysseus blinds the Cyclops Polyphemus to escape his cave. His plan is rather ingenious, until the foolish mortal announces his true name whilst sailing away! Polyphemus calls upon his father Poseidon for vengeance, and my brother ensures that Odysseus faces tremendous difficulties upon his journey home. Pride certainly causes trouble, mortal!",
                    "My brother Poseidon holds a tremendous grudge against Odysseus for blinding his son Polyphemus. He summons storms and makes the mortal's journey across the seas extraordinarily difficult. Athena supports Odysseus, however, and I eventually send Hermes to command Calypso to release him. Keeping peace between gods and mortals is hardly a simple occupation!"
                ],
                nextState: null,
                godState: 'poseidon'
            },
            high: {
                message: [
                    "Ah, Odysseus! A mortal of extraordinary intelligence and occasionally spectacular foolishness! He escapes the Cyclops Polyphemus by introducing himself as Nobody and blinding the creature. A magnificent deception! Yet as he sails away, his pride overwhelms his judgement and he announces his true name. Polyphemus calls upon his father Poseidon, and my brother makes the journey home an absolute nightmare! I admire confidence, young mortal, but announcing your identity to the furious son of a god is hardly an act of wisdom!",
                    "My brother certainly knows how to hold a grudge, young mortal! When Odysseus blinds his son Polyphemus, Poseidon unleashes his fury upon the mortal's journey home. Storms rage, ships perish, and Odysseus struggles for years to return to Ithaca. My daughter Athena champions his cause, and I eventually command Hermes to secure his release from Calypso. I understand my brother's anger as a father, but even I recognise that there comes a time to put one's grievances aside. Poseidon, unfortunately, requires rather more convincing!"
                ],
                nextState: null,
                godState: 'poseidon'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. Athens or Odysseus?",
                    "Which interests you? His contest for Athens or his pursuit of Odysseus?"
                ],
                nextState: 'awaitingPoseidonDetail',
                godState: 'poseidon'
            },
            medium: {
                message: [
                    "Very well! Shall I recount my brother's defeat at Athens or his rather extraordinary grudge against Odysseus?",
                    "Both tales demonstrate my brother's remarkable stubbornness! Would you prefer to hear about Athens or Odysseus?"
                ],
                nextState: 'awaitingPoseidonDetail',
                godState: 'poseidon'
            },
            high: {
                message: [
                    "Excellent, young mortal! Shall I recount how my magnificent daughter Athena defeats Poseidon at Athens, or how Odysseus discovers precisely how long my brother can hold a grudge?",
                    "Ah, both tales provide me with considerable amusement! Would you prefer to hear how my brother loses Athens to an olive tree or how Odysseus earns himself the wrath of the oceans?"
                ],
                nextState: 'awaitingPoseidonDetail',
                godState: 'poseidon'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "As you wish. Let us leave my brother to his oceans."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! My brother provides enough drama without discussing him further.",
                    "As you wish, mortal. There are plenty of other magnificent tales within my realm."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ha! Perhaps that is for the best, young mortal. If Poseidon hears me recounting his defeats, Olympus may require considerably better drainage!",
                    "As you wish! Let us leave my brother to his waves and grievances. Fortunately, the King of Olympus possesses plenty of other magnificent stories to share!"
                ],
                nextState: null,
                godState: null
            }
        }  
    },
    awaitingHadesDetail: {
        persephone: {
            low: {
                message: [
                    "Hades takes Persephone to the Underworld with my consent. Demeter's grief causes the land to grow barren, forcing me to intervene.",
                    "Persephone consumes pomegranate seeds in the Underworld, binding her to my brother's kingdom for a portion of each year."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My brother Hades desires Persephone as his wife, and I grant him permission to take her to the Underworld. Unfortunately, neither of us consults Demeter! Her grief causes the crops to wither, threatening humanity with starvation. I intervene and arrange for Persephone to divide her time between her mother and my brother.",
                    "When Hades takes Persephone to his kingdom, Demeter refuses to allow the earth to flourish. I send Hermes to retrieve her, but Persephone consumes pomegranate seeds before leaving, binding her to the Underworld for part of each year. When she returns to Demeter, the land flourishes once more. Even the seasons reflect the quarrels of my family!"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Persephone! My brother Hades desires her as his queen, and I grant him permission to take her to his kingdom. In my infinite wisdom, I neglect to consult her mother, Demeter. A rather considerable oversight, I admit! Demeter's grief causes the earth to grow barren, and humanity faces starvation. I send Hermes to retrieve Persephone, but the pomegranate seeds she consumes bind her to the Underworld for part of each year. Even the King of Olympus occasionally underestimates the determination of a mother!",
                    "The tale of Persephone demonstrates the extraordinary devotion of my sister Demeter, young mortal. When Hades takes her daughter to the Underworld, Demeter refuses to nurture the land until Persephone returns. I cannot permit humanity to suffer, so I arrange a compromise. Persephone spends part of each year with Hades and the remainder with her mother. When they reunite, the earth bursts into life! I take pride in restoring order, though I reluctantly acknowledge my involvement in creating the problem!"
                ],
                nextState: null,
                godState: null
            }
        },
        cerberus: {
            low: {
                message: [
                    "Cerberus is the three-headed hound that guards the Underworld. My son Heracles captures him as the final of his twelve labours.",
                    "Hades permits Heracles to take Cerberus, provided he overpowers the creature without weapons. Naturally, my son succeeds."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My brother Hades keeps a rather unusual companion named Cerberus, a fearsome three-headed hound that prevents the departed from escaping his kingdom. As his final labour, Heracles must bring the creature to King Eurystheus. Hades permits this, provided my son uses no weapons. Naturally, Heracles succeeds! He possesses the strength of his father, after all.",
                    "Heracles ventures into the Underworld to retrieve Cerberus as the final of his twelve labours. My brother grants him permission, but insists that he captures the beast without weapons. Heracles overpowers the magnificent creature with his bare hands and presents it to Eurystheus. The terrified king demands its immediate return! Ha! Hardly the behaviour one expects from a king."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Cerberus! Most beings desire a loyal companion, but my brother apparently considers one head insufficient! His magnificent hound guards the gates of the Underworld, preventing the departed from escaping. When my son Heracles must retrieve the creature for his final labour, Hades permits him to do so without weapons. Heracles overpowers the beast and presents it to Eurystheus, who is absolutely terrified! Ha! My son ventures into the kingdom of the dead, yet that cowardly king cannot even bear the sight of a dog!",
                    "Imagine the courage of my magnificent son, young mortal! Heracles descends into the Underworld to retrieve Cerberus, a monstrous hound possessing three fearsome heads. My brother Hades permits him to take the creature on the condition that he uses no weapons. Naturally, Heracles triumphs through sheer strength and determination! He presents Cerberus to Eurystheus before returning him safely to my brother. I admire Hades for granting him the opportunity, though I suspect he appreciates having his beloved guardian back!"
                ],
                nextState: null,
                godState: null
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. Persephone or Cerberus?",
                    "Which interests you? Persephone or the guardian of the Underworld, Cerberus?"
                ],
                nextState: 'awaitingHadesDetail',
                godState: null
            },
            medium: {
                message: [
                    "Very well! Shall I recount the tale of Persephone or explain how my son Heracles captures Cerberus?",
                    "Would you prefer to hear about Persephone and the changing seasons or my brother's rather unusual guardian, Cerberus?"
                ],
                nextState: 'awaitingHadesDetail',
                godState: null
            },
            high: {
                message: [
                    "Excellent, young mortal! Shall I recount how Persephone's story shapes the very seasons of your world or how my magnificent son Heracles overpowers the fearsome Cerberus?",
                    "Ah, both tales are worthy of your curiosity! Would you prefer a tale of divine family disputes involving Persephone or an extraordinary adventure involving my son Heracles and Cerberus?"
                ],
                nextState: 'awaitingHadesDetail',
                godState: null
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "As you wish. Let us leave Hades to his kingdom."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! Perhaps a subject with considerably more sunlight interests you.",
                    "As you wish, mortal. There are plenty of other remarkable tales beyond the gates of the Underworld."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ha! Very well, young mortal. I must admit, I prefer the splendour of Olympus to the gloomy depths of my brother's kingdom! What else shall we explore?",
                    "As you wish! Let us leave my brother to his riches, his departed subjects and his rather extraordinary dog. The King of Olympus possesses plenty of other magnificent stories to share!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingChildrenConfirm: {
        no: {
            low: {
                message: "So be it, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Very well. What else would you like to know?",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! What else shall we discuss?",
                nextState: null,
                godState: null
            }
        },
        yes: {
            low: {
                message: [
                    "Then name one, mortal. Athena, Ares, Hermes or another of my children.",
                    "Which child interests you? I cannot read your thoughts."
                ],
                nextState: 'awaitingChildrenConfirm',
                godState: null
            },
            medium: {
                message: [
                    "Very well! Does Athena's wisdom, Hermes' cunning or Ares' strength interest you?",
                    "Perhaps you wish to hear of Heracles, Perseus, Apollo or Artemis? Choose one, mortal."
                ],
                nextState: 'awaitingChildrenConfirm',
                godState: null
            },
            high: {
                message: [
                    "With pleasure, my friend! Shall we explore Athena's wisdom, Hermes' mischief or the fiery temperament of Ares?",
                    "There are magnificent stories to share! Heracles and his labours, Perseus and his adventures, or perhaps Dionysus and Persephone? The choice is yours!"
                ],
                nextState: 'awaitingChildrenConfirm',
                godState: null
            }
        },
        athena: {
            low: {
                message: [
                    "Athena commands wisdom and strategic warfare. Unlike her brother Ares, she understands the value of thought before action.",
                    "My daughter Athena possesses a formidable intellect. Her wisdom is worthy of her divine heritage."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "Athena is among my wisest children. Her rivalry with Poseidon over Athens and her contest with Arachne demonstrate her remarkable talents. Which story interests you?",
                    "My daughter Athena commands wisdom, craftsmanship and strategic warfare. She guides heroes such as Perseus and Odysseus, though her own birth is equally remarkable. Which tale shall I recount?"
                ],
                nextState: 'awaitingAthenaDetail',
                godState: 'athena'
            },
            high: {
                message: [
                    "Athena fills me with tremendous pride! She outwits Poseidon to claim Athens, guides Perseus against Medusa and protects Odysseus on his journey home. Which of her accomplishments interests you most?",
                    "Few of my children possess Athena's extraordinary intellect. From her remarkable birth to her rivalry with Poseidon and her contest with Arachne, she never ceases to impress me. Which tale shall I recount?"
                ],
                nextState: 'awaitingAthenaDetail',
                godState: 'athena'
            }
        },
        ares: {
            low: {
                message: [
                    "Ares commands the brutal fury of warfare. His strength is considerable, though his judgement leaves much to be desired.",
                    "My son Ares thrives upon conflict. He possesses the courage of a hundred mortal warriors, yet precious little of Athena's wisdom."
                ],
                nextState: null,
                godState: 'ares'
            },
            medium: {
                message: [
                    "Ares delights in the chaos of battle, though his recklessness frequently causes him trouble. His encounter with Diomedes during the Trojan War and his imprisonment inside a bronze jar are particularly good examples. Which tale interests you, mortal?",
                    "My son Ares possesses tremendous strength, but patience and intelligence are hardly his greatest qualities. Shall I tell you of his defeat during the Trojan War or his rather unfortunate imprisonment by two giants?"
                ],
                nextState: 'awaitingAresDetail',
                godState: 'ares'
            },
            high: {
                message: [
                    "Ares! That troublesome son of mine possesses enough courage to challenge an entire army, yet rarely possesses the sense to consider the consequences! His encounter with Diomedes during the Trojan War and his imprisonment inside a bronze jar make for rather entertaining tales. Which shall I share with you, young mortal?",
                    "I admire my son's strength and courage, but by Olympus, does he test my patience! Imagine the mighty god of war wounded by a mortal during the Trojan War, or trapped inside a bronze jar by two giants! Even I struggle to contain my laughter. Which story captures your curiosity?"
                ],
                nextState: 'awaitingAresDetail',
                godState: 'ares'
            }
        },
        hermes: {
            low: {
                message: [
                    "Hermes serves as my divine messenger. His cunning proves invaluable, though his endless mischief frequently tests my patience.",
                    "My son Hermes protects travellers, merchants and even thieves. He also guides departed souls to the Underworld. A rather unusual collection of responsibilities."
                ],
                nextState: null,
                godState: 'hermes'
            },
            medium: {
                message: [
                    "Hermes carries my commands across the heavens and the mortal realm. His cunning is remarkable, though it frequently lands him in trouble. Shall I tell you how he steals Apollo's cattle or how he overcomes the hundred-eyed giant Argus?",
                    "My son Hermes possesses a silver tongue and a wonderfully cunning mind. He puts both to good use, whether stealing Apollo's cattle or rescuing Io from Argus at my command. Which tale interests you, mortal?"
                ],
                nextState: 'awaitingHermesDetail',
                godState: 'hermes'
            },
            high: {
                message: [
                    "Hermes! That boy causes trouble before he even spends a full day in this world! He steals Apollo's cattle and somehow charms his way out of punishment. Yet his cunning also serves me well when I command him to overcome the hundred-eyed Argus. Which of these tales shall I share with you, young mortal?",
                    "Few gods possess the resourcefulness of my son Hermes. He can deceive even his fellow Olympians, though I assure you he cannot fool me so easily! Shall I recount his theft of Apollo's cattle or the ingenious manner in which he rescues Io from Argus? Both are excellent examples of his extraordinary cunning!"
                ],
                nextState: 'awaitingHermesDetail',
                godState: 'hermes'
            }
        },
        apollo: {
            low: {
                message: [
                    "Apollo commands music, prophecy, healing and archery. My son possesses considerable talent, though he is certainly not short of pride.",
                    "Apollo speaks through his oracle at Delphi. Kings and ordinary mortals alike seek his guidance, though interpreting his prophecies is another matter entirely."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My son Apollo confronts the great serpent Python at Delphi and slays it with his bow. He establishes his oracle there, where mortals seek his divine wisdom. His skill with a bow certainly makes me proud!",
                    "Apollo possesses remarkable musical talent. When the satyr Marsyas challenges him to a musical contest, my son emerges victorious. Though I admire his abilities, his treatment of those who challenge him can be rather severe."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Apollo brings magnificent music to the halls of Olympus, young mortal! Rather amusingly, his beloved lyre comes from Hermes, who offers it to him after stealing his cattle. One son causes me trouble, the other demands justice, and somehow I end up with music! Such is life as the father of gods.",
                    "My son Apollo commands both healing and disease, a formidable combination! During the Trojan War, the Greek king Agamemnon dishonours one of his priests, so Apollo unleashes a plague upon the Greek army with his arrows. My son certainly inherits my temper! Mortals would do well to treat his priests with greater respect."
                ],
                nextState: null,
                godState: null
            }
        },
        artemis: {
            low: {
                message: [
                    "Artemis commands the hunt and protects the wilderness. My daughter values her independence and has little patience for mortals who disrespect her domain.",
                    "Artemis is the twin sister of Apollo. Whilst he delights in music and prophecy, she prefers the forests and mountains. Both possess remarkable skill with the bow."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Even as a young goddess, Artemis knows precisely what she desires. She sits upon my knee and requests eternal maidenhood, a bow and the freedom to roam the mountains. Naturally, I grant her wishes. I admire a daughter who knows her own mind!",
                    "A mortal hunter named Actaeon stumbles upon Artemis whilst she bathes. My daughter transforms him into a stag, and his own hunting dogs turn against him. Her privacy is sacred, mortal, and her temper is every bit as formidable as mine."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Artemis fills me with pride, young mortal! Whilst other gods delight in magnificent temples and lavish celebrations, my daughter asks me for a bow, loyal companions and the freedom of the mountains. I gladly grant her wishes. Not even the splendour of Olympus compares to the wilderness in her eyes!",
                    "A mortal queen named Niobe boasts that she is superior to Leto, the mother of Artemis and Apollo, simply because she has more children. The arrogance! My twins defend their mother's honour, striking down Niobe's children with their arrows. Their devotion to Leto is unquestionable, though even I recognise the severity of their vengeance."
                ],
                nextState: null,
                godState: null
            }
        },
        heracles: {
            low: {
                message: [
                    "Heracles possesses strength beyond that of ordinary mortals. Such is the power of my bloodline.",
                    "My son Heracles faces twelve formidable labours. Few mortals possess the courage to endure even one."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Heracles faces creatures that strike terror into the hearts of mortals. Among his twelve labours are the Nemean Lion, the many-headed Hydra and Cerberus himself.",
                    "My son Heracles possesses extraordinary strength, yet his greatest challenges demand more than muscle. Courage, endurance and ingenuity are equally important to his success."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Heracles! What a magnificent son! The Nemean Lion possesses a hide that no ordinary weapon can pierce, yet Heracles overcomes the beast with his bare hands. Such strength is truly worthy of Zeus!",
                    "My son Heracles endures twelve seemingly impossible labours, facing monsters and even descending into the Underworld. Through his courage and perseverance, he earns immortality and a rightful place among us on Olympus. Few heroes inspire such pride in me!"
                ],
                nextState: null,
                godState: null
            }
        },
        perseus: {
            low: {
                message: [
                    "Perseus confronts Medusa, whose gaze turns mortals to stone. He possesses courage worthy of my bloodline.",
                    "My son Perseus is a formidable hero. He relies upon cunning as well as strength."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Perseus confronts the fearsome Medusa without meeting her deadly gaze. Using a polished shield as a mirror, he overcomes a creature that few mortals dare approach.",
                    "My son Perseus receives divine assistance from Athena and Hermes. Their gifts and guidance allow him to confront dangers that ordinary mortals cannot hope to survive."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Perseus demonstrates that courage and intelligence are a magnificent combination! Medusa turns those who meet her gaze to stone, yet my son uses the reflection of his shield to overcome her. A clever victory indeed!",
                    "My son Perseus confronts Medusa and rescues Andromeda from a fearsome sea monster. With divine assistance and remarkable courage, he proves himself worthy of his heritage. Naturally, I expect nothing less from a son of Zeus!"
                ],
                nextState: null,
                godState: null
            }
        },
        dionysus: {
            low: {
                message: [
                    "Dionysus commands wine, celebration and theatre. His festivities are rarely peaceful affairs.",
                    "My son Dionysus embodies both joy and madness. Mortals underestimate his power at their peril."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Dionysus brings celebration and theatrical performances to mortals. Yet beneath his joyful nature lies a formidable and unpredictable divine power.",
                    "My son Dionysus possesses an unusual claim to fame. He is twice-born, first from his mother Semele and then from my own thigh. Few gods possess such an extraordinary origin!"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Dionysus! Wherever my son travels, music, dancing and celebration follow. His followers find freedom from their everyday troubles, though his power also brings madness to those who disrespect him.",
                    "Dionysus is no ordinary god of celebration, my friend! He inspires theatre, transforms mortal gatherings and challenges the boundaries of order itself. Even Olympus becomes considerably more lively in his presence!"
                ],
                nextState: null,
                godState: null
            }
        },
        persephone: {
            low: {
                message: [
                    "Persephone is my daughter and Queen of the Underworld. She divides her time between two realms.",
                    "My daughter Persephone shares dominion over the Underworld with Hades. Her absence brings great sorrow to Demeter."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Persephone reigns beside Hades in the Underworld. When she returns to her mother Demeter, the earth flourishes. When she departs, the land grows barren.",
                    "My daughter Persephone connects the realms of the living and the dead. Her return brings joy to Demeter and renewed fertility to the mortal world."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Persephone holds a remarkable position within my divine family. She is both the beloved daughter of Demeter and the formidable Queen of the Underworld. Her journey between these realms shapes the very seasons of your world!",
                    "When Persephone resides beneath the earth, Demeter's sorrow leaves the land barren. Upon her daughter's return, flowers bloom and crops flourish once more. Such is the extraordinary influence my family holds over the mortal realm!"
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingFamilyConfirm: {
        no: {
            low: {
                message: "So be it, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Very well. What else would you like to know?",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! What else shall we discuss?",
                nextState: null,
                godState: null
            }
        },
        poseidon: {
            low: {
                message: [
                    "Poseidon is my brother, ruler of the seas and bearer of the trident. His temper is almost as fearsome as mine.",
                    "My brother commands the oceans, earthquakes and horses. A mighty god, though he would do well to remember who rules Olympus."
                ],
                nextState: null,
                godState: 'poseidon'
            },
            medium: {
                message: [
                    "Poseidon fought beside me against the Titans. After our victory, we drew lots to divide the world. He received the seas, Hades the Underworld, and I claimed the heavens. A fitting arrangement I feel.",
                    "My brother once competed with Athena for the patronage of Athens. He struck the earth with his trident, producing a saltwater spring, but Athena's olive tree won the favour of the people. He was most displeased!"
                ],
                nextState: null,
                godState: 'poseidon'
            },
            high: {
                message: [
                    "Ah, Poseidon! My brother is a formidable god, though his temper has caused me no shortage of trouble. He once pursued the mortal Odysseus across the seas for blinding his son, Polyphemus. I eventually permitted Odysseus to return home. Even divine grudges must come to an end!",
                    "Poseidon stood beside me during our war against the Titans, wielding the magnificent trident forged by the Cyclopes. I have never doubted his strength, my friend, though his stubbornness tests my patience. When the thunder roars and the oceans rage, you can imagine what our disagreements are like!"
                ],
                nextState: null,
                godState: 'poseidon'
            }
        },
        hades: {
            low: {
                message: [
                    "Hades is my elder brother and ruler of the Underworld. He governs the dead while I rule the heavens.",
                    "My brother Hades rarely leaves his kingdom beneath the earwe justh. He is a stern god who takes his duties seriously."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Hades received dominion over the Underworld when we divided the world. Do not mistake him for the god of death, mortal. That duty belongs to Thanatos. My brother governs those who have already departed.",
                    "My brother fought alongside me against the Titans. The Cyclopes gifted him a helmet that renders its wearer invisible. A formidable possession, though I much prefer the unmistakable roar of my thunderbolt!"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Hades! Mortals often fear my brother, yet he is among the most dutiful of the gods. He governs a vast kingdom beneath the earth, maintaining order among the countless departed souls. He rarely visits Olympus, but I respect his devotion to the responsibilities entrusted to him.",
                    "My brother is wealthier than many mortals could possibly imagine! All the precious metals and riches buried beneath the earth belong to his realm. His kingdom may lack the splendour of my Olympus, but do not underestimate his power, my friend. Even the gods respect the boundaries of his domain."
                ],
                nextState: null,
                godState: null
            }
        },
        hera: {
            low: {
                message: [
                    "Hera is my sister and wife, Queen of Olympus and goddess of marriage. She commands great respect among the gods.",
                    "Hera rules beside me on Olympus. She is proud, powerful and possesses a temper that rivals even my own."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Hera is my wife and Queen of Olympus. She watches over marriage, women and childbirth. We have our disagreements, mortal, and believe me, she is not one to surrender an argument easily!",
                    "My wife holds the peacock particularly dear. She placed the eyes of her faithful servant Argus upon its feathers after his death. A magnificent tribute, though the circumstances surrounding it caused me considerable trouble."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Hera! Few possess the courage to challenge me as openly as she does. She once conspired with other Olympians to bind me and seize my authority. Naturally, their rebellion failed! Yet I admire her determination, my friend. Olympus would certainly be a quieter place without her.",
                    "My wife is a magnificent goddess, though our marriage has weathered more storms than even I care to count. Mortals once honoured her at great sanctuaries in Argos and Samos, seeking her blessings upon their marriages and families. She takes her responsibilities most seriously, and rightly so."
                ],
                nextState: null,
                godState: null
            }
        },
        demeter: {
            low: {
                message: [
                    "Demeter is my sister, goddess of agriculture and the harvest. Without her blessings, mortals would struggle to survive.",
                    "My sister Demeter governs the fertility of the earth. Even the mightiest kingdoms depend upon her generosity."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My sister Demeter is responsible for the crops that sustain your kind. When Hades took her daughter Persephone to the Underworld, her grief left the earth barren. Even I had to intervene.",
                    "Demeter once entrusted the mortal Triptolemus with the knowledge of agriculture. She sent him across the world to teach mankind how to cultivate the land. A generous gift from my sister, indeed."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Demeter! Never underestimate my sister's determination. When Persephone disappeared into the Underworld, Demeter refused to let the crops grow until her daughter was returned. I sent Hermes to negotiate with Hades, for even I could not allow mankind to perish over a family dispute!",
                    "My sister was greatly honoured at Eleusis, where mortals gathered to celebrate the sacred mysteries of Demeter and Persephone. Their ceremonies were guarded with remarkable secrecy. I admire the devotion she inspires, my friend, though I would prefer that mortals remember who provides the rain for her harvests!"
                ],
                nextState: null,
                godState: null
            }
        },
        hestia: {
            low: {
                message: [
                    "Hestia is my eldest sister, goddess of the hearth and home. She prefers peace to the quarrels of Olympus.",
                    "My sister Hestia tends the sacred hearth. She is among the few Olympians who rarely test my patience."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My sister Hestia rejected marriage despite receiving proposals from Poseidon and Apollo. She swore an oath to remain unmarried, and I granted her a place of honour at every hearth.",
                    "Hestia has little interest in power or rivalry. Mortals once honoured her with offerings before their feasts, recognising her importance to the household. A wise tradition, if you ask me."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ah, Hestia! My eldest sister possesses a patience that I confess I do not share. Whilst the other gods argue over kingdoms, honours and influence, she quietly tends our sacred hearth. I hold her in the highest regard, my friend. Even the King of Olympus appreciates a little peace!",
                    "Hestia was the first of my siblings swallowed by our father Kronos and the last to emerge when I freed them. Despite all she endured, she seeks neither vengeance nor glory. She brings warmth and harmony to our halls, something even my mighty thunderbolts cannot accomplish."
                ],
                nextState: null,
                godState: null
            }
        },
        rhea: {
            low: {
                message: [
                    "Rhea is my mother, a mighty Titan and mother of the Olympian gods. Without her courage, I would not stand before you.",
                    "My mother Rhea saved me from the clutches of Kronos. Even the King of Olympus owes her a great debt."
                ],
                nextState: null,
                godState: 'rhea'
            },
            medium: {
                message: [
                    "My mother Rhea concealed me on the island of Crete, presenting Kronos with a stone wrapped in cloth instead. My foolish father swallowed it without question! Her cunning ensured my survival.",
                    "Rhea is the daughter of Gaia and Ouranos, and mother to six of us Olympian gods. She endured much under my father's rule, yet found the courage to defy him when I was born."
                ],
                nextState: null,
                godState: 'rhea'
            },
            high: {
                message: [
                    "Ah, my dear mother! When she hid me on Crete, the Kouretes clashed their weapons against their shields to conceal my cries from Kronos. Had my father discovered me, the world might look very different today. I owe my mother more than even the treasures of Olympus could repay.",
                    "My mother possesses a strength that requires neither thunderbolts nor armies. Mortals once honoured her as a great mother goddess, associating her with mountains, lions and sacred music. I hold her in tremendous regard, my friend. Without her defiance, Kronos might still sit upon the throne that is rightfully mine!"
                ],
                nextState: null,
                godState: 'rhea'
            }
        },
        kronos: {
            low: {
                message: [
                    "Kronos is my father and former ruler of the Titans. His reign ended when I claimed my rightful place as king.",
                    "My father swallowed my siblings to prevent his overthrow. His foolishness ultimately brought about his downfall."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "My father Kronos overthrew his own father, Ouranos, with a sickle provided by Gaia. Yet he feared suffering the same fate at the hands of his children. How fitting that I fulfilled his greatest fear!",
                    "Kronos ruled during what mortals remember as the Golden Age, a time of peace and abundance. Yet beneath that prosperous reign lay a ruler so terrified of losing his throne that he swallowed his own children."
                ],
                nextState: null,
                godState: 'kronos'
            },
            high: {
                message: [
                    "Ah, my father! Kronos believed that swallowing his children would secure his reign for eternity. My mother outwitted him, and I eventually freed my siblings before leading them into a war that lasted ten years. He underestimated me, my friend, and paid dearly for his arrogance!",
                    "Despite our bitter history, I cannot deny my father's significance. Mortals once celebrated the Kronia festival in his honour, sharing feasts regardless of social standing in remembrance of his Golden Age. He was once a mighty ruler, but his fear of losing power became his greatest weakness."
                ],
                nextState: null,
                godState: 'kronos'
            }
        },
        gaia: {
            low: {
                message: [
                    "Gaia is my grandmother and the primordial embodiment of the Earth. Even the Titans owe their existence to her.",
                    "Gaia is the mother of the Titans and the very Earth beneath your feet, mortal."
                ],
                nextState: null,
                godState: 'gaia'
            },
            medium: {
                message: [
                    "My grandmother Gaia embodies the Earth itself. She is the mother of the Titans, the Cyclopes and the Hundred-Handed Ones. Her power reaches far beyond the mountains and valleys you see before you.",
                    "Gaia is among the primordial deities, mortal. From her comes Ouranos, the heavens themselves. Together, they are the parents of the mighty Titans, including my own mother and father."
                ],
                nextState: null,
                godState: 'gaia'
            },
            high: {
                message: [
                    "Ah, Gaia! My grandmother is the very foundation upon which your world rests. From her springs an extraordinary lineage of divine beings, from the mighty Titans to the monstrous Giants. Even I recognise the immense significance of her existence!",
                    "My grandmother Gaia possesses a power unlike that of the Olympians, my friend. She embodies the Earth itself and commands the respect of gods and mortals alike. Though our interests do not always align, I recognise her rightful place among the primordial deities."
                ],
                nextState: null,
                godState: 'gaia'
            }
        },
        ouranos: {
            low: {
                message: [
                    "Ouranos is my grandfather and the primordial embodiment of the heavens. Do not confuse his power with my own.",
                    "Ouranos embodies the sky and is the father of the Titans. The throne of the cosmos belongs to me."
                ],
                nextState: null,
                godState: 'ouranos'
            },
            medium: {
                message: [
                    "My grandfather Ouranos embodies the heavens that stretch above the Earth. Together with Gaia, he is the father of the twelve original Titans, including Kronos and Rhea.",
                    "Ouranos is the primordial sky itself, whilst Gaia embodies the Earth. Their children form the mighty generation of Titans. I, however, command the heavens as King of Olympus!"
                ],
                nextState: null,
                godState: 'ouranos'
            },
            high: {
                message: [
                    "Ah, Ouranos! My grandfather embodies the vast heavens that arch above Gaia. His divine lineage stretches through the Titans and into the halls of Olympus itself. Yet it is I who commands the thunder and rules over the cosmos!",
                    "Ouranos holds a remarkable place within my family's lineage, my friend. He embodies the sky, just as Gaia embodies the Earth. From their union springs a generation of immensely powerful beings. Such is the magnificent lineage from which your king descends!"
                ],
                nextState: null,
                godState: 'ouranos'
            }
},
    },
    awaitingBattleConfirm: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null

            },
            medium: {
                message: "Very well, mortal. Perhaps another tale interests you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! There are many other stories I would happily share with you.",
                nextState: null,
                godState: null
            }
        },
        titanomachy: {
            low: {
                message: [
                    "For ten years, I fought against the Titans. Our victory ended the reign of Kronos and established Olympus.",
                    "The Titanomachy was a war for control of the cosmos. I emerged victorious and claimed the heavens."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "The Titanomachy lasted ten years, with the Olympians fighting against the Titans for control of the cosmos. Would you like to hear about my allies, Kronos or the aftermath of our victory?",
                    "My siblings and I united against Kronos and his fellow Titans. It was a long and difficult war. Shall I tell you about my allies, my confrontation with Kronos or the aftermath?"
                ],
                nextState: 'awaitingTitanomachyDetail',
                godState: null
            },
            high: {
                message: [
                    "Ah, the Titanomachy, my friend! For ten long years, neither side could secure victory. Only through courage, determination and the assistance of powerful allies did we finally overcome the Titans. Shall I tell you about my allies, Kronos or the aftermath of our victory?",
                    "The Titanomachy changed the cosmos forever, my friend! What began as a rebellion against my father became a struggle between two generations of gods. Our victory established an entirely new divine order. Would you like to hear about my allies, Kronos or the aftermath?"
                ],
                nextState: 'awaitingTitanomachyDetail',
                godState: null
            }
        },
        gigantomachy: {
            low: {
                message: [
                    "The Giants challenged the authority of Olympus. With the assistance of Heracles, we defeated them.",
                    "The Gigantomachy was an uprising against the Olympian gods. The Giants failed to overthrow us."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "The Giants rose against Olympus, but a prophecy declared that we could not defeat them without mortal assistance. Would you like to hear about the Giants, Heracles or the prophecy?",
                    "The Gigantomachy threatened the kingdom we had established. Even the gods required assistance to overcome our enemies. Shall I tell you about the Giants, Heracles or the prophecy?"
                ],
                nextState: 'awaitingGigantomachyDetail',
                godState: null
            },
            high: {
                message: [
                    "The Gigantomachy taught me an important lesson, my friend! Despite our divine strength, we could not overcome the Giants without the assistance of a mortal hero. My son Heracles proved invaluable to our victory. Would you like to hear about the Giants, Heracles or the prophecy?",
                    "Having defeated the Titans, I believed our reign was secure. Yet the Giants rose against us, threatening everything we had accomplished. Our victory required cooperation between gods and a mortal hero. Shall I tell you about the Giants, Heracles or the prophecy?"
                ],
                nextState: 'awaitingGigantomachyDetail',
                godState: null
            }
        },
        typhon: {
            low: {
                message: [
                    "Typhon was a monstrous offspring of Gaia and Tartarus. His strength was formidable, but I defeated him.",
                    "Typhon challenged my rule over the cosmos. My thunderbolts ultimately secured my victory."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Typhon possessed tremendous strength and threatened my authority over the cosmos. In one account, he even overcame me temporarily. Shall I tell you about his origins, our battle or his imprisonment?",
                    "Few creatures have challenged me as fiercely as Typhon. His power threatened the entire Olympian order. Would you like to hear about his origins, our battle or his imprisonment?"
                ],
                nextState: 'awaitingTyphonDetail',
                godState: null
            },
            high: {
                message: [
                    "Typhon was perhaps my greatest individual opponent, my friend! His monstrous appearance and extraordinary strength were enough to terrify even the gods. I discovered that my own power had limitations. Would you like to hear about his origins, our battle or his imprisonment?",
                    "I remember my confrontation with Typhon vividly! Never had a single creature posed such a threat to my kingdom. In one telling of our struggle, I required assistance to recover my strength before finally overcoming him. Shall I tell you about his origins, our battle or his imprisonment?"
                ],
                nextState: 'awaitingTyphonDetail',
                godState: null
            }
        }
    },
    awaitingTitanomachyDetail: {
        no: {
            low: {
                message: "As you wish, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Very well, mortal. Perhaps another chapter of my history interests you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! There are plenty of other tales we can explore together.",
                nextState: null,
                godState: null
            }
        },
        allies: {
            low: {
                message: [
                    "The Cyclopes forged my thunderbolts, while the Hundred-Handed Ones helped overwhelm the Titans.",
                    "My siblings, the Cyclopes and the Hundred-Handed Ones fought beside me against Kronos."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "I freed the Cyclopes from imprisonment, and in gratitude they gifted me my thunderbolts. They also provided Poseidon with his trident and Hades with his helmet of invisibility.",
                    "The Hundred-Handed Ones were invaluable allies. Each possessed one hundred arms and fifty heads, allowing them to overwhelm the Titans with enormous stones."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Without the Cyclopes, my friend, I might never have claimed the heavens! Brontes, Steropes and Arges gifted me the power of thunder and lightning after I freed them from imprisonment. Their craftsmanship helped turn the tide of the war and provided me with my most recognisable symbol of authority.",
                    "Briareus, Kottos and Gyges were extraordinary allies! These three Hundred-Handed Ones possessed strength unlike anything I had witnessed. After freeing them and offering them ambrosia and nectar, I secured their allegiance. Their contribution to our victory reminds me that even a king cannot accomplish everything alone."
                ],
                nextState: null,
                godState: null
            }
        },
        kronos: {
            low: {
                message: [
                    "Kronos fought to preserve his throne, but the prophecy of his downfall could not be avoided.",
                    "My father commanded the Titans against us. His defeat brought an end to his reign."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "My father Kronos had overthrown Ouranos and claimed authority over the cosmos. When I challenged his rule, he gathered the Titans against me, beginning a war that lasted ten years.",
                    "Kronos and his allies established themselves upon Mount Othrys, while my siblings and I fought from Mount Olympus. Neither side could secure victory until powerful allies joined our cause."
                ],
                nextState: null,
                godState: 'kronos'
            },
            high: {
                message: [
                    "My struggle against Kronos was deeply personal, my friend. He had swallowed my siblings out of fear that one of us would overthrow him. Yet his attempts to prevent the prophecy only brought it closer to fulfilment. Had he treated his children differently, perhaps our family would never have been divided by war.",
                    "For ten years, my father refused to surrender his authority. From Mount Othrys, the Titans challenged us upon Olympus. Kronos had once overthrown his own father, Ouranos, yet found himself facing the very same fate. His story is a powerful reminder of how fear and ambition can repeat themselves across generations."
                ],
                nextState: null,
                godState: 'kronos'
            }
        },
        aftermath: {
            low: {
                message: [
                    "The defeated Titans were imprisoned in Tartarus, and the Olympians assumed control of the cosmos.",
                    "My brothers and I divided the cosmos. I received the heavens, Poseidon the seas and Hades the Underworld."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Following our victory, many of the defeated Titans were imprisoned in Tartarus. The Hundred-Handed Ones remained as their guardians, ensuring they could not threaten our new kingdom.",
                    "My brothers and I drew lots to determine our kingdoms. Poseidon received the seas, Hades the Underworld and I received the heavens. The earth and Olympus remained shared between us."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Our victory marked the beginning of an entirely new age, my friend! Many of the defeated Titans were imprisoned in Tartarus, while the Hundred-Handed Ones became their guardians. Atlas received a different punishment, bearing the heavens upon his shoulders at the western edge of the world.",
                    "Winning the war was only the beginning, my friend! My brothers and I divided the cosmos by drawing lots, while the other gods received their own honours and responsibilities. I wished to establish a divine order that would endure beyond our victory. Governing that kingdom has occupied my attention ever since."
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingGigantomachyDetail: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "As you wish, mortal. Perhaps another battle interests you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! There are many other chapters of my history we can explore.",
                nextState: null,
                godState: null
            }
        },
        giants: {
            low: {
                message: [
                    "The Giants were powerful offspring of Gaia who dared challenge the authority of Olympus.",
                    "Porphyrion and Alcyoneus were among the mightiest Giants. Even they could not overthrow us."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "The Giants were born from Gaia after the blood of Ouranos fell upon the earth. They possessed tremendous strength and eventually rose against the Olympian gods.",
                    "Porphyrion and Alcyoneus were among the most formidable Giants. Alcyoneus possessed the remarkable ability to remain immortal while standing upon his native land."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "The Giants were extraordinary creatures, my friend! Born from Gaia, they possessed immense strength and challenged our authority over the cosmos. Do not confuse them with the Titans, however. The Titanomachy and the Gigantomachy were two entirely different conflicts.",
                    "Among the Giants, Porphyrion and Alcyoneus were particularly formidable. Alcyoneus could not perish while standing upon his native land. With Athena's guidance, Heracles dragged him beyond its borders, overcoming his immortality through intelligence rather than strength alone."
                ],
                nextState: null,
                godState: null
            }
        },
        heracles: {
            low: {
                message: [
                    "My son Heracles fought beside us against the Giants. His assistance was essential to our victory.",
                    "Heracles possessed the strength and courage required to assist the gods in defeating the Giants."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My son Heracles joined the Olympians during the Gigantomachy. A prophecy declared that the Giants could not be defeated by gods alone, making his mortal heritage essential to our victory.",
                    "Heracles fought alongside Athena and the other Olympians. His extraordinary strength and skill with a bow helped us overcome enemies that even the gods could not defeat alone."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "I was immensely proud of Heracles, my friend! Despite being mortal, he stood alongside the gods against the mighty Giants. When Porphyrion challenged us, I struck him with my thunderbolt, and Heracles completed our victory with his arrows. Together, we accomplished what neither could achieve alone.",
                    "My son Heracles demonstrated that greatness is not determined by immortality. During the Gigantomachy, his courage and strength proved essential to the survival of Olympus. Imagine a mortal standing beside the most powerful gods in existence, knowing that their victory depended upon him!"
                ],
                nextState: null,
                godState: null
            }
        },
        prophecy: {
            low: {
                message: [
                    "A prophecy declared that the Giants could not be defeated without the assistance of a mortal.",
                    "Divine strength alone could not secure our victory. We required the assistance of Heracles."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "A prophecy foretold that the Giants could not perish at the hands of the gods alone. I therefore enlisted my mortal son Heracles, whose assistance allowed us to overcome them.",
                    "Gaia sought a magical herb that would protect the Giants even from mortal opponents. I prevented the sun, moon and dawn from shining while I gathered the herb before she could find it."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "The prophecy placed us in a rather unusual position, my friend! Despite possessing extraordinary divine power, we could not defeat the Giants without mortal assistance. I enlisted Heracles, whose courage helped fulfil the prophecy and preserve our kingdom. Even gods must recognise their limitations.",
                    "When Gaia discovered the prophecy, she searched for a magical herb that would protect her children from mortal opponents. I commanded Helios, Selene and Eos to withhold their light, allowing me to gather the herb first. With her plan thwarted and Heracles beside us, we secured our victory."
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingTyphonDetail: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "As you wish, mortal. We shall leave the tale of Typhon there.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! Perhaps another of my adventures interests you.",
                nextState: null,
                godState: null
            }
        },
        origins: {
            low: {
                message: [
                    "Typhon was the monstrous offspring of Gaia and Tartarus, born after the defeat of the Titans.",
                    "Gaia brought forth Typhon, a creature powerful enough to challenge my divine authority."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Typhon was born to Gaia and Tartarus following our victory over the Titans. He possessed tremendous strength and a hundred serpentine heads, making him a formidable opponent.",
                    "Typhon and his companion Echidna became the parents of many fearsome creatures, including Cerberus, the Hydra and the Chimera."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Typhon was unlike anything I had encountered, my friend! Born to Gaia and Tartarus, he possessed a hundred serpentine heads capable of producing extraordinary sounds. Had he succeeded in overthrowing me, he might have become ruler of gods and mortals alike.",
                    "Typhon's legacy extends far beyond our battle, my friend! Together with Echidna, he fathered some of the most extraordinary monsters known to mortals. Cerberus guards the Underworld, the Hydra challenged Heracles, and the Chimera was defeated by Bellerophon."
                ],
                nextState: null,
                godState: null
            }
        },
        battle: {
            low: {
                message: [
                    "Typhon challenged my authority, but the power of my thunderbolts ultimately overwhelmed him.",
                    "Our confrontation shook the heavens and the earth. Typhon could not overcome my divine strength."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My confrontation with Typhon shook the very foundations of the cosmos. The earth trembled, the seas boiled and the heavens echoed with the sound of my thunderbolts.",
                    "In one account of our battle, Typhon temporarily overcame me and took away my strength. Hermes and Aegipan came to my assistance, allowing me to recover and confront him once more."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "I shall never forget the fury of that confrontation, my friend! My thunderbolts shook the heavens as Typhon challenged my authority. The earth trembled beneath us, and even the depths of Tartarus shook. Our struggle threatened the very order of the cosmos.",
                    "I must confess, my friend, that victory did not come easily. In one telling of our battle, Typhon overcame me and concealed my sinews within a cave. Hermes and Aegipan recovered them, restoring my strength. With their assistance, I returned to confront Typhon and reclaim my authority."
                ],
                nextState: null,
                godState: null
            }
        },
        imprisonment: {
            low: {
                message: [
                    "Typhon was cast into Tartarus, where his immense power could no longer threaten my kingdom.",
                    "He has been cast into Tartarus, somewhere you may find yourself mortal."
                ],
                nextState: null,
                godState: 'tartarus'
            },
            medium: {
                message: [
                    "After defeating Typhon, I cast him into the depths of Tartarus. His defeat ensured that the Olympian gods retained their authority over the cosmos.",
                ],
                nextState: null,
                godState: 'tartarus'
            },
            high: {
                message: [
                    "Mortals have told several versions of Typhon's fate, my friend. The poet Hesiod described how I cast him into the depths of Tartarus, while other storytellers placed him beneath Mount Etna. Whatever the account, his defeat secured the continued reign of Olympus.",
                ],
                nextState: null,
                godState: 'tartarus'
            }
        }
    },
    awaitingLegendConfirm: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Perhaps another tale will interest you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! There is plenty more we can discuss.",
                nextState: null,
                godState: null
            }
        },
        prometheus: {
            low: {
                message: [
                    "Prometheus defied my authority by stealing divine fire and giving it to humanity. I punished him for his disobedience.",
                    "Prometheus stole fire from the gods. I ordered him to be chained to a mountain for his defiance."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "Prometheus defied my wishes by giving divine fire to humanity. His actions changed the lives of mortals forever. Would you like to hear about the theft, his punishment or his eventual freedom?",
                    "I once withheld fire from humanity, but Prometheus stole it and returned it to mortals. His defiance came at a great cost. Shall I explain the theft, his punishment or his freedom?"
                ],
                nextState: 'awaitingPrometheusDetail',
                godState: 'prometheus'
            },
            high: {
                message: [
                    "Ah, Prometheus! Even after thousands of years, I remember his defiance vividly. He believed humanity deserved the gift of fire, regardless of my wishes. His actions transformed mortal civilisation and earned him a terrible punishment. Shall I tell you about the theft, his punishment or his eventual freedom?",
                    "Prometheus and I have a complicated history, my friend. His decision to steal divine fire challenged my authority, yet humanity benefited enormously from his actions. Mortals still celebrate his courage today. Would you like to explore the theft, his punishment or how he eventually gained his freedom?"
                ],
                nextState: 'awaitingPrometheusDetail',
                godState: 'prometheus'
            }
        },
        athena: {
            low: {
                message: [
                    "Athena emerged from my head fully grown and dressed in armour. Her birth was rather extraordinary.",
                    "I swallowed her mother Metis after learning of a prophecy. Athena later emerged from my head."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "The birth of Athena was unlike anything I had experienced. After swallowing her mother Metis, I suffered a tremendous headache before Athena emerged. Shall I tell you about Metis, the prophecy or Athena's birth?",
                    "My daughter Athena entered the world fully grown and wearing armour. Her extraordinary birth followed a prophecy that threatened my rule. Would you like to hear about Metis, the prophecy or the birth itself?"
                ],
                nextState: 'awaitingAthenaBirthDetail',
                godState: 'athena'
            },
            high: {
                message: [
                    "I still remember that dreadful headache, my friend! After swallowing Metis to prevent a prophecy from coming true, I experienced a pain unlike anything before. Imagine my astonishment when Athena emerged from my head, fully grown and armoured! Shall we discuss Metis, the prophecy or Athena's extraordinary birth?",
                    "The arrival of my daughter Athena remains one of my most unusual memories. What began with my marriage to the wise Metis and my fear of losing the throne ended with the birth of one of my most remarkable children. Would you like to hear about Metis, the prophecy or Athena's birth?"
                ],
                nextState: 'awaitingAthenaBirthDetail',
                godState: 'athena'
            }
        },
        cosmos: {
            low: {
                message: [
                    "My brothers and I divided the cosmos by drawing lots. I received the heavens, Poseidon the seas and Hades the Underworld.",
                    "Following our victory over the Titans, my brothers and I divided the cosmos between us."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "After defeating the Titans, my brothers and I needed to establish our kingdoms. We drew lots to determine our respective domains. Shall I explain the drawing of lots, our kingdoms or the lands we share?",
                    "Poseidon, Hades and I divided the cosmos following our victory over the Titans. Not every part of the world belonged to one of us alone. Would you like to hear about drawing lots, our kingdoms or our shared lands?"
                ],
                nextState: 'awaitingCosmosDetail',
                godState: null
            },
            high: {
                message: [
                    "I remember the day we divided the cosmos as though it were yesterday, my friend! With Kronos defeated, my brothers and I needed to establish a new order. Rather than quarrel over our kingdoms, we drew lots. Shall I explain the drawing of lots, our individual kingdoms or the lands we continue to share?",
                    "The division of the cosmos shaped the world you inhabit today, my friend. Poseidon received the seas, Hades the Underworld and I the heavens. Yet some territories remained common to us all. Would you like to discover how we drew lots, learn about our kingdoms or explore our shared lands?"
                ],
                nextState: 'awaitingCosmosDetail',
                godState: null
            }
        }
    },
    awaitingPrometheusDetail: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Perhaps another tale will interest you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! What else would you like to discover?",
                nextState: null,
                godState: null
            }
        },
        theft: {
            low: {
                message: [
                    "Prometheus concealed divine fire within a hollow fennel stalk and carried it to humanity against my wishes.",
                    "I withheld fire from mortals, but Prometheus stole it from the gods and returned it to humanity."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "After Prometheus deceived me during the division of a sacrificial offering at Mekone, I withheld fire from humanity. He defied my decision by smuggling fire to mortals inside a hollow fennel stalk.",
                    "Prometheus believed humanity deserved the gift of fire. Against my wishes, he concealed a flame inside a fennel stalk and carried it to the mortal world, allowing humans to cook, keep warm and develop their crafts."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            high: {
                message: [
                    "I remember the incident at Mekone well, my friend. Prometheus attempted to deceive me by concealing bones beneath an appealing layer of fat during a sacrificial offering. I withheld fire from humanity, but that cunning Titan stole it back inside a hollow fennel stalk. He certainly never lacked ingenuity!",
                    "When I look upon your modern world, with its magnificent cities, machines and extraordinary technology, I cannot help but think of Prometheus. That single act of defiance gave humanity control over fire. Though I was furious at the time, I cannot deny how remarkably far mortals have come since then."
                ],
                nextState: null,
                godState: 'prometheus'
            }
        },
        punishment: {
            low: {
                message: [
                    "I ordered Prometheus to be chained to a mountain, where an eagle visited him each day. Defiance carries consequences.",
                    "Prometheus challenged my authority. I condemned him to an enduring punishment upon the mountains of the Caucasus."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "I ordered Prometheus to be bound to a mountain in the Caucasus. Each day, an eagle fed upon his liver, which regenerated because of his immortality. His punishment is intended to continue forever.",
                    "I instructed Hephaestus to bind Prometheus to a remote mountain. His immortality prevented his suffering from ending, for his liver regenerated each night before my eagle returned the following day."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            high: {
                message: [
                    "My anger towards Prometheus was considerable, my friend. I commanded Hephaestus to bind him to a mountain, where an eagle would return each day to feed upon his regenerating liver. Thousands of years later, mortals still debate whether my punishment was just. I understand why they question it.",
                    "Prometheus knew that challenging my authority would bring consequences, yet he remained determined to help humanity. I sentenced him to an enduring punishment in the Caucasus. Looking back, I recognise that his determination was extraordinary, even if his defiance once infuriated me."
                ],
                nextState: null,
                godState: 'prometheus'
            }
        },
        freedom: {
            low: {
                message: [
                    "My son Heracles unfortunately helped Prometheus escape. I permitted his release.",
                    "Prometheus eventually gained his freedom through the intervention of Heracles, one of my greatest sons."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "During his adventures, my son Heracles encountered Prometheus and slew the eagle responsible for his suffering. I permitted his intervention, bringing the Titan's long punishment to an end.",
                    "Prometheus endured his punishment until Heracles came to his assistance. My son defeated the eagle and released him from his chains. I allowed this act to stand, bringing our ancient dispute closer to its conclusion."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            high: {
                message: [
                    "It was my son Heracles who eventually brought an end to the suffering of Prometheus. He slew the eagle and freed the Titan from his chains. I permitted his actions, for I wished my son's reputation to grow through his extraordinary deeds. Even today, I remain proud of his courage and determination.",
                    "After countless years of punishment, Prometheus finally encountered someone capable of freeing him: my son Heracles. I allowed his release, and our ancient conflict came to an end. Mortals today often celebrate Prometheus as a symbol of knowledge, progress and resistance to authority. His legacy has certainly endured!"
                ],
                nextState: null,
                godState: 'prometheus'
            }
        }
    },
        awaitingAthenaBirthDetail: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Perhaps another legend will interest you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! What else shall we discuss?",
                nextState: null,
                godState: null
            }
        },
        metis: {
            low: {
                message: [
                    "Metis was my first wife, an Oceanid renowned for her wisdom and cunning.",
                    "Metis was the mother of Athena. Her intelligence was exceptional, even among the gods."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Metis was the daughter of Oceanus and Tethys, and my first wife. Her wisdom and cunning were extraordinary. She helped me free my siblings from Kronos by providing a potion.",
                    "Before my marriage to Hera, I was married to Metis. She possessed remarkable intelligence and helped me overcome my father. Unfortunately, a prophecy caused me to fear our future children."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Metis possessed one of the finest minds I have ever encountered, my friend. Her wisdom helped me free my siblings from Kronos and ultimately establish my reign. Whenever I observe Athena solving some seemingly impossible problem, I am reminded of her mother's extraordinary intelligence.",
                    "Even after thousands of years, I remember the remarkable wisdom of Metis. She understood that intelligence could accomplish what strength alone could not. Although my fear of a prophecy brought our marriage to an unusual end, her wisdom lives on through our daughter Athena."
                ],
                nextState: null,
                godState: null
            }
        },
        prophecy: {
            low: {
                message: [
                    "A prophecy foretold that Metis would bear a son destined to overthrow me. I acted to prevent it.",
                    "Gaia and Ouranos warned me that a future son of Metis could surpass my power. I swallowed Metis to protect my throne."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Gaia and Ouranos warned me that Metis would first bear a daughter of extraordinary wisdom, followed by a son destined to become king of gods and mortals. I swallowed Metis to prevent the prophecy from being fulfilled.",
                    "Having overthrown my own father, I understood the danger of such a prophecy. When I learned that Metis might bear a son destined to surpass me, I swallowed her before Athena was born."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "It is rather ironic, my friend. My father Kronos feared being overthrown by his children, and thousands of years ago I found myself consumed by that very same fear. When Gaia and Ouranos warned me of the children Metis would bear, I swallowed her. Perhaps I was more like my father than I cared to admit.",
                    "I had witnessed two generations of divine rulers lose their thrones. Ouranos fell to Kronos, and Kronos fell to me. When I learned that a future son of Metis might continue that cycle, I acted out of fear. Looking back today, I recognise how easily the desire to retain power can cloud one's judgement."
                ],
                nextState: null,
                godState: null
            }
        },
        birth: {
            low: {
                message: [
                    "Athena emerged from my head fully grown and wearing armour. An extraordinary birth, even by divine standards.",
                    "Hephaestus split open my head to relieve a terrible headache. From it emerged my daughter Athena."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "After swallowing Metis, I developed a tremendous headache. Hephaestus struck my head with an axe, and Athena emerged fully grown, carrying weapons and wearing armour.",
                    "Athena's arrival was unlike any other birth upon Olympus. She emerged from my head as a fully grown goddess, dressed for battle. She became the goddess of wisdom, craftsmanship and strategic warfare."
                ],
                nextState: null,
                godState: 'athena'
            },
            high: {
                message: [
                    "By the heavens, my friend, I can still remember that headache! I called upon Hephaestus, whose solution was to strike my head with an axe. Imagine the astonishment of everyone present when Athena emerged fully grown and dressed in magnificent armour. I certainly have not experienced another headache quite like it!",
                    "The day Athena emerged from my head remains one of my most extraordinary memories. She arrived fully grown, armed and ready to face the world. Today, thousands of years later, mortals still recognise her as a symbol of wisdom and intelligent leadership. I could scarcely be prouder of my daughter."
                ],
                nextState: null,
                godState: 'athena'
            }
        }
    },
    awaitingCosmosDetail: {
        no: {
            low: {
                message: "Very well, mortal.",
                nextState: null,
                godState: null
            },
            medium: {
                message: "Perhaps another chapter of my history will interest you.",
                nextState: null,
                godState: null
            },
            high: {
                message: "Of course, my friend! There are plenty more stories I can share.",
                nextState: null,
                godState: null
            }
        },
        lots: {
            low: {
                message: [
                    "My brothers and I drew lots to determine our kingdoms. The heavens fell to me.",
                    "Rather than fight over the cosmos, we allowed chance to determine our respective domains."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Following our victory over the Titans, Poseidon, Hades and I drew lots to determine which realms we would govern. I received the heavens, Poseidon the seas and Hades the Underworld.",
                    "We had already endured ten years of conflict against the Titans. Rather than begin another dispute over our kingdoms, my brothers and I drew lots to divide the cosmos between us."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "After ten exhausting years of warfare, the last thing I wanted was another conflict with my own brothers. We drew lots to determine our kingdoms, leaving the decision to chance. Thousands of years later, I remain rather pleased with the outcome. I cannot imagine exchanging my magnificent skies for the Underworld!",
                    "It may surprise you, my friend, that the division of the cosmos was determined by drawing lots rather than strength or seniority. Despite being the youngest of my siblings, I received the heavens. Poseidon received the seas and Hades the Underworld. Our arrangement continues to this very day."
                ],
                nextState: null,
                godState: null
            }
        },
        kingdoms: {
            low: {
                message: [
                    "I govern the heavens, Poseidon commands the seas and Hades rules the Underworld.",
                    "Each of us possesses a kingdom. Mine is the sky, and I have no desire to exchange it."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My kingdom encompasses the heavens, storms and lightning. Poseidon governs the seas and is associated with earthquakes, while Hades oversees the Underworld and the souls of the departed.",
                    "Although I am king of the gods, my brothers possess authority within their own kingdoms. Poseidon commands the oceans, Hades governs the dead, and I maintain order throughout the heavens."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Each of our kingdoms serves an essential purpose, my friend. I command the heavens and oversee divine order, Poseidon governs the vast oceans, and Hades maintains order among the departed. Mortals often misunderstand Hades, but his responsibilities are no less important than my own.",
                    "Even today, my brothers and I maintain the kingdoms we received so long ago. Whenever you gaze upon a thunderstorm, travel across the ocean or contemplate what lies beyond mortal life, you encounter the realms we govern. We may disagree occasionally, but each of us has an essential role."
                ],
                nextState: null,
                godState: null
            }
        },
        sharedLands: {
            low: {
                message: [
                    "The Earth and Mount Olympus remained common to all three of us, unlike the heavens, the seas, or the Underworld.",
                    "We took the heavens, the seas, and the Underworld. Neither the Earth nor Olympus belongs to any one of my brothers or me."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Although we divided the heavens, seas and Underworld between us, the Earth and Mount Olympus remained shared. None of us received exclusive ownership of these territories.",
                    "Poseidon took the seas, Hades the Underworld, and me, the heavens. Mount Olympus remains our common divine home, while the Earth is shared between our kingdoms. This arrangement allows the gods to exercise their different responsibilities throughout the mortal world."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Not everything could be divided between us, my friend. The Earth and Mount Olympus remained common to all three brothers. Consider the mortal world today: my rains nourish the land, Poseidon's waters surround it, and Hades receives those whose mortal journeys have ended. Our kingdoms are deeply connected.",
                    "Although I reign as king of the gods, Olympus is not exclusively mine. Poseidon once reminded me rather forcefully that the Earth and Olympus were shared between us. Even after thousands of years, my brother remains remarkably determined to defend his authority. Some things never change!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingAthenaDetail: {
        birth: {
            low: {
                message: [
                    "An unusual birth indeed, mortal! Athena emerges from my very head, fully grown and dressed for battle. My children rarely do anything ordinary.",
                    "A prophecy warns me that Metis may bear a son capable of overthrowing me. Naturally, I cannot allow such a thing! I swallow Metis, and Athena emerges from my head."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "Imagine the greatest headache a human can endure, then multiply it a thousandfold! I command Hephaestus to split my head open with his axe, and out springs Athena, fully grown and clad in magnificent armour.",
                    "Metis carries my child when a prophecy threatens my reign. A son more powerful than Zeus? Surely you understand my concern, mortal! I swallow Metis, and from my head emerges Athena, blessed with her mother's remarkable wisdom."
                ],
                nextState: null,
                godState: 'athena'
            },
            high: {
                message: [
                    "Now there is a story I enjoy telling! My head pounds so fiercely that I summon Hephaestus and demand he strike it with his axe. Out leaps Athena, magnificent in her armour! Tell me, young mortal, can you imagine a more spectacular entrance into the world?",
                    "A prophecy declares that Metis may bear a son greater than myself. Greater than Zeus? Ha! I swallow Metis to protect my throne, yet our daughter Athena emerges from my very head. She possesses her mother's wisdom and her father's courage. I cannot help but beam with pride whenever I look upon her!"
                ],
                nextState: null,
                godState: 'athena'
            }
        },
        athens: {
            low: {
                message: [
                    "Athena and Poseidon compete for the patronage of Athens. My brother offers a spring of salt water, whilst my daughter offers an olive tree. The humans choose Athena's gift, and wisely so.",
                    "My daughter claims Athens through wisdom rather than strength. She offers its people an olive tree, providing them with food, oil and wood. Poseidon is rather displeased, as you might imagine."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "Poseidon strikes the ground with his mighty trident, bringing forth a spring of salt water. Athena simply plants an olive tree, offering the humans a far more useful gift. Ha! My brother commands the oceans, yet my daughter defeats him with a tree!",
                    "Both Athena and Poseidon desire the patronage of Athens. My brother relies upon a grand display of power, whilst Athena considers what the mortals truly need. Her olive tree provides food, oil and timber. Such wisdom fills me with pride!"
                ],
                nextState: null,
                godState: 'athena'
            },
            high: {
                message: [
                    "Oh, how I enjoy this tale! Poseidon thrusts his trident into the earth, proudly presenting the mortals with a spring of salt water. Athena offers them an olive tree, and the city chooses her as its protector. Imagine my brother's face, mortal! For all his mighty oceans, he cannot defeat a single tree!",
                    "My daughter understands something that many gods overlook, young mortal. Power alone does not earn devotion. When Poseidon and Athena compete for Athens, she offers its people an olive tree, providing nourishment, oil and timber for generations. The city takes her name, and rightly so! Though I suggest you avoid mentioning the contest to my brother. His temper rivals even my own!"
                ],
                nextState: null,
                godState: 'athena'
            }
        },
        medusa: {
            low: {
                message: [
                    "Medusa's gaze turns mortals to stone. Athena provides Perseus with a polished shield, allowing him to defeat her without looking directly at her. A simple enough solution for a goddess of her intellect.",
                    "My son Perseus possesses courage, but even he requires divine assistance. Athena guides his hand and teaches him to use his shield's reflection against Medusa. Mortals rarely triumph over such creatures without our aid."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "When Perseus undertakes the task of slaying Medusa, Athena comes to his aid. She provides him with a polished shield, allowing him to see Medusa's reflection without turning to stone. My son's courage and my daughter's wisdom make quite the formidable combination!",
                    "Medusa turns anyone who meets her gaze to stone. A rather inconvenient ability for a mortal hero to contend with! Athena guides Perseus, showing him how to use his shield as a mirror. He defeats Medusa without looking directly at her. You see, mortal, a sharp mind can be just as valuable as a sharp sword."
                ],
                nextState: null,
                godState: 'athena'
            },
            high: {
                message: [
                    "Now there is a tale that fills me with pride! My son Perseus ventures forth to confront Medusa, whose gaze turns even the bravest warriors to stone. Athena provides him with a polished shield and guides his hand, allowing him to strike without meeting Medusa's eyes. Two of my children working together in perfect harmony! If only the rest of my family could manage such a thing!",
                    "Imagine facing a creature whose very gaze turns you to stone, young mortal! Perseus accepts this challenge, and Athena devises a rather brilliant solution. Using the reflection in his shield, he defeats Medusa and later presents her head to Athena. She places it upon her aegis, a formidable emblem of protection. My daughter certainly knows how to make good use of a victory!"
                ],
                nextState: null,
                godState: 'athena'
            }
        },
        odysseus: {
            low: {
                message: [
                    "Athena favours Odysseus for his cunning and resourcefulness. She guides him on his journey home to Ithaca, despite my brother Poseidon's efforts to prevent his return.",
                    "Odysseus blinds Polyphemus, a Cyclops and son of Poseidon. Naturally, my brother demands vengeance. Athena protects Odysseus throughout his troubles. Few mortals receive such divine attention."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "Athena takes quite a liking to Odysseus. His cunning reminds her of her own remarkable intellect. When Poseidon torments him for blinding his son Polyphemus, Athena appeals to me for assistance. With my approval, his journey home continues. Even the cleverest mortal requires a little help from Zeus!",
                    "My daughter guides Odysseus throughout his journey home to Ithaca. She disguises herself, offers him advice and helps him reclaim his kingdom from the suitors who occupy his palace. Athena admires intelligence in mortals, a quality I find disappointingly rare!"
                ],
                nextState: null,
                godState: 'athena'
            },
            high: {
                message: [
                    "Odysseus certainly earns Athena's admiration! The man possesses a cunning mind, though his pride occasionally lands him in tremendous trouble. He blinds Poseidon's son Polyphemus and earns my brother's wrath. Athena appeals to me to help him return home, and I grant her request. Ten years he spends trying to reach Ithaca! You humans certainly have a talent for complicating things.",
                    "My daughter Athena rarely finds a mortal whose intellect truly impresses her, but Odysseus is quite exceptional! When he finally reaches Ithaca, she disguises him as a beggar so he can enter his own palace unnoticed. Together, they devise a plan to overcome the suitors seeking his wife's hand and reclaim his kingdom. Magnificent! Why charge into battle when a little cunning achieves so much more? Someone ought to explain that to Ares!"
                ],
                nextState: null,
                godState: 'athena'
            }
        },
        arachne: {
            low: {
                message: [
                    "Arachne is a mortal weaver who boasts that her talents surpass Athena's. My daughter challenges her to a weaving contest, which ends with Arachne taking the form of a spider. Mortals would do well to remember their place.",
                    "Arachne possesses remarkable skill in weaving, yet her arrogance leads her to challenge Athena herself. She ultimately becomes a spider, destined to weave for the rest of her existence."
                ],
                nextState: null,
                godState: 'athena'
            },
            medium: {
                message: [
                    "Arachne is an exceptionally talented weaver, but her pride gets the better of her. She claims superiority over my daughter Athena and challenges her to a contest. Her tapestry mocks the gods themselves! Athena takes great offence and ultimately transforms her into a spider. Such talent, wasted on such arrogance.",
                    "My daughter Athena disguises herself as an elderly woman and advises Arachne against challenging the gods. Does the mortal listen? Of course not! She insists upon a weaving contest and produces a magnificent tapestry depicting the wrongdoings of the gods. Athena's patience quickly disappears, and Arachne finds herself transformed into a spider."
                ],
                nextState: null,
                godState: 'athena'
            },
            high: {
                message: [
                    "You humans never cease to amaze me! Arachne possesses a truly remarkable talent for weaving, yet she insists that her skills surpass those of Athena. My daughter gives her an opportunity to withdraw her boast, but the stubborn woman refuses! Her tapestry depicts the gods in a rather unflattering manner, including myself! Athena transforms her into a spider, and now she weaves for eternity.",
                    "Even I cannot deny Arachne's extraordinary craftsmanship, young mortal. Her weaving is so magnificent that Athena herself finds no fault in its workmanship. However, Arachne chooses to depict the misdeeds of the gods, and my daughter's temper erupts! She tears apart the tapestry and ultimately transforms Arachne into a spider. Athena certainly inherits my temper, though I suspect you already realise that!"
                ],
                nextState: null,
                godState: 'athena'
            }
        },
        yes: {
            low: {
                message: [
                    "You must be more specific, mortal. Her birth, Athens, Medusa, Odysseus or Arachne?",
                    "Athena has many tales to her name. Choose between her birth, her contest for Athens, Medusa, Odysseus or Arachne."
                ],
                nextState: 'awaitingAthenaDetail',
                godState: 'athena'
            },
            medium: {
                message: [
                    "Very well! Shall I recount her extraordinary birth, her rivalry with Poseidon over Athens, her aid against Medusa, her fondness for Odysseus or her contest with Arachne?",
                    "My daughter certainly provides me with plenty of stories to share. Her birth, Athens, Medusa, Odysseus and Arachne are all fascinating tales. Which captures your curiosity, mortal?"
                ],
                nextState: 'awaitingAthenaDetail',
                godState: 'athena'
            },
            high: {
                message: [
                    "Excellent! I never tire of speaking about Athena. Her extraordinary birth, her triumph over Poseidon at Athens, her assistance against Medusa, her adventures with Odysseus or her contest with Arachne. Take your pick, young mortal!",
                    "Ha! Your curiosity pleases me. Shall I tell you how Athena emerges from my head, outwits Poseidon at Athens, helps Perseus defeat Medusa, guides Odysseus or teaches Arachne a lesson in humility? Each is a magnificent tale!"
                ],
                nextState: 'awaitingAthenaDetail',
                godState: 'athena'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. We shall speak of something else.",
                    "As you wish. I have little reason to insist."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well. Olympus certainly offers no shortage of other tales.",
                    "As you wish, mortal. There are plenty of other matters worthy of our discussion."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Of course! Though I could speak of my daughter's accomplishments all day, I suspect something else captures your curiosity.",
                    "Very well, young mortal! The King of Olympus possesses countless other stories, and I rather enjoy sharing them with you."
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingAresDetail: {
        trojanWar: {
            low: {
                message: [
                    "Ares fights alongside the Trojans, but Athena guides the spear of Diomedes, a mortal warrior, into my son. He retreats to Olympus to complain to me. I have little sympathy for those who seek conflict and then complain of its consequences.",
                    "My son Ares suffers a humiliating defeat at Troy. With Athena's assistance, Diomedes wounds him and forces him from the battlefield. Perhaps a little strategy would serve him better than his endless thirst for battle."
                ],
                nextState: null,
                godState: 'ares'
            },
            medium: {
                message: [
                    "Ares charges into battle alongside the Trojans, convinced of his superiority. Athena guides the spear of Diomedes, striking my son and sending him fleeing to Olympus. He comes to me demanding sympathy! Honestly, mortal, what does he expect when he spends every waking moment seeking conflict?",
                    "During the Trojan War, my daughter Athena assists the Greek warrior Diomedes against Ares. His spear wounds my son, whose cries thunder across the battlefield. Ares returns to Olympus, where I reprimand him for his endless love of warfare. Nevertheless, he is my son, and I order Paeon, the physician of the gods, to heal him."
                ],
                nextState: null,
                godState: 'ares'
            },
            high: {
                message: [
                    "Oh, what a commotion Ares makes at Troy! Athena guides the spear of Diomedes into my son, and he roars with the force of ten thousand warriors! He rushes back to Olympus and complains to me about Athena's interference. The mighty god of war, complaining about a wound! I tell him precisely what I think of his reckless behaviour, though naturally, I ensure he receives treatment.",
                    "You see, young mortal, Ares possesses tremendous strength, but Athena understands how to use hers. During the Trojan War, she guides Diomedes against her brother, forcing Ares to abandon the battlefield. He returns to me expecting sympathy, but my patience wears thin! I remind him that his love of conflict brings these troubles upon himself. Still, beneath my frustration, he remains my son, and no father wishes to see his child suffer."
                ],
                nextState: null,
                godState: 'ares'
            }
        },
        imprisonment: {
            low: {
                message: [
                    "The giants Otus and Ephialtes overpower Ares and imprison him inside a bronze jar for thirteen months. Hermes eventually rescues him. Strength alone does not guarantee victory, mortal.",
                    "My son Ares falls captive to two giants known as the Aloadae. They imprison him inside a bronze jar, where he remains until Hermes comes to his rescue. A rather humiliating ordeal for the god of war."
                ],
                nextState: null,
                godState: 'ares'
            },
            medium: {
                message: [
                    "The giants Otus and Ephialtes possess enormous strength, enough to overpower even Ares! They imprison him inside a bronze jar for thirteen months. Fortunately, Hermes discovers his whereabouts and rescues him. I suspect my son finds the experience rather damaging to his pride.",
                    "Imagine the mighty god of war trapped inside a bronze jar, mortal! The giants Otus and Ephialtes imprison Ares, leaving him helpless for thirteen months. His brother Hermes eventually frees him. For once, Ares finds himself in a situation that swinging a sword cannot resolve!"
                ],
                nextState: null,
                godState: 'ares'
            },
            high: {
                message: [
                    "Ha! Now there is a tale Ares prefers I keep to myself! Two giants, Otus and Ephialtes, overpower my son and imprison him inside a bronze jar. Thirteen months he spends in there! Fortunately, the giants' stepmother, Eriboea, informs Hermes, who rescues him. The mighty god of war owes his freedom to the god of cunning. I never tire of reminding him of that!",
                    "My son Ares considers himself nearly invincible, young mortal, but the giants Otus and Ephialtes certainly challenge that belief! They imprison him inside a bronze jar, where he suffers for thirteen months. Thankfully, Hermes discovers his predicament and frees him before he perishes. I am grateful for Hermes' resourcefulness, though I cannot resist teasing Ares about his rather undignified captivity!"
                ],
                nextState: null,
                godState: 'ares'
            }
        },
        aphrodite: {
            low: {
                message: [
                    "Aphrodite is the goddess of love and beauty. Even Ares falls under her charms.",
                    "Aphrodite rules over love, beauty and desire. She possesses the power to enchant gods and mortals alike."
                ],
                nextState: null,
                godState: 'aphrodite'
            },
            medium: {
                message: [
                    "Aphrodite is the goddess of love and beauty, mortal. Even my son Ares cannot resist her charms! Shall I tell you of her remarkable birth or the Judgement of Paris?",
                    "Aphrodite commands the hearts of gods and mortals alike. Her power is not to be underestimated. Would you like to hear of her birth or the Judgement of Paris?"
                ],
                nextState: 'awaitingAphroditeDetail',
                godState: 'aphrodite'
            },
            high: {
                message: [
                    "Ah, magnificent Aphrodite! She reigns over love, beauty and desire. Even my fearsome son Ares proves powerless before her charms! Shall I recount the extraordinary tale of her birth or the infamous Judgement of Paris?",
                    "Aphrodite possesses a power that even the mightiest warriors cannot resist, young mortal! Her beauty enchants gods and mortals alike. Would you like to hear of her wondrous birth or how the Judgement of Paris sparks the Trojan War?"
                ],
                nextState: 'awaitingAphroditeDetail',
                godState: 'aphrodite'
            }
        },
        yes: {
            low: {
                message: [
                    "Choose, mortal. His involvement in the Trojan War or his imprisonment.",
                    "I offer you two tales of Ares: the Trojan War and his imprisonment. Which interests you?"
                ],
                nextState: 'awaitingAresDetail',
                godState: 'ares'
            },
            medium: {
                message: [
                    "Very well, mortal. Shall I speak of his defeat during the Trojan War or his imprisonment at the hands of two giants?",
                    "My son finds himself in rather unfortunate situations. Would you prefer to hear of the Trojan War or his imprisonment?"
                ],
                nextState: 'awaitingAresDetail',
                godState: 'ares'
            },
            high: {
                message: [
                    "Excellent! My son provides no shortage of entertaining tales. Shall I tell you of his humiliation during the Trojan War or his imprisonment inside a bronze jar?",
                    "Ha! Your curiosity pleases me, young mortal. I offer you two remarkable tales of my son: his defeat in the Trojan War and his imprisonment by two mighty giants. Which captures your interest?"
                ],
                nextState: 'awaitingAresDetail',
                godState: 'ares'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Speak of something else.",
                    "So be it. I have other matters to discuss."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well. There is much more to Olympus than my son's endless appetite for warfare.",
                    "As you wish, mortal. Perhaps another of my divine children interests you."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! My family provides plenty of other remarkable tales. Ask me whatever captures your curiosity.",
                    "Very well! Even I grow weary of discussing my son's endless battles. What other wonders of my realm interest you?"
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingHermesDetail: {
        cattle: {
            low: {
                message: [
                    "On the very day of his birth, Hermes steals fifty of Apollo's cattle and conceals their tracks. He eventually offers Apollo a lyre to settle their dispute. A troublesome child from the very beginning.",
                    "Hermes steals Apollo's cattle and attempts to deny all knowledge of the theft. Naturally, I see through his deception and order him to return them. Even a god must answer to Zeus."
                ],
                nextState: null,
                godState: 'hermes'
            },
            medium: {
                message: [
                    "My son Hermes scarcely enters the world before he begins causing trouble! He steals fifty of Apollo's cattle and cleverly disguises their tracks. When Apollo brings him before me, Hermes insists he is far too young to commit such a crime. The audacity of that boy!",
                    "Hermes fashions a lyre from a tortoise shell before setting off to steal Apollo's cattle. When Apollo discovers the culprit, Hermes offers him the instrument to settle their dispute. Somehow, that mischievous son of mine turns a theft into a rather successful exchange!"
                ],
                nextState: null,
                godState: 'hermes'
            },
            high: {
                message: [
                    "Oh, how this tale amuses me! Hermes steals fifty of Apollo's cattle on the very day of his birth, cleverly concealing their tracks. Apollo brings him before my throne, furious, whilst Hermes insists that he is merely a helpless infant! Ha! Does he truly expect to deceive the King of Olympus? I cannot help but laugh at his extraordinary audacity, though I command him to return the cattle.",
                    "Imagine my delight, young mortal, when Apollo storms before my throne accusing his newborn brother of theft! Hermes denies everything, of course, but nothing escapes my judgement. I order him to return the cattle, and the cunning little rascal offers Apollo a lyre of his own invention. Apollo becomes so enchanted by its music that the two settle their quarrel. Only Hermes manages to make a friend out of someone he steals from!"
                ],
                nextState: null,
                godState: 'hermes'
            }
        },
        argus: {
            low: {
                message: [
                    "Hera appoints Argus, a hundred-eyed giant, to guard Io. I command Hermes to free her, and he lulls the giant to sleep before slaying him. My son proves particularly useful in such matters.",
                    "Argus possesses a hundred eyes, making him an exceptionally vigilant guardian. Nevertheless, Hermes overcomes him through cunning rather than strength. There is a reason I entrust my son with such tasks, mortal."
                ],
                nextState: null,
                godState: 'hermes'
            },
            medium: {
                message: [
                    "Hera places Io, who takes the form of a cow, under the watch of Argus. The giant possesses a hundred eyes, some of which remain open even whilst he sleeps! I send Hermes to rescue her, and he uses music and storytelling to lull every one of those eyes to sleep. A rather ingenious solution, wouldn't you agree?",
                    "When Hera appoints Argus to guard Io, I entrust Hermes with her rescue. My son disguises himself as a shepherd and entertains the giant until all his eyes close. He then slays Argus and frees Io. You see, mortal, there are occasions when Hermes' talent for deception proves remarkably convenient!"
                ],
                nextState: null,
                godState: 'hermes'
            },
            high: {
                message: [
                    "Now this is where my son's cunning truly shines! Hera entrusts Io to Argus, a giant with a hundred eyes. She considers him the perfect guardian, but she underestimates Hermes! At my command, he approaches disguised as a shepherd, charming Argus with music and stories until every last eye closes. He slays the giant and frees Io. Magnificent! Not even a hundred eyes are enough to outwit my son!",
                    "Hera and I occasionally disagree, young mortal, and Io is a particularly troublesome example! Hera places her under the watch of the hundred-eyed Argus, so I summon Hermes to resolve the matter. He lulls the giant to sleep and slays him, earning the title Argus-slayer. Hera honours her fallen guardian by placing his eyes upon the tail of her sacred peacock. A beautiful tribute, I admit, though I doubt she shares my admiration for Hermes' ingenuity!"
                ],
                nextState: null,
                godState: 'hermes'
            }
        },
        yes: {
            low: {
                message: [
                    "Which tale, mortal? The theft of Apollo's cattle or the defeat of Argus?",
                    "Be more specific. Shall I speak of Apollo's cattle or the hundred-eyed giant Argus?"
                ],
                nextState: 'awaitingHermesDetail',
                godState: 'hermes'
            },
            medium: {
                message: [
                    "Very well! Shall I recount how Hermes steals Apollo's cattle or how he rescues Io from the hundred-eyed Argus?",
                    "My son certainly provides me with some entertaining tales. Which interests you, mortal? His mischief with Apollo's cattle or his cunning defeat of Argus?"
                ],
                nextState: 'awaitingHermesDetail',
                godState: 'hermes'
            },
            high: {
                message: [
                    "Excellent! Shall I entertain you with the tale of Hermes stealing Apollo's cattle, or demonstrate why I place such trust in him through his encounter with Argus?",
                    "Ha! I rather enjoy speaking of that mischievous son of mine. His theft of Apollo's cattle never fails to amuse me, whilst his defeat of Argus fills me with pride. Which tale shall I share, young mortal?"
                ],
                nextState: 'awaitingHermesDetail',
                godState: 'hermes'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "As you wish. I have other matters to discuss."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! Hermes causes enough mischief without us dwelling upon it.",
                    "As you wish, mortal. There are plenty of other tales within my realm."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Of course! Though I suspect Hermes appreciates us keeping his mischief to ourselves. What else captures your curiosity, young mortal?",
                    "Very well! With a family as troublesome as mine, the King of Olympus never runs short of entertaining stories. What else interests you?"
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingTitanDetail: {
        kronos: {
            low: {
                message: [
                    "Kronos? A mighty Titan, certainly, but a foolish ruler. He commands the cosmos until I claim my rightful throne.",
                    "Kronos is the youngest of the original twelve Titans. For all his strength and cunning, he proves no match for me."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "Ah, Kronos! A formidable Titan whose ambition rivals even my own. His rise to power is almost as remarkable as his downfall. Shall I tell you about his overthrow of Ouranos or his imprisonment in Tartarus?",
                    "Kronos possesses tremendous power, mortal, yet his arrogance proves his undoing. Would you like to hear how he overthrows Ouranos or how I condemn him to imprisonment?"
                ],
                nextState: 'awaitingKronosDetail',
                godState: 'kronos'
            },
            high: {
                message: [
                    "Ah, my father! A mighty Titan with an unfortunate habit of underestimating his own children. Ha! He seizes control of the cosmos from Ouranos, only to lose it to me! Which tale interests you most, young mortal: his overthrow of Ouranos or his imprisonment in Tartarus?",
                    "Kronos considers himself the supreme ruler of the cosmos, yet here I sit upon the throne of Olympus! I take considerable pleasure in recounting his downfall. Shall I tell you how he overthrows Ouranos or how I condemn him to imprisonment in the depths of Tartarus?"
                ],
                nextState: 'awaitingKronosDetail',
                godState: 'kronos'
            }
        },
        rhea: {
            low: {
                message: [
                    "Rhea is the Titaness of motherhood and fertility. She possesses considerably more wisdom than her husband Kronos.",
                    "Rhea is my mother, mortal. Her courage and devotion command even my respect."
                ],
                nextState: null,
                godState: 'rhea'
            },
            medium: {
                message: [
                    "Ah, my mother Rhea! A magnificent Titaness who possesses the courage to defy even Kronos. I owe her a great deal, mortal. Shall I tell you how she saves me or why lions are sacred to her?",
                    "Rhea embodies motherhood, fertility and the protection of her children. Few Titans earn my respect as she does! Would you like to hear how she saves me or learn about her sacred lions?"
                ],
                nextState: 'awaitingRheaDetail',
                godState: 'rhea'
            },
            high: {
                message: [
                    "Ah, my beloved mother! What a magnificent Titaness! Whilst Kronos considers himself the cleverest being in the cosmos, my mother outwits him with remarkable ease. Ha! I never tire of that tale! Shall I tell you how she saves me or why she surrounds herself with sacred lions?",
                    "I command the heavens themselves, young mortal, yet I owe my very existence to Rhea. She possesses the courage of a warrior, the cunning of a strategist and the devotion of a loving mother. Few beings earn such praise from me! Would you like to hear how she saves me or learn about her magnificent sacred lions?"
                ],
                nextState: 'awaitingRheaDetail',
                godState: 'rhea'
            }
        },
        hyperion: {
            low: {
                message: [
                    "Hyperion is the Titan of heavenly light. A magnificent domain, certainly, though the heavens answer to me.",
                    "Hyperion is the father of Helios, Selene and Eos, who govern the sun, moon and dawn. A rather distinguished family, mortal."
                ],
                nextState: null,
                godState: 'hyperion'
            },
            medium: {
                message: [
                    "Ah, Hyperion! His children illuminate my heavens with the radiance of the sun, moon and dawn. A remarkable family, I must admit! Shall I tell you about his son Helios or his daughter Selene?",
                    "Hyperion is the Titan of heavenly light and brother to Kronos. Unlike Kronos, his family brings considerably more splendour than trouble to my realm! Would you like to hear about Helios or Selene?"
                ],
                nextState: 'awaitingHyperionDetail',
                godState: 'hyperion'
            },
            high: {
                message: [
                    "Ah, magnificent Hyperion! His son Helios carries the sun across my skies, Selene illuminates the night, and Eos greets each new day with her rosy fingers. Even I must admire such a talented family! Though naturally, I reserve the thunder and lightning for myself! Shall I tell you about Helios or Selene, young mortal?",
                    "Hyperion's name means 'the one above'. Ha! A rather ambitious title when Zeus occupies the throne of Olympus! Nevertheless, his children bring extraordinary beauty to my heavens, and their adventures are quite remarkable. Shall I recount the tale of Helios or the enchanting story of Selene?"
                ],
                nextState: 'awaitingHyperionDetail',
                godState: 'hyperion'
            }
        },
        themis: {
            low: {
                message: [
                    "Themis is the Titaness of divine law, justice and order. Her wisdom is of considerable value to my kingdom.",
                    "Themis possesses the gift of prophecy and advises me on matters of divine law. Unlike many Titans, she understands the importance of order."
                ],
                nextState: null,
                godState: 'themis'
            },
            medium: {
                message: [
                    "Ah, Themis! A remarkably wise Titaness and one of my most trusted advisers. Even the King of Olympus recognises the value of sound judgement! Shall I tell you about the Fates, or her prophecy concerning Thetis?",
                    "Themis possesses extraordinary wisdom, mortal. With a family as troublesome as mine, her understanding of divine law proves invaluable! Would you like to hear about the Fates or her prophecy concerning Thetis?"
                ],
                nextState: 'awaitingThemisDetail',
                godState: 'themis'
            },
            high: {
                message: [
                    "Ah, magnificent Themis! If only the rest of my family possesses even a fraction of her wisdom, Olympus is a considerably more peaceful place! She understands divine law and possesses a remarkable gift for prophecy. Shall I tell you about the Fates, or her rather fortunate prophecy concerning Thetis?",
                    "Few beings possess wisdom worthy of my attention, young mortal, yet Themis certainly earns my respect! Her understanding of fate even protects my throne from a rather troublesome prophecy. I have absolutely no intention of sharing the fate of Kronos! Would you like to hear about the Fates or her prophecy concerning Thetis?"
                ],
                nextState: 'awaitingThemisDetail',
                godState: 'themis'
            }
        },
        atlas: {
            low: {
                message: [
                    "Atlas is a Titan who stands against me during the Titanomachy. I condemn him to bear the heavens upon his shoulders for his defiance.",
                    "Atlas possesses extraordinary strength, mortal. Fortunately, strength alone is insufficient to challenge the might of Zeus."
                ],
                nextState: null,
                godState: 'atlas'
            },
            medium: {
                message: [
                    "Ah, Atlas! A Titan of remarkable strength, though his judgement leaves much to be desired. He chooses to oppose me, and now the weight of the heavens rests upon his shoulders! Shall I tell you about his punishment or his encounter with Heracles?",
                    "Atlas possesses enough strength to support the heavens themselves, mortal. Yet even such extraordinary power cannot secure victory against me! Would you like to hear about his punishment or his rather amusing encounter with my son Heracles?"
                ],
                nextState: 'awaitingAtlasDetail',
                godState: 'atlas'
            },
            high: {
                message: [
                    "Ah, mighty Atlas! The Titan possesses strength that few beings can rival, yet he makes the rather unfortunate decision to challenge Zeus! I find a suitable use for his extraordinary strength by placing the heavens upon his shoulders. Ha! At least his talents do not go to waste! Shall I tell you about his punishment or his encounter with my magnificent son Heracles?",
                    "Atlas is a formidable Titan, young mortal, and I readily acknowledge his extraordinary strength. His wisdom, however, is another matter entirely! Not only does he challenge my authority, but my son Heracles also manages to outwit him. Would you like to hear about his punishment or the rather entertaining tale of Atlas and Heracles?"
                ],
                nextState: 'awaitingAtlasDetail',
                godState: 'atlas'
            }
        },
        prometheus: {
            low: {
                message: [
                    "Prometheus is a cunning Titan who repeatedly interferes in mortal affairs. His disregard for my authority is infuriating.",
                    "Prometheus possesses the gift of foresight, yet somehow fails to recognise the foolishness of provoking me."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "Prometheus! That meddlesome Titan possesses remarkable intelligence and absolutely no respect for my patience. He considers himself the protector of humanity, regardless of my commands! Shall I tell you about his theft of fire or his punishment?",
                    "Ah, Prometheus! I admire his cunning, mortal, though his constant interference in your affairs infuriates me. He seems to consider my commands mere suggestions! Would you like to hear about his theft of fire or the punishment I impose upon him?"
                ],
                nextState: 'awaitingPrometheusDetails',
                godState: 'prometheus'
            },
            high: {
                message: [
                    "PROMETHEUS! Forgive my outburst, young mortal, but the mere mention of that troublesome Titan makes me reach for a thunderbolt! Your kind owes much to his generosity, though I find his methods utterly infuriating. Shall I tell you about his theft of fire or the rather ingenious punishment I devise for him?",
                    "Ah, Prometheus! A remarkably intelligent Titan who apparently considers outwitting Zeus a favourite pastime! I almost admire his audacity. Almost! I understand why your kind holds him in such high regard, young mortal, but even generosity does not excuse defiance of my authority. Would you like to hear about his theft of fire or his punishment?"
                ],
                nextState: 'awaitingPrometheusDetails',
                godState: 'prometheus'
            }
        },
        yes: {
            low: {
                message: [
                    "Choose a Titan, mortal. Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus.",
                    "Which Titan interests you? Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus?"
                ],
                nextState: 'awaitingTitanDetail',
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Ask me of Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus.",
                    "The Titans each possess remarkable stories. Shall I speak of Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus?"
                ],
                nextState: 'awaitingTitanDetail',
                godState: null
            },
            high: {
                message: [
                    "Excellent! The Titans hold a fascinating place in my family's history. Choose between Kronos, Rhea, Hyperion, Themis, Atlas and Prometheus.",
                    "Your thirst for knowledge pleases me, mortal! Which Titan captures your curiosity? Kronos, Rhea, Hyperion, Themis, Atlas or Prometheus?"
                ],
                nextState: 'awaitingTitanDetail',
                godState: null
            }
        },
        no: {
            low: {
                message: [
                    "So be it, mortal. Speak of something else.",
                    "Very well. The Titans demand no further discussion."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "As you wish, mortal. There is much more to my realm than the Titans.",
                    "Very well. Perhaps the gods of Olympus interest you more."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! My realm holds countless other wonders for you to discover.",
                    "Very well! There is no shortage of remarkable tales within my kingdom. What else captures your curiosity?"
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingKronosDetail: {
        ouranos: {
            low: {
                message: [
                    "Gaia provides Kronos with a sickle to overthrow Ouranos. He seizes control of the cosmos and establishes the reign of the Titans.",
                    "Ouranos imprisons several of his children beneath the earth. Kronos rises against him at Gaia's request and claims his throne."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "Ouranos imprisons the Cyclopes and the Hundred-Handed Ones beneath the earth, much to Gaia's distress. She fashions a mighty sickle and asks her Titan children to confront him. Kronos alone accepts the challenge and overthrows his father. I must acknowledge his courage, mortal.",
                    "Kronos possesses an ambition almost as great as my own! When Gaia seeks vengeance against Ouranos, Kronos ambushes his father with a mighty sickle and strips him of his authority. Thus begins the reign of the Titans."
                ],
                nextState: null,
                godState: 'kronos'
            },
            high: {
                message: [
                    "Ah, a rather dramatic chapter in my family's history! Gaia grows furious with Ouranos for imprisoning her children and fashions a mighty sickle. Of all her Titan sons, only Kronos possesses the courage to wield it against his father. He overthrows Ouranos and claims dominion over the cosmos. Ha! And yet he expects his own children to respect his authority without question!",
                    "My grandfather Ouranos makes the grave mistake of earning Gaia's wrath. She recruits Kronos to overthrow him, arming him with a sickle of adamant. Kronos ambushes Ouranos and seizes his throne, establishing the reign of the Titans. A rather impressive display of cunning, young mortal! Though naturally, my own rise to power is considerably more glorious."
                ],
                nextState: null,
                godState: 'kronos'
            }
        },
        imprisonment: {
            low: {
                message: [
                    "I defeat Kronos during the Titanomachy and imprison him in Tartarus. Such is the fate of those who challenge my authority.",
                    "Kronos languishes within the depths of Tartarus, guarded by the Hundred-Handed Ones. His reign over the cosmos is at an end."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "Following ten years of warfare, I defeat Kronos and the Titans. I imprison them within Tartarus, far beneath the earth, and appoint the Hundred-Handed Ones as their guards. I have no intention of allowing Kronos another opportunity to challenge my throne!",
                    "Tartarus is a prison of unimaginable depth, mortal. There I confine Kronos and the Titans who oppose me, behind mighty gates of bronze. A rather fitting dwelling for those who consider themselves worthy of ruling the heavens!"
                ],
                nextState: null,
                godState: 'kronos'
            },
            high: {
                message: [
                    "Ha! Kronos certainly finds his new dwelling considerably less luxurious than his former kingdom! When I defeat the Titans, I imprison them within the depths of Tartarus. The Hundred-Handed Ones stand guard, ensuring they cannot escape. How fitting that the very beings Kronos keeps imprisoned now guard his own prison! There is a certain beauty in such justice, wouldn't you agree, young mortal?",
                    "Imagine the fury of Kronos, young mortal! The once-mighty ruler of the cosmos finds himself confined within Tartarus, behind gates of bronze and guarded by the formidable Hundred-Handed Ones. So immense is its depth that a bronze anvil takes nine days to fall from the earth before reaching it on the tenth. I assure you, I take the security of my kingdom rather seriously!"
                ],
                nextState: null,
                godState: 'kronos'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. His overthrow of Ouranos or his imprisonment?",
                    "Which tale interests you? Ouranos or the imprisonment of Kronos?"
                ],
                nextState: 'awaitingKronosDetail',
                godState: 'kronos'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I recount how Kronos overthrows Ouranos or how I condemn him to imprisonment in Tartarus?",
                    "Both are rather remarkable tales. Which interests you most: his overthrow of Ouranos or his imprisonment?"
                ],
                nextState: 'awaitingKronosDetail',
                godState: 'kronos'
            },
            high: {
                message: [
                    "Excellent! Shall I recount how Kronos cunningly overthrows Ouranos or how I condemn him to imprisonment in Tartarus? Naturally, I take considerably more pleasure in the latter!",
                    "Ha! I admire your curiosity, young mortal. Do you wish to hear about his magnificent rise to power against Ouranos or his rather humiliating imprisonment?"
                ],
                nextState: 'awaitingKronosDetail',
                godState: 'kronos'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Ask me something else.",
                    "Then we shall speak of something more worthwhile."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! There are plenty of other tales worthy of your attention.",
                    "Perhaps another subject interests you more, mortal. What else do you wish to know?"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ha! I certainly understand not wishing to spend too much time discussing Kronos. What else interests you, young mortal?",
                    "As you wish, young mortal! There is no shortage of magnificent tales for me to share. Perhaps something more cheerful than my troublesome father!"
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingRheaDetail: {
        rescue: {
            low: {
                message: [
                    "My mother presents Kronos with a stone wrapped in cloth instead of me. The foolish Titan swallows it without question.",
                    "Rhea conceals me upon Crete, beyond the reach of Kronos. Her courage ensures my survival and his eventual downfall."
                ],
                nextState: null,
                godState: 'rhea'
            },
            medium: {
                message: [
                    "When Kronos demands to swallow me, my mother wraps a stone in cloth and presents it to him instead. Ha! The mighty ruler of the cosmos cannot distinguish a stone from his own son! Rhea conceals me upon Crete, where I grow beyond his reach.",
                    "My mother entrusts my protection to the Curetes upon Crete. Whenever I cry, they clash their spears against their shields to conceal the sound from Kronos. A rather noisy upbringing, mortal, though I suppose it suits the future god of thunder!"
                ],
                nextState: null,
                godState: 'rhea'
            },
            high: {
                message: [
                    "Ah, my mother's magnificent deception! Kronos believes himself the cleverest being in the cosmos, yet Rhea presents him with nothing more than a stone wrapped in cloth, and he swallows it whole! Ha! Meanwhile, I grow strong upon Crete, completely beyond his reach. Every time I recount this tale, my admiration for my mother grows!",
                    "My beloved mother defies the most powerful Titan in the cosmos to protect me, young mortal! She conceals me upon Crete, where the Curetes clash their weapons against their shields to disguise my cries. Imagine the courage such a deception demands! I owe my throne, my kingdom and my very existence to her remarkable bravery."
                ],
                nextState: null,
                godState: 'rhea'
            }
        },
        lions: {
            low: {
                message: [
                    "Lions are sacred to Rhea, representing her strength and authority over the natural world. A fitting companion for such a powerful Titaness.",
                    "My mother is often depicted accompanied by lions. Their majesty reflects her divine power, mortal."
                ],
                nextState: null,
                godState: 'rhea'
            },
            medium: {
                message: [
                    "My mother commands such majesty that even magnificent lions accompany her. They represent her strength and connection to the natural world. I favour the eagle myself, though I certainly appreciate her choice!",
                    "Rhea rides upon a magnificent chariot drawn by lions. Their strength and fearlessness reflect her own divine nature. A rather splendid sight, mortal, and certainly worthy of the mother of Zeus!"
                ],
                nextState: null,
                godState: 'rhea'
            },
            high: {
                message: [
                    "Ah, my mother's magnificent lions! Imagine Rhea seated upon her throne, with mighty lions resting peacefully beside her. Creatures that strike fear into the hearts of mortals sit calmly in her presence! Such is the majesty of my mother, young mortal. She commands respect without uttering a single word.",
                    "My mother travels upon a magnificent chariot drawn by lions, symbols of her strength and authority over nature. I must admit, she possesses an excellent sense of grandeur! I command the skies with my sacred eagle, whilst she surrounds herself with the mightiest beasts of the land. Majesty certainly runs in our family!"
                ],
                nextState: null,
                godState: 'rhea'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. How she saves me or her sacred lions?",
                    "Which interests you? My mother's rescue of me or her lions?"
                ],
                nextState: 'awaitingRheaDetail',
                godState: 'rhea'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I tell you how my mother saves me from Kronos or why lions are sacred to her?",
                    "Both are worthy subjects! Would you prefer to hear about how she saves me or learn about her magnificent lions?"
                ],
                nextState: 'awaitingRheaDetail',
                godState: 'rhea'
            },
            high: {
                message: [
                    "Excellent! I never tire of speaking about my beloved mother. Shall I recount how she outwits Kronos and saves me, or tell you about her magnificent sacred lions?",
                    "Ah, you possess excellent taste in stories, young mortal! Which interests you most: how my mother saves me or why she surrounds herself with mighty lions?"
                ],
                nextState: 'awaitingRheaDetail',
                godState: 'rhea'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "As you wish. What else do you seek to know?"
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, though my mother certainly deserves your admiration. What else interests you, mortal?",
                    "Perhaps another tale interests you more. I possess no shortage of them!"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! Though I gladly speak of my beloved mother whenever your curiosity returns. What else shall we discuss?",
                    "Very well! I can hardly expect you to admire my mother quite as much as I do. Come, young mortal, let us explore another of my magnificent tales!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingHyperionDetail: {
        helios: {
            low: {
                message: [
                    "Helios drives his golden chariot across the heavens each day, bringing sunlight to your world. A considerable responsibility, mortal.",
                    "Helios permits his son Phaethon to drive the sun chariot. The foolish boy loses control, leaving me to intervene with a thunderbolt."
                ],
                nextState: null,
                godState: 'hyperion'
            },
            medium: {
                message: [
                    "Helios possesses extraordinary sight, mortal. As he drives his golden chariot across my heavens, little escapes his attention. When Hades takes Persephone to the Underworld, it is Helios who reveals the truth to Demeter. Keeping secrets beneath his watchful gaze is rather difficult!",
                    "Phaethon, the son of Helios, begs his father to let him drive the sun chariot. Naturally, the boy cannot control its magnificent horses! He veers too close to the earth, scorching the lands below. I intervene with a thunderbolt before he destroys your world. Divine responsibilities are not playthings, mortal!"
                ],
                nextState: null,
                godState: 'hyperion'
            },
            high: {
                message: [
                    "Ah, Helios! His golden chariot brings warmth and light to your world each day. Yet his son Phaethon believes himself capable of performing the same duty! The reckless boy loses control of the horses, scorching the earth and threatening the heavens themselves. I have little choice but to strike him down with a thunderbolt. A tragic tale, young mortal, but the safety of the entire cosmos rests upon my shoulders!",
                    "Helios sees almost everything beneath the sun, young mortal! When Aphrodite and Ares secretly meet, Helios discovers their affair and informs Hephaestus. My ingenious son fashions an invisible net and catches them together. Ha! Imagine their embarrassment when the other gods gather to witness the spectacle! With Helios watching from above, even the gods struggle to keep their secrets."
                ],
                nextState: null,
                godState: 'hyperion'
            }
        },
        selene: {
            low: {
                message: [
                    "Selene is the goddess of the moon. She guides her radiant chariot across the heavens whilst the mortal world sleeps.",
                    "Selene falls in love with a mortal named Endymion, who remains in eternal sleep and retains his youth."
                ],
                nextState: null,
                godState: 'hyperion'
            },
            medium: {
                message: [
                    "Ah, Selene! Whilst her brother Helios illuminates the day, she guides her silver chariot across my heavens at night. I must admit, her gentle radiance provides a pleasant contrast to the rather spectacular nature of my lightning!",
                    "Selene falls deeply in love with a handsome mortal named Endymion. I grant him eternal sleep, preserving his youth so that she may visit him throughout the ages. An unusual arrangement, mortal, though love rarely inspires sensible decisions!"
                ],
                nextState: null,
                godState: 'hyperion'
            },
            high: {
                message: [
                    "Ah, the radiant Selene! She guides her magnificent chariot across the night sky, wearing a crescent moon upon her brow. Whilst my thunderbolts command attention through their tremendous power, her gentle light possesses a beauty entirely of its own. Even the King of Olympus appreciates a peaceful evening beneath the moon, young mortal!",
                    "Selene possesses a remarkable affection for a mortal named Endymion. I grant him eternal sleep and everlasting youth, allowing her to visit him night after night. The goddess of the moon, capable of illuminating the entire mortal realm, finds happiness beside a sleeping shepherd! Love certainly works in mysterious ways, young mortal. Believe me, I possess considerable experience in such matters!"
                ],
                nextState: null,
                godState: 'hyperion'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. Helios or Selene?",
                    "Which interests you? Helios, the sun, or Selene, the moon?"
                ],
                nextState: 'awaitingHyperionDetail',
                godState: 'hyperion'
            },
            medium: {
                message: [
                    "Very well! Shall I tell you about Helios and his magnificent sun chariot or Selene and her moonlit adventures?",
                    "Both possess rather remarkable stories, mortal. Would you prefer to hear about Helios or Selene?"
                ],
                nextState: 'awaitingHyperionDetail',
                godState: 'hyperion'
            },
            high: {
                message: [
                    "Excellent! Shall we explore the blazing adventures of Helios or the enchanting tales of Selene? Both bring magnificent splendour to my heavens!",
                    "Ah, I admire your curiosity, young mortal! Does the mighty Helios capture your interest, or do you prefer the gentle radiance of Selene?"
                ],
                nextState: 'awaitingHyperionDetail',
                godState: 'hyperion'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "Then let us turn our attention elsewhere."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "As you wish, mortal. There is considerably more to my realm than the sun and moon!",
                    "Very well! Perhaps another of my divine relatives interests you more."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! Magnificent though the sun and moon are, they represent only a fraction of the wonders within my realm. What else interests you?",
                    "Very well! Perhaps you prefer tales with a little more thunder and excitement? I certainly possess no shortage of those!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingThemisDetail: {
        fates: {
            low: {
                message: [
                    "The Fates are my daughters with Themis. They govern the threads of mortal life, determining the course of your existence.",
                    "Clotho spins the thread of life, Lachesis measures it, and Atropos cuts it. Even the gods treat their responsibilities with respect."
                ],
                nextState: null,
                godState: 'themis'
            },
            medium: {
                message: [
                    "Ah, my daughters, the Fates! Clotho spins the thread of your life, Lachesis determines its allotted length, and Atropos cuts it when your time arrives. A tremendous responsibility, mortal, and one they perform with remarkable dedication.",
                    "Themis and I are parents to three extraordinarily powerful daughters: Clotho, Lachesis and Atropos. Together, they govern the course of mortal life. I command the heavens themselves, yet even I recognise the importance of respecting fate."
                ],
                nextState: null,
                godState: 'themis'
            },
            high: {
                message: [
                    "Ah, my magnificent daughters! Clotho spins the thread of life, Lachesis measures it, and Atropos cuts it when a mortal's time arrives. They perform their duties with such unwavering dedication that even the pleas of gods and kings rarely sway them! They certainly inherit their mother's sense of order and, I suspect, a considerable portion of my stubbornness!",
                    "The Fates possess an authority unlike that of any other god, young mortal. Every mortal life rests within their hands, from the humblest shepherd to the mightiest king. Wealth and power hold little influence over their decisions. A rather humbling thought, wouldn't you agree? I take tremendous pride in my daughters, though I must admit, they are not particularly receptive to persuasion!"
                ],
                nextState: null,
                godState: 'themis'
            }
        },
        thetis: {
            low: {
                message: [
                    "Themis warns that Thetis is destined to bear a son greater than his father. Naturally, I abandon any intention of marrying her.",
                    "Thetis marries the mortal Peleus after Themis reveals a troublesome prophecy. Their son is Achilles, a formidable mortal warrior."
                ],
                nextState: null,
                godState: 'themis'
            },
            medium: {
                message: [
                    "My brother Poseidon and I both desire the sea nymph Thetis. However, Themis warns us that her son is destined to surpass his father in greatness. Naturally, neither of us wishes to take such a risk! Thetis marries the mortal Peleus and becomes the mother of Achilles.",
                    "Themis reveals that any son of Thetis is destined to become greater than his father. A rather inconvenient prophecy for the King of Olympus! I have absolutely no intention of repeating the mistakes of Kronos, so Thetis marries Peleus instead. Their son Achilles becomes one of the greatest mortal warriors."
                ],
                nextState: null,
                godState: 'themis'
            },
            high: {
                message: [
                    "Ah, Thetis! Both Poseidon and I admire the beautiful sea nymph, until Themis reveals a rather alarming prophecy: her son is destined to surpass his father! Ha! You can imagine how quickly my brother and I lose interest! Thetis marries the mortal Peleus instead, and their son Achilles becomes a warrior of extraordinary renown. I owe Themis considerable gratitude for that particular warning!",
                    "Imagine my predicament, young mortal! Themis warns me that a son born to Thetis surpasses his father in greatness. My grandfather loses his throne to Kronos, and Kronos loses his throne to me. I certainly have no intention of continuing that ridiculous family tradition! Thetis marries Peleus, and their son Achilles achieves magnificent glory upon the battlefield. A splendid outcome, particularly for the security of my throne!"
                ],
                nextState: null,
                godState: 'themis'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. The Fates or the prophecy of Thetis?",
                    "Which interests you? The Fates or Thetis?"
                ],
                nextState: 'awaitingThemisDetail',
                godState: 'themis'
            },
            medium: {
                message: [
                    "Very well! Shall I tell you about my daughters, the Fates, or the prophecy concerning Thetis?",
                    "Both are remarkable subjects, mortal. Would you prefer to hear about the Fates or the prophecy of Thetis?"
                ],
                nextState: 'awaitingThemisDetail',
                godState: 'themis'
            },
            high: {
                message: [
                    "Excellent! Shall I introduce you to my magnificent daughters, the Fates, or recount the prophecy of Thetis that saves me a considerable amount of trouble?",
                    "Ah, I admire your curiosity, young mortal! Do you wish to explore the extraordinary powers of the Fates or hear how the wisdom of Themis protects my throne through her prophecy concerning Thetis?"
                ],
                nextState: 'awaitingThemisDetail',
                godState: 'themis'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "As you wish. Let us turn our attention elsewhere."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, though the wisdom of Themis is certainly worthy of your attention. What else interests you?",
                    "Perhaps another tale interests you more, mortal. I possess plenty to share."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! Perhaps you prefer a tale with a little less prophecy and considerably more thunder? I certainly possess plenty of those!",
                    "Very well! Though I greatly admire the wisdom of Themis, I understand that other subjects may capture your imagination. What else shall we explore?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingPrometheusDetails: {
        fire: {
            low: {
                message: [
                    "Prometheus steals fire from the gods and delivers it to humanity in a hollow fennel stalk. Such blatant defiance of my authority demands punishment.",
                    "At Mecone, Prometheus attempts to deceive me with a sacrificial offering. I deny humanity fire, yet that troublesome Titan steals it regardless!"
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "At Mecone, Prometheus conceals bones beneath an appealing layer of fat and hides the finest meat beneath an unappealing stomach. He attempts to deceive me into accepting the inferior offering! I withhold fire from humanity, yet the insolent Titan steals it back inside a hollow fennel stalk. His audacity knows no bounds!",
                    "Prometheus believes humanity deserves the gift of fire, despite my decision to withhold it. He conceals a flame within a hollow fennel stalk and carries it to your world. Naturally, your kind celebrates him as a hero, whilst I see a Titan with a rather serious disregard for divine authority!"
                ],
                nextState: null,
                godState: 'prometheus'
            },
            high: {
                message: [
                    "Ah, the infamous theft of fire! At Mecone, Prometheus attempts to deceive me by disguising a pile of bones as a magnificent sacrificial offering. Does he truly believe Zeus is so easily fooled?! I withhold fire from humanity, yet that infuriating Titan smuggles a flame to your world inside a hollow fennel stalk! I reluctantly admire his ingenuity, young mortal, though I certainly do not appreciate being the subject of it!",
                    "Prometheus looks upon your kind and sees extraordinary potential. He believes fire allows humanity to cook food, forge tools and build magnificent civilisations. Against my express command, he steals a flame from the heavens and delivers it to your world. The nerve of that Titan! Still, when I consider the remarkable things your kind accomplishes with fire, I understand why you hold him in such high regard. Do not expect me to admit that twice!"
                ],
                nextState: null,
                godState: 'prometheus'
            }
        },
        punishment: {
            low: {
                message: [
                    "I order Prometheus to be chained to a mountain in the Caucasus. Each day, an eagle devours his liver, which regenerates each night. Defiance carries consequences, mortal.",
                    "Prometheus endures a punishment befitting his defiance. He remains chained to a mountain until my son Heracles eventually secures his freedom."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "I command that Prometheus be chained to a mountain in the Caucasus. Each day, an eagle descends upon him and devours his liver, which grows back each night because he is immortal. A rather unpleasant arrangement, certainly, but I cannot permit such deliberate defiance of my authority!",
                    "Prometheus remains chained to a mountain, enduring the same punishment each day. Eventually, my son Heracles encounters him, slays the eagle with an arrow and frees the troublesome Titan with my permission. Even divine punishment need not endure forever, mortal."
                ],
                nextState: null,
                godState: 'prometheus'
            },
            high: {
                message: [
                    "When Prometheus defies me, I devise a punishment worthy of his immortality. I order him chained to a mountain in the Caucasus, where an eagle devours his liver each day. Each night, it regenerates, and his ordeal begins anew. Yet the stubborn Titan refuses to surrender his pride! I must admit, young mortal, his determination is extraordinary. Infuriating, certainly, but extraordinary!",
                    "Ah, even the punishment of Prometheus eventually reaches its conclusion! My magnificent son Heracles encounters the imprisoned Titan and slays the eagle with a well-placed arrow. I permit his liberation, bringing an end to his suffering and furthering the glory of my son. Besides, eternity is a terribly long time to remain angry with someone, even for me! Though Prometheus certainly tests that principle."
                ],
                nextState: null,
                godState: 'prometheus'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. His theft of fire or his punishment?",
                    "Which interests you? The stolen fire or the consequences of his defiance?"
                ],
                nextState: 'awaitingPrometheusDetail',
                godState: 'prometheus'
            },
            medium: {
                message: [
                    "Very well! Shall I recount how that meddlesome Titan steals fire or explain the punishment I impose upon him?",
                    "Ah, you wish to hear more of that troublesome Titan! Does his theft of fire interest you, or would you prefer to hear about his punishment?"
                ],
                nextState: 'awaitingPrometheusDetail',
                godState: 'prometheus'
            },
            high: {
                message: [
                    "Excellent, young mortal! Shall I recount the outrageous theft of fire or explain what happens when a Titan thoroughly exhausts the patience of Zeus?",
                    "Ah, your curiosity reminds me somewhat of Prometheus himself! Though I sincerely hope you possess better judgement. Shall we explore his theft of fire or his rather unfortunate punishment?"
                ],
                nextState: 'awaitingPrometheusDetail',
                godState: 'prometheus'
            }
        },
        no: {
            low: {
                message: [
                    "Very well. I tire of discussing that Titan anyway.",
                    "As you wish, mortal. Let us discuss someone less irritating."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! My mood certainly improves when Prometheus is no longer the subject of conversation.",
                    "A sensible decision, mortal. There are plenty of other beings in my realm who cause me considerably less frustration!"
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ha! Perhaps that is for the best, young mortal. Another moment discussing Prometheus and I may accidentally summon a thunderstorm! What else interests you?",
                    "As you wish! Let us find a subject that requires considerably fewer complaints from the King of Olympus. Though with my family, that may prove rather difficult!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingAtlasDetail: {
        punishment: {
            low: {
                message: [
                    "Atlas stands against me during the Titanomachy. Following my victory, I condemn him to support the heavens upon his shoulders.",
                    "Atlas bears the weight of the heavens, not the Earth, mortal. Such is the consequence of challenging my authority."
                ],
                nextState: null,
                godState: 'atlas'
            },
            medium: {
                message: [
                    "Atlas fights alongside the Titans during their war against me. Despite his extraordinary strength, he cannot prevent my victory! Whilst many Titans endure imprisonment in Tartarus, I condemn Atlas to support the heavens for eternity. His strength finally serves a useful purpose!",
                    "Atlas possesses tremendous strength, mortal, yet he foolishly chooses to oppose me during the Titanomachy. Upon securing victory, I place the heavens upon his shoulders. Do not confuse the heavens with the Earth, however! Even Atlas does not carry your entire world."
                ],
                nextState: null,
                godState: 'atlas'
            },
            high: {
                message: [
                    "Ah, the mighty Atlas! During the Titanomachy, he stands alongside my enemies, convinced that his extraordinary strength can secure their victory. Naturally, the Titans fall before my thunderbolts! Rather than imprison Atlas in Tartarus, I find a more suitable occupation for him: supporting the heavens themselves! Ha! I certainly know how to make use of someone's talents, young mortal!",
                    "Atlas possesses strength worthy of admiration, young mortal, but strength without wisdom is a dangerous combination. He challenges my authority and consequently bears the heavens upon his shoulders for eternity. I must admit, his endurance is remarkable! Though I suspect he wishes he chooses a rather different allegiance during our war."
                ],
                nextState: null,
                godState: 'atlas'
            }
        },
        heracles: {
            low: {
                message: [
                    "My son Heracles temporarily supports the heavens whilst Atlas retrieves the golden apples of the Hesperides. Atlas attempts to abandon his burden, but Heracles outwits him.",
                    "Atlas attempts to deceive Heracles into carrying the heavens permanently. My son tricks him into accepting the burden once more. Strength alone does not guarantee victory."
                ],
                nextState: null,
                godState: 'atlas'
            },
            medium: {
                message: [
                    "During his twelve labours, Heracles requires the golden apples of the Hesperides. Atlas agrees to retrieve them whilst Heracles supports the heavens. Upon returning, Atlas decides he rather enjoys his freedom! My son cleverly asks him to hold the heavens briefly whilst he adjusts his shoulder padding. Atlas agrees, and Heracles departs with the apples. Ha! Magnificent!",
                    "Atlas sees an opportunity to escape his punishment when my son Heracles temporarily accepts his burden. He retrieves the golden apples but refuses to take the heavens back! Heracles pretends to agree, asking only that Atlas supports them whilst he makes himself comfortable. The foolish Titan obliges, and my son walks away victorious!"
                ],
                nextState: null,
                godState: 'atlas'
            },
            high: {
                message: [
                    "Ah, one of my favourite tales concerning Heracles! My magnificent son requires the golden apples of the Hesperides, so he agrees to support the heavens whilst Atlas retrieves them. Upon returning, Atlas decides to leave Heracles with his burden permanently. The audacity! Heracles pretends to accept, asking Atlas to hold the heavens whilst he adjusts his shoulder padding. Atlas agrees, and my son simply walks away with the apples! Ha! Clearly, Heracles inherits more than just my strength!",
                    "Imagine the delight of Atlas, young mortal! For once, the heavens rest upon someone else's shoulders. He retrieves the golden apples for Heracles and announces that he intends to deliver them himself, leaving my son with his eternal burden. Heracles calmly asks Atlas to take the heavens back for a moment whilst he makes himself comfortable. The Titan obliges without suspicion! Ha! My son departs with the apples, and Atlas finds himself precisely where he begins. That is what happens when one underestimates a son of Zeus!"
                ],
                nextState: null,
                godState: 'atlas'
            }
        },
        yes: {
            low: {
                message: [
                    "Then choose, mortal. His punishment or his encounter with Heracles?",
                    "Which interests you? The punishment of Atlas or the tale of Heracles?"
                ],
                nextState: 'awaitingAtlasDetail',
                godState: 'atlas'
            },
            medium: {
                message: [
                    "Very well! Shall I explain why Atlas supports the heavens or recount his rather unfortunate encounter with Heracles?",
                    "Would you prefer to hear about the punishment I impose upon Atlas or how my son Heracles manages to outwit him?"
                ],
                nextState: 'awaitingAtlasDetail',
                godState: 'atlas'
            },
            high: {
                message: [
                    "Excellent, young mortal! Shall I recount how I find an eternal occupation for Atlas or how my magnificent son Heracles demonstrates that intelligence can triumph over strength?",
                    "Ah, both tales bring me considerable amusement! Would you prefer to hear about the punishment of Atlas or his rather embarrassing encounter with my son Heracles?"
                ],
                nextState: 'awaitingAtlasDetail',
                godState: 'atlas'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal. Choose another subject.",
                    "As you wish. Atlas has enough upon his shoulders without our attention."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well! Let us leave Atlas to his rather demanding responsibilities. What else interests you?",
                    "As you wish, mortal. There are plenty of other remarkable beings within my realm."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Ha! Very well, young mortal. Let us leave Atlas to his rather heavy responsibilities! I possess plenty of other tales to entertain you.",
                    "As you wish! Fortunately, conversing with me requires considerably less effort than supporting the heavens. What else shall we explore, young mortal?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingPrimordialDetail: {
        chaos: {
            low: {
                message: [
                    "Chaos is the primordial void from which the earliest divine beings emerge. Its existence precedes even my own.",
                    "Chaos embodies the vast emptiness at the beginning of existence. Do not confuse it with mere disorder, mortal."
                ],
                nextState: null,
                godState: 'chaos'
            },
            medium: {
                message: [
                    "Ah, Chaos! Before my magnificent Olympus exists, before the Titans claim their power, there is Chaos. It embodies the vast emptiness at the beginning of existence. Shall I tell you about the origins of creation or the children of Chaos?",
                    "Chaos represents the primordial void, mortal. From it emerge the darkness of Erebus and the night of Nyx. Even the King of Olympus recognises its significance! Would you like to hear about creation or the children of Chaos?"
                ],
                nextState: 'awaitingChaosDetail',
                godState: 'chaos'
            },
            high: {
                message: [
                    "Ah, Chaos! Imagine a cosmos without mountains, oceans or even my magnificent throne upon Olympus! Chaos is the primordial void that precedes them all. Even I find the origins of existence rather extraordinary, young mortal. Shall I tell you about creation or the mysterious children of Chaos?",
                    "Chaos embodies the vast emptiness at the beginning of existence, young mortal. From these mysterious origins emerges the magnificent cosmos over which I reign! Naturally, I prefer the divine order I establish to an endless void. An empty universe provides remarkably few opportunities for admiration! Would you like to hear about creation or the children of Chaos?"
                ],
                nextState: 'awaitingChaosDetail',
                godState: 'chaos'
            }
        },
        gaia: {
            low: {
                message: [
                    "Gaia is the embodiment of the earth and my grandmother. She brings forth the heavens, mountains and seas.",
                    "Gaia is the great Earth Mother, mortal. She is the mother of the Titans, including my father Kronos and my mother Rhea."
                ],
                nextState: null,
                godState: 'gaia'
            },
            medium: {
                message: [
                    "Gaia is my grandmother and the very embodiment of the earth beneath your feet. She brings forth countless divine beings and possesses extraordinary power. Though I owe her much, we do not always agree! Shall I tell you about the birth of the Titans or the war against the Giants?",
                    "Ah, Gaia! The great Earth Mother and grandmother of the King of Olympus. She aids me against my father Kronos, yet later challenges my own authority. My family is rarely straightforward, mortal! Would you like to hear about the birth of the Titans or the war against the Giants?"
                ],
                nextState: 'awaitingGaiaDetail',
                godState: 'gaia'
            },
            high: {
                message: [
                    "Ah, my formidable grandmother Gaia! Every mountain you climb and every field you wander rests upon her very being. I owe her much, particularly for her assistance against my father. Though she possesses a rather irritating habit of challenging whoever occupies the throne! Shall I tell you about the birth of the Titans or my glorious war against the Giants?",
                    "Gaia, the magnificent Earth Mother! She brings forth the heavens, mountains and seas, and her descendants include some of the mightiest beings in existence, myself included, naturally! I hold great respect for my grandmother, though her temper occasionally rivals my own. Would you like to hear about the birth of the Titans or the war against the Giants, young mortal?"
                ],
                nextState: 'awaitingGaiaDetail',
                godState: 'gaia'
            }
        },
        ouranos: {
            low: {
                message: [
                    "Ouranos is the embodiment of the heavens and my grandfather. Together with Gaia, he fathers the twelve Titans.",
                    "Ouranos stretches across the earth as the heavens. He is the father of Kronos and Rhea, and therefore my grandfather."
                ],
                nextState: null,
                godState: 'ouranos'
            },
            medium: {
                message: [
                    "Ouranos is my grandfather and the very embodiment of the heavens above you. Together with Gaia, he fathers some of the mightiest beings in existence, though he treats many of them with considerable cruelty. Shall I tell you about his children or his overthrow by Kronos?",
                    "Ah, Ouranos! My grandfather embodies the heavens themselves. Despite his extraordinary power, his cruelty towards his own children ultimately costs him his position. Would you like to hear about his children or his overthrow by my father Kronos?"
                ],
                nextState: 'awaitingOuranosDetail',
                godState: 'ouranos'
            },
            high: {
                message: [
                    "Ah, my grandfather Ouranos! He embodies the magnificent heavens stretching above your head. Though I command the sky, he is the heavens themselves. Unfortunately, his cruelty towards his children earns him the fury of my grandmother Gaia. Believe me, young mortal, that is a dangerous enemy to make! Shall I tell you about his children or his overthrow by Kronos?",
                    "Ouranos, my mighty grandfather! He possesses extraordinary power, yet foolishly believes he can imprison his own children without consequence. My father Kronos overthrows him, only to suffer a remarkably similar fate at my hands! Ha! My family certainly provides some entertaining lessons in irony. Would you like to hear about his children or his overthrow?"
                ],
                nextState: 'awaitingOuranosDetail',
                godState: 'ouranos'
            }
        },
        nyx: {
            low: {
                message: [
                    "Nyx is the primordial embodiment of night. She emerges from Chaos and possesses considerable power.",
                    "Nyx embodies the darkness of night, mortal. Even I recognise her extraordinary power."
                ],
                nextState: null,
                godState: 'nyx'
            },
            medium: {
                message: [
                    "Ah, Nyx! The primordial embodiment of night and mother of many powerful beings, including Sleep and Death. She commands even my respect, mortal, and I do not grant that lightly! Shall I tell you about her children or why I refuse to challenge her?",
                    "Nyx emerges from Chaos and embodies the night that blankets your world. Her power is extraordinary, and I find little reason to provoke her. A wise king chooses his battles carefully! Would you like to hear about her children or why I refuse to challenge her?"
                ],
                nextState: 'awaitingNyxDetail',
                godState: 'nyx'
            },
            high: {
                message: [
                    "Ah, the formidable Nyx! When darkness blankets your world, you witness her very presence. She emerges from Chaos and brings forth some rather unsettling children, including Sleep and Death. Even I exercise caution around her. Now, do not mistake caution for cowardice, young mortal! Shall I tell you about her children or why I refuse to challenge her?",
                    "Nyx possesses a power that commands even my respect, young mortal. She embodies the night itself and is mother to some of the most mysterious beings in my cosmos. Am I afraid of her? Ha! I simply possess enough wisdom not to make an unnecessary enemy of the night itself! Would you like to hear about her children or why I refuse to challenge her?"
                ],
                nextState: 'awaitingNyxDetail',
                godState: 'nyx'
            }
        },
        tartarus: {
            low: {
                message: [
                    "Tartarus embodies the great abyss beneath the Underworld. It serves as a prison for the enemies of Olympus.",
                    "Tartarus is both a primordial being and the deepest abyss in existence. Within its depths, I imprison the defeated Titans."
                ],
                nextState: null,
                godState: 'tartarus'
            },
            medium: {
                message: [
                    "Tartarus embodies the great abyss far beneath the kingdom of my brother Hades. Within its depths, I imprison those who threaten the divine order. It is certainly not somewhere you wish to visit, mortal! Shall I tell you about the imprisonment of the Titans or my battle against Typhon?",
                    "Ah, Tartarus! Even the depths of my brother's Underworld pale in comparison to this enormous abyss. It serves as a prison for my defeated enemies and is also a primordial being of immense power. Would you like to hear about the imprisonment of the Titans or my battle against Typhon?"
                ],
                nextState: 'awaitingTartarusDetail',
                godState: 'tartarus'
            },
            high: {
                message: [
                    "Ah, Tartarus! Imagine dropping a bronze anvil from the earth and watching it fall for nine days before reaching its depths! Within this enormous abyss, I imprison the Titans who challenge my authority. Tartarus also fathers one of my most formidable enemies, the monstrous Typhon. Shall I tell you about the imprisonment of the Titans or my glorious battle against Typhon, young mortal?",
                    "Tartarus lies far beneath the kingdom of my brother Hades, young mortal. It embodies an abyss so deep and dreadful that even the gods have little desire to enter it. Naturally, it provides the perfect accommodation for those foolish enough to challenge my throne! Ha! Would you like to hear about the imprisonment of the Titans or my extraordinary battle against Typhon?"
                ],
                nextState: 'awaitingTartarusDetail',
                godState: 'tartarus'
            }
        },
        chronos: {
            low: {
                message: [
                    "Chronos is the primordial embodiment of time itself. Do not confuse him with Kronos, my father.",
                    "Chronos embodies the endless passage of time, mortal. His existence precedes even the reign of the Titans."
                ],
                nextState: null,
                godState: 'chronos'
            },
            medium: {
                message: [
                    "Chronos embodies time itself, mortal. Unlike the gods who govern particular realms, he represents a fundamental force of existence. And no, he is not my troublesome father Kronos! Shall I tell you about the cosmic egg or the birth of Aether and Chaos?",
                    "Ah, Chronos! The primordial embodiment of time. Even my magnificent thunderbolts cannot halt its passage. He plays an extraordinary role in the creation of my cosmos. Would you like to hear about the cosmic egg or the birth of Aether and Chaos?"
                ],
                nextState: 'awaitingChronosDetail',
                godState: 'chronos'
            },
            high: {
                message: [
                    "Ah, the mysterious Chronos! He embodies the endless passage of time, a force that extends beyond even my considerable authority. I command the heavens, unleash thunderbolts and rule over gods and mortals, yet time marches onwards regardless! Shall I tell you about the cosmic egg or the birth of Aether and Chaos, young mortal?",
                    "Chronos embodies time itself, young mortal. Now, do not confuse him with my father Kronos! One helps establish the foundations of existence, whilst the other possesses a rather unfortunate appetite for his own children. A considerable difference, I assure you! Ha! Would you like to hear about the cosmic egg or the birth of Aether and Chaos?"
                ],
                nextState: 'awaitingChronosDetail',
                godState: 'chronos'
            }
        },
        yes: {
            low: {
                message: [
                    "Choose, mortal. Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos.",
                    "Which primordial being interests you? Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos?"
                ],
                nextState: 'awaitingPrimordialDetail',
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Shall I speak of Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos?",
                    "Each primordial being embodies a fundamental part of existence. Choose between Chaos, Gaia, Ouranos, Nyx, Tartarus and Chronos."
                ],
                nextState: 'awaitingPrimordialDetail',
                godState: null
            },
            high: {
                message: [
                    "Excellent! Even the mightiest Olympians owe their existence to these ancient beings. Ask me of Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos.",
                    "Your curiosity delights me, young mortal! Let us explore the very foundations of existence. Choose Chaos, Gaia, Ouranos, Nyx, Tartarus or Chronos."
                ],
                nextState: 'awaitingPrimordialDetail',
                godState: null
            }
        },
        no: {
            low: {
                message: [
                    "So be it. Choose another subject, mortal.",
                    "Very well. I shall speak no further of the primordials."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "As you wish, mortal. Perhaps the affairs of Olympus interest you more.",
                    "Very well. There are many other mysteries within my realm."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! The cosmos holds countless wonders beyond the primordial beings.",
                    "Very well! My knowledge extends far beyond the origins of existence. What else would you like to discover?"
                ],
                nextState: null,
                godState: null
            }
        },
    },
    awaitingChaosDetail: {
        creation: {
            low: {
                message: [
                    "First there is Chaos, the primordial void. Then emerge Gaia, Tartarus and Eros, establishing the foundations of existence.",
                    "Chaos precedes all else, mortal. Gaia embodies the earth, Tartarus the great abyss, and Eros the force of desire."
                ],
                nextState: null,
                godState: 'chaos'
            },
            medium: {
                message: [
                    "In the beginning, there is Chaos. Then emerge Gaia, the earth, Tartarus, the great abyss, and Eros, the force of desire. From these foundations, the cosmos gradually takes shape. My divine family owes its very existence to these extraordinary beginnings!",
                    "Before there is an Olympus for me to rule, there is Chaos. Gaia emerges as the earth, Tartarus forms the great abyss beneath it, and Eros brings the power of desire. Remarkable, is it not, mortal? Even the greatest kingdom requires foundations."
                ],
                nextState: null,
                godState: 'chaos'
            },
            high: {
                message: [
                    "Imagine it, young mortal! No mountains, no oceans, no magnificent Olympus! First there is Chaos, followed by Gaia, Tartarus and Eros. Gaia brings forth the heavens and the seas, and the cosmos begins to take shape. From these humble beginnings emerges my extraordinary divine family. Naturally, its greatest achievement stands before you!",
                    "All existence begins with the vast emptiness of Chaos. Then emerge Gaia, Tartarus and Eros, providing the foundations upon which the cosmos develops. Generations of divine beings follow, eventually leading to my glorious reign! Though I take great pride in my kingdom, even I marvel at its mysterious beginnings, young mortal."
                ],
                nextState: null,
                godState: 'chaos'
            }
        },
        children: {
            low: {
                message: [
                    "From Chaos emerge Erebus, the embodiment of darkness, and Nyx, the embodiment of night. Together they produce Aether and Hemera.",
                    "Nyx and Erebus emerge from Chaos. Their children, Aether and Hemera, embody heavenly light and day."
                ],
                nextState: null,
                godState: 'chaos'
            },
            medium: {
                message: [
                    "From Chaos emerge Erebus and Nyx, the embodiments of darkness and night. Together they produce Aether, the bright upper air, and Hemera, the embodiment of day. Quite remarkable, mortal, that darkness and night give rise to light and day!",
                    "Chaos brings forth Erebus and Nyx. From their union emerge Aether and Hemera, who embody heavenly light and day. I hold particular respect for Nyx. Her power is considerable, and even I exercise caution in her presence."
                ],
                nextState: null,
                godState: 'chaos'
            },
            high: {
                message: [
                    "Ah, one of the more fascinating branches of our divine family! From Chaos emerge Erebus and Nyx, darkness and night themselves. Together they produce Aether and Hemera, the bright upper air and day. Imagine that, young mortal! Light itself descends from darkness. The cosmos possesses a rather wonderful sense of irony!",
                    "Chaos brings forth Erebus and the formidable Nyx, who together produce Aether and Hemera. From darkness and night emerge heavenly light and day! I find their family particularly fascinating, though Nyx commands even my respect. And before you ask, mortal, no, I do not fear the dark! Ha!"
                ],
                nextState: null,
                godState: 'chaos'
            }
        },
        yes: {
            low: {
                message: [
                    "Creation or the children of Chaos, mortal?",
                    "Choose between creation and the children of Chaos."
                ],
                nextState: 'awaitingChaosDetail',
                godState: 'chaos'
            },
            medium: {
                message: [
                    "Very well, mortal! Would you like to hear about creation or the children of Chaos?",
                    "Which interests you more, the origins of creation or the children of Chaos?"
                ],
                nextState: 'awaitingChaosDetail',
                godState: 'chaos'
            },
            high: {
                message: [
                    "Excellent! Your curiosity pleases me, young mortal. Shall we explore the origins of creation or the mysterious children of Chaos?",
                    "Ha! I admire your enthusiasm for the origins of my cosmos! Which tale interests you more, creation or the children of Chaos?"
                ],
                nextState: 'awaitingChaosDetail',
                godState: 'chaos'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal.",
                    "As you wish."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. There are plenty of other divine beings to discuss.",
                    "As you wish. Perhaps another tale of my cosmos interests you."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Very well, young mortal! My cosmos contains countless other extraordinary tales, and I am delighted to share them with you.",
                    "Ha! Perhaps tales of my own glorious adventures interest you more. Ask away, young mortal!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingGaiaDetail: {
        titans: {
            low: {
                message: [
                    "Gaia brings forth Ouranos, the heavens. Together they produce the twelve Titans, the Cyclopes and the Hundred-Handed Ones.",
                    "My grandmother Gaia and my grandfather Ouranos are the parents of the twelve Titans, including my father Kronos and my mother Rhea."
                ],
                nextState: null,
                godState: 'gaia'
            },
            medium: {
                message: [
                    "Gaia brings forth Ouranos, who stretches across the earth as the heavens. Together they produce the twelve Titans, the Cyclopes and the Hundred-Handed Ones. Ouranos imprisons some of his children within Gaia, provoking her fury. My grandmother is certainly not someone you wish to anger!",
                    "My grandmother Gaia and my grandfather Ouranos produce twelve mighty Titans, including my parents, Kronos and Rhea. They also produce the one-eyed Cyclopes and the formidable Hundred-Handed Ones. Both prove invaluable in my war against the Titans, mortal!"
                ],
                nextState: null,
                godState: 'gaia'
            },
            high: {
                message: [
                    "Ah, the origins of my extraordinary family! Gaia brings forth Ouranos, the heavens, and together they produce twelve Titans, three Cyclopes and three Hundred-Handed Ones. Ouranos foolishly imprisons his monstrous children, earning my grandmother's fury. I assure you, young mortal, angering the very earth beneath your feet is a remarkably poor decision!",
                    "My grandmother Gaia brings forth Ouranos, and together they produce some of the mightiest beings in existence! Among their children are my parents, Kronos and Rhea, the Cyclopes who forge my magnificent thunderbolts, and the Hundred-Handed Ones who aid me against the Titans. Quite the remarkable family, is it not? Though naturally, I consider myself its crowning achievement!"
                ],
                nextState: null,
                godState: 'gaia'
            }
        },
        giants: {
            low: {
                message: [
                    "Gaia opposes my reign and sends the Giants against Olympus. With the assistance of my son Heracles, I defeat them.",
                    "The Giants challenge the Olympians at Gaia's urging. A prophecy requires the assistance of a mortal, so my son Heracles joins the battle."
                ],
                nextState: null,
                godState: 'gaia'
            },
            medium: {
                message: [
                    "My grandmother Gaia resents the imprisonment of the Titans and sends the Giants against Olympus. A prophecy declares that the gods cannot defeat them without mortal assistance. Fortunately, my mighty son Heracles joins our ranks, and together we crush their rebellion!",
                    "Gaia challenges my authority by raising the Giants against the Olympians. Imagine my frustration, mortal! My own grandmother opposes my reign. With the strength of my fellow Olympians and the courage of my son Heracles, I secure victory and defend my throne."
                ],
                nextState: null,
                godState: 'gaia'
            },
            high: {
                message: [
                    "Ah, the Gigantomachy! My grandmother Gaia helps me overthrow Kronos, only to send the Giants against my own throne! Can you believe such behaviour, young mortal? A prophecy declares that we require mortal assistance to defeat them, so I summon my magnificent son Heracles. With his courage and our divine might, we crush the rebellion! Never underestimate what a mortal can achieve.",
                    "My grandmother certainly knows how to test my patience! Gaia raises an army of mighty Giants against Olympus, determined to challenge my authority. Yet a prophecy reveals that only with mortal assistance can we defeat them. My son Heracles answers the call without hesitation! Together with my fellow Olympians, we triumph. Few things fill me with greater pride than witnessing my children perform such extraordinary deeds!"
                ],
                nextState: null,
                godState: 'gaia'
            }
        },
        yes: {
            low: {
                message: [
                    "The birth of the Titans or the war against the Giants, mortal?",
                    "Choose between the birth of the Titans and the war against the Giants."
                ],
                nextState: 'awaitingGaiaDetail',
                godState: 'gaia'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I tell you about the birth of the Titans or the war against the Giants?",
                    "Which interests you more, the birth of the Titans or my battle against the Giants?"
                ],
                nextState: 'awaitingGaiaDetail',
                godState: 'gaia'
            },
            high: {
                message: [
                    "Excellent! My grandmother's tales are certainly worth hearing, young mortal. Shall we explore the birth of the Titans or my glorious war against the Giants?",
                    "Ha! I admire your curiosity! Would you prefer to discover the origins of my divine family through the birth of the Titans, or hear how my magnificent son Heracles aids me against the Giants?"
                ],
                nextState: 'awaitingGaiaDetail',
                godState: 'gaia'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal.",
                    "As you wish."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Perhaps another member of my divine family interests you.",
                    "As you wish. My family certainly provides no shortage of extraordinary tales."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Very well, young mortal! Though my grandmother provides some extraordinary tales, my divine family offers countless others. What else interests you?",
                    "Ha! Perhaps that is enough family drama for now. Believe me, ruling Olympus provides more than enough of it! What else would you like to know, young mortal?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingOuranosDetail: {
        children: {
            low: {
                message: [
                    "Ouranos fathers the twelve Titans, three Cyclopes and three Hundred-Handed Ones with Gaia. He cruelly imprisons some of his children within the earth.",
                    "Among the children of Ouranos are my parents, Kronos and Rhea, alongside the Cyclopes and the Hundred-Handed Ones."
                ],
                nextState: null,
                godState: 'ouranos'
            },
            medium: {
                message: [
                    "My grandfather Ouranos fathers twelve Titans, three Cyclopes and three Hundred-Handed Ones. He despises his monstrous children and imprisons them within Gaia. I, however, recognise their extraordinary abilities and grant them freedom. Their assistance proves invaluable in my war against the Titans!",
                    "Ouranos possesses some remarkably powerful children, mortal. The Cyclopes possess extraordinary craftsmanship, whilst the Hundred-Handed Ones possess immense strength. Yet my grandfather chooses imprisonment over appreciation! Such foolishness is hardly befitting a ruler."
                ],
                nextState: null,
                godState: 'ouranos'
            },
            high: {
                message: [
                    "My grandfather Ouranos fathers some truly extraordinary beings! Among them are the Cyclopes, each possessing a single eye, and the Hundred-Handed Ones, each possessing fifty heads and a hundred arms. Yet the fool imprisons them! I grant them freedom, and in return the Cyclopes provide my magnificent thunderbolts, whilst the Hundred-Handed Ones aid me in battle. A wise king recognises the strengths of others, young mortal!",
                    "Imagine possessing a hundred arms, young mortal! The Hundred-Handed Ones possess such extraordinary strength, yet my grandfather treats them as a burden. I recognise their worth, just as I recognise the remarkable craftsmanship of the Cyclopes. Ouranos sees monsters where I see powerful allies! That, mortal, is the difference between a foolish ruler and a magnificent king!"
                ],
                nextState: null,
                godState: 'ouranos'
            }
        },
        overthrow: {
            low: {
                message: [
                    "Gaia fashions a mighty sickle and persuades Kronos to overthrow Ouranos. My father seizes power from him and establishes the reign of the Titans.",
                    "Ouranos earns Gaia's fury through his cruelty. She provides Kronos with a sickle, allowing him to overthrow his father and claim power."
                ],
                nextState: null,
                godState: 'ouranos'
            },
            medium: {
                message: [
                    "My grandmother Gaia grows furious with Ouranos for imprisoning their children. She fashions a mighty sickle and seeks someone brave enough to challenge him. My father Kronos accepts, overthrows Ouranos and claims power. Rather amusing that Kronos eventually faces the very same rebellion from his own son!",
                    "Ouranos foolishly believes his children pose no threat to him. Gaia creates a sickle and persuades Kronos to challenge his authority. My father triumphs, but Ouranos warns him that his own children bring about his downfall. Naturally, I fulfil that prophecy!"
                ],
                nextState: null,
                godState: 'ouranos'
            },
            high: {
                message: [
                    "Ah, the magnificent irony of my divine family! My grandmother Gaia fashions a mighty sickle and asks her children to overthrow their cruel father. Only Kronos possesses the courage to accept. He defeats Ouranos and claims power, yet Ouranos warns him that his own children bring about his downfall. And who fulfils that warning? Why, the magnificent king before you, of course! Ha!",
                    "My grandfather Ouranos imprisons his children, provoking Gaia's tremendous fury. She arms my father Kronos with a sickle, and he overthrows Ouranos. You might imagine Kronos learns something from this, young mortal, but no! He fears his own children just as his father does, and I overthrow him in turn. Apparently, wisdom skips two generations in my family!"
                ],
                nextState: null,
                godState: 'ouranos'
            }
        },
        yes: {
            low: {
                message: [
                    "His children or his overthrow, mortal?",
                    "Choose between the children of Ouranos and his overthrow."
                ],
                nextState: 'awaitingOuranosDetail',
                godState: 'ouranos'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I tell you about my grandfather's children or his overthrow by Kronos?",
                    "Which interests you more, the children of Ouranos or his overthrow?"
                ],
                nextState: 'awaitingOuranosDetail',
                godState: 'ouranos'
            },
            high: {
                message: [
                    "Excellent! Shall I introduce you to my grandfather's extraordinary children or recount the tale of his overthrow by Kronos?",
                    "Ha! My grandfather certainly provides some valuable lessons in how not to rule! Would you prefer to hear about his children or his overthrow, young mortal?"
                ],
                nextState: 'awaitingOuranosDetail',
                godState: 'ouranos'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal.",
                    "As you wish."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Perhaps another member of my divine family interests you.",
                    "As you wish. There are countless other tales within my cosmos."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Very well, young mortal! Perhaps you prefer tales of a more competent ruler. I happen to know one rather well! Ha!",
                    "Ah, enough of my grandfather's foolishness for now! What other mysteries of my magnificent cosmos interest you, young mortal?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingNyxDetail: {
        children: {
            low: {
                message: [
                    "Among the children of Nyx are Hypnos, the embodiment of sleep, Thanatos, the embodiment of death, Nemesis, the embodiment of retribution, and Eris, the embodiment of strife.",
                    "Nyx brings forth many powerful beings, mortal. Her children embody forces such as sleep, death, retribution and strife."
                ],
                nextState: null,
                godState: 'nyx'
            },
            medium: {
                message: [
                    "Nyx possesses a rather unsettling family, mortal. Hypnos brings sleep, Thanatos embodies death, Nemesis punishes excessive pride, and Eris spreads discord. I find Eris particularly troublesome. As though my divine family requires any assistance starting arguments!",
                    "Among the children of Nyx are Hypnos, Thanatos, Nemesis and Eris. Each embodies a powerful force within my cosmos. Hypnos possesses the rather irritating ability to put even gods to sleep, whilst Eris delights in creating quarrels. Neither makes my duties particularly easy!"
                ],
                nextState: null,
                godState: 'nyx'
            },
            high: {
                message: [
                    "Ah, what a delightful collection of troublesome beings! Hypnos brings sleep, Thanatos embodies death, Nemesis delivers retribution, and Eris spreads discord wherever she goes. I particularly dislike the mischief Eris creates amongst my fellow Olympians. Believe me, young mortal, my family possesses quite enough talent for arguing without her assistance!",
                    "The children of Nyx embody some of the most powerful forces in existence, young mortal. Hypnos brings peaceful sleep, Thanatos embodies death, and Nemesis punishes those whose pride becomes excessive. Naturally, my own pride is entirely justified! Ha! Then there is Eris, whose endless quarrels test even my considerable patience."
                ],
                nextState: null,
                godState: 'nyx'
            }
        },
        challenge: {
            low: {
                message: [
                    "Hypnos puts me to sleep at Hera's request. When I discover their deception, he seeks refuge with Nyx. I choose not to provoke her.",
                    "Hypnos escapes my wrath by seeking protection from his mother Nyx. I recognise her power and choose not to pursue him."
                ],
                nextState: null,
                godState: 'nyx'
            },
            medium: {
                message: [
                    "Hera persuades Hypnos to put me to sleep whilst she causes trouble for my son Heracles. When I awaken and discover their deception, my fury knows no bounds! Hypnos seeks refuge with his mother Nyx, and I choose not to pursue him. A wise king recognises when a quarrel is not worth pursuing, mortal.",
                    "That troublesome Hypnos puts me to sleep at Hera's request! When I awaken, I pursue him in my fury, but he seeks protection from Nyx. I choose not to offend her. Do not mistake my restraint for weakness, mortal. Even a king must recognise the power of others."
                ],
                nextState: null,
                godState: 'nyx'
            },
            high: {
                message: [
                    "Ah, that infuriating little trick! Hera persuades Hypnos to put me to sleep whilst she causes trouble for my beloved son Heracles. When I awaken, I am furious! The cowardly Hypnos seeks refuge with his mother Nyx, and I choose not to provoke her. Am I afraid? Certainly not! I simply possess the wisdom not to declare war upon the night itself!",
                    "Ha! You wish to hear about that particular incident, young mortal? Very well. Hypnos puts me to sleep at Hera's request, and when I awaken, I am positively thunderous with rage! He flees to his mother Nyx for protection. I respect her immense power and abandon my pursuit. Now, I assure you, this is a demonstration of exceptional royal judgement, not cowardice! Do stop smiling, mortal!"
                ],
                nextState: null,
                godState: 'nyx'
            }
        },
        yes: {
            low: {
                message: [
                    "Her children or why I refuse to challenge her, mortal?",
                    "Choose between the children of Nyx and why I refuse to challenge her."
                ],
                nextState: 'awaitingNyxDetail',
                godState: 'nyx'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I tell you about her children or why I refuse to challenge her?",
                    "Which interests you more, the children of Nyx or why I choose not to provoke her?"
                ],
                nextState: 'awaitingNyxDetail',
                godState: 'nyx'
            },
            high: {
                message: [
                    "Excellent! Shall I introduce you to her rather troublesome children or explain why even I choose not to challenge her, young mortal?",
                    "Ah, your curiosity pleases me! Would you prefer to hear about her extraordinary children or my exceptionally wise decision not to provoke her? And I emphasise the word wise, mortal!"
                ],
                nextState: 'awaitingNyxDetail',
                godState: 'nyx'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal.",
                    "As you wish."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Perhaps another divine being interests you.",
                    "As you wish. There are plenty of other mysteries within my cosmos."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Excellent! I see little reason to dwell upon occasions when others test my patience. Perhaps you wish to hear of one of my magnificent victories instead?",
                    "Very well, young mortal! Perhaps we turn our attention towards a slightly less intimidating subject. Not that I find Nyx intimidating, of course! Ha!"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingTartarusDetail: {
        imprisonment: {
            low: {
                message: [
                    "Following my victory against the Titans, I imprison my defeated enemies within Tartarus. The Hundred-Handed Ones guard its bronze gates.",
                    "The Titans who oppose me reside within the depths of Tartarus, mortal. Their imprisonment ensures the security of Olympus."
                ],
                nextState: null,
                godState: 'tartarus'
            },
            medium: {
                message: [
                    "Following ten years of war against the Titans, I emerge victorious and imprison my defeated enemies within Tartarus. Mighty bronze gates prevent their escape, and the Hundred-Handed Ones serve as their guards. I certainly have no intention of allowing my father Kronos to challenge my throne again!",
                    "Tartarus provides the perfect prison for the Titans who oppose my reign. Its depths lie as far beneath the earth as the heavens stretch above it. I entrust the Hundred-Handed Ones with guarding my defeated enemies. With a hundred arms each, they certainly possess enough hands for the task!"
                ],
                nextState: null,
                godState: 'tartarus'
            },
            high: {
                message: [
                    "Ah, my glorious victory against the Titans! For ten years, our armies clash until my thunderbolts and the immense strength of the Hundred-Handed Ones secure our triumph. I imprison my defeated enemies within Tartarus, behind mighty bronze gates. My father Kronos exchanges his magnificent throne for a rather miserable abyss! A considerable decline in living arrangements, would you not agree, young mortal?",
                    "Imagine a bronze anvil falling for nine days and nights before reaching Tartarus, young mortal! That is where I imprison the Titans who foolishly challenge my authority. I appoint the mighty Hundred-Handed Ones as their guards, ensuring my enemies remain exactly where they belong. Kronos certainly has plenty of time to contemplate his poor decisions! Ha!"
                ],
                nextState: null,
                godState: 'tartarus'
            }
        },
        typhon: {
            low: {
                message: [
                    "Typhon is the monstrous offspring of Gaia and Tartarus. He challenges my authority, but I defeat him with my thunderbolts and cast him into Tartarus.",
                    "Typhon possesses a hundred serpent heads and immense strength. Despite his formidable power, he falls before my divine might."
                ],
                nextState: null,
                godState: 'tartarus'
            },
            medium: {
                message: [
                    "Gaia and Tartarus produce the monstrous Typhon, a creature possessing a hundred serpent heads and extraordinary strength. He challenges my supremacy, and our battle shakes the very foundations of the cosmos! I unleash my mighty thunderbolts, defeat the beast and cast him into Tartarus.",
                    "Typhon is perhaps one of my most formidable opponents, mortal. Flames blaze from his eyes, and his hundred serpent heads produce terrifying sounds. He seeks dominion over the cosmos, but I meet his challenge with the full fury of my thunderbolts. Naturally, Olympus remains under my command!"
                ],
                nextState: null,
                godState: 'tartarus'
            },
            high: {
                message: [
                    "Ah, Typhon! My grandmother Gaia certainly possesses a talent for producing troublesome relatives! Together with Tartarus, she brings forth a monstrous creature with a hundred serpent heads, each capable of producing terrifying sounds. Our battle shakes the earth, boils the seas and sets the heavens ablaze! I unleash the full fury of my thunderbolts and cast him into Tartarus. Now that, young mortal, is a battle worthy of the King of Olympus!",
                    "Even I acknowledge the extraordinary strength of Typhon, young mortal. The monstrous offspring of Gaia and Tartarus threatens to seize dominion over gods and mortals alike! I rise from my throne and unleash such magnificent thunderbolts that the very foundations of existence tremble. Typhon falls before my might, and I cast him into the depths of Tartarus. A hundred heads, yet not a single one possesses the wisdom to leave me alone! Ha!"
                ],
                nextState: null,
                godState: 'tartarus'
            }
        },
        yes: {
            low: {
                message: [
                    "The imprisonment of the Titans or my battle against Typhon, mortal?",
                    "Choose between the imprisonment of the Titans and Typhon."
                ],
                nextState: 'awaitingTartarusDetail',
                godState: 'tartarus'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I tell you about the imprisonment of the Titans or my battle against Typhon?",
                    "Which interests you more, the imprisonment of my defeated enemies or my extraordinary battle against Typhon?"
                ],
                nextState: 'awaitingTartarusDetail',
                godState: 'tartarus'
            },
            high: {
                message: [
                    "Excellent! Both tales demonstrate why challenging my authority is a remarkably foolish endeavour! Shall I recount the imprisonment of the Titans or my glorious battle against Typhon?",
                    "Ha! You certainly possess an appetite for tales of my magnificent victories, young mortal! Would you prefer to hear about the imprisonment of the Titans or my extraordinary battle against Typhon?"
                ],
                nextState: 'awaitingTartarusDetail',
                godState: 'tartarus'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal.",
                    "As you wish."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Perhaps a less dreadful corner of my cosmos interests you.",
                    "As you wish. There are countless other tales of my divine kingdom."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Very well, young mortal! Perhaps we turn our attention towards somewhere a little more pleasant. Tartarus hardly provides the finest scenery in my magnificent cosmos!",
                    "Ha! Enough of gloomy prisons and troublesome monsters for now. What other wonders of my magnificent kingdom would you like to explore, young mortal?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingChronosDetail: {
        cosmicEgg: {
            low: {
                message: [
                    "In one account of creation, Chronos produces a cosmic egg. From it emerges Phanes, a radiant deity associated with creation and the emergence of life.",
                    "Chronos brings forth a cosmic egg from which Phanes emerges, bringing light and the power of creation into existence."
                ],
                nextState: null,
                godState: 'chronos'
            },
            medium: {
                message: [
                    "In one account of our cosmic origins, Chronos produces a magnificent cosmic egg. From it emerges Phanes, a radiant being with golden wings who possesses the power of creation. Quite extraordinary, mortal! Even my own birth seems rather ordinary in comparison.",
                    "Chronos brings forth a cosmic egg, from which emerges the radiant Phanes. He brings light into the cosmos and possesses the power to generate life. Remarkable, is it not? Such an extraordinary being emerging from something as seemingly simple as an egg!"
                ],
                nextState: null,
                godState: 'chronos'
            },
            high: {
                message: [
                    "Ah, the magnificent cosmic egg! In one account of creation, Chronos brings forth an enormous egg from which emerges Phanes, a radiant deity with golden wings and the power to generate life. Imagine such brilliance emerging from the darkness, young mortal! Of all the extraordinary births within my divine family, this one certainly deserves admiration. Though my own arrival causes considerably more trouble for Kronos! Ha!",
                    "Imagine it, young mortal! Before Olympus stands in all its splendour, Chronos produces a cosmic egg containing the mysterious power of creation. From it emerges the magnificent Phanes, radiating light and bringing forth life. I find the tale rather extraordinary! Though I must confess, whenever an eagle lays an egg upon Olympus, I expect something considerably less dramatic!"
                ],
                nextState: null,
                godState: 'chronos'
            }
        },
        aetherChaos: {
            low: {
                message: [
                    "In another account of creation, Chronos brings forth Aether, Chaos and Erebus. They embody the bright upper air, the primordial void and darkness.",
                    "Chronos produces Aether, Chaos and Erebus, mortal. Together they represent some of the earliest foundations of existence."
                ],
                nextState: null,
                godState: 'chronos'
            },
            medium: {
                message: [
                    "There are several accounts of our cosmic origins, mortal. In one, Chronos brings forth Aether, the bright upper air, Chaos, the primordial void, and Erebus, the embodiment of darkness. These extraordinary forces provide the foundations from which creation unfolds.",
                    "Chronos brings forth Aether, Chaos and Erebus in one account of creation. Aether embodies the brilliant air of the heavens, Chaos represents the vast emptiness, and Erebus embodies darkness. Even before my glorious reign, the cosmos possesses some rather magnificent wonders!"
                ],
                nextState: null,
                godState: 'chronos'
            },
            high: {
                message: [
                    "Ah, the mysterious origins of my magnificent cosmos! In one account, Chronos brings forth Aether, the brilliant upper air, Chaos, the vast primordial void, and Erebus, the embodiment of darkness. Imagine these extraordinary forces emerging as time itself unfolds, young mortal! Even I marvel at the foundations of existence, though naturally, I take great pride in the kingdom that eventually emerges from them!",
                    "The origins of existence are rather fascinating, young mortal. Some accounts place Chaos first, whilst others describe Chronos bringing forth Aether, Chaos and Erebus. Light, emptiness and darkness emerge as the earliest foundations of creation. Which account is correct, you wonder? Even the mysteries of creation inspire debate amongst mortals! I rather enjoy your curiosity. Never cease questioning the wonders of my cosmos!"
                ],
                nextState: null,
                godState: 'chronos'
            }
        },
        yes: {
            low: {
                message: [
                    "The cosmic egg or the birth of Aether and Chaos, mortal?",
                    "Choose between the cosmic egg and the birth of Aether and Chaos."
                ],
                nextState: 'awaitingChronosDetail',
                godState: 'chronos'
            },
            medium: {
                message: [
                    "Very well, mortal! Shall I tell you about the cosmic egg or the birth of Aether and Chaos?",
                    "Which interests you more, the mysterious cosmic egg or the birth of Aether and Chaos?"
                ],
                nextState: 'awaitingChronosDetail',
                godState: 'chronos'
            },
            high: {
                message: [
                    "Excellent! Your curiosity about the origins of existence pleases me, young mortal. Shall we explore the mysterious cosmic egg or the birth of Aether and Chaos?",
                    "Ah, a mortal who appreciates the mysteries of my magnificent cosmos! Would you prefer to hear about the cosmic egg or the extraordinary birth of Aether and Chaos?"
                ],
                nextState: 'awaitingChronosDetail',
                godState: 'chronos'
            }
        },
        no: {
            low: {
                message: [
                    "Very well, mortal.",
                    "As you wish."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Very well, mortal. Perhaps another mystery of my cosmos interests you.",
                    "As you wish. There are countless other tales worthy of your attention."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Very well, young mortal! Time marches onwards, and I certainly possess no shortage of other tales to share with you!",
                    "Ha! Perhaps you prefer tales of thunderbolts, mighty battles and magnificent victories to the mysteries of creation. What else interests you, young mortal?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
    awaitingAphroditeDetail: {
        birth: {
            low: {
                message: [
                    "Kronos defeats Ouranos, and from the sea foam emerges Aphrodite, the goddess of love and beauty.",
                    "Aphrodite rises from the sea foam near Cyprus, possessing a beauty unmatched by mortals."
                ],
                nextState: null,
                godState: 'aphrodite'
            },
            medium: {
                message: [
                    "When Kronos overthrows Ouranos, his divine essence falls into the sea. From the gathering foam emerges Aphrodite, a goddess of extraordinary beauty who comes ashore upon Cyprus.",
                    "Aphrodite's origins are rather unusual, mortal. She emerges from the sea foam following the downfall of Ouranos. From the moment she reaches land, her extraordinary beauty captivates the divine world."
                ],
                nextState: null,
                godState: 'aphrodite'
            },
            high: {
                message: [
                    "Ah, a remarkable tale, young mortal! When Kronos overthrows Ouranos, his divine essence falls into the sea. From the swirling foam rises Aphrodite, magnificent and radiant! She travels to Cyprus, where flowers spring beneath her feet. Thus, from an act of violence emerges the goddess of love and beauty. A rather extraordinary contrast!",
                    "Aphrodite possesses one of the most extraordinary origins among the gods! As Kronos overthrows Ouranos, the sea gathers his divine essence into shimmering foam. From it emerges Aphrodite, whose beauty enchants all who behold her. Even amidst the chaos of divine conflict, beauty finds a way to flourish!"
                ],
                nextState: null,
                godState: 'aphrodite'
            }
        },
        judgementOfParis: {
            low: {
                message: [
                    "Paris must judge whether Hera, Athena or Aphrodite is the fairest. Aphrodite promises him Helen, and his choice brings about the Trojan War.",
                    "Aphrodite wins the golden apple by promising Paris the love of Helen. His foolish decision brings conflict upon Troy."
                ],
                nextState: null,
                godState: 'aphrodite'
            },
            medium: {
                message: [
                    "Eris, the goddess of discord, presents a golden apple intended for the fairest goddess. Hera, Athena and Aphrodite each claim it. I appoint Paris to judge between them. Aphrodite promises him the love of Helen, and he chooses her, setting the Trojan War in motion.",
                    "Hera offers Paris power, Athena offers wisdom and victory, and Aphrodite offers the love of Helen, the most beautiful mortal woman. Paris chooses Aphrodite, despite Helen's marriage to Menelaus. His decision brings terrible consequences upon Troy."
                ],
                nextState: null,
                godState: 'aphrodite'
            },
            high: {
                message: [
                    "Ah, the golden apple! Eris, goddess of discord, sparks a quarrel between Hera, Athena and Aphrodite over which is the fairest. Naturally, I have little desire to judge such a contest! I appoint Paris, a prince of Troy. Hera offers him power, Athena offers wisdom and victory, and Aphrodite promises him Helen. He chooses Aphrodite, and from that single decision springs the mighty Trojan War!",
                    "Ha! Even a golden apple brings chaos among the gods! When Hera, Athena and Aphrodite compete for the title of fairest goddess, I entrust the judgement to Paris. Aphrodite promises him the love of Helen, despite her marriage to Menelaus. Paris accepts, and his choice draws gods and mortals into a devastating war. Remember, young mortal, even the smallest decisions can carry enormous consequences!"
                ],
                nextState: null,
                godState: 'aphrodite'
            }
        },
        yes: {
            low: {
                message: [
                    "Choose, mortal. Her birth or the Judgement of Paris.",
                    "Which tale interests you? Aphrodite's birth or the Judgement of Paris?"
                ],
                nextState: 'awaitingAphroditeDetail',
                godState: 'aphrodite'
            },
            medium: {
                message: [
                    "Very well, mortal. Shall I recount Aphrodite's remarkable birth or the Judgement of Paris?",
                    "Choose between her mysterious origins and the Judgement of Paris, which sparks the Trojan War."
                ],
                nextState: 'awaitingAphroditeDetail',
                godState: 'aphrodite'
            },
            high: {
                message: [
                    "Excellent! Shall I recount her wondrous birth from the sea foam or the infamous Judgement of Paris? Both are remarkable tales, young mortal!",
                    "Your curiosity pleases me! Would you prefer to discover the extraordinary origins of Aphrodite or how the Judgement of Paris brings gods and mortals into conflict?"
                ],
                nextState: 'awaitingAphroditeDetail',
                godState: 'aphrodite'
            }
        },
        no: {
            low: {
                message: [
                    "So be it, mortal. Choose another subject.",
                    "Very well. Speak of something else."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "As you wish, mortal. Perhaps another Olympian interests you.",
                    "Very well. There are many other tales within my divine realm."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "As you wish, young mortal! Olympus holds countless other wonders for you to discover.",
                    "Very well! My realm is filled with extraordinary beings and magnificent tales. What else captures your curiosity?"
                ],
                nextState: null,
                godState: null
            }
        }
    },
}


module.exports = {
conversationFlows
}