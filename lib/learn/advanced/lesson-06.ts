import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Routines and processes",
  titleKo: "일상과 과정 설명하기",
  objective: "Explain habits and step-by-step processes with variations, exceptions and reasons.",
  objectiveKo: "습관과 과정을 순서대로 설명하면서 변화, 예외, 이유까지 덧붙인다.",
  grammarNote:
    "루틴 질문에 I wake up, I wash, I eat처럼 답하면 초급 답변처럼 들려요. 평소 모습을 큰 틀로 말하고(On a typical ...), 순서를 묶고(Once I've ...), 예외를 넣고(unless), 달라지는 조건을 말하고(It depends on), 이유를 붙이세요(make a point of ... so that). once와 unless 뒤에는 미래의 일이라도 will을 쓰지 않아요. unless는 이미 '~하지 않으면'이라는 뜻이라 not을 또 넣으면 의미가 반대가 돼요. 반복되는 습관에 변화와 예외를 더하면 단순한 나열이 설명으로 바뀌어 AL에 가까워져요.",
  board: [
    {
      pattern: "On a typical [...], I [...].",
      ko: "보통의 평일에 저는 여섯 시쯤 일어나서 아침 식사 전에 스트레칭을 해요.",
      en: "On a typical weekday, I get up around six and stretch before breakfast.",
    },
    {
      pattern: "Once I've [...], I [...].",
      ko: "아이들을 학교에 데려다주고 나면, 저는 커피를 들고 책상에 앉아요.",
      en: "Once I've dropped the kids off at school, I sit down at my desk with a coffee.",
    },
    {
      pattern: "I [...] unless [...].",
      ko: "저는 비가 정말 심하게 오지 않는 한 매일 자전거를 타고 출근해요.",
      en: "I ride my bike to work every day unless it's raining really hard.",
    },
    {
      pattern: "It depends on [...], but [...].",
      ko: "계절에 따라 다르지만, 저는 보통 저녁 식사 후에 산책을 해요.",
      en: "It depends on the season, but I usually go for a walk after dinner.",
    },
    {
      pattern: "I make a point of [...] so that [...].",
      ko: "저는 아침에 서두르지 않도록 꼭 밤에 가방을 싸 둬요.",
      en: "I make a point of packing my bag at night so that I'm not rushed in the morning.",
    },
  ],
  build: [
    "I check my messages at nine.",
    "Once I've finished breakfast, I check my messages at nine, unless there's an early meeting.",
    "Once I've finished breakfast, I check my messages at nine, unless there's an early meeting, and I make a point of answering the difficult ones first so that they don't bother me all day.",
  ],
  change: [
    ["보통의 토요일에 저는 늦잠을 자고 천천히 아침을 먹으면서 신문을 읽어요.", "On a typical Saturday, I sleep in and read the paper over a slow breakfast."],
    ["보통의 근무일에 저는 회의를 세 개쯤 하고 이메일에 답하는 데 한 시간을 보내요.", "On a typical workday, I have about three meetings and spend an hour answering emails."],
    ["설거지를 끝내고 나면, 저는 휴대폰을 끄고 책을 읽어요.", "Once I've finished the dishes, I turn off my phone and read a book."],
    ["재료를 다 썰고 나면, 저는 큰 팬에 기름을 조금 달궈요.", "Once I've chopped all the ingredients, I heat some oil in a large pan."],
    ["저는 정말 급한 일이 아닌 한 주말에는 업무 메일을 확인하지 않아요.", "I don't check my work email on weekends unless it's something truly urgent."],
    ["저는 몸이 안 좋지 않은 한 매일 아침 찬물로 샤워해요.", "I take a cold shower every morning unless I'm feeling under the weather."],
    ["교통 상황에 따라 다르지만, 제 출근길은 보통 40분쯤 걸려요.", "It depends on the traffic, but my commute usually takes about forty minutes."],
    ["제 기분에 따라 다르지만, 저는 일할 때 대개 가사 없는 음악을 틀어요.", "It depends on my mood, but I mostly play music without lyrics while I work."],
    ["저는 새 단어를 잊어버리지 않도록 꼭 소리 내어 말해요.", "I make a point of saying new words out loud so that I don't forget them."],
    ["저는 계속 연락하며 지낼 수 있도록 꼭 매주 일요일에 부모님께 전화드려요.", "I make a point of calling my parents every Sunday so that we stay in touch."],
  ],
  translate: [
    ["보통의 저녁에 우리 가족은 일곱 시쯤 함께 식사하고 그날 하루에 대해 이야기해요.", "On a typical evening, my family eats together around seven and talks about the day."],
    ["세탁기를 돌려놓고 나면, 저는 거실 바닥을 청소기로 밀어요.", "Once I've started the washing machine, I vacuum the living room floor."],
    ["우리는 누군가의 생일이나 특별한 날이 아닌 한 평일에는 외식을 하지 않아요.", "We don't eat out on weekdays unless it's somebody's birthday or a special occasion."],
    ["얼마나 피곤한지에 따라 다르지만, 저는 일주일에 세 번 운동하려고 해요.", "It depends on how tired I am, but I try to exercise three times a week."],
    ["저는 돈을 낭비하지 않도록 꼭 장보기 전에 목록을 작성해요.", "I make a point of writing a list before I go shopping so that I don't waste money."],
    ["보통의 월요일에 제 남편은 저녁을 요리하고, 저는 아들의 숙제를 도와줘요.", "On a typical Monday, my husband cooks dinner while I help our son with his homework."],
    ["제가 학생이었을 때, 보통의 하루에 저는 도서관에서 열 시간쯤 보냈어요.", "On a typical day when I was a student, I spent about ten hours in the library."],
    ["반죽이 두 배로 부풀고 나면, 저는 그것을 똑같이 여덟 조각으로 나눠요.", "Once the dough has doubled in size, I divide it into eight equal pieces."],
    ["서류를 제출하고 나면, 보통 일주일쯤 안에 답장을 받아요.", "Once you've submitted the form, you normally get a reply within about a week."],
    ["저는 다음 날 쉬지 않는 한 절대 자정 넘어서까지 깨어 있지 않아요.", "I never stay up past midnight unless I have the next day off."],
    ["우리 팀은 고객이 요청하지 않는 한 금요일 오후에는 회의를 잡지 않아요.", "Our team doesn't schedule meetings on Friday afternoons unless a client asks for one."],
    ["날씨에 따라 다르지만, 우리는 보통 5월에 토마토를 심기 시작해요.", "It depends on the weather, but we usually start planting our tomatoes in May."],
    ["누가 먼저 집에 오는지에 따라 다르지만, 보통은 제 언니가 개를 산책시켜요.", "It depends on who gets home first, but my sister usually walks the dog."],
    ["저는 눈이 쉴 수 있도록 꼭 한 시간마다 일어나요.", "I make a point of standing up every hour so that my eyes get a break."],
    ["제 룸메이트는 우리가 다툴 일이 없도록 매달 1일에 꼭 월세를 나눠 내요.", "My roommate makes a point of splitting the rent on the first so that we never argue."],
  ],
  listening: [
    ["보통의 겨울 아침에 저는 알람이 세 번 울리고 나서야 겨우 침대에서 나오고, 그다음엔 버스 정류장까지 뛰어가요.", "On a typical winter morning, I only drag myself out of bed after the third alarm, and then I run to the bus stop."],
    ["아이들을 재우고 나면 저는 집 안을 정리하는데, 솔직히 말하면 가끔은 그냥 소파에서 잠들어 버려요.", "Once I've put the kids to bed, I tidy up the house, but to be honest, sometimes I just fall asleep on the couch."],
    ["저는 다른 사람이 함께 있지 않는 한 저녁을 제대로 차려 먹지 않아서, 보통은 싱크대 앞에 서서 시리얼을 먹게 돼요.", "I don't cook a proper dinner unless someone else is there, so I usually end up eating cereal standing at the sink."],
    ["마감이 얼마나 가까운지에 따라 다르지만, 저는 대개 오전에는 글을 쓰고 고치는 일은 오후로 남겨 둬요.", "It depends on how close the deadline is, but I generally write in the morning and save the editing for the afternoon."],
    ["저는 자기 전에 휴대폰을 보지 않도록 꼭 주방에 두는데, 덕분에 훨씬 더 잘 자요.", "I make a point of leaving my phone in the kitchen so that I don't look at it before bed, and I sleep much better."],
  ],
  conversation: [
    ["Walk me through what you do on a normal weekday morning.", "I get up at six thirty and feed the cat first, because she won't leave me alone otherwise. Once I've showered, I grab a banana and eat it on the way to the station. I'm out the door in thirty minutes."],
    ["How is your weekend routine different from your weekday routine?", "On weekdays, every minute is planned, but on Saturdays I don't set an alarm at all. I usually go to the farmers' market around ten, unless it's raining, and then I cook something that takes all afternoon."],
    ["How do you make your favorite simple dish?", "I make kimchi fried rice at least once a week. First, I fry some old kimchi with a little sugar until it's soft. Once it smells sweet, I add cold rice, and I put a fried egg on top at the end."],
    ["What do you do to get ready for an important day?", "I make a point of laying out my clothes the night before so that there's one less thing to worry about. Then I go over my notes just once and stop. If I keep studying, I only get more nervous."],
    ["How do you usually clean your home?", "I do a little every day instead of one big clean. On Sundays, though, I put on loud music and do the bathroom and the floors. My husband takes care of the kitchen, since he's much pickier about it than I am."],
    ["How does your daily routine change with the seasons?", "In summer, I run at five in the morning because it gets unbearable by eight. In winter, I can't face the cold, so I use the gym in my building instead. Either way, I try to get thirty minutes in."],
    ["Explain how you plan and manage your work or study time.", "I start by writing down the three things that have to get done that day. I do the hardest one before lunch, while I still have energy. Everything else is flexible, and if something doesn't get finished, I move it to tomorrow."],
    ["What do you do when your normal routine is interrupted?", "It depends on how big the interruption is, but I try to keep at least one part of it. For example, when my in-laws visited for a week, I skipped the gym, but I still took my morning walk."],
    ["Is there a routine you had in the past that you've dropped?", "I used to write in a journal for thirty minutes every night. I kept it up for about two years, but after my daughter was born, I simply couldn't stay awake. Now I just take one photo a day instead."],
    ["What is one step in your day that you'd never skip?", "I'd never skip my ten minutes of silence in the car. Once I've parked at work, I just sit there with the engine off. If I walk in without doing that, I feel behind for the rest of the day."],
  ],
  speaking: [
    [
      "Describe your typical day from morning to night. What do you always do, and what changes from day to day?",
      "Well, I'm a nurse, so my days aren't exactly typical, but there's a pattern to them. On a day shift, I'm up at five, which still hurts after six years. I make a point of eating a real breakfast, usually rice and soup, so that I don't run out of energy before lunch. Once I've checked in with the night team, I visit all my patients, and from then on, it's nonstop. What changes is everything in between. It depends on how many emergencies we get, but some days I eat lunch at noon, and other days I eat it at four, standing up. For instance, last Thursday, three patients came in at the same time, and I didn't sit down until my shift was over. After work, I walk home instead of taking the bus, unless the weather's awful, because it helps me leave the hospital behind. In the evening, I water my plants, call my mom, and I'm in bed by ten. When I'm on nights, of course, all of that gets turned upside down. I'm switching to a clinic next year, so I'm really looking forward to being bored.",
    ],
    [
      "Explain how to do something you know well, step by step. Include a tip, and tell me about a time it went wrong.",
      "Let me explain how to make cold brew coffee, because I make it every week, and it's almost impossible to mess up, though I've managed it. First, you grind your beans, and they need to be coarse, sort of like sea salt. Then you put them in a big jar with cold water, about one part coffee to eight parts water. You give it a gentle stir, close the lid, and leave it in the fridge for around fifteen hours. Once it's ready, you pour it through a paper filter, and that's basically it. It keeps for about a week. Now, my tip is to be patient with the filter. If you squeeze it to speed things up, the coffee turns bitter. I learned that the hard way. Last summer, I was making a batch for a friend's picnic, and I was running late, so I pressed down on the filter with a spoon. It tore, and all the grounds went straight into the coffee. I had twelve people waiting and nothing to serve, so I ended up buying iced coffee from a convenience store. Nobody noticed, but these days, I always start two days ahead.",
    ],
  ],
  mistakes: [
    ["I go jogging every morning unless it doesn't rain.", "I go jogging every morning unless it rains.", "unless에 이미 '~하지 않으면'이라는 뜻이 있어서 not을 또 넣으면 의미가 반대가 돼요."],
    ["Once I'll finish my report, I usually go for a walk.", "Once I finish my report, I usually go for a walk.", "once가 이끄는 시간절에는 will을 쓰지 않고 현재형이나 현재완료를 써요."],
    ["It depends the day, but I normally get home by seven.", "It depends on the day, but I normally get home by seven.", "depend 뒤에는 전치사 on이 필요해요."],
    ["I spend about an hour to clean the house every day.", "I spend about an hour cleaning the house every day.", "spend + 시간 뒤에는 to부정사가 아니라 -ing를 써요."],
    ["I'm used to wake up early because of my job.", "I'm used to waking up early because of my job.", "be used to(~에 익숙하다)의 to는 전치사라서 뒤에 -ing를 써요."],
    ["After I take a shower, I wear my clothes and leave.", "After I take a shower, I put on my clothes and leave.", "옷을 입는 동작은 put on이나 get dressed예요. wear는 입고 있는 상태를 말해요."],
    ["I usually eat a lunch with my team in the cafeteria.", "I usually eat lunch with my team in the cafeteria.", "breakfast, lunch, dinner를 일상적인 식사로 말할 때는 a를 붙이지 않아요."],
    ["I make a point to going to bed before midnight.", "I make a point of going to bed before midnight.", "'꼭 ~하려고 하다'는 make a point of + -ing예요."],
  ],
  challenge: {
    translate: [
      ["보통의 평일에 저는 일곱 시에 집을 나서지만, 첫 회의가 온라인이면 집에서 회의를 하고 출근 시간이 지난 뒤에 지하철을 타요.", "On a typical weekday, I leave the house at seven, but if my first meeting is online, I take it at home and catch the subway after rush hour."],
      ["김치를 다 버무리고 나면 우리는 그것을 큰 통에 담는데, 할머니가 직접 맛을 보시기 전까지는 아무도 뚜껑을 닫지 못해요.", "Once we've mixed all the kimchi, we pack it into large containers, but nobody is allowed to close the lids until my grandmother has tasted it herself."],
      ["저는 출장 중이 아닌 한 매일 밤 딸에게 책을 읽어 주고, 출장 중일 때는 같은 시간에 영상 통화로 읽어 줘요.", "I read to my daughter every night unless I'm on a business trip, and when I am, I read to her over a video call at the same time."],
      ["그날 손님이 얼마나 많았는지에 따라 다르지만, 우리는 보통 아홉 시에 가게를 닫고, 바닥을 청소하고, 다음 날 쓸 채소를 준비해요.", "It depends on how many customers we've had that day, but we usually close the shop at nine, clean the floor, and prepare vegetables for the next day."],
      ["저는 월말에 놀랄 일이 없도록 꼭 매주 금요일에 제가 쓴 돈을 확인하는데, 그 덕분에 작년에 드디어 돈을 좀 모았어요.", "I make a point of checking my spending every Friday so that there are no surprises at the end of the month, and thanks to that, I finally saved some money last year."],
    ],
    converse: [
      ["Tell me about a routine that keeps you healthy. What do you do, how did you get started, and what happens when you skip it?", "I do twenty minutes of yoga every night before bed. I got started about three years ago, when my back hurt so much that I couldn't sit through a movie. My doctor told me to try stretching before he'd prescribe anything stronger, so I found a free video, and I've used the same one ever since. Once I've finished, I turn off the lights and go straight to sleep. I hardly ever skip it unless I'm traveling. When I do, I can feel it by the second day, because my shoulders get stiff and I become really short-tempered."],
      ["Explain how people in your family or workplace prepare for a regular event. Who does what, in what order, and what usually goes wrong?", "Every November, my whole family gets together at my grandparents' place to make kimchi for the winter. My grandparents salt the cabbages the night before, so that part is done by the time we arrive. In the morning, my aunts mix the seasoning while my uncles carry the heavy containers. Then we all sit in a circle and fill the cabbages by hand, which takes about four hours. What usually goes wrong is the amount. My grandmother always buys twice as many cabbages as we agreed on, so we run out of containers, and somebody has to rush to the store."],
    ],
  },
  homework: [
    "D01을 100초 동안 녹음하기 (예외 두 개와 이유 두 개를 반드시 넣기)",
    "내가 잘 아는 일의 과정을 once와 then을 써서 여섯 단계로 설명하기",
    "unless를 써서 내 습관 다섯 개 말하기 (뒤에 not을 넣지 않았는지 확인하기)",
    "녹음에서 And then이 몇 번 나오는지 세고, 다른 연결 표현으로 바꿔 말하기",
  ],
};

export default lesson;
