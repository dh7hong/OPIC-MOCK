import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Final correction and exam readiness",
  titleKo: "최종 교정과 시험 준비",
  objective: "Monitor and repair your own speech, open answers with purpose and close them with a clear ending.",
  objectiveKo: "말하면서 스스로 점검하고 고치며, 분명한 시작과 마무리로 모든 답변을 완성한다.",
  grammarNote:
    "마지막 수업의 패턴은 답변의 시작, 점검, 마무리를 책임져요. There are a couple of things I'd like to mention으로 방향을 먼저 알려 주고, 틀렸을 때는 or rather나 What I meant to say was로 짧게 고친 뒤 바로 이어 가세요. 실수를 고치려고 문장을 처음부터 다시 시작하는 습관은 오히려 유창성을 떨어뜨려요. 끝은 That's all이나 갑작스러운 침묵 대신, If it hadn't been for나 Even now처럼 이야기의 의미를 남기는 문장으로 닫으세요. 스스로 고치면서도 흐름을 잃지 않고 끝을 맺는 능력이, 마지막 순간에 IH 답변을 AL 쪽으로 끌어올려요.",
  board: [
    {
      pattern: "There are a couple of things I'd like to mention about [...], starting with [...].",
      ko: "저희 동네에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 오래된 시장부터 말할게요.",
      en: "There are a couple of things I'd like to mention about my neighborhood, starting with the old market.",
    },
    {
      pattern: "[...], or rather, [...].",
      ko: "저는 거기서 2년, 아니 정확히는 거의 3년 동안 살았어요.",
      en: "I lived there for two years, or rather, almost three years.",
    },
    {
      pattern: "What I meant to say was that [...].",
      ko: "제가 하려던 말은 그 일이 지루하다는 게 아니라 반복적이라는 거였어요.",
      en: "What I meant to say was that the job is repetitive, not that it's boring.",
    },
    {
      pattern: "If it hadn't been for [...], I would have [...].",
      ko: "제 친구가 아니었다면 저는 첫 주에 그만뒀을 거예요.",
      en: "If it hadn't been for my friend, I would have quit in the first week.",
    },
    {
      pattern: "Even now, whenever I [...], I [...].",
      ko: "지금도 그 다리를 건널 때마다 저는 그날 밤을 떠올려요.",
      en: "Even now, whenever I cross that bridge, I think back to that night.",
    },
  ],
  build: [
    "I would have given up.",
    "If it hadn't been for my coach, I would have given up after the first month.",
    "If it hadn't been for my coach, I would have given up after the first month, and even now, whenever I feel like quitting something, I hear her voice in my head.",
  ],
  change: [
    ["제 첫 직장에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 사람들부터 말할게요.", "There are a couple of things I'd like to mention about my first job, starting with the people."],
    ["그 여행에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 저희가 거기 어떻게 갔는지부터 말할게요.", "There are a couple of things I'd like to mention about that trip, starting with how we got there."],
    ["저희는 해변까지 버스를, 아니 정확히는 서로 다른 버스 두 대를 타고 갔어요.", "We took a bus, or rather, two different buses, to get to the beach."],
    ["그 일은 지난주 목요일, 아니 정확히는 금요일 이른 새벽에 일어났어요.", "It happened last Thursday, or rather, very early on Friday morning."],
    ["제가 하려던 말은 가격이 비싸다는 게 아니라 양이 적다는 거였어요.", "What I meant to say was that the portions are small, not that the prices are high."],
    ["제가 하려던 말은 저희가 결국 서로를 이해하게 됐다는 거였어요.", "What I meant to say was that we came to understand each other in the end."],
    ["내비게이션이 아니었다면 저희는 세 시간은 더 헤맸을 거예요.", "If it hadn't been for the GPS, we would have wandered around for another three hours."],
    ["그 갑작스러운 비가 아니었다면 저는 아내를 만나지 못했을 거예요.", "If it hadn't been for that sudden rain, I would never have met my wife."],
    ["지금도 밤늦게 전화벨 소리를 들을 때마다 저는 조금 긴장해요.", "Even now, whenever I hear the phone ring late at night, I get a little nervous."],
    ["지금도 저희가 모일 때마다 누군가 꼭 그 이야기를 꺼내요.", "Even now, whenever we get together, somebody always brings up that story."],
  ],
  translate: [
    ["영어 공부에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 제가 한 가장 큰 실수부터 말할게요.", "There are a couple of things I'd like to mention about studying English, starting with my biggest mistake."],
    ["제 상사, 아니 정확히는 예전 상사가 사람을 대하는 법에 대해 많은 걸 가르쳐 주셨어요.", "My boss, or rather, my former boss, taught me a great deal about dealing with people."],
    ["제가 하려던 말은 저희 형이 엄격하지만 불친절하지는 않다는 거였어요.", "What I meant to say was that my older brother is strict but not unkind."],
    ["그 간호사가 아니었다면 저는 검사를 받지 않고 집에 갔을 거예요.", "If it hadn't been for that nurse, I would have gone home without getting checked."],
    ["지금도 새 도시에 도착할 때마다 저는 먼저 가장 가까운 시장을 찾아요.", "Even now, whenever I arrive in a new city, I look for the nearest market first."],
    ["저희 학교에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 유난히 긴 점심시간부터 말할게요.", "There are a couple of things I'd like to mention about my school, starting with our unusually long lunch break."],
    ["이 문제에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 비용부터 말할게요.", "There are a couple of things I'd like to mention about this issue, starting with the cost."],
    ["저는 그 소식에 화가 났어요. 아니 정확히는, 아무도 저에게 말해 주지 않아서 실망했어요.", "I was angry about the news, or rather, I was disappointed that nobody had told me."],
    ["저는 표를 인터넷에서 샀어요. 아니 정확히는, 친구가 자기 계정으로 샀어요.", "I bought the tickets online, or rather, a friend bought them through her account."],
    ["제가 하려던 말은 그 변화가 하룻밤 사이에 일어난 게 아니라는 거였어요.", "What I meant to say was that the change didn't happen overnight."],
    ["제가 하려던 말은 저희가 돈이 아니라 시간이 부족했다는 거였어요.", "What I meant to say was that we were short of time, not short of money."],
    ["그 메모가 아니었다면 저는 면접 시간을 완전히 잊어버렸을 거예요.", "If it hadn't been for that note, I would have completely forgotten the interview time."],
    ["이웃의 개가 아니었다면 저는 연기를 전혀 알아채지 못했을 거예요.", "If it hadn't been for my neighbor's dog, I would never have noticed the smoke."],
    ["지금도 그 요리를 만들 때마다 저는 어머니께 전화해서 요리법을 다시 확인해요.", "Even now, whenever I make that dish, I call my mother to double-check the recipe."],
    ["지금도 무대에 오를 때마다 제 손바닥에 땀이 나기 시작해요.", "Even now, whenever I step onto a stage, my palms start to sweat."],
  ],
  listening: [
    ["그날에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 제가 왜 거기 혼자 있었는지부터 말할게요.", "There are a couple of things I'd like to mention about that day, starting with why I was there on my own."],
    ["저는 그 사람을 직장에서, 아니 정확히는 퇴근 후에 회사 근처 모퉁이의 테니스장에서 만났어요.", "I met him at work, or rather, after work, at the tennis court just around the corner from our office."],
    ["죄송해요, 제가 하려던 말은 그 식당이 문을 닫은 게 아니라 강 건너로 옮겼다는 거였어요.", "Sorry, what I meant to say was that the restaurant moved across the river, not that it closed down."],
    ["출구에서 저를 기다려 준 안내원이 아니었다면, 저는 마지막 셔틀버스를 놓쳤을 거예요.", "If it hadn't been for the guide who waited for me at the exit, I would have missed the last shuttle bus."],
    ["지금도 상자에서 그 목도리를 꺼낼 때마다 저는 그날 밤 저희가 얼마나 추웠는지 떠올리며 웃어요.", "Even now, whenever I pull that scarf out of the box, I laugh about how cold we were that night."],
  ],
  conversation: [
    ["What would you like people to know about your hometown?", "There are a couple of things I'd like to mention, starting with the food. We're known for spicy rice cakes, and everyone has an opinion about the best shop. The other thing is the river, which is gorgeous in October."],
    ["How long have you been preparing for this test?", "I've been preparing for six months, or rather, I've been preparing seriously for about three. For the first half, I mostly bought books and didn't open them. Once I started recording myself, I could finally hear my own mistakes."],
    ["Who has helped you the most with your English?", "My coworker Grace, without question. If it hadn't been for her, I would have kept translating every sentence in my head. She'd just say, \"Tell me the story,\" and wait. It was uncomfortable, but it worked."],
    ["Is there a place that still makes you emotional?", "Yes, my old elementary school. Even now, whenever I walk past the gate, I remember my grandfather waiting there with an umbrella. He came every rainy day for six years, and he never once complained."],
    ["What do you do when you notice you have made a mistake while speaking?", "I fix it quickly and keep going. I'll say something like \"or rather\" and give the right word. I used to start the whole sentence over, but that made me lose my train of thought."],
    ["Tell me about a time someone misunderstood what you said.", "I once told a friend that her new haircut looked \"interesting,\" and she didn't talk to me all afternoon. What I meant to say was that it was unusual in a good way. I bought her a coffee, and we laughed it off."],
    ["What was a lucky moment in your life?", "I once got off a bus one stop early by mistake and saw a \"help wanted\" sign at a print shop. If it hadn't been for that mistake, I would never have found the career I love."],
    ["How do you calm your nerves before something important?", "I breathe out slowly, and then I picture myself telling the story to my sister. Even now, whenever I have a big presentation, I do that in the hallway. It sounds silly, but my voice stops shaking."],
    ["What will you do on the day your exam is finally over?", "I'm going to take my study group out for grilled eel, because we promised each other. Then I'll turn off my alarm and sleep in the next morning. After that, I'd like to plan a trip where I can actually use my English."],
    ["How has your speaking changed since you started this course?", "I used to stop after two or three sentences because I'd run out of things to say. Now I set the scene, tell the story and explain why it mattered. I still make mistakes, but I don't freeze anymore."],
  ],
  speaking: [
    [
      "Tell me about a goal you have been working toward. How did it begin, what difficulties have you faced, and what will you do once you reach it?",
      "There are a couple of things I'd like to mention about this, starting with why I set the goal in the first place. About a year and a half ago, my company held a meeting with a partner from Singapore, and I was asked to explain our product in English. I'd prepared for days, or rather, I'd memorized a script for days, and the moment they asked me a question, my mind went blank. My manager had to step in. I went home that night and promised myself that it would never happen again. The first few months were rough. I'd record myself every morning, and I honestly hated the sound of my own voice. In the winter, I almost gave up, because my score hadn't moved at all. If it hadn't been for my study partner, Minji, I would have stopped right there. She told me to quit memorizing and just tell her what I'd done that day, and little by little, the sentences started to connect. Last month, I led a full meeting in English, and I even made somebody laugh. Once I get the score I'm after, I'm going to apply for a position on our overseas team. Even now, whenever I walk past that meeting room, I remember how far I've come.",
    ],
    [
      "Describe a person who changed the direction of your life. What was the situation, and what might have happened without that person?",
      "The person I'd like to talk about is Mr. Han, who owned a bicycle repair shop on the corner of my street. When I was seventeen, I was doing badly in school, and I'd pretty much decided to drop out. One afternoon, I took my bike in because the brakes weren't working. Mr. Han looked at it, handed me a wrench, and said, \"You do it.\" I told him I couldn't, and he just went back to reading his newspaper. It took me two hours, or rather, closer to three, but I fixed it. When I finally finished, he checked it and said, \"See? You're not lazy. You're just bored.\" Nobody had ever said anything like that to me. After that, I started helping out at the shop on weekends, and he'd explain how gears and machines worked. That's how I ended up studying mechanical engineering, and I now design elevators for a living. If it hadn't been for him, I would have left school that spring, and I honestly don't know where I'd be. He retired a few years ago, but we still have lunch together every couple of months. Even now, whenever I run into a problem I can't solve, I imagine him handing me a wrench and going back to his newspaper.",
    ],
  ],
  mistakes: [
    ["If it hadn't been for my teacher, I would give up last year.", "If it hadn't been for my teacher, I would have given up last year.", "과거 사실과 반대되는 가정이므로 would have + 과거분사를 써요."],
    ["Even now, whenever I will hear that song, I think of him.", "Even now, whenever I hear that song, I think of him.", "whenever가 이끄는 시간절에는 will을 쓰지 않고 현재형을 써요."],
    ["I succeeded to pass the test on my third attempt.", "I succeeded in passing the test on my third attempt.", "succeed 뒤에는 to부정사가 아니라 in + -ing를 써요."],
    ["I studied hard and prepared the exam for almost six months.", "I studied hard and prepared for the exam for almost six months.", "수험생이 시험을 준비하는 것은 prepare for the exam이에요. prepare the exam은 시험 문제를 만든다는 뜻이에요."],
    ["My English has improved a lot since three years ago I moved here.", "My English has improved a lot since I moved here three years ago.", "since 뒤에는 주어 + 동사가 오고, three years ago 같은 시간 표현은 그 절의 끝에 써요."],
    ["He made me to realize how important practice is.", "He made me realize how important practice is.", "사역동사 make는 목적어 뒤에 to 없이 동사원형을 써요."],
    ["The most hardest part was speaking without a script.", "The hardest part was speaking without a script.", "hardest가 이미 최상급이라서 most를 붙이지 않아요."],
    ["I'm used to speak in front of large groups now.", "I'm used to speaking in front of large groups now.", "'~에 익숙하다'는 be used to -ing예요. used to + 동사원형은 과거의 습관을 말해요."],
  ],
  challenge: {
    translate: [
      ["그 경험에 대해 말하고 싶은 게 두어 가지 있는데, 먼저 제가 왜 그렇게 오랫동안 아무한테도 말하지 않았는지부터 말할게요.", "There are a couple of things I'd like to mention about that experience, starting with why I didn't tell anyone about it for such a long time."],
      ["저희는 그 집을 한 달 만에, 아니 정확히는 5주 만에 고쳤고, 페인트칠은 처음부터 끝까지 전부 저희가 직접 했어요.", "We fixed up the house in a month, or rather, in five weeks, and we did all of the painting ourselves from start to finish."],
      ["제가 하려던 말은 옛날이 더 좋았다는 게 아니라, 그때는 사람들이 서로에게 시간을 훨씬 더 많이 내줬다는 거였어요.", "What I meant to say was not that the old days were better, but that people used to make a lot more time for each other back then."],
      ["그날 아침에 쏟은 커피가 아니었다면, 저는 평소 타던 기차를 탔을 거고 그 옛 친구를 다시 우연히 만나지 못했을 거예요.", "If it hadn't been for the coffee I spilled that morning, I would have caught my usual train and never run into that old friend again."],
      ["지금도 어려운 결정을 해야 할 때마다 저는 할아버지가 마지막으로 보내 주신 편지를 꺼내서 처음부터 다시 읽어요.", "Even now, whenever I have to make a difficult decision, I take out the last letter my grandfather sent me and read it all over again."],
    ],
    converse: [
      ["Tell me about the most useful feedback you have ever received. Who gave it to you, how did you react at first, and how has it affected you since?", "It came from my first editor, or rather, my first manager at a small magazine. She handed back an article I was really proud of and said, \"You've told me everything except why I should care.\" I was hurt, and I complained about it to my friends all weekend. But when I read the article again on Monday, I saw that she was absolutely right. If it hadn't been for that comment, I would have kept writing long, empty paragraphs. Even now, whenever I finish something, I ask myself that same question before I send it to anybody."],
      ["Imagine you are giving advice to someone who starts this course tomorrow. What should they do, what should they avoid, and what do you wish you had known?", "There are a couple of things I'd mention, starting with recording. They should record themselves from day one, even if it's painful, because you can't fix what you can't hear. What they should avoid is memorizing whole answers. I did that for the first month, and I fell apart whenever the question changed slightly. I wish I'd known that pausing is perfectly fine as long as you keep the story moving. If it hadn't been for a classmate who told me that, I would have kept rushing. And finally, they should talk about their real life, because true stories are so much easier to remember."],
    ],
  },
  homework: [
    "D01을 메모 없이 100초 동안 녹음하고, 첫 문장과 마지막 문장만 따로 들으며 점검하기",
    "모의고사 A와 B에서 가장 많이 나온 오류 두 가지를 적고, 바른 문장을 다섯 개씩 말하기",
    "자기소개, 과거 경험, 비교, 의견 질문을 하나씩 골라 쉬지 않고 이어서 답하기 (각 90초)",
    "시험 전날용 메모 만들기: 시작 문장 둘, 고쳐 말하는 표현 둘, 마무리 문장 둘",
  ],
};

export default lesson;
