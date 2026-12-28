import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Describing people in depth",
  titleKo: "사람을 깊이 있게 묘사하기",
  objective: "Bring a person to life with relative clauses and show character through evidence, not adjectives alone.",
  objectiveKo: "관계절을 활용하고, 형용사가 아니라 행동의 근거로 사람의 성격을 보여 준다.",
  grammarNote:
    "사람을 묘사할 때 kind, nice, funny만 말하면 누구 이야기인지 알 수 없어요. 어떤 유형인지 말하고(the kind of person who), 증거가 되는 행동을 붙이고(so ... that), 첫인상과 실제를 대비하고(comes across as ..., but), 배울 점으로 마무리해요(What I admire most about). who 뒤의 동사는 앞의 명사에 맞춰서 person who helps처럼 -s를 붙이는데, 이걸 빠뜨리는 실수가 아주 많아요. 성격은 형용사로 주장하고 일화로 증명하세요. 주장과 증거가 함께 있는 묘사가 AL 답변의 특징이에요.",
  board: [
    {
      pattern: "[...] is the kind of person who [...].",
      ko: "우리 이모는 처음 보는 사람도 5분 만에 친구로 만드는 그런 사람이에요.",
      en: "My aunt is the kind of person who can make friends with a stranger in five minutes.",
    },
    {
      pattern: "[...] comes across as [...], but once you get to know [...], [...].",
      ko: "그는 차가운 인상을 주지만, 알고 보면 놀랄 만큼 재미있어요.",
      en: "He comes across as cold, but once you get to know him, he's surprisingly funny.",
    },
    {
      pattern: "[...] is so [...] that [...].",
      ko: "제 룸메이트는 너무 깔끔해서 양념통까지 알파벳순으로 정리해요.",
      en: "My roommate is so tidy that she even arranges her spices in alphabetical order.",
    },
    {
      pattern: "What I admire most about [...] is the way [...].",
      ko: "제가 아버지에게서 가장 존경하는 점은 절대 남을 탓하지 않는 모습이에요.",
      en: "What I admire most about my father is the way he never blames other people.",
    },
    {
      pattern: "[...], whose [...], [...].",
      ko: "제 친구 하나는 부모님이 빵집을 하시는데, 항상 모두에게 간식을 나눠 줘요.",
      en: "My friend Hana, whose parents own a bakery, is always sharing snacks with everyone.",
    },
  ],
  build: [
    "My uncle is a quiet man.",
    "My uncle, whose hands are always covered in paint, is a quiet man who rarely talks about himself.",
    "My uncle, whose hands are always covered in paint, is a quiet man who rarely talks about himself, but once you get to know him, he'll tell you stories for hours.",
  ],
  change: [
    ["제 상사는 메일에 답장하기 전에 모든 내용을 두 번 읽는 그런 사람이에요.", "My boss is the kind of person who reads everything twice before answering an email."],
    ["우리 할아버지는 버스에서도 낯선 사람들에게 말을 거는 그런 사람이었어요.", "My grandfather was the kind of person who talked to strangers even on the bus."],
    ["그녀는 수줍은 인상을 주지만, 알고 보면 의견이 아주 강해요.", "She comes across as shy, but once you get to know her, she has very strong opinions."],
    ["우리 이웃은 무뚝뚝한 인상을 주지만, 알고 보면 누구보다 먼저 도와줘요.", "Our neighbor comes across as grumpy, but once you get to know him, he's the first to help."],
    ["제 여동생은 경쟁심이 너무 강해서 보드게임에서 지면 울기까지 해요.", "My little sister is so competitive that she even cries when she loses a board game."],
    ["그 강사는 인기가 너무 많아서 그녀의 수업은 보통 몇 분 안에 마감돼요.", "The instructor is so popular that her classes usually fill up within minutes."],
    ["제가 엄마에게서 가장 존경하는 점은 압박을 받을 때도 침착함을 유지하는 모습이에요.", "What I admire most about my mom is the way she stays calm under pressure."],
    ["제가 그 동료에게서 가장 존경하는 점은 신입 사원들에게도 정중하게 말하는 모습이에요.", "What I admire most about that colleague is the way he speaks politely even to new employees."],
    ["제 사촌 민석은 꿈이 조종사가 되는 것이었는데, 지금은 비행기를 설계해요.", "My cousin Minseok, whose dream was to become a pilot, now designs airplanes."],
    ["우리 선생님은 목소리가 정말 부드러우셨는데, 한 번도 우리에게 화를 내실 필요가 없었어요.", "Our teacher, whose voice was incredibly soft, never needed to get angry with us."],
  ],
  translate: [
    ["제 형은 새벽 세 시에도 전화를 받아 줄 그런 사람이에요.", "My older brother is the kind of person who'd answer your call at three in the morning."],
    ["새 매니저는 엄격한 인상을 주지만, 알고 보면 정말 공정해요.", "The new manager comes across as strict, but once you get to know her, she's really fair."],
    ["제 친구는 건망증이 너무 심해서 적어도 일주일에 한 번은 열쇠를 잃어버려요.", "My friend is so forgetful that he loses his keys at least once a week."],
    ["제가 우리 코치님에게서 가장 존경하는 점은 모든 선수의 이름을 기억하는 모습이에요.", "What I admire most about our coach is the way she remembers every player's name."],
    ["제 룸메이트는 가족이 농장을 운영하는데, 과일을 절대 가게에서 사지 않아요.", "My roommate, whose family runs a farm, never buys fruit from a store."],
    ["제 아내는 선물을 받으면 포장지까지 보관하는 그런 사람이에요.", "My wife is the kind of person who even saves the wrapping paper when she gets a gift."],
    ["저는 예전에 모든 일을 마지막 순간까지 미루는 그런 사람이었어요.", "I used to be the kind of person who put everything off until the last minute."],
    ["제 처남은 자신감 넘치는 인상을 주지만, 알고 보면 걱정이 많아요.", "My brother-in-law comes across as confident, but once you get to know him, he worries a lot."],
    ["우리 집주인은 까다로운 인상을 줬지만, 알고 보니 아주 너그러우셨어요.", "Our landlord came across as difficult, but once we got to know him, he was very generous."],
    ["우리 할머니는 너무 부지런하셔서 해가 뜨기 전에 집안일을 다 끝내세요.", "My grandmother is so hardworking that she finishes all her chores before sunrise."],
    ["그 아이는 호기심이 너무 많아서 저녁 식사 동안 질문을 백 개쯤 해요.", "That child is so curious that he asks about a hundred questions during dinner."],
    ["제가 제 파트너에게서 가장 존경하는 점은 실수를 바로 인정하는 모습이에요.", "What I admire most about my partner is the way he admits his mistakes right away."],
    ["제가 그 간호사에게서 가장 존경했던 점은 긴장한 환자들을 웃게 만드는 모습이었어요.", "What I admired most about that nurse was the way she made nervous patients laugh."],
    ["제 동창 수빈은 언니가 유명한 요리사인데, 달걀 하나도 못 부쳐요.", "My classmate Subin, whose sister is a famous chef, can't even fry an egg."],
    ["아래층 할아버지는 개가 매일 아침 짖는데, 항상 우리에게 시끄러워서 미안하다고 사과하세요.", "The old man downstairs, whose dog barks every morning, always apologizes to us for the noise."],
  ],
  listening: [
    ["제 직장 동료는 회의에서는 거의 말을 안 하지만, 나중에 우리 모두가 놓친 걸 전부 정리한 메일을 보내는 그런 사람이에요.", "My coworker is the kind of person who hardly says a word in meetings but later sends an email listing everything we all missed."],
    ["그녀는 처음에는 좀 거만한 인상을 주지만, 알고 보면 그냥 사람들 앞에서 긴장하는 거예요.", "She comes across as a little arrogant at first, but once you get to know her, you realize she's just nervous around people."],
    ["제 형은 인내심이 너무 많아서, 아버지에게 스마트폰 쓰는 법을 한 번도 한숨 쉬지 않고 처음부터 끝까지 가르쳐 드렸어요.", "My brother is so patient that he taught our dad how to use a smartphone from start to finish without sighing even once."],
    ["제가 제 할머니에게서 가장 존경하는 점은 일흔다섯에도 새로운 걸 시작하는 걸 전혀 두려워하지 않으시는 모습이에요.", "What I admire most about my grandma is the way she's never afraid to start something new, even at seventy-five."],
    ["제 친구 태호는 웃음소리가 건물 반대편에서도 들리는데, 도서관에서 두 번이나 쫓겨났어요.", "My friend Taeho, whose laugh you can hear from the other side of the building, has been thrown out of the library twice."],
  ],
  conversation: [
    ["Who in your family are you most like, and in what way?", "I'm definitely most like my grandfather. He was the kind of person who had to take things apart to see how they worked, and I'm exactly the same. I've ruined two radios and a toaster that way."],
    ["Describe a coworker or classmate you enjoy spending time with.", "That would be Yuna, who sits next to me. She comes across as quiet, but once you get to know her, she's hilarious. She does impressions of our printer, and I laugh every single time she does it."],
    ["Tell me about a teacher you still remember.", "I still remember my fourth-grade teacher, Mr. Kang. He was so enthusiastic about science that he once brought a telescope to school at night. I didn't become a scientist, but I still look for Saturn because of him."],
    ["What does your best friend look like?", "He's tall and thin, with curly hair that he's given up trying to control. He always wears the same green jacket, no matter the season, so it's really easy to spot him in a crowd."],
    ["What qualities do you look for in a friend?", "Honesty comes first for me. I like people who'll tell me when I'm wrong, even if it's awkward. A friend of mine once told me that my business idea was terrible, and she saved me a lot of money."],
    ["Tell me about someone whose first impression turned out to be wrong.", "When I first met my husband, I thought he was rude because he barely looked at me. It turned out he'd forgotten his contact lenses and couldn't see my face. We still joke about it every anniversary."],
    ["Who do you go to when you need advice, and why?", "I usually call my older sister. What I appreciate is the way she asks questions instead of telling me what to do. By the end of the call, I've normally figured out the answer by myself."],
    ["Describe a neighbor or someone you see often but don't know well.", "There's a woman in my building who walks three huge dogs at six every morning. She's tiny, so it looks like they're walking her. We've never had a real conversation, but we always wave to each other."],
    ["How would your family describe you?", "They'd probably say that I'm stubborn but dependable. My mom loves to tell people how I refused to ride with training wheels when I was five. I fell about twenty times, but I learned in one afternoon."],
    ["Describe a person you found difficult to deal with, without giving a name.", "I used to work with someone who took credit for other people's ideas. He was so charming in front of the bosses that nobody believed us at first. Eventually, I started putting everything in writing, and the problem stopped."],
  ],
  speaking: [
    [
      "Tell me about someone you admire. What is this person like, and what has he or she done that made you feel that way?",
      "The person I admire most is my aunt Sunhee, whose life hasn't been easy at all. She's in her early sixties, quite short, with silver hair that she refuses to dye, and she's always in a hurry. She comes across as a bit tough, because she says exactly what she thinks. But once you get to know her, you realize she's the kind of person who notices when you haven't eaten. Let me give you an example. When I was nineteen, I failed my college entrance exam, and I didn't leave my room for a week. Everybody kept telling me it would be okay. My aunt just showed up, handed me an apron, and said, \"I need help at the restaurant.\" I washed dishes there for a month, and she never once mentioned the exam. By the end of it, I was ready to try again. What I admire most about her is the way she helps people without making them feel small. She still runs that restaurant today, and I go there every other Sunday. I'm a teacher now, and when a student is struggling, I always ask myself what my aunt would do.",
    ],
    [
      "Describe a close friend of yours. How did you become friends, and how has your friendship changed over the years?",
      "My closest friend is a guy named Junho, who I've known since we were twelve. He's big and loud, with a laugh that makes people turn around in restaurants, and he's so optimistic that it's sometimes annoying. We didn't like each other at first. He sat behind me in class and kept kicking my chair. Then one day, I forgot my lunch, and he pushed half of his across the desk without saying anything. After that, we were always together. We'd ride our bikes to the reservoir after school and stay there until dark. Our friendship went through a rough patch in our twenties, when he moved to Vancouver. We hardly talked for almost two years, and I honestly thought it was over. But when my mother was in the hospital, he called me every single night, even though it was the middle of his workday. These days, we only see each other about once a year, but it doesn't matter. We pick up right where we left off. He's getting married in October, and I've been working on my speech for weeks. I'm definitely going to mention the chair.",
    ],
  ],
  mistakes: [
    ["She's the kind of person who always help other people.", "She's the kind of person who always helps other people.", "who가 가리키는 person이 단수라서 동사에 -s를 붙여요."],
    ["My brother resembles with my father more than I do.", "My brother resembles my father more than I do.", "resemble은 전치사 없이 바로 목적어를 써요."],
    ["I have a friend who his father is a firefighter.", "I have a friend whose father is a firefighter.", "'그 친구의 아버지'처럼 소유를 나타낼 때는 who his가 아니라 whose를 써요."],
    ["He is such patient that he never raises his voice.", "He is so patient that he never raises his voice.", "형용사만 있을 때는 so ... that을 써요. such는 뒤에 명사가 와야 해요."],
    ["We have very different personalities, but we get along well each other.", "We have very different personalities, but we get along well with each other.", "'~와 잘 지내다'는 get along with예요. with를 빠뜨리지 않아요."],
    ["He's a tall man with a curly hair and thick glasses.", "He's a tall man with curly hair and thick glasses.", "머리카락 전체를 말할 때 hair는 셀 수 없어서 a를 붙이지 않아요."],
    ["She is very talkative and has many humors.", "She is very talkative and has a great sense of humor.", "'유머가 많다'는 have a great sense of humor라고 해요."],
    ["My uncle, that lives in Daegu, visits us every fall.", "My uncle, who lives in Daegu, visits us every fall.", "쉼표로 덧붙이는 관계절에는 that을 쓸 수 없어요. 사람이면 who를 써요."],
  ],
  challenge: {
    translate: [
      ["우리 할머니는 한 번도 만난 적 없는 배달 기사님에게도 물 한 잔을 권하는 그런 사람이어서, 동네 사람들이 모두 할머니를 알았어요.", "My grandmother was the kind of person who would offer a glass of water even to a delivery driver she'd never met, so everyone in the neighborhood knew her."],
      ["제 상사는 처음에는 무서운 인상을 주지만, 알고 보면 누군가 아플 때 직접 죽을 끓여다 주는 사람이에요.", "My boss comes across as intimidating at first, but once you get to know him, he's someone who'll make porridge and bring it to you when you're sick."],
      ["제 친구는 너무 솔직해서, 제가 새 머리 스타일이 어떠냐고 물었을 때 웃으면서 다행히 머리는 언제나 다시 자란다고 말했어요.", "My friend is so honest that when I asked her about my new haircut, she smiled and told me that, luckily, hair always grows back."],
      ["제가 제 동료에게서 가장 존경하는 점은 문제가 생겼을 때 누구의 잘못인지 묻지 않고 바로 해결책을 찾는 모습이에요.", "What I admire most about my colleague is the way she looks for a solution right away when there's a problem, without asking whose fault it is."],
      ["제 대학 친구 지훈은 부모님이 그가 변호사가 되기를 바라셨는데, 서른 살에 일을 그만두고 지금은 작은 산골 마을에서 가구를 만들어요.", "My college friend Jihoon, whose parents wanted him to be a lawyer, quit his job at thirty and now makes furniture in a small mountain village."],
    ],
    converse: [
      ["Tell me about a person who changed the way you think. Who was it, what was he or she like, and what do you do differently because of that person?", "It was my first manager, Ms. Oh. She was a small woman in her fifties, always perfectly dressed, and she came across as really strict. In my second month, I sent a client the wrong price list, and I was sure she'd yell at me. Instead, she asked, \"What will you check next time?\" and then told me about a much bigger mistake she'd made at my age. That completely changed how I think about failure. I lead a small team now, and when something goes wrong, I ask that exact same question before I say anything else."],
      ["Compare two people in your family. How are they different, how do they get along, and which one are you closer to?", "My parents couldn't be more different. My dad is so careful that he checks the gas valve three times before we leave the house. My mom, on the other hand, is the kind of person who books a flight first and tells you about it later. You'd think they'd fight all the time, but they balance each other out. He makes sure we have insurance, and she makes sure we have fun. I'm probably a little closer to my mom, because we both talk a lot. But when I have a real problem, I always call my dad first."],
    ],
  },
  homework: [
    "D01을 100초 동안 녹음하기 (성격 형용사마다 증거가 되는 행동을 하나씩 붙이기)",
    "가족 세 명을 the kind of person who로 소개하기",
    "녹음에서 who 뒤의 동사에 -s가 맞게 붙었는지 확인하기",
    "첫인상과 실제가 달랐던 사람 이야기를 여섯 문장으로 말하기",
  ],
};

export default lesson;
