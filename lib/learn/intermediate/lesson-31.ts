import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Opinions with reasons",
  titleKo: "이유를 들어 의견 말하기",
  objective: "Give a clear opinion, support it with a reason, and mention the other side.",
  objectiveKo: "의견을 분명하게 말하고 이유로 뒷받침한 뒤, 다른 쪽 생각도 함께 언급한다.",
  grammarNote:
    "의견을 말할 때는 순서가 중요해요. In my opinion으로 결론을 먼저 말하고, The reason I say this is that으로 이유를 붙이세요. 그다음 I agree that ..., but으로 다른 쪽 생각을 인정하고, Some people ..., while others로 두 입장을 비교하면 돼요. 마지막 패턴은 If 뒤에 과거형, 뒤 문장에 would를 써요. 한국어의 '~하면'을 그대로 옮겨서 If there will be로 말하는 것이 흔한 실수예요. 또 In my opinion과 I think를 한 문장에 같이 쓰지 마세요. 의견에 이유와 예시까지 붙으면 단순한 문장 나열에서 벗어나 IM3-IH다운 답변이 돼요.",
  board: [
    {
      pattern: "In my opinion, [...].",
      ko: "제 생각에는, 모든 동네에 작은 도서관이 있어야 해요.",
      en: "In my opinion, every neighborhood should have a small library.",
    },
    {
      pattern: "The reason I say this is that [...].",
      ko: "제가 이렇게 말하는 이유는 아이들에게 방과 후에 갈 안전한 곳이 필요하기 때문이에요.",
      en: "The reason I say this is that children need a safe place to go after school.",
    },
    {
      pattern: "I agree that [...], but [...].",
      ko: "온라인 수업이 편리하다는 데는 동의하지만, 저는 교실에서 더 많이 배워요.",
      en: "I agree that online classes are convenient, but I learn more in a classroom.",
    },
    {
      pattern: "Some people [...], while others [...].",
      ko: "어떤 사람들은 월급의 절반을 저축하는 반면, 다른 사람들은 거의 다 써요.",
      en: "Some people save half of their pay, while others spend almost all of it.",
    },
    {
      pattern: "If [...], more people would [...].",
      ko: "자전거 도로가 더 안전하다면, 더 많은 사람들이 자전거로 출근할 거예요.",
      en: "If the bike lanes were safer, more people would ride to work.",
    },
  ],
  build: [
    "Working from home is a good idea.",
    "In my opinion, working from home is a good idea because it saves a lot of time.",
    "In my opinion, working from home is a good idea because it saves a lot of time, but I agree that new employees should come to the office.",
  ],
  change: [
    ["제 생각에는, 학생들이 학교에서 요리하는 법을 배워야 해요.", "In my opinion, students should learn how to cook at school."],
    ["제 생각에는, 회의는 30분보다 길면 안 돼요.", "In my opinion, meetings shouldn't be longer than thirty minutes."],
    ["제가 이렇게 말하는 이유는 제 딸이 그런 식으로 영어를 배웠기 때문이에요.", "The reason I say this is that my daughter learned English that way."],
    ["제가 이렇게 말하는 이유는 요즘 병원비가 정말 비싸기 때문이에요.", "The reason I say this is that hospital bills are really expensive these days."],
    ["대도시가 재미있다는 데는 동의하지만, 저라면 거기서 아이를 키우고 싶지 않아요.", "I agree that big cities are fun, but I wouldn't want to raise kids there."],
    ["반려동물이 우리를 행복하게 해 준다는 데는 동의하지만, 손이 많이 가요.", "I agree that pets make us happy, but they're a lot of work."],
    ["어떤 사람들은 여름에 휴가를 가는 반면, 다른 사람들은 가을까지 기다려요.", "Some people take their vacation in summer, while others wait until fall."],
    ["어떤 사람들은 종이책을 읽는 반면, 다른 사람들은 화면으로 읽는 걸 더 좋아해요.", "Some people read paper books, while others prefer reading on a screen."],
    ["박물관이 더 늦게까지 문을 연다면, 더 많은 사람들이 퇴근 후에 방문할 거예요.", "If museums stayed open later, more people would visit after work."],
    ["표가 더 싸다면, 더 많은 사람들이 야구 경기를 보러 갈 거예요.", "If tickets were cheaper, more people would go to baseball games."],
  ],
  translate: [
    ["제 생각에는, 아침 운동이 저녁 운동보다 더 좋아요.", "In my opinion, exercising in the morning is better than exercising in the evening."],
    ["제가 이렇게 말하는 이유는 밤에는 너무 피곤해서 운동할 수 없기 때문이에요.", "The reason I say this is that I'm too tired to work out at night."],
    ["택시가 편하다는 데는 동의하지만, 출퇴근 시간에는 지하철이 더 빨라요.", "I agree that taxis are comfortable, but the subway is faster during rush hour."],
    ["어떤 사람들은 명절에 고향에 가는 반면, 다른 사람들은 해외여행을 가요.", "Some people visit their hometown on holidays, while others travel abroad."],
    ["버스가 더 자주 온다면, 더 많은 사람들이 차를 집에 두고 다닐 거예요.", "If the buses came more often, more people would leave their cars at home."],
    ["제 생각에는, 음식점들이 음악을 너무 크게 틀면 안 돼요.", "In my opinion, restaurants shouldn't play music too loudly."],
    ["제 생각에는, 돈을 모으는 가장 좋은 방법은 집에서 요리하는 거예요.", "In my opinion, the best way to save money is to cook at home."],
    ["제가 이렇게 말하는 이유는 제가 작은 회사와 큰 회사에서 모두 일해 봤기 때문이에요.", "The reason I say this is that I've worked at both small and large companies."],
    ["제가 이렇게 말하는 이유는 많은 노인들이 이 기계를 어려워하기 때문이에요.", "The reason I say this is that many older people have trouble with these machines."],
    ["그 새 다리가 아름답다는 데는 동의하지만, 돈이 너무 많이 들었어요.", "I agree that the new bridge is beautiful, but it cost too much money."],
    ["아이들이 놀아야 한다는 데는 동의하지만, 규칙도 필요해요.", "I agree that children need to play, but they also need rules."],
    ["어떤 사람들은 혼자 일하는 걸 좋아하는 반면, 다른 사람들은 팀으로 더 잘해요.", "Some people like working alone, while others do better in a team."],
    ["어떤 사람들은 점심을 싸 오는 반면, 다른 사람들은 매일 나가서 먹어요.", "Some people bring their lunch, while others eat out every day."],
    ["우리 동네에 수영장이 있다면, 더 많은 사람들이 수영을 배울 거예요.", "If our town had a swimming pool, more people would learn to swim."],
    ["수업이 저녁에 있다면, 더 많은 사람들이 퇴근 후에 올 거예요.", "If the classes were in the evening, more people would come after work."],
  ],
  listening: [
    ["제 생각에는, 아이들이 적어도 열두 살이 될 때까지는 자기 휴대폰을 가지면 안 돼요.", "In my opinion, kids shouldn't have their own phones until they're at least twelve."],
    ["제가 이렇게 말하는 이유는 저희 건물에 사는 사람들이 서로 거의 인사하지 않기 때문이에요.", "The reason I say this is that the people in my building hardly ever say hello to each other."],
    ["시골 생활이 평화롭다는 데는 동의하지만, 가장 가까운 병원이 한 시간 거리일 수도 있어요.", "I agree that country life is peaceful, but the nearest hospital can be an hour away."],
    ["어떤 사람들은 여행의 모든 시간을 계획하는 반면, 다른 사람들은 표만 사서 그냥 가요.", "Some people plan every hour of their trip, while others just buy a ticket and go."],
    ["강 옆에 쓰레기통이 더 많다면, 더 많은 사람들이 그곳을 깨끗하게 쓸 거예요.", "If there were more trash cans by the river, more people would keep the area clean."],
  ],
  conversation: [
    ["Do you think high school students should have part-time jobs?", "In my opinion, a few hours a week is fine. The reason I say this is that I worked at a bakery when I was seventeen, and it taught me how hard it is to earn money."],
    ["Is it better to live near your work or near your family?", "I'd rather live near my family. I agree that a short commute is great, but my parents help us with our twins, so living close to them makes our life much easier."],
    ["What do you think about restaurants that do not allow children?", "Some people think it's unfair, while others just want a quiet dinner. I have two boys, so I understand both sides. I think it's okay if there's a clear sign outside."],
    ["Should people be able to bring dogs on trains?", "I think small dogs are fine if they stay in a carrier. I agree that some passengers are afraid of dogs, but most owners I've seen are careful, and the dogs usually just sleep."],
    ["Why do you think so few people in your town use the community center?", "I think it's because it closes at six, so office workers can't use it. If it stayed open until nine, more people would take classes there. I'd be the first one to sign up."],
    ["Do you think it is important to learn a musical instrument?", "Yes, I do. The reason I say this is that playing the drums helped me make friends when I moved to a new school. You don't have to be good at it to enjoy it."],
    ["Is it a good idea to work while listening to music?", "It depends on the person. Some people focus better with music, while others can't think at all. I listen to piano music when I answer emails, but I turn it off when I write reports."],
    ["What would make people in your city use fewer plastic cups?", "I think a discount would work best. If coffee shops took five hundred won off, more people would bring their own cups. I always carry a tumbler, but honestly, I only started because of a discount."],
    ["Do you think shopping in person is still necessary?", "In my opinion, it is, especially for shoes. I bought sneakers online last month, and they were too tight, so I had to send them back. In a store, that would only take a minute to find out."],
    ["Should companies let their employees choose their own working hours?", "I think so. My sister starts at ten because she takes her son to preschool, and she says she's less stressed now. Still, everyone should be in the office for a few hours together."],
  ],
  speaking: [
    [
      "Some people prefer living in an apartment, and others prefer living in a house. Which do you think is better, and why?",
      "In my opinion, an apartment is better for people like me who work long hours. The reason I say this is that I lived in a house until I was thirty, and there was always something to fix. For example, one winter, the water pipes froze, and my father and I spent the whole weekend trying to warm them up. Now I live on the eighth floor of an apartment building in Daegu, and if something breaks, I just call the office downstairs. I agree that a house gives you more space and a yard, but I don't have time to take care of one. Some people need a garden to relax, while others are happy with a few plants on the balcony. I'm definitely the second type. Maybe I'll change my mind when I retire, but for now, an apartment is perfect for me.",
    ],
    [
      "Do you think people spend too much time at work in your country? Give your opinion and explain it with an example.",
      "Yes, I think many people still work too much, although it's getting better. The reason I say this is that I see it in my own family. My older brother works for a construction company, and a few years ago, he used to come home at ten almost every night. His kids were already asleep, so he only saw them on weekends. Last year, his company started a new rule, and now the lights go off at six thirty. He eats dinner with his family, and he even started playing badminton. I agree that some jobs are busy at certain times of the year, but that shouldn't happen every day. If more companies had a rule like that, more people would have time for their health and their families. In my opinion, people also work better when they get enough rest, so it's good for the company, too.",
    ],
  ],
  mistakes: [
    ["In my opinion, I think this rule is unfair.", "In my opinion, this rule is unfair.", "In my opinion과 I think는 같은 뜻이에요. 둘 중 하나만 쓰세요."],
    ["I am agree that the rent is too high.", "I agree that the rent is too high.", "agree는 동사라서 앞에 am을 쓰지 않아요."],
    ["The reason I say this is because of I tried it myself.", "The reason I say this is that I tried it myself.", "because of 뒤에는 문장이 올 수 없어요. The reason ... is that 뒤에 문장을 쓰세요."],
    ["Some people like summer, while other people likes winter.", "Some people like summer, while other people like winter.", "people은 복수라서 동사에 -s를 붙이지 않아요."],
    ["If the park will be cleaner, more people would go there.", "If the park were cleaner, more people would go there.", "가정하는 if 문장에는 will 대신 과거형을 써요."],
    ["Almost people in my office drink coffee in the morning.", "Most people in my office drink coffee in the morning.", "almost는 people을 바로 꾸밀 수 없어요. '대부분의 사람들'은 most people이라고 하세요."],
    ["I think we should to help older people more.", "I think we should help older people more.", "should 뒤에는 to 없이 동사원형이 와요."],
    ["It is more better to talk about the problem directly.", "It is better to talk about the problem directly.", "better가 이미 비교급이라서 more를 또 쓰지 않아요."],
  ],
  challenge: {
    translate: [
      ["제 생각에는, 회사들이 직원들에게 점심시간을 더 길게 줘야 해요. 왜냐하면 한 시간은 먹고 쉬기에 충분하지 않거든요.", "In my opinion, companies should give their workers a longer lunch break because one hour isn't enough to eat and rest."],
      ["제가 이렇게 말하는 이유는 작년에 휴대폰을 잃어버렸을 때 전화번호를 하나도 기억하지 못했기 때문이에요.", "The reason I say this is that when I lost my phone last year, I couldn't remember a single phone number."],
      ["관광객이 우리 도시에 돈을 가져온다는 데는 동의하지만, 여기 사는 사람들은 소음과 쓰레기를 감당해야 해요.", "I agree that tourists bring money to our city, but the people who live here have to deal with the noise and the trash."],
      ["어떤 부모들은 아이들이 매일 게임을 하게 두는 반면, 다른 부모들은 주말에만 허락해요.", "Some parents let their children play games every day, while others only allow it on weekends."],
      ["기차표가 비행기표보다 싸다면, 더 많은 사람들이 부산에 갈 때 기차를 타고 창밖 풍경을 즐길 거예요.", "If train tickets were cheaper than plane tickets, more people would take the train to Busan and enjoy the view."],
    ],
    converse: [
      ["Do you think cash will disappear in the future? Give your opinion, a reason, and one possible problem.", "In my opinion, cash won't disappear completely, but we'll use it much less. The reason I say this is that I only take out cash twice a year, for wedding gifts and for my nephews at New Year's. Paying with a phone is faster, and I can check what I spent. However, it could be a problem for older people. My grandfather doesn't have a card, so he sometimes can't order at places with machines."],
      ["Should schools give students less homework? What do some people think, what do you think, and what would you change?", "Some people think homework builds good habits, while others say kids are too tired. I agree that a little practice is useful, but my nephew is only ten, and he often studies until eleven at night. In my opinion, that's too much. I'd give young students just one short task a day, like reading for twenty minutes. If they had more free time, they'd sleep better and enjoy school more."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하고, 의견과 이유가 처음 두 문장에 나오는지 확인하기",
    "The reason I say this is that으로 내 의견 세 가지에 이유 붙이기",
    "뉴스에서 주제 하나를 골라 I agree that ..., but으로 두 문장 말하기",
    "If ..., more people would로 우리 동네를 바꿀 아이디어 네 개 말하기",
  ],
};

export default lesson;
