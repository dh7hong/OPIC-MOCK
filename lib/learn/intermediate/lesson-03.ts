import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Moving between tenses",
  titleKo: "시제 바꿔 가며 말하기",
  objective: "Move smoothly between habits, past events, experiences up to now and future plans.",
  objectiveKo: "습관, 과거의 일, 지금까지의 경험, 앞으로의 계획을 시제를 바꿔 가며 자연스럽게 말한다.",
  grammarNote:
    "OPIc 질문은 평소 습관, 과거의 경험, 앞으로의 계획을 번갈아 물어봐요. 그래서 시제를 정확하게 바꾸는 힘이 IM3-IH를 가르는 가장 큰 기준이에요. 평소의 일은 현재형, 어제처럼 끝난 일은 과거형, 과거부터 지금까지 이어진 일은 I've + 과거분사 + since로 말해요. 이야기 중간에 동사가 현재형으로 돌아가 버리는 것이 가장 흔한 실수예요. 또 yesterday나 last week처럼 끝난 시간에는 I've를 쓰지 않아요. 말하기 전에 '언제 일이지?'를 먼저 떠올리고 동사를 고르세요.",
  board: [
    {
      pattern: "I normally [...], but yesterday I [...].",
      ko: "저는 평소에 차로 출근하는데, 어제는 자전거를 탔어요.",
      en: "I normally drive to work, but yesterday I rode my bike.",
    },
    {
      pattern: "I've [...] since [...].",
      ko: "저는 2019년부터 같은 아파트에 살고 있어요.",
      en: "I've lived in the same apartment since 2019.",
    },
    {
      pattern: "I was [...]-ing when [...].",
      ko: "정전이 됐을 때 저는 샤워를 하고 있었어요.",
      en: "I was taking a shower when the power went out.",
    },
    {
      pattern: "I haven't [...] yet, but I'm planning to [...].",
      ko: "아직 여권을 갱신하지 않았는데, 이번 주에 할 계획이에요.",
      en: "I haven't renewed my passport yet, but I'm planning to do it this week.",
    },
    {
      pattern: "By next [...], I hope to [...].",
      ko: "내년 봄까지는 제 가게를 열었으면 해요.",
      en: "By next spring, I hope to open my own shop.",
    },
  ],
  build: [
    "I was sleeping.",
    "I was sleeping when the fire alarm went off.",
    "I was sleeping when the fire alarm went off, so I grabbed my phone and ran outside in my pajamas.",
  ],
  change: [
    ["저는 평소에 11시에 자는데, 어제는 새벽 2시까지 깨어 있었어요.", "I normally go to bed at eleven, but yesterday I stayed up until two."],
    ["저는 평소에 도시락을 싸 가는데, 어제는 김밥을 샀어요.", "I normally pack my lunch, but yesterday I bought some gimbap."],
    ["저는 고등학교 때부터 안경을 쓰고 있어요.", "I've worn glasses since high school."],
    ["저는 스무 살 때부터 같은 전화번호를 쓰고 있어요.", "I've had the same phone number since I was twenty."],
    ["전화가 울렸을 때 저는 창문을 닦고 있었어요.", "I was cleaning the windows when the phone rang."],
    ["선생님이 제 이름을 불렀을 때 저는 졸고 있었어요.", "I was falling asleep when the teacher called my name."],
    ["아직 새 이웃을 만나지 못했는데, 곧 인사하러 갈 계획이에요.", "I haven't met my new neighbors yet, but I'm planning to say hello soon."],
    ["아직 그 책을 다 못 읽었는데, 오늘 밤에 끝낼 계획이에요.", "I haven't finished the book yet, but I'm planning to finish it tonight."],
    ["다음 달까지는 3킬로그램을 뺐으면 해요.", "By next month, I hope to lose three kilograms."],
    ["내년 여름까지는 수영을 배웠으면 해요.", "By next summer, I hope to learn how to swim."],
  ],
  translate: [
    ["저는 평소에 집에서 저녁을 먹는데, 어제는 상사와 외식했어요.", "I normally eat dinner at home, but yesterday I ate out with my boss."],
    ["저는 대학을 졸업한 이후로 이 회사에서 일해 왔어요.", "I've worked for this company since I graduated from college."],
    ["지진이 났을 때 저는 계단을 내려가고 있었어요.", "I was walking down the stairs when the earthquake hit."],
    ["아직 호텔을 예약하지 않았는데, 바다 근처로 찾아볼 계획이에요.", "I haven't booked a hotel yet, but I'm planning to look for one near the ocean."],
    ["내년 8월까지는 운전면허를 땄으면 해요.", "By next August, I hope to have my driver's license."],
    ["저는 평소에 저녁에 뛰는데, 어제는 더워서 아침 일찍 뛰었어요.", "I normally run in the evening, but yesterday I ran early in the morning because of the heat."],
    ["저는 평소에 커피를 하루 한 잔 마시는데, 어제는 네 잔을 마셨어요.", "I normally drink one cup of coffee a day, but yesterday I had four."],
    ["저는 여섯 살 때부터 피아노를 쳐 왔어요.", "I've played the piano since I was six."],
    ["저는 지난주 화요일부터 허리가 아파요.", "I've had back pain since last Tuesday."],
    ["아이들이 들어왔을 때 저는 선물을 포장하고 있었어요.", "I was wrapping presents when the kids came in."],
    ["옛 친구를 우연히 만났을 때 저는 줄을 서 있었어요.", "I was standing in line when I ran into an old friend."],
    ["아직 부모님께 말씀드리지 않았는데, 이번 주말에 말씀드릴 계획이에요.", "I haven't told my parents yet, but I'm planning to tell them this weekend."],
    ["아직 그 전시회에 가 보지 못했는데, 금요일에 갈 계획이에요.", "I haven't been to the exhibition yet, but I'm planning to go on Friday."],
    ["다음 주까지는 이사 짐을 다 쌌으면 해요.", "By next week, I hope to finish packing for the move."],
    ["다음 학기까지는 더 나은 아르바이트를 찾았으면 해요.", "By next semester, I hope to find a better part-time job."],
  ],
  listening: [
    ["저는 평소에 계단을 이용하는데, 어제는 다리가 아파서 엘리베이터를 탔어요.", "I normally take the stairs, but yesterday I took the elevator because my legs hurt."],
    ["저는 아들이 태어난 이후로 매일 일기를 써 왔어요.", "I've kept a diary every day since my son was born."],
    ["집주인이 문을 두드렸을 때 저는 라면을 끓이고 있었어요.", "I was cooking instant noodles when my landlord knocked on the door."],
    ["아직 새 세탁기를 써 보지 않았는데, 오늘 저녁에 써 볼 계획이에요.", "I haven't used the new washing machine yet, but I'm planning to try it this evening."],
    ["다음 달 회의까지는 이 발표를 영어로 할 수 있었으면 해요.", "By next month's meeting, I hope to be able to give this presentation in English."],
  ],
  conversation: [
    ["What do you normally do after work, and what did you do yesterday?", "I normally go straight home and cook dinner. But yesterday I met my college roommate because she was in town, and we ate barbecue and talked until the restaurant closed."],
    ["How long have you known your best friend?", "I've known my best friend since middle school. We sat next to each other in science class, and we've talked almost every week since then, even though he lives in Jeju now."],
    ["What were you doing at this time yesterday?", "I was sitting in a dentist's chair at this time yesterday. I had a cavity, so it wasn't fun, but the dentist was gentle, and it only took thirty minutes."],
    ["Is there a place you want to visit but haven't been to yet?", "I haven't been to Ulleungdo yet, but I'm planning to go in May. My uncle went last year, and his pictures of the cliffs were amazing."],
    ["What do you hope to do by the end of next year?", "By next December, I hope to save enough money for a used car. I've saved a little every month since March, so I'm about halfway there."],
    ["Has anything changed in your daily life recently?", "Yes, I've worked from home since September. I used to get up at six, but now I can sleep until eight, so I have a lot more energy."],
    ["Tell me about a time you were interrupted while you were busy.", "I was baking a cake for my son's birthday when my sister called. We talked too long, and the cake burned, so we bought one at a bakery instead."],
    ["What do you usually eat for lunch, and what did you have today?", "I normally eat at the company cafeteria because it's cheap. Today it was closed, so I walked to a noodle place across the street and had spicy cold noodles."],
    ["Have you finished your plans for the next holiday?", "I haven't finished them yet, but I'm planning to stay with my in-laws for two days. After that, I hope to rest at home and do nothing."],
    ["When did you last buy something big, and are you happy with it?", "I bought a new sofa two months ago. I've slept on it many times since then because it's so soft, and my wife says I like it more than our bed."],
  ],
  speaking: [
    [
      "Tell me about a hobby. When did you start it, how often do you do it now, and what are your plans for the future?",
      "My hobby is bouldering, which is a kind of indoor climbing. I've done it since last spring, when a coworker took me to a climbing gym near our office. On the first day, I couldn't even finish the easiest wall, and my arms were shaking. Now I normally go on Tuesdays and Thursdays, but yesterday I went even though it was Sunday because I wanted to try a difficult blue wall. I was hanging near the top when my foot slipped, so I fell onto the mat. Luckily, I wasn't hurt, and everyone cheered for me. I haven't finished that wall yet, but I'm planning to try again this week. By next summer, I hope to climb outside on real rocks with my coworker.",
    ],
    [
      "Tell me about your commute or your daily trip. What is it normally like, and what happened on a day that was different?",
      "I normally take the subway to work, and it takes about fifty minutes. I've used the same line since I changed jobs two years ago, so I know exactly which door is closest to the stairs. It's usually crowded, but I listen to music and don't think about it much. One day last month was very different, though. I was reading a message when the train suddenly stopped between two stations. The lights went off for a few seconds, and a little girl started crying. A man next to her made funny faces, and soon everybody was smiling. We waited for about twenty minutes, so I was late for a meeting. I haven't had that problem again, but now I normally leave home a little earlier, just in case.",
    ],
  ],
  mistakes: [
    ["I've seen that movie yesterday with my brother.", "I saw that movie yesterday with my brother.", "yesterday처럼 끝난 시간이 있으면 현재완료가 아니라 과거형을 써요."],
    ["I normally walk to school, but yesterday I take a taxi.", "I normally walk to school, but yesterday I took a taxi.", "어제 일이니까 두 번째 동사는 과거형 took으로 바꿔야 해요."],
    ["I was cook dinner when my friend arrived.", "I was cooking dinner when my friend arrived.", "과거에 진행 중이던 일은 was + -ing로 말해요."],
    ["I don't finish the report yet, but I'll do it tonight.", "I haven't finished the report yet, but I'll do it tonight.", "'아직 못 했다'는 뜻의 yet은 haven't + 과거분사와 함께 써요."],
    ["I know him since we were children.", "I've known him since we were children.", "그때부터 지금까지 이어진 일이라서 know가 아니라 I've known이에요."],
    ["I'm planning to moving to a bigger place.", "I'm planning to move to a bigger place.", "plan to 뒤에는 -ing가 아니라 동사원형이 와요."],
    ["Last weekend we went to the beach and eat fried shrimp.", "Last weekend we went to the beach and ate fried shrimp.", "and로 이어진 동사도 같은 과거 이야기라서 ate로 맞춰야 해요."],
    ["I hope to getting a promotion by next year.", "I hope to get a promotion by next year.", "hope to 뒤에는 동사원형을 써요."],
  ],
  challenge: {
    translate: [
      ["저는 평소에 회의 때 거의 말을 안 하는데, 어제는 좋은 생각이 나서 처음으로 손을 들었어요.", "I normally say very little in meetings, but yesterday I raised my hand for the first time because I had a good idea."],
      ["저는 딸이 유치원에 들어간 이후로 매주 수요일에 다른 엄마들 몇 명과 등산을 해 왔어요.", "I've gone hiking with some other moms every Wednesday since my daughter started kindergarten."],
      ["관리실에서 물이 끊긴다는 방송이 나왔을 때 저는 머리를 감고 있었어요.", "I was washing my hair when the building office announced that the water was going to be turned off."],
      ["아직 운동회에 신고 갈 신발을 못 골랐는데, 내일 퇴근하고 남동생과 몇 군데 가게에 가 볼 계획이에요.", "I haven't picked out shoes for the sports day yet, but I'm planning to visit a few stores with my brother after work tomorrow."],
      ["내년 가을까지는 자격증 시험에 합격해서 부모님 댁에서 더 가까운 곳에서 일했으면 해요.", "By next fall, I hope to pass my license exam and work somewhere closer to my parents' house."],
    ],
    converse: [
      ["Tell me about something you started recently. When did you start, how is it going, and what do you hope to do next?", "I started learning the ukulele in October, so I've played it for almost three months. I normally practice for ten minutes before bed, but yesterday I played for an hour because I finally learned a whole song. I was singing loudly when my neighbor knocked on the wall! By next month, I hope to play that song at my niece's birthday party, but maybe a little more quietly."],
      ["Describe your normal morning, then tell me about a morning that went wrong. What did you change after that?", "I normally wake up at six thirty, take a quick shower and eat some toast. One morning last winter, I was drying my hair when I noticed that the clock had stopped. I was already forty minutes late! I ran to the station without my coat, and I was freezing all day. I've used two alarms since that day, and I haven't been late again."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고 과거형 동사를 모두 받아 적기",
    "I normally ..., but yesterday I ... 문장을 내 이야기로 다섯 개 만들기",
    "아직 못 한 일 세 가지를 I haven't ... yet, but I'm planning to ...로 말하기",
    "오늘 하루를 과거형으로 여섯 문장 이상 이야기하기",
  ],
};

export default lesson;
