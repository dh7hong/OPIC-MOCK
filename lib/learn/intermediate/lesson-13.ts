import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "When something goes wrong",
  titleKo: "문제가 생겼을 때",
  objective: "Explain what went wrong, how you noticed it, and what you did first.",
  objectiveKo: "무엇이 잘못되었는지, 어떻게 알게 되었는지, 처음에 어떻게 했는지 설명한다.",
  grammarNote:
    "문제 이야기는 '무엇이 이상했다 → 알고 보니 → 그래서 이렇게 했다' 순서로 말하면 쉬워요. 물건에 이상이 있을 때는 There was something wrong with를 쓰고 뒤에 명사를 붙여요. 깨달은 순간(realized)보다 먼저 일어난 일은 I had + 과거분사로 말해요. forgot 뒤에는 to + 동사가 오는데, forgot -ing라고 하면 '했던 것을 잊었다'는 다른 뜻이 되니 조심하세요. wouldn't는 과거에 물건이 '도무지 ~하지 않았다'는 뜻으로도 써요. 문제와 결과를 so로 이어 주면 문장이 길어지고 이야기의 흐름이 생겨서 IM3-IH에 가까워져요.",
  board: [
    {
      pattern: "There was something wrong with [...].",
      ko: "제가 빌린 차의 브레이크에 뭔가 이상이 있었어요.",
      en: "There was something wrong with the brakes on the car I rented.",
    },
    {
      pattern: "I realized that I had [...].",
      ko: "저는 지갑을 택시에 두고 내렸다는 걸 깨달았어요.",
      en: "I realized that I had left my wallet in the taxi.",
    },
    {
      pattern: "I forgot to [...], so I had to [...].",
      ko: "알람 맞추는 걸 잊어버려서, 역까지 뛰어가야 했어요.",
      en: "I forgot to set my alarm, so I had to run to the station.",
    },
    {
      pattern: "[...] wouldn't [...], so [...].",
      ko: "현관문이 도무지 열리지 않아서, 우리는 복도에서 기다렸어요.",
      en: "The front door wouldn't open, so we waited in the hallway.",
    },
    {
      pattern: "I didn't know what to do, so I [...].",
      ko: "어떻게 해야 할지 몰라서, 언니에게 전화했어요.",
      en: "I didn't know what to do, so I called my older sister.",
    },
  ],
  build: [
    "The printer wouldn't work.",
    "The printer wouldn't work, so I had to run to a copy shop.",
    "The printer wouldn't work, so I had to run to a copy shop ten minutes before my interview.",
  ],
  change: [
    ["호텔 방 에어컨에 뭔가 이상이 있었어요.", "There was something wrong with the air conditioner in our hotel room."],
    ["제가 주문한 신발에 뭔가 이상이 있었어요.", "There was something wrong with the shoes I ordered."],
    ["저는 약속 날짜를 잘못 적었다는 걸 깨달았어요.", "I realized that I had written down the wrong date for the appointment."],
    ["저는 다른 사람의 여행 가방을 가져왔다는 걸 깨달았어요.", "I realized that I had taken someone else's suitcase."],
    ["전기 요금 내는 걸 잊어버려서, 연체료를 내야 했어요.", "I forgot to pay the electric bill, so I had to pay a late fee."],
    ["우산 챙기는 걸 잊어버려서, 편의점에서 하나 사야 했어요.", "I forgot to bring an umbrella, so I had to buy one at a convenience store."],
    ["제 노트북이 도무지 켜지지 않아서, 저는 동료 것을 빌렸어요.", "My laptop wouldn't turn on, so I borrowed my coworker's."],
    ["아기가 도무지 울음을 그치지 않아서, 우리는 일찍 식당에서 나왔어요.", "The baby wouldn't stop crying, so we left the restaurant early."],
    ["어떻게 해야 할지 몰라서, 그냥 버스에서 내렸어요.", "I didn't know what to do, so I just got off the bus."],
    ["어떻게 해야 할지 몰라서, 안내 데스크로 갔어요.", "I didn't know what to do, so I went to the information desk."],
  ],
  translate: [
    ["우리 집 세탁기에 뭔가 이상이 있어서, 바닥이 젖어 있었어요.", "There was something wrong with our washing machine, so the floor was wet."],
    ["저는 반대 방향으로 가는 기차를 탔다는 걸 깨달았어요.", "I realized that I had gotten on a train going the wrong way."],
    ["파일 저장하는 걸 잊어버려서, 보고서를 다시 써야 했어요.", "I forgot to save the file, so I had to write the report again."],
    ["기계가 도무지 제 카드를 받지 않아서, 저는 현금으로 냈어요.", "The machine wouldn't take my card, so I paid in cash."],
    ["어떻게 해야 할지 몰라서, 경비원에게 도움을 부탁했어요.", "I didn't know what to do, so I asked the security guard for help."],
    ["발표 중에 마이크에 뭔가 이상이 있었어요.", "There was something wrong with the microphone during my presentation."],
    ["계산서에 뭔가 이상이 있어서, 저는 종업원을 불렀어요.", "There was something wrong with the bill, so I called the waiter over."],
    ["공항에 도착했을 때, 저는 여권을 집에 두고 왔다는 걸 깨달았어요.", "When I got to the airport, I realized that I had left my passport at home."],
    ["저는 그 메시지를 엉뚱한 사람에게 보냈다는 걸 깨달았어요.", "I realized that I had sent the message to the wrong person."],
    ["미리 예약하는 걸 잊어버려서, 한 시간 동안 줄을 서야 했어요.", "I forgot to make a reservation, so I had to stand in line for an hour."],
    ["휴대폰 충전하는 걸 잊어버려서, 사람들에게 길을 물어봐야 했어요.", "I forgot to charge my phone, so I had to ask people for directions."],
    ["창문이 도무지 닫히지 않아서, 밤새 방이 추웠어요.", "The window wouldn't close, so the room was cold all night."],
    ["제 차가 도무지 시동이 걸리지 않아서, 저는 회사에 늦었어요.", "My car wouldn't start, so I was late for work."],
    ["모두가 저를 보고 있었는데 어떻게 해야 할지 몰라서, 저는 그냥 웃었어요.", "Everyone was looking at me, and I didn't know what to do, so I just smiled."],
    ["물이 계속 새는데 어떻게 해야 할지 몰라서, 저는 그 밑에 양동이를 놓았어요.", "The water kept leaking, and I didn't know what to do, so I put a bucket under it."],
  ],
  listening: [
    ["제가 온라인으로 산 표에 뭔가 이상이 있어서, 직원이 우리를 들여보내 주지 않았어요.", "There was something wrong with the tickets I bought online, so the staff didn't let us in."],
    ["계산대 앞에 섰을 때, 저는 장바구니를 전부 차에 두고 왔다는 걸 깨달았어요.", "When I got to the checkout, I realized that I had left all my shopping bags in the car."],
    ["가스 불 끄는 걸 잊어버려서, 반쯤 가다가 집으로 다시 뛰어가야 했어요.", "I forgot to turn off the stove, so I had to run back home when I was halfway there."],
    ["엘리베이터가 도무지 움직이지 않아서, 우리는 비상 버튼을 누르고 이십 분 동안 기다렸어요.", "The elevator wouldn't move, so we pressed the emergency button and waited for twenty minutes."],
    ["비행기가 취소됐는데 어떻게 해야 할지 몰라서, 저는 다른 승객들을 따라 서비스 카운터로 갔어요.", "My flight was canceled, and I didn't know what to do, so I followed the other passengers to the service counter."],
  ],
  conversation: [
    ["Have you ever had a problem at a hotel?", "Yes, once in Gyeongju. There was something wrong with the shower, so we only had cold water. It was January, so nobody in my family wanted to wash."],
    ["Have you ever lost your wallet or a credit card? What did you do?", "Last fall, I was paying for lunch when I realized that I had lost my credit card. I didn't know what to do, so I called the bank right away and canceled it."],
    ["What do you usually do when your phone or computer stops working?", "I usually turn it off and on again because that fixes most problems. If it still doesn't work, I ask my son, who knows a lot more about computers than I do."],
    ["Have you ever forgotten something important?", "I forgot to pick up my wife's birthday cake once, so I had to go back out at nine at night. The bakery was closed, so she got a cake from a convenience store instead."],
    ["Tell me about a time something at home broke.", "Two winters ago, our boiler wouldn't turn on, so the whole apartment was freezing. We wore our coats inside and slept in one room until the repairman came the next day."],
    ["Tell me about a time you couldn't get home when you wanted to.", "Yes, I missed the last train from Daejeon to Seoul. My meeting ran late, and all the taxis were taken. I didn't know what to do, so I stayed at a cheap hotel near the station."],
    ["Has anything ever gone wrong at work or at school?", "During my first presentation, the projector wouldn't connect to my laptop, so I had to explain everything without slides. My hands were shaking, but my team leader told me I did fine."],
    ["Tell me about a problem you had with something you bought.", "I bought a used bicycle last spring, but there was something wrong with the chain. It came off every few minutes, so I had to push the bike most of the way home."],
    ["Have you ever gotten lost in a place you didn't know?", "I got lost in Osaka because I took the wrong subway exit. After walking for half an hour, I realized that I had passed the same drugstore three times. It was embarrassing, but also kind of funny."],
    ["What was the last small problem you had in your daily life?", "This Monday, I left my umbrella on the bus, and it started raining right after I got off. The rain wouldn't stop, so I waited under the roof of a pharmacy for fifteen minutes."],
  ],
  speaking: [
    [
      "Tell me about a time when something went wrong during a trip. What happened, and what did you do?",
      "Two summers ago, I went to Yeosu with my parents, and almost everything went wrong on the first day. We rented a car at the station, but after about twenty minutes, there was something wrong with it. A red light came on, and the engine was making a strange noise. I pulled over, but then the car wouldn't start again. I didn't know what to do, so I looked for the rental company's phone number. That's when I realized that I had left the papers on the counter. Luckily, my dad found the number on a sticker inside the window. They brought us another car, but we had to wait for almost two hours in the heat. We missed our boat tour, but we still laugh about it today.",
    ],
    [
      "Describe a problem you had with a machine or a device at home or at work. How did it start, and what did you do about it?",
      "I work at a small accounting office, and last March we had a terrible morning because of our printer. I had to print forty pages for a client who was coming at ten o'clock. When I pressed the button, nothing happened, so I checked the paper first. The paper was fine, but there was something wrong with the ink, and every page came out blue. Then the printer wouldn't turn off, so I just pulled out the plug. It was already nine thirty, and I didn't know what to do, so I put the file on a USB drive and ran to a copy shop across the street. When I got there, I realized that I had saved the wrong file. In the end, the client had to wait for fifteen minutes, and I apologized three times.",
    ],
  ],
  mistakes: [
    ["There was something wrong of my computer.", "There was something wrong with my computer.", "'~에 이상이 있다'는 wrong with라고 해요. of는 쓰지 않아요."],
    ["I realized that I lose my key.", "I realized that I had lost my key.", "깨달은 때보다 먼저 일어난 일이라서 had lost를 써요."],
    ["I forgot bringing my ID, so I had to go home.", "I forgot to bring my ID, so I had to go home.", "'~해야 하는 걸 잊었다'는 forgot to + 동사예요. forgot -ing는 '했던 것을 잊었다'는 뜻이에요."],
    ["The door wouldn't opened, so I called the owner.", "The door wouldn't open, so I called the owner.", "wouldn't 뒤에는 항상 동사원형을 써요."],
    ["I didn't know what do I do, so I called my mom.", "I didn't know what to do, so I called my mom.", "'어떻게 해야 할지'는 what to do로 말해요. 문장 안에 의문문을 그대로 넣지 않아요."],
    ["My phone was broken, so I had to bought a new one.", "My phone was broken, so I had to buy a new one.", "had to가 이미 과거라서 뒤에는 동사원형 buy를 써요."],
    ["I left my bag in the bus yesterday.", "I left my bag on the bus yesterday.", "버스, 기차, 비행기에는 on을 써요. 택시나 승용차는 in이에요."],
    ["The elevator was not working, so we use the stairs.", "The elevator was not working, so we used the stairs.", "과거 이야기라서 so 뒤의 동사도 used로 맞춰야 해요."],
  ],
  challenge: {
    translate: [
      ["택배 상자를 열었을 때 유리잔에 뭔가 이상이 있어서, 저는 사진을 찍어 판매자에게 보냈어요.", "When I opened the box, there was something wrong with the glasses, so I took a picture and sent it to the seller."],
      ["사무실에 도착해서야 저는 짝이 안 맞는 신발을 신고 나왔다는 걸 깨달았는데, 다행히 아무도 알아채지 못했어요.", "When I got to the office, I realized that I had put on two different shoes, but luckily, nobody noticed."],
      ["딸의 준비물 챙기는 걸 잊어버려서, 점심시간에 학교까지 운전해서 가져다줘야 했어요.", "I forgot to pack my daughter's art supplies, so I had to drive to her school during my lunch break and drop them off."],
      ["지하 주차장 출구의 차단기가 도무지 올라가지 않아서, 제 뒤에 있던 차 여섯 대가 모두 후진해야 했어요.", "The gate at the exit of the parking garage wouldn't go up, so all six cars behind me had to back up."],
      ["외국인 손님이 아주 빠르게 말해서 어떻게 해야 할지 몰랐고, 그래서 종이에 써 달라고 부탁했어요.", "A foreign customer was speaking very fast, and I didn't know what to do, so I asked him to write it down on a piece of paper."],
    ],
    converse: [
      ["Tell me about a day when several things went wrong. What happened first, what happened next, and how did you feel at the end of the day?", "It was the day I moved into my new apartment. First, the moving truck came an hour late. Then the sofa wouldn't fit through the door, so we had to leave it in the hallway. In the evening, I realized that I had packed all the blankets in a box I couldn't find. I was exhausted, but my friends ordered fried chicken, and we ate it on the floor. It was a bad day with a pretty good ending."],
      ["Have you ever made a mistake because you were in a hurry? What were you doing, what went wrong, and what did you do about it?", "Yes, last month I was rushing to a wedding in Suwon. I typed the name of the wedding hall into the map and started driving. When I arrived, I realized that I had gone to a different hall with almost the same name. I didn't know what to do, so I called the groom's brother and got the right address. I missed the ceremony, but I made it in time for the group photo and lunch."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기 (문제, 깨달은 점, 행동 순서로 말하기)",
    "최근에 고장 난 물건 하나를 골라 There was something wrong with로 시작해 세 문장 말하기",
    "I forgot to ..., so I had to ...로 내 경험 세 문장 만들기",
    "E에서 틀린 문장을 소리 내어 다섯 번씩 읽기",
  ],
};

export default lesson;
