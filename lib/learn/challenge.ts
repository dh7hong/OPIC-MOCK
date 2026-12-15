import "server-only";

/**
 * Hand-written challenge material for the advanced weeks (7-12, Lessons
 * 19-36): longer sentences and fuller questions on top of the teacher's
 * edition. Not from the curriculum, and not touched by the importer.
 *
 * Server-only: the English answers must not reach the browser.
 */

export interface Challenge {
  /** Harder oral translations: Korean prompt and an English answer. */
  translate: { ko: string; en: string }[];
  /** Fuller conversation questions, answered in two or more sentences. */
  converse: { question: string; example: string }[];
}

export const CHALLENGES: Record<number, Challenge> = {
  19: {
    translate: [
      { ko: "작년 겨울에 저는 가족과 함께 부산으로 여행을 갔는데, 날씨가 생각보다 따뜻했어요.", en: "Last winter, I went on a trip to Busan with my family, and the weather was warmer than I expected." },
      { ko: "우리가 해변을 걷고 있을 때, 갑자기 불꽃놀이가 시작됐어요.", en: "While we were walking on the beach, fireworks suddenly started." },
      { ko: "가장 기억에 남는 순간은 친구들과 처음으로 산 정상에 올랐을 때였어요.", en: "The most memorable moment was when I reached the top of the mountain with my friends for the first time." },
      { ko: "정말 피곤했지만, 그 경험 덕분에 정말 행복했어요.", en: "I was really tired, but that experience made me really happy." },
      { ko: "기회가 있으면 그곳에 다시 가고 싶어요.", en: "If I have a chance, I want to go there again." },
    ],
    converse: [
      { question: "Tell me about a trip you will never forget. Where did you go, and what happened there?", example: "Two years ago, I went to Jeju Island with my family. While we were there, we climbed Hallasan. It was hard, but the view was amazing, so I will never forget it." },
      { question: "What made that experience so special? Give a reason and a detail.", example: "It was special because it was my first trip with my parents in a long time. We talked a lot and laughed together every night." },
    ],
  },
  20: {
    translate: [
      { ko: "제가 지하철을 기다리고 있을 때, 갑자기 휴대폰 배터리가 다 됐어요.", en: "While I was waiting for the subway, my phone battery suddenly died." },
      { ko: "지갑을 집에 두고 와서 커피값을 낼 수 없었어요.", en: "I left my wallet at home, so I couldn't pay for my coffee." },
      { ko: "저는 당황했지만, 역무원에게 도움을 요청했어요.", en: "I panicked, but I asked a station staff member for help." },
      { ko: "다행히 친절한 사람이 우산을 같이 써 주었어요.", en: "Fortunately, a kind person shared their umbrella with me." },
      { ko: "결국 문제는 해결됐고, 그 이후로 저는 항상 보조 배터리를 가지고 다녀요.", en: "In the end, the problem was solved, and since then, I always carry a portable charger." },
    ],
    converse: [
      { question: "Tell me about a time something went wrong when you were out. What were you doing, and what happened suddenly?", example: "Last month, I was shopping downtown. Suddenly, it started raining heavily, and I didn't have an umbrella. So I went into a café and waited." },
      { question: "How did you solve the problem, and what did you learn from it?", example: "I asked a store clerk for help, and she lent me an umbrella. Since then, I always check the weather before I go out." },
    ],
  },
  21: {
    translate: [
      { ko: "처음에는 긴장했지만, 시간이 지나면서 점점 자신감이 생겼어요.", en: "At first, I was nervous, but as time passed, I became more confident." },
      { ko: "친구가 제 생일을 기억해 줘서 정말 감동받았어요.", en: "I was really touched because my friend remembered my birthday." },
      { ko: "그 경험 덕분에 저는 다른 사람들에게 더 친절해졌어요.", en: "Thanks to that experience, I became kinder to other people." },
      { ko: "결과를 들었을 때 너무 놀라서 아무 말도 할 수 없었어요.", en: "When I heard the result, I was so surprised that I couldn't say anything." },
      { ko: "그 일은 포기하지 않는 것이 중요하다는 것을 저에게 가르쳐 주었어요.", en: "That experience taught me that it's important not to give up." },
    ],
    converse: [
      { question: "Tell me about a time your feelings changed. How did you feel at first, and how did you feel later?", example: "When I started my new job, I felt nervous because I didn't know anyone. But as time passed, I made friends, and I felt more relaxed." },
      { question: "What did that experience teach you?", example: "It taught me that new things are scary at first, but they get easier. Now I try new things more often." },
    ],
  },
  22: {
    translate: [
      { ko: "이 카페는 저 카페보다 더 조용해서 공부하기에 좋아요.", en: "This café is quieter than that one, so it's good for studying." },
      { ko: "지하철은 버스보다 빠르지만, 출근 시간에는 훨씬 더 붐벼요.", en: "The subway is faster than the bus, but it's much more crowded during rush hour." },
      { ko: "저는 혼자 여행하는 것보다 친구들과 여행하는 것을 더 좋아해요.", en: "I prefer traveling with friends to traveling alone." },
      { ko: "온라인 쇼핑의 한 가지 장점은 집에서 가격을 쉽게 비교할 수 있다는 거예요.", en: "One advantage of online shopping is that I can compare prices easily at home." },
      { ko: "하지만 한 가지 단점은 물건을 직접 볼 수 없다는 거예요.", en: "However, one disadvantage is that I can't see the products in person." },
    ],
    converse: [
      { question: "Compare two places you often go to, such as two cafés or two parks. How are they different?", example: "I often go to two cafés near my home. The first one is bigger and brighter, but it's noisy. The second one is smaller and quieter, so I prefer it when I study." },
      { question: "Do you prefer shopping online or in stores? Why?", example: "I prefer shopping online to going to stores because it's cheaper and faster. However, I buy clothes in stores because I want to try them on." },
    ],
  },
  23: {
    translate: [
      { ko: "어렸을 때 저는 매일 밖에서 친구들과 놀곤 했어요.", en: "When I was young, I used to play outside with my friends every day." },
      { ko: "예전에는 운동을 거의 안 했지만, 요즘에는 일주일에 세 번 헬스장에 가요.", en: "In the past, I hardly exercised, but these days, I go to the gym three times a week." },
      { ko: "과거와 비교하면, 요즘 사람들은 책을 덜 읽어요.", en: "Compared to the past, people read fewer books these days." },
      { ko: "스마트폰 덕분에 음악을 듣는 것이 훨씬 더 쉬워졌어요.", en: "Thanks to smartphones, listening to music has become much easier." },
      { ko: "예전에는 현금을 가지고 다녔지만, 이제는 휴대폰으로 결제해요.", en: "I used to carry cash, but now I pay with my phone." },
    ],
    converse: [
      { question: "How has the way you spend your free time changed? What did you use to do, and what do you do now?", example: "When I was a student, I used to play computer games a lot. These days, I don't have much time, so I usually watch videos or take walks." },
      { question: "How has shopping changed compared to the past?", example: "In the past, people went to markets to buy things. Now we can shop online anytime. Shopping has become more convenient, but people go out less." },
    ],
  },
  24: {
    translate: [
      { ko: "저는 매일 운동하는 것이 건강에 정말 중요하다고 생각해요.", en: "I think exercising every day is really important for your health." },
      { ko: "한 가지 이유는 운동이 스트레스를 줄여 주기 때문이에요.", en: "One reason is that exercise reduces stress." },
      { ko: "예를 들어, 저는 걷고 나면 기분이 훨씬 좋아져요.", en: "For example, I feel much better after I walk." },
      { ko: "저는 아이들이 스마트폰을 너무 많이 사용하면 안 된다고 생각해요.", en: "I don't think children should use smartphones too much." },
      { ko: "그래서 저는 영어를 매일 조금씩 공부하는 것이 중요하다고 생각해요.", en: "That's why I think it's important to study English a little every day." },
    ],
    converse: [
      { question: "What do you think about learning English? Give your opinion, a reason and an example.", example: "I think learning English is very useful. One reason is that I can talk with people from other countries. For example, when I traveled to Japan, I used English to ask for directions." },
      { question: "Some people say expensive products are always better. Do you agree? Why or why not?", example: "I don't agree. Expensive products are sometimes better, but not always. For example, my cheap headphones work very well. That's why I read reviews before I buy something." },
    ],
  },
  25: {
    translate: [
      { ko: "한 달 회원권은 얼마인가요, 그리고 가입비가 따로 있나요?", en: "How much is a monthly membership, and is there a separate registration fee?" },
      { ko: "주말에도 문을 여나요, 아니면 평일에만 여나요?", en: "Are you open on weekends, or only on weekdays?" },
      { ko: "개인 트레이닝 수업도 있나요? 있다면 한 번에 얼마인가요?", en: "Do you offer personal training? If so, how much is one session?" },
      { ko: "가장 덜 붐비는 시간이 언제인지 알려 주실 수 있나요?", en: "Could you tell me when the least crowded time is?" },
      { ko: "등록하기 전에 시설을 한번 둘러봐도 될까요?", en: "Could I look around the facilities before I sign up?" },
    ],
    converse: [
      { question: "Call a gym you want to join. Ask three questions: the price, the opening hours and the facilities.", example: "Hi, I'm interested in joining your gym. How much is a monthly membership? What are your opening hours? And do you have showers and lockers?" },
      { question: "Ask whether you can try the gym for free first, and what you need to bring.", example: "Could I try a free session before I sign up? If so, what do I need to bring? Do I need my own towel?" },
    ],
  },
  26: {
    translate: [
      { ko: "이번 주 토요일 저녁 7시에 네 명 자리를 예약하고 싶어요.", en: "I'd like to book a table for four at 7 p.m. this Saturday." },
      { ko: "금요일부터 일요일까지 두 밤 묵을 방이 있나요?", en: "Do you have a room available for two nights, from Friday to Sunday?" },
      { ko: "조식이 포함되어 있나요, 아니면 따로 결제해야 하나요?", en: "Is breakfast included, or do I need to pay for it separately?" },
      { ko: "창가 자리로 예약할 수 있을까요?", en: "Could I reserve a table by the window?" },
      { ko: "예약 확인 이메일을 보내 주실 수 있나요?", en: "Could you send me a confirmation email?" },
    ],
    converse: [
      { question: "Call a hotel and book a room. Say the dates and the number of people, and ask about the price.", example: "Hi, I'd like to book a room for two people from Friday to Sunday. How much is the room per night? Is breakfast included?" },
      { question: "Call a restaurant to book a table for a special dinner. Give the details and ask two questions.", example: "Hello, I'd like to reserve a table for three this Saturday at 7 p.m. It's my mother's birthday. Do you have a quiet table? Can we bring our own cake?" },
    ],
  },
  27: {
    translate: [
      { ko: "이 재킷이 더 큰 사이즈로도 나오나요?", en: "Does this jacket come in a larger size?" },
      { ko: "오늘 주문하면 언제 받을 수 있나요?", en: "If I order today, when can I get it?" },
      { ko: "신용카드로 결제해도 되나요, 아니면 현금만 받나요?", en: "Can I pay by credit card, or do you only take cash?" },
      { ko: "이 노트북은 배터리가 얼마나 오래 가나요?", en: "How long does the battery last on this laptop?" },
      { ko: "마음에 안 들면 일주일 안에 반품할 수 있나요?", en: "If I don't like it, can I return it within a week?" },
    ],
    converse: [
      { question: "You want to buy a new phone. Ask the store clerk three questions about it.", example: "Hi, does this phone come in white? How long does the battery last? And can I pay in monthly installments?" },
      { question: "You are shopping online. Ask customer service about delivery and returns.", example: "Hello, how long does delivery to Seoul take? And if the item doesn't fit, can I return it for free?" },
    ],
  },
  28: {
    translate: [
      { ko: "지난주에 온라인으로 운동화를 샀는데, 사이즈가 너무 작아요.", en: "I bought sneakers online last week, but they're too small." },
      { ko: "상자를 열어 보니 화면에 금이 가 있었어요.", en: "When I opened the box, the screen was cracked." },
      { ko: "같은 제품으로 교환할 수 있을까요, 아니면 환불을 받을 수 있을까요?", en: "Could I exchange it for the same item, or could I get a refund?" },
      { ko: "영수증은 있는데, 상자는 버렸어요.", en: "I have the receipt, but I threw away the box." },
      { ko: "언제까지 답변을 받을 수 있는지 알려 주세요.", en: "Please let me know when I can get an answer." },
    ],
    converse: [
      { question: "You bought headphones, but they stopped working after two days. Call the store, explain the problem and ask for two solutions.", example: "Hi, I bought headphones at your store three days ago. However, they stopped working yesterday. Could I exchange them for a new pair? If not, could I get a refund?" },
      { question: "The store says it can't give you a refund. Respond politely and suggest another option.", example: "I understand. In that case, could you repair them for free? Or could I get store credit instead?" },
    ],
  },
  29: {
    translate: [
      { ko: "다음 주 금요일에 그 식당에 두 명 자리를 예약했어요.", en: "I booked a table for two at the restaurant for next Friday." },
      { ko: "죄송하지만, 갑자기 일이 생겨서 그날 갈 수 없어요.", en: "I'm sorry, but something came up, so I can't go that day." },
      { ko: "예약을 토요일 같은 시간으로 바꿀 수 있을까요?", en: "Could we change the reservation to the same time on Saturday?" },
      { ko: "그게 안 되면, 수수료 없이 취소할 수 있을까요?", en: "If that's not possible, could I cancel it without a fee?" },
      { ko: "새로운 날짜와 시간을 문자로 확인해 주세요.", en: "Please confirm the new date and time by text message." },
    ],
    converse: [
      { question: "You have concert tickets for tonight, but you are sick. Call your friend, explain the situation and suggest two alternatives.", example: "Hi, I'm sorry, but I'm sick today, so I can't go to the concert tonight. Could you go with someone else? If not, maybe we could sell the tickets online." },
      { question: "Call a hotel to change your booking. Explain why, and suggest a new date.", example: "Hello, I booked a room for this Friday. Unfortunately, I have to work that day. Could we change it to next Friday? Please confirm the new date." },
    ],
  },
  30: {
    translate: [
      { ko: "요즘은 날씨가 자주 바뀌어서 저는 항상 우산을 가지고 다녀요.", en: "The weather changes often these days, so I always carry an umbrella." },
      { ko: "저는 환경을 위해 플라스틱 컵 대신 텀블러를 써요.", en: "I use a tumbler instead of plastic cups to protect the environment." },
      { ko: "건강을 유지하기 위해 저는 밤늦게 먹지 않으려고 노력해요.", en: "To stay healthy, I try not to eat late at night." },
      { ko: "인터넷 덕분에 집에서도 쉽게 은행 업무를 볼 수 있어요.", en: "Thanks to the internet, I can do my banking easily at home." },
      { ko: "대중교통은 저렴하고 편리해서 저는 운전을 거의 하지 않아요.", en: "Public transportation is cheap and convenient, so I hardly ever drive." },
    ],
    converse: [
      { question: "What do you do to protect the environment in your daily life?", example: "I recycle paper and plastic every week. I also use a tumbler instead of paper cups. It's a small thing, but I think it helps." },
      { question: "How do people in your country usually get around? Which do you use, and why?", example: "Most people in Korea use the subway or the bus. I usually take the subway because it's fast and cheap, so I hardly ever drive." },
    ],
  },
  31: {
    translate: [
      { ko: "여가 시간에 저는 보통 음악을 듣거나 공원을 산책해요.", en: "In my free time, I usually listen to music or take a walk in the park." },
      { ko: "저는 국내 여행은 몇 번 해 봤지만, 해외여행은 해 본 적이 없어요.", en: "I've traveled within Korea a few times, but I've never traveled abroad." },
      { ko: "저는 캠핑을 자주 가지 않아서 캠핑에 대해 이야기하기는 어려워요.", en: "I don't go camping very often, so it's hard for me to talk about it." },
      { ko: "제가 편하게 이야기할 수 있는 주제는 음악과 집이에요.", en: "Topics I feel comfortable talking about are music and my home." },
      { ko: "저는 한 달에 한두 번 영화관에 가요.", en: "I go to the movie theater once or twice a month." },
    ],
    converse: [
      { question: "Tell me about your free time. What do you do, how often, and who with?", example: "In my free time, I usually listen to music at home. On weekends, I often go to the park with my friend. We walk for about an hour and then get coffee." },
      { question: "Tell me about a trip you took within Korea. Where did you go, and what did you do there?", example: "Last spring, I went to Gyeongju with my family. We visited old temples and rode bikes. The weather was nice, so it was a great trip." },
    ],
  },
  32: {
    translate: [
      { ko: "저는 음악 듣는 것을 좋아하는데, 특히 일이 끝난 후에 들어요.", en: "I like listening to music, especially after work." },
      { ko: "저희 집 근처에 큰 공원이 있어서 주말마다 그곳에 가요.", en: "There is a big park near my home, so I go there every weekend." },
      { ko: "마지막으로 외출했을 때 친구를 만나서 함께 저녁을 먹었어요.", en: "The last time I went out, I met a friend, and we had dinner together." },
      { ko: "예전에는 운동을 안 했지만, 지금은 거의 매일 걸어요.", en: "In the past, I didn't exercise, but now I walk almost every day." },
      { ko: "영수증이 있는데, 환불을 받을 수 있을까요?", en: "I have the receipt. Would it be possible to get a refund?" },
    ],
    converse: [
      { question: "Describe the park near your home. What does it look like, and what do people do there?", example: "There is a big park near my home. It has a lake and a walking path. Many people walk their dogs or ride bikes there, and I usually go there on weekends." },
      { question: "Tell me about the last time you went out. Where did you go, and what happened?", example: "The last time I went out was last Saturday. I met my friend downtown, and we had lunch and went shopping. It was fun, but I spent too much money." },
    ],
  },
  33: {
    translate: [
      { ko: "요즘 일 때문에 피곤하지만, 저는 행복해요.", en: "I'm tired because of work these days, but I'm happy." },
      { ko: "제 여동생은 매일 아침 음악을 들어요.", en: "My sister listens to music every morning." },
      { ko: "어제 저는 일찍 집에 가서 저녁을 요리했어요.", en: "Yesterday, I went home early and cooked dinner." },
      { ko: "저는 어제 운동을 하지 않았어요. 대신 친구를 만났어요.", en: "I didn't exercise yesterday. Instead, I met a friend." },
      { ko: "그는 주말에 쉬고 싶어 하지만, 보통 일을 해요.", en: "He wants to rest on weekends, but he usually works." },
    ],
    converse: [
      { question: "What did you do yesterday? Tell me from morning to night.", example: "Yesterday, I woke up at seven and went to work. After work, I went to the gym. Then I went home, cooked dinner and watched TV." },
      { question: "Tell me about someone in your family. What does he or she do every day?", example: "My sister is a nurse, and she works at a hospital. She gets up very early every day, and she usually comes home late. On weekends, she likes to sleep." },
    ],
  },
  34: {
    translate: [
      { ko: "제가 좋아하는 곳 중 하나는 집 근처에 있는 작은 도서관이에요.", en: "One place I like is a small library near my home." },
      { ko: "저는 그곳에서 책을 읽거나 조용히 공부해요.", en: "I read books or study quietly there." },
      { ko: "한번은 그곳이 문을 닫아서 대신 카페에 갔어요.", en: "One time, it was closed, so I went to a café instead." },
      { ko: "정확한 단어는 모르지만, 그건 음식을 데우는 기계예요.", en: "I don't know the exact word, but it's a machine that heats food." },
      { ko: "요즘 저는 예전보다 그곳에 더 자주 가요.", en: "These days, I go there more often than before." },
    ],
    converse: [
      { question: "Tell me about a place in your neighborhood that you like. What do you do there, and why do you like it?", example: "One place I like is a small café near my home. I often read books there. I like it because it's quiet and the coffee is good." },
      { question: "Tell me about a time something unexpected happened at that place.", example: "One time, the power went out at the café. It was dark, so the staff gave everyone candles. It was actually very cozy." },
    ],
  },
  35: {
    translate: [
      { ko: "주말에 저는 보통 공원에 가지만, 비가 오면 집에서 영화를 봐요.", en: "On weekends, I usually go to the park, but if it rains, I watch movies at home." },
      { ko: "제가 자주 가는 곳은 회사 근처의 작은 카페예요.", en: "The place I often visit is a small café near my office." },
      { ko: "최근에 새로 생긴 식당에 갔는데, 음식이 정말 맛있었어요.", en: "Recently, I went to a new restaurant, and the food was really delicious." },
      { ko: "주문이 잘못 나와서 직원에게 바꿔 달라고 부탁했어요.", en: "My order was wrong, so I asked a staff member to change it." },
      { ko: "저는 돈보다 시간이 더 중요하다고 생각해요.", en: "I think time is more important than money." },
    ],
    converse: [
      { question: "Tell me about a restaurant you went to recently. What happened there?", example: "Recently, I went to a new Italian restaurant with my friend. The pasta was delicious, but the service was slow. We waited 30 minutes for our food." },
      { question: "Which do you think is more important, time or money? Explain why with an example.", example: "I think time is more important than money. For example, I take a taxi when I'm busy, even though it's expensive. I can earn money later, but I can't get time back." },
    ],
  },
  36: {
    translate: [
      { ko: "저는 보통 집에서 쉬지만, 가끔은 친구들과 외식을 해요.", en: "I usually relax at home, but sometimes I eat out with my friends." },
      { ko: "지난번에 친구를 만났을 때, 우리는 영화를 보고 오랫동안 이야기를 나눴어요.", en: "Last time I met a friend, we watched a movie and talked for a long time." },
      { ko: "제 말은, 그곳이 집에서 가까워서 편하다는 거예요.", en: "What I mean is that it's convenient because it's close to my home." },
      { ko: "정확히 기억나지는 않지만, 아마 3년 전쯤이었던 것 같아요.", en: "I don't remember exactly, but I think it was about three years ago." },
      { ko: "다시 말하면, 저는 혼자 있는 시간을 좋아해요.", en: "In other words, I like spending time alone." },
    ],
    converse: [
      { question: "Tell me about something you've never done but would like to try. If you haven't done it, talk about a similar experience.", example: "I've never been skydiving, but I've had a similar experience. Last year, I tried bungee jumping in Gapyeong. It was scary, but I felt proud of myself." },
      { question: "How do you usually relax after a stressful week? Tell me what you did last time.", example: "I usually relax at home on Friday nights. I order food and watch a movie. Last time, I watched a comedy with my roommate, and we laughed a lot." },
    ],
  },
};
