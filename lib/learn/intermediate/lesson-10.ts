import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Starting a story",
  titleKo: "이야기 시작하기",
  objective: "Open a past story clearly by saying when, where, who with and what the plan was.",
  objectiveKo: "언제, 어디서, 누구와, 무엇을 하려고 했는지 밝히며 과거 이야기를 시작한다.",
  grammarNote:
    "경험을 묻는 질문에서는 첫 두세 문장으로 배경을 깔아 주세요. A few years ago, I ... with ...로 시간과 사람을, It was my first time -ing로 상황을, We were planning to ...로 계획을 말하면 듣는 사람이 이야기를 따라오기 쉬워요. ago는 과거 시제하고만 쓰고 현재완료와 함께 쓰지 않아요. 한국어로 말하다 보면 시제를 섞기 쉬운데, 이야기 속 사건은 끝까지 과거형으로 유지하세요. such a 뒤에는 형용사 + 명사, so 뒤에는 명사 없이 형용사나 부사만 온다는 차이도 기억하세요. 배경이 분명하고 시제가 흔들리지 않는 이야기는 IM3-IH를 가르는 중요한 기준이에요.",
  board: [
    {
      pattern: "A few [...] ago, I [...] with [...].",
      ko: "몇 년 전에 저는 대학 친구 두 명과 경주에 갔어요.",
      en: "A few years ago, I went to Gyeongju with two friends from college.",
    },
    {
      pattern: "It was my first time [...]-ing [...].",
      ko: "제가 혼자 비행기를 타 본 건 그때가 처음이었어요.",
      en: "It was my first time taking a plane by myself.",
    },
    {
      pattern: "We were planning to [...], so we [...].",
      ko: "우리는 해돋이를 볼 계획이어서 새벽 네 시에 일어났어요.",
      en: "We were planning to watch the sunrise, so we got up at four.",
    },
    {
      pattern: "On the way to [...], [...].",
      ko: "공항에 가는 길에 제 여행 가방 바퀴가 부러졌어요.",
      en: "On the way to the airport, a wheel broke off my suitcase.",
    },
    {
      pattern: "It was such a [...] that [...].",
      ko: "너무 더운 날이어서 아무도 밖에 나가고 싶어 하지 않았어요.",
      en: "It was such a hot day that nobody wanted to go outside.",
    },
  ],
  build: [
    "I went camping with my brother.",
    "A few months ago, I went camping with my brother.",
    "A few months ago, I went camping with my brother, and it was my first time sleeping in a tent.",
  ],
  change: [
    ["몇 주 전에 저는 동료들과 볼링을 치러 갔어요.", "A few weeks ago, I went bowling with my coworkers."],
    ["며칠 전에 저는 여동생과 예전 우리 동네를 방문했어요.", "A few days ago, I visited our old neighborhood with my sister."],
    ["제가 사람들 앞에서 노래해 본 건 그때가 처음이었어요.", "It was my first time singing in front of people."],
    ["제가 커다란 트럭을 운전해 본 건 그때가 처음이었어요.", "It was my first time driving a big truck."],
    ["우리는 바비큐를 할 계획이어서 고기와 채소를 많이 샀어요.", "We were planning to have a barbecue, so we bought a lot of meat and vegetables."],
    ["우리는 이틀 밤을 묵을 계획이어서 방을 두 개 예약했어요.", "We were planning to stay for two nights, so we booked two rooms."],
    ["결혼식에 가는 길에 우리는 교통 체증에 갇혔어요.", "On the way to the wedding, we got stuck in traffic."],
    ["면접에 가는 길에 저는 셔츠에 커피를 쏟았어요.", "On the way to the interview, I spilled coffee on my shirt."],
    ["줄이 너무 길어서 우리는 거의 포기할 뻔했어요.", "It was such a long line that we almost gave up."],
    ["너무 조용한 마을이어서 새소리가 다 들렸어요.", "It was such a quiet village that we could hear every bird."],
  ],
  translate: [
    ["몇 달 전에 저는 우리 가족과 뮤지컬을 봤어요.", "A few months ago, I saw a musical with my family."],
    ["제가 말을 타 본 건 그때가 처음이었어요.", "It was my first time riding a horse."],
    ["우리는 그를 깜짝 놀라게 할 계획이어서 불을 껐어요.", "We were planning to surprise him, so we turned off the lights."],
    ["경기장에 가는 길에 갑자기 비가 오기 시작했어요.", "On the way to the stadium, it suddenly started to rain."],
    ["정말 재미있는 영화여서 저는 다음 날 또 봤어요.", "It was such a funny movie that I watched it again the next day."],
    ["몇 년 전에 저는 사촌과 작은 옷 가게를 열었어요.", "A few years ago, I opened a small clothing store with my cousin."],
    ["몇 주 전에 저는 이웃들과 우리 거리를 청소했어요.", "A few weeks ago, I cleaned up our street with my neighbors."],
    ["제가 외국인과 영어로 이야기해 본 건 그때가 처음이었어요.", "It was my first time talking to a foreigner in English."],
    ["제가 갓난아기를 안아 본 건 그때가 처음이어서 손이 떨렸어요.", "It was my first time holding a newborn baby, so my hands were shaking."],
    ["우리는 도시를 걸어서 구경할 계획이어서 편한 신발을 신었어요.", "We were planning to see the city on foot, so we wore comfortable shoes."],
    ["우리는 첫 기차를 탈 계획이어서 역 근처에서 잤어요.", "We were planning to catch the first train, so we slept near the station."],
    ["콘서트에 가는 길에 저는 휴대폰을 택시에 두고 내렸어요.", "On the way to the concert, I left my phone in a taxi."],
    ["할머니 댁에 가는 길에 우리는 주유소에 들렀어요.", "On the way to my grandmother's house, we stopped at a gas station."],
    ["너무 작은 섬이어서 두 시간 만에 전부 걸어서 돌아봤어요.", "It was such a small island that we walked around all of it in two hours."],
    ["정말 중요한 시험이어서 저는 전날 밤에 잠을 못 잤어요.", "It was such an important test that I couldn't sleep the night before."],
  ],
  listening: [
    ["몇 년 전에 저는 회사 등산 동호회와 한라산에 올랐어요.", "A few years ago, I climbed Hallasan with a hiking club from my company."],
    ["제가 직접 김치를 담가 본 건 그때가 처음이어서 고춧가루를 너무 많이 넣었어요.", "It was my first time making kimchi myself, so I put in too much chili powder."],
    ["우리는 해변에서 하루를 보낼 계획이어서 수건과 간식을 챙겼어요.", "We were planning to spend the day at the beach, so we packed towels and snacks."],
    ["졸업식에 가는 길에 우리 아버지가 길을 잘못 드셨어요.", "On the way to the graduation ceremony, my father took a wrong turn."],
    ["정말 감동적인 연설이어서 뒤에 앉은 사람들도 울기 시작했어요.", "It was such a touching speech that even the people in the back started crying."],
  ],
  conversation: [
    ["Tell me about the last trip you took with friends.", "A few months ago, I went to Yeosu with three friends from my cooking class. We were planning to eat as much seafood as possible, so we skipped lunch on the train."],
    ["When was the first time you traveled alone?", "I was twenty-four, and I went to Fukuoka for three days. It was my first time using my passport, so I checked my bag for it about every ten minutes."],
    ["Have you ever had a problem on the way to an important event?", "Yes, on the way to my cousin's wedding, our car got a flat tire. We were all wearing nice clothes, so nobody wanted to change it, but my dad finally did."],
    ["Tell me about a concert or a show you went to.", "Last fall, I went to a jazz festival with my husband. We were planning to stay for just an hour, so we didn't bring any blankets. The music was so good that we stayed until midnight."],
    ["Tell me about a day when the weather was really bad.", "A few winters ago, it snowed for two days in Gangneung. It was such a heavy snowstorm that we couldn't open the front door. We ate instant noodles and played cards all day."],
    ["What do you remember about your first day at a job?", "It was my first time working in a restaurant, and I was really nervous. On the way to the kitchen, I dropped a whole tray of glasses. Everyone clapped, and my face turned red."],
    ["Tell me about a time you went somewhere to celebrate something.", "A few weeks ago, I went to a rooftop restaurant with my parents for their thirtieth anniversary. It was such a windy evening that our napkins kept flying away, but they loved it."],
    ["Have you ever tried a new sport or activity?", "Yes, I tried surfing with my younger brother in Yangyang two summers ago. We were planning to take one lesson, so we only paid for a day. We ended up coming back every weekend."],
    ["Tell me about a school trip you remember.", "In fifth grade, we went to a science museum in Daejeon. On the way there, half of the class got carsick, so the bus had to stop three times. We still joke about it."],
    ["When did you last visit someone in another city?", "About a month ago, I visited my old roommate in Jeonju. It was my first time seeing her new house, so I brought a small lemon tree as a gift."],
  ],
  speaking: [
    [
      "Tell me about a trip that you still remember well. When was it, who did you go with, and how did it begin?",
      "A few years ago, I went to Ulleungdo with my older brother. It was my first time visiting the island, and I was really excited because I'd only seen it on TV. We were planning to take the morning ferry, so we drove to Pohang the night before. It was such a long drive that we had to stop for coffee twice. On the way to the port, my brother asked me if I had the tickets. I looked in my bag, and they weren't there! I'd left them on the desk at the hotel. We drove back as fast as we could and got to the ferry five minutes before it left. We were both sweating, but we couldn't stop laughing. After that, the trip was perfect. We ate fresh squid every day. My brother still asks me about the tickets every time we travel.",
    ],
    [
      "Tell me about something you did for the first time as an adult. Why did you decide to do it, and what happened at the start?",
      "A few months ago, I joined a pottery class with my friend Haeun. We both sit in front of a computer all day, so we wanted to make something with our hands. It was my first time touching clay since elementary school. We were planning to make coffee mugs, so we looked at a lot of pretty pictures the night before. On the way to the studio, we even talked about giving them to our families. But it was such a difficult job that my first mug looked like an old shoe. The teacher smiled and told me to start again. The second one was a little better, but it leaned to one side. Then I looked at Haeun's mug, and it was even worse. We laughed so hard that everyone turned around. I still use my ugly mug for pens, and I like it a lot.",
    ],
  ],
  mistakes: [
    ["A few years ago, I have visited Vietnam with my parents.", "A few years ago, I visited Vietnam with my parents.", "ago는 끝난 과거를 가리키므로 현재완료가 아니라 과거형을 써요."],
    ["It was my first time to eating Indian food.", "It was my first time eating Indian food.", "It was my first time 뒤에는 to 없이 바로 -ing를 써요."],
    ["It was so a beautiful beach that we stayed all day.", "It was such a beautiful beach that we stayed all day.", "a + 형용사 + 명사 앞에는 so가 아니라 such를 써요."],
    ["On the way to there, we bought some snacks.", "On the way there, we bought some snacks.", "there는 부사라서 앞에 to를 쓰지 않아요."],
    ["We were planning to go hiking, so we meet at six.", "We were planning to go hiking, so we met at six.", "과거 이야기에서는 뒤에 이어지는 동사도 과거형으로 맞춰요."],
    ["Last summer, I went to swimming with my cousins.", "Last summer, I went swimming with my cousins.", "활동을 하러 간다고 할 때는 go 뒤에 바로 -ing를 써요."],
    ["When I was high school student, I went to Japan.", "When I was a high school student, I went to Japan.", "셀 수 있는 단수 명사 student 앞에는 a가 필요해요."],
    ["I went to Busan with my friend before three weeks.", "I went to Busan with my friend three weeks ago.", "지금부터 3주 전은 before가 아니라 three weeks ago라고 해요."],
  ],
  challenge: {
    translate: [
      ["몇 년 전에 저는 직장 동료와 자전거로 제주도를 돌았는데, 그건 제가 해 본 가장 힘든 여행이었어요.", "A few years ago, I rode a bike around Jeju with a coworker, and it was the hardest trip I've ever taken."],
      ["제가 해외에서 차를 빌려 본 건 그때가 처음이어서, 처음 한 시간 동안은 아주 천천히 운전했어요.", "It was my first time renting a car abroad, so I drove very slowly for the first hour."],
      ["우리는 정원에서 저녁을 먹을 계획이어서 의자를 전부 밖으로 옮겼는데, 바로 그때 폭풍이 시작됐어요.", "We were planning to have dinner in the garden, so we moved all the chairs outside, and right then a storm started."],
      ["병원에 가는 길에 남편이 너무 긴장해서 우리 집 앞의 신호등을 못 볼 뻔했어요.", "On the way to the hospital, my husband was so nervous that he almost missed the traffic light in front of our house."],
      ["워낙 인기 있는 식당이어서, 우리는 한 시간 반을 기다린 후에야 안에 들어갈 수 있었어요.", "It was such a popular restaurant that we could only get inside after waiting for an hour and a half."],
    ],
    converse: [
      ["Think of a time when your plans changed suddenly. Who were you with, what were you planning to do, and what changed?", "A few weeks ago, I met up with my old army friends in Incheon. We were planning to go fishing on a boat, so we got up at five in the morning. On the way to the port, the captain called and canceled the trip because of the strong wind. We were disappointed, but we went to a fish market instead and had a huge breakfast. It turned into a really fun day."],
      ["Tell me about a time you met someone new and became friends. Where were you, how did it start, and are you still in touch?", "A few summers ago, I took a night train across Vietnam. It was my first time sleeping on a train, so I couldn't figure out how to open the bed. A woman from Canada named Rachel helped me, and we started talking. It was such a long ride that we told each other our whole life stories. We still send each other postcards every New Year."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "기억에 남는 여행의 첫 세 문장을 언제, 누구와, 무슨 계획이었는지 넣어 쓰기",
    "such a를 쓴 문장 세 개와 so를 쓴 문장 세 개를 소리 내어 말하기",
    "녹음을 다시 듣고 현재형으로 잘못 말한 동사를 과거형으로 고치기",
  ],
};

export default lesson;
