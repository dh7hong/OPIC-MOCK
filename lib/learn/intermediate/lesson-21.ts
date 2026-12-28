import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Travel",
  titleKo: "여행",
  objective: "Talk about trips you've taken, how you prepare, where you stayed and why you'd go back.",
  objectiveKo: "다녀온 여행, 준비 과정, 숙소, 다시 가고 싶은 이유를 말한다.",
  grammarNote:
    "여행 답변은 경험 횟수(I've been to ... times), 준비 습관(Before a trip, I always ...), 숙소(We stayed at ..., which was ...), 최고의 순간(One of the best things we ... was ...), 다시 가고 싶은 이유(I'd love to go back to ... because ...)로 이어 가면 돼요. 다녀온 경험은 have gone to가 아니라 have been to이고, 언제 갔는지 말하는 순간 과거형으로 바꿔야 해요. one of the best 뒤에는 복수 명사가 오지만 동사는 단수 was예요. 쉼표 뒤의 which로 설명을 덧붙이면 짧은 두 문장이 하나로 이어져서 IM3-IH다운 자연스러운 흐름이 만들어져요.",
  board: [
    {
      pattern: "I've been to [...] [...] times.",
      ko: "저는 부산에 열 번쯤 가 봤어요.",
      en: "I've been to Busan about ten times.",
    },
    {
      pattern: "Before a trip, I always [...].",
      ko: "여행 전에 저는 항상 가져갈 것을 모두 목록으로 만들어요.",
      en: "Before a trip, I always make a list of everything I need to bring.",
    },
    {
      pattern: "We stayed at [...], which was [...].",
      ko: "우리는 작은 게스트하우스에 묵었는데, 바닷가에서 겨우 몇 걸음 거리였어요.",
      en: "We stayed at a small guesthouse, which was only a few steps from the beach.",
    },
    {
      pattern: "One of the best things we [...] was [...].",
      ko: "우리가 먹은 것 중 최고는 시장에서 산 신선한 망고였어요.",
      en: "One of the best things we ate was the fresh mango from the market.",
    },
    {
      pattern: "I'd love to go back to [...] because [...].",
      ko: "사람들이 너무 친절했기 때문에 대만에 꼭 다시 가고 싶어요.",
      en: "I'd love to go back to Taiwan because the people were so kind.",
    },
  ],
  build: [
    "We stayed at a farmhouse.",
    "We stayed at a farmhouse, which was surrounded by apple trees.",
    "We stayed at a farmhouse, which was surrounded by apple trees, and the owner let us pick as many apples as we wanted.",
  ],
  change: [
    ["저는 싱가포르에 두 번 가 봤어요.", "I've been to Singapore two times."],
    ["제 언니가 거기 살아서 저는 밴쿠버에 세 번 가 봤어요.", "I've been to Vancouver three times because my older sister lives there."],
    ["여행 전에 저는 항상 날씨를 확인해요.", "Before a trip, I always check the weather."],
    ["여행 전에 저는 항상 이웃에게 고양이 밥을 부탁해요.", "Before a trip, I always ask my neighbor to feed my cat."],
    ["우리는 산속의 통나무집에 묵었는데, 밤에 꽤 추웠어요.", "We stayed at a cabin in the mountains, which was pretty cold at night."],
    ["우리는 공항 근처 호텔에 묵었는데, 비싸지만 편리했어요.", "We stayed at a hotel near the airport, which was expensive but convenient."],
    ["우리가 한 것 중 최고는 일출을 보러 일찍 일어난 것이었어요.", "One of the best things we did was getting up early to see the sunrise."],
    ["우리가 본 것 중 최고는 사막 위의 별들이었어요.", "One of the best things we saw was the stars over the desert."],
    ["하루밖에 있지 않았기 때문에 경주에 꼭 다시 가고 싶어요.", "I'd love to go back to Gyeongju because I only spent one day there."],
    ["국수가 정말 맛있었기 때문에 베트남에 꼭 다시 가고 싶어요.", "I'd love to go back to Vietnam because the noodles were delicious."],
  ],
  translate: [
    ["저는 일 때문에 독일에 네 번 가 봤어요.", "I've been to Germany four times for work."],
    ["여행 전에 저는 항상 여권 사진을 휴대폰으로 찍어 둬요.", "Before a trip, I always take a picture of my passport with my phone."],
    ["우리는 오래된 한옥에 묵었는데, 조용하고 아름다웠어요.", "We stayed at an old hanok, which was quiet and beautiful."],
    ["우리가 산 것 중 최고는 손으로 만든 담요였어요.", "One of the best things we bought was a handmade blanket."],
    ["제 딸이 그곳의 동물원을 아주 좋아했기 때문에 시드니에 꼭 다시 가고 싶어요.", "I'd love to go back to Sydney because my daughter loved the zoo there."],
    ["저는 여수에 여러 번 가 봤지만, 겨울에는 한 번도 간 적이 없어요.", "I've been to Yeosu many times, but I've never gone in winter."],
    ["저는 그 섬에 여섯 번 가 봐서 이제 지도가 필요 없어요.", "I've been to that island six times, so I don't need a map anymore."],
    ["여행 전에 저는 항상 그곳에서 살았던 사람들이 쓴 글을 읽어요.", "Before a trip, I always read posts by people who've lived there."],
    ["돈을 많이 갖고 다니는 걸 싫어하지만, 여행 전에 저는 항상 현금을 조금 바꿔요.", "I hate carrying a lot of money, but before a trip, I always exchange a little cash."],
    ["우리는 호숫가 캠핑장에 묵었는데, 텐트들로 꽉 차 있었어요.", "We stayed at a campground by the lake, which was full of tents."],
    ["우리는 제 삼촌 댁에 묵었는데, 시내에서 한 시간 거리였어요.", "We stayed at my uncle's house, which was an hour from downtown."],
    ["우리가 해 본 것 중 최고는 강에서 카약을 탄 것이었어요.", "One of the best things we tried was kayaking on the river."],
    ["우리가 방문한 것 중 최고는 폭포 옆에 있는 작은 절이었어요.", "One of the best things we visited was a little temple next to a waterfall."],
    ["거기서 혼자 여행하는 게 안전하게 느껴졌기 때문에 포르투갈에 꼭 다시 가고 싶어요.", "I'd love to go back to Portugal because I felt safe traveling alone there."],
    ["비 때문에 정상까지 못 갔기 때문에 설악산에 꼭 다시 가고 싶어요.", "I'd love to go back to Mount Seorak because the rain kept us from reaching the top."],
  ],
  listening: [
    ["저는 후쿠오카에 다섯 번 가 봤고, 갈 때마다 같은 라멘 가게에 들러요.", "I've been to Fukuoka five times, and I stop by the same ramen shop every time."],
    ["여행 전에 저는 항상 제 여행 가방의 무게를 재는데, 한 번 추가 요금을 내야 했거든요.", "Before a trip, I always weigh my suitcase because I once had to pay extra."],
    ["우리는 야시장 바로 옆 호스텔에 묵었는데, 재미있었지만 엄청 시끄러웠어요.", "We stayed at a hostel right next to the night market, which was fun but extremely loud."],
    ["우리가 한 것 중 최고는 현지 할머니에게 요리 수업을 받은 것이었어요.", "One of the best things we did was taking a cooking class from a local grandmother."],
    ["카메라 배터리가 첫날에 다 닳았기 때문에 그 마을에 꼭 다시 가고 싶어요.", "I'd love to go back to that village because my camera battery died on the first day."],
  ],
  conversation: [
    ["Which city have you traveled to most often?", "I've been to Jeonju about eight times. My college roommate runs a small guesthouse there, so I always have a free bed. We usually talk all night and then have bean sprout soup in the morning."],
    ["How do you get ready for a trip?", "Before a trip, I always pack two days early because I forget things when I'm in a hurry. I also download a map of the area. That way, I can find my hotel without the internet."],
    ["Tell me about a place where you stayed on a trip.", "On our trip to Gangwon Province, we stayed at a former elementary school, which was turned into a hostel. We slept in an old classroom with a blackboard. My kids drew on it every night."],
    ["What was the best part of your last vacation?", "One of the best things we did was renting bikes and riding around the island. It took about four hours because we kept stopping to take pictures. My legs hurt, but the view was amazing."],
    ["Is there a place you'd like to visit again?", "I'd love to go back to Prague because I was there on a business trip and only saw the inside of an office. I walked across the famous bridge once, at midnight. Next time, I want a whole week."],
    ["Do you like traveling alone or with other people?", "I like traveling with my mom because she talks to everyone. Last year in Tongyeong, she made friends with a fisherman, and he gave us fresh oysters. That never happens when I travel alone."],
    ["Has anything ever gone wrong while you were traveling?", "Yes, my suitcase didn't arrive when I flew to Rome. I had to wear the same shirt for two days, so I looked terrible in every picture. Now I always keep extra clothes in my backpack."],
    ["Do you like to plan everything or just go?", "I only plan the hotel and the transportation. If I plan every hour, it feels like work. The best restaurant I found in Spain was one we walked into because it started raining."],
    ["Where did your family go on vacation when you were young?", "We went to my aunt's house on the east coast every August. There were nine of us in one room, so it was hot and noisy. But my cousins and I swam all day, and I loved it."],
    ["What do you usually bring back from your trips?", "I bring back a magnet from every place, and my refrigerator is almost full. They're cheap and easy to carry. When I make coffee in the morning, I look at them and remember each trip."],
  ],
  speaking: [
    [
      "Tell me about a trip you'll never forget. Where did you go, who did you go with, and what did you do there?",
      "The trip I'll never forget was to Hokkaido, Japan, three winters ago. I've been to Japan four times, but that was the first time I went with my father. He'd just retired, so I wanted to do something special for him. We stayed at a family-run inn, which was old but really warm. There was snow up to my waist outside. One of the best things we did was sitting in the outdoor hot spring at night while it was snowing. My father is a quiet man, but he talked for two hours about his childhood. I'd never heard most of those stories. The next day, we got lost on the way to the train station, and an old lady drove us there in her truck. I'd love to go back to Hokkaido because I want to thank her, and I want to hear more of my father's stories.",
    ],
    [
      "What do you usually do to prepare for a trip? Tell me everything you do from the time you decide to go.",
      "I'm a careful person, so I start preparing about a month early. First, I book the flight, because the price goes up if I wait too long. Then I look for a place to stay, and I read the bad reviews before the good ones. After that, I choose one thing I really want to do each day, and I leave the rest of the day open. A few days before I leave, I check the weather and start packing. Before a trip, I always put a pair of slippers and some instant noodles in my suitcase. My friends laugh at me, but they always ask me for noodles on the third day. The night before, I charge my phone and set two alarms, because I missed a flight to Bangkok once. Once I'm on the plane, I can finally relax.",
    ],
  ],
  mistakes: [
    ["I've been Paris twice, and I want to go again.", "I've been to Paris twice, and I want to go again.", "가 본 경험은 have been to + 장소로 말해요. to를 빼면 안 돼요."],
    ["I've been to Osaka two years ago.", "I went to Osaka two years ago.", "two years ago처럼 정확한 과거 시점이 있으면 과거형을 써요."],
    ["One of the best thing we did was a boat tour.", "One of the best things we did was a boat tour.", "one of the 뒤에는 복수 명사가 와요."],
    ["We stayed in Danang during five days.", "We stayed in Danang for five days.", "숫자로 기간을 말할 때는 during이 아니라 for를 써요."],
    ["I want to travel to abroad next year.", "I want to travel abroad next year.", "abroad는 부사라서 앞에 to를 쓰지 않아요."],
    ["We stayed at a nice hotel, that was near the station.", "We stayed at a nice hotel, which was near the station.", "쉼표 뒤에 설명을 덧붙일 때는 that이 아니라 which를 써요."],
    ["We went to there by train last summer.", "We went there by train last summer.", "there는 이미 '거기에'라는 뜻이라서 to가 필요 없어요."],
    ["The travel to Greece was the best trip of my life.", "The trip to Greece was the best trip of my life.", "한 번의 구체적인 여행은 travel이 아니라 trip이라고 해요."],
  ],
  challenge: {
    translate: [
      ["저는 제주도에 열두 번쯤 가 봤지만, 섬이 계절마다 완전히 달라 보여서 한 번도 지루했던 적이 없어요.", "I've been to Jeju about twelve times, but I've never been bored because the island looks completely different every season."],
      ["여행 전에 저는 항상 부모님께 제 일정을 보내는데, 제가 어디 있는지 모르면 두 분이 걱정하시기 때문이에요.", "Before a trip, I always send my schedule to my parents because they worry if they don't know where I am."],
      ["우리는 언덕 꼭대기에 있는 아파트에 묵었는데, 짐을 들고 백 개의 계단을 올라가기 전까지는 완벽했어요.", "We stayed at an apartment on top of a hill, which was perfect until we had to climb a hundred stairs with our bags."],
      ["우리가 한 것 중 최고는 휴대폰을 호텔에 두고 하루 종일 오래된 거리들을 그냥 걸어 다닌 것이었어요.", "One of the best things we did was leaving our phones at the hotel and just walking around the old streets all day."],
      ["지난번에는 너무 바빠서 박물관을 하나도 못 봤기 때문에 런던에 꼭 다시 가고 싶어요.", "I'd love to go back to London because I was so busy last time that I didn't see a single museum."],
    ],
    converse: [
      ["Compare a trip you took recently with a trip you took when you were younger. What was different, and which one did you enjoy more?", "When I was twenty-two, I traveled around India for a month with a backpack. I slept on night trains and spent almost nothing. Last fall, I went to Hawaii with my wife, and we stayed at a resort, which was very comfortable. We mostly read by the pool. I enjoyed Hawaii, but I think I had more fun in India, because something surprising happened every day."],
      ["Where would you take a visitor from another country? How would you get there, and what would you do together?", "I'd take them to Suncheon Bay because it's different from Seoul. We'd take the fast train early in the morning, which takes about three hours. First, we'd walk through the tall grass on the wooden path, and then we'd have a big country-style lunch. We'd stay until sunset because that's when the birds come back. I've been there three times, and it still surprises me."],
    ],
  },
  homework: [
    "D01을 70초 동안 녹음하기",
    "가 본 도시 다섯 곳을 I've been to ... times로 말하고, 마지막으로 간 때를 과거형으로 덧붙이기",
    "묵었던 숙소 세 곳을 ..., which was를 써서 묘사하기",
    "여행 준비 과정을 first, then, after that을 써서 여섯 문장으로 말하기",
  ],
};

export default lesson;
