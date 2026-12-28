import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Describing places you go",
  titleKo: "자주 가는 장소 묘사하기",
  objective: "Describe places you often visit, including where they are, what they're like and why you go.",
  objectiveKo: "자주 가는 장소의 위치, 특징, 분위기와 그곳에 가는 이유를 묘사한다.",
  grammarNote:
    "장소를 말할 때 good, nice만 반복하면 어디를 말해도 똑같이 들려요. 거리(It's about ten minutes from), 유명한 것(It's known for), 분위기(It's always full of), 장점과 이유(The good thing about ... is that) 순서로 말하면 그림이 그려져요. be known for와 be full of는 뒤에 명사가 오고, 전치사를 바꾸면 안 돼요. full with나 famous of가 흔한 실수예요. It's the kind of place where 뒤에는 주어와 동사가 있는 완전한 문장이 와요. 이렇게 where로 장소를 설명하는 긴 문장을 한 번만 써도 IM3-IH다운 답변이 돼요.",
  board: [
    {
      pattern: "It's about [...] from [...], so [...].",
      ko: "그곳은 우리 집에서 5분쯤 걸려서, 저는 거의 매일 가요.",
      en: "It's about five minutes from my house, so I go there almost every day.",
    },
    {
      pattern: "It's known for [...].",
      ko: "그곳은 손으로 만든 두부와 친절한 주인으로 유명해요.",
      en: "It's known for its handmade tofu and friendly owner.",
    },
    {
      pattern: "It's always full of [...].",
      ko: "그곳은 시험 기간이 아니어도 항상 학생들로 가득해요.",
      en: "It's always full of students, even when there are no exams.",
    },
    {
      pattern: "The good thing about [...] is that [...].",
      ko: "그 공원의 좋은 점은 밤에도 안전하다는 거예요.",
      en: "The good thing about the park is that it's safe even at night.",
    },
    {
      pattern: "It's the kind of place where [...].",
      ko: "그곳은 모두가 서로의 이름을 아는 그런 곳이에요.",
      en: "It's the kind of place where everyone knows each other's name.",
    },
  ],
  build: [
    "It's the kind of place where you can relax.",
    "It's the kind of place where you can relax for hours and nobody bothers you.",
    "It's the kind of place where you can relax for hours and nobody bothers you, so I go there with a book whenever I have a day off.",
  ],
  change: [
    ["그곳은 제 사무실에서 두 블록쯤 떨어져 있어서, 저는 점심시간에 걸어가요.", "It's about two blocks from my office, so I walk there at lunchtime."],
    ["그곳은 시내에서 한 시간쯤 걸려서, 우리는 거기서 하룻밤 묵어요.", "It's about an hour from downtown, so we stay there overnight."],
    ["그곳은 아름다운 일몰로 유명해요.", "It's known for its beautiful sunsets."],
    ["그곳은 싸고 신선한 해산물로 유명해요.", "It's known for cheap and fresh seafood."],
    ["그곳은 항상 어린아이가 있는 가족들로 가득해요.", "It's always full of families with young children."],
    ["그곳은 항상 갓 구운 빵 냄새로 가득해요.", "It's always full of the smell of fresh bread."],
    ["이 도서관의 좋은 점은 자정까지 문을 연다는 거예요.", "The good thing about this library is that it's open until midnight."],
    ["그 수영장의 좋은 점은 물이 정말 깨끗하다는 거예요.", "The good thing about the pool is that the water is really clean."],
    ["그곳은 혼자 밥을 먹어도 어색하지 않은 그런 곳이에요.", "It's the kind of place where you can eat alone and not feel awkward."],
    ["그곳은 늘 새로운 것을 발견하는 그런 곳이에요.", "It's the kind of place where you always find something new."],
  ],
  translate: [
    ["그곳은 지하철역에서 10분쯤 걸려서, 차가 필요 없어요.", "It's about ten minutes from the subway station, so you don't need a car."],
    ["그곳은 매운 떡볶이와 긴 줄로 유명해요.", "It's known for spicy rice cakes and long lines."],
    ["그곳은 항상 사진을 찍는 관광객들로 가득해요.", "It's always full of tourists taking pictures."],
    ["우리 동네 체육관의 좋은 점은 한 달에 2만 원밖에 안 한다는 거예요.", "The good thing about our local gym is that it only costs 20,000 won a month."],
    ["그곳은 시간이 천천히 흐르는 그런 곳이에요.", "It's the kind of place where time goes by slowly."],
    ["그곳은 부모님 댁에서 3킬로미터쯤 떨어져 있어서, 우리는 자주 함께 가요.", "It's about three kilometers from my parents' house, so we often go there together."],
    ["그곳은 공항에서 30분쯤 걸려서, 저는 비행 전에 거기 들러요.", "It's about thirty minutes from the airport, so I stop by before my flights."],
    ["그곳은 재미있는 간판이 있는 오래된 가게들로 유명해요.", "It's known for old shops with funny signs."],
    ["그곳은 봄에 열리는 튤립 축제로 유명해요.", "It's known for the tulip festival that takes place in spring."],
    ["그곳은 금요일 밤에 항상 직장인들로 가득해요.", "It's always full of office workers on Friday nights."],
    ["그곳은 항상 오래된 레코드판과 만화책으로 가득해요.", "It's always full of old records and comic books."],
    ["그 시장의 좋은 점은 사기 전에 모든 걸 맛볼 수 있다는 거예요.", "The good thing about the market is that you can taste everything before you buy it."],
    ["그 산책로의 좋은 점은 거의 평평하다는 거예요.", "The good thing about that trail is that it's almost completely flat."],
    ["그곳은 아이들이 자유롭게 뛰어다닐 수 있는 그런 곳이에요.", "It's the kind of place where kids can run around freely."],
    ["그곳은 주인이 손님이 늘 주문하는 걸 기억하는 그런 곳이에요.", "It's the kind of place where the owner remembers your usual order."],
  ],
  listening: [
    ["그곳은 버스 정류장에서 100미터쯤 떨어져 있어서, 비 오는 날에도 쉽게 갈 수 있어요.", "It's about a hundred meters from the bus stop, so it's easy to get there on rainy days."],
    ["그곳은 백 년 된 나무와 그 아래의 작은 연못으로 유명해요.", "It's known for a hundred-year-old tree and the small pond under it."],
    ["그곳은 주말 아침마다 항상 개를 산책시키는 사람들로 가득해요.", "It's always full of people walking their dogs on weekend mornings."],
    ["그 미술관의 좋은 점은 매달 마지막 수요일에 무료라는 거예요.", "The good thing about the art museum is that it's free on the last Wednesday of every month."],
    ["그곳은 휴대폰을 끄고 파도 소리를 듣고 싶어지는 그런 곳이에요.", "It's the kind of place where you want to turn off your phone and listen to the waves."],
  ],
  conversation: [
    ["What park do you go to most often?", "I go to a small park next to the city hall. It's about ten minutes from my house, so I walk there after dinner and use the exercise machines."],
    ["Tell me about a restaurant you like in your area.", "There's a noodle shop called Halmae's near my school. It's known for its cold bean noodles, and it's always full of taxi drivers, so you know the food is good."],
    ["Where do you go when you want to be alone?", "I go to a big secondhand bookstore downtown. It's the kind of place where nobody talks to you, and I can sit on the floor and read for hours."],
    ["What is your neighborhood famous for?", "It's known for furniture shops. There are more than fifty of them on one street, so couples who are getting married come here from all over the city."],
    ["Do you prefer big supermarkets or traditional markets?", "I prefer the traditional market near my home. The good thing about it is that the sellers give you a little extra, and I like chatting with the woman who sells fish."],
    ["Tell me about the gym or sports center you use.", "I use a public sports center that's about fifteen minutes from my office. It's always full of people after seven, so I go at lunchtime when the pool is almost empty."],
    ["What place would you recommend to a visitor in your city?", "I'd recommend the old harbor in Mokpo. It's known for seafood, and you can take a cable car over the water, so it's perfect for a day trip."],
    ["Describe a store you enjoy going to.", "I love a tiny stationery store in my neighborhood. It's always full of colorful pens and stickers, and the owner lets you try everything, so I never leave empty-handed."],
    ["Where did you go last weekend, and what was it like?", "I went to a strawberry farm with my niece. It was about an hour from our house, so we left early. She ate more strawberries than she put in her basket!"],
    ["Is there a place near you that you don't like to visit?", "I don't like the big shopping mall by the highway. It's always full of people, and parking takes forever, so I only go there when I really need something."],
  ],
  speaking: [
    [
      "Tell me about a place you often go to in your free time. Where is it, what does it look like, and why do you like it?",
      "I often go to a small lake called Eunpa in Gunsan. It's about fifteen minutes from my apartment by bike, so I go there two or three times a week. It's known for a long wooden bridge that lights up at night. There's a path around the lake, and it's always full of joggers and couples holding hands. On one side, there are cherry trees, and on the other side, there are a few places that sell hot corn and coffee. The good thing about the lake is that it's beautiful in every season. Last January, it froze a little, and I saw a duck sliding on the ice. It's the kind of place where I can forget about work, so I always feel better when I ride home.",
    ],
    [
      "Tell me about a memorable visit to a park, a market or another public place. What happened there, and why do you still remember it?",
      "I still remember a visit to a night market in Daegu three summers ago. It was about ten minutes from our hotel, so my sister and I walked there after we checked in. It's known for street food, and it was full of people carrying paper plates. We ordered grilled squid, and while we were looking for a place to sit, an old couple waved at us and shared their table. They told us that they came there every year on their wedding anniversary. We talked for more than an hour, and they even bought us dessert. When we said goodbye, the woman gave my sister her paper fan because it was so hot. It's the kind of place where strangers become friends, and my sister still uses that fan every summer.",
    ],
  ],
  mistakes: [
    ["The market is always full with people on Sundays.", "The market is always full of people on Sundays.", "'~로 가득하다'는 full with가 아니라 full of예요."],
    ["The town is famous of its hot springs.", "The town is famous for its hot springs.", "유명한 이유를 말할 때는 famous for, known for를 써요."],
    ["I often go to there with my children.", "I often go there with my children.", "there에는 이미 '~에'의 뜻이 있어서 to를 붙이지 않아요."],
    ["It's a place where I like to visit in winter.", "It's a place that I like to visit in winter.", "visit의 목적어가 빠져 있으므로 where가 아니라 that을 써요. where 뒤에는 완전한 문장이 와요."],
    ["It takes ten minutes by walk from my house to the park.", "It takes ten minutes on foot from my house to the park.", "'걸어서'는 by walk가 아니라 on foot이에요."],
    ["The good thing about the beach is that very quiet.", "The good thing about the beach is that it's very quiet.", "is that 뒤에는 주어와 동사가 필요해요. it's를 빼면 안 돼요."],
    ["There have many trees and benches in the park.", "There are many trees and benches in the park.", "'~이 있다'는 There have가 아니라 There are예요."],
    ["The mall is near from the subway station.", "The mall is near the subway station.", "near 뒤에는 from 없이 장소가 바로 와요. 거리를 말할 때만 ten minutes from처럼 써요."],
  ],
  challenge: {
    translate: [
      ["그곳은 우리 아파트에서 20분쯤 걸려서, 저는 보통 주말 아침에 음악을 들으며 뛰어가요.", "It's about twenty minutes from our apartment, so I usually run there on weekend mornings while listening to music."],
      ["그곳은 바다가 보이는 좁은 계단길로 유명한데, 여름에는 올라가기가 꽤 힘들어요.", "It's known for its narrow stairs with an ocean view, but they're pretty hard to climb in summer."],
      ["그곳은 항상 싼 물건을 찾는 사람들로 가득해서, 저는 문을 여는 9시 전에 도착하려고 해요.", "It's always full of people looking for bargains, so I try to get there before it opens at nine."],
      ["그 온천의 좋은 점은 눈이 내리는 동안 밖에서 따뜻한 물에 앉아 있을 수 있다는 거예요.", "The good thing about the hot spring is that you can sit outside in warm water while it's snowing."],
      ["그곳은 차 한 잔을 마시러 들어갔다가 주인과 두 시간 동안 이야기하게 되는 그런 곳이에요.", "It's the kind of place where you go in for a cup of tea and end up talking with the owner for two hours."],
    ],
    converse: [
      ["Tell me about a popular place in your city. Where is it, what is it known for, and do you like going there?", "The most popular place in my city is a street full of old hanok houses. It's about twenty minutes from the train station, so most visitors walk there. It's known for rice wine and chocolate pies. I like going there on weekday mornings because it's quiet, but on Saturdays it's always full of tourists in rented hanbok, and you can hardly move."],
      ["Describe a place you used to go to as a child. What did you do there, and is it still there now?", "When I was a child, I often went to a comic book shop behind my school. It was dark and dusty, but it was the kind of place where every kid felt welcome. The owner let us read for two hours if we bought one snack. Unfortunately, it closed about ten years ago, and now there's a phone store there. I still think about it whenever I walk by."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기 (거리, 유명한 것, 분위기, 이유를 모두 넣기)",
    "자주 가는 곳 세 군데를 It's about ... from ..., so ...로 소개하기",
    "It's the kind of place where ... 문장을 다섯 개 만들고 where 뒤에 주어와 동사가 있는지 확인하기",
    "good과 nice를 쓰지 않고 좋아하는 식당을 30초 동안 설명하기",
  ],
};

export default lesson;
