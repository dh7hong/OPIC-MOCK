import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Unexpected topics",
  titleKo: "돌발 주제 대처하기",
  objective: "Answer a question you did not prepare for by moving to something you know.",
  objectiveKo: "준비하지 않은 질문을 받아도 내가 아는 이야기로 연결해서 답한다.",
  grammarNote:
    "모르는 주제가 나와도 I don't know에서 멈추면 안 돼요. I don't know much about ..., but으로 솔직하게 시작한 뒤, but 다음에 아는 것을 말하세요. 해 본 적이 없으면 I've never + 과거분사, 관심이 없으면 I'm not a big fan of를 쓰고 so로 내가 하는 다른 일을 연결해요. 이유를 추측할 때는 I guess ... because가 좋고, The first example I can think of is로 예를 들면 답이 길어져요. never가 이미 부정이라서 haven't never라고 하지 않도록 조심하세요. 낯선 질문에도 끝까지 여러 문장으로 답하는 힘이 IM2와 IM3-IH를 나누는 큰 차이예요.",
  board: [
    {
      pattern: "I don't know much about [...], but [...].",
      ko: "저는 미술에 대해 잘 모르지만, 갤러리에 가는 건 좋아해요.",
      en: "I don't know much about art, but I like going to galleries.",
    },
    {
      pattern: "I've never [...], but I'd like to [...].",
      ko: "저는 스키를 타 본 적이 없지만, 언젠가 배워 보고 싶어요.",
      en: "I've never been skiing, but I'd like to learn someday.",
    },
    {
      pattern: "I'm not a big fan of [...], so [...].",
      ko: "저는 놀이공원을 별로 좋아하지 않아서, 보통 가방을 봐 줘요.",
      en: "I'm not a big fan of amusement parks, so I usually watch the bags.",
    },
    {
      pattern: "I guess [...] because [...].",
      ko: "사람들이 바빠서 이웃과 이야기를 덜 하는 것 같아요.",
      en: "I guess people talk to their neighbors less because they're busy.",
    },
    {
      pattern: "The first example I can think of is [...].",
      ko: "제가 떠올릴 수 있는 첫 번째 예는 저희 아파트에 있는 무인 택배함이에요.",
      en: "The first example I can think of is the package lockers in my apartment.",
    },
  ],
  build: [
    "I don't know much about cars.",
    "I don't know much about cars, but I helped my father wash his truck.",
    "I don't know much about cars, but I helped my father wash his truck every month because he let me sit in the driver's seat.",
  ],
  change: [
    ["저는 정치에 대해 잘 모르지만, 선거 때마다 투표해요.", "I don't know much about politics, but I vote in every election."],
    ["저는 와인에 대해 잘 모르지만, 이건 맛있네요.", "I don't know much about wine, but this one tastes good."],
    ["저는 말을 타 본 적이 없지만, 제주도에서 한번 해 보고 싶어요.", "I've never ridden a horse, but I'd like to try it in Jeju."],
    ["저는 해외에서 살아 본 적이 없지만, 1년 동안 해 보고 싶어요.", "I've never lived abroad, but I'd like to do it for a year."],
    ["저는 공포 영화를 별로 좋아하지 않아서, 대신 코미디를 봐요.", "I'm not a big fan of scary movies, so I watch comedies instead."],
    ["저는 단 음식을 별로 좋아하지 않아서, 보통 디저트를 안 먹어요.", "I'm not a big fan of sweet food, so I usually skip dessert."],
    ["거기는 주차가 무료라서 그 가게가 인기 있는 것 같아요.", "I guess the store is popular because parking is free there."],
    ["경치를 볼 수 있어서 사람들이 기차를 좋아하는 것 같아요.", "I guess people like trains because they can enjoy the view."],
    ["제가 떠올릴 수 있는 첫 번째 예는 저희 이모의 작은 농장이에요.", "The first example I can think of is my aunt's small farm."],
    ["제가 떠올릴 수 있는 첫 번째 예는 점심을 주문하는 기계예요.", "The first example I can think of is the machine we use to order lunch."],
  ],
  translate: [
    ["저는 패션에 대해 잘 모르지만, 편한 옷이 좋아요.", "I don't know much about fashion, but I like comfortable clothes."],
    ["저는 유람선을 타 본 적이 없지만, 은퇴하면 부모님을 모시고 가고 싶어요.", "I've never been on a cruise, but I'd like to take my parents when I retire."],
    ["저는 큰 파티를 별로 좋아하지 않아서, 친한 친구 몇 명만 초대해요.", "I'm not a big fan of big parties, so I only invite a few close friends."],
    ["집값이 너무 비싸서 젊은 사람들이 늦게 결혼하는 것 같아요.", "I guess young people get married late because homes are so expensive."],
    ["제가 떠올릴 수 있는 첫 번째 예는 작년 여름의 큰 홍수예요.", "The first example I can think of is the big flood last summer."],
    ["저는 은행 업무에 대해 잘 모르지만, 매달 조금씩 저축해요.", "I don't know much about banking, but I save a little every month."],
    ["저는 다른 나라의 명절에 대해 잘 모르지만, 핼러윈에 대해서는 들어 봤어요.", "I don't know much about holidays in other countries, but I've heard about Halloween."],
    ["저는 새를 키워 본 적이 없지만, 말하는 새를 갖고 싶어요.", "I've never had a pet bird, but I'd like to have one that talks."],
    ["저는 마라톤을 뛰어 본 적이 없지만, 내년에 짧은 거리 대회에 나가고 싶어요.", "I've never run a marathon, but I'd like to enter a short race next year."],
    ["저는 쇼핑몰을 별로 좋아하지 않아서, 옷을 거의 다 온라인으로 사요.", "I'm not a big fan of shopping malls, so I buy almost all my clothes online."],
    ["저는 겨울을 별로 좋아하지 않아서, 12월에는 거의 집에 있어요.", "I'm not a big fan of winter, so I mostly stay home in December."],
    ["거기서 일하는 사람들이 정말 친절해서 제가 그 병원에 계속 가는 것 같아요.", "I guess I keep going to that clinic because the staff are so kind."],
    ["비가 와서 오늘은 공원이 비어 있는 것 같아요.", "I guess the park is empty today because it's raining."],
    ["제가 떠올릴 수 있는 첫 번째 예는 저희 할머니가 겨울마다 담그시는 김치예요.", "The first example I can think of is the kimchi my grandmother makes every winter."],
    ["제가 떠올릴 수 있는 첫 번째 예는 지하철에서 자리를 양보해 준 학생이에요.", "The first example I can think of is a student who gave up his seat on the subway."],
  ],
  listening: [
    ["저는 기술에 대해 잘 모르지만, 제 아들이 문제를 전부 고쳐 줘요.", "I don't know much about technology, but my son fixes every problem for me."],
    ["저는 무대에서 노래해 본 적이 없지만, 친구 결혼식에서 해 보고 싶어요.", "I've never sung on a stage, but I'd like to do it at my friend's wedding."],
    ["저는 단체 여행을 별로 좋아하지 않아서, 보통 제 여행은 혼자 계획해요.", "I'm not a big fan of group tours, so I usually plan my trips by myself."],
    ["언덕 위의 새 아파트 때문에 이곳 교통이 더 나빠진 것 같아요.", "I guess the traffic here has gotten worse because of the new apartments on the hill."],
    ["제가 떠올릴 수 있는 첫 번째 예는 오래된 공장을 미술관으로 바꾼 제 고향이에요.", "The first example I can think of is my hometown, which turned an old factory into a museum."],
  ],
  conversation: [
    ["What do you know about the farms in your country?", "I don't know much about farming, but my uncle grows apples in Yeongju. I helped him pick them one weekend, and my back hurt for days. Since then, I've never complained about the price of apples."],
    ["Have you ever been to a museum of science or technology?", "I've never been to one as an adult, but I'd like to take my niece to the one in Gwacheon. She loves robots, and I guess I'd learn something, too."],
    ["What is a popular sport in your country, and do you follow it?", "Baseball is really popular, but I'm not a big fan of sports on TV, so I only go to the stadium for the food. My husband watches the game while I eat fried chicken."],
    ["Why do you think people collect things like stamps or toys?", "I guess people collect things because they bring back memories. For example, my father has over two hundred old coins, and he can tell you where he got each one."],
    ["Give me an example of a new building or shop in your area.", "The first example I can think of is a laundry cafe that opened in March. You can wash your blankets there and drink tea while you wait. It's always full on Sundays."],
    ["What do you think about space travel?", "I don't know much about space, but I think it would be scary. I even feel sick on small boats. I'd rather look at the moon from my balcony with a warm drink."],
    ["Tell me about a famous person in your country's history.", "The first example I can think of is King Sejong. I'm not an expert, but he created the Korean alphabet so that ordinary people could read. We see him every day because he's on our money."],
    ["Do you like going to gardens or looking at flowers?", "I'm not a big fan of gardens because of my allergies, so I usually enjoy flowers in photos. My mother has a lot of roses, though, and they look lovely from inside the house."],
    ["What do young people in your country worry about these days?", "I guess they worry about finding a job because there's so much competition. My cousin is twenty-six, and he's applied to more than thirty companies. He has an interview this Thursday, so we're all hoping for good news."],
    ["Have you ever been in a play or on television?", "I've never been on television, but I'd like to be on a quiz show. I was a tree in a school play once, and I didn't have any lines. I still forgot when to walk off the stage."],
  ],
  speaking: [
    [
      "Tell me about the fishing industry, farming or another industry in your country. What do you know about it?",
      "To be honest, I don't know much about the fishing industry, but I can tell you about one place I know. My wife is from a small port town near Pohang, and her neighbor has a fishing boat. He goes out at about two in the morning and comes back when the sun is up. When we visited last January, he let me watch the fish market. It was freezing, but the people there were working quickly and laughing. I guess they stay cheerful because they all know each other. He told me that it's getting harder to find young people who want the job, so many boats now have workers from other countries. Fuel is more expensive than before, too. I've never been out on a fishing boat, but I'd like to go with him once. After that day, I started to enjoy my grilled fish a lot more.",
    ],
    [
      "How do people in your country take care of their health? Give me some examples from people around you.",
      "I'm not an expert, but I think people here care about their health a lot. The first example I can think of is my mother, who's sixty-three. She walks up the small mountain behind her house every morning, and she carries a bottle of barley tea with her. She knows everyone on that path. People my age are different. I guess we don't walk as much because we sit in an office all day, so many of my coworkers go to a gym or take vitamins. One of them even stands at his desk. I'm not a big fan of gyms, so I take the stairs to the ninth floor instead. I started in April, and the first week was terrible. Now I can do it without stopping. Another thing is that most companies offer a free health check once a year, which is really helpful.",
    ],
  ],
  mistakes: [
    ["I don't know many about classical music, but I like it.", "I don't know much about classical music, but I like it.", "'~에 대해 잘 모르다'는 know much about이에요. many는 셀 수 있는 명사와 함께 써요."],
    ["I haven't never tried Mexican food before.", "I've never tried Mexican food before.", "never가 이미 부정이라서 haven't와 같이 쓰지 않아요."],
    ["I've never saw snow in April.", "I've never seen snow in April.", "I've 뒤에는 과거형 saw가 아니라 과거분사 seen을 써요."],
    ["I'm not a big fan of cook, so I order food.", "I'm not a big fan of cooking, so I order food.", "of 같은 전치사 뒤에 동사가 오면 -ing 형태로 바꿔요."],
    ["I guess the shop closed because of the owner moved away.", "I guess the shop closed because the owner moved away.", "뒤에 주어와 동사가 있으면 because of가 아니라 because를 써요."],
    ["I've never visited to Japan before.", "I've never visited Japan before.", "visit은 뒤에 장소가 바로 와서 to를 쓰지 않아요."],
    ["The most of my friends don't watch the news.", "Most of my friends don't watch the news.", "'대부분의'라는 뜻으로 쓸 때는 most of 앞에 the를 붙이지 않아요."],
    ["I am interesting in old buildings.", "I am interested in old buildings.", "내가 관심을 느끼는 것이므로 interested를 써요. interesting은 흥미를 주는 대상에 써요."],
  ],
  challenge: {
    translate: [
      ["저는 주식에 대해 잘 모르지만, 제 동료는 회사 하나를 잘못 골라서 돈을 많이 잃었어요.", "I don't know much about stocks, but my coworker lost a lot of money because he chose the wrong company."],
      ["저는 혼자 여행해 본 적이 없지만, 언젠가 일주일 동안 작은 섬에서 조용히 지내 보고 싶어요.", "I've never traveled alone, but I'd like to spend a quiet week on a small island someday."],
      ["저는 긴 줄을 별로 좋아하지 않아서, 유명한 식당에는 보통 사람들이 점심을 먹고 난 늦은 오후에 가요.", "I'm not a big fan of long lines, so I usually go to famous restaurants in the late afternoon after people have had lunch."],
      ["모든 것이 휴대폰에 있어서 요즘 아이들은 길을 찾을 때 지도를 볼 필요가 없는 것 같아요.", "I guess kids these days don't need to read maps to find their way because everything is on their phones."],
      ["제가 떠올릴 수 있는 첫 번째 예는 눈이 오면 모든 사람의 집 앞을 쓸어 주시는 저희 이웃이에요.", "The first example I can think of is my neighbor, who sweeps the snow in front of everyone's house when it snows."],
    ],
    converse: [
      ["What do you know about traditional clothes in your country? When do people wear them, and when did you last wear them?", "I don't know much about the history of hanbok, but I love the colors. In the past, everyone wore it every day, but now we mostly wear it at weddings or on holidays. The last time I wore one was at my sister's wedding three years ago. Mine was light green, and it was really comfortable. The only problem was the long skirt. I stepped on it on the stairs and almost fell in front of all the guests."],
      ["Is there an activity that many people love but you do not? Explain why, and tell me what you do instead.", "Many of my friends love camping, but I'm not a big fan of it because of the insects. I went once with my coworkers two summers ago, and I got bitten more than twenty times. I couldn't sleep, so I sat in the car until morning. Now I join them for dinner at the campsite, and then I drive home to my own bed. They laugh at me, but I bring the best meat, so they always invite me again."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고, 모르는 내용에서 아는 이야기로 넘어가는 문장 찾기",
    "낯선 주제 다섯 개를 적고 I don't know much about ..., but으로 답 시작하기",
    "The first example I can think of is를 써서 우리 동네 예시 세 개 말하기",
    "처음 보는 질문 하나를 골라 10초만 생각하고 45초 동안 답하기",
  ],
};

export default lesson;
