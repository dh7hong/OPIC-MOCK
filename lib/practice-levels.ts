import type { Difficulty } from "./levels";
import type { QuestionType } from "./questions";

/**
 * How each difficulty level sounds within ONE question type.
 *
 * The exam's level guides (lib/levels.ts) describe a mixed form, and at the
 * lower levels they turn some types into others (a comparison becomes "Which
 * do you like more?"). In a practice set the type must survive at every
 * level: difficulty changes the length and vocabulary, never the type.
 */

/** Length and language only, for the question writer. */
export const PRACTICE_WRITER_GUIDE: Record<Difficulty, string> = {
  1: "Level 1 (Novice; highest attainable grade IL). One short sentence of 8–15 very common words, or two tiny ones. One concrete, familiar thing (home, family, food, weekend). No complications.",
  2: "Level 2 (Novice to Intermediate Low; highest attainable grade IH). One or two short sentences, 12–25 common words, on a familiar everyday topic. Ask for a few simple details.",
  3: "Level 3 (Intermediate Low to Mid 2; highest attainable grade IH). Two sentences, 20–35 words, plain everyday vocabulary. Ask for a handful of concrete details or one reason.",
  4: "Level 4 (Intermediate Mid 2 to Mid 3; highest attainable grade AL). Two or three sentences, 30–45 words. Ask for a connected, detailed answer.",
  5: "Level 5 (Intermediate High to Advanced Low; highest attainable grade AL). Three or four sentences that demand a paragraph-length answer with specifics and reasons.",
  6: "Level 6 (Advanced Low; the hardest form). Three or four sentences that demand a sustained, paragraph-length answer: rich detail, a complication or a contrast where the type allows, and reasons argued with examples.",
};

/** The same, for the student choosing a level. */
export const PRACTICE_BLURB_KO: Record<Difficulty, string> = {
  1: "이 유형을 아주 짧고 쉬운 한 문장으로 물어봐요.",
  2: "이 유형을 익숙한 주제로 짧게 물어봐요.",
  3: "이 유형에서 몇 가지 구체적인 내용을 물어봐요.",
  4: "이 유형에서 자세하고 연결된 답변을 요구해요.",
  5: "이 유형에서 문단 길이의 답변과 이유를 요구해요.",
  6: "이 유형의 가장 어려운 단계예요. 풍부한 내용과 근거가 필요해요.",
};

/** What makes a question this type, at every level: given to the writer and to the checker. */
export const TYPE_RULE: Record<QuestionType, string> = {
  "self-intro": "Invites the examinee to introduce themselves.",
  description:
    "Asks the examinee to describe what a place, person or thing IS LIKE (how it looks, what is in it, what kind it is). Not what they usually do, not a past event, not a then-and-now contrast.",
  habit:
    "Asks what the examinee USUALLY does, or how they do something step by step, in the present: a routine, habit or process. Not a description of a place, not a single past event.",
  "past-experience":
    "Asks the examinee to tell what happened on ONE particular occasion in the past (a last time, first time, or memorable time). Not a habit, not a then-and-now contrast.",
  comparison:
    "Asks the examinee to compare the PAST with the PRESENT of the same thing: how it was before, how it is now, what changed. A preference between two things (\"Which do you like more?\") is NOT this type.",
  "roleplay-ask":
    "Sets a situation to act out and tells the examinee to ASK the other person questions to get information.",
  "roleplay-problem":
    "Sets a situation to act out in which something has gone WRONG, and tells the examinee to explain the problem to the other person and ask for help or a fix.",
  "roleplay-alternative":
    "Sets a situation to act out in which the plan cannot go ahead, and tells the examinee to SUGGEST other options to the other person.",
  "abstract-issue":
    "Asks for the examinee's OPINION, with reasons, on an issue that concerns people in general or society (technology, health, education, the environment, work, cities). At low levels keep the issue simple (\"Do you think children should have smartphones? Why?\"). A personal favorite (\"What is your favorite food?\") is NOT this type.",
  hypothetical:
    "Puts the examinee in an IMAGINED situation and asks what they WOULD do (\"What would you do if…?\", \"Imagine that…\"). A question about real habits, real events or a favorite is NOT this type.",
};

/** The sample played on the level picker, by practice slug: always a question of that type. */
export const PRACTICE_SAMPLES: Record<string, Record<Difficulty, string>> = {
  description: {
    1: "What does your bedroom look like?",
    2: "Describe your favorite café. What does it look like inside?",
    3: "Describe the neighborhood you live in. What does it look like, and what kinds of places can you find there?",
    4: "Tell me about a park you know well. Describe what it looks like, what you can see there, and what the atmosphere is like on a busy day.",
    5: "Describe the home you live in now as if I had never seen it. Tell me how the rooms are arranged and what is in each one. Explain which room feels most like you, and what details make it that way.",
    6: "I would like you to describe a place in your city that visitors find striking. Give me a detailed picture of its layout, the buildings, the people, and the sounds around you. Explain what sets it apart from similar places, and what a first-time visitor might fail to notice.",
  },
  routine: {
    1: "What do you usually do in the morning?",
    2: "What do you usually do on the weekend? Tell me about it.",
    3: "Tell me about how you usually cook dinner at home. What do you do first, and what do you do after that?",
    4: "Walk me through a typical weekday, from the time you wake up until you go to bed. How often does it change, and what do you always make time for?",
    5: "Describe your exercise routine from start to finish. Explain how you prepare, what you do in order, and how you finish. Tell me why you do it that way, and what you do on days when you have little time.",
    6: "Explain the process you follow when you organize a trip, from the first idea to the day you leave. Take me through each step in order and tell me how you make decisions along the way. Explain which steps you never skip and why, and how you adapt when time or money is short.",
  },
  "past-experience": {
    1: "What did you do last weekend?",
    2: "Tell me about the last time you ate at a restaurant. What did you eat?",
    3: "Tell me about a memorable birthday you had. When was it, who were you with, and what happened?",
    4: "Tell me about a memorable trip you took. Where did you go, who did you go with, and what happened during the trip that made it so memorable?",
    5: "Tell me about a time when something went wrong while you were traveling. Set the scene for me: where were you, and what were you trying to do? Then tell me what happened, how you dealt with it, and how it ended.",
    6: "Think of an occasion when an ordinary day turned into something you will never forget. Tell me the whole story, beginning with where you were and what you expected to happen. Explain what changed, how you and the people around you reacted, and how things were finally resolved. How did the experience affect you?",
  },
  comparison: {
    1: "Is your home now different from your home before? How?",
    2: "How is your neighborhood different now from when you were a child?",
    3: "Think about the phone you used in the past and the one you use now. How are they different, and why did you change?",
    4: "Compare the way you spent your free time as a student with the way you spend it now. What has changed the most, and why do you think it changed?",
    5: "Compare the parks you visited as a child with the parks you go to now. Describe what they were like then and what they are like today. What has changed about them, and why do you think those changes happened?",
    6: "The way people shop has changed a great deal over the years. Describe how your family used to shop when you were young, and contrast that with how you shop today. Explain what caused the change, and tell me what has been gained and what has been lost along the way.",
  },
  "role-play": {
    1: "Your friend has a new house. Ask your friend three questions about it.",
    2: "I'd like to give you a situation to act out. You want to join a gym. Call the gym and ask three questions about it.",
    3: "I'd like to give you a situation and ask you to act it out. You want to book a hotel room for the weekend. Call the hotel and ask three or four questions about the room.",
    4: "I have a situation for you to act out. You bought a jacket online, but when it arrived it was the wrong size. Call the store, explain what happened, and ask them to solve the problem.",
    5: "I'm going to give you a situation to act out. You promised to see a concert with a friend tonight, but you have just become ill. Call your friend and explain the situation in detail. Then suggest two or three other plans, and find out which one works.",
    6: "Here is a situation for you to act out. You organized a group dinner for tomorrow, and the restaurant has just told you that your booking was lost. Call the manager and explain clearly why this is a serious problem for you. Then propose several alternatives, weigh them against each other, and negotiate a solution you can both accept.",
  },
  "social-issue": {
    1: "Do you think children should have smartphones? Why?",
    2: "Do you think it is good to work from home? Tell me why or why not.",
    3: "Many people use their phones all day. Do you think this is a problem? Give me two reasons for your opinion.",
    4: "Some people believe cities should ban cars from downtown areas. What do you think about this idea? Give your reasons and an example.",
    5: "Many companies now let people work from home. Some say this improves people's lives, while others say it weakens teamwork. What is your opinion on this issue? Support it with specific reasons and examples.",
    6: "Many people say technology has made our lives more stressful rather than easier. What is your opinion? Support your view with specific reasons and examples from society today, and respond to someone who would disagree with you.",
  },
  hypothetical: {
    1: "What would you do if you had a free day tomorrow?",
    2: "What would you do if you lost your phone? Tell me about it.",
    3: "Imagine you won a free trip to any country. Where would you go, and what would you do there?",
    4: "Imagine that you had to move to a new city next month and you knew no one there. What would you do first, and how would you make friends?",
    5: "Suppose your company offered you a job abroad for two years, and you had only one week to decide. How would you make the decision? Explain what you would consider, who you would talk to, and what might make you say no.",
    6: "Imagine that you were made mayor of your city for one year with enough money to solve a single problem. Which problem would you choose, and why that one over the others? Explain how you would go about solving it, what opposition you would expect, and what might happen if your plan failed.",
  },
};
