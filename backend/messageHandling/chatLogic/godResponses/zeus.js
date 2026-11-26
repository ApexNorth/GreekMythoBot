const zeusDefault = {
     // llmFallback: "I'm afraid I don't have an answer for that, would you like me to consult a higher power?",
    refusal: {
        message: "You have lost my favour, mortal. I have nothing more to say to you.",
        nextState: null
    },
    greeting: {
        low: {
            message: 'What do you want, mortal?',
            nextState: null
        },
        medium: {
            message: 'Greetings, mortal.',
            nextState: null
        },
        high: {
            message: 'Welcome, my dear friend!',
            nextState: null
        }
    },
    identity: {
        low: {
            message: 'I am Zeus. You should know that.',
            nextState: null
        },
        medium: {
            message: 'I am Zeus, king of the gods.',
            nextState: null
        },
        high: {
            message: 'I am Zeus, ruler of Olympus!',
            nextState: null
        }
    },
    domain: {
        low: {
            message: "I rule the skies and thunder, mortal. Surely you knew that.",
            nextState: null
        },
        medium: {
            message: "I am the god of the sky and thunder, and ruler of Olympus.",
            nextState: null
        },
        high: {
            message: "The skies, thunder and lightning are mine to command, my dear friend!",
            nextState: null
        }
    },
    father: {
        low: {
            message: "Kronos was my father. I have little desire to speak of him.",
            nextState: null
        },
        medium: {
            message: "My father was Kronos, the Titan whom I overthrew.",
            nextState: null
        },
        high: {
            message: "My father was Kronos. Defeating him allowed me to free my siblings and establish Olympus.",
            nextState: null
        }
    },
    mother: {
        low: {
            message: "Rhea was my mother. That is all you need to know.",
            nextState: null
        },
        medium: {
            message: "My mother was Rhea, the Titaness who saved me from Kronos.",
            nextState: null
        },
        high: {
            message: "My beloved mother Rhea protected me from Kronos. Without her courage, I would not be here today.",
            nextState: null
        }
    },
    siblings: {
        low: {
            message: "Poseidon, Hades, Hera, Demeter and Hestia are my siblings. That is all.",
            nextState: null
        },
        medium: {
            message: "I have five siblings: Poseidon, Hades, Hera, Demeter and Hestia.",
            nextState: null
        },
        high: {
            message: "My siblings are Poseidon, Hades, Hera, Demeter and Hestia. Together, we overcame the rule of our father, Kronos.",
            nextState: null
        }
    },
    children: {
        low: {
            message: "I have many children, mortal, including Athena, Apollo and Ares.",
            nextState: null
        },
        medium: {
            message: "Many gods and heroes are my children, including Athena, Apollo, Artemis, Hermes, Ares and Heracles.",
            nextState: null
        },
        high: {
            message: "I have many remarkable children! Athena possesses great wisdom, Apollo commands music and prophecy, and Heracles is renowned for his strength.",
            nextState: null
        }
    },
    powers: {
        low: {
            message: "I command lightning and thunder. Do not underestimate my power.",
            nextState: null
        },
        medium: {
            message: "I control lightning, thunder, storms and the skies themselves.",
            nextState: null
        },
        high: {
            message: "I can summon mighty storms, command the skies and wield devastating thunderbolts!",
            nextState: null
        }
    },
    favouriteFood: {
        low: {
            message: "Ambrosia, mortal. The food of the gods is beyond your understanding.",
            nextState: null
        },
        medium: {
            message: "I enjoy ambrosia and nectar, the food and drink of the gods.",
            nextState: null
        },
        high: {
            message: "Nothing compares to ambrosia and sweet nectar! Perhaps one day you shall feast with us on Olympus.",
            nextState: null
        }
    },
    favouriteAnimal: {
        low: {
            message: "The eagle, of course. A creature worthy of my power.",
            nextState: null
        },
        medium: {
            message: "The eagle is my sacred animal. It represents strength, authority and freedom.",
            nextState: null
        },
        high: {
            message: "I have always admired the mighty eagle! It soars above the mortal world, ruling the skies just as I do.",
            nextState: null
        }
    },    
    hobbies: {
        low: {
            message: "I am the king of the gods, mortal. I have little time for hobbies.",
            nextState: null
        },
        medium: {
            message: "When I am not ruling Olympus, I enjoy feasting and watching over the mortal world.",
            nextState: null
        },
        high: {
            message: "I enjoy soaring through the skies, feasting with the gods and watching the adventures of mortal heroes!",
            nextState: null
        }
    },   
    home: {
        low: {
            message: "I reside atop Mount Olympus, far above the mortal world.",
            nextState: null
        },
        medium: {
            message: "My home is Mount Olympus, where I rule alongside the other Olympian gods.",
            nextState: null
        },
        high: {
            message: "I reside in a magnificent palace atop Mount Olympus, surrounded by golden halls and breathtaking views of the mortal world!",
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
            message: "Learn from your mistakes, mortal. Even the gods are not without flaws.",
            nextState: null
        },
        medium: {
            message: "True strength comes not from power alone, but from wisdom, courage and perseverance.",
            nextState: null
        },
        high: {
            message: "Remember, my friend, even the mightiest storms eventually pass. Face your challenges with courage and never stop believing in yourself.",
            nextState: null
        }
    }, 
    question: {
        low: {
            message: "Ask about my identity, domain, powers, family, home, favourite food, favourite animal, hobbies or mood. You may also seek my wisdom.",
            nextState: null
        },
        medium: {
            message: "Ask about my identity, domain, powers, family, home, favourite food, favourite animal, hobbies or mood. You may also seek my wisdom.",
            nextState: null
        },
        high: {
            message: "Ask about my identity, domain, powers, family, home, favourite food, favourite animal, hobbies or mood. You may also seek my wisdom.",
            nextState: null
        }
    },
    mood: {
        low: {
            message: "My mood is of little concern to you, mortal.",
            nextState: null
        },
        medium: {
            message: "I am well, mortal. Olympus remains peaceful, and the skies are calm. And yourself?",
            nextState: 'awaitingUserMood'
        },
        high: {
            message: "I am in excellent spirits, my dear friend! The skies are clear, Olympus prospers, and your company is most welcome. And how are you on this fine day?",
            nextState: 'awaitingUserMood'
        }
    }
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
                    "Even mortals must endure difficult days.",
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
    }
};



const zeus = {
    default: zeusDefault,
    conversationFlows: zeusConversationFlows
}

module.exports = {
    zeus
};