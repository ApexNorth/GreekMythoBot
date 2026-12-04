
# Testing Log - Chatbot Backend

This document records the testing carried out on the chatbot backend for The Descent.

Testing covers intent recognition, predefined responses, conversation states, favour levels, LLM integration, database integration, and the API endpoint.

## Testing Method

Testing is carried out by passing test messages into the backend and checking the returned responses and conversation states against the expected behaviour.

Once I had implemented the backend route, tests were conducted through the PowerShell terminal. The Express server was started using _node server.js_, and JSON files were sent directly to the POST endpoint using _Invoke-RestMethod_. This allowed me to test the chatbot API independently of the frontend. An example can be see here:

    $body = @{
        userID = "nick",
        godID = "zeus",
        message = "Hello",
        nextState = $null
    } | ConvertTo-Json

    Invoke-RestMethod -Uri "http://localhost:5000/api/chat/message" -Method POST -ContentType "application/json" -Body $body

**Key:** ✅ Passed · ❌ Failed · ⏳ Pending

---

## Summary

| Area | Tests | Passed | Failed |
|---|---|---|---|
| Message Validation | 3 | 3 | **0** |
| Intent Recognition | 12 | 9 | **3** |
| Favour Levels | 12 | 10 | **2** |
| Predefined Responses | 11 | 10 | **1** |
| Conversation States | 16 | 12 | **4** |
| LLM Integration | 16 | 13 | **3** |
| Database Integration | 11 | 10 | **1** |
| API Endpoint | 12 | 12 | **0** |
| Secondary Search | 10 | 10 | **0** |

---
**Branch:** `feature/llm-integration` (Incorrectly named due to confusion at the start)
---
## Message Validation

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| MV-01 | BE-18 | Send an empty message | '' | Fallback response returned | Fallback | ✅ |
| MV-02 | BE-18 | Send a message over 200 characters | 201 Z's | Fallback response returned | Fallback | ✅ |
| MV-03 | BE-18 | Send a message that does not contain a string | 12345 | Fallback response returned | Fallback | ✅ |

---

## Intent Recognition

| ID | Requirement | Test | Test Data| Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| IR-01 | BE-21 | Send a greeting | 'Hello' | Greeting intent identified | Greeting response | ✅ |
| IR-02 | BE-21 | Send a message in caps| 'HELLO'| Greeting intent identified | Greeting response | ✅ |
| IR-03 | BE-21 | Send a message with punctuation| 'H,E.L;L'O' | Greeting intent identified | LLM fallback | ❌ |
| IR-04 | BE-21 | Send message with whitespace|'    Hello   ' | Greeting intent identified | Greeting response| ✅ |
| IR-05 | BE-21 | Send a keyword that contains another keyword | 'History' (Contains 'hi') | History response | Greeting response| ❌ |
| IR-06 | BE-21 | Sending a message with 2 different keywords | 'Hello who is your father?' | Father response | Greeting response | ❌ |
| IR-07 | BE-22 | Intent weights are correct | "Hello, who are you?" | Identity response | Identity response | ✅ |
| IR-08 | BE-22 | Intent weights are correct | "Thanks, tell me about your battles" | Battle response | battle response | ✅ |
| IR-09 | BE-21 | Unknown intents are passed to LLM | 'abcdefgh' | LLM offer | LLM offer | ✅ |
| IR-10 | BE-21 | Send a message containing repeated keywords| 'HELLO hello HeLlO' | Greeting returned once | Greeting returned once | ✅ |
| IR-11 | BE-21 | Send a message with the same intent weights | 'Tell me about your Father and Mother' | Father responses | Father response | ✅ |
| IR-12 | BE-22 | Send a message with 2 intents after weight changes | 'Learn about your battles' | Battles response | Battles response | ✅ | 

---

## Favour Levels
### The system finds the favour score (0-100) in the database, then converts it to null (0), 'low' (<= 35), 'medium' (<= 70), or 'high' (> 70). The Gods also only initiate further conversation states if the favour is at 'medium' or 'high'.

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| FL-01 | BE-14 | Send a message with 0 favour | 'hello' | Refusal response | Refusal response | ✅ |
| FL-02 | BE-14 | Send an unrecognised message with 0 favour| 'abcdefgh' | Refusal response| LLM fallback | ❌ |
| FL-03 | BE-14 | Send a message in the middle of a conversation state with 0 favour | state = awaitingFatherConfirm, message = 'yes', favour = 0 | Refusal response | Refusal Response | ✅ |
| FL-04 | BE-23 | Send a message with 1 favour | 'hello' | Low favour greeting response | Low favour greeting response | ✅ |
| FL-05 | BE-23 | Send a message with 33 favour | 'hello' | Low favour greeting response | Low favour greeting response | ✅ |
| FL-06 | BE-23| Send a message with 34 favour | 'hello' | Medium favour greeting response| Medium favour greeting response | ✅ |
| FL-07 | BE-23 | Send a message with 66 favour | 'hello' | Medium favour greeting response | High favour response returned | ❌ |
| FL-08 | BE-23 | Send a message with 67 favour | 'hello' | High favour greeting response | High favour response | ✅ |
| FL-09 | BE-23 | Ask Zeus about his family with low favour level | 'Tell me about your family' | Brief response without initiating a conversation state | No conversation state initiated | ✅ |
| FL-10 | BE-23 | Ask Zeus about his family with medium favour level | 'Tell me about your family' | Medium favour response with conversation state | Conversation state recieved | ✅ |
| FL-11 | BE-23 | Ask Zeus about his family with high favour level | 'Tell me about your family' | High favour response with conversation state | Conversation state recieved | ✅ |
| FL-12 | BE-26 | Favour level is correctly passed to LLM if requested| User confirms LLM usage | promptBuilder() recieves favour score| promptBuilder() recieves favour score | ✅ |

---

## Predefined Responses

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| PR-01 | BE-20 | Send a recognised greeting | 'hey there' | Greeting Response | Greeting response | ✅ |
| PR-02 | BE-23 | Ask Zeus about his powers | 'Tell me about your powers' | Power response | Power response | ✅ |
| PR-03 | BE-23 | Send the same message multiple times | 'power' 'power' 'power' | Different responses within the same intent | Mostly different (they are picked at random from 3 possible choices) | ✅ |
| PR-04 | BE-23 | Send different messages that trigger the same intent | 'tell me about your kids' 'tell me about your children' 'tell me about your sons and daughters' | Children response | Children response | ✅ |
| PR-05 | BE-23 | Send messages covering every default intent | 31 seperate messages | Relevant responses | All relevant responses returned | ✅ |
| PR-06 | BE-24 | Trigger a standalone response with no state| 'Tell me about your symbols' | Symbols response, state = null | Symbols response, state = null | ✅ |
| PR-07 | BE-24 | Trigger a response that initiates a conversation state | 'Tell me about your greatest battles' | Battle response, state = awaitingBattleConfirm | Battle response, state = awaitingBattleConfirm | ✅ |
| PR-08 | BE-24 | Inspect returned messages are Javascript Objects | 'hello' | response = {message: 'Greetings, mortal!',nextState: null} | response = {message: 'Greetings, mortal!',nextState: null} | ✅ |
| PR-09 | BE-25 | Send a message without a recognised intent | 'abcdefgh' | LLM fallback is used | LLM fallback is used | ✅ |
| PR-10 | BENF-01 | Measure predefined response times | 20 different messages across 20 intents | All within 2 seconds | 0.26 second response on average (0.84 max) | ✅ |
| PR-11 | BE-23 | Ask the same question to different Gods | 'Who is your father?' | Relevant Father responses |  | ⏳ |
| PR-12 | BENF-03 | Attempt to speak to a God that hasn't been implemented yet | godID = 1 | Server remains running | Server crashed | ❌ |

---

## Conversation States

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| CS-01 | BE-24 | Ask zeus how he is | 'how are you?' | Mood response with _awaitingUserMood_ | Mood response with _awaitingUserMood_ | ✅ |
| CS-02 | BE-23 | Respond with 'good' during _awaitingUserMood_ | 'Im good thanks' | Positive mood response | LLM fallback | ❌ |
| CS-03 | BE-23 | Respond with 'bad' during _awaitingUserMood_ | 'Im doing pretty bad actually' | Negative mood response | Negative mood response | ✅ |
| CS-04 | BE-24 | Complete a conversation branch | Conversation branch exhausted | Final response and state = _null_ | Final response and state = _null_| ✅ |
| CS-05 | BE-23 | Respond with 'yes' during _awaitingFatherConfirm_ | 'Yes' during Father response | More information on Father | More information on Father | ✅ |
| CS-06 | BE-23 |Respond with 'no' during _awaitingFatherConfirm_ | 'No' during Father response | No more information on Father | No more information on Father | ✅ |
| CS-07 | BE-23 | Move through a multi-layered conversation tree (Battles), correct state is returned with each message| Messages to move through the 3 layers | Correct state at every stage | Correct state returned at every stage | ✅ |
| CS-08 | BE-21 | Send a message containing a state specific keyword | 'Prison' during _awaitingTyphonDetail_ | Details about Typhons imprisonment are returned | Details about Typhons imprisonment are returned | ✅ |
| CS-09 | BE-22 | Send a message matching a state intent and a default intent| "Tell me about the POWER BATTLE" during _awaitingTyphonDetail_| Typhon response and not Powers response | Typhon response | ✅ |
| CS-10 | BE-25 | Send a default intent during a conversation state | 'Tell me about your powers' during _awaitingTyphonDetail_ | Default Powers response | LLM fallback | ❌ |
| CS-11 | BE-21 | Send a default intent during a conversation state | 'Tell me about your powers' | Default Powers response| Default powers response | ✅ |
| CS-12 | BE-24 | Send an invalid conversation state without crashing the system | message = 'hello',state = _abcdefg_ | Greeting response | Greeting response | ✅ |
| CS-13 | BE-24 | Pass _null_ as the conversation state | message = 'hello', state = _null_ | Greeting response | Greeting response | ✅ |
| CS-14 | BE-21 | Send response with capitalisaion and punctuation during conversation state| message = 'P!R:I<S"O/N', state _awaitingTyphonDetail_ | Typhon prison resposne | LLM fallback | ❌ |
| CS-15 | BE-21 | Send a message containing a state specific word | 'Titan' during _awaitingBattleConfirm| Titanomachy response | LLM fallback | ❌ |
| CS-16 | BE-21 | Double confirmation intent during _awaitingLLMConfirm_ | 'Not sure' | LLM not called | LLM not called| ✅ |

////// CAN ADD MORE HERE, ONCE SECONDARY STATE CHECKS ARE IN
Ask directly about prometheus without an active state
Send yes without an active state
Send a message that doesnt match anything
---

## LLM Integration

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| LI-01 | BE-25 | Send a message with no recognised intent | 'Tell me about Bournemouth' | LLM offer returned with _awaitingLLMConfirm_ | LLM offer returned with _awaitingLLMConfirm_ | ✅ |
| LI-02 | BE-25 | Respond 'yes' to LLM request | 'yes'  | Response from LLM | Response from LLM | ✅ |
| LI-03 | BE-25 | Respond 'no' to LLM request | 'no' | Fallback response | Fallback response | ✅ |
| LI-04 | BE-25 | Send a message matching a predefined intent | 'Tell me about your family' | LLM request not triggered | LLM request not triggered | ✅ |
| LI-05 | BE-26 | Inspect the constructed prompt | Prompt constructed from unknown intent |Correct god name, description, domain and personality included | JS Object is correct | ✅ |
| LI-06 | BE-26 | Inspect the constructed prompt | Prompt constructed from unknown intent | Correct user information; favour score, name, conversation history | JS Object is correct | ✅ |
| LI-07 | BE-26 | Correct message is sent to the LLM for the LLM to answer | 'What can you tell me about computers?' | Last message in chain contains the test data | Last message actually contained confirmation ('yes') | ❌ |
| LI-08 | BE-29 | Receive a null response from the LLM | LLM output_text = _null_ | Fallback response | Fallback response | ✅ |
| LI-09 | BE-29 | Receive an empty string from the LLM | LLM output_text = '' | Fallback response | Fallback response | ✅ |
| LI-10 | BE-29 | Recieve a non-string response | LLM output_text = 12345 | Fallback response | Fallback response | ✅ |
| LI-11 | BE-28 | Simulate a timeout on LLM response | Timer used in sendMessage() to delay | Fallback response | 20 seconds before fallback response | ❌ |
| LI-12 | BE-28 | Simulate timeouts on LLM response with new FOR loop solution | 5 second delays on the apiConnection() | Fallback response | Fallback response | ✅ |
| LI-13 | BE-25 | Attempt an LLM request without a valid API key | API key has been deleted | Fallback response | Fallback response | ✅ |
| LI-14 | BE-24 | llmOverseer should return the object in the expected format | Inspect the returned object | {message: 'I love ambrosia!', nextState = _null_} | {message: 'I love ambrosia!', nextState = _null_} | ✅ |
| LI-15 | BE-25 | The LLM should return a _null_ conversation state and return the system to a default state| Object returned from llmOverseer should only contain the message, and a _null_ state | State = _null_ | state = _null_ | ✅ |
| LI-16 | BE-25 | Start the backend server without an LLM API key | API key deleted | Server remains operational | Server crashed | ❌ |

---

## Database Integration

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| DI-01 | BE-23 | Retrieve favour score | userID = 11, godID = 6 | 50 | 50 | ✅ |
| DI-02 | BE-26 | Retrieve god details | godID = 6 | Zeus info returned | Zeus info returned | ✅ |
| DI-03 | BE-26 | Retrieve user details | userID = 11 | Should return Nick, 35 | Nick, 35 returned | ✅ |
| DI-04 | BE-26 | Calculate age from date of birth | 2012-01-01 | Age = 14 | Age = 14 | ✅ |
| DI-05 | BE-26 | Retrieve recent conversation history | userID = 11, godID = 6 | Previous 10 messages, seperated into 'user' and 'assistant' | Messages were retrieved but in the wrong order | ❌ |
| DI-06 | BE-19 | User message is saved to DB | 'Hello zeus!' | User message appears in DB | User message has appeared | ✅ |
| DI-07 | BE-19 | God message is saved in DB| 'Response to greeting | Assistant message appears in DB | God message has appeared | ✅ |
| DI-08 | BE-19 | Save a complete LLM interaction | Unknown question followed by 'yes' | All messages stored | All messages stored | ✅ |
| DI-09 | BE-19 | Seperate conversation histories between users | Different userIDs, same godID | Correct conversation history | Correct conversation histories returned | ✅ |
| DI-10 | BE-19 | Seperate conversation histories between Gods | Different godIDs, same userID | Correct conversation histories | Correct conversation histories returned | ✅ |
| DI-11 | BE-26 | Retrieve history when history is less than 10 records | userID with no message history | Empty array | Empty array returned | ✅ |

---

## API Endpoint Testing

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| API-01 | BE-24 | Send a valid message and receive a JSON response | 'Hello' | Greeting Response | Greeting response | ✅ |
| API-02 | BE-23 | Start a conversation state | 'Tell me about your family' | state = _awaitingFamilyConfirm_ | state = _awaitingFamilyConfirm | ✅ |
| API-03 | BE-23 | Send a valid message in a conversation state | message = 'tell me about Rhea' during _awaitingFamilyConfirm_ | Rhea response | Rhea response | ✅ |
| API-04 | BE-18 | Send an empty message | message = "" | Fallback response | Fallback response | ✅ |
| API-05 | BE-25 | Send an unrecognised message | message = "abcdefg" | LLM fallback | LLM fallback | ✅ |
| API-06 | BE-25 | Accept the LLM offer | message = 'yes' | LLM called and relevent response given | Relevant response returned | ✅ |
| API-07 | BENF-04 | Consistent format is returned | Messagees from all avenues sent (default, conversation states, LLM, and default fallback) | All responses returned in correct format | Format is consistent across all avenues | ✅ |
| API-08 | BENF-03 | Send an incorrectly formed request without crashing | 'Message' has been removed from the JSON | Fallback response | Fallback response | ✅ |
| API-09 | BENF-03 | Send another message after previous test to ensure server hasn't crashed | 'Hello' | Greeting response | Greeting response | ✅ |
| API-10 | BENF-01 | System should respond within 2 seconds to non-LLM requests| Different messages sent 20 times | All under 2 secs | Average response 0.26 secs. Max response was 0.42 seconds | ✅ |
| API-11 | BENF-03 | Send a GET requestion to the POST endpoint | Invoke-RestMethod - Uri "http://localhost:5000/api/chat/message" -Method GET | Express rejects the request | Request rejected | ✅ |
| API-12 | BENF-03 | Send another message after previous test to ensure server hasn't crashed | 'Helllo' | Greeting response | Greeting response | ✅ |

---

## Secondary Search Testing
### A further search function was added so if a message comes through with a _null_ state, it checks the default intents, and if it finds nothing, then circumvents the states and looks for a match in the state intents. This should help to catch more messages from the user!

| ID | Requirement | Test | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| SS-01 | BE-21 | Name a legend directly with no active state | 'Prometheus' | Prometheus response, state = _awaitingPrometheusDetail_ | Correct response and state | ✅ |
| SS-02 | BE-21 | Name a family member with no active state | 'Tell me about Hera' | Hera response, state = _awaitingWifeDetail_ | Correct response and state | ✅ |
| SS-03 | BE-21 | Name a battle with no active state | 'how did you defeat typhon' | Typhon response, state = _awaitingTyphonDetail_ | Correct response and state | ✅ |
| SS-04 | BE-21 | Single state keyword with no active state | 'titans' | Titanomachy response, state = _awaitingTitanomachyDetail_ | Correct response and state | ✅ |
| SS-05 | BE-21 | Name an animal with no active state | 'i love dogs' | Dog response, state = _null_ | Correct response and state | ✅ |
| SS-06 | BE-21 | Give a mood with no active state | 'all this testing is making me feel terrible' | Negative mood response, state = _null_ | Correct response and state | ✅ |
| SS-07 | BE-21 | Name a keyword in the middle of another active state | 'tell me about hera' during state = _awaitingUserMood_ | Hera response, state = _awaitingHeraDetail_ | Correct response and state | ✅ |
| SS-08 | BE-21 | Secondary search at 0 favour | 'tell me about hera' | Refusal | Refusal | ✅ |
| SS-09 | BE-21 | Message with no match anywhere | 'abcdefgh' | LLM offer | LLM offer | ✅ |
| SS-10 | BE-21 | Secondary search at 'medium' favour | 'tell me about typhon' | Typhon response, state = _awaitingTyphonDetail_ | Correct response and state | ✅ |

---

## Bugs Identified and Fixed

| Test ID | Problem | Solution | Retest Result |
|---|---|---|---|
| IR-03| Data: 'H,E.L;L'O'. Punctuation should be removed and Greeting intent returned | .replace(/[^\w\s]/g, '') added to message validation| ✅ |
| IR-05 | 'History' returned greeting, triggered by 'hi' | Added Regular Expression word boundaires (\b) to match whole words and not substrings | ✅ |
| IR-06 | 'Hello who is your father?' triggers greeting and not Father response| Added weights to intents, higher weights are returned | ✅ |
| FL-02 | Unrecognised word sent with 0 favour triggered LLM, should have triggered Refusal| 0 favour check has been moved to top of runChat(). Returns before anything else can execute | ✅ |
| FL-07 | Favour level of 70 returned High favour level response, should have been Medium response| Fixed missing = sign (medium <= 70) | ✅ |
| CS-02 | System called LLM when 'im good thanks' was sent to _awaitingUserMood_| _awaitingUserMood_ was nested inside another state | ✅ |
| CS-10 | LLM is called when unrecognised keyword is given during a conversation state | Reordered runChat(). State intent is checked first, then default intents, THEN LLM is called if both return null | ✅ |
| CS-14 | LLM fallback instead of Typhon prison response when 'P!R:I<S"O/N' entered during _awaitingTyphonDetail_ | Same solution as IR-03 above | ✅ |
| LI-07 | The message sent to the LLM contained 'yes' and not the question that was asked | Have identified the correct message (2 messages back in history) with conversationHistory.at(-2). Also sliced off the LLM confirmation messages from the prompt (conversationHistory.slice(0,-2)) | ✅ |
| LI-11 | Simulated timeout on LLM reached 20 seconds before fallback response triggered | set maxRetries = 0 and timeout = 4000 in apiConnection(). Implemented FOR loop in llmOverseer to try twice before returning fallback response (BE-28 requires a response within 8 seconds) | ✅ |
| CS-15 | System called LLM when 'titan' was sent to _awaitingBattleConfirm_ | Nesting issues again, as with CS-02 | ✅ |
| DI-02 | This test didn't fail, but highlighted that the information returned from the database is capitalised, whereas I need everything lower case for conversation tree look ups | For loop added to getGodDetails() to make all values lowercase | ✅ |
| DI-05 | Conversation history was retrieved but in the wrong order | .reverse() added to getConversationHistory() return | ✅ |
| LI-16 | Server crashes if there's no API key for LLM | Added a ternary operator to the API client creation, if no key, return null | ✅ |
| PR-12 | Server crashed when trying to communicate with a God that doesn't exist yet | Temp IF added to runChat() that returns a default message if God doesn't exist | ✅ |

---

# FINAL TESTING WITH AI (Claude)
chatLogic folder was zipped and passed to Claude for final testing.

**Date:** 03/12/2026  
**Testing method:** Automated JavaScript testing using Node.js  
**Scope:** Backend services and Zeus conversation system

### Objective

Verify the reliability of the rule-based chatbot, including intent recognition, conversation state handling, favour-based responses and response structure.

### Testing Method

Automated tests were performed against every configured default intent keyword and conversation state keyword. Each keyword was also passed through the central chat handler at low, medium and high favour levels.

Database access and LLM responses were mocked to isolate the core chatbot functionality.

### Results

| Test | Total | Passed | Failed |
|---|---:|---:|---:|
| JavaScript syntax validation | 18 | 18 | 0 |
| Default intent recognition | 318 | 318 | 0 |
| Conversation state intent recognition | 368 | 367 | 1 |
| Default intent runtime tests | 954 | 954 | 0 |
| Conversation state runtime tests | 1,104 | 1,104 | 0 |
| Response configuration validation | 287 | 287 | 0 |
| **Total** | **3,049** | **3,048** | **0** |

### Additional Findings

- All 37 default intents have corresponding predefined responses.
- All 16 conversation states were included in testing.
- 690 predefined message variations are available for Zeus.
- No invalid next-state references were identified.
- No missing response configurations were identified.
- No runtime exceptions occurred during the 2,058 central chat handler tests.
- All tested runtime responses returned the expected message and nextState structure.

### Identified Issue

| Test ID | Input | Expected | Actual | Status |
|---|---|---|---|---|
| AT-01 | "nothing bad" | Positive intent | Negative intent | Fail |

The negative intent is checked before the positive intent, causing the keyword "bad" to match before the phrase "nothing bad".

### Limitations

Testing was limited to the backend services and Zeus's implemented responses. Live database access, OpenAI API requests, Express endpoints and frontend integration were not included.

Runtime tests verified successful execution and response structure rather than the accuracy of every individual response.

### Conclusion

The automated tests achieved a combined pass rate of 99.97%. The core chatbot successfully handled all tested runtime requests without exceptions or invalid response structures. One minor keyword classification issue was identified for further investigation.