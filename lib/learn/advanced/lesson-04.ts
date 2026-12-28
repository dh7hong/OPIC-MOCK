import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Describing places in depth",
  titleKo: "장소를 깊이 있게 묘사하기",
  objective: "Describe a place in a clear spatial order, with atmosphere and precise detail.",
  objectiveKo: "공간의 순서에 따라 분위기와 구체적인 세부 내용을 담아 장소를 묘사한다.",
  grammarNote:
    "장소 묘사는 카메라처럼 움직여야 해요. 들어서는 순간의 첫인상(The first thing you notice), 눈길이 가는 순서(As you go further in), 위치와 모습(Tucked away ..., with ... -ing), 마지막으로 분위기(It has a ... feel to it)로 이어 가세요. There is를 계속 반복하면 물건 목록처럼 들리는 것이 흔한 함정이에요. with + 명사 + -ing나 과거분사를 쓰면 두 문장을 하나로 묶을 수 있는데, 스스로 하는 동작은 -ing, 당한 상태는 과거분사예요. 순서와 분위기가 있는 묘사는 문장 나열을 문단으로 바꿔 줘서 AL다운 답변이 돼요.",
  board: [
    {
      pattern: "The first thing you notice when you [...] is [...].",
      ko: "안에 들어가면 가장 먼저 눈에 띄는 건 갓 볶은 커피 향이에요.",
      en: "The first thing you notice when you walk in is the smell of freshly roasted coffee.",
    },
    {
      pattern: "As you [...], you'll see [...].",
      ko: "계단을 올라가면, 오래된 흑백 사진으로 덮인 벽이 보일 거예요.",
      en: "As you go up the stairs, you'll see a wall covered with old black-and-white photos.",
    },
    {
      pattern: "Tucked away [...], [...].",
      ko: "좁은 골목 안에 숨어 있어서, 그 서점은 그냥 지나치기 쉬워요.",
      en: "Tucked away in a narrow alley, the bookstore is easy to walk right past.",
    },
    {
      pattern: "[...], with [...] -ing [...].",
      ko: "방은 작지만 아늑하고, 커다란 창문이 정원을 내려다보고 있어요.",
      en: "The room is small but cozy, with a big window looking out over the garden.",
    },
    {
      pattern: "It has a [...] feel to it, almost as if [...].",
      ko: "그곳은 따뜻하고 예스러운 느낌이 있어서, 마치 시간이 멈춘 것 같아요.",
      en: "It has a warm, old-fashioned feel to it, almost as if time had stopped.",
    },
  ],
  build: [
    "There's a teahouse on the hill.",
    "There's a teahouse on the hill behind my office, with a wooden porch facing the valley.",
    "There's a teahouse on the hill behind my office, with a wooden porch facing the valley, and it has such a peaceful feel to it that people automatically lower their voices.",
  ],
  change: [
    ["문을 열면 가장 먼저 눈에 띄는 건 방이 얼마나 밝은지예요.", "The first thing you notice when you open the door is how bright the room is."],
    ["역에서 나오면 가장 먼저 눈에 띄는 건 거대한 은행나무 한 그루예요.", "The first thing you notice when you leave the station is a huge ginkgo tree."],
    ["강을 따라 걷다 보면, 물가에 조용히 앉아 있는 낚시꾼들이 보일 거예요.", "As you walk along the river, you'll see fishermen sitting quietly by the water."],
    ["로비를 지나가면, 왼쪽에 작은 실내 정원이 보일 거예요.", "As you pass through the lobby, you'll see a small indoor garden on your left."],
    ["주차장 뒤에 숨어 있는 그 국숫집에는 간판조차 없어요.", "Tucked away behind a parking lot, the noodle shop doesn't even have a sign."],
    ["두 고층 건물 사이에 숨어 있는 그 작은 절은 놀랄 만큼 평화로워요.", "Tucked away between two skyscrapers, the little temple is surprisingly peaceful."],
    ["식당은 언제나 시끌벅적하고, 웨이터들이 테이블 사이를 바쁘게 오가요.", "The restaurant is always lively, with waiters rushing back and forth between the tables."],
    ["제 책상은 구석에 있고, 책 더미가 공간의 절반을 차지하고 있어요.", "My desk is in the corner, with a pile of books taking up half the space."],
    ["그 카페는 조용하고 진지한 느낌이 있어서, 마치 모두가 시험공부를 하는 것 같아요.", "The café has a quiet, serious feel to it, almost as if everyone were studying for an exam."],
    ["그 마을은 꿈같은 느낌이 있어서, 마치 그림 속으로 걸어 들어간 것 같아요.", "The village has a dreamy feel to it, almost as if you'd walked into a painting."],
  ],
  translate: [
    ["우리 집에 오면 가장 먼저 눈에 띄는 건 현관 옆에 쌓인 신발 더미예요.", "The first thing you notice when you visit us is the pile of shoes by the door."],
    ["모퉁이를 돌면, 알록달록한 문이 있는 작은 집들이 줄지어 있는 게 보일 거예요.", "As you turn the corner, you'll see a row of little houses with colorful doors."],
    ["지하에 숨어 있는 그 재즈 바는 밖에서 보면 꼭 창고처럼 보여요.", "Tucked away in a basement, the jazz bar looks just like a storage room from outside."],
    ["바닷가는 저녁에 가장 아름다운데, 해가 섬들 뒤로 천천히 져요.", "The beach is most beautiful in the evening, with the sun slowly setting behind the islands."],
    ["그 사무실은 현대적이고 차가운 느낌이 있어서, 마치 아무도 거기서 실제로 일하지 않는 것 같아요.", "The office has a modern, chilly feel to it, almost as if nobody actually worked there."],
    ["그 시장에 도착하면 가장 먼저 귀에 들어오는 건 상인들이 외치는 소리예요.", "The first thing you notice when you get to the market is the sound of vendors shouting."],
    ["제 방에 들어오면 가장 먼저 눈에 띄는 건 벽 한 면 전체를 채운 지도예요.", "The first thing you notice when you enter my room is the map filling one whole wall."],
    ["산길을 따라 올라가다 보면, 나무 사이로 도시 전체가 보일 거예요.", "As you climb the trail, you'll see the entire city through gaps in the trees."],
    ["안쪽으로 더 들어가면, 요리사가 손으로 면을 뽑고 있는 열린 주방이 보일 거예요.", "As you go further inside, you'll see an open kitchen where a chef pulls noodles by hand."],
    ["캠퍼스 뒤쪽에 숨어 있는 그 벤치는 제가 생각하러 가던 곳이었어요.", "Tucked away at the back of the campus, that bench was where I went to think."],
    ["산속 깊이 숨어 있는 그 온천은 차 없이는 가기 어려워요.", "Tucked away deep in the mountains, the hot spring is hard to reach without a car."],
    ["그 공원은 토요일마다 붐비고, 아이들이 분수 주위를 뛰어다녀요.", "The park is packed on Saturdays, with children running around the fountain."],
    ["우리 거실은 단순하고, 커다란 나무 식탁이 한가운데 놓여 있어요.", "Our living room is simple, with a large wooden table sitting right in the middle."],
    ["그 호텔은 가정집 같은 느낌이 있어서, 마치 이모 집에 머무는 것 같았어요.", "The hotel had a homey feel to it, almost as if we were staying at our aunt's house."],
    ["그 거리는 밤에 활기찬 느낌이 있어서, 마치 매일이 축제인 것 같아요.", "The street has an energetic feel to it at night, almost as if every day were a festival."],
  ],
  listening: [
    ["그 도서관에 들어가면 가장 먼저 눈에 띄는 건 높은 유리 천장인데, 비 오는 날에는 빗소리까지 들려요.", "The first thing you notice when you enter the library is the high glass ceiling, and on rainy days, you can even hear the rain."],
    ["다리를 건너면 오른쪽에 낡은 창고가 하나 보일 텐데, 지금은 젊은 화가들이 작업실로 쓰고 있어요.", "As you cross the bridge, you'll see an old warehouse on your right that young painters are now using as a studio."],
    ["아파트 단지 뒤에 숨어 있어서, 그 텃밭은 십 년 넘게 거기 산 사람들에게조차 비밀이에요.", "Tucked away behind the apartment complex, the vegetable garden is a secret even to people who've lived there for over ten years."],
    ["그 역은 아침이면 정신이 없는데, 사람들이 사방으로 뛰어다니고 안내 방송이 끊임없이 나와요.", "The station is chaotic in the morning, with people running in every direction and announcements playing nonstop."],
    ["그 동네는 정말 여유로운 느낌이 있어서, 마치 거기 사는 사람들은 아무도 갈 곳이 없는 것 같아요.", "The neighborhood has a really laid-back feel to it, almost as if nobody who lives there has anywhere to be."],
  ],
  conversation: [
    ["Describe the room where you spend the most time.", "I spend most of my time in my kitchen, believe it or not. It's narrow, with a small round table squeezed in by the window. The light is lovely in the morning, so I even work there."],
    ["What does the street in front of your home look like?", "It's a quiet one-way street lined with cherry trees. There's a laundromat across from my building and a tiny flower shop next to it, with buckets of flowers spilling out onto the sidewalk most of the year."],
    ["Tell me about a café or restaurant with an unusual atmosphere.", "There's a café in Seongsu that used to be a shoe factory. They kept the old machines and the cracked concrete floor. It has a rough, unfinished feel to it, but the chairs are comfortable, and the lighting is really soft."],
    ["What is your workplace or school like?", "My office is on the twelfth floor, and it's one big open space. The first thing you notice is the noise, because the sales team is right by the door. Luckily, my desk is at the far end, facing the river."],
    ["Describe a place where you go to be alone.", "Tucked away behind my apartment building, there's a short trail that leads up to a wooden platform. Hardly anyone goes there on weekdays. I sit there for twenty minutes or so, and all you can hear is birds and distant traffic."],
    ["What did the house you grew up in look like?", "It was a one-story house with a blue gate and a persimmon tree in the yard. My brother and I shared a room at the back that was freezing in winter. It's gone now, but I could still draw every corner."],
    ["Describe a place you visited that was different from what you'd imagined.", "I'd imagined Venice would be romantic and quiet. In reality, it was packed, with tour groups blocking every bridge. But early in the morning, before the crowds came out, it looked exactly like the pictures I'd seen."],
    ["What is the most beautiful natural place you've seen in your country?", "For me, it's the green tea fields in Boseong. They look like giant stairs, with row after row of bushes curving around the hills. I went there at dawn, and the mist was still hanging over everything."],
    ["Tell me about the busiest place in your city.", "That would have to be Gangnam Station on a Friday night. There are giant screens flashing on every side, and you basically move with the crowd. It's exciting for about half an hour, and then I want to go home."],
    ["If you could redesign one public place in your town, what would it look like?", "I'd redesign the plaza in front of our city hall. Right now, it's just a flat stretch of concrete. I'd put trees along both sides, with benches facing each other, so that people would actually stop and talk."],
  ],
  speaking: [
    [
      "Describe a place you know very well, such as a café, a park or a shop. What does it look like, and what is the atmosphere like?",
      "I'd like to tell you about a bookstore near my office called The Attic. Tucked away on the third floor of an old building, it's really easy to miss, because the only sign is a wooden arrow by the stairs. The first thing you notice when you walk in is the smell, sort of a mix of old paper and coffee. The ceiling is low and slanted, with wooden beams running across it, so tall people have to be careful. As you go further in, you'll see a long table where people read, and behind that, there's a window seat with cushions. That's my spot. I found the place by accident two years ago, when I was hiding from a sudden downpour, and I ended up staying until it closed. The owner didn't say a word. She just put a cup of tea next to me. It has such a calm feel to it, almost as if you were sitting in a friend's living room. I've been going there every Friday since then, and whenever work gets too much, just thinking about that window seat makes me feel better.",
    ],
    [
      "Tell me about your home. Walk me through it, and explain which part of it you like best and why.",
      "Sure, let me walk you through it. I live in a two-bedroom apartment on the ninth floor with my wife and our cat. When you come in, there's a short hallway with a shoe cabinet on one side and a mirror on the other. As you walk through it, the space suddenly opens up into the living room, with a whole wall of plants instead of a TV. A couple of vines hang down from the shelves, so it feels a bit like a greenhouse. The kitchen is on the right, separated by a narrow counter where we eat breakfast. The bedrooms are at the back, and they're pretty ordinary, to be honest. What I like best, though, is the balcony. When we moved in, it was full of junk that the previous owner had left behind. We spent an entire weekend clearing it out, and we put in a wooden floor ourselves. Now, on summer evenings, we sit out there watching the trains go by. It's tiny, but it's the one spot in our home where neither of us ever looks at a phone.",
    ],
  ],
  mistakes: [
    ["The café is located at a quiet street near my office.", "The café is located on a quiet street near my office.", "거리 위의 위치에는 on a street를 써요. at은 정확한 주소나 지점에 써요."],
    ["We bought some new furnitures for the living room.", "We bought some new furniture for the living room.", "furniture는 셀 수 없는 명사라서 -s를 붙이지 않아요."],
    ["The room is cozy, with a big window faces the park.", "The room is cozy, with a big window facing the park.", "with + 명사 뒤에는 동사의 현재형이 아니라 -ing 형태를 써요."],
    ["The restaurant was small, but it was very mood.", "The restaurant was small, but it was very romantic.", "mood는 명사라서 형용사로 쓸 수 없어요. 어떤 분위기인지 romantic, cozy처럼 형용사로 말해요."],
    ["The walls are covering with old movie posters.", "The walls are covered with old movie posters.", "벽은 포스터로 '덮여 있는' 상태이므로 과거분사 covered를 써요."],
    ["In the corner of the room stands two tall lamps.", "In the corner of the room stand two tall lamps.", "장소가 앞에 나와도 주어는 two tall lamps라서 동사는 복수형 stand예요."],
    ["My room has a nice view for the mountains.", "My room has a nice view of the mountains.", "'~가 보이는 전망'은 a view of라고 해요."],
    ["It feels like as if you were in another country.", "It feels as if you were in another country.", "like와 as if는 같은 역할이라서 하나만 써요."],
  ],
  challenge: {
    translate: [
      ["그 카페에 들어가면 가장 먼저 눈에 띄는 건 천장에 매달린 수백 권의 책인데, 바람이 불 때마다 책장이 살짝 흔들려요.", "The first thing you notice when you walk into the café is hundreds of books hanging from the ceiling, with their pages moving slightly whenever there's a breeze."],
      ["골목 끝까지 걸어가면 담쟁이덩굴로 뒤덮인 벽돌집이 보일 텐데, 제 할머니가 거의 오십 년 동안 사셨던 곳이에요.", "As you walk to the end of the alley, you'll see a brick house covered in ivy, and that's where my grandmother lived for almost fifty years."],
      ["두 산 사이에 숨어 있어서 그 마을에는 휴대폰 신호가 거의 잡히지 않는데, 바로 그 점 때문에 지친 직장인들이 주말마다 찾아가요.", "Tucked away between two mountains, the village gets almost no phone signal, and that's exactly why exhausted office workers go there every weekend."],
      ["제가 묵었던 방은 가구가 거의 없이 단순했지만, 파도가 바로 창문 아래에서 부서지고 있어서 밤새 바다 소리를 들을 수 있었어요.", "The room I stayed in was simple, with hardly any furniture, but with the waves breaking right below the window, I could hear the ocean all night long."],
      ["그 기차역은 이제 쓰이지 않지만 여전히 외로운 느낌이 있어서, 마치 누군가 아직도 오지 않을 기차를 기다리고 있는 것 같아요.", "The train station isn't used anymore, but it still has a lonely feel to it, almost as if somebody were still waiting for a train that will never come."],
    ],
    converse: [
      ["Think of a place you know that has changed a lot. What did it look like before, what does it look like now, and how do you feel about the change?", "There's an old railway line in my city that's been turned into a park. When I was in school, it was just rusty tracks with weeds growing between them, and we weren't allowed to go near it. Now there's a walking path about six kilometers long, with cafés and small galleries on both sides. They left some of the tracks in the ground, which I really like. I have mixed feelings about it, though. It's beautiful, and my kids love it, but the little repair shops that used to be there are gone, and I miss them."],
      ["Describe a place where you had a wonderful meal. What was around you, what was the mood like, and what made the meal so good?", "A couple of years ago, I had dinner at a tiny seafood place in Tongyeong. It was right on the harbor, with fishing boats rocking about ten steps from our table. There were only four tables, all plastic, and the owner's radio was playing old songs. It had a completely unpretentious feel to it. We'd ordered grilled fish, but the owner kept bringing us things we hadn't asked for, like sea squirts and a bowl of clam soup. The food was incredibly fresh, but honestly, it was her generosity that made it the best meal of my life."],
    ],
  },
  homework: [
    "D01을 90초 동안 녹음하기 (There is는 두 번까지만 쓰기)",
    "휴대폰에서 장소 사진 한 장을 골라 입구부터 안쪽까지 순서대로 묘사하기",
    "with + 명사 + -ing를 써서 내 방을 묘사하는 문장 다섯 개 말하기",
    "good, nice, beautiful 대신 쓸 수 있는 분위기 형용사 여섯 개 정리하기",
  ],
};

export default lesson;
