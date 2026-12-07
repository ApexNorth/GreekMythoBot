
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
                    "The Nemean Lion possessed a hide that ordinary weapons could not penetrate.",
                    "Dionysus is often depicted alongside panthers, creatures associated with his divine power.",
                    "My son Heracles wore the skin of the Nemean Lion as armour after completing his first labour."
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
                message: "Of course, my friend! There are plenty of other stories we can explore.",
                nextState: null,
                godState: null
            }
        },
        yes: {
            low: {
                message: [
                    "My brother Poseidon commands the seas, shakes the earth and holds dominion over horses. A formidable god, though hardly my equal.",
                    "Hades rules the dead, mortal. Thanatos governs death itself. Do not confuse the two.",
                    "Hestia tends the sacred hearth and desires neither marriage nor a throne. At least one of my siblings possesses some sense."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "Poseidon and Athena both lay claim to Athens. My brother offers a spring of saltwater, whilst Athena offers an olive tree. The mortals favour her gift, much to his displeasure!",
                    "My brother Hades possesses a helm that renders him invisible. The Cyclopes are responsible for its creation, along with Poseidon's trident and my magnificent thunderbolt!",
                    "My wife Hera commands marriage and family. Magnificent temples stand in her honour throughout Argos and Samos. She demands respect, and I strongly advise you to grant it."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "My sister Demeter commands the fertility of the earth. When Persephone resides in the Underworld, Demeter grieves and the land grows barren. Upon her daughter's return, life flourishes once more. Such is the extraordinary strength of a mother's love!",
                    "Ah, Hestia! Whilst Poseidon and Apollo compete for her hand in marriage, she desires neither of them. She swears an oath to remain unmarried, and I grant her a place of honour at every sacred hearth. Her wisdom is something many Olympians could learn from!",
                    "Mortals often fear my brother Hades, but they misunderstand him. He rules the departed with great authority and commands the riches beneath the earth. His kingdom is essential to the order of the cosmos, even if his company is rather gloomy!"
                ],
                nextState: null,
                godState: null
            }
        },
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
                    "Kronos? A mighty Titan, certainly, but a foolish ruler. He overthrows Ouranos with a sickle and claims the cosmos for himself. Naturally, his reign is no match for mine.",
                    "Kronos ruled during the Golden Age, when mortals know neither hardship nor toil. Yet for all his power, he cannot escape his own cowardice."
                ],
                nextState: null,
                godState: 'kronos'
            },
            medium: {
                message: [
                    "Ah, Kronos! When Gaia calls upon her children to overthrow Ouranos, he alone among his brothers accepts the challenge. Armed with a mighty sickle, he claims dominion over the cosmos. I respect his courage, mortal, though I find his abilities as a ruler considerably less impressive.",
                    "Kronos rules during what mortals call the Golden Age. The earth provides food in abundance, and humanity lives without hardship or toil. Yet the foolish Titan spends his reign fearing a prophecy! What good is supreme power if one lives in constant fear of losing it?"
                ],
                nextState: null,
                godState: 'kronos'
            },
            high: {
                message: [
                    "Ah, my father! A formidable Titan with an ambition almost as great as my own! When Gaia presents him with a mighty sickle, he overthrows Ouranos and claims the cosmos for himself. I must admire his audacity! Though it amuses me greatly that the very Titan who overthrows his own father believes his children incapable of doing the same. How terribly mistaken he is!",
                    "Kronos rules over a remarkable era known as the Golden Age, young mortal. Your kind enjoys abundant food, peaceful lives and freedom from toil. A magnificent achievement, I grant him that! Yet the mighty ruler of the cosmos fears his own children so greatly that he swallows them. Ha! Imagine possessing such tremendous power and trembling at the thought of an infant. Such cowardice is unworthy of a king!"
                ],
                nextState: null,
                godState: 'kronos'
            }
        },
        rhea: {
            low: {
                message: [
                    "Rhea is the Titaness of motherhood and the mother of six Olympian gods. She possesses considerably more wisdom than her husband Kronos.",
                    "Rhea protects her children against the tyranny of Kronos. Even I owe a great deal to her courage, mortal."
                ],
                nextState: null,
                godState: 'rhea'
            },
            medium: {
                message: [
                    "Ah, my mother Rhea! She is the Titaness of motherhood and fertility, and mother to Hestia, Demeter, Hera, Hades, Poseidon and myself. Raising such a formidable family is no small accomplishment, I assure you!",
                    "My mother is remarkably cunning, mortal. When Kronos demands to swallow me, she wraps a stone in cloth and presents it to him instead. Ha! The mighty ruler of the cosmos cannot distinguish a stone from his own son! Never underestimate the wisdom of Rhea."
                ],
                nextState: null,
                godState: 'rhea'
            },
            high: {
                message: [
                    "Ah, my beloved mother! Rhea possesses a courage that I greatly admire. When Kronos threatens her children, she seeks the assistance of Gaia and Ouranos and conceals me upon Crete. Imagine defying the most powerful Titan in the cosmos to protect your child! I command the heavens themselves, young mortal, yet I owe my very existence to her bravery.",
                    "Rhea is a magnificent Titaness, young mortal! She is associated with motherhood, fertility and the protection of her children. Lions accompany her, a fitting symbol of her strength and majesty. Whilst Kronos demands obedience through fear, my mother commands respect through her wisdom and devotion. Few possess the strength of character that she does!"
                ],
                nextState: null,
                godState: 'rhea'
            }
        },
        hyperion: {
            low: {
                message: [
                    "Hyperion is one of the twelve original Titans and represents heavenly light. A magnificent power, certainly, though the heavens answer to me.",
                    "Hyperion is the father of Helios, Selene and Eos, who govern the sun, moon and dawn. A rather distinguished family, mortal."
                ],
                nextState: null,
                godState: 'hyperion'
            },
            medium: {
                message: [
                    "Ah, Hyperion! The Titan of heavenly light and brother to Kronos. His union with Theia produces three remarkable children: Helios, the sun, Selene, the moon, and Eos, the dawn. Few families can boast such a magnificent contribution to the heavens!",
                    "Hyperion belongs to the first generation of Titans, born to Gaia and Ouranos. His name means 'the one above', a rather grand title, wouldn't you agree? Though I can think of someone considerably more deserving of it!"
                ],
                nextState: null,
                godState: 'hyperion'
            },
            high: {
                message: [
                    "Hyperion commands my respect, young mortal! Through his union with Theia comes Helios, who drives his radiant chariot across the sky, Selene, who illuminates the night, and Eos, who welcomes each new day with her rosy fingers. Imagine having three children responsible for such magnificent sights! Even I must acknowledge the splendour of his family.",
                    "Ah, Hyperion, the Titan of heavenly light! His son Helios possesses such remarkable sight that little escapes his attention beneath the sun. His daughter Selene brings her gentle radiance to the night, whilst Eos announces the arrival of each new day. A rather impressive family, I admit! Though magnificent as their celestial duties are, none command the heavens quite like Zeus!"
                ],
                nextState: null,
                godState: 'hyperion'
            }
        },
    }
}

module.exports = {
    conversationFlows
}