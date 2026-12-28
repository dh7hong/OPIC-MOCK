import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Role-play: asking for information",
  titleKo: "롤플레이: 정보 묻기",
  objective: "Ask three or four connected, polite questions to get the information you need in a role-play.",
  objectiveKo: "롤플레이에서 필요한 정보를 얻기 위해 서너 가지 질문을 자연스럽고 공손하게 이어서 묻는다.",
  grammarNote:
    "정보를 묻는 롤플레이는 '인사와 용건 → 질문 서너 개 → 부탁과 마무리' 순서로 가면 안정적이에요. Could you tell me나 Do you happen to know if 뒤에는 '주어 + 동사' 순서의 평서문이 와요. Could you tell me how much is it?이 가장 흔한 실수이고, how much it is가 맞아요. What happens if 뒤에는 미래의 일이라도 현재형을 쓰세요. 질문만 나열하지 말고 내 상황을 한마디씩 붙이면 실제 통화처럼 들려서 IM3-IH에 필요한 상호작용 능력을 보여 줄 수 있어요.",
  board: [
    {
      pattern: "Hi, I'm interested in [...]. Could you tell me [...]?",
      ko: "안녕하세요, 도예 수업에 관심이 있어요. 언제 시작하는지 알려 주시겠어요?",
      en: "Hi, I'm interested in your pottery class. Could you tell me when it starts?",
    },
    {
      pattern: "Do you happen to know if [...]?",
      ko: "혹시 근처에 주차장이 있는지 아세요?",
      en: "Do you happen to know if there's a parking lot nearby?",
    },
    {
      pattern: "What happens if [...]?",
      ko: "제가 수업을 한 번 빠지면 어떻게 되나요?",
      en: "What happens if I miss a class?",
    },
    {
      pattern: "Is there a discount for [...]?",
      ko: "대학생 할인이 있나요?",
      en: "Is there a discount for college students?",
    },
    {
      pattern: "Could you send me [...] so I can [...]?",
      ko: "제가 아내에게 보여 줄 수 있게 사진 몇 장을 보내 주시겠어요?",
      en: "Could you send me some photos so I can show them to my wife?",
    },
  ],
  build: [
    "Could you send me the schedule?",
    "Could you send me the schedule so I can choose a class?",
    "Could you send me the schedule so I can choose a class that starts after I finish work at six?",
  ],
  change: [
    ["안녕하세요, 사무실 근처 원룸에 관심이 있어요. 월세가 얼마인지 알려 주시겠어요?", "Hi, I'm interested in the studio near my office. Could you tell me how much the rent is?"],
    ["안녕하세요, 자원봉사에 관심이 있어요. 어떻게 신청하는지 알려 주시겠어요?", "Hi, I'm interested in volunteering. Could you tell me how to sign up?"],
    ["혹시 그 박물관이 월요일에 여는지 아세요?", "Do you happen to know if the museum is open on Mondays?"],
    ["혹시 그 식당에 어린이용 의자가 있는지 아세요?", "Do you happen to know if the restaurant has high chairs?"],
    ["공연 당일에 비가 오면 어떻게 되나요?", "What happens if it rains on the day of the show?"],
    ["제가 자전거를 늦게 반납하면 어떻게 되나요?", "What happens if I return the bike late?"],
    ["열 명이 넘는 단체는 할인이 있나요?", "Is there a discount for groups of more than ten?"],
    ["65세가 넘는 분들은 할인이 있나요?", "Is there a discount for people over sixty-five?"],
    ["제가 쉽게 찾을 수 있게 정확한 주소를 보내 주시겠어요?", "Could you send me the exact address so I can find it easily?"],
    ["제가 미리 음식을 고를 수 있게 메뉴를 보내 주시겠어요?", "Could you send me the menu so I can choose the food in advance?"],
  ],
  translate: [
    ["안녕하세요, 주말 캠핑장에 관심이 있어요. 텐트가 포함되어 있는지 알려 주시겠어요?", "Hi, I'm interested in your campsite for the weekend. Could you tell me if a tent is included?"],
    ["혹시 막차가 자정 이후에 출발하는지 아세요?", "Do you happen to know if the last train leaves after midnight?"],
    ["제가 여행 전날에 취소하면 어떻게 되나요?", "What happens if I cancel the day before the trip?"],
    ["현금으로 결제하는 손님은 할인이 있나요?", "Is there a discount for customers who pay in cash?"],
    ["제가 집에서 작성할 수 있게 신청서를 보내 주시겠어요?", "Could you send me the application form so I can fill it out at home?"],
    ["안녕하세요, 광고에 나온 중고 피아노에 관심이 있어요. 몇 년 된 건지 알려 주시겠어요?", "Hi, I'm interested in the used piano in your ad. Could you tell me how old it is?"],
    ["안녕하세요, 새벽 수영 강습에 관심이 있어요. 한 반에 몇 명인지 알려 주시겠어요?", "Hi, I'm interested in the early swimming lessons. Could you tell me how many people are in each class?"],
    ["혹시 그 호텔이 반려견을 받는지 아세요?", "Do you happen to know if the hotel accepts dogs?"],
    ["혹시 약국이 아직 열려 있는지 아세요?", "Do you happen to know if the pharmacy is still open?"],
    ["아기가 비행기에서 아프면 어떻게 되나요?", "What happens if my baby gets sick on the plane?"],
    ["신발이 저한테 안 맞으면 어떻게 되나요?", "What happens if the shoes don't fit me?"],
    ["3개월 치를 한꺼번에 등록하는 사람은 할인이 있나요?", "Is there a discount for people who sign up for three months at once?"],
    ["평일 숙박은 할인이 있나요?", "Is there a discount for staying on a weekday?"],
    ["제가 남편과 상의할 수 있게 가격표를 보내 주시겠어요?", "Could you send me a price list so I can talk about it with my husband?"],
    ["제가 버스 표를 예매할 수 있게 도착 시간을 보내 주시겠어요?", "Could you send me the arrival time so I can book a bus ticket?"],
  ],
  listening: [
    ["안녕하세요, 섬 자전거 투어에 관심이 있어요. 전체가 몇 시간 걸리는지 알려 주시겠어요?", "Hi, I'm interested in the island bike tour. Could you tell me how many hours the whole thing takes?"],
    ["혹시 그 선생님이 전에 완전 초보자를 가르쳐 본 적이 있는지 아세요?", "Do you happen to know if the teacher has taught complete beginners before?"],
    ["배달 기사님이 오셨을 때 제가 집에 없으면 어떻게 되나요?", "What happens if I'm not at home when the delivery driver comes?"],
    ["이미 이 체육관에 다니고 있는 회원의 가족은 할인이 있나요?", "Is there a discount for family members of people who already go to this gym?"],
    ["제가 비행기를 예약하기 전에 확인할 수 있게 행사 날짜를 보내 주시겠어요?", "Could you send me the event dates so I can check them before I book my flight?"],
  ],
  conversation: [
    ["You want to take a cooking class. Call the school and ask about it.", "Hi, I'm interested in your Thai cooking class. Could you tell me how long each lesson is? Also, do I need to bring my own apron, or can I borrow one there?"],
    ["You want to rent a car for a weekend. Ask the rental office some questions.", "Hello, I'd like to rent a small car this weekend. Could you tell me how much it is per day? And what happens if I bring it back with an empty tank?"],
    ["Ask a hotel clerk about things to do near the hotel.", "Excuse me, we have a free afternoon tomorrow. Do you happen to know if there's a nice beach we can walk to? We have two small kids, so we don't want to go too far."],
    ["You are at a museum ticket desk. Find out about prices and times.", "Hi, I need two adult tickets and one child ticket. Is there a discount for children under seven? Also, could you tell me what time the last guided tour starts?"],
    ["Your friend has just moved to a new neighborhood. Ask your friend three questions about it.", "How do you like your new neighborhood? Is it far from your office? I'm also curious about the restaurants, because I want to visit you next weekend and try something good."],
    ["You found a lost wallet on a bus. Call the bus company and ask what to do.", "Hi, I found a brown wallet on bus 102 this morning. Could you tell me where I should take it? And do you happen to know if the owner has called you yet?"],
    ["You want to join a hiking club. Ask the leader about it.", "Hi, I'm interested in your hiking club because I've just moved here. Could you tell me how often you meet? I'm a slow walker, so I'd also like to know what happens if someone can't keep up."],
    ["Call a hair salon and ask about a service you want.", "Hello, I'm thinking about getting a perm on Friday evening. How long does it usually take for short hair? And is there a discount for first-time customers?"],
    ["You want to buy a gift at a flower shop. Ask the owner for information.", "Hi, my mother is turning sixty tomorrow, and I'd like to send her some flowers. Can you deliver them before noon? Could you send me a picture so I can see them first?"],
    ["You have to park near a concert hall. Ask the staff about parking.", "Hi, I'm coming to the seven o'clock concert tonight, and I'm bringing my grandfather, who uses a wheelchair. Do you happen to know if there's a parking space near the entrance? What happens if it's full?"],
  ],
  speaking: [
    [
      "You want to learn to play a musical instrument at a music school near your home. Call the school and ask three or four questions to get the information you need.",
      "Hi, my name is Jungho, and I live near your school. I'm interested in your guitar lessons for adults. I've never played before, so could you tell me if you have a class for beginners? I work until six thirty, so I can only come in the evening. Do you happen to know if there's still a spot on Tuesday or Thursday nights? I also have a question about the guitar. I don't own one yet, so can I borrow one from the school, or should I buy one first? And what happens if I have to miss a lesson because of a business trip? Can I take it on another day? Oh, one last thing. Could you send me the schedule and the prices so I can look at them tonight? I'll text you my email address. Thank you so much for your help!",
    ],
    [
      "You are planning a small birthday party for a family member at a restaurant. Call the manager and ask three or four questions about it.",
      "Hello, I'm calling because I'd like to have a birthday party at your restaurant. My father is turning seventy on March 14th, and there'll be about twelve of us. First, could you tell me if you have a private room? My father doesn't hear very well, so a quiet place would be great. Second, is there a discount for large groups on weekdays? We're free on Friday, but we could also come on Thursday if it's cheaper. I'm also wondering about the cake. Can we bring our own, or do we have to order one from you? And what happens if two or three people can't come at the last minute? Do we still have to pay for them? If it's possible, could you send me the group menu so I can show it to my sisters? We'd like to decide by Sunday. Thanks a lot!",
    ],
  ],
  mistakes: [
    ["Could you tell me how much is the ticket?", "Could you tell me how much the ticket is?", "Could you tell me 뒤에서는 '주어 + 동사' 순서로 말해요."],
    ["Do you happen to know if does the store open early?", "Do you happen to know if the store opens early?", "if 뒤에는 does 없이 평서문 순서로 쓰고, 동사에 -s를 붙여요."],
    ["What happens if I will be late for the tour?", "What happens if I'm late for the tour?", "조건을 말하는 if 절에는 미래의 일이라도 현재형을 써요."],
    ["Hi, I'm interesting in your yoga class.", "Hi, I'm interested in your yoga class.", "내가 관심을 느끼는 것이므로 interested를 써요. interesting은 '흥미로운'이라는 뜻이에요."],
    ["Could you explain me the rules?", "Could you explain the rules to me?", "explain은 사람을 바로 뒤에 쓰지 않아요. explain + 내용 + to + 사람 순서예요."],
    ["Is there any discount to students at this theater?", "Is there any discount for students at this theater?", "'~을 위한 할인'은 discount for라고 해요."],
    ["Could you send me the map so I can to find the place?", "Could you send me the map so I can find the place?", "can 뒤에는 to 없이 동사원형을 써요."],
    ["How long time does the course take?", "How long does the course take?", "how long에 이미 시간의 의미가 있어서 time을 붙이지 않아요."],
  ],
  challenge: {
    translate: [
      ["안녕하세요, 어머니를 위한 컴퓨터 수업에 관심이 있어요. 수업이 노인분들께 너무 빠르지 않은지 알려 주시겠어요?", "Hi, I'm interested in a computer class for my mother. Could you tell me if it's too fast for older people?"],
      ["혹시 제가 내일 아침 일찍 도착하면 짐을 프런트에 맡길 수 있는지 아세요?", "Do you happen to know if I can leave my bags at the front desk when I arrive early tomorrow morning?"],
      ["제가 이 노트북을 샀는데 일주일 뒤에 고장 나면 어떻게 되나요? 새 걸 받을 수 있나요?", "What happens if I buy this laptop and it breaks after a week? Can I get a new one?"],
      ["친구를 데려오는 회원은 할인이 있나요? 제 동료 두 명도 등록하고 싶어 하거든요.", "Is there a discount for members who bring a friend? Two of my coworkers want to sign up, too."],
      ["제가 떠나기 전에 여행 가방에 뭘 넣을지 결정할 수 있게 준비물 목록을 보내 주시겠어요?", "Could you send me a list of things to bring so I can decide what to pack before I leave?"],
    ],
    converse: [
      ["You are interested in an apartment you saw online. Call the owner, explain what you need, and ask three or four questions about it.", "Hi, I'm interested in the two-bedroom apartment you posted yesterday. I'm moving in May with my younger brother, so could you tell me if it's still available then? We both work at night, so do you happen to know if the building is quiet during the day? Also, is the internet included in the rent? If it's okay, could you send me a short video so I can show it to my brother?"],
      ["You want to send your child to a summer camp. Call the camp and find out about the program, the costs and the rules.", "Hello, I'm calling about your summer science camp. My daughter is nine, and she loves space. Could you tell me what the kids do on a normal day? I'd also like to know about the price. Is there a discount for sisters and brothers? My son might come, too. And what happens if my daughter gets homesick in the middle of the week? Can I call her in the evening?"],
    ],
  },
  homework: [
    "D01을 60초 동안 실제 전화처럼 인사와 마무리까지 넣어 녹음하기",
    "Could you tell me 뒤에 평서문 순서로 질문 다섯 개 만들어 말하기",
    "가고 싶은 학원이나 식당을 정해 질문 네 개를 쓰고 소리 내어 연습하기",
    "What happens if로 걱정되는 상황 세 가지를 현재형으로 물어보기",
  ],
};

export default lesson;
