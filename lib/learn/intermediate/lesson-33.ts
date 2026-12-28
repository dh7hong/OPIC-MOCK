import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Individual correction clinic",
  titleKo: "개인별 오류 교정",
  objective: "Find and fix the grammar mistakes that Korean speakers repeat most often.",
  objectiveKo: "한국어 화자가 가장 자주 반복하는 문법 실수를 찾아서 스스로 고친다.",
  grammarNote:
    "이번 수업에서는 새 표현보다 정확성에 집중해요. 지금까지 계속되는 일은 I've + 과거분사로 말하고, 기간에는 for, 시작점에는 since를 써요. last year나 yesterday처럼 끝난 시간이 나오면 현재완료 대신 과거형을 쓰세요. enjoy 뒤에는 -ing가, 목적을 말할 때는 to + 동사원형이 와요. a lot of 뒤의 셀 수 있는 명사에는 -s를 붙이고, who 뒤의 동사도 복수에 맞춰요. 한국어에는 관사와 복수형이 없어서 이런 부분을 빠뜨리기 쉬워요. 실수를 말하면서 바로 고칠 수 있으면 듣는 사람이 훨씬 편하게 이해하고, IM3-IH에 필요한 안정적인 문장 조절 능력을 보여 줄 수 있어요.",
  board: [
    {
      pattern: "I've [...] for [...].",
      ko: "저는 같은 안경을 4년 동안 썼어요. 지금도 쓰고 있고요.",
      en: "I've worn the same glasses for four years, and I still wear them.",
    },
    {
      pattern: "I enjoy [...]-ing [...] with [...].",
      ko: "저는 주말에 이웃들과 배드민턴 치는 걸 즐겨요.",
      en: "I enjoy playing badminton with my neighbors on weekends.",
    },
    {
      pattern: "I went to [...] to [...].",
      ko: "저는 여권을 갱신하러 시청에 갔어요.",
      en: "I went to city hall to renew my passport.",
    },
    {
      pattern: "There are a lot of [...] who [...].",
      ko: "저희 회사에는 자전거로 출근하는 사람들이 많아요.",
      en: "There are a lot of people at my company who bike to work.",
    },
    {
      pattern: "[...] is [...] than mine.",
      ko: "제 여동생의 아파트는 제 아파트보다 더 넓어요.",
      en: "My younger sister's apartment is bigger than mine.",
    },
  ],
  build: [
    "I enjoy cooking with my son.",
    "I enjoy cooking with my son because his pasta is better than mine.",
    "I enjoy cooking with my son because his pasta is better than mine, and we've cooked together every Sunday for two years.",
  ],
  change: [
    ["저는 이 치과에 10년 동안 다녔고, 지금도 다녀요.", "I've gone to this dentist for ten years, and I still do."],
    ["저는 이 차를 6개월밖에 안 탔는데, 벌써 두 번이나 고장 났어요.", "I've had this car for only six months, but it's already broken down twice."],
    ["저는 삼촌과 낚시하는 걸 즐겨요. 삼촌이 재미있는 이야기를 해 주시거든요.", "I enjoy going fishing with my uncle because he tells funny stories."],
    ["저는 딸과 만화책 읽는 걸 즐겨요.", "I enjoy reading comic books with my daughter."],
    ["저는 소포를 부치러 우체국에 갔어요.", "I went to the post office to send a package."],
    ["저는 친구의 새 가게를 보러 대전에 갔어요.", "I went to Daejeon to see my friend's new shop."],
    ["저희 수업에는 아이가 있는 학생들이 많아요.", "There are a lot of students in my class who have children."],
    ["저희 건물에는 고양이를 키우는 사람들이 많아요.", "There are a lot of people in my building who have cats."],
    ["제 동료의 책상은 항상 제 책상보다 더 깨끗해요.", "My coworker's desk is always cleaner than mine."],
    ["제 남편의 출근길은 제 출근길보다 훨씬 더 짧아요.", "My husband's commute is much shorter than mine."],
  ],
  translate: [
    ["저는 가장 친한 친구를 20년 동안 알아 왔어요.", "I've known my best friend for twenty years."],
    ["저는 점심을 먹고 나서 동료들과 산책하는 걸 즐겨요.", "I enjoy taking a walk with my coworkers after lunch."],
    ["저는 아기에게 줄 선물을 사러 백화점에 갔어요.", "I went to the department store to buy a gift for a baby."],
    ["저희 동네에는 혼자 사는 노인들이 많아요.", "There are a lot of older people in my area who live alone."],
    ["제 형의 영어는 제 영어보다 더 나아요. 형은 해외에서 공부했거든요.", "My older brother's English is better than mine because he studied abroad."],
    ["저는 같은 은행을 15년 동안 이용해 왔어요.", "I've used the same bank for fifteen years."],
    ["저는 이 감기를 거의 2주 동안 앓고 있어요.", "I've had this cold for almost two weeks."],
    ["저는 룸메이트와 요리 프로그램 보는 걸 즐겨요.", "I enjoy watching cooking shows with my roommate."],
    ["저는 온라인에서 다른 나라 사람들과 체스 두는 걸 즐겨요.", "I enjoy playing chess online with people from other countries."],
    ["저는 어제 눈 검사를 받으러 병원에 갔어요.", "I went to the clinic yesterday to get my eyes checked."],
    ["저는 부모님의 이사를 도우러 전주에 갔어요.", "I went to Jeonju to help my parents move."],
    ["제 헬스장에는 새벽 5시에 운동하는 사람들이 많아요.", "There are a lot of people at my gym who work out at five in the morning."],
    ["한국에는 영어로 말하는 걸 무서워하는 어른들이 많아요.", "There are a lot of adults in Korea who are afraid of speaking English."],
    ["제 이웃의 텃밭은 제 텃밭보다 더 작지만, 더 예뻐요.", "My neighbor's garden is smaller than mine, but it's prettier."],
    ["제 아내의 휴대폰은 제 것보다 더 오래됐지만, 여전히 잘 작동해요.", "My wife's phone is older than mine, but it still works well."],
  ],
  listening: [
    ["저는 이 회사에서 3년 동안 일했는데, 아직도 회의 시간에 긴장해요.", "I've worked at this company for three years, but I still get nervous in meetings."],
    ["저는 비 오는 오후에 손주들과 빵 굽는 걸 즐겨요.", "I enjoy baking bread with my grandchildren on rainy afternoons."],
    ["저는 지난 화요일에 책 두 권을 반납하러 도서관에 갔는데, 문이 닫혀 있었어요.", "I went to the library last Tuesday to return two books, but it was closed."],
    ["제 직장에는 매일 점심을 싸 오는 젊은 사람들이 많아요.", "There are a lot of young people at my workplace who bring their lunch every day."],
    ["제 사촌의 차는 제 차보다 더 새것이지만, 제 차가 기름을 덜 써요.", "My cousin's car is newer than mine, but my car uses less gas."],
  ],
  conversation: [
    ["How long have you had your current hobby?", "I've done yoga for about a year and a half. I started because my shoulders hurt, and I go every Monday and Thursday. I still can't touch my toes, but my back feels much better."],
    ["Who do you like to exercise with?", "I enjoy playing table tennis with my father. He's sixty-eight, but he still beats me most of the time. We play at a community center near his house, and the loser buys lunch."],
    ["Where did you go last weekend, and why?", "I went to a furniture store in Goyang to look for a bookshelf. I didn't find one I liked, but I bought two cushions. The store was so big that I got lost."],
    ["What kind of people live in your apartment building?", "There are a lot of young couples who have babies, so the elevator is always full of strollers. There are also a few college students on the first floor, and they're surprisingly quiet."],
    ["Who has a more interesting job, you or one of your friends?", "My friend Jisoo's job is definitely more interesting than mine. She trains guide dogs, so she's always outside. I work in an accounting office, and the only animal I see is the fish by the front desk."],
    ["When did you last go to the hospital, and what was it for?", "I went to the hospital two weeks ago to get a flu shot. It only took ten minutes because I'd made an appointment. My arm was sore for a day, but I was fine."],
    ["How long have you lived in your current home?", "I've lived here for almost five years. We moved in when my wife got a job in Changwon. The rent was cheap at first, and we liked the neighbors, so we decided to stay."],
    ["What do you enjoy doing with your family on weekends?", "I enjoy making dumplings with my mother and my aunts. We talk the whole time, so it usually takes three hours. My dumplings are ugly, but everybody says they taste good."],
    ["How is your best friend's personality different from yours?", "My best friend is more outgoing than I am. He talks to strangers on the bus, and I just look at my phone. We're a good match because he does the talking and I do the planning."],
    ["Are many people around you learning a new language?", "Yes, there are a lot of people at my office who study before work. One of them has been learning Spanish for two years, and she practices with me at lunch. I only know how to say hello."],
  ],
  speaking: [
    [
      "Tell me about something you have done for a long time. When did you start, and why do you still do it?",
      "I've played the guitar for about eleven years. I started when I was a university student because my roommate had an old guitar, and he let me use it whenever he was out. At first, my fingers hurt a lot, and I could only play one song. I practiced that song so many times that our neighbor asked me to learn a new one. After I graduated, I went to a small music store in Bucheon to buy my own guitar, and I still have it. Now I enjoy playing with two coworkers. We meet every other Friday in a practice room that costs ten thousand won an hour. One of them plays much better than I do, so I learn a lot from him. Last winter, we played at our company's year-end party, and people actually danced. I still do it because it helps me forget about work.",
    ],
    [
      "Compare yourself with a brother, a sister or a close friend. How are you similar, and how are you different?",
      "I have a brother who is two years older than me, and people often think we're twins because we look so similar. We both have curly hair and big ears, and we both love spicy food. However, our personalities are very different. My brother's room was always cleaner than mine when we were kids, and he still puts his books in order by color. I'm messy, but I'm more relaxed than he is. For example, we went to Vietnam together last year, and he made a plan for every single hour. I just wanted to sit on the beach and drink coconut juice. We argued a little on the first day, so we made a deal. He planned the mornings, and I got the afternoons. It worked really well. I've known him for thirty-one years, and I enjoy traveling with him more than with anyone else.",
    ],
  ],
  mistakes: [
    ["I have met my old boss yesterday.", "I met my old boss yesterday.", "yesterday처럼 끝난 시간이 있으면 현재완료가 아니라 과거형을 써요."],
    ["I've studied English since three years.", "I've studied English for three years.", "기간에는 for, 시작한 때에는 since를 써요."],
    ["I enjoy to swim with my kids in summer.", "I enjoy swimming with my kids in summer.", "enjoy 뒤에는 to부정사가 아니라 -ing를 써요."],
    ["I went to the bank for open an account.", "I went to the bank to open an account.", "목적을 말할 때는 for가 아니라 to + 동사원형을 써요."],
    ["There are a lot of tourist who visit this street.", "There are a lot of tourists who visit this street.", "a lot of 뒤에 셀 수 있는 명사가 오면 복수형으로 써요."],
    ["She is nurse at a children's hospital.", "She is a nurse at a children's hospital.", "직업을 말할 때 단수 명사 앞에는 a나 an이 필요해요."],
    ["My sister's bag is more expensive than me.", "My sister's bag is more expensive than mine.", "가방끼리 비교하는 것이므로 me가 아니라 mine이라고 해요."],
    ["I live in this apartment since 2019.", "I've lived in this apartment since 2019.", "과거에 시작해서 지금도 계속되는 일은 현재완료로 말해요."],
  ],
  challenge: {
    translate: [
      ["저는 이 동네에 7년 동안 살았지만, 위층에 사는 사람들을 만난 적은 한 번도 없어요.", "I've lived in this neighborhood for seven years, but I've never met the people who live upstairs."],
      ["저는 대학 친구들과 캠핑 가는 걸 즐겨요. 모두가 각자 다른 음식을 가져와서 함께 나눠 먹거든요.", "I enjoy going camping with my college friends because everyone brings a different kind of food and we share it."],
      ["저는 지난주에 새 휴대폰을 사러 가게에 갔는데, 너무 비싸서 그냥 제 것을 고쳤어요.", "I went to the store last week to buy a new phone, but it was too expensive, so I just fixed mine."],
      ["저희 회사에는 재택근무를 하고 싶어 하지만 상사에게 물어보기를 무서워하는 사람들이 많아요.", "There are a lot of people at my company who want to work from home but are afraid to ask their boss."],
      ["제 친구의 직장은 제 직장보다 스트레스가 더 많지만, 그 친구는 휴가를 더 길게 받고 더 많이 여행해요.", "My friend's job is more stressful than mine, but she gets longer vacations and travels more."],
    ],
    converse: [
      ["How long have you known your oldest friend? How did you meet, and what do you enjoy doing together now?", "I've known my friend Hyejin for twenty-four years. We met in first grade because we shared a desk, and she gave me half of her eraser on the first day. Now she lives in Ulsan, so I only see her four or five times a year. When we meet, we enjoy visiting old markets and eating street food. Last month, I went to Ulsan to celebrate her new job, and we talked until two in the morning."],
      ["Where did you go the last time you needed help with something? Why did you go there, and how did it turn out?", "I went to a repair shop near my office to fix my laptop. The screen went black the night before, and I had a report to finish. There were a lot of people who were waiting, so I had to stand for about forty minutes. The repairman said the battery was the problem, and he changed it right away. It cost sixty thousand won, which was cheaper than I expected. I finished my report that afternoon."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고, for와 since를 맞게 썼는지 확인하기",
    "모의고사 A의 녹음을 다시 듣고 자주 하는 실수 다섯 개 적기",
    "그 다섯 문장을 고쳐서 각각 세 번씩 소리 내어 말하기",
    "E01부터 E08까지 틀린 문장만 보고 바로 고쳐 말하기",
  ],
};

export default lesson;
