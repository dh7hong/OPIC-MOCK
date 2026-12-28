import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Introducing yourself in detail",
  titleKo: "자세하게 자기소개하기",
  objective: "Introduce yourself in connected sentences, with your job, your habits and your personality.",
  objectiveKo: "하는 일, 습관, 성격을 자연스럽게 이어서 자세하게 자기소개를 한다.",
  grammarNote:
    "자기소개는 이름과 나이만 말하고 끝내기 쉬운데, 한 문장에 정보를 두 개씩 담으면 훨씬 풍성해져요. 예전에 시작해서 지금도 하고 있는 일은 I've been -ing for + 기간으로 말해요. 한국어로는 '3년째 일해요'처럼 현재형이라서 I work here for three years라고 하는 실수가 아주 흔해요. as 뒤의 직업에는 a나 an을 꼭 붙이고, When I'm not 뒤에는 -ing를 써요. 성격을 말할 때는 because로 이유나 예를 덧붙이세요. 이렇게 이유와 예가 붙은 문장이 IM3-IH로 올라가는 첫걸음이에요.",
  board: [
    {
      pattern: "I'm [...], and I've been [...]-ing for [...].",
      ko: "저는 치과 위생사이고, 같은 병원에서 6년째 일하고 있어요.",
      en: "I'm a dental hygienist, and I've been working at the same clinic for six years.",
    },
    {
      pattern: "I work as [...], so I usually [...].",
      ko: "저는 물류 회사에서 회계 담당자로 일해서, 보통 하루 종일 숫자를 봐요.",
      en: "I work as an accountant at a shipping company, so I usually look at numbers all day.",
    },
    {
      pattern: "One thing you should know about me is that [...].",
      ko: "저에 대해 알아 두셔야 할 한 가지는 제가 엄청난 아침형 인간이라는 거예요.",
      en: "One thing you should know about me is that I'm a huge morning person.",
    },
    {
      pattern: "When I'm not [...]-ing, I like to [...].",
      ko: "일하지 않을 때는 베란다에서 토마토를 키우는 걸 좋아해요.",
      en: "When I'm not working, I like to grow tomatoes on my balcony.",
    },
    {
      pattern: "I'd describe myself as [...] because [...].",
      ko: "저는 제 자신을 인내심이 많은 사람이라고 말하고 싶어요. 화를 거의 안 내거든요.",
      en: "I'd describe myself as patient because I almost never get angry.",
    },
  ],
  build: [
    "I'm a nurse.",
    "I'm a nurse, and I've been working at a children's hospital for four years.",
    "I'm a nurse, and I've been working at a children's hospital for four years, so I'm pretty good at making kids laugh when they're scared.",
  ],
  change: [
    ["저는 대학교 3학년이고, 2년째 경제학을 공부하고 있어요.", "I'm a junior in college, and I've been studying economics for two years."],
    ["저는 주부이고, 10년째 두 아이를 키우고 있어요.", "I'm a homemaker, and I've been raising two kids for ten years."],
    ["저는 여행 가이드로 일해서, 보통 주말을 밖에서 보내요.", "I work as a tour guide, so I usually spend my weekends outdoors."],
    ["저는 야간 경비원으로 일해서, 보통 해가 뜨면 자러 가요.", "I work as a night guard, so I usually go to bed at sunrise."],
    ["저에 대해 알아 두셔야 할 한 가지는 제가 길을 아주 쉽게 잃는다는 거예요.", "One thing you should know about me is that I get lost very easily."],
    ["저에 대해 알아 두셔야 할 한 가지는 제가 대가족에서 자랐다는 거예요.", "One thing you should know about me is that I grew up in a big family."],
    ["공부하지 않을 때는 룸메이트와 배드민턴 치는 걸 좋아해요.", "When I'm not studying, I like to play badminton with my roommate."],
    ["손주들을 돌보지 않을 때는 오래된 시계를 고치는 걸 좋아해요.", "When I'm not taking care of my grandchildren, I like to fix old clocks."],
    ["저는 제 자신을 호기심이 많은 사람이라고 말하고 싶어요. 항상 질문을 하거든요.", "I'd describe myself as curious because I'm always asking questions."],
    ["저는 제 자신을 조용한 사람이라고 말하고 싶어요. 말하는 것보다 듣는 걸 더 좋아하거든요.", "I'd describe myself as quiet because I prefer listening to talking."],
  ],
  translate: [
    ["저는 버스 기사이고, 15년째 같은 노선을 운전하고 있어요.", "I'm a bus driver, and I've been driving the same route for fifteen years."],
    ["저는 웹 디자이너로 일해서, 보통 집에서 노트북으로 모든 일을 해요.", "I work as a web designer, so I usually do everything on my laptop at home."],
    ["저에 대해 알아 두셔야 할 한 가지는 제가 매운 음식을 전혀 못 먹는다는 거예요.", "One thing you should know about me is that I can't eat spicy food at all."],
    ["가르치지 않을 때는 혼자 지역 박물관에 가는 걸 좋아해요.", "When I'm not teaching, I like to visit local museums by myself."],
    ["저는 제 자신을 꼼꼼한 사람이라고 말하고 싶어요. 매일 밤 다음 날 계획을 세우거든요.", "I'd describe myself as organized because I plan the next day every night."],
    ["저는 은퇴한 우체부이고, 3년째 그림을 배우고 있어요.", "I'm a retired mail carrier, and I've been learning to paint for three years."],
    ["저는 신입 사원이고, 석 달째 부모님과 떨어져 살고 있어요.", "I'm a new employee, and I've been living away from my parents for three months."],
    ["저는 약사로 일해서, 보통 연세 드신 분들과 이야기를 많이 해요.", "I work as a pharmacist, so I usually talk with a lot of older people."],
    ["저는 제과점에서 제빵사로 일해서, 보통 하루를 새벽 4시에 시작해요.", "I work as a baker in a pastry shop, so I usually start my day at 4 a.m."],
    ["저에 대해 알아 두셔야 할 한 가지는 제가 계획이 바뀌는 걸 싫어한다는 거예요.", "One thing you should know about me is that I hate it when plans change."],
    ["저에 대해 알아 두셔야 할 한 가지는 제가 고등학교 때까지 부산에서 살았다는 거예요.", "One thing you should know about me is that I lived in Busan until high school."],
    ["집안일을 하지 않을 때는 추리 소설 읽는 걸 좋아해요.", "When I'm not doing housework, I like to read mystery novels."],
    ["출장을 다니지 않을 때는 딸과 보드게임 하는 걸 좋아해요.", "When I'm not traveling for work, I like to play board games with my daughter."],
    ["저는 제 자신을 사교적인 사람이라고 말하고 싶어요. 새로운 사람을 만나는 걸 즐기거든요.", "I'd describe myself as outgoing because I enjoy meeting new people."],
    ["저는 제 자신을 고집이 센 사람이라고 말하고 싶어요. 마음을 거의 안 바꾸거든요.", "I'd describe myself as stubborn because I hardly ever change my mind."],
  ],
  listening: [
    ["저는 유치원 교사이고, 5년째 네 살짜리 아이들을 가르치고 있어요.", "I'm a kindergarten teacher, and I've been teaching four-year-olds for five years."],
    ["저는 병원에서 통역사로 일해서, 보통 외국인 환자들이 의사와 이야기하는 걸 도와요.", "I work as an interpreter at a hospital, so I usually help foreign patients talk to their doctors."],
    ["저에 대해 알아 두셔야 할 한 가지는 제가 집에 새 세 마리를 키운다는 거예요.", "One thing you should know about me is that I have three birds at home."],
    ["가게를 보지 않을 때는 동네 합창단에서 노래하는 걸 좋아해요.", "When I'm not running my shop, I like to sing in a neighborhood choir."],
    ["저는 제 자신을 긍정적인 사람이라고 말하고 싶어요. 항상 좋은 면을 보려고 하거든요.", "I'd describe myself as positive because I always try to see the good side of things."],
  ],
  conversation: [
    ["Could you tell me a little about yourself?", "Sure. My name is Jihoon, and I'm an electrician in Daejeon. I've been doing this job for about eight years, and I like it because every day is a little different."],
    ["What do you do for a living, and what is a normal day like?", "I work as a bank teller, so I usually talk to more than fifty customers a day. Mornings are the busiest time because many older customers come in as soon as we open."],
    ["Are you a student? What are you studying?", "Yes, I'm a senior in college, and I'm studying computer science. I chose it because I loved making simple games in middle school, but now it's a lot harder than I expected."],
    ["What do you like to do when you have some free time?", "When I'm not working, I like to ride my bike along the stream near my house. It clears my head, and I sometimes stop for a snack on the way back."],
    ["How would you describe your personality to a stranger?", "I'd describe myself as calm because I don't panic easily. My coworkers often come to me when there's a problem, and I enjoy helping them find an answer."],
    ["Tell me about your family and who you live with.", "I live with my husband and our twin boys, who just started elementary school. The house is always noisy, but I'd feel lonely if it were too quiet."],
    ["What is something interesting about you that most people don't know?", "One thing you should know about me is that I can do magic tricks. I learned them from my uncle when I was ten, and I still do them at family parties."],
    ["How long have you been learning English, and why did you start?", "I've been learning English seriously for about a year. I started because my company opened an office in Vietnam, and we write to each other in English every day."],
    ["What did you do before you retired, and how do you spend your days now?", "I worked for a railway company for thirty years before I retired. Now I'm learning the harmonica at a community center, and I walk my neighbor's dog in the afternoon."],
    ["What are you good at, and what are you not so good at?", "I'm good at cooking because I've been making dinner for my family since I got married. However, I'm terrible at remembering names, so I write them down in my phone."],
  ],
  speaking: [
    [
      "Let's start the interview now. Please tell me about yourself in as much detail as you can.",
      "Hi, my name is Sujin, and I'm thirty-four years old. I live in Incheon with my husband and our five-year-old daughter. I work as a buyer for a children's clothing company, so I usually visit factories and check samples. I've been working there for seven years, and I still enjoy it because I get to see new designs before anyone else. When I'm not working, I like to sew small things, like bags and doll clothes. Last month, I made my daughter a yellow raincoat, and she wore it even on sunny days. I'd describe myself as creative because I'm always making something. One thing you should know about me is that I get nervous when I speak English, but I'm practicing every day, so I hope I can do well today.",
    ],
    [
      "Tell me about your job or your studies. What do you do every day, how long have you been doing it, and what do you like about it?",
      "I'm a graduate student, and I've been studying food science for a year and a half. I also work as a research assistant, so I usually spend my mornings in the lab. We're trying to make bread that stays soft for a long time. It sounds easy, but it's actually difficult because small changes in temperature can ruin everything. In the afternoon, I take classes or write reports. What I like most is that I can eat some of our tests! Last week, we baked twelve different kinds of bread in one day, and I took a few of them home to my parents. My mother liked the one with rice flour best. I'm often tired, but I'm happy because I'm learning something useful every day.",
    ],
  ],
  mistakes: [
    ["I work at this company for five years.", "I've been working at this company for five years.", "과거에 시작해서 지금도 계속하는 일은 현재형이 아니라 I've been -ing로 말해요."],
    ["I work as nurse at a small hospital.", "I work as a nurse at a small hospital.", "직업 이름은 셀 수 있는 명사라서 앞에 a나 an이 필요해요."],
    ["I've been living in Suwon since three years.", "I've been living in Suwon for three years.", "기간의 길이 앞에는 for를 써요. since는 시작한 시점 앞에 써요."],
    ["My family members are four.", "There are four people in my family.", "가족 수는 There are ... in my family로 말해야 자연스러워요."],
    ["My job is a teacher at a middle school.", "I'm a teacher at a middle school.", "직업(job)이 곧 사람(teacher)은 아니에요. I'm a teacher처럼 나를 주어로 말해요."],
    ["When I'm not work, I like to bake cookies.", "When I'm not working, I like to bake cookies.", "I'm 뒤에는 동사원형이 올 수 없어요. '일하고 있지 않을 때'는 I'm not working이에요."],
    ["I majored English literature at a university in Seoul.", "I majored in English literature at a university in Seoul.", "'~을 전공하다'는 major in이에요. in을 빼면 안 돼요."],
    ["My son is seven years, and he's very active.", "My son is seven years old, and he's very active.", "나이를 말할 때 years만 쓰고 끝내면 안 돼요. seven years old 또는 그냥 seven이라고 해요."],
  ],
  challenge: {
    translate: [
      ["저는 미용사이고, 9년째 머리를 자르고 있는데, 아직도 새 손님이 오시면 조금 긴장돼요.", "I'm a hairdresser, and I've been cutting hair for nine years, but I still get a little nervous with new customers."],
      ["저는 공항에서 정비사로 일해서, 보통 다른 사람들이 잠들어 있는 밤에 비행기를 점검해요.", "I work as a mechanic at an airport, so I usually check planes at night while other people are sleeping."],
      ["저에 대해 알아 두셔야 할 한 가지는 제가 수줍어 보이지만 친해지면 말이 많다는 거예요.", "One thing you should know about me is that I look shy, but I talk a lot once I get to know someone."],
      ["아이들을 학교에 데려다주지 않을 때는 부엌에 앉아서 라디오 듣는 걸 좋아해요.", "When I'm not driving my kids to school, I like to sit in the kitchen and listen to the radio."],
      ["저는 제 자신을 모험심이 강한 사람이라고 말하고 싶어요. 쉰 살에 직장을 그만두고 작은 농장을 시작했거든요.", "I'd describe myself as adventurous because I quit my job at fifty and started a small farm."],
    ],
    converse: [
      ["Tell me what you do, how you chose that job or field, and what you'd like to do in the future.", "I'm a physical therapist, and I've been working with injured athletes for three years. I chose this field because I hurt my knee playing soccer in high school, and a kind therapist helped me walk again. In the future, I'd like to open my own clinic in my hometown because there isn't one there yet."],
      ["How would your friends describe you, and do you agree with them? Give me an example.", "My friends would say that I'm careful, and I think they're right. For example, when we went camping last fall, I brought two flashlights, extra batteries and a first-aid kit. They laughed at me at first, but one of them cut his finger, so everyone was glad I had it. I'd also describe myself as a bit slow because I need time to make decisions."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고 다시 들어 보기",
    "I've been -ing for를 써서 내가 계속해 온 일 다섯 가지 말하기",
    "내 성격을 나타내는 형용사 세 개를 고르고 각각 because로 이유 붙이기",
    "E01~E08의 맞는 문장을 소리 내어 세 번씩 읽기",
  ],
};

export default lesson;
