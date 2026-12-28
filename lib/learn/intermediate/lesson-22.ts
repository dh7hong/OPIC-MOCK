import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Food and eating out",
  titleKo: "음식과 외식",
  objective: "Describe a dish and its taste, talk about a meal out, and recommend food to someone.",
  objectiveKo: "음식의 재료와 맛을 묘사하고, 외식 경험을 말하고, 음식을 추천한다.",
  grammarNote:
    "음식을 설명할 때는 재료(It's a dish made with ...), 맛(It tastes ... and a little ...), 언제 시키는지(I usually order ... when ...), 최근 경험(The last time we ate out, ...), 추천(If you like ..., you should try ...) 순서로 말해 보세요. taste 뒤에는 부사가 아니라 형용사가 와서 It tastes spicy라고 하고, '~ 맛이 나요'는 taste like + 명사예요. The last time we ate out 뒤에는 과거형을 써야 해요. '시원하다', '느끼하다' 같은 말은 직역하지 말고 refreshing, greasy처럼 쉬운 단어로 풀어 보세요. delicious만 반복하지 않고 재료와 맛, 경험을 함께 말하면 묘사가 구체적이 되어 IM3-IH에 가까워져요.",
  board: [
    {
      pattern: "It's a dish made with [...].",
      ko: "그건 돼지고기와 묵은지로 만든 요리예요.",
      en: "It's a dish made with pork and old kimchi.",
    },
    {
      pattern: "It tastes [...] and a little [...].",
      ko: "그건 짭짤하고 약간 달콤한 맛이 나요.",
      en: "It tastes salty and a little sweet.",
    },
    {
      pattern: "I usually order [...] when [...].",
      ko: "저는 요리하기 귀찮을 때 보통 볶음밥을 시켜요.",
      en: "I usually order fried rice when I don't feel like cooking.",
    },
    {
      pattern: "The last time we ate out, [...].",
      ko: "지난번에 외식했을 때, 우리는 자리를 잡으려고 한 시간을 기다렸어요.",
      en: "The last time we ate out, we waited an hour for a table.",
    },
    {
      pattern: "If you like [...], you should try [...].",
      ko: "해산물을 좋아하면 우리 동네의 조개탕을 먹어 봐야 해요.",
      en: "If you like seafood, you should try the clam soup in my town.",
    },
  ],
  build: [
    "It's a dish made with rice.",
    "It's a dish made with rice and vegetables, and it tastes fresh and a little spicy.",
    "It's a dish made with rice and vegetables, and it tastes fresh and a little spicy, so I usually order it when I want something light.",
  ],
  change: [
    ["그건 두부와 버섯으로 만든 요리예요.", "It's a dish made with tofu and mushrooms."],
    ["그건 감자와 치즈로 만든 요리라서 아이들이 아주 좋아해요.", "It's a dish made with potatoes and cheese, so kids love it."],
    ["그건 고소하고 약간 쓴맛이 나요.", "It tastes nutty and a little bitter."],
    ["그건 빨갛게 보이지만, 순하고 약간 새콤한 맛이 나요.", "It looks red, but it tastes mild and a little sour."],
    ["저는 감기에 걸렸을 때 보통 닭죽을 시켜요.", "I usually order chicken porridge when I have a cold."],
    ["저는 친구들이 놀러 올 때 보통 피자 두 판을 시켜요.", "I usually order two pizzas when my friends come over."],
    ["지난번에 외식했을 때, 제 남편이 셔츠에 소스를 쏟았어요.", "The last time we ate out, my husband spilled sauce on his shirt."],
    ["지난번에 외식했을 때, 우리는 옆 테이블에서 옛 이웃을 만났어요.", "The last time we ate out, we met an old neighbor at the next table."],
    ["매운 음식을 좋아하면 이 떡볶이를 먹어 봐야 해요.", "If you like spicy food, you should try this tteokbokki."],
    ["단 음식을 좋아하면 꿀을 넣은 호떡을 먹어 봐야 해요.", "If you like sweets, you should try hotteok with honey."],
  ],
  translate: [
    ["그건 메밀과 채 썬 오이로 만든 요리예요.", "It's a dish made with buckwheat and sliced cucumber."],
    ["그건 매콤하고 약간 훈제한 맛이 나요.", "It tastes spicy and a little smoky."],
    ["저는 늦게까지 일할 때 보통 샌드위치를 시켜요.", "I usually order a sandwich when I work late."],
    ["지난번에 외식했을 때, 우리는 엄마의 예순 번째 생신을 축하했어요.", "The last time we ate out, we celebrated my mom's sixtieth birthday."],
    ["국수를 좋아하면 시청 뒤에 있는 가게에 가 봐야 해요.", "If you like noodles, you should try the place behind City Hall."],
    ["그건 달걀과 남은 밥으로 만든 요리라서 십 분밖에 안 걸려요.", "It's a dish made with eggs and leftover rice, so it only takes ten minutes."],
    ["그건 소고기와 무로 만든 요리인데, 우리는 보통 겨울에 먹어요.", "It's a dish made with beef and radish, and we usually eat it in winter."],
    ["소스는 달콤하고 약간 매운맛이 나서 모든 것과 잘 어울려요.", "The sauce is great with everything because it tastes sweet and a little hot."],
    ["저는 그 냄새를 싫어했지만, 그건 진하고 약간 짠맛이 나요.", "I hated the smell, but it tastes rich and a little salty."],
    ["저는 배가 많이 안 고플 때 보통 만두 한 접시를 시켜요.", "I usually order a plate of dumplings when I'm not very hungry."],
    ["저는 새로운 식당에 가면 보통 가장 인기 있는 메뉴를 시켜요.", "I usually order the most popular dish when I go to a new restaurant."],
    ["지난번에 외식했을 때, 우리는 음식을 너무 많이 시켜서 절반을 집에 가져갔어요.", "The last time we ate out, we ordered too much and took half of it home."],
    ["지난번에 외식했을 때, 식당이 너무 시끄러워서 서로의 말을 들을 수 없었어요.", "The last time we ate out, the restaurant was so loud that we couldn't hear each other."],
    ["카레를 좋아하면 인도 가족이 운영하는 그 작은 식당에 가 봐야 해요.", "If you like curry, you should try the little restaurant that an Indian family runs."],
    ["채소를 좋아하면 들깨를 넣은 버섯전골을 먹어 봐야 해요.", "If you like vegetables, you should try the mushroom stew with perilla seeds."],
  ],
  listening: [
    ["그건 찹쌀과 대추로 만든 요리인데, 할머니가 제 생일마다 만들어 주셨어요.", "It's a dish made with sticky rice and dates, and my grandmother made it for every birthday."],
    ["그건 시원하고 약간 매운맛이 나서, 여름에 저는 그걸 거의 매일 먹어요.", "It tastes refreshing and a little spicy, so I eat it almost every day in summer."],
    ["저는 여자 형제들과 만날 때 보통 큰 샐러드를 시키는데, 우리가 다 나눠 먹을 수 있거든요.", "I usually order a big salad when I meet my sisters because we can all share it."],
    ["지난번에 외식했을 때, 종업원이 우리에게 다른 사람의 음식을 가져왔는데 우리는 그걸 그냥 먹었어요.", "The last time we ate out, the waiter brought us someone else's food, and we just ate it."],
    ["아침 식사로 가벼운 걸 좋아하면 학교 옆 빵집의 옥수수빵을 먹어 봐야 해요.", "If you like something light for breakfast, you should try the corn bread at the bakery by the school."],
  ],
  conversation: [
    ["What's a traditional dish from your country that you like?", "I like galbijjim. It's a dish made with beef ribs, carrots and chestnuts, and it cooks slowly for a few hours. It tastes sweet and a little salty, so even children love it."],
    ["What do you order when you're too tired to cook?", "I usually order kimchi stew when I'm too tired to cook. There's a place that delivers it in twenty minutes, and it comes with four side dishes. It's cheaper than buying the ingredients."],
    ["Tell me about the last time you went to a restaurant.", "The last time we ate out, we went to a grilled eel place in Paju. My father-in-law paid, so everyone ordered a lot. The eel was wonderful, but I smelled like smoke all day."],
    ["What food would you recommend to a visitor?", "If you like soup, you should try samgyetang. It's a small chicken with rice inside, and we eat it on the hottest days of summer. It sounds strange, but you feel great afterward."],
    ["Do you cook at home or eat out more often?", "I cook at home most days because I have two teenagers and they eat a lot. We eat out about twice a month, usually when someone gets good news. Last week, we had pizza after my son's exam."],
    ["What do you look for in a good restaurant?", "I look for a short menu. If a place only sells three dishes, the cook probably makes them really well. I also like it when the kitchen is open, because I can see that it's clean."],
    ["Is there any food that you can't eat?", "I can't eat shrimp because I'm allergic to it. When I was fifteen, I ate some at a buffet, and my whole face got red. Now I always ask before I order anything with seafood."],
    ["What did you like to eat when you were a child?", "I loved the fried sausages that my dad packed for my school lunch. He was a terrible cook, and they were always a little burned. But my friends wanted to trade with me every day."],
    ["Have you ever tried to cook something and failed?", "Yes, I tried to bake a cheesecake for my girlfriend's birthday. I used salt instead of sugar because the jars looked the same. She took one bite and laughed until she cried."],
    ["How do you find new places to eat?", "I ask taxi drivers because they know where the good food is. Online reviews are helpful, but some of them are really ads. A driver once took me to a noodle place with no sign, and it was perfect."],
  ],
  speaking: [
    [
      "Tell me about your favorite food. What is it made with, how does it taste, and when do you usually eat it?",
      "My favorite food is haemul pajeon, which is a Korean seafood pancake. It's a dish made with green onions, squid and a simple flour batter. It tastes salty and a little sweet because the onions get soft when you fry them. The best part is the edge, which is thin and really crispy. I usually order it when it's raining. A lot of Koreans do that, and some people say the sound of the pancake frying is just like the sound of rain. My mom used to make it for me when I came home wet from school, so it always feels warm to me. I've tried to make it myself, but mine always breaks when I turn it over. If you like seafood, you should try it with a soy sauce dip, and please eat it while it's hot.",
    ],
    [
      "Tell me about a memorable meal you had at a restaurant. Where was it, who were you with, and what happened?",
      "I remember a dinner at a small Italian restaurant in Daejeon last December. It was my wedding anniversary, so I'd booked a table by the window two weeks early. When my wife and I got there, though, the lights were off in the whole building. The owner came out and said the power had gone out ten minutes before. We were about to leave, but he asked us to stay because his stove still worked. He put about twenty candles on the tables and cooked for us and one other couple. We had mushroom pasta and grilled fish, and everything tasted rich and a little smoky. The four of us ended up talking and sharing a bottle of wine. It wasn't the dinner I'd planned, but it was much more romantic. We've been back three times since then.",
    ],
  ],
  mistakes: [
    ["This soup tastes deliciously.", "This soup tastes delicious.", "taste 뒤에는 부사가 아니라 형용사가 와요."],
    ["It's a dish made by rice and vegetables.", "It's a dish made with rice and vegetables.", "재료를 말할 때는 made with를 써요. by 뒤에는 만든 사람이 와요."],
    ["Last time we ate out, we have ordered steak.", "Last time we ate out, we ordered steak.", "last time은 끝난 과거라서 현재완료가 아니라 과거형을 써요."],
    ["I ate a medicine because the food made me sick.", "I took some medicine because the food made me sick.", "약은 eat이 아니라 take를 쓰고, medicine은 보통 a 없이 써요."],
    ["If you like cheese, you should to try this dish.", "If you like cheese, you should try this dish.", "should 뒤에는 to 없이 동사원형이 와요."],
    ["It tastes like sweet and a little sour.", "It tastes sweet and a little sour.", "형용사 앞에는 like를 쓰지 않아요. taste like 뒤에는 명사가 와요."],
    ["I like very much spicy food.", "I like spicy food very much.", "very much는 동사와 목적어 사이가 아니라 문장 끝에 둬요."],
    ["We had a delicious dinner in last night.", "We had a delicious dinner last night.", "last night 앞에는 전치사를 쓰지 않아요."],
  ],
  challenge: {
    translate: [
      ["그건 얇게 썬 소고기와 배로 만든 요리인데, 배가 고기를 부드럽게 해 줘서 거의 씹을 필요가 없어요.", "It's a dish made with thinly sliced beef and pear, and the pear makes the meat so soft that you hardly need to chew."],
      ["그 국은 처음에는 싱겁게 느껴지지만, 파와 후추를 넣으면 깊고 약간 매운맛이 나요.", "The soup seems plain at first, but when you add green onions and pepper, it tastes rich and a little spicy."],
      ["저는 외국인 손님을 식당에 데려갈 때 보통 비빔밥을 시키는데, 먹기 쉽고 보기에도 예쁘기 때문이에요.", "I usually order bibimbap when I take foreign guests out to eat because it's easy to eat and it looks pretty."],
      ["지난번에 외식했을 때, 카드가 안 돼서 제 동생이 자기 용돈으로 저녁값을 내야 했어요.", "The last time we ate out, my card didn't work, so my little brother had to pay for dinner with his allowance."],
      ["붐비는 식당을 싫어하지만 진짜 현지 음식을 좋아하면 오후 세 시쯤 전통 시장에 가 봐야 해요.", "If you like real local food but hate crowded restaurants, you should try the traditional market around three in the afternoon."],
    ],
    converse: [
      ["Describe a restaurant you go to often. What does it look like, what do you usually order, and why do you keep going back?", "I often go to a tofu restaurant near the fire station where I work. It only has six tables, and the walls are covered with kids' drawings. I usually order the spicy tofu stew when I finish a night shift. It tastes fresh and a little salty, and it comes with hot rice in a stone pot. I keep going back because the owner always gives firefighters an extra egg."],
      ["How are people's eating habits different from ten years ago? What about your own habits?", "People eat alone a lot more now. Ten years ago, it felt strange to sit by yourself at a restaurant, but now many places have single seats. Delivery is also much more common. As for me, I used to skip breakfast and eat instant noodles at night. These days, I make a lunch box every Sunday because I want to save money and eat more vegetables. I've even lost a little weight."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "좋아하는 음식 세 가지를 재료와 맛을 넣어 두 문장씩 설명하기",
    "delicious 대신 쓸 수 있는 맛 형용사 여덟 개 정리하고 예문 만들기",
    "The last time we ate out으로 시작하는 외식 이야기를 다섯 문장으로 말하기",
  ],
};

export default lesson;
