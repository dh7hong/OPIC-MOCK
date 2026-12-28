import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Fluency and recovery",
  titleKo: "막힘없이 말하기와 자연스러운 복구",
  objective: "Keep an answer moving when you need time, make a slip or can't find a word.",
  objectiveKo: "시간이 필요하거나 실수했거나 단어가 생각나지 않아도 답변을 이어 간다.",
  grammarNote:
    "원어민도 말하다가 멈추고, 고치고, 단어를 잊어버려요. 차이는 그 순간을 영어로 메운다는 점이에요. Let me think로 시간을 벌고, or actually로 고치고, It's a kind of ... that으로 모르는 단어를 설명하고, What I'm trying to say is로 요점을 다시 잡아요. '음...', '그...' 같은 한국어 추임새나 긴 침묵, 처음부터 다시 시작하는 습관이 가장 큰 함정이에요. 다만 같은 표현을 반복하면 외운 것처럼 들리니 한 답변에 한두 번만 쓰세요. 막혔을 때 스스로 빠져나오는 힘은 AL 수준의 유창성을 보여 줘요.",
  board: [
    {
      pattern: "That's a good question. Let me think, [...].",
      ko: "좋은 질문이네요. 생각해 볼게요, 아마 우리가 부산으로 이사한 해였던 것 같아요.",
      en: "That's a good question. Let me think, it was probably the year we moved to Busan.",
    },
    {
      pattern: "[...], or actually, [...].",
      ko: "우리는 거기에 사흘 있었어요, 아니 사실은 나흘이었어요, 비행기가 취소됐거든요.",
      en: "We stayed there for three days, or actually, four, because our flight was canceled.",
    },
    {
      pattern: "I can't think of the word, but it's a kind of [...] that [...].",
      ko: "단어가 생각나지 않는데, 뜨거운 냄비를 잡을 때 쓰는 일종의 장갑이에요.",
      en: "I can't think of the word, but it's a kind of glove that you use for hot pots.",
    },
    {
      pattern: "What I'm trying to say is that [...].",
      ko: "제가 하려는 말은, 돈이 그 결정의 진짜 이유는 아니었다는 거예요.",
      en: "What I'm trying to say is that money wasn't the real reason for the decision.",
    },
    {
      pattern: "Anyway, going back to [...], [...].",
      ko: "어쨌든, 콘서트 이야기로 돌아가면, 우리는 결국 맨 뒷줄에 앉게 됐어요.",
      en: "Anyway, going back to the concert, we ended up sitting in the very last row.",
    },
  ],
  build: [
    "I bought this lamp in Italy.",
    "I bought this lamp in Italy, or actually, in France, on the last day of my trip.",
    "I bought this lamp in Italy, or actually, in France, on the last day of my trip, and what I'm trying to say is that it reminds me of my mother.",
  ],
  change: [
    ["좋은 질문이네요. 생각해 볼게요, 제가 마지막으로 연극을 본 건 아마 2년 전이었을 거예요.", "That's a good question. Let me think, the last time I saw a play was probably two years ago."],
    ["좋은 질문이네요. 생각해 볼게요, 저는 아마 바다보다 산을 고를 것 같아요.", "That's a good question. Let me think, I'd probably choose the mountains over the ocean."],
    ["저는 그 사람을 직장에서 만났어요, 아니 사실은 동료의 결혼식에서 만났어요.", "I met him at work, or actually, at the wedding of one of my coworkers."],
    ["수업은 일곱 시에 시작해요, 아니 사실은 일곱 시 반이에요, 최근에 바뀌었거든요.", "The class starts at seven, or actually, seven thirty, since they changed it recently."],
    ["단어가 생각나지 않는데, 목에 두르는 일종의 베개예요.", "I can't think of the word, but it's a kind of pillow that goes around your neck."],
    ["단어가 생각나지 않는데, 은행에 넣어 두고 쓰지 않는 일종의 돈이에요.", "I can't think of the word, but it's a kind of money that you keep in the bank and don't touch."],
    ["제가 하려는 말은, 작은 습관이 큰 목표보다 더 중요하다는 거예요.", "What I'm trying to say is that small habits matter more than big goals."],
    ["제가 하려는 말은, 우리는 서로 화가 난 게 아니라 그냥 지쳐 있었다는 거예요.", "What I'm trying to say is that we weren't angry with each other, just exhausted."],
    ["어쨌든, 제 첫 직장 이야기로 돌아가면, 저는 거기서 겨우 여섯 달쯤 일했어요.", "Anyway, going back to my first job, I only worked there for about six months."],
    ["어쨌든, 질문으로 돌아가면, 저는 보통 저녁에 음악을 들어요.", "Anyway, going back to your question, I usually listen to music in the evening."],
  ],
  translate: [
    ["좋은 질문이네요. 생각해 볼게요, 저는 전에는 한 번도 그걸 그런 식으로 생각해 본 적이 없어요.", "That's a good question. Let me think, I've never really looked at it that way before."],
    ["표는 5만 원이었어요, 아니 사실은 6만 원이었어요, 우리가 늦게 예매했거든요.", "The ticket was fifty thousand won, or actually, sixty thousand, because we booked late."],
    ["단어가 생각나지 않는데, 벽에 구멍을 뚫는 일종의 도구예요.", "I can't think of the word, but it's a kind of tool that makes holes in walls."],
    ["제가 하려는 말은, 그 경험이 저를 더 조심스러운 사람으로 만들었다는 거예요.", "What I'm trying to say is that the experience made me a more careful person."],
    ["어쨌든, 우리 할아버지 이야기로 돌아가면, 할아버지는 평생 우체국에서 일하셨어요.", "Anyway, going back to my grandfather, he worked at the post office his whole life."],
    ["좋은 질문이네요. 생각해 볼게요, 제가 가장 좋아했던 과목은 아마 역사였을 거예요.", "That's a good question. Let me think, my favorite subject was probably history."],
    ["좋은 질문이네요. 생각해 볼게요, 저는 십 년 뒤에는 더 작은 도시에 살고 있을지도 몰라요.", "That's a good question. Let me think, I might be living in a smaller city in ten years."],
    ["우리는 그 소파를 새로 샀어요, 아니 사실은 이웃에게서 샀는데, 새것처럼 보였어요.", "We bought that sofa new, or actually, from a neighbor, but it looked brand new."],
    ["제 사촌은 의사예요, 아니 사실은 수의사라서 하루 종일 동물을 치료해요.", "My cousin is a doctor, or actually, a vet, so she treats animals all day."],
    ["단어가 생각나지 않는데, 바닥 밑에서 집을 데워 주는 일종의 장치예요.", "I can't think of the word, but it's a kind of system that warms your home from under the floor."],
    ["단어가 생각나지 않는데, 약을 받으라고 의사가 주는 일종의 종이예요.", "I can't think of the word, but it's a kind of note that a doctor gives you for medicine."],
    ["제가 하려는 말은, 온라인 회의가 항상 우리 시간을 절약해 주지는 않는다는 거예요.", "What I'm trying to say is that online meetings don't always save us time."],
    ["제가 하려는 말은, 그때 제가 누군가에게 도움을 요청했어야 했다는 거예요.", "What I'm trying to say is that I should have asked somebody for help back then."],
    ["어쨌든, 그 사고 이야기로 돌아가면, 다행히 그날 아무도 심하게 다치지 않았어요.", "Anyway, going back to the accident, luckily, nobody was seriously hurt that day."],
    ["어쨌든, 제가 하던 말로 돌아가면, 그 가게는 작년 겨울에 폐업했어요.", "Anyway, going back to what I was saying, the store went out of business last winter."],
  ],
  listening: [
    ["좋은 질문이네요. 생각해 볼게요, 그건 제가 대학을 졸업한 직후였으니까 스물네 살쯤이었을 거예요.", "That's a good question. Let me think, it was right after I graduated from college, so I must have been about twenty-four."],
    ["우리는 기차를 타고 거기에 갔어요, 아니 사실은 버스를 탔어요, 그 주말에 기차표가 다 팔렸었거든요.", "We went there by train, or actually, we took a bus, because the train tickets were all sold out that weekend."],
    ["단어가 생각나지 않는데, 병뚜껑이 안 열릴 때 쓰는 일종의 고무로 된 물건이에요.", "I can't think of the word, but it's a kind of rubber thing that you use when a jar won't open."],
    ["제가 하려는 말은, 그 도시가 싫은 건 아니지만 거기서 아이를 키우고 싶지는 않다는 거예요.", "What I'm trying to say is that I don't dislike the city, but I wouldn't want to raise kids there."],
    ["어쨌든, 그 면접 이야기로 돌아가면, 저는 회사 이름을 잘못 말했는데 신기하게도 합격했어요.", "Anyway, going back to the interview, I got the name of the company wrong, and somehow they still hired me."],
  ],
  conversation: [
    ["If you could have dinner with anyone from history, who would it be?", "That's a good question. Let me think, I'd probably pick King Sejong. I'd love to ask him how he came up with the idea for the Korean alphabet, and what people around him thought of it at first."],
    ["What was the first thing you ever bought with your own money?", "It was a pair of headphones, or actually, a wallet, and the headphones came later. I'd worked at a convenience store for a month, and it felt strange to put my pay into something I'd just bought with it."],
    ["Describe a tool or gadget in your kitchen that you use often.", "I can't think of the word, but it's a kind of basket that you put over boiling water to cook vegetables. I use it almost every day because it's quick, and there's hardly anything to clean up."],
    ["What do you do when you forget a word while speaking English?", "I used to freeze completely, but now I just describe the thing. For example, I once forgot the word \"receipt\" at a store in Guam, so I said \"the paper that shows what I paid,\" and it worked perfectly."],
    ["Do you think you're more of a planner or a spontaneous person?", "Hmm, a bit of both, I guess. I plan my workdays down to the minute, but on trips I hardly plan at all. What I'm trying to say is that I need order at work and freedom everywhere else."],
    ["When was the last time you misunderstood someone?", "It was just last week. My boss said the report was \"interesting,\" and I thought she liked it. Well, as it turned out, she wanted me to redo half of it. Now I always ask what people mean."],
    ["Tell me about a sound or a smell that brings back memories.", "The smell of rain on dry ground takes me right back to my grandmother's farm. We used to sit on the porch and eat potatoes while it poured. There's actually a word for that smell, but it escapes me."],
    ["What is something most people don't know about you?", "Let me see. Well, I used to be a pretty serious chess player, or at least I was until high school. I even won a small regional tournament, but I quit when I started preparing for college entrance exams."],
    ["How do you feel about speaking in front of a group?", "I don't love it, but I'm much better than I was. I used to memorize every word, and if I lost one line, I lost everything. Now I just remember three main points, and I talk around them."],
    ["What would you do with an extra day off every week?", "Oh, that's a nice thought. I'd probably spend the morning at a bookstore and the afternoon doing nothing at all. Actually, let me take that back, because my wife would definitely have a list of chores waiting for me."],
  ],
  speaking: [
    [
      "Tell me about a time when communication went wrong. What happened, and how did you deal with it?",
      "Okay, let me think for a second. The one that comes to mind happened about three years ago in Osaka, or actually, it was Kyoto, because I remember the temple. I was traveling alone, and I'd left my phone charger on the train. My battery was at two percent, so I went into a small electronics shop. The owner didn't speak English or Korean, and I don't speak Japanese. I couldn't think of any way to say \"charger,\" so I started acting it out. I pretended to be a phone falling asleep and then waking up. He looked at me very seriously, went into the back, and came out with a pillow. We both stared at it, and then we burst out laughing. In the end, I drew a picture on the back of a receipt, and he understood right away. He even let me charge my phone there while we drank tea. What I'm trying to say is that the mistake turned into the best part of the trip. Ever since then, I haven't worried so much about perfect words. If one way doesn't work, I just try another.",
    ],
    [
      "Describe an object that is important to you. What does it look like, where did it come from, and why have you kept it?",
      "That's an easy one, actually. It's an old wooden box that sits on my desk. I can't think of the exact word for it, but it's a kind of box that people used to keep sewing supplies in, you know, thread and buttons and needles. It's about the size of a shoebox, it's dark brown, and one corner is chipped. It belonged to my grandmother, who raised me until I was seven. She was a seamstress, or rather, she fixed clothes for people in the neighborhood, and that box was always open next to her. When she passed away, my relatives were dividing up her things, and nobody wanted it. I took it home on the subway, holding it on my lap the whole way. These days, I keep letters and spare keys in it. Anyway, going back to why I've kept it, it's not because it's valuable. It's because when I open it, there's still a faint smell of her house, and for a moment, I'm six years old again. I'll probably give it to my daughter someday, if she wants it.",
    ],
  ],
  mistakes: [
    ["Let me think about, it was probably in the spring.", "Let me think about it, it was probably in the spring.", "think about 뒤에는 목적어가 필요해요. Let me think 또는 Let me think about it으로 말해요."],
    ["How do you call this kind of tool in English?", "What do you call this kind of tool in English?", "'뭐라고 부르나요'는 how가 아니라 what do you call이에요."],
    ["I don't remember what is the name of the actor.", "I don't remember what the name of the actor is.", "문장 안에 들어간 질문은 주어 + 동사 순서로 말해요."],
    ["Sorry, I was confusing with another trip we took.", "Sorry, I was confusing it with another trip we took.", "'A를 B와 헷갈리다'는 confuse A with B예요. 목적어 it을 빠뜨리지 않아요."],
    ["What I'm trying to say is that people needs more rest.", "What I'm trying to say is that people need more rest.", "people은 복수라서 동사에 -s를 붙이지 않아요."],
    ["It's a kind of machine that it dries your clothes.", "It's a kind of machine that dries your clothes.", "that이 이미 주어 역할을 해요. 뒤에 it을 또 넣지 않아요."],
    ["My mind became white when the interviewer looked at me.", "My mind went blank when the interviewer looked at me.", "'머릿속이 하얘졌다'는 my mind went blank라고 해요."],
    ["Anyway, going back the story, we never found the owner.", "Anyway, going back to the story, we never found the owner.", "'~로 돌아가다'는 go back to예요. to를 빠뜨리지 않아요."],
  ],
  challenge: {
    translate: [
      ["좋은 질문이네요. 생각해 볼게요, 저는 원래 요리사가 되고 싶었는데, 식당에서 여름 내내 일해 보고 나서 마음을 바꿨어요.", "That's a good question. Let me think, I originally wanted to be a chef, but I changed my mind after I spent a whole summer working in a restaurant."],
      ["그 일은 제가 대학교 2학년 때 일어났어요, 아니 사실은 3학년 때였어요, 그때 제가 이미 기숙사에서 나온 뒤였던 게 기억나거든요.", "It happened when I was a sophomore, or actually, a junior, because I remember that I had already moved out of the dorm by then."],
      ["단어가 생각나지 않는데, 이사할 때 깨지기 쉬운 물건을 싸는 일종의 비닐이고, 아이들은 그걸 터뜨리는 걸 정말 좋아해요.", "I can't think of the word, but it's a kind of plastic that you wrap around fragile things when you move, and kids absolutely love popping it."],
      ["제가 하려는 말은, 우리가 그 일로 다투긴 했지만, 결국 그 대화 덕분에 그 어느 때보다 더 가까워졌다는 거예요.", "What I'm trying to say is that even though we argued about it, that conversation brought us closer in the end than we had ever been before."],
      ["어쨌든, 그날 밤 이야기로 돌아가면, 우리는 마지막 버스를 놓쳤고, 택시를 잡을 수 없어서 결국 한 시간 넘게 걸어서 집에 갔어요.", "Anyway, going back to that night, we missed the last bus, and since we couldn't get a taxi, we ended up walking home for more than an hour."],
    ],
    converse: [
      ["Explain something that is common in Korea but hard to describe in English. What is it, how is it used, and what do visitors think of it?", "Let me think of a good one. How about \"nunchi\"? There isn't really one English word for it, but it's a kind of skill that lets you read the mood in a room. For example, if my friend says she's fine but keeps looking at the clock, nunchi tells me it's time to go home. People use the word all the time, usually when somebody doesn't have any. A coworker from Australia told me it was stressful at first, or actually, she said confusing. But now she uses the word herself, even when she's speaking English."],
      ["Tell me about a time you had to explain something without being prepared. What was the situation, what did you say, and how did it turn out?", "Last spring, my manager got stuck in traffic, and I had to give a tour of our factory to some visitors from overseas. I had about five minutes' notice. My mind went blank at the start, so I told them honestly, \"I'm not the expert, but I'll show you my favorite parts.\" I didn't know the names of half the machines, so I just described what they did. It was a little messy, but they asked a lot of questions, and they laughed at my jokes. Afterward, one of them said it was the most enjoyable tour he'd had."],
    ],
  },
  homework: [
    "D01을 메모 없이 90초 동안 녹음하기 (3초 이상 멈추지 않기)",
    "집에 있는 물건 다섯 개를 이름을 말하지 않고 영어로 설명하기",
    "녹음에서 '음', '어' 같은 소리를 세고, 영어 표현으로 바꿔 다시 말하기",
    "or actually를 써서 스스로 고쳐 말하는 문장 다섯 개 만들기",
  ],
};

export default lesson;
