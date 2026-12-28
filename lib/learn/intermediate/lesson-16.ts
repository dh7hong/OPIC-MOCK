import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Comparing two things",
  titleKo: "두 가지 비교하기",
  objective: "Compare two places, people or things by saying what is similar, what is different, and which you prefer.",
  objectiveKo: "두 장소, 사람, 물건의 비슷한 점과 다른 점, 그리고 더 좋아하는 쪽을 말하며 비교한다.",
  grammarNote:
    "비교는 '비슷한 점 → 다른 점 → 내 선택' 순서로 말하면 깔끔해요. as와 as 사이에는 비교급이 아니라 원래 형용사를 써요(as expensive as). 비교급을 강조할 때 very는 쓸 수 없고 much나 a lot을 써요. more easier처럼 비교급을 두 번 쓰는 것도 흔한 실수예요. Compared to 뒤에는 명사를 쓰고, I'd rather 뒤에는 to 없이 동사원형을 써요. 또 한국어로는 '서울 날씨는 부산보다'라고 해도, 영어에서는 the weather in Busan처럼 같은 종류끼리 비교해야 해요. 비교 문제는 시험 후반부에 자주 나와서, 이 패턴에 익숙해지면 IM3-IH를 받는 데 큰 힘이 돼요.",
  board: [
    {
      pattern: "[...] isn't as [...] as [...].",
      ko: "제 새 아파트는 예전 아파트만큼 넓지 않아요.",
      en: "My new apartment isn't as big as my old one.",
    },
    {
      pattern: "Both [...] and [...] are [...], but [...].",
      ko: "제 아들과 딸은 둘 다 똑똑하지만, 성격은 아주 달라요.",
      en: "Both my son and my daughter are smart, but their personalities are very different.",
    },
    {
      pattern: "Compared to [...], [...].",
      ko: "서울과 비교하면, 제 고향은 정말 조용해요.",
      en: "Compared to Seoul, my hometown is really quiet.",
    },
    {
      pattern: "[...] is much [...] than [...].",
      ko: "기차를 타는 것이 운전하는 것보다 훨씬 편해요.",
      en: "Taking the train is much more comfortable than driving.",
    },
    {
      pattern: "I'd rather [...] than [...].",
      ko: "저는 밖에 나가느니 차라리 집에서 요리하겠어요.",
      en: "I'd rather cook at home than go out.",
    },
  ],
  build: [
    "The mountains are quieter.",
    "The mountains are quieter than the beach in summer.",
    "The mountains are quieter than the beach in summer, so I'd rather go hiking than swim with a thousand people.",
  ],
  change: [
    ["이 식당은 지난번에 간 곳만큼 비싸지 않아요.", "This restaurant isn't as expensive as the last one we tried."],
    ["영어 쓰기는 말하기만큼 어렵지 않아요.", "Writing in English isn't as hard as speaking it."],
    ["버스와 지하철은 둘 다 저렴하지만, 지하철이 더 빨라요.", "Both the bus and the subway are cheap, but the subway is faster."],
    ["제주와 강릉은 둘 다 아름답지만, 강릉이 가기 더 쉬워요.", "Both Jeju and Gangneung are beautiful, but Gangneung is easier to get to."],
    ["예전 직장과 비교하면, 이 직장은 스트레스가 덜해요.", "Compared to my old job, this one is less stressful."],
    ["큰 마트와 비교하면, 전통 시장은 더 신선한 채소를 팔아요.", "Compared to big supermarkets, traditional markets sell fresher vegetables."],
    ["제 형은 저보다 훨씬 부지런해요.", "My older brother is much more hardworking than I am."],
    ["올해 여름은 작년 여름보다 훨씬 더워요.", "This summer is much hotter than last summer."],
    ["저는 전화하느니 차라리 문자를 보내겠어요.", "I'd rather send a text than make a phone call."],
    ["저는 운전해서 가느니 차라리 걸어가겠어요.", "I'd rather walk there than drive."],
  ],
  translate: [
    ["겨울 등산은 사람들이 생각하는 것만큼 위험하지 않아요.", "Hiking in winter isn't as dangerous as people think."],
    ["제 사촌과 저는 둘 다 간호사지만, 서로 다른 도시에서 일해요.", "Both my cousin and I are nurses, but we work in different cities."],
    ["제 첫 차와 비교하면, 이 차는 기름을 훨씬 덜 써요.", "Compared to my first car, this one uses a lot less gas."],
    ["온라인 수업은 학원에 가는 것보다 훨씬 저렴해요.", "Taking an online class is much cheaper than going to an academy."],
    ["저는 토요일에 일하느니 차라리 평일에 늦게까지 있겠어요.", "I'd rather stay late on weekdays than work on Saturdays."],
    ["새 드라마는 작년에 본 것만큼 재미있지 않아요.", "The new drama isn't as good as the one I watched last year."],
    ["제 요리는 어머니 요리만큼 맛있지 않지만, 점점 나아지고 있어요.", "My cooking isn't as good as my mother's, but it's getting better."],
    ["개와 고양이는 둘 다 귀엽지만, 고양이가 돌보기 더 쉬워요.", "Both dogs and cats are cute, but cats are easier to take care of."],
    ["종이책과 전자책은 둘 다 유용하지만, 저는 종이 냄새를 좋아해요.", "Both paper books and e-books are useful, but I love the smell of paper."],
    ["제 룸메이트와 비교하면, 저는 꽤 깔끔한 편이에요.", "Compared to my roommate, I'm a pretty tidy person."],
    ["평일과 비교하면, 일요일에는 길에 차가 거의 없어요.", "Compared to weekdays, there are almost no cars on the road on Sundays."],
    ["제 고향의 겨울은 여기 겨울보다 훨씬 길어요.", "Winter in my hometown is much longer than winter here."],
    ["혼자 여행하는 것은 단체로 여행하는 것보다 훨씬 편안해요.", "Traveling alone is much more relaxing than traveling in a big group."],
    ["저는 큰 회사에서 일하느니 차라리 제 작은 가게를 하겠어요.", "I'd rather run my own small shop than work for a big company."],
    ["저는 한 시간 동안 줄을 서느니 차라리 다른 걸 먹겠어요.", "I'd rather eat something else than wait in line for an hour."],
  ],
  listening: [
    ["새 헬스장은 예전 헬스장만큼 붐비지 않아서, 저는 기계를 기다릴 필요가 없어요.", "The new gym isn't as crowded as the old one, so I don't have to wait for the machines."],
    ["제 부모님과 시부모님은 둘 다 친절하시지만, 시부모님이 훨씬 더 말씀이 많으세요.", "Both my parents and my in-laws are kind, but my in-laws are a lot more talkative."],
    ["제가 자란 동네와 비교하면, 이곳은 밤에도 밝고 시끄러워요.", "Compared to the neighborhood where I grew up, this place is bright and noisy even at night."],
    ["중고 가구를 사는 것은 새 가구를 사는 것보다 훨씬 저렴하지만, 시간이 더 걸려요.", "Buying used furniture is much cheaper than buying new furniture, but it takes more time."],
    ["비가 오는 날에는, 저는 공원에서 뛰며 비를 맞느니 차라리 집에서 스트레칭을 하겠어요.", "On rainy days, I'd rather stretch at home than run in the park and get wet."],
  ],
  conversation: [
    ["Which do you like better, the city or the countryside?", "Both the city and the countryside are nice, but I prefer the countryside. Compared to the city, the air is cleaner, and I can sleep without hearing cars all night."],
    ["Compare two members of your family.", "My mother is much more outgoing than my father. She talks to everyone at the market, but my father just carries the bags. They're so different, but they never fight about anything serious."],
    ["Do you prefer eating out or eating at home?", "I'd rather eat at home than go to a restaurant because I can control the salt. Also, eating out is much more expensive than it was a few years ago, so we only do it once a week."],
    ["How is your current home different from your last one?", "My current home isn't as big as my last one, but it's a lot closer to my office. I used to spend three hours a day on the bus, so I'm very happy with the change."],
    ["Do you like watching movies at home or in a theater?", "Both are fun, but a theater is much better than my living room for action movies. For a quiet drama, though, I'd rather stay on my sofa with a blanket and some popcorn."],
    ["Compare two restaurants that you know.", "There are two noodle places near my school. The one on the corner isn't as cheap as the other one, but the soup is much richer. When I have a guest, I always choose the corner one."],
    ["How are weekdays different from weekends for you?", "Compared to weekends, my weekdays are really busy because I get up at five thirty. On weekends, I sleep until nine and have a slow breakfast, so I feel like a different person."],
    ["Would you rather travel by plane or by train?", "I'd rather take a train than fly if I have enough time. Flying is much faster, but I get tired of the long lines at the airport. On a train, I can just sit and look out the window."],
    ["Compare your best friend and yourself.", "Both my friend Taeyang and I are quiet, but he's braver than I am. He quit his job and opened a flower shop last year. I'd rather keep a stable job than take a risk like that."],
    ["Which is better for you, studying alone or studying with others?", "Studying alone isn't as fun as studying in a group, but it works better for me. Compared to a library, my friends' houses are full of snacks and games, so we never finish anything there."],
  ],
  speaking: [
    [
      "Compare two places you've lived in or visited. How are they similar, and how are they different?",
      "I'd like to compare Jeonju, where I grew up, and Incheon, where I live now. Both Jeonju and Incheon are great places to eat, but they feel completely different. Jeonju is famous for its old houses, and life there is slow. People in the shops talk to you like you're their neighbor. Compared to Jeonju, Incheon is a big, busy city with tall buildings and a huge airport. My apartment there is much newer than my parents' house, but it isn't as cozy as their place. One thing I love about Incheon is that the sea is only fifteen minutes away. When I'm stressed, I drive there and watch the ships. For now, I'd rather live in Incheon than move back because my job is here. When I retire, though, I think I'll go back to Jeonju.",
    ],
    [
      "Compare the way you shop online with the way you shop in stores. What are the good and bad points of each?",
      "I do both, but these days I shop online about three times a week. Shopping online is much more convenient than going to a store because I can do it on the subway. The prices are usually lower, too, and heavy things like rice and water come right to my door. However, online shopping isn't as safe as people think, especially for clothes. Last month, I ordered a green jacket, but it looked almost yellow when it arrived. Compared to websites, stores let you touch things and try them on. I also like talking to the clerks because they give me good advice. So I buy daily items online, but for clothes and shoes, I'd rather spend an afternoon in a store than send things back. For me, a mix of both works best.",
    ],
  ],
  mistakes: [
    ["This bag isn't as cheaper as that one.", "This bag isn't as cheap as that one.", "as와 as 사이에는 비교급이 아니라 원래 형용사를 써요."],
    ["Online shopping is more easier than going to a store.", "Online shopping is easier than going to a store.", "easier가 이미 비교급이라 more를 또 쓰지 않아요."],
    ["My new office is very bigger than the old one.", "My new office is much bigger than the old one.", "비교급은 very가 아니라 much나 a lot으로 강조해요."],
    ["I'd rather to stay home than go out in this weather.", "I'd rather stay home than go out in this weather.", "would rather 뒤에는 to 없이 동사원형을 써요."],
    ["Both my brother and my sister is taller than me.", "Both my brother and my sister are taller than me.", "both A and B는 두 사람이라서 복수 동사 are를 써요."],
    ["Compare to last year, prices are much higher.", "Compared to last year, prices are much higher.", "'~와 비교하면'은 과거분사 Compared to로 시작해요."],
    ["The weather in Daegu is hotter than Seoul.", "The weather in Daegu is hotter than the weather in Seoul.", "날씨와 도시가 아니라 날씨와 날씨를 비교해야 해요."],
    ["My sister is different with me in many ways.", "My sister is different from me in many ways.", "'~와 다르다'는 different from이라고 해요."],
  ],
  challenge: {
    translate: [
      ["중고차는 새 차만큼 조용하지 않지만, 저는 매달 큰돈을 내고 싶지 않아서 그걸 골랐어요.", "A used car isn't as quiet as a new one, but I chose it because I didn't want to pay a lot of money every month."],
      ["제 첫 번째 선생님과 두 번째 선생님은 둘 다 훌륭하셨지만, 두 번째 선생님은 제 실수를 바로바로 고쳐 주셨어요.", "Both my first teacher and my second teacher were excellent, but the second one corrected my mistakes right away."],
      ["제가 군대에서 먹던 음식과 비교하면, 우리 회사 구내식당 점심은 고급 식당 음식 같아요.", "Compared to the food I ate in the army, the lunch at our company cafeteria tastes like food from a fancy restaurant."],
      ["아이 둘을 키우는 것은 하나를 키우는 것보다 훨씬 힘들지만, 둘이 같이 노는 걸 보면 피곤함이 사라져요.", "Raising two kids is much harder than raising one, but when I see them playing together, I forget how tired I am."],
      ["저는 유명한 관광지 다섯 곳을 하루 만에 급하게 둘러보느니 차라리 작은 마을 한 곳에서 천천히 걷겠어요.", "I'd rather walk slowly around one small town than rush through five famous tourist spots in a single day."],
    ],
    converse: [
      ["Compare two jobs or two schools you've had. What was similar, what was different, and which one did you like better?", "Before my current job, I worked at a hotel front desk. Now I'm at a travel agency. Both jobs are about helping people, but the hours are very different. At the hotel, I often worked at night, so I hardly saw my family. Compared to that, my schedule now is great because I finish at six. The pay isn't as good as it was at the hotel, but I'd rather have dinner with my kids than make more money."],
      ["Think of two ways to spend a vacation, such as resting and sightseeing. How are they different, which one do you prefer, and why?", "A sightseeing trip is much more tiring than a resting trip, but you come home with more stories. When I was in my twenties, I visited six cities in eight days, and I loved it. These days, I'd rather stay in one place than change hotels every night. Last August, my wife and I just read books by a lake in Jecheon for four days. It wasn't as exciting as Europe, but I went back to work feeling fresh."],
    ],
  },
  homework: [
    "D01처럼 내가 살아 본 두 곳을 비교해서 60초 동안 녹음하기",
    "가족 두 명을 골라 비슷한 점 하나와 다른 점 두 개 말하기",
    "I'd rather ... than ...으로 나의 선택 다섯 문장 만들기",
    "more easier, very bigger 같은 실수가 있는지 녹음을 들으며 확인하기",
  ],
};

export default lesson;
