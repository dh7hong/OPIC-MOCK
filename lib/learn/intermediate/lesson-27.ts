import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Work, banks and transportation",
  titleKo: "일, 은행, 교통",
  objective: "Explain what you do at work, how you use banks and how you get around, and tell what happened when something was slow.",
  objectiveKo: "맡은 일과 은행 이용, 이동 방법을 설명하고, 오래 기다렸던 경험까지 이야기한다.",
  grammarNote:
    "맡은 일은 I'm in charge of 뒤에 명사나 -ing를 붙여 말해요. '~로 가는 가장 빠른 방법'은 The quickest way to 뒤에 장소나 동사원형을 쓰고, is 뒤에는 to나 by로 방법을 말해요. 기다린 시간은 wait forty minutes처럼 숫자를 넣어야 이야기가 살아나요. without 뒤에는 항상 -ing가 오는데 without go처럼 동사원형을 쓰기 쉬우니 조심하세요. Most people ..., but I ...로 남들과 나를 비교하면, 돌발 주제인 은행이나 교통에서도 자기 이야기로 답을 늘릴 수 있어서 IM3-IH에 유리해요.",
  board: [
    {
      pattern: "I'm in charge of [...].",
      ko: "저는 작은 호텔에서 직원 교육을 담당하고 있어요.",
      en: "I'm in charge of training new staff at a small hotel.",
    },
    {
      pattern: "The quickest way to [...] is [...].",
      ko: "공항에 가는 가장 빠른 방법은 급행열차를 타는 거예요.",
      en: "The quickest way to get to the airport is to take the express train.",
    },
    {
      pattern: "I had to wait [...] because [...].",
      ko: "은행 창구가 두 개만 열려 있어서 40분을 기다려야 했어요.",
      en: "I had to wait forty minutes because only two bank counters were open.",
    },
    {
      pattern: "Most people [...], but I [...].",
      ko: "대부분의 사람들은 지하철로 출근하지만, 저는 스쿠터를 타요.",
      en: "Most people take the subway to work, but I ride a scooter.",
    },
    {
      pattern: "These days, you can [...] without [...]-ing.",
      ko: "요즘은 은행에 가지 않고도 계좌를 만들 수 있어요.",
      en: "These days, you can open an account without going to a bank.",
    },
  ],
  build: [
    "I had to wait an hour.",
    "I had to wait an hour at the bank because the computers were down.",
    "I had to wait an hour at the bank because the computers were down, so I was late for a meeting with an important client.",
  ],
  change: [
    ["저는 우리 가게의 온라인 주문을 담당하고 있어요.", "I'm in charge of online orders at our store."],
    ["저는 시청에서 어린이 행사 기획을 담당하고 있어요.", "I'm in charge of planning children's events at city hall."],
    ["시내로 가는 가장 빠른 방법은 9호선이에요.", "The quickest way to get downtown is Line 9."],
    ["카드를 바꾸는 가장 빠른 방법은 고객 센터에 전화하는 거예요.", "The quickest way to replace your card is to call customer service."],
    ["버스 기사님이 교대를 해야 해서 저는 10분을 기다려야 했어요.", "I had to wait ten minutes because the bus drivers were changing shifts."],
    ["제 상사가 다른 전화를 받고 있어서 저는 점심시간까지 기다려야 했어요.", "I had to wait until lunchtime because my boss was on another call."],
    ["대부분의 사람들은 카드로 결제하지만, 저는 아직도 시장에서 현금을 써요.", "Most people pay by card, but I still use cash at the market."],
    ["대부분의 사람들은 금요일에 일찍 퇴근하고 싶어 하지만, 저는 조용한 사무실을 좋아해요.", "Most people want to leave early on Fridays, but I like the quiet office."],
    ["요즘은 표를 출력하지 않고도 기차를 탈 수 있어요.", "These days, you can take the train without printing a ticket."],
    ["요즘은 주차할 곳을 찾느라 빙빙 돌지 않고도 자리를 예약할 수 있어요.", "These days, you can reserve a parking spot without driving around in circles."],
  ],
  translate: [
    ["저는 초등학교에서 점심 메뉴를 담당하고 있어요.", "I'm in charge of the lunch menu at an elementary school."],
    ["섬에 가는 가장 빠른 방법은 아침 배를 타는 거예요.", "The quickest way to get to the island is to take the morning ferry."],
    ["제 카드가 기계에서 안 읽혀서 저는 직원을 기다려야 했어요.", "I had to wait for a clerk because the machine couldn't read my card."],
    ["대부분의 사람들은 버스에서 자지만, 저는 창밖을 구경해요.", "Most people sleep on the bus, but I look out the window."],
    ["요즘은 수수료를 내지 않고도 해외에 송금할 수 있어요.", "These days, you can send money overseas without paying a fee."],
    ["저는 회사 차량 여섯 대의 정비를 담당하고 있어요.", "I'm in charge of taking care of six company cars."],
    ["저는 야간 근무 간호사들의 일정을 짜는 일을 담당하고 있어요.", "I'm in charge of making the schedule for the night nurses."],
    ["환불을 받는 가장 빠른 방법은 영수증을 가지고 직접 가는 거예요.", "The quickest way to get a refund is to go in person with your receipt."],
    ["퇴근 시간에 강을 건너는 가장 빠른 방법은 자전거예요.", "The quickest way to cross the river at rush hour is by bike."],
    ["눈 때문에 택시가 거의 없어서 저는 추운 데서 30분을 기다려야 했어요.", "I had to wait thirty minutes in the cold because there were hardly any taxis in the snow."],
    ["서류 하나를 빠뜨려서 저는 대출을 받으려고 일주일 더 기다려야 했어요.", "I had to wait another week for the loan because I'd left out one document."],
    ["대부분의 사람들은 월급날을 좋아하지만, 저는 안 좋아해요. 저희 회계팀이 가장 바쁜 날이거든요.", "Most people love payday, but I don't because it's the busiest day for my accounting team."],
    ["대부분의 사람들은 길이 막히면 화를 내지만, 저는 라디오를 켜고 노래를 불러요.", "Most people get angry in traffic, but I turn on the radio and sing."],
    ["요즘은 아무에게도 말을 걸지 않고 택시를 부를 수 있어요.", "These days, you can get a taxi without talking to anyone."],
    ["요즘은 사무실에 전혀 가지 않고도 일자리를 구할 수 있어요.", "These days, you can get a job without ever visiting an office."],
  ],
  listening: [
    ["저는 외국 손님들에게서 오는 이메일을 담당하고 있어서 매일 영어를 써요.", "I'm in charge of emails from foreign customers, so I use English every day."],
    ["새 여권을 받는 가장 빠른 방법은 온라인으로 신청하고 구청에서 찾는 거예요.", "The quickest way to get a new passport is to apply online and pick it up at the district office."],
    ["누군가 문에 가방이 끼어서 저는 다음 열차를 기다려야 했어요.", "I had to wait for the next train because someone's bag was stuck in the door."],
    ["대부분의 사람들은 휴대폰으로 돈을 관리하지만, 저는 아직도 작은 공책에 모든 걸 적어요.", "Most people manage their money on their phones, but I still write everything down in a small notebook."],
    ["요즘은 차를 소유하지 않고도 몇 시간 동안 차를 쓸 수 있어요.", "These days, you can use a car for a few hours without owning one."],
  ],
  conversation: [
    ["What are you responsible for at work or at school?", "I'm in charge of social media at a small furniture company. I take pictures of new products and answer comments, and I also make a short video every week, which is my favorite part."],
    ["How do you usually get to work or school?", "I take the subway for five stops and then walk for about ten minutes. The quickest way is the company shuttle, but it leaves at seven, and that's too early for me."],
    ["How often do you go to a bank these days?", "I only go two or three times a year. These days, you can do almost everything without leaving home, so I just go when I need foreign money for a trip."],
    ["Tell me about a time when you had to wait a long time for something.", "Last month, I had to wait almost two hours at the immigration office because I went on a Monday. I didn't have a book with me, so I just watched people's babies play."],
    ["Do you prefer buses or subways, and why?", "Most people like the subway because it's always on time, but I prefer the bus. I like looking at the shops outside, and it stops right in front of my building."],
    ["What is the most difficult part of your job?", "I work at a pharmacy, and the hardest part is talking to customers who are upset. When people are sick, they don't want to wait, so I try to explain things calmly and smile."],
    ["What do people in your country use to pay for things?", "Most people use credit cards or their phones, even for a pack of gum. My grandmother is different, though. She always carries cash in a small purse because she says it helps her spend less."],
    ["What was your first day at work like?", "I was so nervous that I arrived forty minutes early, and the door was still locked. A cleaner let me in and gave me some tea. After that, everyone was friendly, so I relaxed."],
    ["Is it easy to travel around your town without a car?", "Not really, because I live in the countryside. The bus only comes once an hour, and the last one leaves at eight thirty. That's why almost every family here has at least one car."],
    ["What happened the last time you were late for something?", "I was late for my cousin's wedding in October. I took a taxi because I thought it was faster, but there was a marathon, and the roads were closed. I missed the whole ceremony, but I was there for the food."],
  ],
  speaking: [
    [
      "Tell me about banks in your area. What are they like, and what do people usually do there?",
      "There are three banks near my office, and I go to the one next to the post office. It's a bright, quiet place with four counters and a row of blue chairs. When you walk in, you take a number and wait for your turn. Banks in Korea usually open at nine and close at four, so it's hard for office workers to visit them. The last time I went was in July, because I needed US dollars for a business trip. I had to wait twenty-five minutes because many older customers were there. The clerk was very kind and even gave me a small fan. For other things, I just use my phone. These days, you can send money or pay bills without visiting a bank at all. Most people my age never go, but I think banks are still important for people like my parents.",
    ],
    [
      "Tell me about a problem you had while using public transportation. What happened, and what did you do?",
      "I'll never forget something that happened on the subway last winter. I'm in charge of presentations at my company, and that morning I had a big one at nine. I left home early, but the train stopped between two stations. I had to wait almost half an hour because there was a problem with the doors. When the train finally reached the next station, I ran outside to look for a taxi. There was a long line, so I called my coworker and asked her to start without me. Then I rented a shared bike and rode it for two kilometers in my suit! I arrived fifteen minutes late, and I was sweating, but my team laughed and gave me some water. Now I always take a much earlier train when I have something important.",
    ],
  ],
  mistakes: [
    ["I'm in charge of answer customer questions.", "I'm in charge of answering customer questions.", "of는 전치사라서 뒤에 동사가 오면 -ing 형태로 써요."],
    ["I go to work by my car every day.", "I go to work by car every day.", "교통수단을 by로 말할 때는 my나 a 없이 by car라고 해요."],
    ["You can check your balance without call the bank.", "You can check your balance without calling the bank.", "without 뒤에는 동사원형이 아니라 -ing를 써요."],
    ["Almost people in my office drink coffee.", "Most people in my office drink coffee.", "almost는 부사라서 people 바로 앞에 올 수 없어요. '대부분의 사람들'은 most people이에요."],
    ["I had to wait during an hour at the station.", "I had to wait for an hour at the station.", "기간의 길이를 말할 때는 during이 아니라 for를 써요."],
    ["I took a bus number 7 to my office.", "I took bus number 7 to my office.", "버스를 번호로 말할 때는 앞에 a를 쓰지 않고 bus number 7이라고 해요."],
    ["I have many works to do this week.", "I have a lot of work to do this week.", "'일'이라는 뜻의 work는 셀 수 없어서 many나 -s와 함께 쓰지 않아요."],
    ["I borrowed money to my coworker for lunch because he forgot his wallet.", "I lent money to my coworker for lunch because he forgot his wallet.", "borrow는 '빌리다', lend는 '빌려주다'예요. 내가 준 쪽이면 lent를 써요."],
  ],
  challenge: {
    translate: [
      ["저는 우리 병원에서 예약을 담당하고 있는데, 환자들이 전화를 너무 많이 해서 월요일이 가장 힘들어요.", "I'm in charge of appointments at our clinic, and Mondays are the hardest because so many patients call."],
      ["눈이 오는 날 우리 사무실에 가는 가장 빠른 방법은 두 정거장 전에 내려서 걷는 거예요.", "The quickest way to get to our office on a snowy day is to get off two stops early and walk."],
      ["은행 직원이 제 신분증이 만료된 걸 발견해서, 저는 새 카드를 받으려고 2주를 기다려야 했어요.", "I had to wait two weeks for a new card because the bank clerk noticed that my ID was expired."],
      ["대부분의 사람들은 돈을 더 벌려고 직장을 바꾸지만, 저는 아이들과 더 많은 시간을 보내고 싶어서 바꿨어요.", "Most people change jobs to make more money, but I changed mine because I wanted to spend more time with my children."],
      ["요즘은 지갑을 가지고 다니지 않고도 하루를 보낼 수 있지만, 저는 만약을 위해 휴대폰 케이스에 만 원짜리 한 장을 넣어 둬요.", "These days, you can get through the day without carrying a wallet, but I keep a ten-thousand-won bill in my phone case just in case."],
    ],
    converse: [
      ["How do people in your city get around, what is good about it, and what would you like to change?", "In Busan, where I live, most people use the subway and buses, but I often drive because I carry a lot of tools for my job. The subway is clean and cheap, and it takes you right to the beach. However, some hills don't have any bus stops, and that's hard for older people. I'd like the city to run more small buses on those narrow streets."],
      ["Tell me about your job or a job you had in the past. What did you do, what did you like, and why did you stay or leave?", "I used to work at a travel agency, and I was in charge of group tours to Vietnam. I booked hotels, checked passports and sometimes traveled with the groups. I loved meeting people, especially the retired teachers, who told great stories. But I had to answer calls at night, even on holidays, so I was always tired. I left after four years, and now I work at a university office with regular hours."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고 기다린 시간을 숫자로 말했는지 확인하기",
    "집에서 직장이나 학교까지 가는 방법을 The quickest way to로 시작해 네 문장으로 설명하기",
    "without 뒤에 -ing를 넣어 요즘 편해진 일 세 가지 말하기",
    "내가 맡은 일 세 가지를 I'm in charge of로 쓰고 소리 내어 읽기",
  ],
};

export default lesson;
