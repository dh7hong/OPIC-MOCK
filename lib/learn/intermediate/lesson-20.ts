import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Exercise and free time",
  titleKo: "운동과 여가",
  objective: "Explain how you started a hobby or exercise, how it helps you, and how you've improved.",
  objectiveKo: "운동이나 취미를 시작한 계기, 도움이 되는 점, 나아진 점을 설명한다.",
  grammarNote:
    "취미나 운동 질문에는 시작한 계기(I started ...-ing because ...), 효과(It helps me ... after ...), 발전(I've gotten better at ...-ing), 바뀐 습관(Instead of ...-ing, I ...), 꾸준함(I do it even if ...)을 차례로 말해 보세요. help me 뒤에는 동사원형이 오고, at과 of는 전치사라서 뒤에 -ing가 와요. even if는 '~하더라도'라는 가정이고, even though는 '실제로 ~인데도'라서 섞어 쓰지 않도록 주의하세요. 과거의 계기와 현재의 습관, 그 사이의 변화를 한 답변에 담으면 시제를 다양하게 보여 줄 수 있어서 IM3-IH를 받는 데 유리해요.",
  board: [
    {
      pattern: "I started [...]-ing because [...].",
      ko: "허리가 계속 아파서 수영을 시작했어요.",
      en: "I started swimming because my back kept hurting.",
    },
    {
      pattern: "It helps me [...] after [...].",
      ko: "그건 긴 회의가 끝난 뒤에 머리를 식히는 데 도움이 돼요.",
      en: "It helps me clear my head after a long meeting.",
    },
    {
      pattern: "I've gotten better at [...]-ing.",
      ko: "저는 물속에서 숨을 참는 걸 더 잘하게 됐어요.",
      en: "I've gotten better at holding my breath underwater.",
    },
    {
      pattern: "Instead of [...]-ing, I [...].",
      ko: "엘리베이터를 타는 대신 저는 9층까지 걸어 올라가요.",
      en: "Instead of taking the elevator, I walk up to the ninth floor.",
    },
    {
      pattern: "I do it even if [...].",
      ko: "저는 십 분밖에 없더라도 그걸 해요.",
      en: "I do it even if I only have ten minutes.",
    },
  ],
  build: [
    "I started jogging last spring.",
    "I started jogging last spring because my doctor told me to move more.",
    "I started jogging last spring because my doctor told me to move more, and now I do it even if it's raining a little.",
  ],
  change: [
    ["주말에 심심해서 그림을 그리기 시작했어요.", "I started painting because I was bored on weekends."],
    ["제 룸메이트가 동호회에 같이 들자고 해서 클라이밍을 시작했어요.", "I started climbing because my roommate invited me to join a club."],
    ["그건 시끄러운 교실에서 하루를 보낸 뒤에 긴장을 푸는 데 도움이 돼요.", "It helps me relax after a day in a noisy classroom."],
    ["그건 야간 근무 뒤에 더 잘 자는 데 도움이 돼요.", "It helps me sleep better after a night shift."],
    ["저는 공을 똑바로 치는 걸 더 잘하게 됐어요.", "I've gotten better at hitting the ball straight."],
    ["저는 긴장하지 않고 다른 사람들 앞에서 춤추는 걸 더 잘하게 됐어요.", "I've gotten better at dancing in front of people without getting nervous."],
    ["헬스장에 가는 대신 저는 거실에서 운동해요.", "Instead of going to the gym, I work out in my living room."],
    ["점심시간에 낮잠을 자는 대신 저는 건물 주위를 산책해요.", "Instead of taking a nap at lunchtime, I walk around the building."],
    ["저는 밖이 얼어붙을 듯이 추워도 그걸 해요.", "I do it even if it's freezing outside."],
    ["저는 아무도 함께해 주지 않아도 그걸 해요.", "I do it even if nobody wants to join me."],
  ],
  translate: [
    ["새로운 사람들을 만나고 싶어서 배드민턴을 치기 시작했어요.", "I started playing badminton because I wanted to meet new people."],
    ["그건 고객들과 이야기한 뒤에 진정하는 데 도움이 돼요.", "It helps me calm down after talking with customers."],
    ["저는 균형을 잡는 걸 더 잘하게 됐어요.", "I've gotten better at keeping my balance."],
    ["소파에 누워 있는 대신 저는 아이들과 공원에서 자전거를 타요.", "Instead of lying on the couch, I ride bikes with my kids in the park."],
    ["저는 피곤하더라도 그걸 해요.", "I do it even if I'm tired."],
    ["제 옷이 너무 꽉 끼어서 줄넘기를 시작했어요.", "I started jumping rope because my clothes were too tight."],
    ["은퇴한 뒤에 시간이 너무 많아서 채소를 기르기 시작했어요.", "I started growing vegetables because I had too much time after I retired."],
    ["그건 하루 종일 책상에 앉아 있은 뒤에 어깨를 푸는 데 도움이 돼요.", "It helps me loosen my shoulders after sitting at a desk all day."],
    ["그건 남편과 다툰 뒤에 기분이 나아지는 데 도움이 돼요.", "It helps me feel better after an argument with my husband."],
    ["저는 악보를 읽는 걸 더 잘하게 됐지만, 아직도 천천히 연주해요.", "I've gotten better at reading music, but I still play slowly."],
    ["매주 연습하기 때문에 저는 서브를 넣는 걸 더 잘하게 됐어요.", "I've gotten better at serving because I practice every week."],
    ["주말에 쇼핑몰에 가는 대신 저는 동네 도서관에서 책을 읽어요.", "Instead of going to the mall on weekends, I read at the local library."],
    ["자기 전에 휴대폰을 보는 대신 저는 십오 분 동안 스트레칭을 해요.", "Instead of looking at my phone before bed, I stretch for fifteen minutes."],
    ["보통 토요일 아침마다 뛰는데, 늦게 잤더라도 그걸 해요.", "I usually run on Saturday mornings, and I do it even if I went to bed late."],
    ["저는 출장 중이더라도 그걸 해요.", "I do it even if I'm away on a business trip."],
  ],
  listening: [
    ["회사 계단에서 숨이 차서 매일 아침 달리기를 시작했어요.", "I started running every morning because I was out of breath on the stairs at work."],
    ["그건 하루 종일 두 아이를 돌본 뒤에 잠시 조용한 시간을 갖는 데 도움이 돼요.", "It helps me get some quiet time after I've looked after two kids all day."],
    ["저는 사진 찍는 걸 더 잘하게 됐고, 지난달에는 작은 상도 받았어요.", "I've gotten better at taking pictures, and last month I even won a small prize."],
    ["비싼 헬스장에 돈을 내는 대신 저는 강가에 있는 무료 운동 기구를 써요.", "Instead of paying for an expensive gym, I use the free exercise machines by the river."],
    ["저는 매일 명상을 하는데, 집이 시끄럽더라도 그걸 해요.", "I meditate every day, and I do it even if the house is noisy."],
  ],
  conversation: [
    ["What kind of exercise do you do, and why did you start?", "I do Pilates twice a week. I started doing it because I had bad neck pain from looking at a screen all day. It was painful at first, but now my neck feels much better."],
    ["How does exercise help you in your daily life?", "It helps me forget about work after a stressful day. I play table tennis for an hour, and I can't think about anything except the ball. I also sleep much more deeply on those nights."],
    ["Is there anything you've gotten better at recently?", "I've gotten better at swimming, especially the backstroke. Six months ago, I swallowed water all the time. Now I can swim four laps without stopping, so I'm pretty proud of myself."],
    ["Have you changed anything about how you spend your free time?", "Yes, I have. Instead of playing games on my phone every night, I build model ships. It takes a lot of patience, but it's exciting to see a ship come together piece by piece."],
    ["Do you ever skip your workout?", "Not very often. I do yoga every morning, and I do it even if I have only five minutes. If I skip one day, it's too easy to skip the whole week."],
    ["Do you like exercising alone or with other people?", "I like exercising with other people because they push me. I'm in a hiking club with twelve members, and if I don't show up, somebody calls me. So I almost never stay home."],
    ["Tell me about a sport you played when you were a child.", "I played baseball with the kids on my street every day after school. We didn't have real bases, so we used our school bags. One day, I broke a neighbor's window, and we all ran away."],
    ["What do you do when the weather is too bad to go out?", "When it's pouring, I stay home and do puzzles with my wife. We're working on a thousand-piece map of the world right now. We've finished Africa, but the ocean is really hard."],
    ["Have you ever gotten hurt while you were exercising?", "Yes, I hurt my ankle last fall while I was playing basketball. I jumped for the ball and landed on someone's foot. I couldn't play for six weeks, so now I always warm up properly."],
    ["Is there a hobby you'd like to try in the future?", "I'd like to try surfing because my cousin has a small surf shop in Yangyang. I'm a little scared of big waves, but he said beginners stay close to the beach. I'm hoping to go next July."],
  ],
  speaking: [
    [
      "Tell me about an exercise or a hobby you enjoy. When and why did you start, and how has it changed you?",
      "I'd like to talk about swimming, which I do three times a week. I started swimming because my doctor told me my knees were getting weak and running was bad for them. That was about a year and a half ago. At first, it was embarrassing because I was the only beginner in the class, and an eight-year-old girl was faster than me. But I kept going, and I've gotten better at breathing and turning. Now I can swim for thirty minutes without a break. It also helps me relax after a busy day at the pharmacy where I work. Instead of watching TV and eating snacks at night, I go to the pool and then go straight to bed. I do it even if I'm tired, because I always feel lighter afterward. I'd say it's the best habit I have.",
    ],
    [
      "What did you do last weekend in your free time? Tell me about it from beginning to end.",
      "Last weekend was quiet, but I really enjoyed it. On Saturday morning, I went to a pottery class near Suwon Station with my older sister. I started taking the class because she gave it to me as a birthday present. We made soup bowls, and mine came out a little crooked, but the teacher said it had character. I've gotten better at using the wheel, although my hands still shake. After class, we had noodles for lunch and walked around the old fortress. On Sunday, instead of sleeping in, I got up at seven and cleaned out my closet. Then I read a detective novel on the balcony until it got dark. I didn't do anything special, but it helped me feel ready for Monday. I'm planning to give the crooked bowl to my sister.",
    ],
  ],
  mistakes: [
    ["I'm good at to play tennis.", "I'm good at playing tennis.", "at은 전치사라서 뒤에 -ing 형태가 와요."],
    ["Instead of take the bus, I walk to work.", "Instead of taking the bus, I walk to work.", "instead of 뒤에는 동사원형이 아니라 -ing 형태가 와요."],
    ["It helps me sleeping well at night.", "It helps me sleep well at night.", "help + 사람 뒤에는 -ing가 아니라 동사원형을 써요."],
    ["I play yoga every Tuesday evening.", "I do yoga every Tuesday evening.", "play는 공을 쓰는 운동이나 시합에 써요. 요가는 do yoga라고 해요."],
    ["I go to swimming three times a week.", "I go swimming three times a week.", "go 뒤에 운동의 -ing가 바로 올 때는 to를 쓰지 않아요."],
    ["I've gotten more better at cooking.", "I've gotten better at cooking.", "better가 이미 비교급이라서 more를 또 붙이지 않아요."],
    ["I exercise two times in a week.", "I exercise two times a week.", "'일주일에 두 번'은 in 없이 two times a week라고 해요."],
    ["I started to running because of my health.", "I started running because of my health.", "start 뒤에는 running이나 to run을 써요. 둘을 섞은 to running은 틀려요."],
  ],
  challenge: {
    translate: [
      ["의사가 제 혈압이 높다고 말해서 매일 저녁 식사 후에 걷기 시작했는데, 지금은 그게 하루 중 가장 좋은 시간이에요.", "I started walking after dinner every day because my doctor said my blood pressure was high, and now it's my favorite part of the day."],
      ["드럼을 치는 건 집에서 조금 시끄럽지만, 회사에서 짜증 나는 하루를 보낸 뒤에 스트레스를 푸는 데 도움이 돼요.", "Playing the drums is a little loud at home, but it helps me get rid of stress after an annoying day at work."],
      ["저는 매달 한 번씩 스페인어로 이야기하는 모임에 나가기 때문에 낯선 사람들과 대화하는 걸 더 잘하게 됐어요.", "I've gotten better at talking to strangers because I go to a Spanish conversation group once a month."],
      ["여름휴가 동안 해외로 가는 대신, 저는 집에 머물면서 오래된 자전거를 고치는 법을 배웠어요.", "Instead of going abroad during my summer vacation, I stayed home and learned how to fix old bicycles."],
      ["저는 매일 밤 일기를 쓰는데, 너무 졸려서 눈을 거의 뜰 수 없더라도 그걸 해요.", "I write in my diary every night, and I do it even if I'm so sleepy that I can barely keep my eyes open."],
    ],
    converse: [
      ["How did you spend your free time as a student, and how do you spend it now? What's the biggest difference?", "When I was a student, I spent most of my free time at a comic book café with my classmates. We stayed there for hours because it was cheap. Now I have twin boys, so I only get an hour or two on Sunday. Instead of reading comics, I go fishing at a small lake by myself. The biggest difference is that I used to look for noise, but now I look for quiet."],
      ["What's popular as an exercise in your country now? Why do people like it, and have you tried it?", "Running in groups is really popular in Korea these days. People meet at night, run through the city together, and take pictures afterward. I think they like it because it's free and they can make friends. I tried it once in October with a coworker. I was the slowest person, but everyone waited for me, so I'm going to join them again."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "지금 하는 운동이나 취미의 계기를 I started ...-ing because로 세 가지 말하기",
    "Instead of ...-ing를 써서 바꾸고 싶은 습관 다섯 문장 쓰고 소리 내어 읽기",
    "지난 주말에 한 일을 시간 순서대로 일곱 문장으로 녹음하기",
  ],
};

export default lesson;
