import type { Survey, SurveyKey } from "./survey";

/**
 * Question bank pinned to the HIGHEST standard OPIc difficulty (self-assessment
 * level 6). What makes a prompt level-6 rather than level-3:
 *
 *  - it demands paragraph-length discourse, not a list;
 *  - it forces a shift across time frames (now vs. then vs. what you'd do);
 *  - at least one item per combo introduces a complication to resolve;
 *  - the role play requires negotiating an alternative, not just asking;
 *  - the closing pair is abstract/societal, where Advanced is won or lost.
 *
 * Wording follows the cadence of the OPIc virtual interviewer ("Ava").
 */

export type QuestionType =
  | "self-intro"
  | "description"
  | "habit"
  | "past-experience"
  | "comparison"
  | "roleplay-ask"
  | "roleplay-problem"
  | "roleplay-alternative"
  | "abstract-issue"
  | "hypothetical";

export const TYPE_LABEL: Record<QuestionType, string> = {
  "self-intro": "Self-introduction",
  description: "Description",
  habit: "Routine / process",
  "past-experience": "Past narration",
  comparison: "Comparison across time",
  "roleplay-ask": "Role play — asking questions",
  "roleplay-problem": "Role play — making a request",
  "roleplay-alternative": "Role play — proposing an alternative",
  "abstract-issue": "Abstract / societal opinion",
  hypothetical: "Hypothetical situation",
};

/** Korean names of the question types, for the score report. */
export const TYPE_LABEL_KO: Record<QuestionType, string> = {
  "self-intro": "자기소개",
  description: "묘사",
  habit: "습관 · 과정",
  "past-experience": "과거 경험",
  comparison: "과거와 현재 비교",
  "roleplay-ask": "롤플레이 — 질문하기",
  "roleplay-problem": "롤플레이 — 요청하기",
  "roleplay-alternative": "롤플레이 — 대안 제시",
  "abstract-issue": "사회적 이슈 · 의견",
  hypothetical: "가정 상황",
};

/** Seconds of speech the item is designed to elicit. Guidance, not a cutoff. */
export const TYPE_TARGET_SEC: Record<QuestionType, number> = {
  "self-intro": 60,
  description: 90,
  habit: 90,
  "past-experience": 120,
  comparison: 120,
  "roleplay-ask": 60,
  "roleplay-problem": 75,
  "roleplay-alternative": 90,
  "abstract-issue": 135,
  hypothetical: 120,
};

export interface ExamQuestion {
  id: string;
  type: QuestionType;
  topic: string;
  topicLabel: string;
  text: string;
  targetSec: number;
}

interface Requirement {
  field: SurveyKey;
  values: string[];
}

interface Combo {
  id: string;
  topicLabel: string;
  /** Omitted means "always eligible". */
  requires?: Requirement;
  /** Which slot this combo is suitable for. */
  group: "leisure" | "activity" | "life";
  questions: { type: QuestionType; text: string }[];
}

const SELF_INTRO: ExamQuestion = {
  id: "intro-1",
  type: "self-intro",
  topic: "self",
  topicLabel: "Self-introduction",
  text: "Let's start the interview now. Tell me a little about yourself.",
  targetSec: TYPE_TARGET_SEC["self-intro"],
};

// ---------------------------------------------------------------------------
// Topic combos — three escalating questions each
// ---------------------------------------------------------------------------

const COMBOS: Combo[] = [
  // ----- Leisure -----------------------------------------------------------
  {
    id: "parks",
    topicLabel: "Parks",
    group: "leisure",
    requires: { field: "leisure", values: ["parks"] },
    questions: [
      {
        type: "description",
        text: "You indicated in the survey that you like going to parks. Describe the park you go to most often in as much detail as you can. What is the layout like, what can you see when you walk in, and what kinds of people tend to be there at different times of day?",
      },
      {
        type: "comparison",
        text: "Think about the parks you visited as a child and compare them to the parks you go to now. What has changed about how parks are designed and how people use them? Why do you think those changes happened?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time something unexpected happened while you were at a park — the weather turned, you ran into someone, something was closed off. Give me the whole story: when it was, who you were with, what went wrong, and how it was resolved in the end.",
      },
    ],
  },
  {
    id: "cafes",
    topicLabel: "Cafés",
    group: "leisure",
    requires: { field: "leisure", values: ["cafes"] },
    questions: [
      {
        type: "description",
        text: "You said you enjoy going to cafés. Pick the café you know best and describe it thoroughly — where it is, how the space is arranged, the atmosphere, the staff, and what makes it different from other cafés nearby.",
      },
      {
        type: "habit",
        text: "Walk me through a typical café visit from beginning to end. What time do you usually go, how do you decide what to order, what do you do while you are there, and how long do you normally stay?",
      },
      {
        type: "past-experience",
        text: "Tell me about the most memorable experience you have had at a café. Perhaps something went wrong with your order, or you had an unusually important conversation there. Set the scene, explain what happened, and tell me why it stayed with you.",
      },
    ],
  },
  {
    id: "movies",
    topicLabel: "Movies",
    group: "leisure",
    requires: { field: "leisure", values: ["movies"] },
    questions: [
      {
        type: "description",
        text: "You mentioned you like watching movies at the cinema. Describe the last film you saw in detail — the story, the characters, how it was shot, and what you thought of it once it ended.",
      },
      {
        type: "comparison",
        text: "Going to the cinema has changed a great deal over the past twenty years, with streaming services now competing directly with theaters. Compare the experience of watching a film in a theater then and now, and explain what has been gained and what has been lost.",
      },
      {
        type: "past-experience",
        text: "Tell me about a time a trip to the cinema did not go as planned — the tickets were sold out, the projection failed, someone in the audience caused a problem. Describe the situation fully and explain what you and the people with you ended up doing.",
      },
    ],
  },
  {
    id: "concerts",
    topicLabel: "Live music",
    group: "leisure",
    requires: { field: "leisure", values: ["concerts"] },
    questions: [
      {
        type: "description",
        text: "You indicated you go to concerts. Describe the best live performance you have ever attended — the venue, the crowd, the sound, the moment that made it stand out.",
      },
      {
        type: "habit",
        text: "Walk me through everything you do to attend a concert, starting from the moment you first hear about it. How do you get tickets, how do you prepare, how do you get to the venue, and what do you do afterwards?",
      },
      {
        type: "past-experience",
        text: "Tell me about a concert where something went wrong — a cancellation, a delay, a problem with your seats or tickets. Explain the situation in detail, how you felt at the time, and how it was eventually sorted out.",
      },
    ],
  },
  {
    id: "museums",
    topicLabel: "Museums and galleries",
    group: "leisure",
    requires: { field: "leisure", values: ["museums"] },
    questions: [
      {
        type: "description",
        text: "You said you visit museums or galleries. Describe one you know well — how the building is organized, what sort of collection it holds, and how visitors move through it.",
      },
      {
        type: "comparison",
        text: "Museums today use a lot of interactive technology, whereas they used to be quiet rooms of labelled objects. Compare the older approach with the current one, and give me your view on whether the change has made museums better at what they are supposed to do.",
      },
      {
        type: "past-experience",
        text: "Tell me about a particular exhibition or single piece of work that affected you strongly. When was it, what exactly were you looking at, and why did it have that effect on you?",
      },
    ],
  },
  {
    id: "shopping",
    topicLabel: "Shopping",
    group: "leisure",
    requires: { field: "leisure", values: ["shopping"] },
    questions: [
      {
        type: "description",
        text: "You mentioned that you like shopping. Describe the place you shop at most often in detail — how it is laid out, what sort of goods it carries, and what the experience of being there is like.",
      },
      {
        type: "comparison",
        text: "Compare the way people shopped before online shopping became normal with the way they shop now. What has improved, what has gotten worse, and how has it changed the high street in your area?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time you had a real problem with something you bought — it was faulty, it never arrived, or it was not what was advertised. Describe what happened step by step and how you went about getting it fixed.",
      },
    ],
  },
  {
    id: "beach",
    topicLabel: "The beach",
    group: "leisure",
    requires: { field: "leisure", values: ["beach"] },
    questions: [
      {
        type: "description",
        text: "You indicated you like going to the beach. Describe your favorite beach in as much detail as possible — the shoreline, the facilities, the surroundings, and how crowded it gets.",
      },
      {
        type: "habit",
        text: "Describe everything involved in a day at the beach for you, from packing in the morning to getting home. What do you bring, who do you go with, and how does the day usually unfold?",
      },
      {
        type: "past-experience",
        text: "Tell me about a beach trip that went badly wrong — bad weather, an injury, losing something important. Give me the full story and explain how you handled it.",
      },
    ],
  },
  {
    id: "sports-events",
    topicLabel: "Watching live sports",
    group: "leisure",
    requires: { field: "leisure", values: ["sports-events"] },
    questions: [
      {
        type: "description",
        text: "You said you watch live sports. Describe the stadium or arena you have been to, and describe the atmosphere there during an important match.",
      },
      {
        type: "past-experience",
        text: "Tell me about the most exciting match you have ever watched in person. Explain what was at stake, how the game developed, and what the crowd was like at the decisive moment.",
      },
      {
        type: "abstract-issue",
        text: "Professional sport now involves enormous amounts of money — in player salaries, broadcasting rights, and sponsorship. In your view, has that money improved the sport itself or damaged it? Support your opinion with specific examples.",
      },
    ],
  },
  {
    id: "eating-out",
    topicLabel: "Eating out",
    group: "leisure",
    requires: { field: "leisure", values: ["eating-out"] },
    questions: [
      {
        type: "description",
        text: "You mentioned you like eating out. Describe a restaurant you go back to repeatedly — the food, the room, the service, and why you keep returning to it rather than trying somewhere new.",
      },
      {
        type: "comparison",
        text: "Compare the restaurants in your area now with the ones that were there ten years ago. What kinds of places have opened or closed, and what does that tell you about how people's tastes have shifted?",
      },
      {
        type: "past-experience",
        text: "Tell me about a meal out that turned into a problem — a long wait, a mistaken order, a bill that was wrong, poor service. Describe the whole situation and explain exactly how it was dealt with.",
      },
    ],
  },

  // ----- Hobbies -----------------------------------------------------------
  {
    id: "music",
    topicLabel: "Music",
    group: "leisure",
    requires: { field: "hobbies", values: ["music"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you like listening to music. Describe the kind of music you listen to and one artist or group you know well — their style, how they developed, and what distinguishes them from others in the same genre.",
      },
      {
        type: "comparison",
        text: "The way people listen to music has changed completely — from physical records and CDs to streaming everything on a phone. Compare how you listened to music years ago with how you listen now, and explain how that has changed your relationship with music itself.",
      },
      {
        type: "past-experience",
        text: "Tell me about a time a particular song or album mattered to you a great deal — during a difficult period, or at some turning point. Describe when it was, what was going on in your life, and why that music in particular.",
      },
    ],
  },
  {
    id: "reading",
    topicLabel: "Reading",
    group: "leisure",
    requires: { field: "hobbies", values: ["reading"] },
    questions: [
      {
        type: "description",
        text: "You said you enjoy reading. Tell me about the last book that genuinely absorbed you. Summarize what it was about, describe how it was written, and explain what you took away from it.",
      },
      {
        type: "habit",
        text: "Describe your reading habits in detail. When and where do you read, how do you choose what to read next, how do you handle a book you are not enjoying, and how has your reading changed over the past few years?",
      },
      {
        type: "abstract-issue",
        text: "Some people argue that long-form reading is disappearing because attention spans have been reshaped by short digital content, and that something important is being lost. What is your view? Support it with reasons and examples.",
      },
    ],
  },
  {
    id: "cooking",
    topicLabel: "Cooking",
    group: "leisure",
    requires: { field: "hobbies", values: ["cooking"] },
    questions: [
      {
        type: "description",
        text: "You mentioned that you cook. Describe your kitchen and the equipment you rely on, then describe one dish you make well — the ingredients, the method, and the part that is easy to get wrong.",
      },
      {
        type: "habit",
        text: "Walk me through how you handle cooking across a normal week. How do you plan, how do you shop, how do you deal with the days you have no time, and how do you decide when to cook rather than eat out?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time cooking went seriously wrong — you ruined a dish, you were missing a key ingredient, or you were cooking for people and ran out of time. Describe the situation in full and explain how you rescued it.",
      },
    ],
  },
  {
    id: "pets",
    topicLabel: "Pets",
    group: "leisure",
    requires: { field: "hobbies", values: ["pets"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you keep a pet. Describe your pet thoroughly — its appearance, its temperament, its habits, and the particular things it does that nobody would guess.",
      },
      {
        type: "habit",
        text: "Describe everything involved in looking after your pet across a typical week — feeding, exercise, cleaning, health care — and explain how you manage it around your other commitments.",
      },
      {
        type: "past-experience",
        text: "Tell me about a time your pet got sick, got lost, or caused a serious problem. Describe when it happened, what you noticed, what you did about it, and how it turned out.",
      },
    ],
  },
  {
    id: "photography",
    topicLabel: "Photography",
    group: "leisure",
    requires: { field: "hobbies", values: ["photography"] },
    questions: [
      {
        type: "description",
        text: "You said photography is one of your interests. Describe the equipment you use and the kind of pictures you are drawn to taking, and explain what you are trying to achieve in your photographs.",
      },
      {
        type: "comparison",
        text: "Photography has changed enormously now that everyone carries a very capable camera in their pocket. Compare photography before and after that shift, and give me your view on whether it has made people better photographers or worse ones.",
      },
      {
        type: "past-experience",
        text: "Tell me about the best photograph you have ever taken, or one you tried to take and failed. Describe the circumstances in detail — the light, the subject, what you were doing — and explain what made it work or fall apart.",
      },
    ],
  },
  {
    id: "instrument",
    topicLabel: "Playing an instrument",
    group: "leisure",
    requires: { field: "hobbies", values: ["instrument"] },
    questions: [
      {
        type: "description",
        text: "You indicated you play an instrument. Describe the instrument itself and describe how you first came to learn it — who taught you, how old you were, and what the early stages were like.",
      },
      {
        type: "habit",
        text: "Describe how you practise. How often, for how long, what you work on, how you deal with a passage you cannot play, and how your approach to practising has changed as you have improved.",
      },
      {
        type: "past-experience",
        text: "Tell me about a time you performed in front of other people and something went wrong, or you were extremely nervous. Describe the occasion fully and explain how you got through it.",
      },
    ],
  },
  {
    id: "gaming",
    topicLabel: "Video games",
    group: "leisure",
    requires: { field: "hobbies", values: ["gaming"] },
    questions: [
      {
        type: "description",
        text: "You said you play video games. Describe one game you know very well — how it works, what the player is trying to do, and what makes it well designed or badly designed.",
      },
      {
        type: "habit",
        text: "Describe how gaming fits into your life. When do you play, how long for, who you play with, and how you keep it from interfering with work or sleep.",
      },
      {
        type: "abstract-issue",
        text: "There is ongoing public argument about whether games are a legitimate art form and a healthy pastime, or an addictive waste of time with real social costs. Set out your position and support it with specific reasoning.",
      },
    ],
  },
  {
    id: "drawing",
    topicLabel: "Drawing and painting",
    group: "leisure",
    requires: { field: "hobbies", values: ["drawing"] },
    questions: [
      {
        type: "description",
        text: "You mentioned drawing or painting. Describe the materials you work with and the sort of subjects you choose, and describe one piece you have made that you were pleased with.",
      },
      {
        type: "habit",
        text: "Describe your process from a blank page to a finished piece. How do you start, what do you do when it is not working, and how do you decide that something is done?",
      },
      {
        type: "abstract-issue",
        text: "Software can now generate images that are difficult to distinguish from work made by hand. In your view, what does that mean for people who draw and paint, and should such images be treated as art? Support your opinion.",
      },
    ],
  },

  // ----- Sport and exercise ------------------------------------------------
  {
    id: "walking-jogging",
    topicLabel: "Walking and running",
    group: "activity",
    requires: { field: "sports", values: ["walking", "jogging"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you walk or run regularly. Describe the route you use most often in detail — where it starts, what you pass, the surface and the gradient, and what it is like at the time of day you go.",
      },
      {
        type: "habit",
        text: "Describe your routine around it. How often do you go, how do you prepare, how do you decide the distance, and what do you do on days when you do not feel like going at all?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time something happened while you were out walking or running — an injury, severe weather, getting lost, an encounter with someone. Describe the whole episode and how it ended.",
      },
    ],
  },
  {
    id: "yoga",
    topicLabel: "Yoga and pilates",
    group: "activity",
    requires: { field: "sports", values: ["yoga"] },
    questions: [
      {
        type: "description",
        text: "You said you do yoga or pilates. Describe where you practise and describe a typical session from start to finish, including the parts you find hardest.",
      },
      {
        type: "comparison",
        text: "Compare how your body and your practice were when you first started with how they are now. What specifically changed, how long did it take, and what did you have to do to get there?",
      },
      {
        type: "past-experience",
        text: "Tell me about a session or a period when it went badly — an injury, a plateau, losing the habit entirely. Describe what happened and explain how you got back to it.",
      },
    ],
  },
  {
    id: "swimming",
    topicLabel: "Swimming",
    group: "activity",
    requires: { field: "sports", values: ["swimming"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you swim. Describe the pool or the place where you swim — its size, its facilities, how busy it gets, and how it is managed.",
      },
      {
        type: "habit",
        text: "Describe everything in a swimming session for you, from arriving to leaving. How far do you swim, what strokes do you use, and how do you structure the session?",
      },
      {
        type: "past-experience",
        text: "Tell me about a memorable or difficult experience in the water — learning to swim, a frightening moment, a race, or a problem at the pool. Tell me the full story.",
      },
    ],
  },
  {
    id: "cycling",
    topicLabel: "Cycling",
    group: "activity",
    requires: { field: "sports", values: ["cycling"] },
    questions: [
      {
        type: "description",
        text: "You said you cycle. Describe your bicycle and describe the route you ride most often — the distance, the traffic, the surface, and the conditions you have to deal with.",
      },
      {
        type: "habit",
        text: "Describe how you look after your bicycle and prepare for a ride. What do you check, what do you carry with you, and what do you do differently for a long ride versus a short one?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time you had a problem on a ride — a mechanical failure, a fall, bad weather far from home. Describe it in detail and explain how you got out of the situation.",
      },
    ],
  },
  {
    id: "hiking",
    topicLabel: "Hiking",
    group: "activity",
    requires: { field: "sports", values: ["hiking"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you hike. Describe the most impressive hike you have done — the terrain, the length, the conditions, and the view that made it worth the effort.",
      },
      {
        type: "habit",
        text: "Describe how you prepare for a hike. How do you choose the route, what do you pack, how do you check the conditions, and what precautions do you take?",
      },
      {
        type: "past-experience",
        text: "Tell me about a hike where something went wrong — the weather closed in, somebody could not continue, you took a wrong turn. Give me the full account and explain the decisions you made.",
      },
    ],
  },
  {
    id: "gym",
    topicLabel: "The gym",
    group: "activity",
    requires: { field: "sports", values: ["gym"] },
    questions: [
      {
        type: "description",
        text: "You said you work out at a gym. Describe the gym in detail — its layout, its equipment, how crowded it gets, and how the staff and members behave.",
      },
      {
        type: "habit",
        text: "Describe your training programme. How many days a week, how the sessions are divided up, how you track progress, and how you adjust when something stops working.",
      },
      {
        type: "past-experience",
        text: "Tell me about a time you were injured, or a period when you stopped training entirely. Describe what caused it, how it affected you, and how you came back from it.",
      },
    ],
  },
  {
    id: "team-sport",
    topicLabel: "Team sport",
    group: "activity",
    requires: { field: "sports", values: ["team-sport"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you play a team sport. Explain how the game works to someone who has never seen it, then describe the team you play with and the role you take in it.",
      },
      {
        type: "habit",
        text: "Describe how your team organizes itself — how matches and practices are arranged, how people are selected, and how you all prepare before a game.",
      },
      {
        type: "past-experience",
        text: "Tell me about the most significant match you have played in. Describe the stakes, how the game went, your own part in it, and what happened afterwards.",
      },
    ],
  },
  {
    id: "no-exercise",
    topicLabel: "Health and daily activity",
    group: "activity",
    requires: { field: "sports", values: ["none"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you do not exercise regularly. Describe how physically active your ordinary day actually is — how you travel around, how much you are sitting, and how you feel at the end of it.",
      },
      {
        type: "comparison",
        text: "Compare how active you were a few years ago with how active you are now. What specifically changed in your circumstances, and what effects have you noticed?",
      },
      {
        type: "hypothetical",
        text: "Suppose a doctor told you that you had to build regular exercise into your life starting next week. Explain in detail what you would choose to do, how you would fit it around your existing commitments, and what you think would be hardest to sustain.",
      },
    ],
  },

  // ----- Travel ------------------------------------------------------------
  {
    id: "domestic-travel",
    topicLabel: "Domestic travel",
    group: "life",
    requires: { field: "travel", values: ["domestic-travel"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you take trips within your own country. Describe the most interesting place you have been to — the landscape, the town, the food, and what makes it distinct from where you live.",
      },
      {
        type: "habit",
        text: "Describe how you plan a domestic trip. How do you decide where to go, how do you arrange transport and accommodation, and how much do you leave unplanned?",
      },
      {
        type: "past-experience",
        text: "Tell me about a trip where the plan fell apart — a cancelled train, a booking that did not exist, somebody falling ill. Describe the whole sequence of events and how you resolved it.",
      },
    ],
  },
  {
    id: "international-travel",
    topicLabel: "Travel abroad",
    group: "life",
    requires: { field: "travel", values: ["international-travel"] },
    questions: [
      {
        type: "description",
        text: "You said you have travelled abroad. Describe the country that made the strongest impression on you — the place itself, the people, the customs, and the things that surprised you about daily life there.",
      },
      {
        type: "comparison",
        text: "Compare travelling abroad now with how it was before — considering booking, airports, visas, phones and navigation, and the amount of information you have in advance. What is genuinely better, and what has been lost?",
      },
      {
        type: "past-experience",
        text: "Tell me about the most serious problem you have run into while abroad — a missed connection, a language barrier at a bad moment, losing documents or money. Describe it fully and explain exactly how you got it sorted out.",
      },
    ],
  },
  {
    id: "business-trip",
    topicLabel: "Business travel",
    group: "life",
    requires: { field: "travel", values: ["business-trip"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you take business trips. Describe a recent one in detail — where you went, what the purpose was, who you met, and how the days were structured.",
      },
      {
        type: "comparison",
        text: "A great deal of business that used to require travel is now done by video call. Compare the two, and give me your view on which kinds of work genuinely still require being in the same room.",
      },
      {
        type: "past-experience",
        text: "Tell me about a business trip where something went wrong — a delay that threatened a meeting, a presentation that failed, a misunderstanding with a client. Describe what happened and what you did about it.",
      },
    ],
  },
  {
    id: "home-vacation",
    topicLabel: "Vacations at home",
    group: "life",
    requires: { field: "travel", values: ["home-vacation"] },
    questions: [
      {
        type: "description",
        text: "You said you sometimes spend your vacation at home. Describe what a week off at home actually looks like for you — how you spend the days, what you do differently from a working week, and who you see.",
      },
      {
        type: "comparison",
        text: "Compare a vacation spent at home with one spent travelling. What does each give you that the other cannot, and which do you find you need more at this point in your life?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time a period of time off at home did not go as you had hoped — you ended up working, something broke, or you were interrupted constantly. Tell me the full story.",
      },
    ],
  },

  // ----- Life: housing, work, study ---------------------------------------
  {
    id: "housing",
    topicLabel: "Where you live",
    group: "life",
    questions: [
      {
        type: "description",
        text: "I'd like to know about where you live. Describe your home in detail — the layout, the rooms, the furniture, the view from the windows, and the room you spend the most time in.",
      },
      {
        type: "comparison",
        text: "Compare the home you live in now with one you lived in previously. What is better, what is worse, and how has moving changed your daily routine?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time something in your home broke or failed — the heating, the plumbing, the electricity, an appliance. Describe when it happened, what the consequences were, and the whole process of getting it repaired.",
      },
    ],
  },
  {
    id: "neighborhood",
    topicLabel: "Your neighborhood",
    group: "life",
    questions: [
      {
        type: "description",
        text: "Describe the neighborhood you live in. What sort of area is it, what is within walking distance, what are the people like, and how does it change between a weekday and a weekend?",
      },
      {
        type: "comparison",
        text: "Describe how your neighborhood has changed since you first knew it. What has been built or closed down, how have the people changed, and overall has it improved or declined?",
      },
      {
        type: "abstract-issue",
        text: "In many cities, long-standing residents are being priced out of their own neighborhoods as those areas become more desirable. What do you think is driving that, and what, if anything, should be done about it? Support your position.",
      },
    ],
  },
  {
    id: "school",
    topicLabel: "Studying",
    group: "life",
    requires: { field: "occupation", values: ["student"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you are a student. Describe your school or university — the campus, the facilities, and the department or subject you are in.",
      },
      {
        type: "habit",
        text: "Describe a typical week of study. How are your classes arranged, how do you prepare for them, where do you work best, and how do you handle a week when several deadlines land together?",
      },
      {
        type: "past-experience",
        text: "Tell me about the hardest academic situation you have faced — an exam that went wrong, a project that fell apart, a disagreement with a teacher or a group member. Describe it fully and explain how it was resolved.",
      },
    ],
  },
  {
    id: "work",
    topicLabel: "Work",
    group: "life",
    requires: { field: "occupation", values: ["employed", "self-employed"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you are working. Describe your workplace and explain what your job actually involves — your responsibilities, who you deal with, and what a good day looks like compared with a bad one.",
      },
      {
        type: "habit",
        text: "Walk me through a typical working day from arriving to finishing. How is the day structured, how do you decide what to prioritize, and how do you deal with something urgent arriving late in the day?",
      },
      {
        type: "past-experience",
        text: "Tell me about the most difficult problem you have had to handle at work — a project that went wrong, a conflict with a colleague or client, a deadline that could not be met. Describe the situation, what you did, and how it turned out.",
      },
    ],
  },
  {
    id: "job-search",
    topicLabel: "Looking for work",
    group: "life",
    requires: { field: "occupation", values: ["between-jobs"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you are between jobs. Describe the kind of work you are looking for and explain what you are doing to find it.",
      },
      {
        type: "habit",
        text: "Describe how you structure your days at the moment. How do you organize your search, how do you prepare for interviews, and how do you keep yourself going when there is no response?",
      },
      {
        type: "past-experience",
        text: "Tell me about the most memorable interview or application you have been through. Describe how you prepared, what actually happened in the room, and what you learned from it.",
      },
    ],
  },
  {
    id: "household",
    topicLabel: "Running a household",
    group: "life",
    requires: { field: "occupation", values: ["homemaker"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you manage a household. Describe everything that responsibility actually covers, and explain which parts take the most time and which are the most demanding.",
      },
      {
        type: "habit",
        text: "Walk me through a typical day, from the first thing in the morning to the end of the evening. How do you organize it, and how do you adjust when something unexpected comes up?",
      },
      {
        type: "past-experience",
        text: "Tell me about a particularly difficult week — illness in the family, something breaking, several obligations at once. Describe what happened and how you managed to get through it.",
      },
    ],
  },
  {
    id: "technology",
    topicLabel: "Technology in daily life",
    group: "life",
    questions: [
      {
        type: "description",
        text: "Describe the piece of technology you depend on most in your daily life. What does it do for you, how often do you use it, and what would actually happen if you lost access to it for a week?",
      },
      {
        type: "comparison",
        text: "Compare how you handled everyday tasks — directions, payments, appointments, keeping in touch — ten years ago with how you handle them now. What has genuinely improved, and what has become more difficult or more stressful?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time technology failed you at a bad moment — your phone died, a system went down, you lost important files. Describe the situation in full and explain how you got through it.",
      },
    ],
  },

  // ----- Added leisure choices -----------------------------------------------
  {
    id: "camping",
    topicLabel: "Camping",
    group: "leisure",
    requires: { field: "leisure", values: ["camping"] },
    questions: [
      {
        type: "description",
        text: "You indicated in the survey that you go camping. Describe the campsite you know best — how you get there, what the site looks like, what facilities it has, and what it feels like once night falls.",
      },
      {
        type: "habit",
        text: "Walk me through how you prepare for a camping trip, from deciding where to go to the moment you set up. What do you always pack, who usually comes with you, and how do you divide the work once you arrive?",
      },
      {
        type: "past-experience",
        text: "Tell me about a camping trip that did not go according to plan — the weather turned, equipment failed, or someone got hurt or lost. Describe the whole situation from beginning to end and how you dealt with it.",
      },
    ],
  },
  {
    id: "bars",
    topicLabel: "Bars and pubs",
    group: "leisure",
    requires: { field: "leisure", values: ["bars"] },
    questions: [
      {
        type: "description",
        text: "You said you like going to bars or pubs. Describe the place you go to most often — where it is, how it is decorated, the music, the crowd, and what makes you keep going back there.",
      },
      {
        type: "comparison",
        text: "Think about how people your age socialized in bars a decade ago compared with today. What has changed about where people go, what they drink, and how they spend the evening, and why do you think those changes happened?",
      },
      {
        type: "past-experience",
        text: "Tell me about a memorable night out at a bar — perhaps something went wrong, you met someone unexpected, or a celebration got out of hand. Set the scene and tell me the whole story.",
      },
    ],
  },
  {
    id: "drives",
    topicLabel: "Going for drives",
    group: "leisure",
    requires: { field: "leisure", values: ["drives"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you enjoy going for drives. Describe your favorite route in detail — where it starts, what you pass along the way, the scenery, and the best time of day or year to do it.",
      },
      {
        type: "habit",
        text: "Describe what a typical drive is like for you. When do you usually go, how do you decide where to head, who comes with you, and what do you do along the way?",
      },
      {
        type: "past-experience",
        text: "Tell me about a drive where something went wrong — a breakdown, a wrong turn that took you far off course, bad weather, or an accident you witnessed. Describe what happened and how you got home.",
      },
    ],
  },
  {
    id: "volunteering",
    topicLabel: "Volunteering",
    group: "leisure",
    requires: { field: "leisure", values: ["volunteering"] },
    questions: [
      {
        type: "description",
        text: "You said you do volunteer work. Describe the organization or cause you volunteer for, what your role involves, and the kind of people you work alongside and help.",
      },
      {
        type: "past-experience",
        text: "Tell me how you first got involved in volunteering. What led you to it, what was your first day like, and how did your expectations compare with what you actually found?",
      },
      {
        type: "abstract-issue",
        text: "Some people argue that relying on volunteers lets governments and companies avoid paying for services they should provide themselves. Others say volunteering builds communities in a way paid work cannot. Explain both sides and give me your own view.",
      },
    ],
  },
  {
    id: "tv-shows",
    topicLabel: "TV and reality shows",
    group: "leisure",
    requires: { field: "leisure", values: ["tv-shows"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you watch TV shows. Describe a show you have been following recently — what it is about, the people or characters in it, and what keeps you coming back to each episode.",
      },
      {
        type: "comparison",
        text: "Compare the way you watched television when you were younger with the way you watch shows now. How have the devices, the schedule, and the kinds of programs changed, and is the experience better or worse?",
      },
      {
        type: "past-experience",
        text: "Tell me about a show or an episode that made a strong impression on you — one that changed your mind about something, or that you could not stop talking about. Describe what happened in it and why it affected you.",
      },
    ],
  },

  // ----- Added hobbies -------------------------------------------------------
  {
    id: "gardening",
    topicLabel: "Gardening",
    group: "leisure",
    requires: { field: "hobbies", values: ["gardening"] },
    questions: [
      {
        type: "description",
        text: "You said that gardening is one of your hobbies. Describe your garden or the plants you look after — where they are, what you grow, and what the space looks like at its best.",
      },
      {
        type: "habit",
        text: "Walk me through how you care for your plants over a typical week and over the seasons. What do you do regularly, what tools do you use, and how do you deal with pests or bad weather?",
      },
      {
        type: "past-experience",
        text: "Tell me about a gardening project that succeeded or failed in a way you remember well. What were you trying to grow or build, what went right or wrong, and what did you learn from it?",
      },
    ],
  },
  {
    id: "writing",
    topicLabel: "Writing",
    group: "leisure",
    requires: { field: "hobbies", values: ["writing"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you write in your free time. Describe what you write — a journal, a blog, stories, or something else — and where and when you usually do it.",
      },
      {
        type: "habit",
        text: "Describe your writing process from the first idea to a finished piece. How do you find ideas, how do you draft and revise, and what do you do when you get stuck?",
      },
      {
        type: "past-experience",
        text: "Tell me about a piece of writing that matters to you — something you finished, shared, or perhaps abandoned. Explain how it came about, what happened to it, and why you remember it.",
      },
    ],
  },
  {
    id: "singing",
    topicLabel: "Singing",
    group: "leisure",
    requires: { field: "hobbies", values: ["singing"] },
    questions: [
      {
        type: "description",
        text: "You said that you enjoy singing. Describe where and with whom you usually sing — at karaoke, in a choir, at home — and the kind of songs you choose.",
      },
      {
        type: "comparison",
        text: "Think about how you first got into singing and compare it with how you sing now. How have your taste, your confidence, and the places you sing changed over the years?",
      },
      {
        type: "past-experience",
        text: "Tell me about a time you sang in front of other people that you still remember — it went brilliantly or badly. Describe the occasion, how you felt beforehand, what happened, and how people reacted.",
      },
    ],
  },
  {
    id: "board-games",
    topicLabel: "Board games",
    group: "leisure",
    requires: { field: "hobbies", values: ["board-games"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you play board games. Describe your favorite game in detail — how it is played, what the goal is, and what makes it more interesting than other games.",
      },
      {
        type: "habit",
        text: "Describe a typical game night. Who do you play with, where do you play, how do you choose what to play, and how long does an evening usually last?",
      },
      {
        type: "past-experience",
        text: "Tell me about a game session you remember well — a surprising win, a heated argument over the rules, or teaching the game to someone new. Describe what happened from start to finish.",
      },
    ],
  },

  // ----- Added sports --------------------------------------------------------
  {
    id: "tennis",
    topicLabel: "Tennis",
    group: "activity",
    requires: { field: "sports", values: ["tennis"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you play tennis. Describe where you usually play — the courts, the surroundings, the people who play there — and what a typical match is like for you.",
      },
      {
        type: "habit",
        text: "Walk me through how you practice and improve. How often do you play, who do you play with, what parts of your game do you work on, and how do you warm up?",
      },
      {
        type: "past-experience",
        text: "Tell me about a match you remember clearly — a comeback, a painful loss, an injury, or an argument over a line call. Describe the situation and how it ended.",
      },
    ],
  },
  {
    id: "golf",
    topicLabel: "Golf",
    group: "activity",
    requires: { field: "sports", values: ["golf"] },
    questions: [
      {
        type: "description",
        text: "You said that you play golf. Describe the course or driving range you go to most often — the layout, the scenery, the facilities, and what the atmosphere is like.",
      },
      {
        type: "comparison",
        text: "Compare how you played golf when you first started with how you play now. How have your skills, your equipment, and the people you play with changed?",
      },
      {
        type: "past-experience",
        text: "Tell me about a round of golf you remember well — an unusually good shot, a disastrous hole, bad weather, or an awkward moment with your playing partners. Describe it in detail.",
      },
    ],
  },
  {
    id: "skiing",
    topicLabel: "Skiing and snowboarding",
    group: "activity",
    requires: { field: "sports", values: ["skiing"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you ski or snowboard. Describe the resort you go to most often — the slopes, the lifts, the lodges, and what a day there is like from morning to evening.",
      },
      {
        type: "habit",
        text: "Walk me through how you plan and prepare for a ski trip — booking, equipment, getting there, and how you decide which runs to take once you arrive.",
      },
      {
        type: "past-experience",
        text: "Tell me about a time something went wrong on the slopes — a fall, an injury, getting lost, or sudden bad weather. Describe exactly what happened and how you got through it.",
      },
    ],
  },
  {
    id: "martial-arts",
    topicLabel: "Martial arts",
    group: "activity",
    requires: { field: "sports", values: ["martial-arts"] },
    questions: [
      {
        type: "description",
        text: "You said that you practice a martial art. Describe the discipline you practice and the place where you train — the space, the instructor, the other students, and the rules of the gym or dojo.",
      },
      {
        type: "habit",
        text: "Walk me through a typical training session from beginning to end. How is it structured, what do you practice, and how do you prepare for a test or a competition?",
      },
      {
        type: "past-experience",
        text: "Tell me about a moment in your training you will not forget — a belt test, a sparring match, an injury, or a breakthrough. Describe what happened and what it taught you.",
      },
    ],
  },

  // ----- Added travel --------------------------------------------------------
  {
    id: "road-trip",
    topicLabel: "Road trips",
    group: "life",
    requires: { field: "travel", values: ["road-trip"] },
    questions: [
      {
        type: "description",
        text: "You indicated that you take road trips. Describe the most memorable route you have driven — where you started, where you stopped along the way, and what you saw.",
      },
      {
        type: "habit",
        text: "Describe how you plan a road trip. How do you choose the route and the stops, how do you share the driving and the costs, and what do you always bring along?",
      },
      {
        type: "past-experience",
        text: "Tell me about a road trip when something unexpected happened — the car broke down, you got badly lost, or a plan fell through. Describe the whole story and how you solved the problem.",
      },
    ],
  },
  {
    id: "visiting-relatives",
    topicLabel: "Visiting relatives",
    group: "life",
    requires: { field: "travel", values: ["visiting-relatives"] },
    questions: [
      {
        type: "description",
        text: "You said that you travel to visit relatives. Describe the place where they live and their home — the town, the house, and what a visit there is usually like.",
      },
      {
        type: "comparison",
        text: "Compare the family visits you made as a child with the ones you make now. How have the journey, the activities, and the relationships changed over the years?",
      },
      {
        type: "past-experience",
        text: "Tell me about a family visit that stands out in your memory — a celebration, a disagreement, a surprise, or a trip that went wrong. Describe what happened in detail.",
      },
    ],
  },

  // ----- Added everyday life -------------------------------------------------
  {
    id: "transport",
    topicLabel: "Getting around",
    group: "life",
    questions: [
      {
        type: "description",
        text: "Describe how you usually get around your city — the transport you use, the route you take most often, and what the journey is like at the busiest time of day.",
      },
      {
        type: "comparison",
        text: "Compare public transport or the roads in your area today with how they were when you were younger. What has improved, what has become worse, and why do you think that happened?",
      },
      {
        type: "past-experience",
        text: "Tell me about a journey that went badly wrong — a missed connection, a breakdown, a strike, or being stuck in traffic when you had somewhere important to be. Describe the whole story and how it ended.",
      },
    ],
  },
  {
    id: "holidays",
    topicLabel: "Public holidays",
    group: "life",
    questions: [
      {
        type: "description",
        text: "Describe the public holiday that matters most in your country or your family. What is it about, how do people prepare for it, and what happens on the day itself?",
      },
      {
        type: "comparison",
        text: "Compare how your family celebrated holidays when you were a child with how you spend them now. What traditions have survived, which have faded away, and why?",
      },
      {
        type: "past-experience",
        text: "Tell me about one particular holiday you remember vividly — something went wrong, a family member surprised everyone, or you spent it somewhere unusual. Describe it from beginning to end.",
      },
    ],
  },
  {
    id: "classes",
    topicLabel: "Taking classes",
    group: "life",
    requires: { field: "classes", values: ["degree", "continuing", "recent"] },
    questions: [
      {
        type: "description",
        text: "You indicated in the survey that you have been taking classes. Describe a course you have taken recently — what it covered, where and how it was taught, and the other people in the class.",
      },
      {
        type: "comparison",
        text: "Compare the way you learn as an adult with the way you studied when you were at school. What has changed about your motivation, your methods, and the tools you use?",
      },
      {
        type: "past-experience",
        text: "Tell me about the moment you decided to sign up for a class or program. What prompted the decision, what doubts did you have, and how did the first few weeks actually go?",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Role play — three linked items, the hallmark of the harder OPIc forms
// ---------------------------------------------------------------------------

interface RoleplaySet {
  id: string;
  topicLabel: string;
  requires?: Requirement;
  questions: { type: QuestionType; text: string }[];
}

const ROLEPLAY_SETS: RoleplaySet[] = [
  {
    id: "rp-concert",
    topicLabel: "Role play — concert tickets",
    questions: [
      {
        type: "roleplay-ask",
        text: "I'd like to give you a situation to act out. You want to buy tickets for a concert next month. Call the box office and ask three or four questions to find out everything you need to know before booking.",
      },
      {
        type: "roleplay-problem",
        text: "Here is a problem you need to resolve. You bought the tickets, but something has come up and you cannot go that evening. Call the box office, explain your situation, and ask what can be done about it.",
      },
      {
        type: "roleplay-alternative",
        text: "The box office has told you the tickets are strictly non-refundable and cannot be transferred to another date. Explain the situation to the friend you were going with, propose two or three alternative ways of handling it, and say which one you think is best and why.",
      },
    ],
  },
  {
    id: "rp-restaurant",
    topicLabel: "Role play — a reservation",
    questions: [
      {
        type: "roleplay-ask",
        text: "I'd like to give you a situation to act out. You are organizing a dinner for eight people for a colleague who is leaving. Call a restaurant and ask the questions you need answered before you commit to a booking.",
      },
      {
        type: "roleplay-problem",
        text: "Here is a problem. Two days before the dinner, three more people say they want to come, and one of them cannot eat dairy. Call the restaurant, explain what has changed, and ask them to accommodate it.",
      },
      {
        type: "roleplay-alternative",
        text: "The restaurant says it cannot take more than eight people on that evening. Explain the problem to your colleagues, suggest two or three alternatives, and recommend one, giving your reasons.",
      },
    ],
  },
  {
    id: "rp-apartment",
    topicLabel: "Role play — a repair",
    questions: [
      {
        type: "roleplay-ask",
        text: "I'd like you to act out a situation. The heating in your home has stopped working. Call a repair company and ask everything you need to know before arranging a visit.",
      },
      {
        type: "roleplay-problem",
        text: "Here is a complication. The engineer was supposed to come this morning and did not turn up, and nobody called you. It is now the afternoon and you have taken the day off work. Call the company and deal with it.",
      },
      {
        type: "roleplay-alternative",
        text: "The company now says the earliest they can come is in five days' time. Explain the situation to the person you live with, set out two or three options for getting through the next five days, and say which you would choose and why.",
      },
    ],
  },
  {
    id: "rp-flight",
    topicLabel: "Role play — a travel booking",
    requires: { field: "travel", values: ["domestic-travel", "international-travel", "business-trip"] },
    questions: [
      {
        type: "roleplay-ask",
        text: "I'd like to give you a situation. You are booking a trip for next spring and you have found a flight at a good price. Call the airline and ask the questions you need answered before you book it.",
      },
      {
        type: "roleplay-problem",
        text: "Here is a problem. You have booked and paid, and the airline has now emailed to say the outbound flight has been moved to a day earlier, which does not work for you. Call them and explain what you need.",
      },
      {
        type: "roleplay-alternative",
        text: "The airline says the only alternatives are the new earlier date or a credit toward a future booking, with no refund. Explain the situation to the person you are travelling with, lay out the options you can see, and argue for the one you prefer.",
      },
    ],
  },
  {
    id: "rp-gym",
    topicLabel: "Role play — a membership",
    requires: { field: "sports", values: ["gym", "swimming", "yoga"] },
    questions: [
      {
        type: "roleplay-ask",
        text: "I'd like you to act out a situation. You are thinking about joining a new fitness center. Call them and ask the questions you need answered before signing up.",
      },
      {
        type: "roleplay-problem",
        text: "Here is a problem. You joined on a twelve-month contract, and you have now been told you are moving to another city in two months. Call the center, explain the situation, and ask them to cancel the contract.",
      },
      {
        type: "roleplay-alternative",
        text: "The center says the contract cannot be cancelled early, although it can be frozen for up to one month. Describe the situation to a friend, set out the options you have, and explain which one you are going to take and why.",
      },
    ],
  },
  {
    id: "rp-delivery",
    topicLabel: "Role play — an order gone wrong",
    questions: [
      {
        type: "roleplay-ask",
        text: "I'd like to give you a situation to act out. You want to order a large item of furniture online but you have questions first. Call the retailer and ask what you need to know before ordering.",
      },
      {
        type: "roleplay-problem",
        text: "Here is a complication. The item arrived today, but it is the wrong color and one part is damaged. Call the retailer, explain clearly what is wrong, and say what you want done about it.",
      },
      {
        type: "roleplay-alternative",
        text: "The retailer says a replacement would take six weeks, but they can offer you a thirty percent refund if you keep the item as it is. Talk it through with the person you live with, weigh the options, and make a recommendation with your reasons.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Closing pair — abstract and hypothetical. Advanced is decided here.
// ---------------------------------------------------------------------------

const ADVANCED_PAIRS: { id: string; topicLabel: string; questions: { type: QuestionType; text: string }[] }[] = [
  {
    id: "adv-remote-work",
    topicLabel: "Work and society",
    questions: [
      {
        type: "abstract-issue",
        text: "Since remote and hybrid work became widespread, there has been a serious argument about what it does to productivity, to younger employees learning their jobs, and to city centers that depended on office workers. Lay out the competing arguments as you understand them, then give me your own position and defend it.",
      },
      {
        type: "hypothetical",
        text: "Imagine that your employer announced that everyone had to return to the office five days a week, starting next month. Explain how you would respond, what you would want to negotiate, and what you would do if the decision could not be changed.",
      },
    ],
  },
  {
    id: "adv-aging",
    topicLabel: "Demographic change",
    questions: [
      {
        type: "abstract-issue",
        text: "Many countries are facing a rapidly aging population alongside a falling birth rate. What do you see as the most serious consequences of that, and what do you think governments should actually do about it? Support your argument with specific reasoning.",
      },
      {
        type: "hypothetical",
        text: "Suppose you were advising a government that wanted to encourage people to have more children. What specific measures would you recommend, which do you think would genuinely work, and which would be popular but ineffective? Explain your reasoning.",
      },
    ],
  },
  {
    id: "adv-ai",
    topicLabel: "Technology and employment",
    questions: [
      {
        type: "abstract-issue",
        text: "Automation and artificial intelligence are now capable of doing work that was assumed to require human judgment. Some argue this will create better jobs as every previous wave of technology did; others argue this time is different. Present both sides fairly, then tell me where you stand and why.",
      },
      {
        type: "hypothetical",
        text: "Imagine that a large part of the work you currently do could be automated within five years. Explain what you would do about it — how you would prepare, what you would want to learn, and how you would think about your career differently.",
      },
    ],
  },
  {
    id: "adv-environment",
    topicLabel: "Environment and responsibility",
    questions: [
      {
        type: "abstract-issue",
        text: "There is persistent disagreement about where responsibility for environmental damage actually lies — with individual consumers, with corporations, or with governments. Set out the argument as you see it, and explain whose responsibility you think it primarily is, with reasons.",
      },
      {
        type: "hypothetical",
        text: "Suppose strict environmental rules were introduced in your city next year — a ban on private cars in the center, much higher charges on energy use, and mandatory waste separation. Describe how your daily life would change, and explain whether you would support the policy.",
      },
    ],
  },
  {
    id: "adv-education",
    topicLabel: "Education",
    questions: [
      {
        type: "abstract-issue",
        text: "Many people argue that the way children are educated has not kept up with the world they will actually work in, and that examinations measure the wrong things. What is your view of how education should change, and what would be lost if it did? Support your position.",
      },
      {
        type: "hypothetical",
        text: "Imagine you were given the authority to change one thing about the education system where you live, with the funding to do it properly. Explain what you would change, how you would carry it out, and what objections you would expect to face.",
      },
    ],
  },
  {
    id: "adv-social-media",
    topicLabel: "Media and public life",
    questions: [
      {
        type: "abstract-issue",
        text: "Social media has been blamed for a decline in the quality of public debate and for serious harm to young people's mental health, while also being defended as giving a voice to people who never had one. Present the argument on both sides, then give me your own judgment and your reasoning.",
      },
      {
        type: "hypothetical",
        text: "Suppose a law were passed banning anyone under sixteen from using social media entirely. Explain whether you would support it, how you think it would work in practice, and what unintended consequences you would expect.",
      },
    ],
  },
  {
    id: "adv-cities",
    topicLabel: "Cities and housing",
    questions: [
      {
        type: "abstract-issue",
        text: "Housing has become unaffordable in many major cities, and there is deep disagreement about the cause — whether it is a shortage of building, speculation by investors, or concentration of jobs in a few places. Explain how you understand the problem and what you think would actually fix it.",
      },
      {
        type: "hypothetical",
        text: "Imagine you had to move to a completely different city for work next year, somewhere you had never lived. Describe how you would go about choosing where to live, what you would prioritize, and what you would expect to find hardest about the move.",
      },
    ],
  },
  {
    id: "adv-tradition",
    topicLabel: "Tradition and change",
    questions: [
      {
        type: "abstract-issue",
        text: "As countries become more globally connected, some argue that local traditions and languages are being eroded in a way that represents a real loss, while others argue that cultures have always changed and that protecting them artificially is misguided. Set out both views and tell me where you stand.",
      },
      {
        type: "hypothetical",
        text: "Imagine a tradition that matters to your family was becoming impossible to keep up — the people, the place, or the time for it no longer available. Explain what you would do, what you would try to preserve, and what you would be willing to let go.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------

function eligible(requires: Requirement | undefined, survey: Survey): boolean {
  if (!requires) return true;
  const chosen = survey[requires.field] ?? [];
  return requires.values.some((v) => chosen.includes(v));
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const EXAM_QUESTION_COUNT = 15;

/**
 * A repeatable random source, so the form drawn for questions 1–6 can be
 * drawn again, identically, when questions 7–15 are written.
 */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const EXAM_TIME_LIMIT_SEC = 40 * 60;

/**
 * Builds a 15-item sitting in the shape of a real level-6 OPIc form:
 *
 *   1      self-introduction
 *   2–4    combo drawn from a leisure interest or hobby
 *   5–7    combo drawn from sport / physical activity
 *   8–10   combo drawn from work, study, home or travel
 *   11–13  linked role play (ask → request → negotiate an alternative)
 *   14–15  abstract social issue + hypothetical
 */
export function buildExam(survey: Survey, rng: () => number = Math.random): ExamQuestion[] {
  const used = new Set<string>();

  const pick = (group: Combo["group"]): Combo | null => {
    const pool = shuffle(
      COMBOS.filter((c) => c.group === group && !used.has(c.id) && eligible(c.requires, survey)),
      rng,
    );
    if (pool.length === 0) return null;
    used.add(pool[0].id);
    return pool[0];
  };

  /** Falls back to any eligible unused combo so the form is always 15 items. */
  const pickWithFallback = (group: Combo["group"]): Combo => {
    const first = pick(group);
    if (first) return first;
    const anyPool = shuffle(
      COMBOS.filter((c) => !used.has(c.id) && eligible(c.requires, survey)),
      rng,
    );
    const chosen = anyPool[0] ?? COMBOS.find((c) => !c.requires && !used.has(c.id))!;
    used.add(chosen.id);
    return chosen;
  };

  const comboA = pickWithFallback("leisure");
  const comboB = pickWithFallback("activity");
  const comboC = pickWithFallback("life");

  const roleplay = shuffle(
    ROLEPLAY_SETS.filter((r) => eligible(r.requires, survey)),
    rng,
  )[0];
  const advanced = shuffle(ADVANCED_PAIRS, rng)[0];

  const questions: ExamQuestion[] = [SELF_INTRO];

  for (const combo of [comboA, comboB, comboC]) {
    combo.questions.forEach((q, i) => {
      questions.push({
        id: `${combo.id}-${i + 1}`,
        type: q.type,
        topic: combo.id,
        topicLabel: combo.topicLabel,
        text: q.text,
        targetSec: TYPE_TARGET_SEC[q.type],
      });
    });
  }

  roleplay.questions.forEach((q, i) => {
    questions.push({
      id: `${roleplay.id}-${i + 1}`,
      type: q.type,
      topic: roleplay.id,
      topicLabel: roleplay.topicLabel,
      text: q.text,
      targetSec: TYPE_TARGET_SEC[q.type],
    });
  });

  advanced.questions.forEach((q, i) => {
    questions.push({
      id: `${advanced.id}-${i + 1}`,
      type: q.type,
      topic: advanced.id,
      topicLabel: advanced.topicLabel,
      text: q.text,
      targetSec: TYPE_TARGET_SEC[q.type],
    });
  });

  return questions.slice(0, EXAM_QUESTION_COUNT);
}

// ---------------------------------------------------------------------------
// The whole bank, flattened — for practice sets, which draw by question type
// rather than by survey.
// ---------------------------------------------------------------------------

/** Every combo and closing-pair question, survey requirements ignored. */
export function bankQuestions(): ExamQuestion[] {
  const out: ExamQuestion[] = [];
  for (const c of [...COMBOS, ...ADVANCED_PAIRS]) {
    c.questions.forEach((q, i) =>
      out.push({
        id: `${c.id}-${i + 1}`,
        type: q.type,
        topic: c.id,
        topicLabel: c.topicLabel,
        text: q.text,
        targetSec: TYPE_TARGET_SEC[q.type],
      }),
    );
  }
  return out;
}

/** The role-play sets, each as its three linked items. */
export function bankRoleplaySets(): ExamQuestion[][] {
  return ROLEPLAY_SETS.map((r) =>
    r.questions.map((q, i) => ({
      id: `${r.id}-${i + 1}`,
      type: q.type,
      topic: r.id,
      topicLabel: r.topicLabel,
      text: q.text,
      targetSec: TYPE_TARGET_SEC[q.type],
    })),
  );
}
