import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "The middle of a story",
  titleKo: "이야기 전개하기",
  objective: "Tell the main event of a story: what was happening, what suddenly happened and what you did.",
  objectiveKo: "무엇을 하던 중에 무슨 일이 갑자기 생겼고 어떻게 했는지 이야기의 중심 사건을 말한다.",
  grammarNote:
    "이야기의 중간에서는 '하고 있던 일'과 '갑자기 생긴 일'을 구분해야 해요. 길게 이어지던 배경은 was -ing, 그 사이에 끼어든 사건은 과거형으로 말해요. While I was -ing는 '~하는 동안', Just as I was -ing는 '막 ~하려던/하던 바로 그 순간'이라는 느낌이에요. 한국어에서는 둘 다 '~했어요'로 말해도 자연스러워서 I walked, the phone rang처럼 배경까지 단순 과거로 말하는 실수가 많아요. All of a sudden으로 긴장감을, I had to ... because로 행동의 이유를, Luckily로 분위기의 전환을 보여 주세요. 사건의 흐름이 보이는 이야기는 IH 답변의 핵심이에요.",
  board: [
    {
      pattern: "While I was [...]-ing, [...].",
      ko: "제가 설거지를 하는 동안 전기가 나갔어요.",
      en: "While I was washing the dishes, the power went out.",
    },
    {
      pattern: "Just as I was [...]-ing, [...].",
      ko: "제가 막 집을 나서던 순간에 이웃이 초인종을 눌렀어요.",
      en: "Just as I was leaving the house, my neighbor rang the doorbell.",
    },
    {
      pattern: "All of a sudden, [...].",
      ko: "갑자기 버스 안의 모든 사람이 창밖을 보기 시작했어요.",
      en: "All of a sudden, everyone on the bus started looking out the window.",
    },
    {
      pattern: "I had to [...] because [...].",
      ko: "마지막 기차가 이미 떠나서 저는 집까지 걸어가야 했어요.",
      en: "I had to walk home because the last train was already gone.",
    },
    {
      pattern: "Luckily, [...].",
      ko: "다행히 친절한 아주머니가 저에게 우산을 빌려주셨어요.",
      en: "Luckily, a kind lady lent me her umbrella.",
    },
  ],
  build: [
    "I heard a loud noise.",
    "While I was cooking dinner, I heard a loud noise.",
    "While I was cooking dinner, I heard a loud noise from the living room, so I ran to see what it was.",
  ],
  change: [
    ["제가 세차를 하는 동안 비가 오기 시작했어요.", "While I was washing my car, it started to rain."],
    ["제가 소파에서 자는 동안 고양이가 제 샌드위치를 먹었어요.", "While I was sleeping on the couch, my cat ate my sandwich."],
    ["제가 막 전화를 끊던 순간에 상사가 들어왔어요.", "Just as I was hanging up the phone, my boss walked in."],
    ["제가 막 사진을 찍던 순간에 누군가 제 앞으로 지나갔어요.", "Just as I was taking the picture, someone walked in front of me."],
    ["갑자기 엘리베이터가 7층과 8층 사이에서 멈췄어요.", "All of a sudden, the elevator stopped between the seventh and eighth floors."],
    ["갑자기 커다란 개가 우리를 향해 달려왔어요.", "All of a sudden, a huge dog came running toward us."],
    ["비밀번호를 잊어버려서 저는 고객 센터에 전화해야 했어요.", "I had to call customer service because I couldn't remember my password."],
    ["아이가 열이 나서 저는 일찍 퇴근해야 했어요.", "I had to leave work early because my child had a fever."],
    ["다행히 그 사고에서 아무도 다치지 않았어요.", "Luckily, nobody got hurt in the accident."],
    ["다행히 우리가 도착했을 때 가게가 아직 열려 있었어요.", "Luckily, the store was still open when we got there."],
  ],
  translate: [
    ["제가 줄을 서서 기다리는 동안 옛날 선생님을 봤어요.", "While I was waiting in line, I saw my old teacher."],
    ["제가 막 잠들던 순간에 화재경보기가 울렸어요.", "Just as I was falling asleep, the fire alarm went off."],
    ["갑자기 제 컴퓨터 화면이 까맣게 변했어요.", "All of a sudden, my computer screen went black."],
    ["구두 굽이 부러져서 저는 새 구두를 사야 했어요.", "I had to buy new shoes because one of my heels broke."],
    ["다행히 의사가 심각한 건 아니라고 말했어요.", "Luckily, the doctor said it wasn't serious."],
    ["제가 공항에서 쇼핑하는 동안 스피커에서 제 이름이 들렸어요.", "While I was shopping at the airport, I heard my name over the speakers."],
    ["제가 공원에서 조깅하는 동안 열쇠 꾸러미를 발견했어요.", "While I was jogging in the park, I found a set of keys."],
    ["제가 막 케이크를 자르던 순간에 접시가 바닥에 떨어졌어요.", "Just as I was cutting the cake, the plate fell on the floor."],
    ["제가 막 주차하던 순간에 다른 차가 그 자리에 들어왔어요.", "Just as I was parking, another car pulled into the spot."],
    ["갑자기 옆 테이블의 남자가 노래를 부르기 시작했어요.", "All of a sudden, the man at the next table began to sing."],
    ["갑자기 바람이 우리 텐트를 날려 버렸어요.", "All of a sudden, the wind blew our tent away."],
    ["비행기가 취소돼서 저는 공항에서 자야 했어요.", "I had to sleep at the airport because my flight was canceled."],
    ["제 코트에 구멍이 나 있어서 저는 친구 것을 빌려야 했어요.", "I had to borrow my friend's coat because mine had a hole in it."],
    ["다행히 저는 가방에 여분의 배터리가 있었어요.", "Luckily, I had an extra battery in my bag."],
    ["다행히 기차가 10분 늦어서 우리는 놓치지 않았어요.", "Luckily, the train was ten minutes late, so we didn't miss it."],
  ],
  listening: [
    ["제가 할머니와 통화하는 동안 냄비 물이 끓어 넘쳤어요.", "While I was talking to my grandmother on the phone, the pot boiled over."],
    ["제가 막 돈을 내던 순간에 지갑이 비어 있다는 걸 알았어요.", "Just as I was paying, I noticed that my wallet was empty."],
    ["갑자기 음악이 멈추고 모두가 문 쪽을 쳐다봤어요.", "All of a sudden, the music stopped, and everyone looked at the door."],
    ["버스 정류장에 가방을 두고 와서 저는 다시 뛰어가야 했어요.", "I had to run back because I left my bag at the bus stop."],
    ["다행히 한 젊은 남자가 우리를 보고 차를 밀어 주는 걸 도와줬어요.", "Luckily, a young man saw us and helped us push the car."],
  ],
  conversation: [
    ["Have you ever been surprised by an animal?", "Yes, while I was eating lunch at a temple, a squirrel jumped on my table. All of a sudden, my rice cake was gone! I was so shocked that I just sat there."],
    ["Tell me about a time when something broke at home.", "While I was taking a shower, the hot water suddenly stopped. I had to wash my hair with cold water in January because I already had shampoo in it. It was awful."],
    ["Have you ever missed a bus, a train or a flight?", "Yes, just as I was running down the stairs, the subway doors closed. It was the last train, so I had to take an expensive taxi. I got home after one in the morning."],
    ["Tell me about a time a stranger helped you.", "I was carrying a big box of books, and all of a sudden, the bottom opened. Books went everywhere. Luckily, two students stopped and picked them all up for me."],
    ["Have you ever had to change your plans because of the weather?", "Yes, last July we were having a picnic with my husband's family when it began to pour. We had to eat in the car because there was no roof nearby. It was funny but really crowded."],
    ["Tell me about something funny that happened at work or school.", "While I was giving a presentation, my phone started playing a children's song. My son had changed my ringtone! Luckily, my boss has kids too, so he laughed the loudest."],
    ["Have you ever gotten lost in a new place?", "Yes, I was walking around Rome when my phone died. I had to ask people for directions with my hands because I don't speak Italian. Luckily, an old man walked me to my hotel."],
    ["Tell me about a time you were in a hurry.", "Just as I was getting into the taxi for a job interview, the button on my jacket came off. I had to hold my jacket closed the whole time, but they still hired me."],
    ["Did anything unexpected happen the last time you ate out?", "Yes, while we were waiting for our food, the lights went out. We thought there was a problem, but then the staff came out with a cake. It was for the couple next to us."],
    ["Tell me about a time you lost something important.", "I lost my car keys at a water park last summer. I had to wait two hours because my wife was bringing the other set. Luckily, she wasn't too angry with me."],
  ],
  speaking: [
    [
      "Tell me about a time when something unexpected happened while you were out. What were you doing, and what did you do next?",
      "This happened last October, when I was riding my bike along a stream near my house. It was a beautiful afternoon. While I was going under a bridge, I saw a little boy standing alone and crying. All of a sudden, he ran up to me and held on to my arm. He was only about four, and he couldn't tell me his address. I had to stay with him because nobody else was around. I called the police, and we sat on a bench and shared some orange juice. Just as I was telling him a story about my dog, I heard a woman shouting his name. It was his mother, and she was crying too. Luckily, he wasn't hurt at all. She thanked me again and again, and the boy waved at me until I turned the corner. I felt good for the rest of the day.",
    ],
    [
      "Describe a stressful moment you had while traveling or commuting. What was going on, and how did you deal with it?",
      "I had a stressful moment on a business trip to Gwangju two years ago. I took an early train because I had a meeting at ten. While I was reading my notes, I got sleepy and closed my eyes for just a minute. All of a sudden, I heard the announcement for Mokpo, which is the last stop! I had to get off and buy another ticket because I was about forty minutes past my station. Just as I was calling my client to say sorry, my phone battery died. I ran to a small shop in the station and asked the owner if I could charge it. Luckily, she had the right cable, and she even gave me a cup of tea. My client was very understanding, and we moved the meeting to the afternoon. Since that day, I set an alarm every time I get on a train.",
    ],
  ],
  mistakes: [
    ["While I was cook dinner, my friend called me.", "While I was cooking dinner, my friend called me.", "진행 중이던 일은 was + -ing로 말해요."],
    ["During I was driving, I got a text message.", "While I was driving, I got a text message.", "during 뒤에는 명사만 와요. 주어 + 동사가 오면 while을 써요."],
    ["I must went to the hospital because my leg hurt.", "I had to go to the hospital because my leg hurt.", "must에는 과거형이 없어서 과거의 의무는 had to + 동사원형으로 말해요."],
    ["Lucky, my friend had a spare key.", "Luckily, my friend had a spare key.", "문장 전체를 꾸밀 때는 형용사 lucky가 아니라 부사 luckily를 써요."],
    ["All of sudden, the baby started crying.", "All of a sudden, the baby started crying.", "a를 빼지 말고 all of a sudden을 한 덩어리로 외워요."],
    ["I was fell down on the icy road.", "I fell down on the icy road.", "'넘어졌다'는 fall의 과거형 fell만 쓰고 was는 필요 없어요."],
    ["I was waiting for the bus when I was seeing my old boss.", "I was waiting for the bus when I saw my old boss.", "짧게 끼어든 사건은 진행형이 아니라 과거형으로 말해요."],
    ["Somebody was stolen my bicycle in front of the library.", "Somebody stole my bicycle in front of the library.", "somebody가 훔친 사람이므로 수동태가 아니라 stole을 써요."],
  ],
  challenge: {
    translate: [
      ["제가 해변에서 책을 읽는 동안 파도가 제 신발을 쓸어 가서, 저는 맨발로 호텔에 돌아갔어요.", "While I was reading on the beach, a wave took my shoes, so I went back to the hotel in bare feet."],
      ["제가 막 무대에 올라가던 순간에 노래 가사가 하나도 기억나지 않았어요.", "Just as I was walking onto the stage, I couldn't remember any of the words to the song."],
      ["우리는 고속도로를 달리고 있었는데, 갑자기 자동차 앞부분에서 연기가 나오기 시작했어요.", "We were driving on the highway, and all of a sudden, smoke started coming out of the front of the car."],
      ["아파트의 엘리베이터가 고장 나서, 저는 세탁기를 산 가게에 전화해서 배달 날짜를 바꿔야 했어요.", "I had to call the store and change the delivery date for my washing machine because the elevator in my building was broken."],
      ["다행히 옆 가게 주인이 모든 걸 봤고, 경찰에게 무슨 일이 있었는지 말해 줬어요.", "Luckily, the owner of the shop next door saw everything, and he told the police what happened."],
    ],
    converse: [
      ["Tell me about a small accident you had or saw. Where were you, what happened, and what did people do?", "I was having coffee outside a bakery in my neighborhood. While I was looking at my phone, I heard a crash. A delivery scooter was on its side, and there was fried chicken all over the road. All of a sudden, five or six people ran over and helped the driver get up. Luckily, he only had a small cut on his hand. The baker gave him some ice and a chair."],
      ["Describe a time when you had to do something quickly. What was the situation, why did you have to act fast, and how did you feel?", "Last spring, I was watching my neighbor's parrot for the weekend. Just as I was changing its water, it flew out of the cage and went straight for the open window. I had to jump across the sofa because the window was on the other side of the room. Luckily, I closed it in time. My heart was beating so fast, and I didn't open that cage again!"],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "어제 있었던 일을 While I was로 시작하는 문장 세 개로 말하기",
    "I had to와 because를 함께 써서 과거의 일 다섯 가지 쓰기",
    "10과에서 쓴 이야기의 시작에 All of a sudden과 Luckily를 넣어 이어 말하기",
  ],
};

export default lesson;
