import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Role-play: explaining a problem",
  titleKo: "롤플레이: 문제 설명하고 대안 제시하기",
  objective: "Explain a problem clearly and politely in a role-play, and offer two or three alternatives.",
  objectiveKo: "롤플레이에서 문제를 분명하고 공손하게 설명하고 두세 가지 대안을 제시한다.",
  grammarNote:
    "문제 상황 롤플레이는 '전화한 이유 → 문제 → 대안 → 다른 대안' 순서로 말하면 돼요. I'm calling about 뒤에는 명사를 쓰고, that I bought처럼 설명을 붙여요. '원래 ~하기로 했는데'는 was supposed to + 동사원형이에요. Would it be okay if I 뒤에는 과거형 동사를 써서 공손하게 묻는데, 뜻은 과거가 아니에요. how about 뒤에는 명사나 -ing가 와서 how about meet이라고 하면 틀려요. 대안을 하나만 내고 끝내지 말고 이유와 함께 두 개 이상 제시해야 IM3-IH 과제를 완수할 수 있어요.",
  board: [
    {
      pattern: "I'm calling about [...] that I [...].",
      ko: "지난주에 주문한 책상 때문에 전화드려요.",
      en: "I'm calling about the desk that I ordered last week.",
    },
    {
      pattern: "The problem is that [...].",
      ko: "문제는 다리 하나가 다른 것들보다 짧다는 거예요.",
      en: "The problem is that one of the legs is shorter than the others.",
    },
    {
      pattern: "I was supposed to [...], but [...].",
      ko: "원래 오늘 저녁에 친구를 만나기로 했는데, 아직 회사에 있어요.",
      en: "I was supposed to meet a friend this evening, but I'm still at work.",
    },
    {
      pattern: "Would it be okay if I [...]?",
      ko: "제가 대신 내일 아침에 가도 괜찮을까요?",
      en: "Would it be okay if I came tomorrow morning instead?",
    },
    {
      pattern: "If that doesn't work, how about [...]?",
      ko: "그게 안 되면, 영상 통화는 어떠세요?",
      en: "If that doesn't work, how about a video call?",
    },
  ],
  build: [
    "I was supposed to pick up the cake.",
    "I was supposed to pick up the cake at five, but my car broke down.",
    "I was supposed to pick up the cake at five, but my car broke down, so I'm wondering if you could deliver it to my house.",
  ],
  change: [
    ["지난 토요일에 산 토스터 때문에 전화드려요.", "I'm calling about the toaster that I bought last Saturday."],
    ["이번 주말에 예약한 방 때문에 전화드려요.", "I'm calling about the room that I booked for this weekend."],
    ["문제는 제가 여권을 못 찾겠다는 거예요.", "The problem is that I can't find my passport."],
    ["문제는 저희 베이비시터가 방금 취소했다는 거예요.", "The problem is that our babysitter just canceled."],
    ["원래 7시에 도착하기로 했는데, 제 비행기가 지연됐어요.", "I was supposed to arrive at seven, but my flight was delayed."],
    ["원래 음료를 가져가기로 했는데, 가게가 문을 닫았어요.", "I was supposed to bring the drinks, but the store was closed."],
    ["제가 숙제를 월요일에 제출해도 괜찮을까요?", "Would it be okay if I turned in my homework on Monday?"],
    ["제가 저희 언니를 데려가도 괜찮을까요?", "Would it be okay if I brought my older sister?"],
    ["그게 안 되면, 제 사무실 근처에서 만나는 건 어때요?", "If that doesn't work, how about meeting near my office?"],
    ["그게 안 되면, 더 작은 방은 어떠세요?", "If that doesn't work, how about a smaller room?"],
  ],
  translate: [
    ["버스에 두고 내린 가방 때문에 전화드려요.", "I'm calling about a bag that I left on the bus."],
    ["문제는 제 표에 날짜가 잘못되어 있다는 거예요.", "The problem is that my ticket has the wrong date on it."],
    ["원래 오늘 발표하기로 했는데, 목소리가 안 나와요.", "I was supposed to give a presentation today, but I've lost my voice."],
    ["제가 30분 늦게 시작해도 괜찮을까요?", "Would it be okay if I started thirty minutes late?"],
    ["그게 안 되면, 다음 주 수요일은 어떠세요?", "If that doesn't work, how about next Wednesday?"],
    ["지난달에 등록한 요리 강좌 때문에 전화드려요.", "I'm calling about the cooking course that I signed up for last month."],
    ["그쪽 웹사이트에서 본 일자리 때문에 전화드려요.", "I'm calling about the job that I saw on your website."],
    ["문제는 세탁기에서 물이 새고 있다는 거예요.", "The problem is that water is leaking from the washing machine."],
    ["문제는 우리 중 두 명이 고기를 먹지 않는다는 거예요.", "The problem is that two of us don't eat meat."],
    ["원래 오늘 아침에 차를 돌려주기로 했는데, 시동이 안 걸려요.", "I was supposed to return the car this morning, but it won't start."],
    ["원래 이웃집 고양이에게 밥을 주기로 했는데, 열쇠를 안에 두고 문을 잠갔어요.", "I was supposed to feed my neighbor's cat, but I locked the key inside."],
    ["제가 돈의 절반은 지금 내고 나머지는 나중에 내도 괜찮을까요?", "Would it be okay if I paid half the money now and the rest later?"],
    ["제가 이걸 다른 색으로 교환해도 괜찮을까요?", "Would it be okay if I exchanged this for a different color?"],
    ["그게 안 되면, 제 동료에게 저 대신 가 달라고 부탁하는 건 어떨까요?", "If that doesn't work, how about asking my coworker to go for me?"],
    ["그게 안 되면, 공원 대신 저희 집에서 파티를 여는 건 어때요?", "If that doesn't work, how about having the party at my place instead of the park?"],
  ],
  listening: [
    ["어제 그쪽 가게에 수리를 맡긴 시계 때문에 전화드려요.", "I'm calling about the watch that I left at your shop for repairs yesterday."],
    ["문제는 저희가 표를 세 장 샀는데 이메일로 두 장만 왔다는 거예요.", "The problem is that we bought three tickets, but only two came by email."],
    ["원래 우리 여행에서 제가 운전하기로 했는데, 어젯밤에 발목을 다쳤어요.", "I was supposed to drive on our trip, but I hurt my ankle last night."],
    ["제가 오늘은 집에서 일하고 금요일에 사무실에 가도 괜찮을까요?", "Would it be okay if I worked from home today and came to the office on Friday?"],
    ["그게 안 되면, 전부 취소하는 대신 이른 점심을 먹는 건 어때요?", "If that doesn't work, how about having an early lunch instead of canceling everything?"],
  ],
  conversation: [
    ["You can't go to a friend's dinner tonight. Call your friend and explain.", "Hi, Yejin. I'm so sorry, but I can't come to dinner tonight. The problem is that my son has a fever, and my husband is away. How about having brunch together on Sunday?"],
    ["You ordered a jacket online, but the wrong size came. Call the store.", "Hello, I'm calling about a jacket that I ordered on Monday. I asked for a medium, but I got a large. Would it be okay if I sent it back and got the right size?"],
    ["You will be late for a dentist appointment. Call the clinic.", "Hi, this is Mr. Bae. I was supposed to be there at two, but I'm stuck in traffic. Would it be okay if I came at two thirty? If that doesn't work, I'm also free on Thursday."],
    ["You can't finish a group project on time. Talk to your team leader.", "I'm sorry, but I need a little more time. The problem is that my computer crashed and I lost two pages. Could I send you the first half today and the rest tomorrow night?"],
    ["Your hotel room has a problem. Call the front desk.", "Hi, I'm in room 508. The problem is that the shower only has cold water, and we have to leave soon. Could someone fix it right away? If that doesn't work, how about giving us another room?"],
    ["You borrowed a friend's umbrella and broke it. Tell your friend.", "I have to tell you something. I'm sorry, but I broke your umbrella in the strong wind yesterday. Would it be okay if I bought you a new one? If you loved that one, I can try to have it fixed."],
    ["You can't use the concert tickets you bought. Call a friend and offer them.", "Hi, I bought two tickets for a jazz concert on Friday, but I have to go to Gwangju for work. Would you like to take them? If you're busy, how about giving them to your sister?"],
    ["Your internet at home is not working. Call the company and explain.", "Hello, my internet stopped working last night. I've turned the box off and on three times, but the light is still red. I work from home, so could you send someone this afternoon?"],
    ["You have to change a trip with a friend. Call and suggest other plans.", "Hey, I have bad news about our trip to Ulleungdo. The ferry was canceled because of the big waves. How about going to Gangneung instead? If that doesn't work, we could wait until next month."],
    ["You left something in a taxi. Call the taxi company.", "Hi, I'm calling about a laptop bag that I left in one of your taxis about an hour ago. I got in at City Hall and got out at the fish market. Could you please ask the driver to check the back seat?"],
  ],
  speaking: [
    [
      "You planned to help a friend move this Saturday, but now you can't. Call your friend, explain the problem, and offer two or three alternatives.",
      "Hi, Taeyang, it's me. Do you have a minute? I'm calling about Saturday, and I'm afraid I have some bad news. I was supposed to help you move, but my boss just asked me to work at a trade show that day. The problem is that two people on our team are sick, so I can't say no. I feel terrible because I know you were counting on me. Would it be okay if I came on Friday night instead? I could help you pack the kitchen and carry the small boxes. If that doesn't work, how about asking my brother? He's free on Saturday, he's really strong, and he even has a small truck. I can also come over on Sunday and help you put the furniture together. Let me know which one is best for you. And dinner is on me, of course!",
    ],
    [
      "You bought a train ticket, but you now have to travel on a different day. Call the station, explain your situation, and suggest some ways to solve it.",
      "Hello, I'm calling about a train ticket that I bought online two days ago. My name is Seo Dahye, and the ticket is for the 9:40 train to Mokpo this Friday. The problem is that my job interview has been moved to Friday morning, so I can't take that train. I was supposed to go to my grandmother's birthday dinner, and I really don't want to miss it. Would it be okay if I changed my ticket to a train after three o'clock? I don't mind paying a small fee. If that doesn't work, how about a seat on the first train on Saturday? I can even stand for part of the way if all the seats are taken. And if nothing is available, could you tell me how to get a refund? Then I'll take the bus instead. Thank you for your help.",
    ],
  ],
  mistakes: [
    ["I'm calling about a chair that I bought it yesterday.", "I'm calling about a chair that I bought yesterday.", "that이 이미 chair를 가리키므로 뒤에 it을 다시 쓰지 않아요."],
    ["I supposed to meet him at noon, but I forgot.", "I was supposed to meet him at noon, but I forgot.", "'~하기로 되어 있었다'는 be동사가 꼭 필요해서 was supposed to예요."],
    ["Sunday isn't good, so how about meet on Monday?", "Sunday isn't good, so how about meeting on Monday?", "how about 뒤에 동사를 쓸 때는 -ing 형태로 바꿔요."],
    ["Would it be okay if I will pay by card?", "Would it be okay if I paid by card?", "Would it be okay if 뒤에는 과거형을 써서 공손하게 물어봐요."],
    ["The problem is what my phone doesn't turn on.", "The problem is that my phone doesn't turn on.", "뒤에 빠진 것 없는 문장이 오면 what이 아니라 that을 써요."],
    ["I have a promise with my dentist at three.", "I have an appointment with my dentist at three.", "병원이나 상담 예약은 promise가 아니라 appointment예요."],
    ["Can we move our lunch to Thursday? I'm hurry today.", "Can we move our lunch to Thursday? I'm in a hurry today.", "'바쁘다, 급하다'는 형용사처럼 I'm hurry라고 하지 않고 in a hurry라고 해요."],
    ["I'm sorry for be late to the meeting.", "I'm sorry for being late to the meeting.", "for는 전치사라서 뒤에 -ing가 와요."],
  ],
  challenge: {
    translate: [
      ["2주 전에 주문한 유아용 침대 때문에 전화드려요. 배송 상태가 아직 '준비 중'이라고 나와요.", "I'm calling about the crib that I ordered two weeks ago. The delivery status still says it's being prepared."],
      ["문제는 저희 결혼식이 3주밖에 안 남았는데 사진작가가 방금 다리가 부러졌다는 거예요.", "The problem is that our wedding is only three weeks away, and our photographer just broke his leg."],
      ["원래 오늘 밤에 가게 문을 닫기로 했는데, 어머니가 병원에 계셔서 지금 가 봐야 해요.", "I was supposed to close the store tonight, but my mother is in the hospital, so I need to go now."],
      ["시험 날 다른 도시에서 결혼식이 있는데, 제가 시험을 하루 일찍 봐도 괜찮을까요?", "I have a wedding in another city on the day of the test, so would it be okay if I took it a day early?"],
      ["그게 안 되면, 저희 둘 다 시간이 더 있는 다음 달까지 회의를 미루는 건 어떨까요?", "If that doesn't work, how about moving the meeting to next month, when we both have more time?"],
    ],
    converse: [
      ["You are supposed to lead a tour for foreign visitors tomorrow, but you have a problem. Call your manager, explain it, and suggest two solutions.", "Hi, this is Woojin. I was supposed to lead the palace tour tomorrow morning, but I hurt my back while I was lifting a box. The problem is that the tour takes three hours, and I can't walk that long. Would it be okay if I switched with Hana? She's free tomorrow, and she knows the palace well. If that doesn't work, how about starting in the afternoon? I'm seeing a doctor at nine."],
      ["You reserved a table for a company dinner, but the number of people has changed. Call the restaurant, explain, and offer some options.", "Hello, I'm calling about a table that I reserved for eight people tonight. I'm sorry for the short notice, but the problem is that five more people from our Daegu office want to join us. Would it be okay if we used two tables next to each other? If that doesn't work, how about coming a little later, around eight thirty? We'd be happy to order the food now so your kitchen has enough time."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고 대안을 두 개 이상 말했는지 확인하기",
    "I was supposed to ..., but ...로 약속을 못 지킨 상황 세 가지 말하기",
    "Would it be okay if I 뒤에 과거형 동사를 넣어 부탁 다섯 개 만들기",
    "친구와의 약속을 바꾸는 전화를 이유 하나, 대안 두 개로 연습하기",
  ],
};

export default lesson;
