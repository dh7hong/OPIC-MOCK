import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Role-play: complaints and similar experiences",
  titleKo: "롤플레이: 불만과 비슷한 경험 말하기",
  objective: "Make a polite complaint, ask for a solution, and tell a story about a similar experience.",
  objectiveKo: "공손하게 불만을 말하고 해결을 요청한 다음, 비슷한 경험을 이야기한다.",
  grammarNote:
    "불만은 화를 내는 것이 아니라 '무엇이, 왜 불만인지 → 원하는 해결 → 공손한 부탁' 순서로 말하는 거예요. I'm not happy with 뒤에는 명사를 쓰고, because로 이유를 구체적으로 말하세요. I'd like to ... instead of 뒤에는 명사나 -ing가 와요. I'd appreciate it if you could에서는 it을 빠뜨리는 실수가 정말 많아요. 롤플레이의 마지막 문제는 보통 비슷한 경험을 묻는데, 이때는 역할에서 나와 I had a similar experience when으로 시작하고 과거형을 끝까지 지켜야 IM3-IH 답변이 돼요.",
  board: [
    {
      pattern: "I'm not happy with [...] because [...].",
      ko: "바닥이 아직 더러워서 청소 서비스가 마음에 들지 않아요.",
      en: "I'm not happy with the cleaning service because the floor is still dirty.",
    },
    {
      pattern: "I'd like to [...] instead of [...].",
      ko: "교환하는 대신 환불을 받고 싶어요.",
      en: "I'd like to get a refund instead of exchanging it.",
    },
    {
      pattern: "Is there anything you can do about [...]?",
      ko: "그 소음을 어떻게 해 주실 수 있나요?",
      en: "Is there anything you can do about the noise?",
    },
    {
      pattern: "I'd appreciate it if you could [...].",
      ko: "오늘 저에게 다시 전화해 주시면 감사하겠습니다.",
      en: "I'd appreciate it if you could call me back today.",
    },
    {
      pattern: "I had a similar experience when [...].",
      ko: "저는 작년에 이사했을 때 비슷한 경험을 했어요.",
      en: "I had a similar experience when I moved last year.",
    },
  ],
  build: [
    "I'm not happy with my room.",
    "I'm not happy with my room because it smells like smoke.",
    "I'm not happy with my room because it smells like smoke, so I'd appreciate it if you could move us to another floor.",
  ],
  change: [
    ["머리가 너무 짧아서 이 머리 모양이 마음에 들지 않아요.", "I'm not happy with this haircut because it's too short."],
    ["국이 차갑고 밥이 딱딱해서 이 음식이 마음에 들지 않아요.", "I'm not happy with this meal because the soup is cold and the rice is hard."],
    ["커피 대신 차를 마시고 싶어요.", "I'd like to have tea instead of coffee."],
    ["비행기를 타는 대신 기차로 가고 싶어요.", "I'd like to go by train instead of flying."],
    ["식당에서 나는 이 냄새를 어떻게 해 주실 수 있나요?", "Is there anything you can do about this smell in the dining room?"],
    ["긴 대기 시간을 어떻게 해 주실 수 있나요?", "Is there anything you can do about the long wait?"],
    ["음악 소리를 조금 줄여 주시면 감사하겠습니다.", "I'd appreciate it if you could turn the music down a little."],
    ["저에게 새 영수증을 이메일로 보내 주시면 감사하겠습니다.", "I'd appreciate it if you could email me a new receipt."],
    ["저는 온라인으로 소파를 샀을 때 비슷한 경험을 했어요.", "I had a similar experience when I bought a sofa online."],
    ["저는 하와이로 신혼여행을 갔을 때 비슷한 경험을 했어요.", "I had a similar experience when I went to Hawaii for my honeymoon."],
  ],
  translate: [
    ["배터리가 한 시간밖에 안 가서 이 청소기가 마음에 들지 않아요.", "I'm not happy with this vacuum cleaner because the battery only lasts an hour."],
    ["다음 주까지 기다리는 대신 매니저와 이야기하고 싶어요.", "I'd like to talk to the manager instead of waiting until next week."],
    ["제 코트에 있는 이 얼룩을 어떻게 해 주실 수 있나요?", "Is there anything you can do about this stain on my coat?"],
    ["다른 기사님을 보내 주시면 감사하겠습니다.", "I'd appreciate it if you could send a different repairman."],
    ["저는 해외에서 공부하고 있었을 때 비슷한 경험을 했어요.", "I had a similar experience when I was studying abroad."],
    ["가이드가 저희를 기념품 가게에만 데려가서 이 투어가 마음에 들지 않아요.", "I'm not happy with this tour because the guide only took us to gift shops."],
    ["저희가 같이 앉을 수 없어서 저희 좌석이 마음에 들지 않아요.", "I'm not happy with our seats because we can't sit together."],
    ["침대 하나 대신 침대 두 개를 받고 싶어요.", "I'd like to have two beds instead of one."],
    ["새 재킷을 사는 대신 이것을 수선하고 싶어요.", "I'd like to have this jacket fixed instead of buying a new one."],
    ["추가 요금을 어떻게 해 주실 수 있나요? 아무도 저에게 말해 주지 않았거든요.", "Is there anything you can do about the extra charge? Nobody told me about it."],
    ["저희 창문 앞에 주차된 트럭을 어떻게 해 주실 수 있나요?", "Is there anything you can do about the truck parked in front of our window?"],
    ["무슨 일이 있었는지 설명해 주시면 감사하겠습니다.", "I'd appreciate it if you could explain what happened."],
    ["밤 10시 이후에는 세탁기를 돌리지 않아 주시면 감사하겠습니다.", "I'd appreciate it if you could stop using your washing machine after ten at night."],
    ["저는 형의 졸업식을 위해 케이크를 주문했을 때 비슷한 경험을 했어요.", "I had a similar experience when I ordered a cake for my brother's graduation."],
    ["저는 직장에서 첫 출장을 갔을 때 비슷한 경험을 했어요.", "I had a similar experience when I went on my first business trip."],
  ],
  listening: [
    ["모든 층의 버튼이 고장 나서 저는 이 건물의 엘리베이터가 마음에 들지 않아요.", "I'm not happy with the elevator in this building because the buttons are broken on every floor."],
    ["한 달 치 회비를 내는 대신 먼저 수업을 한 번 들어 보고 싶어요.", "I'd like to try one class first instead of paying for a whole month."],
    ["계속 짖는 옆집 개를 어떻게 해 주실 수 있나요?", "Is there anything you can do about the dog next door that keeps barking?"],
    ["이번 주말 전에 맞는 부품을 보내 주시면 감사하겠습니다.", "I'd appreciate it if you could send the right parts before this weekend."],
    ["저는 부모님을 비싼 식당에 모시고 갔을 때 비슷한 경험을 했어요.", "I had a similar experience when I took my parents to an expensive restaurant."],
  ],
  conversation: [
    ["Your food at a restaurant is not what you ordered. Talk to the server.", "Excuse me, I ordered the grilled salmon, but this is chicken. I'd like to have the salmon instead of this, please. We have to leave in forty minutes, so could you hurry a little?"],
    ["Your neighbors are very noisy at night. Talk to the building manager.", "Hi, I live in apartment 703. The people upstairs move furniture after midnight almost every day, and my baby wakes up. Is there anything you can do about the noise?"],
    ["A new pair of shoes hurts your feet. Return to the store and explain.", "Hello, I bought these shoes here on Sunday, but I'm not happy with them because they hurt my heels. I only wore them inside my house. I'd like to get my money back instead of trying another pair."],
    ["The laundry shop damaged your shirt. Tell the owner what you want.", "Hi, I picked up this shirt yesterday, and I found a small hole in the sleeve. It wasn't there before. I'd appreciate it if you could fix it, because I need it for a wedding on Saturday."],
    ["Have you ever complained at a restaurant? What happened?", "Yes, I had to complain once because I found a hair in my noodles. I told the waiter quietly, and he said sorry right away. They brought me a new bowl, and they didn't charge me for it."],
    ["Your gym is always too crowded. Tell the staff how you feel.", "I like this gym, but I'm not happy with it these days because I can never use the treadmills after work. Is there anything you can do about it? Maybe you could set a thirty-minute limit."],
    ["Tell me about a time when a delivery went wrong.", "Last December, I ordered a winter coat for my dad, but the company sent it to my old address. I went there and knocked on the door. Luckily, the new tenant had kept the box for me."],
    ["What do you usually do when you are not satisfied with something you bought?", "I usually write to the store first because I feel nervous on the phone. I add a photo so they can see the problem. If they don't answer in two days, I call them."],
    ["A taxi driver took you the long way. Call the company and complain politely.", "Hello, I took one of your taxis this morning from Seoul Station to Mapo. The driver went the wrong way, and it cost twice as much as usual. I'd appreciate it if you could check the route for me."],
    ["Tell me about a time when someone complained to you.", "When I worked at a movie theater, a man complained that his popcorn was too salty. I was a little hurt, but I tried it, and he was right. I made him a fresh box, and he thanked me."],
  ],
  speaking: [
    [
      "You bought a coffee machine, but it has a problem. Call the store, explain why you are not satisfied, and ask for a solution.",
      "Hello, my name is Oh Seungmin. I'm calling about a coffee machine that I bought at your store last Thursday. I'm sorry to say this, but I'm not happy with it because it leaks every time I use it. This morning, there was water all over my kitchen counter, and my toaster got wet, too. I read the manual twice, and I cleaned every part, but nothing changed. Is there anything you can do about this? I'd like to get a new machine instead of having this one repaired, because I've only used it four times. I still have the receipt and the box. Also, I don't have a car, so I'd appreciate it if you could pick it up from my house. I'm home every evening after seven. If you need a photo or a video, I can send it right now. Thank you.",
    ],
    [
      "That is the end of the situation. Have you ever bought something that was broken or different from what you expected? Tell me what happened and how it ended.",
      "Yes, I had a similar experience when I bought a used bicycle about three years ago. I found it on a secondhand website, and it looked almost new in the pictures. I met the seller in front of a library in Suwon, paid him eighty thousand won and started riding home. After about ten minutes, the chain came off, and I fell over in front of a bus stop. I wasn't hurt badly, but I was so embarrassed because everyone was looking at me. I called the seller and explained the problem calmly. At first, he said it wasn't his fault, but I sent him a photo of the chain. In the end, he gave me half of the money back, and I used it to repair the bike. I still ride it on weekends. Since then, I've always tried things out before I pay for them.",
    ],
  ],
  mistakes: [
    ["I'd appreciate if you could check my order again.", "I'd appreciate it if you could check my order again.", "appreciate 뒤에는 목적어가 꼭 필요해서 if 앞에 it을 써요."],
    ["I'm not happy with the service because of the staff was rude.", "I'm not happy with the service because the staff was rude.", "뒤에 '주어 + 동사'가 오면 because of가 아니라 because를 써요."],
    ["I'd like to stay home instead of go out.", "I'd like to stay home instead of going out.", "instead of 뒤에 동사를 쓸 때는 -ing 형태로 바꿔요."],
    ["I had a similar experience when I travel to Thailand last year.", "I had a similar experience when I traveled to Thailand last year.", "작년 일이므로 when 뒤의 동사도 과거형이어야 해요."],
    ["I want to complain my broken chair.", "I want to complain about my broken chair.", "'~에 대해 항의하다'는 complain about이에요."],
    ["The hotel gave me wrong informations about breakfast.", "The hotel gave me wrong information about breakfast.", "information은 셀 수 없는 명사라서 -s를 붙이지 않아요."],
    ["I was very disappointing with the food.", "I was very disappointed with the food.", "실망한 사람의 감정은 disappointed, 실망을 주는 대상은 disappointing이에요."],
    ["They didn't gave me my money back.", "They didn't give me my money back.", "didn't 뒤에는 과거형이 아니라 동사원형을 써요."],
  ],
  challenge: {
    translate: [
      ["선생님이 매번 10분씩 늦게 오셔서 이 온라인 수업이 마음에 들지 않아요. 저는 매달 돈을 내고 있잖아요.", "I'm not happy with this online class because the teacher is ten minutes late every time, and I'm paying for it every month."],
      ["할인 쿠폰을 받는 대신 현금으로 돌려받고 싶어요. 이 가게에 다시 오지 않을 것 같거든요.", "I'd like to get my cash back instead of a coupon because I don't think I'll come to this store again."],
      ["저희 방의 에어컨을 어떻게 해 주실 수 있나요? 어젯밤에 너무 더워서 아무도 못 잤어요.", "Is there anything you can do about the air conditioner in our room? It was so hot last night that nobody could sleep."],
      ["손님들이 6시에 오시니까 5시 전까지 빠진 의자 두 개를 가져다주시면 감사하겠습니다.", "I'd appreciate it if you could bring the two missing chairs before five because our guests are coming at six."],
      ["저는 제주도에서 차를 빌렸을 때 비슷한 경험을 했는데, 그때는 직원이 바로 더 큰 차를 줬어요.", "I had a similar experience when I rented a car on Jeju Island, but that time, the clerk gave me a bigger one right away."],
    ],
    converse: [
      ["You paid for a photo shoot, but you don't like the pictures. Call the studio, explain what is wrong, and ask for what you want.", "Hello, I got my family photos yesterday, and I'm afraid I'm not happy with them because they're too dark. You can hardly see my grandfather's face, and he's eighty-six, so these pictures are very important to us. I'd like to take them again instead of getting a refund. Is there anything you can do about it this month? I'd appreciate it if you could find a time on a Sunday, because my brother works on Saturdays."],
      ["Tell me about a time when you received bad service. What went wrong, what did you say, and how do you feel about it now?", "I had a bad experience when I stayed at a small guesthouse in Yeosu with my college friends. We arrived at nine at night, but the owner had given our room to someone else. I was angry, but I tried to speak politely, and I showed him our reservation. He found us a room at his cousin's place, and it had an amazing view of the sea. I was upset then, but now it's a funny memory."],
    ],
  },
  homework: [
    "D01을 60초 동안 화내지 않는 말투로 녹음하기",
    "D02처럼 물건을 샀다가 문제가 생긴 내 경험을 과거형으로 여덟 문장 말하기",
    "I'd appreciate it if you could로 부탁 다섯 개를 만들고 it을 넣었는지 확인하기",
    "최근에 마음에 들지 않았던 것 두 가지를 이유와 함께 영어로 쓰기",
  ],
};

export default lesson;
