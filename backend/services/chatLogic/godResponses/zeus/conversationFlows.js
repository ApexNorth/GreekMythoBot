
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
                    "Rhea was often depicted alongside lions, which reflected her association with the natural world. Ancient Greeks also closely associated her with the mother goddess Cybele.",
                    "My mother belonged to the first generation of Titans. Despite being the wife of Kronos, she ultimately defied him to protect her youngest child and preserve the future of the Olympians."
                ],
                nextState: null,
                godState: 'rhea'
            },
            high: {
                message: [
                    "My mother showed remarkable courage, my friend. With guidance from Gaia and Ouranos, she travelled to Crete to give birth to me in secret. She then presented Kronos with a stone wrapped in swaddling clothes. His desperation to preserve his throne prevented him from recognising her deception.",
                    "According to ancient traditions, my mother entrusted my protection to the Kouretes, armed guardians who danced and clashed their shields to conceal my cries. These stories became closely connected with religious traditions on Crete, where caves and mountains were regarded as sacred places.",
                    "Rhea was more than simply the mother of the Olympians. Ancient Greeks honoured her as a mother goddess associated with fertility and the nurturing of life. She was frequently depicted with lions and became closely associated with mountain worship, music and ritual dancing."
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
                    "Poseidon commands more than the seas. He is also associated with earthquakes and horses.",
                    "Hades governs the dead, but he is not the god of death itself. That responsibility belongs to Thanatos.",
                    "Hestia rejected marriage and devoted herself to protecting the sacred hearth."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My brother Poseidon once competed with Athena to become the patron deity of Athens. He offered a saltwater spring, but the Athenians ultimately favoured Athena's gift of an olive tree.",
                    "My brother Hades possesses a helmet that grants invisibility. The Cyclopes provided him with this remarkable object, just as they provided Poseidon with his trident and me with my thunderbolt.",
                    "Hera was particularly revered in Argos and on the island of Samos. Magnificent temples were constructed in her honour, reflecting her importance within ancient Greek religion."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "My sister Demeter's grief over the disappearance of Persephone nearly brought humanity to ruin. When her daughter was permitted to return for part of each year, the earth became fertile once more. Their story was central to the Eleusinian Mysteries, among the most significant religious traditions of ancient Greece.",
                    "Unlike many of my relatives, Hestia sought neither power nor glory. When Poseidon and Apollo wished to marry her, she instead vowed to remain unmarried. Her sacred flame represented the stability of homes and communities. Though her mythology contains fewer adventures, her importance to everyday Greek life was immense.",
                    "Many mortals misunderstand my brother Hades, my friend. Although he rules the Underworld, he is not inherently evil. His kingdom maintains the natural order by providing a destination for departed souls. He was also associated with the wealth beneath the earth, including precious metals and fertile soil."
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
                    "Athena emerged from my head fully grown and armed. A rather extraordinary entrance, even for a goddess.",
                    "Hermes stole Apollo's cattle on the very day of his birth. That boy has always been troublesome.",
                    "My son Heracles completed twelve seemingly impossible labours. Strength worthy of my bloodline."
                ],
                nextState: null,
                godState: null
            },
            medium: {
                message: [
                    "My son Dionysus certainly had an unusual beginning. After his mother Semele perished, I carried him within my own thigh until he was ready to be born. Even among gods, that is quite remarkable.",
                    "I am particularly proud of Perseus. With assistance from Athena and Hermes, he defeated Medusa without looking directly into her eyes. He later rescued Andromeda from a fearsome sea monster.",
                    "My daughter Artemis treasures her independence. She prefers the company of wild creatures to the grandeur of Olympus. I granted her wish to remain unmarried, and she continues to guard the wilderness."
                ],
                nextState: null,
                godState: null
            },
            high: {
                message: [
                    "Hermes! That mischievous boy never ceases to amuse me. On the very day of his birth, he stole Apollo's cattle and invented the lyre from a tortoise shell. He eventually offered the instrument to Apollo to settle their quarrel. With such cunning and charm, who better to serve as my divine messenger?",
                    "My daughter Athena is a source of tremendous pride, my friend. I remember the dreadful pain in my head before she emerged, fully grown and dressed for battle! She possesses a wisdom that even I admire. While her brother Ares rushes into conflict, Athena understands that a clever mind can overcome the mightiest opponent.",
                    "Few of my children have endured as much as Heracles. The Nemean Lion, the many-headed Hydra and even Cerberus stood between him and the completion of his twelve labours. Yet he persevered through every challenge. He now resides among us on Olympus, having earned his immortality through remarkable courage and determination."
                ],
                nextState: null,
                godState: null
            }
        }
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
        }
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
}

module.exports = {
    conversationFlows
}