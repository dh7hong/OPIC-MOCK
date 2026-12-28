import type { AdvancedSource } from "./source";

const lesson: AdvancedSource = {
  title: "From sentences to paragraphs",
  titleKo: "문장에서 문단으로 말하기",
  objective: "Build a full spoken paragraph with a main point, supporting details, an example and a wrap-up.",
  objectiveKo: "핵심 문장, 세부 내용, 예시, 마무리를 갖춘 하나의 문단으로 말한다.",
  grammarNote:
    "오늘의 다섯 패턴은 문단의 뼈대예요. 핵심을 먼저 말하고(What I like most about ... is), 이유를 두 개 이상 붙이고(not only ... but also), 구체적인 예를 든 다음(To give you an example), 결과를 설명하고(which is why), 마지막에 한 문장으로 정리해요(So all in all). 한국어식으로 배경부터 길게 말하면 요점이 늦게 나와서 답이 흩어져 들려요. What I like most about ... 는 전체가 단수 주어라서 뒤에 is를 써요. IH 답변은 좋은 문장이 나열되는 경우가 많고, AL 답변은 문장들이 하나의 요점을 향해 연결돼요.",
  board: [
    {
      pattern: "What I like most about [...] is that [...].",
      ko: "제가 우리 동네에서 가장 좋아하는 점은 모든 것이 걸어서 갈 수 있는 거리에 있다는 거예요.",
      en: "What I like most about my neighborhood is that everything is within walking distance.",
    },
    {
      pattern: "[...] not only [...] but also [...].",
      ko: "그 시장은 마트보다 저렴할 뿐만 아니라 구경하는 재미도 훨씬 더 커요.",
      en: "The market is not only cheaper than the supermarket but also a lot more fun to explore.",
    },
    {
      pattern: "To give you an example, [...].",
      ko: "예를 하나 들면, 지난주에 빵집 주인이 제게 갓 구운 빵을 공짜로 주셨어요.",
      en: "To give you an example, the bakery owner gave me some fresh bread for free last week.",
    },
    {
      pattern: "[...], which is why [...].",
      ko: "저는 재택근무를 하는데, 그래서 근처에 조용한 카페가 있는 게 저한테 정말 중요해요.",
      en: "I work from home, which is why having a quiet café nearby really matters to me.",
    },
    {
      pattern: "So all in all, [...].",
      ko: "그래서 전반적으로, 작은 단점이 몇 가지 있어도 저는 이곳에서 사는 게 정말 만족스러워요.",
      en: "So all in all, I'm really happy living here, even though there are a few small downsides.",
    },
  ],
  build: [
    "I like the small market near my apartment.",
    "I like the small market near my apartment because the sellers remember me and give me honest advice.",
    "I like the small market near my apartment because the sellers remember me and give me honest advice, which is why I still go there even though the supermarket is closer.",
  ],
  change: [
    ["제가 제 일에서 가장 좋아하는 점은 매주 새로운 것을 배운다는 거예요.", "What I like most about my job is that I get to learn something new every week."],
    ["제가 일요일 아침에서 가장 좋아하는 점은 아무도 저한테 연락하지 않는다는 거예요.", "What I like most about Sunday mornings is that nobody tries to contact me."],
    ["우리 팀장님은 경험이 많을 뿐만 아니라 다른 사람의 말도 놀랄 만큼 잘 들어 주세요.", "My team leader is not only experienced but also surprisingly good at listening to other people."],
    ["그 수업은 어려웠을 뿐만 아니라 시간도 너무 많이 걸렸어요.", "The class was not only difficult but also far too time-consuming for me."],
    ["예를 하나 들면, 우리가 휴가 간 동안 이웃이 우리 식물에 물을 줬어요.", "To give you an example, my neighbor watered our plants while we were away on vacation."],
    ["예를 하나 들면, 저는 한 달 동안 커피를 끊었는데 훨씬 더 잘 잤어요.", "To give you an example, I gave up coffee for a month and slept so much better."],
    ["제 여동생은 해외에 사는데, 그래서 우리는 토요일마다 영상 통화를 해요.", "My younger sister lives overseas, which is why we have a video call every Saturday."],
    ["저는 아침에 집중이 가장 잘되는데, 그래서 어려운 일을 항상 먼저 해요.", "I concentrate best in the morning, which is why I always do the difficult work first."],
    ["그래서 전반적으로, 이사는 스트레스였지만 우리 가족에게는 옳은 결정이었어요.", "So all in all, moving was stressful, but it was the right decision for our family."],
    ["그래서 전반적으로, 저는 누구에게나 그 수업을 적어도 한 학기는 들어 보라고 추천할 거예요.", "So all in all, I'd recommend that class to anyone, at least for one semester."],
  ],
  translate: [
    ["제가 제 방에서 가장 좋아하는 점은 오후 내내 햇빛이 들어온다는 거예요.", "What I like most about my room is that it gets sunlight all afternoon."],
    ["그 앱은 사용하기 쉬울 뿐만 아니라 여러 언어로 이용할 수도 있어요.", "The app is not only easy to use but also available in several different languages."],
    ["예를 하나 들면, 우리 할머니는 여든 살이신데 아직도 매일 아침 수영을 하세요.", "To give you an example, my grandmother is eighty and still goes swimming every morning."],
    ["그 식당은 예약을 받지 않는데, 그래서 우리는 보통 여섯 시 전에 도착해요.", "That restaurant doesn't take reservations, which is why we usually get there before six."],
    ["그래서 전반적으로, 그때가 제가 올해 보낸 가장 좋은 주말 중 하나였어요.", "So all in all, it was one of the best weekends I've had this year."],
    ["제가 그 선생님에게서 가장 좋아했던 점은 절대 우리를 재촉하지 않으셨다는 거예요.", "What I liked most about that teacher was that she never rushed any of us."],
    ["제가 지하철에서 가장 좋아하는 점은 도착 시간을 정확히 알 수 있다는 거예요.", "What I like most about the subway is that I know exactly when I'll arrive."],
    ["그 호텔은 역에서 멀었을 뿐만 아니라 우리가 예상했던 것보다 훨씬 시끄러웠어요.", "The hotel was not only far from the station but also much noisier than we'd expected."],
    ["요리는 돈을 아껴 줄 뿐만 아니라 긴 하루 후에 긴장을 푸는 데도 도움이 돼요.", "Cooking not only saves me money but also helps me unwind after a long day."],
    ["예를 하나 들면, 제가 아팠을 때 동료가 제 발표를 대신 해 줬어요.", "To give you an example, my coworker gave my presentation for me when I was sick."],
    ["예를 하나 들면, 저는 이제 버스에서 뉴스를 확인하는 대신 짧은 소설을 읽어요.", "To give you an example, I now read short novels on the bus instead of checking the news."],
    ["저는 학생 때 길을 자주 잃었는데, 그래서 지금은 출발하기 전에 항상 지도를 확인해요.", "I used to get lost a lot as a student, which is why I always check a map before leaving."],
    ["우리 건물에는 엘리베이터가 없는데, 그래서 저는 무거운 물건을 온라인으로 거의 주문하지 않아요.", "Our building has no elevator, which is why I hardly ever order heavy things online."],
    ["그래서 전반적으로, 새 사무실은 예전 사무실보다 일하기에 더 좋은 곳이에요.", "So all in all, the new office is a better place to work than the old one."],
    ["그래서 전반적으로, 그 동아리에 가입한 덕분에 저는 막 알게 된 사람들과 있을 때 더 자신감이 생겼어요.", "So all in all, joining that club made me more confident around people I've just met."],
  ],
  listening: [
    ["제가 우리 건물에서 가장 좋아하는 점은 사람들이 엘리베이터에서 실제로 서로 인사를 한다는 건데, 요즘 서울에서는 꽤 드문 일이에요.", "What I like most about my building is that people actually say hello in the elevator, which is pretty rare in Seoul these days."],
    ["그 도서관은 평일에 늦게까지 열 뿐만 아니라, 노트북이 없으면 빌려주기까지 해요.", "The library not only stays open late on weekdays, but it even lends you a laptop if you don't have one."],
    ["예를 하나 들면, 지난달에 제가 지갑을 잃어버렸는데 가게 주인이 다음 날까지 안전하게 보관해 주셨어요.", "To give you an example, I lost my wallet last month, and the store owner kept it safe until the next day."],
    ["제 남편은 새벽 다섯 시에 일을 시작하는데, 그래서 우리는 평일에는 저녁을 아주 일찍 먹고 열 시 전에 자요.", "My husband starts work at five in the morning, which is why we eat dinner really early and go to bed before ten on weekdays."],
    ["그래서 전반적으로, 겨울에는 난방비가 꽤 비싸지만 저는 이 오래된 아파트를 새 아파트와 바꾸지 않을 거예요.", "So all in all, I wouldn't trade this old apartment for a new one, even though the heating bill is pretty high in winter."],
  ],
  conversation: [
    ["What do you like most about the area where you live?", "What I like most about my area is that there's a long walking path right by the stream. I go there almost every evening, and it clears my head after sitting at a desk all day."],
    ["Tell me about a shop or business near your home that you're fond of.", "There's a tiny stationery store near my place that I'm really fond of. It's not only well organized but also full of things you can't find online, so I always leave with something I didn't plan to buy."],
    ["What is one thing you would change about your neighborhood, and why?", "I'd add more parking, to be honest. People end up parking on both sides of our street, which is why it takes me ten minutes just to drive two blocks in the evening."],
    ["What kind of person are you at work or at school?", "I'd say I'm the organized one. To give you an example, when our team moved to a new floor, I made a checklist for everyone, and we were unpacked and working by lunchtime."],
    ["What do you usually do when you have an hour to yourself?", "I usually make tea and listen to a podcast without doing anything else. It sounds boring, but it's not only relaxing but also the one time of day when I'm not looking at a screen."],
    ["Tell me about something small that made your week better.", "On Tuesday, a stranger held an umbrella over me at a crosswalk. We only talked for about thirty seconds, but it put me in a good mood for the rest of the day, and I told everyone about it."],
    ["Why did you choose your job or your major?", "I chose accounting because I've always liked problems that have a clear answer. My older cousin was an accountant too, and she used to show me her work, which is why it never seemed boring to me."],
    ["What do your friends say is your best quality?", "They usually say that I'm reliable. For instance, I've never missed a friend's moving day, even when it was raining. I may not be the funniest person in the group, but I always show up."],
    ["What do you find most tiring about daily life in your city?", "For me, it's the commute. The train is so packed at eight that you can't even take out your phone. I've started leaving forty minutes earlier, and honestly, that's made a huge difference."],
    ["Sum up the past month for me. How has it been?", "It's been hectic but good. We finished a big project at work, and I also helped my parents paint their house. So all in all, I'm worn out, but I feel like I got a lot done."],
  ],
  speaking: [
    [
      "I'd like to know about the neighborhood you live in. What is it like, and what do you enjoy most about living there?",
      "I live in Mangwon-dong, which is a pretty lively part of western Seoul, and what I like most about it is that it still feels like a real neighborhood. The heart of the area is the traditional market. It's not only cheaper than the supermarket but also a lot more personal, because the sellers actually get to know you. To give you an example, last winter I had a terrible cold, and the woman who runs the side dish shop noticed my voice. She packed me some hot soup and wouldn't let me pay for it. I'd only been shopping there for about six months at that point, so I was really touched. The other thing I love is the river. It's a ten-minute walk away, which is why I've started running in the evenings, and I'm hoping to do my first ten-kilometer race this fall. Of course, it's not perfect. It's gotten really crowded on weekends since a few cafés became famous online, and rents have been going up. But all in all, I feel like I belong there, and I don't see myself moving anytime soon.",
    ],
    [
      "Tell me about a hobby or an interest of yours. How did you get into it, and why does it matter to you?",
      "My main hobby is baking bread, and the reason I love it is that it forces me to slow down. I work in customer service, so I spend all day answering calls and rushing from one problem to the next. With bread, you simply can't rush. I got into it about three years ago, when a friend gave me an old oven she didn't need anymore. My first loaf was a disaster. It was so hard that my brother joked we could use it as a doorstop. But I got curious about what had gone wrong, so I started watching videos and writing down every step, and after a couple of months, I finally made something my family actually wanted to eat. These days, I bake every Saturday morning, and I usually take a loaf to my neighbors, which is how we became friends. So for me, it's not only a way to relax but also a way to connect with people. Next year, I'd like to take a proper weekend course, just to see how far I can go with it.",
    ],
  ],
  mistakes: [
    ["What I like most about my town are that it's quiet at night.", "What I like most about my town is that it's quiet at night.", "What I like most about ...는 하나의 단수 주어예요. 뒤에 is를 써요."],
    ["I live near the river, that is why I run every evening.", "I live near the river, which is why I run every evening.", "쉼표 뒤에서 앞 문장 전체를 받아 이을 때는 that이 아니라 which를 써요."],
    ["My neighborhood is famous of its old bakeries.", "My neighborhood is famous for its old bakeries.", "'~로 유명하다'는 be famous for예요. of를 쓰지 않아요."],
    ["My apartment is five minutes distance from the station.", "My apartment is five minutes from the station.", "걸리는 시간으로 거리를 말할 때는 distance 없이 five minutes from이라고 해요."],
    ["The most of my neighbors have lived here for years.", "Most of my neighbors have lived here for years.", "'대부분의'라는 뜻의 most of 앞에는 the를 붙이지 않아요."],
    ["It's a comfortable neighborhood for shopping, because three supermarkets are close by.", "It's a convenient neighborhood for shopping, because three supermarkets are close by.", "이용하기 '편리한' 것은 convenient예요. comfortable은 몸이나 마음이 편안할 때 써요."],
    ["I'm satisfied about my life in this part of the city.", "I'm satisfied with my life in this part of the city.", "satisfied는 전치사 with와 함께 써요."],
    ["I've been living here since three years, and I still love it.", "I've been living here for three years, and I still love it.", "기간의 길이에는 for, 시작한 시점에는 since를 써요."],
  ],
  challenge: {
    translate: [
      ["제가 우리 동네에서 가장 좋아하는 점은 필요한 게 다 가까이 있으면서도, 밤에는 창문을 열어 놓고 잘 수 있을 만큼 조용하다는 거예요.", "What I like most about my neighborhood is that everything I need is close by, and yet it's quiet enough at night to sleep with the windows open."],
      ["그 시장은 가격이 저렴할 뿐만 아니라 상인들이 단골을 기억해 주는데, 그래서 저는 마트가 더 가까운데도 거기까지 걸어가요.", "The market not only has low prices but also has sellers who remember their regulars, which is why I walk there even though the supermarket is closer."],
      ["예를 하나 들면, 지난여름에 정전이 됐을 때 이웃들이 촛불을 들고 밖으로 나왔고, 우리는 녹기 전에 아이스크림을 다 같이 나눠 먹었어요.", "To give you an example, when the power went out last summer, my neighbors came outside with candles, and we all shared our ice cream before it melted."],
      ["저는 시골에서 자랐는데, 그래서 처음 서울에 왔을 때 사람들이 얼마나 빨리 걷는지에 적응하는 데 거의 일 년이 걸렸어요.", "I grew up in the countryside, which is why it took me almost a year to get used to how fast people walk when I first came to Seoul."],
      ["그래서 전반적으로, 월세가 오르고 주말이면 거리가 붐비긴 하지만, 저는 다른 어디에서도 이만큼 편안하게 느낄 거라고는 생각하지 않아요.", "So all in all, even though my rent has gone up and the streets get crowded on weekends, I don't think I'd feel this much at home anywhere else."],
    ],
    converse: [
      ["Tell me about a place in your town that means a lot to you. What is it like, why is it special, and what happened there that you still remember?", "There's a small public library near my parents' house that means a lot to me. It's an old brick building with creaky wooden floors, and it always smells like paper. It's special because I studied there every day the year I was changing careers. The thing I still remember is the last day. When I told the librarian I'd passed my exam, she gave me the seat number tag from my usual desk. I keep it in my drawer at work, and whenever I'm having a rough week, I take it out and look at it."],
      ["What is one thing you do well? Explain how you learned it, and give me an example of a time it helped you.", "I think I'm good at explaining complicated things simply. I learned it by accident, because I used to help my grandfather with his phone, and he'd stop me every time I used a word he didn't know. That was great training. It really helped me last year, when our biggest client was upset about a billing change. Everyone else was sending them long documents, but I drew one simple chart and walked them through it in five minutes. They calmed down right away, and they're still working with us today."],
    ],
  },
  homework: [
    "D01을 90초 타이머를 맞추고 두 번 녹음하기 (첫 문장은 반드시 핵심 문장으로 시작)",
    "녹음을 듣고 핵심 문장, 이유, 예시, 마무리가 모두 있는지 표시하기",
    "To give you an example로 시작하는 내 이야기 세 개를 소리 내어 말하기",
    "E에서 틀린 문장을 고쳐서 각각 세 번 말하기",
  ],
};

export default lesson;
