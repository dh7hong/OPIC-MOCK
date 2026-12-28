import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Unfamiliar topics under pressure",
  titleKo: "낯선 주제에 즉석에서 답하기",
  objective: "Handle a topic you know little about by narrowing it, reframing it and connecting it to your own experience.",
  objectiveKo: "잘 모르는 주제가 나와도 범위를 좁히고, 관점을 바꾸고, 내 경험과 연결해 문단으로 답한다.",
  grammarNote:
    "오늘의 패턴은 처음 듣는 주제가 나와도 답변을 멈추지 않게 해 주는 도구예요. 먼저 잘 모른다고 솔직하게 말하되 but from what I've seen으로 바로 이어 가고, when it comes to로 범위를 좁히고, The closest thing I've experienced is로 비슷한 경험을 가져오세요. 흔한 실수는 I don't know에서 답을 끝내거나, 외워 둔 다른 주제의 답을 그대로 말하는 거예요. 꼭 질문의 핵심 단어로 다시 돌아와서 마무리하세요. 낯선 주제에서도 문단이 무너지지 않는 것이 IH와 AL을 가르는 가장 큰 차이예요.",
  board: [
    {
      pattern: "I'm no expert on [...], but from what I've seen, [...].",
      ko: "저는 건축 전문가는 아니지만, 제가 본 바로는 새 건물들이 다 비슷비슷해 보여요.",
      en: "I'm no expert on architecture, but from what I've seen, most new buildings look pretty much the same.",
    },
    {
      pattern: "I've never really thought about [...], but I suppose [...].",
      ko: "가구에 대해 깊이 생각해 본 적은 없지만, 저는 편안함을 가장 중요하게 여기는 것 같아요.",
      en: "I've never really thought about furniture, but I suppose I care about comfort more than anything.",
    },
    {
      pattern: "[...] is a broad topic, so let me focus on [...].",
      ko: "산업은 넓은 주제라서, 제가 일하는 분야에 초점을 맞춰 볼게요.",
      en: "Industry is a broad topic, so let me focus on the field I actually work in.",
    },
    {
      pattern: "The closest thing I've experienced is [...].",
      ko: "제가 경험한 것 중 가장 비슷한 건 이웃의 농장에서 하루 일해 본 거예요.",
      en: "The closest thing I've experienced is spending a day working on my neighbor's farm.",
    },
    {
      pattern: "When it comes to [...], what matters most to me is [...].",
      ko: "은행을 고르는 일에 관해서라면, 저에게 가장 중요한 건 앱이 쓰기 쉬운지예요.",
      en: "When it comes to choosing a bank, what matters most to me is how easy the app is to use.",
    },
  ],
  build: [
    "Most people prefer small brands.",
    "I'm no expert on fashion, but from what I've seen, most people prefer small brands.",
    "I'm no expert on fashion, but from what I've seen, most people my age prefer small brands, and the closest thing I've experienced is helping a friend run her online shop.",
  ],
  change: [
    ["저는 농업 전문가는 아니지만, 제가 본 바로는 농촌에 젊은 사람들이 많지 않아요.", "I'm no expert on farming, but from what I've seen, there aren't many young people in rural areas."],
    ["저는 패션 전문가는 아니지만, 제가 본 바로는 유행이 몇 달마다 바뀌어요.", "I'm no expert on fashion trends, but from what I've seen, they change every few months."],
    ["도서관에 대해 깊이 생각해 본 적은 없지만, 우리가 당연하게 여기는 것 같아요.", "I've never really thought about libraries, but I suppose we take them for granted."],
    ["제 목소리에 대해 깊이 생각해 본 적은 없지만, 좀 낮은 편인 것 같아요.", "I've never really thought about my own voice, but I suppose it's on the deeper side."],
    ["교육은 넓은 주제라서, 제 아이가 다니는 학교에 초점을 맞춰 볼게요.", "Education is a broad topic, so let me focus on the school my child attends."],
    ["건강은 넓은 주제라서, 수면에 초점을 맞춰 볼게요. 제가 고생했던 부분이거든요.", "Health is a broad topic, so let me focus on sleep, which is something I've struggled with."],
    ["제가 경험한 것 중 가장 비슷한 건 회사 행사에서 짧게 연설한 거예요.", "The closest thing I've experienced is giving a short speech at a company event."],
    ["제가 경험한 것 중 가장 비슷한 건 태풍 때문에 공항에서 하룻밤 갇혔던 거예요.", "The closest thing I've experienced is being stuck at an airport overnight because of a typhoon."],
    ["선물에 관해서라면, 저에게 가장 중요한 건 그 사람이 실제로 쓸지예요.", "When it comes to gifts, what matters most to me is whether the person will actually use them."],
    ["뉴스에 관해서라면, 저에게 가장 중요한 건 정보가 어디서 나왔는지예요.", "When it comes to the news, what matters most to me is where the information came from."],
  ],
  translate: [
    ["저는 와인 전문가는 아니지만, 제가 본 바로는 비싼 와인이 항상 더 맛있는 건 아니에요.", "I'm no expert on wine, but from what I've seen, expensive bottles don't always taste better."],
    ["날씨 앱에 대해 깊이 생각해 본 적은 없지만, 하루에 다섯 번은 확인하는 것 같아요.", "I've never really thought about weather apps, but I suppose I check mine five times a day."],
    ["여행은 넓은 주제라서, 작년에 혼자 다녀온 짧은 여행에 초점을 맞춰 볼게요.", "Travel is a broad topic, so let me focus on a short trip I took alone last year."],
    ["제가 경험한 것 중 가장 비슷한 건 친구 결혼식에서 사회를 본 거예요.", "The closest thing I've experienced is hosting a friend's wedding ceremony."],
    ["집을 구하는 일에 관해서라면, 저에게 가장 중요한 건 햇빛이 얼마나 드는지예요.", "When it comes to finding a home, what matters most to me is how much sunlight it gets."],
    ["저는 경제 전문가는 아니지만, 제가 본 바로는 사람들이 외식을 줄이고 있어요.", "I'm no expert on the economy, but from what I've seen, people are cutting back on eating out."],
    ["저는 육아 전문가는 아니지만, 제가 본 바로는 아이들은 들은 것보다 본 것을 따라 해요.", "I'm no expert on raising children, but from what I've seen, they copy what we do, not what we say."],
    ["우체국에 대해 깊이 생각해 본 적은 없지만, 예전보다 훨씬 덜 가는 것 같아요.", "I've never really thought about post offices, but I suppose I go far less often than I used to."],
    ["신발에 대해 깊이 생각해 본 적은 없지만, 같은 종류를 계속 다시 사는 것 같아요.", "I've never really thought about shoes, but I suppose I keep buying the same kind over and over."],
    ["음식은 넓은 주제라서, 제가 자란 지역의 음식에 초점을 맞춰 볼게요.", "Food is a broad topic, so let me focus on dishes from the region where I grew up."],
    ["의사소통은 넓은 주제라서, 직장에서 이메일이 어떻게 바뀌었는지에 초점을 맞춰 볼게요.", "Communication is a broad topic, so let me focus on how email has changed at work."],
    ["제가 경험한 것 중 가장 비슷한 건 다리가 부러져서 두 달 동안 목발을 짚은 거예요.", "The closest thing I've experienced is breaking my leg and using crutches for two months."],
    ["제가 경험한 것 중 가장 비슷한 건 이모네 빵집에서 여름 내내 일을 도운 거예요.", "The closest thing I've experienced is helping out at my aunt's bakery for an entire summer."],
    ["친구를 사귀는 일에 관해서라면, 저에게 가장 중요한 건 함께 침묵할 수 있는지예요.", "When it comes to making friends, what matters most to me is being comfortable with silence."],
    ["전자 제품을 사는 일에 관해서라면, 저에게 가장 중요한 건 얼마나 오래 쓸 수 있는지예요.", "When it comes to buying electronics, what matters most to me is how long they last."],
  ],
  listening: [
    ["저는 음악 전문가는 아니지만, 제가 본 바로는 요즘 노래들은 예전보다 훨씬 짧아졌어요.", "I'm no expert on music, but from what I've seen, songs have gotten a lot shorter than they used to be."],
    ["솔직히 그런 생각은 깊이 해 본 적이 없지만, 저희 가족이 규칙이 많은 편이긴 했던 것 같아요.", "Honestly, I've never really thought about it before, but I suppose my family did have quite a few rules."],
    ["그건 꽤 넓은 주제라서, 지난달에 저희 동네에서 실제로 있었던 일에 초점을 맞춰 볼게요.", "That's a pretty broad topic, so let me focus on something that actually happened in my neighborhood last month."],
    ["스키는 타 본 적이 없지만, 제가 경험한 것 중 가장 비슷한 건 눈 덮인 언덕을 상자로 미끄러져 내려온 거예요.", "I've never been skiing, but the closest thing I've experienced is sliding down a snowy hill in a cardboard box."],
    ["건강을 유지하는 일에 관해서라면, 저에게 가장 중요한 건 무리하는 게 아니라 꾸준히 하는 거예요.", "When it comes to staying healthy, what matters most to me isn't pushing myself too hard but being consistent."],
  ],
  conversation: [
    ["What do you know about the fishing industry in your country?", "I'm no expert on fishing, but from what I've seen on the south coast, a lot of the work is done by older people. When I visited Tongyeong last fall, a captain told me his son had chosen an office job."],
    ["What role do bridges play in your city?", "I've never really thought about bridges, but I suppose the city couldn't function without them. I cross the river twice a day on my commute. When one bridge closed for repairs last year, my trip took twice as long."],
    ["Tell me about the healthcare system in your country.", "Healthcare is a broad topic, so let me focus on local clinics. You can usually walk in without an appointment and see a doctor within an hour. I went last week with a sore throat, and I was home before lunch."],
    ["Have you ever taken part in a scientific experiment?", "Not a real one, but the closest thing I've experienced is a sleep survey at my university. I had to wear a special watch for two weeks. I found out I was sleeping only five hours a night."],
    ["What should a good leader be like?", "When it comes to leadership, what matters most to me is staying calm. My former team leader never raised her voice, even when our system crashed. Because she didn't panic, we didn't either."],
    ["How are robots used in everyday life where you live?", "I'm no expert, but I've noticed serving robots in quite a few restaurants near my office. The first time I saw one, I actually bowed to it. Now I hardly look up when it brings my soup."],
    ["What do you think about modern art?", "I've never really understood it, to be honest. That said, I once saw a room filled with nothing but colored light, and I stayed for half an hour. I suppose I enjoy it when I stop trying to explain it."],
    ["What is the history of the area where you live?", "I don't know all the details, but from what I've heard, my neighborhood used to be rice fields. My landlord remembers catching frogs where the subway station is now. It's hard to picture, because it's all apartments today."],
    ["Tell me about a skill you would like to have but don't.", "I'd love to be able to sew. The closest I've come is fixing a button, and it fell off the next day. If I had more time, I'd take a class and learn to alter my own clothes."],
    ["What do you do when someone asks you something you can't answer?", "I usually admit it, and then I connect it to something I do know. At a meeting last month, a client asked about shipping costs. I told him I'd check, and then I explained how our schedule works."],
  ],
  speaking: [
    [
      "Tell me about an industry in your country that has been growing. What do you know about it, and how has it affected your life?",
      "Hmm, that's a topic I don't get asked about very often. Industry is pretty broad, so let me focus on something I actually see every day, and that's food delivery. I'm no expert on how these companies make money, but from what I've seen, the business has completely changed the way people eat. When I was a kid, delivery basically meant three things: fried chicken, pizza and Chinese food. My mother kept the menus stuck to the fridge. Now you can get almost anything, from salads to a single cup of coffee, and it shows up at your door in half an hour. I didn't pay much attention to this until about three years ago, when my friend Sejin opened a tiny sandwich shop. The location was terrible, and for the first two months, hardly anyone walked in. Then he signed up for a delivery app, and suddenly he couldn't keep up with the orders. I went over to help him one Friday, and we made over a hundred sandwiches in four hours. He's doing well now, although he does complain about the fees. As for me, I probably order in too often. When it comes to this industry, what matters most to me is that small shops like his get a fair share. If that happens, I think it'll keep growing in a healthy way.",
    ],
    [
      "Describe an experience you have had with a kind of art, such as painting, sculpture or architecture. What happened, and how did it affect you?",
      "To be honest, I've never really thought of myself as an art person. When I was in school, museums meant long lines and tired feet. But the closest thing I've experienced to a real connection with art happened about two years ago in Wonju. I was there on a business trip, and my last meeting got canceled, so I had three hours to kill before my train. It was raining, and the nearest building happened to be a small museum, so I just ducked in to stay dry. There was hardly anyone inside. I was walking around, checking my watch, when I came to a painting of an old woman peeling garlic. That was it: just a woman, a bowl and a kitchen window. But she had exactly the same hands as my grandmother, who'd passed away the year before. I stood there for I don't know how long, and I almost missed my train. I'm no expert on technique, and I couldn't even tell you the artist's name. But since then, I've started going to exhibitions by myself once in a while, and I don't rush anymore. When it comes to art, what matters most to me isn't understanding it. It's whether it brings something back.",
    ],
  ],
  mistakes: [
    ["I'm not expert on economics, but prices seem to be rising.", "I'm no expert on economics, but prices seem to be rising.", "셀 수 있는 명사 expert는 no expert 또는 not an expert로 말해요. not expert는 관사가 빠진 표현이에요."],
    ["When it comes to choose a restaurant, I trust my sister.", "When it comes to choosing a restaurant, I trust my sister.", "when it comes to의 to는 전치사라서 뒤에 명사나 -ing를 써요."],
    ["Almost people in my office bring their own lunch.", "Most people in my office bring their own lunch.", "almost는 부사라서 명사 앞에 바로 쓸 수 없어요. most people 또는 almost all the people로 말해요."],
    ["I've never thought about that how bridges are built.", "I've never thought about how bridges are built.", "전치사 about 뒤에는 that 없이 의문사절을 바로 연결해요."],
    ["What matters most to me is that whether it's safe.", "What matters most to me is whether it's safe.", "that과 whether는 함께 쓰지 않아요. '~인지'라는 뜻이면 whether만 써요."],
    ["The number of farmers have been going down for years.", "The number of farmers has been going down for years.", "the number of의 주어는 number라서 단수 동사 has를 써요."],
    ["I have an experience to work at a farm.", "I have experience working on a farm.", "'~해 본 경험이 있다'는 have experience -ing예요. 이때 experience는 셀 수 없고, 농장에는 on a farm을 써요."],
    ["If I would know more about it, I could answer better.", "If I knew more about it, I could answer better.", "현재 사실과 다른 가정에서 if절에는 would가 아니라 과거형을 써요."],
  ],
  challenge: {
    translate: [
      ["저는 도시 계획 전문가는 아니지만, 제가 본 바로는 사람들이 걷기 편한 거리에 있는 가게들이 더 오래 살아남아요.", "I'm no expert on city planning, but from what I've seen, shops tend to survive longer on streets where people can walk around comfortably."],
      ["전에는 그것에 대해 깊이 생각해 본 적이 없지만, 저희 세대는 물건을 고치기보다 버리는 데 익숙한 것 같아요.", "I've never really thought about it before, but I suppose my generation is more used to throwing things away than getting them repaired."],
      ["환경은 아주 넓은 주제라서, 작년에 저희 아파트 단지가 일회용품을 줄이려고 했던 일에 초점을 맞춰 볼게요.", "The environment is a very broad topic, so let me focus on how my apartment complex tried to cut down on disposable products last year."],
      ["사업을 해 본 적은 없지만, 제가 경험한 것 중 가장 비슷한 건 대학 축제에서 친구들과 음식 부스를 운영한 거예요.", "I've never owned a business, but the closest thing I've experienced is running a food stand with some friends at our college festival."],
      ["새로운 기술에 관해서라면, 저에게 가장 중요한 건 얼마나 최신인지가 아니라 저희 부모님도 쓰실 수 있는지예요.", "When it comes to new technology, what matters most to me isn't how advanced it is but whether my parents would be able to use it."],
    ],
    converse: [
      ["What do you think about space travel for ordinary people? Say whether it interests you, what might be difficult, and what similar experience you have had.", "Wow, I've never really thought about that one, but I suppose I'd be too scared to go. I'm no expert, but it seems to me that the training and the cost would keep most people on the ground for a long time. The closest thing I've experienced is a hot air balloon ride on a trip a few years ago. I was terrified for the first five minutes, and then it went completely quiet, and I could see the whole valley. If space travel felt anything like that, I might change my mind. For now, though, I'm happy to watch it on TV."],
      ["Talk about the role of sleep in modern life. How do people around you sleep, what problem have you had, and what helps?", "Sleep is a broad topic, so let me focus on my own office. From what I've seen, most of my coworkers get by on six hours or less, and they're almost proud of it. I used to be the same way. Then, two winters ago, I fell asleep in the middle of a meeting, and my boss had to tap me on the shoulder. I was so embarrassed that I finally did something about it. When it comes to sleeping well, what matters most to me is having a routine. I turn off the lights at eleven, no matter what, and I haven't dozed off at work since."],
    ],
  },
  homework: [
    "낯선 단어 세 개(예: 다리, 산업, 로봇)를 골라 10초만 생각하고 각각 60초 동안 답하기",
    "D01을 메모 없이 100초 동안 녹음하고, 마지막 문장이 질문의 핵심 단어로 돌아오는지 확인하기",
    "The closest thing I've experienced is …로 해 본 적 없는 일 세 가지에 답하기",
    "넓은 주제 네 개(건강, 교육, 음식, 환경)를 각각 내 경험 하나로 좁히는 문장 말하기",
  ],
};

export default lesson;
