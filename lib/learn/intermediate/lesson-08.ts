import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Routines with detail",
  titleKo: "일상을 구체적으로 말하기",
  objective: "Talk about your daily routines with order, time and frequency.",
  objectiveKo: "순서, 걸리는 시간, 횟수를 넣어 일상을 구체적으로 말한다.",
  grammarNote:
    "일상 질문에 I wake up, I eat breakfast처럼 동작만 나열하면 IM2에 머물기 쉬워요. 무엇을 가장 먼저 하는지(The first thing I do), 얼마나 걸리는지(It usually takes me ... to), 무엇이 끝나자마자 하는지(As soon as), 얼마나 자주 하는지(at least), 평소와 다른 날은 어떤지(On days when)를 넣어 보세요. as soon as와 when 뒤에서는 미래의 일이라도 will을 쓰지 않고 현재형을 써요. 걸리는 시간은 I take가 아니라 It takes me로 말하는 것이 자연스러워요. 이런 세부 정보와 예외까지 말할 수 있으면 IM3-IH에 필요한 내용의 양이 채워져요.",
  board: [
    {
      pattern: "The first thing I do when [...] is [...].",
      ko: "제가 일어나서 가장 먼저 하는 일은 커튼을 여는 거예요.",
      en: "The first thing I do when I wake up is open the curtains.",
    },
    {
      pattern: "It usually takes me [...] to [...].",
      ko: "제가 출근 준비를 하는 데는 보통 40분이 걸려요.",
      en: "It usually takes me forty minutes to get ready for work.",
    },
    {
      pattern: "As soon as [...], I [...].",
      ko: "아이들이 학교에 가자마자 저는 식기세척기를 돌려요.",
      en: "As soon as the kids leave for school, I run the dishwasher.",
    },
    {
      pattern: "I try to [...] at least [...].",
      ko: "저는 적어도 일주일에 두 번은 부모님께 전화하려고 해요.",
      en: "I try to call my parents at least twice a week.",
    },
    {
      pattern: "On days when [...], I [...].",
      ko: "재택근무를 하는 날에는 점심을 직접 만들어 먹어요.",
      en: "On days when I work from home, I make my own lunch.",
    },
  ],
  build: [
    "I water my plants.",
    "As soon as I get home, I water my plants.",
    "As soon as I get home, I water my plants and check the mail, and then I start making dinner for my family.",
  ],
  change: [
    ["제가 사무실에 도착해서 가장 먼저 하는 일은 이메일을 확인하는 거예요.", "The first thing I do when I get to the office is check my email."],
    ["제가 집에 와서 가장 먼저 하는 일은 양말을 벗는 거예요.", "The first thing I do when I come home is take off my socks."],
    ["제가 머리를 말리는 데는 보통 15분이 걸려요.", "It usually takes me fifteen minutes to dry my hair."],
    ["제가 주차할 곳을 찾는 데는 보통 한참 걸려요.", "It usually takes me a long time to find a parking spot."],
    ["수업이 끝나자마자 저는 아르바이트를 하러 가요.", "As soon as my class ends, I go to my part-time job."],
    ["알람이 울리자마자 저는 일어나서 이불을 개요.", "As soon as my alarm goes off, I get up and fold my blanket."],
    ["저는 매일 적어도 30분은 책을 읽으려고 해요.", "I try to read for at least thirty minutes every day."],
    ["저는 하룻밤에 적어도 일곱 시간은 자려고 해요.", "I try to sleep for at least seven hours a night."],
    ["늦잠을 자는 날에는 아침을 거르고 역까지 뛰어가요.", "On days when I oversleep, I skip breakfast and run to the station."],
    ["비가 오는 날에는 자전거를 타는 대신 버스를 타요.", "On days when it rains, I take the bus instead of riding my bike."],
  ],
  translate: [
    ["제가 가게 문을 열고 가장 먼저 하는 일은 음악을 트는 거예요.", "The first thing I do when I open my shop is turn on some music."],
    ["제가 직장까지 운전해서 가는 데는 보통 한 시간이 걸려요.", "It usually takes me an hour to drive to work."],
    ["점심을 다 먹자마자 저는 건물 주위를 한 바퀴 걸어요.", "As soon as I finish lunch, I take a walk around the building."],
    ["저는 하루에 적어도 물 여섯 잔을 마시려고 해요.", "I try to drink at least six glasses of water a day."],
    ["회의가 많은 날에는 책상에서 샌드위치를 먹어요.", "On days when I have a lot of meetings, I eat a sandwich at my desk."],
    ["제가 스트레스를 받을 때 가장 먼저 하는 일은 방을 청소하는 거예요.", "The first thing I do when I'm stressed is clean my room."],
    ["제가 월급을 받고 가장 먼저 하는 일은 집세를 내는 거예요.", "The first thing I do when I get paid is pay my rent."],
    ["제가 장을 보는 데는 보통 30분 정도 걸려요.", "It usually takes me about half an hour to do the grocery shopping."],
    ["월요일에는 제가 잠에서 완전히 깨는 데 보통 커피 두 잔이 필요해요.", "It usually takes me two cups of coffee to fully wake up on Mondays."],
    ["버스에 타자마자 저는 이어폰을 끼고 눈을 감아요.", "As soon as I get on the bus, I put on my earphones and close my eyes."],
    ["아기가 잠들자마자 저는 소파에 누워요.", "As soon as the baby falls asleep, I lie down on the sofa."],
    ["저는 적어도 한 달에 한 번은 화장실 대청소를 하려고 해요.", "I try to deep-clean the bathroom at least once a month."],
    ["저는 매일 밤 적어도 영어 단어 다섯 개를 외우려고 해요.", "I try to memorize at least five English words every night."],
    ["야간 근무를 하는 날에는 오후 두 시쯤까지 자요.", "On days when I work the night shift, I sleep until around two in the afternoon."],
    ["요리하고 싶지 않은 날에는 아래층에서 김밥을 사 와요.", "On days when I don't feel like cooking, I get some gimbap from downstairs."],
  ],
  listening: [
    ["제가 헬스장에 도착해서 가장 먼저 하는 일은 5분 동안 스트레칭을 하는 거예요.", "The first thing I do when I arrive at the gym is stretch for about five minutes."],
    ["운전하기에는 차가 너무 많아서 제가 집에 가는 데는 보통 한 시간이 넘게 걸려요.", "It usually takes me over an hour to get home because there's so much traffic."],
    ["우리가 저녁을 다 먹자마자 저는 개를 데리고 강가로 산책하러 가요.", "As soon as we finish dinner, I take the dog for a walk by the river."],
    ["저는 적어도 일주일에 세 번은 엘리베이터 대신 계단을 이용하려고 해요.", "I try to use the stairs instead of the elevator at least three times a week."],
    ["일찍 퇴근하는 날에는 도서관에 들러서 만화책을 몇 권 빌려요.", "On days when I leave work early, I stop by the library and borrow a few comic books."],
  ],
  conversation: [
    ["What do you do first thing in the morning?", "The first thing I do is drink a glass of warm water. Then I feed my two cats, because they start crying at the door if I'm even five minutes late."],
    ["How do you get to work or school?", "I take the subway and then walk for about ten minutes. It usually takes me fifty minutes in total, so I listen to a news podcast on the way."],
    ["What do you usually do right after dinner?", "As soon as we finish eating, my husband washes the dishes and I pack lunch for the next day. After that, we watch one episode of a drama together."],
    ["What's your routine at work like?", "I'm a dental assistant, so I start by cleaning the tools and checking the schedule. Mornings are pretty quiet, but as soon as schools finish, the waiting room fills up with kids."],
    ["How are your weekends different from your weekdays?", "On weekdays I'm always in a hurry, but on weekends I take everything slowly. I sleep until nine, make pancakes, and don't look at the clock until lunch."],
    ["How often do you clean your home?", "I try to vacuum at least every other day because my dog sheds a lot. I save the big jobs, like washing the windows, for the first Sunday of the month."],
    ["What do you do on days when you feel tired?", "On days when I'm really tired, I order food and take a long shower. I also put my phone in another room, because if I don't, I end up staying up late."],
    ["How long does it take you to get ready in the morning?", "It takes me only twenty minutes, because I choose my clothes the night before. My sister needs more than an hour, so I always use the bathroom first."],
    ["What is one good habit you're trying to keep?", "I'm trying to write down what I spend every day. I do it as soon as I get into bed, and it only takes a minute. I've already stopped buying so many snacks."],
    ["What do you usually do before you go to sleep?", "I check that the doors are locked and set two alarms. Then I read a few pages of a novel. I usually fall asleep before the end of the chapter, so it takes me months to finish a book."],
  ],
  speaking: [
    [
      "Tell me about your typical weekday. What do you do from the time you get up until you go to bed?",
      "I'm a high school science teacher, so my day starts early. The first thing I do when I wake up is take a quick shower, because I can't think before that. It usually takes me half an hour to get ready, and then I drive to school. I try to arrive at least twenty minutes before the first class so I can set up the lab. I teach four or five classes a day, and in between, I answer students' questions. As soon as school is over, I go to the teachers' room and check homework. I get home around six thirty and cook something simple with my wife. On days when I have after-school classes, I don't get home until nine, so I just eat at the school cafeteria. Before bed, I play the guitar for a little while. That short time makes me feel relaxed.",
    ],
    [
      "What do you usually do to take care of your home? Tell me about your cleaning or cooking routine in detail.",
      "I live by myself, so I have to do everything on my own. I try to clean at least a little every day because my studio gets messy fast. The first thing I do when I get home is put my bag and coat away. If I don't, they stay on the chair all week. Then I start the rice cooker and wash some vegetables. It usually takes me thirty minutes to make dinner, and I always cook enough for two meals. As soon as I finish eating, I do the dishes, because dirty dishes bother me. Saturday is my big cleaning day. I do the laundry, change the sheets and mop the floor while I listen to old pop songs. On days when I'm lazy, I only do the laundry and leave the rest for Sunday. It isn't fun, but I love how fresh my room smells afterward.",
    ],
  ],
  mistakes: [
    ["I usually take one hour to get to work by bus.", "It usually takes me one hour to get to work by bus.", "걸리는 시간은 I take가 아니라 It takes me + 시간 + to부정사로 말해요."],
    ["As soon as I will arrive home, I take a shower.", "As soon as I arrive home, I take a shower.", "as soon as가 이끄는 절에는 will을 쓰지 않고 현재형을 써요."],
    ["I go to home around seven every evening.", "I go home around seven every evening.", "home은 '집으로'라는 부사라서 앞에 to를 쓰지 않아요."],
    ["I try exercising at least three times in a week.", "I try to exercise at least three times a week.", "노력한다는 뜻은 try to예요. 횟수는 three times a week로 in 없이 말해요."],
    ["I always am tired on Monday mornings.", "I'm always tired on Monday mornings.", "빈도부사 always는 be동사 뒤에 와요."],
    ["After I wake up, I wash my face and brush my tooth.", "After I wake up, I wash my face and brush my teeth.", "이는 여러 개를 닦으므로 복수형 teeth를 써요."],
    ["Every mornings, I drink a glass of milk.", "Every morning, I drink a glass of milk.", "every 뒤에는 단수 명사를 써요."],
    ["In days when I'm busy, I skip lunch.", "On days when I'm busy, I skip lunch.", "날 앞에는 전치사 on을 써요."],
  ],
  challenge: {
    translate: [
      ["제가 휴가에서 돌아와서 가장 먼저 하는 일은 옷을 전부 세탁기에 넣는 거예요. 안 그러면 며칠 동안 미루거든요.", "The first thing I do when I get back from vacation is put all my clothes in the washing machine, or I'll put it off for days."],
      ["아침에 아이 둘을 준비시키는 데는 보통 한 시간이 넘게 걸려서, 저는 남편보다 먼저 일어나요.", "It usually takes me over an hour to get my two kids ready in the morning, so I wake up before my husband."],
      ["마지막 손님이 나가자마자 저는 문을 잠그고, 바닥을 쓸고, 그날 번 돈을 세요.", "As soon as the last customer leaves, I lock the door, sweep the floor, and count the money we made that day."],
      ["제 일은 하루 종일 앉아서 하는 거라서, 저는 적어도 한 시간에 한 번은 일어나서 움직이려고 해요.", "I sit all day at my job, so I try to get up and move around at least once an hour."],
      ["아내가 출장을 가는 날에는 제가 딸을 일찍 데리러 가고, 우리는 저녁으로 라면을 먹어요.", "On days when my wife is on a business trip, I pick up our daughter early, and we have ramen for dinner."],
    ],
    converse: [
      ["Tell me about your routine on your day off. What do you do first, how long do things take, and what do you do if the weather is bad?", "My day off is Wednesday, because I work at a hair salon. I sleep until ten, and the first thing I do is open all the windows. Then I go to the public bath near my house, and it usually takes me two hours because I love the sauna. In the afternoon, I meet my mom for lunch. On days when the weather is bad, I stay home and bake bread instead."],
      ["How has your daily routine changed in the last few years? What do you do now that you didn't do before, and do you like the change?", "Three years ago, I retired from the post office, so my days are completely different now. Before, I had to leave home at six thirty. Now I get up at the same time, but I go to my vegetable garden instead. I try to spend at least an hour there every morning. I missed my coworkers at first, but I like the change because I'm healthier."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "내 하루에서 걸리는 시간을 It usually takes me로 다섯 문장 말하기",
    "As soon as로 시작하는 문장 다섯 개를 현재형으로 쓰기",
    "평소와 다른 날 두 가지를 골라 On days when으로 설명하기",
  ],
};

export default lesson;
