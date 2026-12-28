import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Fixing a problem",
  titleKo: "문제 해결 이야기하기",
  objective: "Explain how you tried to solve a problem, who helped you, and what you do differently now.",
  objectiveKo: "문제를 어떻게 해결하려 했는지, 누가 도와줬는지, 지금은 무엇이 달라졌는지 설명한다.",
  grammarNote:
    "문제 해결 이야기는 '시도 → 부탁 → 결과 → 달라진 점' 네 단계로 말해 보세요. 부탁할 때는 ask + 사람 + to + 동사 순서예요. 한국어의 '~에게'를 그대로 옮겨서 ask to him이라고 하기 쉬운데, to 없이 바로 사람을 써요. 어렵게 한 번 해냈을 때는 could보다 was able to가 자연스러워요. Since then 뒤에는 '그때부터 지금까지'라는 뜻이라 현재완료(I've always + 과거분사)를 쓰고, before 뒤에는 미래의 일이라도 현재형을 써요. 문제만 말하고 끝내지 않고 결과와 교훈까지 말하면 답변이 완성돼서 IM3-IH 수준으로 들려요.",
  board: [
    {
      pattern: "I tried to [...], but it didn't work.",
      ko: "제가 직접 변기를 고치려고 해 봤는데, 안 됐어요.",
      en: "I tried to fix the toilet myself, but it didn't work.",
    },
    {
      pattern: "I asked [...] to [...].",
      ko: "저는 옆집 사람에게 공구를 빌려 달라고 부탁했어요.",
      en: "I asked my next-door neighbor to lend me some tools.",
    },
    {
      pattern: "In the end, I was able to [...].",
      ko: "결국 저는 전액을 환불받을 수 있었어요.",
      en: "In the end, I was able to get a full refund.",
    },
    {
      pattern: "Since then, I've always [...].",
      ko: "그때부터 저는 항상 가방에 충전기를 넣고 다녀요.",
      en: "Since then, I've always kept a charger in my bag.",
    },
    {
      pattern: "Next time, I'll [...] before [...].",
      ko: "다음에는 사기 전에 후기를 읽을 거예요.",
      en: "Next time, I'll read the reviews before I buy anything.",
    },
  ],
  build: [
    "I asked the manager to help me.",
    "I asked the manager to help me, and she called the delivery company.",
    "I asked the manager to help me, and she called the delivery company, so in the end, I was able to get my package.",
  ],
  change: [
    ["비밀번호를 바꾸려고 해 봤는데, 안 됐어요.", "I tried to change my password, but it didn't work."],
    ["식초로 얼룩을 지우려고 해 봤는데, 안 됐어요.", "I tried to remove the stain with vinegar, but it didn't work."],
    ["저는 집주인에게 싱크대를 확인해 달라고 부탁했어요.", "I asked the landlord to check the kitchen sink."],
    ["저는 버스 기사님께 잠깐만 기다려 달라고 부탁했어요.", "I asked the bus driver to wait for a moment."],
    ["결국 저는 다른 비행기에 자리를 구할 수 있었어요.", "In the end, I was able to get a seat on another flight."],
    ["결국 저는 제시간에 모든 것을 끝낼 수 있었어요.", "In the end, I was able to finish everything on time."],
    ["그때부터 저는 여행 전에 항상 여권을 사진으로 찍어 둬요.", "Since then, I've always taken a photo of my passport before a trip."],
    ["그때부터 저는 항상 문을 두 번씩 확인해요.", "Since then, I've always checked the door twice."],
    ["다음에는 등산하러 가기 전에 날씨를 확인할 거예요.", "Next time, I'll check the weather before I go hiking."],
    ["다음에는 가구를 주문하기 전에 방 크기를 잴 거예요.", "Next time, I'll measure the room before I order furniture."],
  ],
  translate: [
    ["가게에 전화하려고 해 봤는데, 안 됐어요. 번호가 바뀌었거든요.", "I tried to call the store, but it didn't work because the number had changed."],
    ["저는 남동생에게 공항까지 저를 태워다 달라고 부탁했어요.", "I asked my younger brother to drive me to the airport."],
    ["결국 저는 분실물 보관소에서 제 카메라를 찾을 수 있었어요.", "In the end, I was able to find my camera at the lost and found."],
    ["그때부터 저는 항상 중요한 파일을 두 군데에 저장해요.", "Since then, I've always saved important files in two places."],
    ["다음에는 떠나기 전에 전화해서 문 여는 시간을 물어볼 거예요.", "Next time, I'll call and ask about the hours before I leave."],
    ["온라인 영상을 따라 해 보려고 했는데, 안 됐어요.", "I tried to follow a video online, but it didn't work."],
    ["아이들을 텔레비전으로 조용히 시키려고 해 봤는데, 안 됐어요.", "I tried to keep the kids quiet with the TV, but it didn't work."],
    ["저는 미용사에게 앞머리를 다시 잘라 달라고 부탁했어요.", "I asked the hairdresser to cut my bangs again."],
    ["저는 위층 가족에게 밤에는 조금 더 조용히 해 달라고 부탁했어요.", "I asked the family upstairs to be a little quieter at night."],
    ["결국 저는 시계 수리점의 도움으로 할아버지의 시계를 고칠 수 있었어요.", "In the end, I was able to repair my grandfather's watch with help from a watch shop."],
    ["결국 저는 하루 늦게 신청서를 보낼 수 있었어요.", "In the end, I was able to send in my application one day late."],
    ["그때부터 저는 항상 비행기 출발 세 시간 전에 공항에 도착해요.", "Since then, I've always arrived at the airport three hours before my flight."],
    ["그때부터 저는 항상 차에 여분의 우산을 둬요.", "Since then, I've always kept an extra umbrella in the car."],
    ["다음에는 계약서에 서명하기 전에 꼼꼼히 읽을 거예요.", "Next time, I'll read the contract carefully before I sign it."],
    ["다음에는 요리를 시작하기 전에 재료가 다 있는지 확인할 거예요.", "Next time, I'll make sure I have all the ingredients before I start cooking."],
  ],
  listening: [
    ["앱을 지웠다가 다시 설치하려고 해 봤는데, 안 됐어요. 그래서 고객 센터에 연락했어요.", "I tried to delete the app and install it again, but it didn't work, so I contacted customer service."],
    ["저는 호텔 직원에게 방을 바꿔 달라고 부탁했고, 그분은 우리에게 더 높은 층의 방을 줬어요.", "I asked the hotel clerk to change our room, and she gave us one on a higher floor."],
    ["결국 저는 시험이 시작되기 오 분 전에 시험장을 찾을 수 있었어요.", "In the end, I was able to find the test center five minutes before the exam started."],
    ["몇 년 전에 여행 가방을 잃어버렸는데, 그때부터 저는 항상 가방에 이름표를 달아요.", "I lost a suitcase a few years ago, and since then, I've always put a name tag on my bags."],
    ["다음에는 우리 집에 스무 명을 초대하기 전에 아내에게 먼저 물어볼 거예요.", "Next time, I'll talk to my wife first before I invite twenty people to our house."],
  ],
  conversation: [
    ["Tell me about something you tried to repair by yourself.", "I tried to fix a broken chair with glue, but it didn't work. When my uncle sat on it, it broke again. In the end, I was able to fix it with four long screws."],
    ["Who do you usually ask for help when you have a problem?", "I usually ask my older cousin because he stays calm in any situation. For example, last year I asked him to help me with my taxes, and he explained everything in ten minutes."],
    ["Have you ever returned something to a store? How did it go?", "Yes, I bought a rice cooker, but the lid wouldn't close. I asked the clerk to exchange it, and he checked my receipt. In the end, I was able to take a new one home that day."],
    ["What did you learn from a mistake you made?", "Once I deleted all my vacation photos by accident. I tried to get them back, but it didn't work. Since then, I've always copied my photos to my computer at the end of every month."],
    ["Have you ever had trouble with a neighbor?", "Yes, the man downstairs smoked by his window every night, and the smell came into my bedroom. I asked him to smoke outside, and he was actually very polite about it. We even say hello now."],
    ["Tell me about a time you were late for something important.", "I was late for a job interview because the subway stopped for twenty minutes. I called the company and asked them to move my interview back. In the end, I was able to get the job."],
    ["What do you do when you can't sleep at night?", "I tried to count sheep once, but it didn't work, of course. Now I get up, drink some warm milk, and read a boring book. That usually makes me sleepy in half an hour."],
    ["Tell me about a cooking disaster you had.", "I made kimchi stew for my in-laws, but I put in way too much salt. I added water and tofu, and it was okay in the end. Next time, I'll taste it before I serve it."],
    ["Have you ever had a problem with an online order?", "Last month, I ordered a desk lamp, but they sent me a fan. I asked the seller to send the right item, and it came three days later. They even told me to keep the fan."],
    ["What will you do differently the next time you travel?", "Last time, I packed too many clothes, and my suitcase was over the weight limit. Next time, I'll weigh my bag at home before I go to the airport, so I won't have to pay extra."],
  ],
  speaking: [
    [
      "Tell me about a problem you solved. What was the problem, what did you try, and how did it end?",
      "Last November, I locked myself out of my apartment on a Sunday night. I went out to throw away the trash, and when I came back, the battery in the door lock was dead. I tried to use the old key, but it didn't work because the lock was too rusty. I didn't have my phone with me, so I knocked on my neighbor's door. She's a retired nurse, and we had never really talked before. I asked her to call a locksmith, and she also gave me some hot tea while I was waiting. He came forty minutes later, and in the end, I was able to get in without breaking the door. It cost me eighty thousand won, though. Since then, I've always changed the battery twice a year.",
    ],
    [
      "Describe a time when someone helped you with a difficult situation. What did that person do, and what did you learn?",
      "When I was in my second year of college, I had a big problem with a group project. Two members quit a week before the deadline, so only two of us were left. I tried to do their parts by myself, but it didn't work because I didn't understand the numbers at all. I was really stressed, so I asked a senior in my department to look at our data. His name was Junho, and he stayed in the library with us until midnight for three days. He didn't do the work for us, but he showed us how to make simple charts. In the end, I was able to give the presentation, and we got a B plus. I learned that it's okay to ask for help. Next time, I'll ask someone before things get that bad.",
    ],
  ],
  mistakes: [
    ["I asked to my boss to give me more time.", "I asked my boss to give me more time.", "ask 뒤에는 to 없이 바로 사람을 써요."],
    ["I tried to fix it, but it wasn't work.", "I tried to fix it, but it didn't work.", "work는 일반동사라서 과거 부정은 didn't work예요."],
    ["Finally, I could to find a parking spot.", "Finally, I was able to find a parking spot.", "could 뒤에는 to를 쓰지 않아요. 한 번 해낸 일은 was able to가 더 자연스러워요."],
    ["Since then, I always check the address twice.", "Since then, I've always checked the address twice.", "Since then은 그때부터 지금까지 이어지는 일이라서 현재완료를 써요."],
    ["Next time, I'll check the price before I will order.", "Next time, I'll check the price before I order.", "before 뒤에서는 미래의 일도 현재형으로 말해요."],
    ["I asked her that she help me with my homework.", "I asked her to help me with my homework.", "부탁할 때는 ask + 사람 + to + 동사로 써요."],
    ["A repairman came and fixed it with free.", "A repairman came and fixed it for free.", "'무료로'는 for free라고 해요."],
    ["He explained me how to use the machine.", "He explained to me how to use the machine.", "explain은 뒤에 바로 사람을 쓸 수 없어서 to me라고 해야 해요."],
  ],
  challenge: {
    translate: [
      ["제가 직접 벽을 칠하려고 해 봤는데 잘 안 돼서, 결국 가구에 묻은 페인트를 지우느라 주말을 다 썼어요.", "I tried to paint the wall myself, but it didn't work, so I spent the whole weekend cleaning paint off the furniture."],
      ["저는 은행 직원에게 천천히 다시 설명해 달라고 부탁했고, 그분은 종이에 작은 그림까지 그려 줬어요.", "I asked the bank clerk to explain it again slowly, and she even drew a little picture for me on a piece of paper."],
      ["세 군데 병원에 전화해야 했지만, 결국 저는 그날 오후에 딸을 진료받게 할 수 있었어요.", "I had to call three different clinics, but in the end, I was able to get my daughter in to see a doctor that afternoon."],
      ["새해 첫날에 산에서 길을 잃은 적이 있는데, 그때부터 저는 항상 어디로 가는지 누군가에게 말해 둬요.", "I once got lost on a mountain on New Year's Day, and since then, I've always told someone where I'm going."],
      ["이번에는 주차할 곳이 없어서 콘서트 앞부분을 놓쳤으니까, 다음에는 집을 나서기 전에 주차장을 예약할 거예요.", "This time, I missed the beginning of the concert because there was no parking, so next time, I'll book a parking space before I leave home."],
    ],
    converse: [
      ["Think of a time you had to change your plans at the last minute. What was the original plan, why did it change, and how did you solve the problem?", "I was planning an outdoor birthday party for my son in May, but heavy rain started that morning. I tried to rent a room at the community center, but it didn't work because it was fully booked. So I asked my sister to let us use her taekwondo studio. We put mats on the floor and played games there all afternoon. In the end, I was able to give him a great party, and the kids loved the big mirrors."],
      ["Tell me about a problem you had with a service, such as the internet, a bank or a delivery. Who did you talk to, and how did it end?", "Our internet was very slow for almost two weeks, and I was working from home then. I tried to restart the router, but it didn't work. I called the company and asked them to send someone, but the first person didn't find anything. The second one saw that a cable outside was damaged, and he replaced it in ten minutes. Since then, I've always written down the name of the person I talk to, just in case."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기 (시도, 부탁, 결과, 달라진 점을 모두 넣기)",
    "13과에서 말한 문제 하나를 골라 해결 과정을 네 문장으로 이어 말하기",
    "ask + 사람 + to로 이번 주에 부탁한 일 세 가지 말하기",
    "Next time, I'll ... before ...로 나의 다짐 두 문장 쓰고 외우기",
  ],
};

export default lesson;
