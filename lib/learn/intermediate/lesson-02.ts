import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Joining short sentences",
  titleKo: "짧은 문장 이어 말하기",
  objective: "Join short sentences into longer ones that show contrast, reason and time.",
  objectiveKo: "짧은 문장들을 대조, 이유, 시간의 관계가 보이는 긴 문장으로 이어 말한다.",
  grammarNote:
    "짧은 문장을 하나씩 끊어 말하면 내용이 좋아도 IM2에 머물기 쉬워요. 두 문장의 관계를 보여 주는 말로 이어 주세요. Even though는 '~인데도', so that's why는 '그래서 ~하는 거예요', Whenever는 '~할 때마다', while은 '~하면서'예요. 한국어의 '비록 ~하지만' 때문에 Even though와 but을 한 문장에 같이 쓰는 실수가 많은데, 영어에서는 하나만 써요. Besides 뒤에는 동사원형이 아니라 -ing가 와요. 답변마다 이런 문장을 두세 개만 넣어도 말이 문단처럼 들려서 IM3-IH에 가까워져요.",
  board: [
    {
      pattern: "Even though [...], [...].",
      ko: "제 차는 12년이 됐는데도 아직 아주 잘 달려요.",
      en: "Even though my car is twelve years old, it still runs really well.",
    },
    {
      pattern: "[...], so that's why [...].",
      ko: "위층 이웃이 밤에 피아노를 쳐요. 그래서 제가 귀마개를 끼고 자는 거예요.",
      en: "My upstairs neighbor plays the piano at night, so that's why I sleep with earplugs.",
    },
    {
      pattern: "Whenever [...], I [...].",
      ko: "스트레스를 받을 때마다 저는 옷장을 정리해요.",
      en: "Whenever I feel stressed, I clean out my closet.",
    },
    {
      pattern: "I [...] while [...].",
      ko: "저는 저녁을 만들면서 팟캐스트를 들어요.",
      en: "I listen to podcasts while I'm making dinner.",
    },
    {
      pattern: "Besides [...]-ing, I also [...].",
      ko: "식당에서 일하는 것 말고도 저는 토요일에 드럼을 가르쳐요.",
      en: "Besides working at a restaurant, I also teach drums on Saturdays.",
    },
  ],
  build: [
    "I missed the last bus.",
    "Even though I ran, I missed the last bus.",
    "Even though I ran, I missed the last bus, so that's why I had to call my brother and wait for him at the station.",
  ],
  change: [
    ["비가 많이 왔는데도 우리는 축구를 끝까지 했어요.", "Even though it was raining hard, we finished our soccer game."],
    ["그 가방은 비쌌는데도 한 달 만에 망가졌어요.", "Even though the bag was expensive, it broke in a month."],
    ["제 여동생은 땅콩 알레르기가 있어요. 그래서 우리가 항상 재료를 확인하는 거예요.", "My sister is allergic to peanuts, so that's why we always check the ingredients."],
    ["그 헬스장은 24시간 열려 있어요. 그래서 제가 거기에 등록한 거예요.", "The gym is open twenty-four hours, so that's why I joined it."],
    ["고향에 갈 때마다 저는 예전 담임 선생님을 찾아봬요.", "Whenever I go back to my hometown, I visit my old teacher."],
    ["잠이 안 올 때마다 저는 따뜻한 우유를 마셔요.", "Whenever I can't sleep, I drink some warm milk."],
    ["저는 버스를 기다리면서 영어 단어를 외워요.", "I memorize English words while I'm waiting for the bus."],
    ["저는 남편이 설거지하는 동안 빨래를 개요.", "I fold the laundry while my husband washes the dishes."],
    ["영어를 공부하는 것 말고도 저는 스페인어 수업을 들어요.", "Besides studying English, I also take a Spanish class."],
    ["개를 산책시키는 것 말고도 저는 매일 아침 스트레칭을 해요.", "Besides walking my dog, I also stretch every morning."],
  ],
  translate: [
    ["저는 여덟 시간을 잤는데도 아직 피곤해요.", "Even though I slept for eight hours, I'm still tired."],
    ["우리 사무실은 겨울에 정말 추워요. 그래서 제가 책상 밑에 담요를 두는 거예요.", "Our office is really cold in winter, so that's why I keep a blanket under my desk."],
    ["할머니가 전화하실 때마다 저는 하던 일을 멈추고 받아요.", "Whenever my grandmother calls, I stop what I'm doing and answer."],
    ["저는 아기가 낮잠을 자는 동안 이메일에 답장해요.", "I answer emails while the baby is taking a nap."],
    ["사진을 찍는 것 말고도 저는 짧은 영상을 만들어요.", "Besides taking photos, I also make short videos."],
    ["우리는 같은 건물에 사는데도 서로 거의 못 봐요.", "Even though we live in the same building, we hardly ever see each other."],
    ["저는 지도를 가지고 있었는데도 그 게스트하우스를 못 찾았어요.", "Even though I had a map, I couldn't find the guesthouse."],
    ["버스가 자주 늦어요. 그래서 제가 집에서 20분 일찍 나오는 거예요.", "The bus is often late, so that's why I leave home twenty minutes early."],
    ["저는 어렸을 때 물에 빠져 죽을 뻔했어요. 그래서 바다에서 수영을 안 하는 거예요.", "I almost drowned as a kid, so that's why I don't swim in the ocean."],
    ["눈이 올 때마다 저는 이웃집 앞의 눈도 치워요.", "Whenever it snows, I clear the snow in front of my neighbor's house, too."],
    ["새 요리법을 시도할 때마다 저는 사진을 찍어서 언니에게 보내요.", "Whenever I try a new recipe, I take a picture and send it to my sister."],
    ["저는 지하철을 타고 가면서 뉴스 제목을 훑어봐요.", "I look through the news headlines while I'm riding the subway."],
    ["저는 동생이 차를 주차하는 동안 표를 샀어요.", "I bought the tickets while my brother was parking the car."],
    ["아이들을 돌보는 것 말고도 저는 온라인으로 수제 비누를 팔아요.", "Besides taking care of my kids, I also sell handmade soap online."],
    ["보고서를 쓰는 것 말고도 저는 매주 월요일에 회의를 진행해요.", "Besides writing reports, I also lead a meeting every Monday."],
  ],
  listening: [
    ["그 영화는 거의 세 시간이었는데도 저는 전혀 지루하지 않았어요.", "Even though the movie was almost three hours long, I wasn't bored at all."],
    ["저희 아버지는 어부셨어요. 그래서 제가 생선에 대해 이렇게 많이 아는 거예요.", "My father was a fisherman, so that's why I know so much about fish."],
    ["서점을 지나갈 때마다 저는 들어가서 적어도 책 한 권은 사요.", "Whenever I walk past a bookstore, I go in and buy at least one book."],
    ["저는 세탁기가 돌아가는 동안 거실 바닥을 닦아요.", "I mop the living room floor while the washing machine is running."],
    ["공장에서 일하는 것 말고도 저는 주말에 부모님의 과수원을 도와요.", "Besides working at a factory, I also help out at my parents' orchard on weekends."],
  ],
  conversation: [
    ["Do you like the neighborhood where you live?", "Yes, I do. Even though it's far from downtown, it's quiet and the rent is cheap. There's also a big library nearby, so I never get bored."],
    ["What do you usually do when you're stressed out?", "Whenever I'm stressed, I play the drums in a small practice room. It's loud and sweaty, but I always feel lighter afterward, so I go there twice a week."],
    ["Do you do anything else while you eat breakfast?", "I check the weather while I'm eating breakfast. I ride a scooter to work, so I need to know if it's going to rain. It only takes a minute."],
    ["Besides your job or studies, what keeps you busy these days?", "Besides working full-time, I also take care of three stray cats on my street. I feed them every evening, and my neighbor does it when I'm away."],
    ["Why did you choose the phone you're using now?", "I take a lot of pictures of my kids, so that's why I chose one with a good camera. Even though it was expensive, I think it was worth the money."],
    ["Is there anything you don't like but have to do?", "I don't like ironing, but I have to wear a shirt to work. I iron five shirts every Sunday night while I'm watching a comedy show, so it's not too bad."],
    ["Tell me about something you did last weekend.", "I went fishing with my father-in-law last Saturday. Even though we didn't catch anything, we had a good talk while we were sitting by the lake."],
    ["What do you do when friends visit your home?", "Whenever friends come over, I make a big pot of seafood soup. It's easy to share, and we can keep talking while it's boiling on the table."],
    ["Do you prefer living alone or with other people?", "I prefer living with other people. I lived alone for two years, and dinner was always lonely, so that's why I share an apartment with two coworkers now."],
    ["How do you remember important things you need to do?", "I'm quite forgetful, so that's why I put sticky notes on my front door. Whenever I leave the house, I see them, so I don't forget anything important."],
  ],
  speaking: [
    [
      "Tell me about your weekends. What do you usually do, and who do you spend them with?",
      "On weekends, I usually stay close to home. On Saturday morning, I clean the apartment while my wife goes to her pottery class. Even though I don't enjoy cleaning, I like how the place looks when I'm done. In the afternoon, we often drive to a farmers market about twenty minutes away. The vegetables there are fresh and cheap, so that's why we don't buy them at the supermarket. Whenever we find something new, we try to cook it that night. Last week, we bought purple carrots, and they were surprisingly sweet. On Sunday, besides doing the laundry, I also call my parents and talk for about half an hour. It's not an exciting weekend, but I feel rested on Monday because of it.",
    ],
    [
      "Tell me about something you do regularly even though it's sometimes difficult. Why do you keep doing it?",
      "I volunteer at an animal shelter every other Sunday, and I've been doing it for about two years. Even though I love dogs, it's hard work. We clean the cages, wash the blankets and carry heavy bags of food, so my back often hurts the next day. Sometimes it's sad, too, because a few of the dogs have been there for years. Still, I keep going because of an old brown dog called Bori. Whenever I arrive, he runs to the gate and barks until I open it. I usually brush him while he's lying in the sun. I live in a tiny studio, so that's why I can't take him home. Besides helping the animals, I also made good friends there, and we have lunch together when we finish.",
    ],
  ],
  mistakes: [
    ["Even though I was tired, but I finished my homework.", "Even though I was tired, I finished my homework.", "Even though에 이미 '~지만'의 뜻이 있어서 but을 또 쓰면 안 돼요."],
    ["Besides work at a bank, I also teach yoga.", "Besides working at a bank, I also teach yoga.", "Besides는 전치사라서 뒤에 동사를 쓸 때 -ing 형태로 바꿔요."],
    ["Whenever I will see her, I feel happy.", "Whenever I see her, I feel happy.", "whenever가 이끄는 절에서는 미래의 일도 will 없이 현재형으로 말해요."],
    ["I drink coffee while I reading the newspaper.", "I drink coffee while I'm reading the newspaper.", "while 뒤에 주어 I가 있으면 I'm reading처럼 be동사도 필요해요."],
    ["Because I was sick, so I stayed home yesterday.", "Because I was sick, I stayed home yesterday.", "because와 so는 같은 관계를 두 번 말하는 거라서 하나만 써요."],
    ["Despite it was cold, we ate ice cream outside.", "Even though it was cold, we ate ice cream outside.", "despite 뒤에는 명사만 와요. 주어와 동사가 있는 문장이면 even though를 써요."],
    ["I don't like crowds, so that why I shop online.", "I don't like crowds, so that's why I shop online.", "that's why는 that is why의 줄임말이에요. be동사 's를 빠뜨리지 마세요."],
    ["During I was cooking, someone rang the doorbell.", "While I was cooking, someone rang the doorbell.", "during 뒤에는 명사가 오고, 주어와 동사가 오면 while을 써요."],
  ],
  challenge: {
    translate: [
      ["우리 팀은 결승에서 졌는데도, 모두가 최선을 다했기 때문에 저는 정말 자랑스러웠어요.", "Even though our team lost in the final, I was really proud because everyone did their best."],
      ["제가 사는 동네에는 병원이 하나밖에 없어요. 그래서 월요일 아침이면 항상 한 시간씩 기다려야 하는 거예요.", "There's only one clinic in my neighborhood, so that's why I always have to wait an hour on Monday mornings."],
      ["해외에 있는 친구가 보고 싶을 때마다 저는 우리가 함께 찍은 사진을 보면서 긴 메시지를 써요.", "Whenever I miss my friend overseas, I look at our photos together and write her a long message."],
      ["저는 딸이 수영 수업을 받는 동안 근처 벤치에 앉아서 다음 주 식단을 짜요.", "I sit on a bench nearby and plan next week's meals while my daughter is having her swimming lesson."],
      ["작은 꽃집을 운영하는 것 말고도 저는 한 달에 두 번 동네 도서관에서 어르신들께 꽃꽂이를 가르쳐 드려요.", "Besides running a small flower shop, I also teach flower arranging to seniors at the local library twice a month."],
    ],
    converse: [
      ["What household chores do you do, how do you share them with others, and which one do you like least?", "I live with my older sister, so we share the housework. I cook while she cleans the bathroom, and we do the shopping together on Fridays. The chore I like least is taking out the food waste because it smells terrible in summer. Even though it only takes five minutes, we always play rock, paper, scissors to decide who has to go."],
      ["Tell me about a skill you're learning now. Why did you start, and how do you find time for it?", "I'm learning sign language these days. A new coworker on my team can't hear, so that's why I started. Even though I'm busy, I practice with a video for fifteen minutes while I'm riding the train home. Whenever I learn something new, I try it on my coworker the next morning. She often corrects my hands and laughs, but I can tell she's happy about it."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기 (Even though와 so that's why를 한 번씩 꼭 쓰기)",
    "어제 한 일을 짧은 문장 여섯 개로 쓴 다음 세 문장으로 이어 보기",
    "Whenever로 시작하는 내 습관 문장 다섯 개 말하기",
    "BX1~BX5를 한국어만 보고 막힘없이 말할 때까지 연습하기",
  ],
};

export default lesson;
