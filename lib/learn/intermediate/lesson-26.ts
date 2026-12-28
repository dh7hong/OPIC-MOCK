import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Health and recycling",
  titleKo: "건강과 분리배출",
  objective: "Explain recycling rules and health habits, including what is allowed, what happens and what is difficult.",
  objectiveKo: "분리배출 규칙과 건강 습관을 설명하면서, 되는 것과 안 되는 것, 결과와 어려운 점까지 말한다.",
  grammarNote:
    "규칙은 We have to(해야 해요)와 We're not allowed to(하면 안 돼요)로 짝을 지어 말하면 편해요. don't have to는 '하면 안 된다'가 아니라 '안 해도 된다'는 뜻이니 꼭 구별하세요. 요즘 노력 중인 습관은 I try보다 I've been trying to ... more가 자연스럽고, 결과는 If I don't + 현재형으로 말해요. 이때 if 절에 will을 넣는 실수가 많아요. 마지막에 It's good for ..., but it's hard to ...로 장점과 어려움을 함께 말하면 단순한 사실 나열을 넘어 의견이 담긴 IM3-IH 답변이 돼요.",
  board: [
    {
      pattern: "We have to [...] every [...].",
      ko: "우리는 매주 화요일 밤에 재활용품을 내놓아야 해요.",
      en: "We have to take out the recycling every Tuesday night.",
    },
    {
      pattern: "We're not allowed to [...].",
      ko: "우리는 음식물 쓰레기를 일반 쓰레기와 섞으면 안 돼요.",
      en: "We're not allowed to mix food waste with regular trash.",
    },
    {
      pattern: "I've been trying to [...] more.",
      ko: "저는 요즘 밥을 더 자주 직접 해 먹으려고 노력하고 있어요.",
      en: "I've been trying to cook for myself more.",
    },
    {
      pattern: "If I don't [...], I [...].",
      ko: "저는 충분히 자지 않으면 두통이 생겨요.",
      en: "If I don't get enough sleep, I get a headache.",
    },
    {
      pattern: "It's good for [...], but it's hard to [...].",
      ko: "그건 환경에 좋지만, 매일 하기는 힘들어요.",
      en: "It's good for the environment, but it's hard to do every day.",
    },
  ],
  build: [
    "We have to separate our trash.",
    "We have to separate our trash every weekend, and we're not allowed to leave it in the hallway.",
    "We have to separate our trash every weekend, and we're not allowed to leave it in the hallway, so my husband and I take turns carrying it downstairs.",
  ],
  change: [
    ["우리는 매주 일요일 저녁에 상자를 납작하게 접어야 해요.", "We have to flatten our boxes every Sunday evening."],
    ["저희 회사에서는 매년 건강 검진을 받아야 해요.", "We have to get a health checkup every year at my company."],
    ["우리는 낮에 쓰레기를 내놓으면 안 돼요.", "We're not allowed to put our trash outside during the day."],
    ["우리는 병원 복도에서 뭘 먹으면 안 돼요.", "We're not allowed to eat in the hospital hallway."],
    ["저는 요즘 퇴근 후에 스트레칭을 더 많이 하려고 노력하고 있어요.", "I've been trying to stretch more after work."],
    ["저는 요즘 종이컵 대신 텀블러를 더 많이 쓰려고 노력하고 있어요.", "I've been trying to use my tumbler more instead of paper cups."],
    ["저는 아침을 먹지 않으면 오전 11시쯤 짜증이 나요.", "If I don't eat breakfast, I get cranky around eleven."],
    ["저는 병을 먼저 헹구지 않으면 부엌에 초파리가 생겨요.", "If I don't rinse the bottles first, I get fruit flies in the kitchen."],
    ["계단을 오르는 건 심장에 좋지만, 아침에 시작하기는 힘들어요.", "Climbing stairs is good for your heart, but it's hard to start in the morning."],
    ["브로콜리는 저희 아이들에게 좋지만, 아이들이 먹게 하기는 힘들어요.", "Broccoli is good for my kids, but it's hard to get them to eat it."],
  ],
  translate: [
    ["우리는 매주 목요일 아침 7시 전에 유리병을 내놓아야 해요.", "We have to put out glass bottles every Thursday before seven in the morning."],
    ["우리는 아파트 베란다에서 담배를 피우면 안 돼요.", "We're not allowed to smoke on our apartment balconies."],
    ["저는 요즘 주말에 더 많이 쉬려고 노력하고 있어요.", "I've been trying to rest more on weekends."],
    ["저는 그 약을 식사와 함께 먹지 않으면 배가 아파요.", "If I don't take the medicine with food, I get a stomachache."],
    ["그건 허리에 좋지만, 10분 이상 하기는 힘들어요.", "It's good for my back, but it's hard to do for more than ten minutes."],
    ["우리는 매달 필터를 갈아야 해요. 안 그러면 공기가 나빠지거든요.", "We have to change the filter every month, or the air gets bad."],
    ["우리는 매일 오후에 교실 창문을 열어야 해요.", "We have to open the classroom windows every afternoon."],
    ["우리는 부서진 우산을 플라스틱 통에 넣으면 안 돼요.", "We're not allowed to put broken umbrellas in the plastic bin."],
    ["우리는 스티커를 사지 않고 낡은 가구를 버리면 안 돼요.", "We're not allowed to throw away old furniture without buying a sticker."],
    ["저는 요즘 집에서 더 자주 먹으려고 노력하고 있어요. 식당 음식이 너무 짜거든요.", "I've been trying to eat at home more because restaurant food is so salty."],
    ["저희 엄마는 요즘 걷기를 더 많이 하려고 노력하고 계세요. 무릎이 약하거든요.", "My mom's been trying to walk more because her knees are weak."],
    ["저는 선크림을 바르지 않으면 얼굴이 아주 빨리 타요.", "If I don't wear sunscreen, I get sunburned very quickly."],
    ["저는 냉장고에 메모를 붙여 두지 않으면 비타민 먹는 걸 잊어버려요.", "If I don't leave a note on the fridge, I forget to take my vitamins."],
    ["늦게 먹지 않는 건 소화에 좋지만, 치킨을 거절하기는 힘들어요.", "Not eating late is good for your digestion, but it's hard to say no to fried chicken."],
    ["장바구니를 가져가는 건 지구에 좋지만, 매번 기억하기는 힘들어요.", "Bringing a shopping bag is good for the planet, but it's hard to remember every time."],
  ],
  listening: [
    ["우리는 매일 밤 음식물 쓰레기를 버려야 하는데, 여름에는 냄새가 심하기 때문이에요.", "We have to throw out our food waste every night because it smells terrible in summer."],
    ["우리는 피자 상자가 기름으로 덮여 있으면 재활용하면 안 돼요.", "We're not allowed to recycle pizza boxes if they're covered with oil."],
    ["저는 혈압이 조금 높아서 요즘 운동을 더 많이 하려고 노력하고 있어요.", "My blood pressure is a little high, so I've been trying to exercise more."],
    ["저는 한 시간마다 책상에서 일어나지 않으면 어깨가 정말 뻣뻣해져요.", "If I don't get up from my desk every hour, I get really stiff shoulders."],
    ["찬물 샤워는 피부에 좋지만, 겨울에 하기는 힘들어요.", "A cold shower is good for your skin, but it's hard to take one in winter."],
  ],
  conversation: [
    ["How does recycling work in your building?", "We have to separate paper, plastic, cans and glass every Wednesday. There are big bags in the parking lot, and a security guard helps people who aren't sure where things go."],
    ["Is there a recycling rule that you find annoying?", "Yes, we're not allowed to throw away bottles with labels on them. I understand the reason, but some labels are really hard to peel off, and I sometimes hurt my fingernails."],
    ["What do you do to stay healthy these days?", "I've been trying to walk more, so I get off the bus two stops early. It only adds fifteen minutes, but I sleep much better than before."],
    ["What happens if you don't exercise for a while?", "If I don't exercise for a week, I feel tired and my back starts to hurt. That's because I'm a web designer, and I sit in front of a screen all day."],
    ["Is there a healthy food that you don't enjoy?", "I don't enjoy raw carrots at all. They're good for my eyes, but it's hard to eat them because they're so boring. I usually put them in soup so I can't taste them."],
    ["When was the last time you felt sick?", "I had a bad cold about three weeks ago. I had a fever for two days, so I stayed home, drank warm tea and slept almost all day. My sister brought me some rice porridge."],
    ["Who does the recycling in your family?", "My teenage son usually does it because that's his job on weekends. If he doesn't do it, he doesn't get his allowance, so he almost never forgets."],
    ["What do you do with clothes you don't wear anymore?", "I put them in the green donation box near my building. If something is still in good shape, I give it to my cousin, who's about the same size as me."],
    ["Have you ever made a mistake with recycling?", "Yes, once I put a broken mirror in the glass bin. My neighbor saw it and told me that mirrors go in a special bag. I was embarrassed, but I was glad she told me."],
    ["What do you do when you can't sleep well?", "When I can't sleep, I read a boring book with a small light on. I don't look at my phone because it wakes me up even more. After ten pages or so, my eyes start to close."],
  ],
  speaking: [
    [
      "Tell me how people recycle in your country. What do they have to do, and what are the rules?",
      "In Korea, almost everyone recycles at home because it's a rule. I live in an apartment building, and we have to take our recycling downstairs every Monday evening. There are separate bags for paper, cans, glass, hard plastic and plastic bags. Before we go down, we wash the containers and take off the labels. If I don't do that, I feel bad, because someone else has to clean them. We also have a special bin for food waste. You tap your card on it, and it weighs your trash, so you pay for what you throw away. We're not allowed to put things like bones or eggshells in it, and that confused me a lot at first. It's good for the environment, but it's hard to do when you're busy. Still, I'm used to it now, and it only takes me about ten minutes.",
    ],
    [
      "Tell me about a time when you decided to change a habit for your health. Why did you do it, and how did it go?",
      "Two years ago, I had a health checkup, and the doctor told me that I was drinking too much coffee. I was having five cups a day, because I worked at a call center and I was always tired. I decided to drink only one cup in the morning. The first week was awful. I had headaches, and I almost fell asleep in a meeting. So I started drinking barley tea in the afternoon, and I went for short walks with a coworker after lunch. After about a month, I felt much better, and I could finally sleep through the night. Since then, I've been trying to take care of myself more. If I don't sleep well, I still want a second cup, but I usually say no. Changing a habit is hard, but it was worth it.",
    ],
  ],
  mistakes: [
    ["We don't have to put batteries in the regular trash because it's dangerous.", "We're not allowed to put batteries in the regular trash because it's dangerous.", "don't have to는 '안 해도 된다'는 뜻이에요. 금지된 일은 not allowed to로 말해요."],
    ["We are not allowed park in front of the recycling area.", "We are not allowed to park in front of the recycling area.", "allowed 뒤에 동사가 오면 to가 꼭 필요해요."],
    ["If I will not drink water, I get dizzy.", "If I don't drink water, I get dizzy.", "늘 일어나는 일을 말할 때 if 절에는 will이 아니라 현재형을 써요."],
    ["We have to separate our trashes on Friday.", "We have to separate our trash on Friday.", "trash는 셀 수 없는 명사라서 -es를 붙이지 않아요."],
    ["I've been trying to drinking less soda.", "I've been trying to drink less soda.", "'~하려고 노력하다'는 try to + 동사원형이라서 drinking이 아니라 drink를 써요."],
    ["Swimming is good to your joints.", "Swimming is good for your joints.", "'~에 좋다'는 good for라고 해요."],
    ["I caught a cold, so I ate some medicine.", "I caught a cold, so I took some medicine.", "약은 eat이 아니라 take를 써요."],
    ["I feel very health these days because I swim.", "I feel very healthy these days because I swim.", "health는 '건강'이라는 명사예요. '건강한'은 형용사 healthy를 써요."],
  ],
  challenge: {
    translate: [
      ["우리는 매년 봄에 안 쓰는 물건을 정리해야 하는데, 저희 부모님이 아무것도 버리려고 하지 않으시기 때문이에요.", "We have to clean out things we don't use every spring because my parents never want to throw anything away."],
      ["우리는 도서관에 음료를 가지고 들어가면 안 되지만, 뚜껑이 있는 물병은 괜찮아요.", "We're not allowed to bring drinks into the library, but a water bottle with a lid is okay."],
      ["오래 앉아 있는 게 심장에 안 좋다고 의사가 경고한 이후로, 저는 요즘 낮에 더 많이 움직이려고 노력하고 있어요.", "I've been trying to move more during the day since my doctor warned me that sitting for a long time is bad for my heart."],
      ["저는 일요일에 도시락을 미리 준비하지 않으면 일주일 내내 편의점에서 점심을 사 먹게 돼요.", "If I don't prepare my lunches on Sunday, I end up buying lunch at a convenience store all week."],
      ["밤 근무 후에 아침 햇볕을 쬐는 건 기분에 좋지만, 바로 잠들기는 힘들어요.", "Getting some morning sun after a night shift is good for my mood, but it's hard to fall asleep right away."],
    ],
    converse: [
      ["What do you do at home to create less trash, why did you start, and what is the hardest part?", "I started thinking about trash last year when I saw how many delivery boxes my family used in one week. Now I bring my own containers to the side dish shop, and the owner sometimes gives me a little extra. We also drink tap water with a filter instead of buying bottles. The hardest part is saying no to delivery food, because I'm often too tired to cook after work."],
      ["Compare your lifestyle five years ago with your lifestyle now. Are you healthier, and what made the difference?", "I think I'm healthier now. Five years ago, I was a college student who ate instant noodles at midnight and hardly ever exercised. Then I started working at a sports center, and my coworkers invited me to swim with them. I go twice a week now, and I've lost six kilos. I still love noodles, but I only eat them on weekends because my stomach feels bad if I have them at night."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기 (have to와 not allowed to를 한 번씩 꼭 넣기)",
    "우리 집 분리배출 규칙을 영어로 다섯 문장 말하기",
    "요즘 노력 중인 습관 두 가지를 I've been trying to ... more로 쓰고 이유 붙이기",
    "If I don't로 시작하는 문장 세 개를 내 실제 생활로 만들기",
  ],
};

export default lesson;
