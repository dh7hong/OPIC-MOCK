import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "Individual correction clinic",
  titleKo: "개인별 교정 클리닉: 굳어진 오류 고치기",
  objective: "Find and remove the fossilized errors in articles, tense, agreement and prepositions that hold answers at IH.",
  objectiveKo: "관사, 시제, 수 일치, 전치사에서 굳어진 오류를 찾아 고치고, 말하면서 스스로 점검한다.",
  grammarNote:
    "오늘은 뜻은 통하지만 IH 답변에 계속 남아 있는 작은 오류를 집중해서 고쳐요. 과거완료(had p.p.)는 과거의 두 일 중 먼저 일어난 일에, 현재완료 진행(have been -ing)은 지금까지 이어지는 일에 써요. 처음 말하는 것은 a, 다시 말하는 것은 the를 쓰고, one of the 뒤에는 복수 명사와 단수 동사가 와요. 한국어에는 관사도 수 일치도 없어서, 이야기가 길어지고 내용에 집중할수록 이런 실수가 다시 나와요. 한두 번의 실수는 괜찮지만, 같은 오류가 계속 반복되면 시제와 정확성을 안정적으로 유지해야 하는 AL로 보기 어려워요.",
  board: [
    {
      pattern: "By the time [...], [...] had already [...].",
      ko: "제가 공항에 도착했을 때는 탑승구가 이미 닫혀 있었어요.",
      en: "By the time I got to the airport, the gate had already closed.",
    },
    {
      pattern: "I've been [...]ing for [...], and I still [...].",
      ko: "저는 10년째 운전을 하고 있는데, 아직도 평행 주차가 무서워요.",
      en: "I've been driving for ten years, and I still get nervous about parallel parking.",
    },
    {
      pattern: "One of the [...]s that [...] is [...].",
      ko: "제가 자주 가는 가게 중 하나는 오래된 음반을 파는 작은 가게예요.",
      en: "One of the stores that I visit often is a tiny place that sells old records.",
    },
    {
      pattern: "There's a [...] near [...], and the [...] is [...].",
      ko: "저희 사무실 근처에 국숫집이 하나 있는데, 그 가게는 항상 붐벼요.",
      en: "There's a noodle shop near my office, and the shop is always crowded at lunchtime.",
    },
    {
      pattern: "Every time I [...], it reminds me of [...].",
      ko: "그 노래를 들을 때마다 대학교 기숙사에서 보낸 첫 겨울이 생각나요.",
      en: "Every time I hear that song, it reminds me of my first winter in the college dorm.",
    },
  ],
  build: [
    "The show had already started.",
    "By the time we found our seats, the show had already started.",
    "By the time we found our seats, the show had already started, and one of the ushers was asking us to sit down as quietly as possible.",
  ],
  change: [
    ["경찰이 도착했을 때는 두 운전자가 이미 합의를 했어요.", "By the time the police arrived, the two drivers had already settled the matter."],
    ["저희가 매표소에 도착했을 때는 표가 이미 매진됐어요.", "By the time we reached the box office, the tickets had already sold out."],
    ["저는 3년째 기타를 배우고 있는데, 아직도 이 코드가 어려워요.", "I've been learning the guitar for three years, and I still struggle with this chord."],
    ["저희는 몇 달째 아파트를 찾고 있는데, 아직도 마음에 드는 곳을 못 찾았어요.", "We've been looking for an apartment for months, and we still haven't found one we like."],
    ["저를 짜증 나게 하는 것 중 하나는 극장에서 통화하는 사람들이에요.", "One of the things that annoy me most is people talking on the phone in theaters."],
    ["저를 가장 많이 도와준 사람 중 한 명은 제 첫 상사예요.", "One of the people who helped me the most is my very first supervisor."],
    ["저희 집 근처에 개울이 하나 있는데, 그 개울은 여름에 물이 거의 말라요.", "There's a stream near my house, and the stream is almost dry in the summer."],
    ["경찰서 옆 모퉁이 근처에 약국이 하나 있는데, 그 약국은 늦게까지 열어요.", "There's a pharmacy near the corner by the police station, and the pharmacy is open late."],
    ["이 사진을 볼 때마다 저희가 여름마다 함께 가던 바닷가가 생각나요.", "Every time I look at this picture, it reminds me of the beach we used to visit every summer."],
    ["군고구마 냄새를 맡을 때마다 할아버지가 생각나요.", "Every time I smell roasted sweet potatoes, it reminds me of my grandfather."],
  ],
  translate: [
    ["제가 일어났을 때는 룸메이트가 이미 출근했고, 커피도 다 식어 있었어요.", "By the time I woke up, my roommate had already left for work, and the coffee had gone cold."],
    ["그녀는 5년째 이 회사에 다니고 있는데, 아직도 매일 새로운 것을 배워요.", "She's been working at this company for five years, and she still learns something new every day."],
    ["제가 자란 도시에서 기억나는 건물 중 하나는 빨간 벽돌 우체국이에요.", "One of the buildings that I remember from my hometown is a red brick post office."],
    ["학교 정문 근처에 분식집이 하나 있었는데, 그 가게는 이제 없어졌어요.", "There was a snack bar near the school gate, and the snack bar is gone now."],
    ["비행기를 탈 때마다 혼자 떠났던 첫 여행이 생각나요.", "Every time I get on a plane, it reminds me of the first trip I took by myself."],
    ["소방차가 왔을 때는 이웃들이 이미 불을 껐어요.", "By the time the fire truck came, the neighbors had already put out the fire."],
    ["제가 답장을 보냈을 때는 그 자리가 이미 다른 사람에게 갔어요.", "By the time I replied to the email, the position had already gone to someone else."],
    ["남편은 작년부터 채식을 하고 있는데, 아직도 삼겹살을 그리워해요.", "My husband has been eating vegetarian food for a year, and he still misses grilled pork belly."],
    ["저는 15년째 안경을 쓰고 있는데, 아직도 어디에 뒀는지 잊어버려요.", "I've been wearing glasses for fifteen years, and I still forget where I put them."],
    ["제가 저지른 실수 중 하나는 계약서를 꼼꼼히 읽지 않은 거예요.", "One of the mistakes that I made was not reading the contract carefully."],
    ["저희 동네를 찾는 관광객들이 묻는 질문 중 하나는 현지인들이 어디서 먹느냐예요.", "One of the questions that tourists ask in our area is where the locals eat."],
    ["지하철역 근처에 시장이 하나 있는데, 그 시장은 일요일에 문을 닫아요.", "There's a market near the subway station, and the market is closed on Sundays."],
    ["저희 부모님 댁 근처에 저수지가 하나 있는데, 그 저수지는 겨울에 아름다워요.", "There's a reservoir near my parents' place, and the reservoir is beautiful in the winter."],
    ["그 역을 지나갈 때마다 제 첫 직장이 생각나요.", "Every time I pass through that station, it reminds me of my first job."],
    ["비가 지붕에 떨어지는 소리를 들을 때마다 시골에서 보낸 방학이 생각나요.", "Every time I hear rain on the roof, it reminds me of my school vacations in the countryside."],
  ],
  listening: [
    ["저희가 케이크를 들고 들어갔을 때는 누군가 이미 깜짝 파티를 망쳐 놓았어요.", "By the time we walked in with the cake, somebody had already spoiled the surprise party for her."],
    ["저는 거의 2년째 아침마다 수영을 하고 있는데, 아직도 차가운 물에 들어가는 게 싫어요.", "I've been swimming every morning for almost two years now, and I still hate getting into the cold water."],
    ["제가 여행에서 배운 것 중 하나는 가방을 가볍게 싸는 것이 생각보다 어렵다는 거예요.", "One of the things that I've learned from traveling is that packing light is harder than it sounds."],
    ["저희 건물 뒤에 놀이터가 하나 있는데, 낮에는 비어 있지만 해가 지면 십 대들로 가득 차요.", "There's a playground behind our building, and it's empty during the day, but it fills up with teenagers after sunset."],
    ["그 골목을 걸을 때마다 저희가 강아지를 발견한 날이 떠올라서 혼자 웃게 돼요.", "Every time I walk down that alley, it reminds me of the day we found our puppy, and I end up smiling to myself."],
  ],
  conversation: [
    ["Have you ever missed part of an important family event? What happened?", "By the time I got to my cousin's graduation, the ceremony had already ended. I'd gotten off at the wrong station and had to walk for half an hour. Luckily, everyone was still taking pictures, so I made it into a few of them."],
    ["What have you been doing for a long time that you still find difficult?", "I've been waking up at six for four years, and I still need three alarms. My wife has given up on me. Once I'm in the shower, though, I'm perfectly fine."],
    ["Who is one of the people who have influenced you the most?", "One of the people who have influenced me the most is my aunt. She opened a flower shop when she was fifty, even though everyone told her not to. The shop is still doing well today."],
    ["Describe a shop or a building near your home.", "There's a bookstore near my apartment, and the bookstore has a cat that sleeps by the register. It's an old building with creaky wooden floors. I drop by whenever I have a free hour."],
    ["Is there a smell or a sound that brings back memories for you?", "Every time I smell sunscreen, it reminds me of family trips to the east coast. My mother would cover us in it until we looked like ghosts. I was embarrassed then, but I do the same to my kids now."],
    ["What had you already learned before you started your current job or studies?", "I'd already worked part-time at a call center for two years before I joined my company. I'd learned how to stay calm with angry customers. That skill has helped me more than anything I studied in college."],
    ["What equipment or furniture do you have at your workplace or school?", "We don't have a lot of furniture, but we have some really comfortable chairs. The company replaced all of them last fall. There's also a standing desk by the window, and everybody fights over it."],
    ["What is one thing visitors to Korea often ask you about?", "One of the questions they always ask me is how we eat so much spicy food. I usually tell them that we grow up with it. Then I take them somewhere mild first, just to be safe."],
    ["Tell me about a friend from your school days. How did the two of you become close?", "I've known my friend Yuna since we were in middle school, so it's been almost twenty years. We met on the first day because we'd both gone to the wrong classroom. We've been laughing about it ever since."],
    ["What did your family do last weekend, and what do you usually do together?", "Last weekend, we drove to Chuncheon and went on a boat ride. We usually don't go that far, though. Most Saturdays, we just have a late breakfast and walk to the market together."],
  ],
  speaking: [
    [
      "Tell me about a time when you missed something important or arrived too late. Describe what had happened before that and how you felt.",
      "This goes back to my last year of college. My favorite band was playing in Busan, and my friend Hyunwoo and I had been saving up for the tickets since the beginning of the semester. On the day of the concert, we were supposed to take the one o'clock train. But I'd stayed up late the night before finishing a paper, and I slept right through my alarm. By the time I opened my eyes, Hyunwoo had already called me eleven times. I threw on some clothes and ran to the station, but the train had left ten minutes earlier. The next one was sold out, so we had to take a bus, and there was an accident on the highway. By the time we finally walked into the hall, the band had already played most of their songs. I felt terrible, because it was completely my fault. We only heard the last three songs, but one of them was our favorite, and we sang along until we lost our voices. Hyunwoo has been teasing me about it for eight years now, and he still calls me every time we have to catch a train. These days, I pack the night before, and I set two alarms.",
    ],
    [
      "Describe a shop or restaurant you go to often. What is it like, how long have you been going there, and what has changed?",
      "There's a small dumpling place near my office, and it's probably the restaurant I know best in the entire city. It's in the basement of an old building, so it's easy to miss. Inside, there are only six tables, and the walls are covered with notes from customers. The owner makes the dumplings right in front of you, and the steam fogs up all the windows. I've been going there for about six years, and I still order the same thing: shrimp dumplings and a bowl of hot broth. Quite a few things have changed since then, though. When I first started going, it was mostly office workers, and you could walk in at any time. Then, about two years ago, it was on a TV show, and by the following week, the line had already reached the next building. I was a little annoyed, to be honest. Prices have gone up slightly, and there's a machine for ordering now. But the owner still remembers me, and every time I sit down, she brings me an extra dumpling. One of the reasons I keep going back is that small gesture. If she ever retires, I don't know where I'll eat lunch.",
    ],
  ],
  mistakes: [
    ["When I got to the station, the train already left ten minutes earlier.", "When I got to the station, the train had already left ten minutes earlier.", "도착한 것보다 기차가 떠난 것이 먼저라서 과거완료 had left를 써요."],
    ["I'm working here since I graduated from college.", "I've been working here since I graduated from college.", "since와 함께 지금까지 계속되는 일은 현재완료 진행형으로 말해요."],
    ["One of my friend lives in Canada with her family.", "One of my friends lives in Canada with her family.", "one of 뒤에는 복수 명사를 써요. 동사는 one에 맞춰 단수로 유지해요."],
    ["We bought a few furnitures for the new living room.", "We bought a few pieces of furniture for the new living room.", "furniture는 셀 수 없는 명사라서 pieces of furniture로 세요."],
    ["We discussed about the problem for more than two hours.", "We discussed the problem for more than two hours.", "discuss는 타동사라서 about 없이 바로 목적어를 써요."],
    ["Everyone in my team have at least five years of experience.", "Everyone in my team has at least five years of experience.", "everyone은 뜻은 여러 명이지만 문법적으로 단수라서 has를 써요."],
    ["She explained me how to use the new coffee machine.", "She explained to me how to use the new coffee machine.", "explain은 사람을 바로 쓸 수 없고 explain to + 사람으로 말해요."],
    ["We went to the hospital, and the doctor tells us not to worry.", "We went to the hospital, and the doctor told us not to worry.", "과거 이야기를 하다가 현재형으로 바뀌면 안 돼요. 끝까지 과거형을 유지하세요."],
  ],
  challenge: {
    translate: [
      ["제가 지갑을 잃어버렸다는 걸 알아챘을 때는, 어떤 친절한 분이 이미 그것을 역무실에 맡겨 놓았어요.", "By the time I noticed that I'd lost my wallet, a kind stranger had already turned it in at the station office."],
      ["저희는 결혼한 후로 계속 이 아파트에 살고 있는데, 아직도 이웃 중 몇 명은 이름을 몰라요.", "We've been living in this apartment ever since we got married, and there are still a few neighbors whose names we don't know."],
      ["제가 가장 후회하는 일 중 하나는 할머니가 살아 계실 때 더 많은 질문을 하지 않은 거예요.", "One of the things that I regret the most is not asking my grandmother more questions about her life while she was still alive."],
      ["저희 회사 뒤에 공터가 하나 있었는데, 지난주에 가 보니 그 공터는 멋진 정원으로 바뀌어 있었어요.", "There used to be an empty lot behind our office, but when I went by last week, the lot had been turned into a lovely garden."],
      ["첫눈이 올 때마다 저희 반 전체가 수업을 멈추고 운동장으로 뛰어나갔던 날이 생각나요.", "Every time the first snow falls, it reminds me of the day our entire class stopped the lesson and ran out onto the playground."],
    ],
    converse: [
      ["Tell me about a misunderstanding you had with someone. What had each of you thought, how did it come to light, and what happened afterward?", "A couple of years ago, my friend Yuna and I agreed to meet at \"the café by the station.\" I waited there for forty minutes, and she didn't show up. I was getting pretty upset, and by the time she called, I'd already ordered a second coffee. It turned out that she'd been waiting, too, at a different café by the other exit! Each of us had thought the other one was late. We laughed so hard that we forgot to be angry. Since then, we've always sent each other the exact location, and one of our running jokes is asking, \"Which café?\""],
      ["Describe something in your daily life that you have been doing for years. How did it start, has it changed, and why have you kept it up?", "I've been keeping a diary since my first year of high school, so that's about eighteen years. It started because my Korean teacher gave each of us a notebook and told us to write three lines a day. Back then, I mostly complained about exams. These days, I write about small things, like a funny comment my daughter made. By the time I turned thirty, I'd already filled more than twenty notebooks. I've kept it up because my memory isn't great. Every time I open an old one, it reminds me of a person I'd almost forgotten I used to be."],
    ],
  },
  homework: [
    "내 녹음 하나를 다시 듣고 관사, 시제, 수 일치, 전치사 오류를 종류별로 세어 적기",
    "가장 많이 나온 오류 하나를 골라, 그것만 신경 쓰면서 D01을 90초 동안 다시 녹음하기",
    "By the time …, had already …로 어제 있었던 일 세 가지 말하기",
    "E의 바른 문장 여덟 개를 보지 않고 연달아 말하기",
  ],
};

export default lesson;
