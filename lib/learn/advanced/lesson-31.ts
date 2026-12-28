import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Natural phrasing",
  titleKo: "자연스러운 표현: 연어, 구동사, 완곡한 말투",
  objective: "Replace safe, basic wording with natural collocations, phrasal verbs, hedges and precise adjectives.",
  objectiveKo: "쉬운 단어만 쓰는 습관을 벗어나 연어, 구동사, 완곡 표현, 정확한 형용사로 자연스럽게 말한다.",
  grammarNote:
    "오늘의 패턴은 good, very, think만 반복하는 답변을 구체적이고 자연스럽게 바꿔 줘요. end up -ing는 계획과 다른 결과를, get around to -ing는 미루다가 드디어 한 일을, tend to와 kind of는 단정하지 않는 부드러운 말투를 만들어요. 한국어를 단어 그대로 옮기면 have a promise with my friend(약속이 있다)처럼 어색한 표현이 나오기 쉬우니, 단어 하나가 아니라 덩어리째 익히세요. 어려운 단어를 많이 쓰는 것이 목표가 아니에요. 상황에 꼭 맞는 표현을 막힘없이 쓰면 듣는 사람이 덜 애쓰게 되고, 그 점이 IH와 AL 답변을 가르는 중요한 차이예요.",
  board: [
    {
      pattern: "I was planning to [...], but I ended up [...]ing.",
      ko: "일찍 자려고 했는데, 결국 새벽 두 시까지 드라마를 몰아서 봤어요.",
      en: "I was planning to go to bed early, but I ended up binge-watching a drama until two in the morning.",
    },
    {
      pattern: "I finally got around to [...]ing [...].",
      ko: "몇 달을 미루다가 드디어 옷장을 정리했어요.",
      en: "After putting it off for months, I finally got around to cleaning out my closet.",
    },
    {
      pattern: "I tend to [...], especially when [...].",
      ko: "저는 생각이 너무 많은 편이에요. 특히 중요한 결정을 내려야 할 때 그래요.",
      en: "I tend to overthink things, especially when I have to make an important decision.",
    },
    {
      pattern: "It was kind of [...], to be honest, but [...].",
      ko: "솔직히 좀 어색했지만, 10분쯤 지나니까 다들 긴장이 풀렸어요.",
      en: "It was kind of awkward, to be honest, but we all loosened up after about ten minutes.",
    },
    {
      pattern: "[...] turned out to be [...] than I'd expected.",
      ko: "그 동네 빵집은 제가 예상했던 것보다 훨씬 더 붐볐어요.",
      en: "The neighborhood bakery turned out to be far busier than I'd expected.",
    },
  ],
  build: [
    "I ended up staying home.",
    "I was planning to go hiking, but I ended up staying home because of the rain.",
    "I was planning to go hiking, but I ended up staying home because of the rain, and to be honest, it turned out to be exactly the kind of break I needed.",
  ],
  change: [
    ["운동화만 한 켤레 사려고 했는데, 결국 재킷까지 샀어요.", "I was planning to buy just a pair of sneakers, but I ended up getting a jacket as well."],
    ["저희는 택시를 타려고 했는데, 결국 역까지 내내 걸어갔어요.", "We were planning to take a taxi, but we ended up walking all the way to the station."],
    ["지난 주말에 드디어 물이 새는 주방 수도꼭지를 고쳤어요.", "Last weekend, I finally got around to fixing the leaky faucet in my kitchen."],
    ["언니는 작년 여름 여행 사진을 드디어 인화했어요.", "My sister finally got around to printing the photos from our trip last summer."],
    ["저는 말이 빨라지는 편이에요. 특히 모르는 사람들 앞에서 긴장할 때 그래요.", "I tend to speak faster, especially when I'm nervous in front of people I don't know."],
    ["저희 아버지는 말수가 적어지시는 편이에요. 특히 무언가 신경 쓰이는 일이 있을 때요.", "My father tends to go quiet, especially when something is bothering him."],
    ["솔직히 영화가 좀 뻔했지만, 연기 덕분에 끝까지 몰입했어요.", "The movie was kind of predictable, to be honest, but the acting kept me hooked until the end."],
    ["솔직히 숙소가 좀 허름했지만, 전망이 모든 걸 만회해 줬어요.", "The guesthouse was kind of run-down, to be honest, but the view made up for everything."],
    ["그 요리 수업은 제가 예상했던 것보다 훨씬 더 힘들었어요.", "The cooking class turned out to be much more demanding than I'd expected."],
    ["새 동료들은 제가 예상했던 것보다 더 느긋한 사람들이었어요.", "My new coworkers turned out to be more laid-back than I'd expected."],
  ],
  translate: [
    ["한 시간만 공부하려고 했는데, 결국 도서관이 문을 닫을 때까지 있었어요.", "I was planning to study for just an hour, but I ended up staying until the library closed."],
    ["지난달에 드디어 6년 전에 만료된 여권을 갱신했어요.", "Last month, I finally got around to renewing my passport, which had expired six years earlier."],
    ["저는 군것질을 많이 하는 편이에요. 특히 마감에 쫓길 때 그래요.", "I tend to snack a lot, especially when I'm working against a deadline."],
    ["솔직히 첫 수업은 좀 버거웠지만, 강사님이 저희를 편하게 해 주셨어요.", "The first class was kind of overwhelming, to be honest, but the instructor put us at ease."],
    ["수리비는 제가 예상했던 것보다 더 저렴했어요.", "The repair bill turned out to be more reasonable than I'd expected."],
    ["저희는 야외에서 고기를 구워 먹으려고 했는데, 결국 피자를 시켰어요.", "We were planning to have a barbecue outside, but we ended up ordering pizza instead."],
    ["남동생은 1년만 머물 계획이었는데, 결국 부산에 정착했어요.", "My brother was planning to stay for only a year, but he ended up settling down in Busan."],
    ["저는 드디어 연락이 끊겼던 옛 룸메이트에게 연락했어요.", "I finally got around to reaching out to my old roommate, whom I'd lost touch with."],
    ["저희 가족은 드디어 할머니의 요리법을 전부 적어 두었어요.", "My family finally got around to writing down all of my grandmother's recipes."],
    ["저는 돈을 쓰는 데 신중한 편이에요. 특히 월말이 가까워질 때 그래요.", "I tend to be careful with money, especially when the end of the month is getting close."],
    ["사람들은 서로에게 더 친절해지는 경향이 있어요. 특히 날씨가 좋을 때요.", "People tend to be nicer to each other, especially when the weather is pleasant."],
    ["솔직히 연설이 좀 길었지만, 마지막 이야기는 정말 감동적이었어요.", "The speech was kind of long, to be honest, but the final story was genuinely touching."],
    ["솔직히 양이 좀 적었지만, 모든 음식이 신선하고 풍미가 가득했어요.", "The portions were kind of small, to be honest, but everything was fresh and full of flavor."],
    ["면접은 제가 예상했던 것보다 더 편안한 분위기였어요.", "The job interview turned out to be more relaxed than I'd expected."],
    ["정상으로 가는 길은 제가 예상했던 것보다 더 가팔랐어요.", "The trail to the top turned out to be steeper than I'd expected."],
  ],
  listening: [
    ["딱 한 잔만 하려고 했는데, 이야기하다 보니 결국 막차를 놓쳤어요.", "We were only planning to have one drink, but we got to talking and ended up missing the last train."],
    ["드디어 마지막 상자를 풀었는데, 그게 이사 온 지 거의 1년이 지난 뒤였어요.", "I finally got around to unpacking the last box, and that was almost a year after I'd moved in."],
    ["저는 거절을 잘 못하는 편이에요. 특히 부탁하는 사람이 전에 저를 도와준 적이 있을 때는요.", "I tend to have a hard time saying no, especially when the person asking has done me a favor before."],
    ["솔직히 혼자 밥 먹는 게 처음에는 좀 불편했지만, 지금은 오히려 기다려져요.", "Eating alone was kind of uncomfortable at first, to be honest, but now I actually look forward to it."],
    ["그 작은 박물관은 저희가 예상했던 것보다 훨씬 더 흥미로워서, 오후 내내 거기 있었어요.", "That tiny museum turned out to be way more fascinating than we'd expected, so we spent the whole afternoon there."],
  ],
  conversation: [
    ["Tell me about a time when your evening didn't go the way you had planned.", "Last Thursday, I was planning to hit the gym, but I ended up running into an old classmate. We grabbed dinner and caught up for almost three hours. I have no regrets about skipping that workout."],
    ["What is something you put off for a long time before you finally did it?", "I finally got around to seeing a dentist last month after putting it off for two years. I'd been dreading it, but the checkup only took twenty minutes. I felt pretty silly afterward."],
    ["What kind of habits come out when you are under stress?", "I tend to clean when I'm stressed out, especially when I have no control over the situation. Last week, I scrubbed the whole bathroom while I was waiting for some test results."],
    ["Tell me about a social situation that felt uncomfortable.", "I went to a coworker's wedding where I hardly knew anyone. It was kind of awkward, to be honest, but I hit it off with the people at my table, and we still keep in touch."],
    ["What place impressed you more than you thought it would?", "A small art gallery near my office turned out to be much more charming than I'd expected. It's tucked away in an alley, and the owner walked me through every painting."],
    ["How would your close friends describe your personality?", "They'd probably say I'm easygoing but a little forgetful. I tend to go with the flow, and that's a good thing on trips, but I've also shown up a day early for a birthday party."],
    ["What was the last thing you bought on impulse?", "I went into a store to kill some time and ended up walking out with a coffee grinder. I couldn't really justify it, to be honest, but I've used it every morning since then."],
    ["How do you usually get over a bad mood?", "I usually try to walk it off. If I stay home, I tend to dwell on whatever went wrong. After thirty minutes along the stream near my place, things don't seem nearly as bad."],
    ["Tell me about something you learned to enjoy over time.", "Running grew on me. At first, I couldn't stand it because I'd run out of breath within minutes. I stuck with it for about two months, though, and now it clears my head."],
    ["What do you and your friends do when plans fall through?", "We usually play it by ear. When our camping trip fell through last spring, we set up a tent in a friend's living room instead. It turned out to be more fun than the real thing."],
  ],
  speaking: [
    [
      "Tell me about a weekend that turned out differently from what you had planned. What did you expect, and what actually happened?",
      "One weekend that comes to mind is from last October. I was planning to have a really productive two days. I'd been putting off cleaning my apartment, and I'd promised myself I'd finally get around to it. But on Saturday morning, just as I was pulling out the vacuum cleaner, my cousin Jiwon called. She'd just been through a rough week at work, and she sounded worn out. So I dropped everything and drove over to her place. At first, we were only going to grab a cup of coffee, but we ended up driving all the way to Gangneung. We didn't have a reservation, or even a change of clothes. It was kind of reckless, to be honest, but it turned out to be one of the best trips I've ever taken. We sat on the beach wrapped in a blanket and talked until it got dark. When I came home on Sunday night, my apartment was still a complete mess. These days, I still tend to make long to-do lists, but I try to leave some room for surprises. If something like that comes up again, I'll definitely go.",
    ],
    [
      "How would you describe your personality? Give me an example of something that shows what you are like.",
      "I'd say I'm fairly easygoing, but I tend to be a bit of a perfectionist when it comes to things I care about. A good example is what happened when I threw a farewell party for a coworker two years ago. Everybody told me to keep it simple, and I was planning to just order a cake and call it a day. But once I got started, I got carried away. I ended up making a photo album by hand, and I stayed up until three in the morning because one page didn't look right. By the time the party started, I was exhausted, and I could barely keep my eyes open. But when she opened the album, she teared up, and that made it all worthwhile. That said, I've come to realize that this side of me can wear me out. So these days, I try to ask myself whether something really has to be perfect or just good enough. I haven't completely changed, and I probably never will, but I've gotten better at letting small things go. I guess that's the most accurate way to describe me: relaxed on the outside, and a little picky on the inside.",
    ],
  ],
  mistakes: [
    ["I have a promise with my friend this Friday night.", "I have plans with my friend this Friday night.", "친구와의 약속은 promise가 아니라 plans라고 해요. promise는 꼭 지키겠다는 다짐이에요."],
    ["I ended up to buy the more expensive one.", "I ended up buying the more expensive one.", "end up 뒤에는 to부정사가 아니라 -ing를 써요."],
    ["I finally got around to clean my car last Sunday.", "I finally got around to cleaning my car last Sunday.", "get around to의 to는 전치사라서 뒤에 동명사(-ing)를 써요."],
    ["I couldn't sleep because I received stress from work.", "I couldn't sleep because I was stressed out from work.", "'스트레스를 받다'는 receive stress가 아니라 be stressed out이라고 해요."],
    ["The class turned out to be more harder than I'd expected.", "The class turned out to be harder than I'd expected.", "harder가 이미 비교급이라서 more를 붙이지 않아요."],
    ["We need to do a decision before the end of the week.", "We need to make a decision before the end of the week.", "'결정을 내리다'는 do가 아니라 make a decision이에요. 동사와 명사를 덩어리로 외우세요."],
    ["I'm looking forward to meet my old roommate again.", "I'm looking forward to meeting my old roommate again.", "look forward to의 to는 전치사라서 뒤에 -ing를 써요."],
    ["I couldn't find a parking space, so I was late to thirty minutes.", "I couldn't find a parking space, so I was thirty minutes late.", "늦은 시간의 길이는 전치사 없이 late 앞에 써요. thirty minutes late라고 해요."],
  ],
  challenge: {
    translate: [
      ["집에서 조용히 저녁을 보내려고 했는데, 이웃이 음식을 잔뜩 들고 들러서 결국 자정까지 이야기를 나눴어요.", "I was planning to spend a quiet evening at home, but my neighbor stopped by with a ton of food, and we ended up talking until midnight."],
      ["몇 년을 미루다가 드디어 운전을 배웠는데, 제가 걱정했던 것보다 훨씬 덜 무서웠어요.", "After putting it off for years, I finally got around to learning how to drive, and it turned out to be far less scary than I'd feared."],
      ["저는 나쁜 소식을 혼자만 알고 있는 편인데, 가까운 친구들은 제 얼굴만 보고도 바로 알아차려요.", "I tend to keep bad news to myself, but my close friends pick up on it right away just by looking at my face."],
      ["솔직히 처음에는 그 팀장님이 좀 차갑게 느껴졌지만, 함께 일해 보니 누구보다 세심한 분이었어요.", "To be honest, that manager came across as kind of cold at first, but once we'd worked together, she turned out to be more thoughtful than anyone else."],
      ["그날은 일이 하나도 제대로 풀리지 않았지만, 돌이켜 보면 바로 그 덕분에 저희는 훨씬 더 가까워졌어요.", "Nothing worked out the way it was supposed to that day, but looking back, that's exactly what brought us so much closer together."],
    ],
    converse: [
      ["Tell me about someone you didn't get along with at first. What was your first impression, what changed, and how do you feel about that person now?", "When I started my current job, I didn't get along with a coworker named Taeho. He came across as kind of blunt, and he tended to point out every little mistake I made. Then one night, we both ended up working late on the same report. I was about to give up when he sat down and walked me through the whole thing. It turned out he'd just been trying to help all along. These days, he's the first person I turn to when I'm stuck, and we grab lunch together at least once a week."],
      ["Describe a habit you have been trying to break. How did it start, what have you tried, and how is it going so far?", "I've been trying to cut down on looking at my phone in bed. It started a few years ago, when I was working late shifts and couldn't wind down. I'd tell myself five minutes, and I'd end up scrolling for an hour. I tried deleting a few apps, but I kept putting them back on. What finally worked was leaving the charger in the living room. It was kind of tough for the first week, to be honest. I still slip up on weekends, but overall, I'm sleeping much better than I used to."],
    ],
  },
  homework: [
    "D01을 90초 타이머를 맞추고 두 번 녹음하기 (end up -ing와 turn out to be를 각각 한 번 이상 쓰기)",
    "내 답변에서 good, very, think를 찾아 더 정확한 표현으로 바꿔 다시 말하기",
    "put off, get around to, hit it off, wear out으로 내 이야기 문장을 하나씩 말하기",
    "E에서 틀린 연어를 덩어리째 다섯 번씩 소리 내어 읽기",
  ],
};

export default lesson;
