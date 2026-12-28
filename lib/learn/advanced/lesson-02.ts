import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Controlling time frames",
  titleKo: "시제를 자유롭게 넘나들기",
  objective: "Move between the past, the present and the future in one answer without losing control of tense.",
  objectiveKo: "한 답변 안에서 과거, 현재, 미래를 정확하게 오가며 말한다.",
  grammarNote:
    "이 패턴들은 듣는 사람에게 '이제 시간이 바뀐다'고 알려 주는 표지판이에요. Back when은 과거를 열고, ever since는 과거와 현재를 잇고, by the time은 두 과거의 순서를 보여 주고, If everything goes as planned는 미래를 열어요. 한국인 학습자는 과거로 시작했다가 이야기 중간에 현재형으로 돌아오는 실수가 아주 많아요. 시간 표지판을 말한 뒤에는 그 구간이 끝날 때까지 같은 시제를 지켜야 해요. 시제가 흔들리지 않고 세 시간대를 모두 다루는 것은 IH와 AL을 가르는 핵심 기준이에요.",
  board: [
    {
      pattern: "Back when [...], I [...].",
      ko: "제가 부산에서 일하던 시절에는, 거의 매일 저녁 바닷가를 따라 걸어서 집에 갔어요.",
      en: "Back when I worked in Busan, I walked home along the beach almost every evening.",
    },
    {
      pattern: "Ever since [...], I've been [...].",
      ko: "무릎을 다친 이후로 줄곧, 저는 달리기 대신 수영을 하고 있어요.",
      en: "Ever since I hurt my knee, I've been swimming instead of going for runs.",
    },
    {
      pattern: "By the time [...], [...] had already [...].",
      ko: "제가 공항에 도착했을 때쯤에는, 탑승이 이미 끝나 있었어요.",
      en: "By the time I got to the airport, they had already finished boarding.",
    },
    {
      pattern: "These days, I'm [...], but [...].",
      ko: "요즘 저는 기타를 배우고 있는데, 아직 노래 한 곡을 끝까지 치지는 못해요.",
      en: "These days, I'm learning the guitar, but I still can't play a whole song.",
    },
    {
      pattern: "If everything goes as planned, I'll [...].",
      ko: "모든 게 계획대로 되면, 저는 내년 봄에 제 작은 가게를 열 거예요.",
      en: "If everything goes as planned, I'll open a small shop of my own next spring.",
    },
  ],
  build: [
    "I started learning Spanish in college.",
    "I started learning Spanish in college, and I've been studying it on and off ever since.",
    "I started learning Spanish in college, and I've been studying it on and off ever since, so if everything goes as planned, I'll spend next summer in Madrid.",
  ],
  change: [
    ["제가 대학교 신입생이던 시절에는, 다른 학생 세 명과 작은 아파트를 같이 썼어요.", "Back when I was a freshman, I shared a tiny apartment with three other students."],
    ["우리 아이들이 어렸던 시절에는, 저는 하룻밤도 푹 잔 적이 거의 없었어요.", "Back when my kids were little, I hardly ever got a full night's sleep."],
    ["직장을 옮긴 이후로 줄곧, 저는 매일 밤 열한 시 전에 잠자리에 들고 있어요.", "Ever since I changed jobs, I've been going to bed before eleven every night."],
    ["그 다큐멘터리를 본 이후로 줄곧, 저는 고기를 덜 먹으려고 노력하고 있어요.", "Ever since I saw that documentary, I've been trying to eat less meat."],
    ["우리가 영화관을 찾았을 때쯤에는, 영화가 이미 시작한 뒤였어요.", "By the time we found the theater, the movie had already started without us."],
    ["제가 엄마에게 전화했을 때쯤에는, 언니가 이미 그 소식을 전한 뒤였어요.", "By the time I called my mom, my sister had already told her the news."],
    ["요즘 저는 집에서 일하고 있지만, 사람들과 점심 먹던 게 그리워요.", "These days, I'm working from home, but I miss having lunch with people."],
    ["요즘 저는 차를 사려고 저축하고 있지만, 생각보다 오래 걸리고 있어요.", "These days, I'm saving up for a car, but it's taking longer than I thought."],
    ["모든 게 계획대로 되면, 저는 올해 말까지 석사 학위를 마칠 거예요.", "If everything goes as planned, I'll finish my master's degree by the end of this year."],
    ["모든 게 계획대로 되면, 저는 크리스마스 전에 새 아파트로 이사할 거예요.", "If everything goes as planned, I'll move into my new apartment before Christmas."],
  ],
  translate: [
    ["제가 고등학교에 다니던 시절에는, 해가 뜨기 전에 버스를 탔어요.", "Back when I was in high school, I caught the bus before the sun came up."],
    ["강아지를 입양한 이후로 줄곧, 저는 전보다 훨씬 더 일찍 일어나고 있어요.", "Ever since I adopted a puppy, I've been getting up a lot earlier than before."],
    ["의사가 저를 불렀을 때쯤에는, 저는 이미 한 시간 넘게 기다린 상태였어요.", "By the time the doctor called me in, I had already waited for over an hour."],
    ["요즘 저는 저녁마다 산책을 하고 있지만, 비가 오면 그냥 집에 있어요.", "These days, I'm taking a walk every evening, but I just stay home when it rains."],
    ["모든 게 계획대로 되면, 저는 이번 가을에 첫 마라톤을 뛸 거예요.", "If everything goes as planned, I'll run my very first marathon this fall."],
    ["스마트폰이 없던 시절에는, 저는 친한 친구들의 전화번호를 다 외우고 있었어요.", "Back when there were no smartphones, I knew all my close friends' numbers by heart."],
    ["제가 혼자 살던 시절에는, 일주일에 적어도 네 번은 배달 음식을 시켰어요.", "Back when I lived alone, I ordered delivery food at least four times a week."],
    ["은퇴하신 이후로 줄곧, 아버지는 동네 복지관에서 서예를 배우고 계세요.", "Ever since he retired, my father has been learning calligraphy at the community center."],
    ["우리가 이 집으로 이사 온 이후로 줄곧, 이웃들은 우리에게 정말 친절하게 대해 주고 있어요.", "Ever since we moved into this house, our neighbors have been incredibly kind to us."],
    ["제가 표를 사려고 했을 때쯤에는, 제일 좋은 좌석은 이미 다 팔린 뒤였어요.", "By the time I tried to buy tickets, the best seats had already sold out."],
    ["손님들이 도착했을 때쯤에는, 우리는 이미 집 전체를 청소해 놓은 상태였어요.", "By the time the guests arrived, we had already cleaned the entire house."],
    ["요즘 저는 새로운 프로젝트를 이끌고 있지만, 아직도 회의 전에는 긴장돼요.", "These days, I'm leading a new project, but I still get nervous before meetings."],
    ["요즘 제 동생은 면접을 준비하고 있지만, 주말에는 꼭 하루를 쉬어요.", "These days, my brother is preparing for job interviews, but he always takes one day off on weekends."],
    ["모든 게 계획대로 되면, 저는 9월에 부모님을 모시고 제주도에 갈 거예요.", "If everything goes as planned, I'll take my parents to Jeju Island in September."],
    ["모든 게 계획대로 되면, 우리는 앞으로 5년 안에 대출을 다 갚을 거예요.", "If everything goes as planned, we'll pay off our loan within the next five years."],
  ],
  listening: [
    ["제가 신입 사원이던 시절에는 질문하는 게 너무 무서워서, 답을 찾느라 몇 시간씩 허비했어요.", "Back when I was new at the company, I was so scared to ask questions that I wasted hours looking for answers."],
    ["언니가 지방으로 이사한 이후로 줄곧, 우리는 번갈아 가며 서로를 찾아가고 있어서 적어도 한 달에 한 번은 만나요.", "Ever since my sister moved to the countryside, we've been taking turns visiting each other, so we meet at least once a month."],
    ["수리 기사님이 드디어 오셨을 때쯤에는, 제가 이미 인터넷으로 방법을 찾아서 직접 세탁기를 고친 뒤였어요.", "By the time the repairman finally showed up, I had already looked it up online and fixed the washing machine myself."],
    ["요즘 저는 일주일에 사흘만 사무실에 가고 있는데, 솔직히 말하면 언젠가는 완전히 재택근무를 하고 싶어요.", "These days, I'm going into the office just three days a week, but honestly, I'd like to work from home full time someday."],
    ["모든 게 계획대로 되면 우리는 6월에 결혼할 건데, 아직 결혼식장도 예약하지 못했어요.", "If everything goes as planned, we'll get married in June, but we haven't even booked a wedding hall yet."],
  ],
  conversation: [
    ["What were your weekends like when you were a student?", "Back when I was in college, I worked at a movie theater on weekends, so I hardly ever saw daylight. I was always tired, but I got to watch new films for free, and I made some great friends there."],
    ["Is there something you started a few years ago that you're still doing now?", "Yes, I started keeping a one-line diary about four years ago. I write a single sentence every night before bed, and I've only missed a handful of days. It's fun to look back at what I was worried about."],
    ["Tell me about a time you arrived too late for something.", "Last fall, I tried to go to a famous bakery in Daejeon. By the time I got there, they had already sold everything except plain toast. I bought it anyway, and it was actually delicious."],
    ["What is keeping you busy these days?", "These days, I'm helping my brother set up his online store. I take the pictures, and he handles the orders. It eats up most of my evenings, but it's been going better than either of us expected."],
    ["What are you hoping to do in the next year or two?", "If everything goes as planned, I'll transfer to our Singapore office next year. I've already had one interview, and I'm waiting to hear back. In the meantime, I've been working on my English every morning."],
    ["How long have you known your closest friend, and how did you meet?", "I've known Jiwon for almost fifteen years. We met on the first day of middle school because we'd both gotten lost looking for the gym. We live in different cities now, but we still talk every week."],
    ["What was your life like five years ago compared with now?", "Five years ago, I was single, living in a studio, and eating instant noodles most nights. Now I'm married, and we've got a baby on the way. I have less free time, but I'm a lot happier."],
    ["What have you been trying to get better at recently?", "I've been trying to get better at saying no. I used to accept every request at work, and I ended up doing other people's jobs. Last week, I politely turned something down for the first time, and nothing bad happened."],
    ["What did you do last night, and what are your plans for tonight?", "Last night, I met an old coworker for dinner, and we stayed until the restaurant closed. Tonight, I'm staying in. I'm going to do some laundry, and then I'll probably finish the series I've been watching."],
    ["Is there a plan you had to give up or delay? What happened to it?", "I was going to study in Canada after graduation, but my father got sick, so I stayed home. He's completely fine now. I haven't given up on the idea, and I'm thinking of going for a shorter program next year."],
  ],
  speaking: [
    [
      "Tell me about something you've been learning or practicing for a while. How did you start, how is it going now, and where do you hope it will take you?",
      "I've been learning to swim for about two years now, and it's changed my life more than I expected. Back when I was a kid, I fell into a river on a family trip, and after that, I was terrified of water. I didn't go near a pool for almost twenty years. Then, two summers ago, my niece asked me to get in the water with her, and I had to make up some silly excuse. I felt so embarrassed that I signed up for a class the very next day. The first month was rough. By the time everyone else had learned to float, I was still holding on to the wall. But my instructor was incredibly patient, and little by little, I started to relax. These days, I'm swimming three mornings a week before work, and I can do twenty laps without stopping. I still get nervous in deep water, but it doesn't control me anymore. If everything goes as planned, I'll take my niece to the beach in Yangyang this summer, and this time, I'll be the first one in.",
    ],
    [
      "Describe how your work or studies have changed over time. What was it like at first, what is it like now, and what do you think will happen next?",
      "I'm a graphic designer, and my work has changed quite a bit over the last eight years. When I first started, I was at a small printing company, and I mostly made flyers and menus. I worked long hours, and I didn't have much say in anything. My boss would hand me a sketch, and I'd just copy it. Then the company closed, which was scary at the time, but it pushed me to go freelance. Ever since then, I've been working mainly on websites and apps, and I choose my own projects. At the moment, for example, I'm redesigning an app for a chain of flower shops, and I talk with the owner directly almost every day. I love that part. The downside is that my income goes up and down, so I've had to learn to save. As for the future, I think a lot of the simple work will be done by software, so I've been taking classes on how to run user interviews. If things work out, I'll have a small team of my own in a couple of years.",
    ],
  ],
  mistakes: [
    ["When I got to the station, I realized that I leave my bag on the bus.", "When I got to the station, I realized that I had left my bag on the bus.", "깨달은 시점보다 가방을 두고 온 일이 먼저예요. 과거보다 앞선 일은 had + 과거분사로 말해요."],
    ["Ever since I moved here, I go to the same gym.", "Ever since I moved here, I've been going to the same gym.", "ever since는 과거부터 지금까지를 말하기 때문에 현재형이 아니라 현재완료(진행)를 써요."],
    ["If everything will go as planned, I'll graduate in February.", "If everything goes as planned, I'll graduate in February.", "미래의 일이라도 if절 안에서는 will 대신 현재형을 써요."],
    ["I have visited my grandparents last weekend with my brother.", "I visited my grandparents last weekend with my brother.", "last weekend처럼 끝난 시점을 말하면 현재완료가 아니라 과거형을 써요."],
    ["By the time I woke up, my wife has already left for work.", "By the time I woke up, my wife had already left for work.", "내가 일어난 과거 시점보다 먼저 끝난 일이므로 has가 아니라 had를 써요."],
    ["Then he opened the door and tells me that the meeting was over.", "Then he opened the door and told me that the meeting was over.", "과거 이야기 중간에 현재형으로 바뀌었어요. 이야기가 끝날 때까지 과거형을 지켜요."],
    ["I'm knowing her since elementary school.", "I've known her since elementary school.", "know는 진행형으로 쓰지 않아요. since와 함께 '계속 알고 지냈다'는 have known이에요."],
    ["I'm looking forward to start my new job next month.", "I'm looking forward to starting my new job next month.", "look forward to의 to는 전치사라서 뒤에 동사원형이 아니라 -ing를 써요."],
  ],
  challenge: {
    translate: [
      ["제가 첫 직장에 다니던 시절에는 매일 밤 열 시까지 일했지만, 직장을 옮긴 이후로는 줄곧 가족과 함께 저녁을 먹고 있어요.", "Back when I was at my first company, I worked until ten every night, but ever since I changed jobs, I've been having dinner with my family."],
      ["우리가 산 정상에 도착했을 때쯤에는 해가 이미 진 뒤였고, 우리 중 아무도 손전등을 가져오지 않았다는 걸 깨달았어요.", "By the time we reached the top of the mountain, the sun had already set, and we realized that none of us had brought a flashlight."],
      ["요즘 저는 온라인으로 요리 수업을 듣고 있는데, 모든 게 계획대로 되면 내년 이맘때쯤에는 작은 식당에서 일하고 있을 거예요.", "These days, I'm taking cooking classes online, and if everything goes as planned, I'll be working in a small restaurant by this time next year."],
      ["저는 어렸을 때 책 읽기를 싫어했지만, 형이 추리 소설 한 권을 준 이후로 줄곧 한 달에 적어도 두 권씩 읽고 있어요.", "I hated reading as a child, but ever since my brother gave me a mystery novel, I've been reading at least two books a month."],
      ["제가 드디어 용기를 내서 지원했을 때쯤에는 그 자리가 이미 찼지만, 두 달 뒤에 회사에서 전화해서 다른 일자리를 제안했어요.", "By the time I finally got up the courage to apply, the position had already been filled, but two months later, the company called and offered me another job."],
    ],
    converse: [
      ["Think about a habit you have now. When did it begin, how has it changed over the years, and do you think you'll keep it up?", "I have a habit of writing letters by hand. It began when I was in the military, because we couldn't use our phones much, so I wrote to my mother every Sunday. After I got out, I stopped for a while. Then, a few years ago, I found all of those letters in a box in her closet, and I realized how much they'd meant to her. Ever since then, I've been writing her one on her birthday, and I send short cards to friends too. I'm sure I'll keep it up, because nobody ever throws a letter away."],
      ["Tell me about an important decision you made in the past. What was going on at the time, how does it affect your life today, and would you make the same choice again?", "About six years ago, I decided to leave Seoul and move to Gangneung. I was working at an advertising agency back then, and I was so exhausted that I'd started forgetting people's names. A friend had just opened a guesthouse there, and she needed help. Today, I run the place with her, and I walk on the beach before breakfast. I earn less, but I sleep well, and I know my neighbors. If I had to choose again, I'd do exactly the same thing, except I'd probably do it a couple of years sooner."],
    ],
  },
  homework: [
    "D01을 100초 동안 녹음하기 (과거, 현재, 미래 구간을 모두 넣기)",
    "녹음을 듣고 동사만 받아 적은 뒤, 시제가 흔들린 곳에 밑줄 긋기",
    "Ever since로 시작하는 내 이야기 다섯 문장 말하기",
    "어제 있었던 일을 2분 동안 과거형만 써서 이야기하기",
  ],
};

export default lesson;
