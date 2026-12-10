# The Descent

## Frontend Requirements

This document defines the functional and non-functional requirements for the React frontend of The Descent. It is an interactive website that allows users to explore Greek mythology and communicate with different Greek gods.

The application is aimed at younger teenagers, approximately 13-16 years old (players must be 13 or over to sign up). The interface should be visually engaging, easy to navigate and suitable for users with little knowledge of Greek mythology. 

The frontend will include registration and login, animated cloud transitions, god cards with information pages and quizzes, and a conversation with Zeus, the main character, where other gods appear as guests. Users will also be able to give Zeus gifts, build their relationship with him and view it on their profile.

The frontend will be developed using React and will communicate with the Express backend to retrieve information, process user interactions and display responses.

---
## Functional Requirements
Functional requirements describe what the application must do. They are grouped by the part of the website they belong to. FE-01 to FE-32 are the original requirements (some reworded on 10 December 2026 after the team decided to focus on Zeus); FE-33 onwards were added for features built during development, so the numbers are not in order within each group.

### Account Management

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-01 | The system shall provide a registration form where users can create an account | Must | Allows new users to register | Complete the form and check that registration works |
| FE-02 | The system shall provide a login form for registered users. | Must | Allow users to access their account. | Log in using valid details. |
| FE-03 | The system shall display an error message when registration or login is unsuccessful. | Must | Helps users understand what went wrong. | Enter incorrect details and check that an appropriate error message appears. |
| FE-04 | The system shall provide an option for users to log out. | Must | Allows users to end their session. | Log in, select log out and check that the user is logged out. |
| FE-33 | The system shall let users who have forgotten their password ask for a reset link and choose a new password. | Should | Lets users get back into their account. | Ask for a reset link, open the reset page and check that a new password can be chosen. |
| FE-34 | The registration form shall ask for the user's date of birth and refuse anyone under 13. | Must | Under-13s need a parent's consent under UK GDPR, so the site is for ages 13 and up. | Register with a date of birth for someone aged 12 and 13 and check that only the 13-year-old is accepted. |
| FE-35 | The registration form shall include a captcha and a box to agree to the Terms and Privacy Policy. | Should | Helps stop automated sign-ups and makes sure users agree to the rules. | Try to register with a wrong captcha or without ticking the box and check that it is refused. |
| FE-36 | The system shall let users delete their account from their profile, after confirming. | Should | Gives users control of their data. | Delete an account, confirm, and check that the user is logged out and cannot log in again. |

### Application Introduction

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-05 | The system shall display an opening screen when the website loads. | Must | Gives users a starting point. | Open the website and check the initial screen. |
| FE-06 | The system shall animate clouds opening to reveal the god selection screen. | Should | Makes the introduction more engaging. | Check that the animation plays correctly. |
| FE-37 | The opening screen shall explain the game to visitors without an account and invite them to sign up, and give logged-in users a way back into the game. | Should | Parents and new users can see what the site is before signing up. | Open the homepage logged out and logged in and check the buttons shown. |
| FE-38 | The system shall provide About, Privacy Policy and Terms of Use pages, linked from a footer on every page. | Should | Explains the site and how data is used, in child-friendly language. | Open each page from the footer. |
| FE-39 | The system shall show a friendly "page not found" screen with a way back for addresses that do not exist. | Should | Users never see a blank page. | Open an address that does not exist and check the message and link. |

### Character Selection and Navigation

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-07 | The system shall display a card for each Greek god, with buttons to explore the god and take their quiz, and a featured card for Zeus to start the conversation. | Must | Allows users to choose what to do with each god. | Check that all 18 god cards and the Zeus card appear with their buttons. |
| FE-08 | Each god selection card shall display the god’s name and an image. | Must | Helps users recognize the characters. | Check each card’s content. |
| FE-09 | The system shall open Zeus’s conversation page from the featured Zeus card. | Must | Allows users to begin the conversation. | Select Zeus's card and check that his conversation page opens. |
| FE-10 | The system shall animate clouds closing when leaving the god selection screen and reopening on Zeus’s conversation page. | Should | Creates a smooth transition between screens. | Select a god and check that both animations play correctly. |
| FE-11 | The system shall allow users to return to the god selection screen. | Must | Allows users to explore other gods. | Open the conversation, return to the selection screen and open another god's page or quiz. |
| FE-12 | The system shall display the cloud transition when returning from a conversation to the god selection screen. | Should | Keep the navigation visually consistent. | Return from a conversation and check that the clouds close and reopen correctly. |
| FE-13 | The system shall allow users to explore gods from the Olympian, Titan and Primordial groups. | Must | Allows users to explore different areas of Greek mythology. | Navigate between the groups and check that the correct gods are displayed. |
| FE-40 | The system shall provide an information page for each god (description, symbols and a short myth), opened from their card. | Should | Teaches users about each god. | Open several gods' pages and check the information is correct. |
| FE-41 | The god selection screen shall show a random myth fact, with a button for another one. | Could | Gives users something new to learn on each visit. | Open the screen, press the button and check that a different fact appears. |

### Conversational Interface

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-14 | The system shall display a chat interface for Zeus, the main character. | Must | Allows users to communicate with the character. | Open Zeus's conversation and check that the chat interface appears. |
| FE-15 | The system shall provide a text input field where users can type their own messages. | Must | Allows users to ask questions freely. | Type a message and check that the input field works correctly. |
| FE-16 | The system shall allow users to send messages using a send button or the Enter key. | Must | Makes sending messages simple. | Send messages using both methods and check they are submitted. |
| FE-17 | The system shall display the user’s messages and the god’s responses in the conversation window. | Must | Makes the conversation easy to follow. | Send several messages and check that both sides of the conversation appear in the correct order. |
| FE-18 | The system shall display a suitable response when the backend cannot recognize the question. | Must | Helps users continue the conversation. | Enter an unrelated or unrecognized question and check that an appropriate response appears. |
| FE-19 | The system shall display Zeus’s name and image in the conversation interface. | Must | Helps users identify who they are talking to. | Open the conversation and check that Zeus's name and image appear. |
| FE-20 | The system shall display a loading indicator while waiting for a response from the backend. | Should | Lets users know their message is being processed. | Send a message with a delayed response and check that the loading indicator appears. |
| FE-21 | The system shall prevent users from sending empty messages. | Must | Prevents unnecessary requests and improves the chat experience. | Try sending an empty message or only spaces and check that it is not submitted. |
| FE-22 | The system shall automatically scroll to the newest message when the conversation becomes longer. | Should | Allows users to follow the conversation easily. | Send several messages and check that the latest message remains visible. |
| FE-23 | The system shall provide an option to restart the conversation with the selected god. | Should | Allows users to explore the conversation again. | Start a conversation, restart it and check that it returns to the beginning. |
| FE-24 | The system shall provide simple instructions for example questions to help users start a conversation. | Won't (this time) | Help users who are unsure what to ask. Built and then taken out on 10 December 2026: Zeus's greeting already invites the user to talk. | Not tested (not included). |
| FE-25 | The system shall provide an option to retry when message fails to send. | Should | Allows users to continue after a connection problem. | Disconnect the backend, send a message and check that a retry option appears. |
| FE-42 | Other gods shall appear beside Zeus as guests while the conversation is about them. | Should | Keeps the other gods part of the story while Zeus is the main character. | Ask Zeus about Athena and check that she appears, and leaves when the conversation moves on. |
| FE-43 | Zeus's picture shall change pose with his favour, show a thinking pose while waiting for a reply, and his replies shall appear letter by letter. | Should | Makes Zeus feel alive and shows how he feels about the user. | Check each favour level's pose, and that a reply types itself out. |
| FE-44 | The conversation shall be kept when the user leaves the chat and comes back, and the last messages shall load from the server when the chat opens. | Should | Users can continue where they left off. | Chat, open another page, come back and check the messages are still there. |

### Gift and Relationship System

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-26 | The system shall display the available gifts that users can give to a god. | Must | Allows users to see which gifts they can choose from. | Open the gift section and check that the available gifts appear. |
| FE-27 | The system shall allow users to select and give a gift to Zeus. | Must | Provides another way for users to interact with the gods. | Select a gift and check that it is submitted successfully. |
| FE-28 | The system shall display the updated relationship level after a gift is given. | Must | Shows users how their actions affect the relationship. | Give different gifts and check that the relationship level updates correctly. |
| FE-29 | The system shall display a message when a god refuses to continue the conversation because the relationship level is too low. | Must | Help users understand the consequences of their actions. | Set a relationship below agreed limit and check that the message appears. |
| FE-30 | The system shall display feedback showing whether a god liked or disliked a gift. | Should | Helps users understand how their gift affected the god. | Give different gifts and check that the correct feedback appears. |
| FE-45 | The system shall show how many offerings the user has made to Zeus. | Could | Shows the user's progress. | Make an offering and check that the number goes up by one. |
| FE-46 | The system shall briefly show the change in favour (for example "+12") when it goes up or down. | Could | Makes the effect of each action clear. | Give a gift and finish a quiz and check that the change appears. |

### Quizzes

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-47 | The system shall provide a quiz for each of the 18 gods: 4 questions with 3 answers each, shown one at a time, with feedback and a short fact after each answer. | Should | Teaches the myths in a fun way and checks what users have learned. | Take several gods' quizzes and check the questions, feedback and score. |
| FE-48 | Zeus's quiz shall change his favour: up for each right answer and down for each wrong one, shown on a favour bar. | Should | Links the quiz to the relationship system. | Finish Zeus's quiz and check that his favour changes by the right amount. |
| FE-49 | Getting 3 or more answers right shall earn a gift, shown with its picture and added to the user's gifts to offer Zeus. | Should | Rewards learning and gives users gifts to offer. | Score 3 or more and check that the gift appears on the results and on the profile. |
| FE-50 | When Zeus offers a quiz in the conversation, the system shall show a button that opens it, and the quiz shall link back to the chat. | Should | Joins the conversation and the quizzes together. | Ask Zeus for a quiz, open it, go back and check the conversation is still there. |
| FE-51 | A perfect quiz score shall be celebrated with an animation (not shown when reduced motion is on). | Could | Makes a perfect score feel special. | Get every answer right and check the celebration. |

### User Profile

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-31 | The system shall provide a profile page for registered users. | Must | Allow users to view their profile and relationship with Zeus. | Log in and check that the profile page can be opened. |
| FE-32 | The system shall display the user’s relationship level with Zeus on their profile, and list the other gods. | Must | Allows users to see how their relationship has developed. | Give Zeus a gift or take his quiz and check that the new level appears on the profile. |
| FE-52 | Users shall be able to choose one of 6 profile pictures, shown in the navigation bar and next to their chat messages. | Should | Lets users personalise their account without uploading photos (safer for children). | Choose each picture and check it appears in all three places. |
| FE-53 | The profile shall list the user's gifts with a picture and a short description of each. | Should | Users can see what they can offer Zeus. | Earn a gift and check it appears with its picture and description. |

### Sound

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| FE-54 | The system shall play short sound effects (clouds opening, quiz answers, gifts and Zeus thinking), with a button in the navigation bar to turn them off. | Could | Makes the site more immersive, while letting users choose silence. | Trigger each sound, turn sound off and check that nothing plays. |

---

## Non-Function Requirements - Frontend

| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| NFR-01 | The system shall display correctly on mobile, tablet and desktop screens between 360px and 1920px without horizontal scrolling. | Must | Allows users to access the website on different devices and complies with WCAG 2.2 criterion 1.4.10. | Test different screen sizes using browser developer tools. |
| NFR-02 | The system shall use readable fonts and maintain a minimum text contrast ratio of 4.5:1. | Must | Makes text easier to read for different users and complies with WCAG 2.2 criterion 1.4.3. | Check text contrast using an accessibility checker. |
| NFR-03 | The system shall allow users to navigate the main features using a keyboard without requiring a mouse. | Must | Makes the website more accessible and complies with WCAG 2.2 criterion 2.1.1. | Navigate through the website using Tab, Enter and Escape. |
| NFR-04 | The system shall disable cloud animation and other unnecessary movements when reduced motion is enabled on the user’s device. | Should | Prevents discomfort for users sensitive to animations and complies with WCAG 2.2 criterion 2.3.3. | Enable reduced motion in device settings and check that the animations are disabled. |
| NFR-05 | The system shall display a received chat response within one second of receiving it from the backend in at least 95% of tests. | Should | Keep the conversation feeling smooth and responsive. | Measure the time between receiving a backend response and displaying it in the chat. |
| NFR-06 | The system shall display a clear error message instead of a blank screen when the backend cannot be reached. | Must | Helps users understand when something goes wrong. | Stop the backend and check that an error message appears. |
| NFR-07 | The frontend code shall be organized into separate, reusable React components. | Should | Makes the code easier to understand, update and maintain. | Review the project structure and check that components can be reused. |
| NFR-08 | The system shall use consistent colors, button styles and navigation across the different screens. | Should | Helps users understand and navigate the website, and complies with WCAG 2.2 criterion 3.2.3. | Compare the selection and conversation screens against the agreed design. |
| NFR-09 | The system shall provide clear feedback when users interact with buttons and other controls. | Should | Help users recognize when their actions have been registered. | Test the interactive elements and check that feedback is visible. |
| NFR-10 | The system shall display user messages in plain text to prevent harmful code from running. | Must | Helps protect the website from malicious input. | Enter HTML or script text and check that it appears as text without executing. |
| NFR-11 | The frontend shall not contain hard-coded passwords, secret API keys or other private credentials. | Must | Helps prevent sensitive information from being exposed. | Review the frontend source code and check for exposed secrets. |
| NFR-12 | The system shall handle invalid or unexpected information from the backend without crashing. | Must | Keeps the application stable when errors occur. | Send invalid test data and check that an appropriate error message appears. |
| NFR-13 | The frontend shall only request personal information needed for registration and account use. | Must | Helps protect users’ privacy by avoiding unnecessary personal information. | Review the registration form and check what personal information is requested. |
| NFR-14 | The frontend shall not save users’ passwords in browser storage. | Must | Helps protect users’ login information. | Log in and check that passwords are not stored in local storage or session storage. |
| NFR-15 | Every page shall have its own title in the browser tab that says which page it is. | Should | Helps users with several tabs open and screen reader users, and complies with WCAG 2.2 criterion 2.4.2. | Open each page and check the tab title. |
| NFR-16 | Every page shall have a "skip to main content" link for keyboard users. | Should | Lets keyboard users skip the navigation bar, and complies with WCAG 2.2 criterion 2.4.1. | Press Tab on each page and check the link appears and works. |

---

## Backend Requirements

This section provides the functional and non-functional requirements for the Express backend. 

The backend will handle user accounts, store information about the gods and gifts, manage conversation flows, and tracks a user’s favor score with each god. Information will be returned to the React frontend in JSON format through an API connection.

The chatbot will primarily use a rule-based conversation system with identifies the user’s intent and selects predefined responses based on the selected God, favour level, and the current conversation state. An LLM will be used when no suitable responses can be found and only after the user agrees. 

All decisions regarding relationships, refusals, conversation states, response selection, and message validation will be handled by the backend.

The tables below start at BE-01 for functional requirements, and BENF-01 for non-functional.

## User Information
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BE-01 | The system shall provide secure storage for usernames, emails, and passwords | Must | Allows users to create an account and access the app | Register a new user and check the information is hashed in the database |
| BE-02 | The system shall reject registrations with missing fields, invalid emails, passwords shorted than 8 letters, and non-unique usernames/emails | Must | Account must be unique and whole | Try to register with each invalid condition and check that they are rejected |
| BE-03 | The system shall hash passwords before storing them in the database | Must | Protects data from unauthorised access | Register a user and check only a hash is stored in the database |
| BE-04 | The system shall return a generic error message for an unknown username or incorrect password | Should | Stops attackers discovering which usernames already exist | Try to log in twice, once with an unknown password and once with an unknown username. The same error should appear for both |
| BE-05 | The system shall let users delete their account and all associated data, including conversations, relationships, and gifts | Should | Users must have control of their data | Delete an account and check database records are removed |
| BE-06 | The system shall allow existing users to log into their account | Must | Chat history and continuous relationships | Attempt to login through an existing account |
| BE-07 | The system shall set up a user profile on the back end, including a starting favour level of 80 with each God, and 1 of each gift | Must | The users need a standard starting point | Create a new user, and check gift quantities and favour levels |
| BE-08 | The system shall authenticate the login, and prepare to load conversation history and favour levels | Must | There needs to be continuity between sessions | Log out and back in, check that conversation history persists |

## Gods, Favour and Gift Data
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BE-09 | The system shall store facts about each God, such as Family Trees and their domains | Must | General information about each god must be stored to be served to the frontend | View a Gods profile page, all relevant information should be displayed |
| BE-10 | The system shall store personality information about each God | Must | Each God should feel unique | Personality information is stored in the database, and (if needed) used to influence the LLM response. |
| BE-11 | The system shall store which group a God belongs to (Olympian, Titan, Primordial) | Must | Allows the Gods to be sorted and filtered by their groups | Users can effectively filter the Gods on the frontend |
| BE-12 | The system shall store favour levels with each god | Must | This information will be required to judge how a God will reply | Favour levels can be pulled from the database |
| BE-13 | The system shall store gift information, including who likes what and the favour increase/decrease levels | Must | This will allow the gift system to calculate changes in favour | Check that each gift has the correct preferences and favour values assigned to it |
| BE-14 | The system shall recognise the favour level has decreased to 0 | Must | Must be able to create consequences for poor relationships | Set favour to 0 and attempt to message a God, the God should refuse |
| BE-15 | The system shall keep favour scores between 0 and 100 | Must | To ensure the system keeps favour levels within an acceptable range | Increase or decrease a favour level repeatedly and check the range isn’t exceeded |
| BE-16 | The system shall provide all information above when requested by the frontend | Must | Allows the frontend to display information about each god | Request a gods profile and check that the correct information is returned |

## Messages and Conversation
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BE-17 | The system shall accept a users message, and associate that message with the correct user and God | Must | This is to ensure the messages and responses are kept within the conversations context | Send messages to different Gods and ensure each response is relevant to that particular conversation |
| BE-18 | The system shall handle empty messages, or messages that are over 200 characters with a placeholder response | Should | Empty messages could cause issues. Messages that are too long could trigger many intents | Send an empty message and a message over 200 characters. The system should return a placeholder response |
| BE-19 | The system shall save conversation history, separately for each user and god | Must | The Gods must remember the conversation history and context | Send messages to multiple Gods and check that each message is stored separately |

## Rule-Based Responses
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BE-20 | The system shall store predefined responses for all gods | Must | Allows conversation without relying on an LLM | Send recognised messages to each god |
| BE-21 | The system shall identify a users intent using keywords within their own messages | Must | Allows the system to understand what the user is talking about | Send messages containing different recognised keywords |
| BE-22 | The system shall prioritise intents if multiple are identified | Must | Ensures the most relevant intent is selected | Send messages with multiple keywords |
| BE-23 | The system shall select predefined responses based on the God, identified Intent, the favour level, and conversation states | Must | Provides personalised interactions | Test responses across all favour levels |
| BE-24 | The system shall return the Gods response and the next conversation state to the frontend in JSON format | Must | Allows the frontend to continue the conversation | Inspect the return JSON files for the expected structure |

## LLM Responses
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BE-25 | The system shall offer an LLM generated response when no predefined response is found | Must | Allows users more freedom outside of the predefined process | Ask a God a question outside of the intents list |
| BE-26 | The system shall package messages to be forwarded to an LLM API. This will include the previous 10 messages (for context), the gods personality factors, and the favour level | Must | Provides the LLM with relevant information to generate an appropriate response | Inspect the prepared request and ensure all information listed here is included |
| BE-27 | The system shall ensure replies from the LLM are extremely short, 1 to 3 sentences maximum | Should | It should feel like a natural conversation | Send multiple messages and ensure the responses fall within this limit |
| BE-28 | The system shall display a generic response if the LLM takes longer than 10 seconds to reply, and will send the users message again | Should | It must feel natural and fast | Automatic delays can be put on messages, and placeholders can be displayed (“Zeus is thinking….”) |
| BE-29 | The system shall check the response from the LLM is not empty and contains usable text | Must | If an empty response is received, the conversation will falter | Return a null LLM message to the backend and check that a placeholder is displayed |

## Gifts
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BE-30 | The system shall provide a list of all available gifts and their current quantities for the logged in user | Must | Allows the frontend to display a users inventory | Request the users inventory on the frontend and check the information displayed is correct |
| BE-31 | The system shall increase or decrease favour levels depending on whether a God likes or dislikes the gift | Must | This is the core of the gift system | Give a liked and a disliked gift to a God and ensure favour level updates correctly |
| BE-32 | The system shall reduce a users gift quantity by 1 when a gift is given | Must | Ensures gifts cannot be used repeatedly if not owned | Give a gift to a God and check the quantity decreases |

## Non-Functional Requirements - Backend
| ID | Requirement | MoSCoW | Reason | How it will be tested |
|---|---|---|---|---|
| BENF-01 | The backend should respond to non-LLM requests within 2 seconds | Must | The app must feel responsive | Measure the time it take for a Gods profile information to appear |
| BENF-02 | The backend should be organised into clear sections, such as account, conversations, gifts, and Gods | Must | Makes the code easier to understand and maintain across a team | Review the backend folder structure |
| BENF-03 | The system shall handle unexpected errors without crashing | Must | The application must keep running if something goes wrong | Trigger and error and check the app is still running |
| BENF-04 | The backend should use consistent formats when responding to the frontend | Must | Makes it easier for frontend system (and people) to process information | Check that different returns are in the same format |
| BENF-05 | The backend should contain comments, clearly explaining important sections of code | Must | Helps others work on your code | Review the code for appropriate comments |
| BENF-06 | The system shall run as expected on multiple web browsers (Chrome, Firefox, Opera etc.) | Should | Allows users to access the app anywhere | Test the app using a variety of browsers |