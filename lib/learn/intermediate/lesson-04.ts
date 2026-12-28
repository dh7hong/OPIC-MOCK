import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Keeping going when you get stuck",
  titleKo: "막혀도 계속 말하기",
  objective: "Keep talking when you need time, forget a word or make a mistake.",
  objectiveKo: "생각할 시간이 필요하거나 단어가 안 떠오르거나 실수했을 때도 멈추지 않고 계속 말한다.",
  grammarNote:
    "OPIc에서는 틀리는 것보다 멈추는 것이 더 위험해요. 시간이 필요하면 Let me see. I'd say로 시작하고, 표현이 떠오르지 않으면 I'm not sure how to say this, but으로 솔직하게 넘어가세요. 단어를 모를 때는 It's something like로 비슷한 것을 대고 where나 that으로 설명하면 돼요. 잘못 말했으면 Sorry, I mean으로 바로 고치면 되고, 할 말을 잊었으면 Where was I?로 돌아오면 돼요. '음', '그' 같은 한국어 소리로 시간을 끄는 것이 흔한 함정이에요. 다만 외운 것처럼 들리지 않게 한 답변에 한두 번만 쓰세요. 끊기지 않는 말하기가 IM3-IH의 중요한 조건이에요.",
  board: [
    {
      pattern: "Let me see. I'd say [...].",
      ko: "어디 보자. 한 달에 두 번쯤 영화관에 가는 것 같아요.",
      en: "Let me see. I'd say I go to the movies about twice a month.",
    },
    {
      pattern: "I'm not sure how to say this, but [...].",
      ko: "이걸 어떻게 말해야 할지 모르겠지만, 그 식당은 할머니 집 같은 냄새가 나요.",
      en: "I'm not sure how to say this, but the restaurant smells like my grandmother's house.",
    },
    {
      pattern: "It's something like [...].",
      ko: "그건 팬케이크 같은 건데, 안에 채소가 들어 있어요.",
      en: "It's something like a pancake, but it has vegetables inside.",
    },
    {
      pattern: "Sorry, I mean [...].",
      ko: "우리는 화요일에 만났어요. 죄송해요, 목요일이요.",
      en: "We met on Tuesday. Sorry, I mean Thursday.",
    },
    {
      pattern: "Where was I? Oh, right, [...].",
      ko: "어디까지 말했죠? 아, 맞다, 저희가 산 텐트 이야기를 하고 있었죠.",
      en: "Where was I? Oh, right, I was telling you about the tent we bought.",
    },
  ],
  build: [
    "It's something like a scarf.",
    "It's something like a scarf, but you wear it on your head.",
    "It's something like a scarf, but you wear it on your head, and my aunt uses one whenever she works in the field.",
  ],
  change: [
    ["어디 보자. 제가 제일 좋아하는 계절은 초가을인 것 같아요.", "Let me see. I'd say my favorite season is early fall."],
    ["어디 보자. 여기서 차로 40분쯤 걸리는 것 같아요.", "Let me see. I'd say it's about forty minutes from here by car."],
    ["이걸 어떻게 말해야 할지 모르겠지만, 제 상사는 말이 좀 직설적이에요.", "I'm not sure how to say this, but my boss is a little too direct."],
    ["이걸 어떻게 말해야 할지 모르겠지만, 그 노래를 들으면 가슴이 따뜻해져요.", "I'm not sure how to say this, but that song makes my heart feel warm."],
    ["그건 작은 냉장고 같은 건데, 김치만 보관해요.", "It's something like a small refrigerator, but we only keep kimchi in it."],
    ["그건 배구 같은 건데, 손 대신 발을 써요.", "It's something like volleyball, but you use your feet instead of your hands."],
    ["저는 어제 이모와 이야기했어요. 죄송해요, 고모요.", "I talked to my mom's sister yesterday. Sorry, I mean my dad's sister."],
    ["그건 우리 집 뒤에 있어요. 죄송해요, 앞에요.", "It's behind my house. Sorry, I mean in front of my house."],
    ["어디까지 말했죠? 아, 맞다, 비행기가 연착됐었죠.", "Where was I? Oh, right, our flight was delayed."],
    ["어디까지 말했죠? 아, 맞다, 저는 면접장으로 걸어 들어가고 있었죠.", "Where was I? Oh, right, I was walking into the interview room."],
  ],
  translate: [
    ["어디 보자. 제 방에서 제일 오래된 물건은 이 라디오인 것 같아요.", "Let me see. I'd say the oldest thing in my room is this radio."],
    ["이걸 어떻게 말해야 할지 모르겠지만, 그 도시는 저를 작게 느끼게 했어요.", "I'm not sure how to say this, but the city made me feel small."],
    ["그건 만두 같은 건데, 더 크고 안에 단팥이 있어요.", "It's something like a dumpling, but it's bigger and has sweet red beans inside."],
    ["제 동생은 의사예요. 죄송해요, 수의사요.", "My brother is a doctor. Sorry, I mean a vet."],
    ["어디까지 말했죠? 아, 맞다, 우리는 열쇠를 찾고 있었죠.", "Where was I? Oh, right, we were looking for the key."],
    ["어디 보자. 저는 책보다 잡지를 더 많이 읽는 것 같아요.", "Let me see. I'd say I read more magazines than books."],
    ["어디 보자. 그건 한 5년 전이었던 것 같아요.", "Let me see. I'd say it was about five years ago."],
    ["이걸 어떻게 말해야 할지 모르겠지만, 제 고양이는 가끔 개처럼 행동해요.", "I'm not sure how to say this, but my cat sometimes acts like a dog."],
    ["이걸 어떻게 말해야 할지 모르겠지만, 그 선물은 별로 제 스타일이 아니었어요.", "I'm not sure how to say this, but the gift wasn't really my style."],
    ["그건 도서관 같은 건데, 책 대신 장난감을 빌려 줘요.", "It's something like a library, but it lends toys instead of books."],
    ["그건 우산 같은 건데, 강한 햇빛을 막으려고 써요.", "It's something like an umbrella, but you use it to block strong sunlight."],
    ["우리는 거기까지 걸어갔어요. 죄송해요, 택시를 탔어요.", "We walked there. Sorry, I mean we took a taxi."],
    ["표는 50달러였어요. 죄송해요, 15달러요.", "The tickets were fifty dollars. Sorry, I mean fifteen dollars."],
    ["어디까지 말했죠? 아, 맞다, 제 여동생이 거의 울 뻔했죠.", "Where was I? Oh, right, my little sister almost cried."],
    ["어디까지 말했죠? 아, 맞다, 저는 우리가 왜 이사했는지 설명하고 있었죠.", "Where was I? Oh, right, I was explaining why we moved."],
  ],
  listening: [
    ["어디 보자. 우리 반에서 제일 재미있는 사람은 아마 도윤이인 것 같아요.", "Let me see. I'd say the funniest person in my class is probably Doyun."],
    ["이걸 어떻게 말해야 할지 모르겠지만, 시골 공기는 도시 공기보다 더 부드럽게 느껴져요.", "I'm not sure how to say this, but the air in the country feels softer than city air."],
    ["그건 신발장 같은 건데, 신발을 말려 주고 냄새도 없애 줘요.", "It's something like a shoe cabinet, but it dries your shoes and takes away the smell."],
    ["그 축제는 6월에 열려요. 죄송해요, 7월이요. 장마가 끝난 직후예요.", "The festival is in June. Sorry, I mean July, right after the rainy season."],
    ["어디까지 말했죠? 아, 맞다, 우리는 산꼭대기에 있었고 물이 하나도 없었죠.", "Where was I? Oh, right, we were at the top of the mountain, and we had no water."],
  ],
  conversation: [
    ["How often do you eat out in a week?", "Let me see. I'd say about three times a week. I'm too tired to cook on weekdays, so I usually grab a bowl of soup near the station."],
    ["What is something in your kitchen that foreigners might not know?", "We have a thing called a ttukbaegi. It's something like a small black pot made of clay, and it keeps soup hot for a long time, so we use it for stews."],
    ["What kind of person is your boss or your teacher?", "I'm not sure how to say this, but he's strict and funny at the same time. He gives us a lot of work, but he always tells jokes when we're tired."],
    ["When did you move to the place where you live now?", "I moved here in 2020. Sorry, I mean 2021, because my son was already in school. We needed another bedroom, so we came to this side of the city."],
    ["What is the best gift you've ever received?", "Let me see. I'd say it was a notebook from my students. Each of them wrote me a short letter, and I still read it when I have a hard day."],
    ["Can you explain a traditional game from your country?", "There's a game called yutnori. It's something like a board game, but you throw four wooden sticks instead of dice. My family plays it on New Year's Day, and it gets very loud."],
    ["Tell me about a funny thing that happened at school or work.", "Last month, our manager fell asleep in a video meeting. Then his cat walked across the keyboard, and... where was I? Oh, right, the cat turned on a filter, so he looked like a potato."],
    ["What do you think of the public transportation in your city?", "I'd say it's very good because the buses come often. The only problem is, I'm not sure how to say this, but some drivers start before people sit down."],
    ["What did you do on your last day off?", "I went to see a baseball game. Sorry, I mean a volleyball game. My cousin plays for a local team, and she was so happy because we came with a big sign."],
    ["What sound do you like, and why do you like it?", "Let me see. I'd say I like the sound of a rice cooker. It makes a kind of whistling noise, and it means that dinner is almost ready."],
  ],
  speaking: [
    [
      "Tell me about a traditional food or object from your country. What is it, and when do people use it?",
      "Let me see. I'd say one interesting thing is ondol, which is a Korean way of heating a house. I'm not sure how to say this, but the floor is warm instead of the air. It's something like a giant heating pad under the whole room. A long time ago, people burned wood in the kitchen, and the smoke went under the stone floor. These days, we use hot water pipes. In winter, my family sits on the floor and eats tangerines under a blanket. When I was little, I had my own spot near the window. Sorry, I mean near the kitchen door, because it was the warmest place. Even though we have a nice sofa now, everybody still ends up on the floor when it gets cold.",
    ],
    [
      "Tell me about a day when something didn't go the way you expected. What happened, and what did you do?",
      "Last fall, I went to my coworker's wedding in Gwangju. I took an early train, and I was wearing a new gray suit. I sat down in the wedding hall and waited, but I didn't see anyone from my office. Then the groom came in, and he was a complete stranger! I'm not sure how to say this, but it was a big building with many weddings at the same time. Where was I? Oh, right, I was sitting at the wrong wedding. I stood up quietly and ran up to the third floor. Sorry, I mean the fourth floor. Luckily, I got there just before the photos, so nobody noticed. I told my coworker about it later, and she laughed so hard that she cried.",
    ],
  ],
  mistakes: [
    ["I don't know how can I say this in English.", "I don't know how I can say this in English.", "문장 속에 들어간 의문문은 주어 + 동사 순서로 말해요. how I can say가 맞아요."],
    ["How do you call this thing in English?", "What do you call this thing in English?", "이름을 물을 때는 how가 아니라 what을 써요."],
    ["It's something like a soup, but it more thick.", "It's something like a soup, but it's thicker.", "형용사 앞에는 be동사가 필요하고, thick의 비교급은 thicker예요."],
    ["Sorry, I was confusing about the date.", "Sorry, I was confused about the date.", "내가 헷갈린 느낌은 confused예요. confusing은 헷갈리게 만드는 것에 써요."],
    ["Let me see. I'd say I'm go there once a week.", "Let me see. I'd say I go there once a week.", "일반동사 go 앞에 am을 붙이지 않아요. I go라고 하면 돼요."],
    ["I forgot what was I talking about.", "I forgot what I was talking about.", "I forgot 뒤에서는 의문문 순서가 아니라 what I was talking about 순서로 말해요."],
    ["It's a kind of fruits that grows in Jeju.", "It's a kind of fruit that grows in Jeju.", "a kind of 뒤에는 보통 단수 명사를 써요."],
    ["Please give me a time to think about it.", "Please give me some time to think about it.", "'시간'이라는 뜻의 time은 셀 수 없어서 a 대신 some을 써요."],
  ],
  challenge: {
    translate: [
      ["어디 보자. 제가 올해 산 것 중 제일 좋은 건 이 의자인 것 같아요. 허리가 더 이상 안 아프거든요.", "Let me see. I'd say the best thing I bought this year is this chair because my back doesn't hurt anymore."],
      ["이걸 어떻게 말해야 할지 모르겠지만, 고향에 돌아가면 편하면서도 조금 슬퍼요.", "I'm not sure how to say this, but I feel comfortable and a little sad when I go back to my hometown."],
      ["그건 사우나 같은 건데, 가족들이 같은 옷을 입고 바닥에서 자거나 구운 달걀을 먹을 수 있어요.", "It's something like a sauna, but families can wear the same clothes, sleep on the floor and eat baked eggs."],
      ["저는 그 회사에서 3년 동안 일했어요. 죄송해요, 3개월이요. 너무 힘들어서 더 길게 느껴졌어요.", "I worked at that company for three years. Sorry, I mean three months. It was so hard that it felt longer."],
      ["어디까지 말했죠? 아, 맞다, 저는 낯선 도시에서 길을 잃었고 제 휴대폰은 배터리가 다 돼 있었죠.", "Where was I? Oh, right, I was lost in a strange city, and my phone was dead."],
    ],
    converse: [
      ["Explain a Korean custom that may seem strange to visitors. What do people do, and what do you think about it?", "Let me see. I'd say the first-birthday party is interesting. We put things like money, a pencil and thread in front of the baby, and the baby picks one. It's something like telling the future. My nephew picked the pencil. Sorry, I mean the thread, which means a long life. I don't really believe it, but it's fun, and everyone takes a lot of pictures."],
      ["What do you do when you forget a word in English? Tell me about a time when that happened.", "I try to explain the word with easier words. Once, a tourist asked me for help, and I wanted to tell him about a crosswalk. I couldn't remember the word, so I said it was something like a white piano on the road. He laughed, but he understood me right away. Since then, I haven't worried so much about forgetting words."],
    ],
  },
  homework: [
    "D01을 60초 동안 멈추지 않고 녹음하기",
    "영어 이름을 모르는 집 안 물건 다섯 개를 It's something like ...로 설명하기",
    "처음 보는 질문 세 개에 Let me see. I'd say ...로 3초 안에 답 시작하기",
    "녹음을 듣고 '음', '그' 같은 한국어 소리를 낸 횟수를 세어 다시 녹음하기",
  ],
};

export default lesson;
