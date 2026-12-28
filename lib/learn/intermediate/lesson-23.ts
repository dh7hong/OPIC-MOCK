import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Shopping",
  titleKo: "쇼핑",
  objective: "Tell a shopping story with prices, problems and advice about what's worth buying.",
  objectiveKo: "가격, 문제, 구매 조언을 담아 쇼핑 경험을 이야기한다.",
  grammarNote:
    "쇼핑 이야기는 찾던 물건(I was looking for ..., but ...), 가격과 느낌(It cost ..., which was ...), 사기 전 습관(Before I buy ..., I check ...), 문제와 해결(It didn't ..., so I ...), 조언(It's worth ...-ing ... if ...)으로 이어 가 보세요. cost는 과거형도 cost라서 costed라고 하지 않아요. 쉼표 뒤 which는 앞 문장 전체를 받아 '그건 ~였어요'라고 덧붙이는 역할이에요. worth 뒤에는 to가 아니라 -ing가 와요. 물건 이름만 나열하지 않고 가격에 대한 느낌과 문제 해결 과정까지 말하면 이야기가 완성되어 IM3-IH에 도움이 돼요.",
  board: [
    {
      pattern: "I was looking for [...], but [...].",
      ko: "검은색 외투를 찾고 있었는데, 파란색만 남아 있었어요.",
      en: "I was looking for a black coat, but they only had blue ones left.",
    },
    {
      pattern: "It cost [...], which was [...].",
      ko: "그건 이만 원이었는데, 제가 예상했던 것보다 쌌어요.",
      en: "It cost twenty thousand won, which was cheaper than I expected.",
    },
    {
      pattern: "Before I buy [...], I check [...].",
      ko: "저는 온라인에서 신발을 사기 전에 사이즈 후기를 확인해요.",
      en: "Before I buy shoes online, I check the reviews about sizes.",
    },
    {
      pattern: "It didn't [...], so I [...].",
      ko: "그게 맞지 않아서 더 큰 걸로 교환했어요.",
      en: "It didn't fit, so I exchanged it for a bigger one.",
    },
    {
      pattern: "It's worth [...]-ing [...] if [...].",
      ko: "매일 쓴다면 좋은 의자를 사는 건 그만한 가치가 있어요.",
      en: "It's worth buying a good chair if you use it every day.",
    },
  ],
  build: [
    "I was looking for a lamp.",
    "I was looking for a lamp for my desk, but everything was too big.",
    "I was looking for a lamp for my desk, but everything was too big, so I bought a small one online, which was half the price.",
  ],
  change: [
    ["아빠 선물을 찾고 있었는데, 아무것도 마음에 들지 않았어요.", "I was looking for a gift for my dad, but nothing looked right."],
    ["우유를 찾고 있었는데, 결국 과자 세 봉지를 샀어요.", "I was looking for milk, but I ended up buying three bags of chips."],
    ["그건 오만 원이었는데, 티셔츠치고는 너무 비쌌어요.", "It cost fifty thousand won, which was too much for a T-shirt."],
    ["그건 겨우 천 원이었는데, 믿기 힘들었어요.", "It cost only a thousand won, which was hard to believe."],
    ["저는 고기를 사기 전에 날짜를 확인해요.", "Before I buy meat, I check the date."],
    ["저는 비싼 걸 사기 전에 제 은행 계좌를 확인해요.", "Before I buy anything expensive, I check my bank account."],
    ["그게 안 켜져서 가게에 다시 가져갔어요.", "It didn't turn on, so I took it back to the store."],
    ["그게 제 거실에 안 어울려서 이웃에게 줬어요.", "It didn't look good in my living room, so I gave it to my neighbor."],
    ["시간이 충분하다면 할인을 기다리는 건 그만한 가치가 있어요.", "It's worth waiting for a sale if you have enough time."],
    ["신선한 채소를 원한다면 그 시장까지 운전해서 가는 건 그만한 가치가 있어요.", "It's worth driving to the market if you want fresh vegetables."],
  ],
  translate: [
    ["조용한 진공청소기를 찾고 있었는데, 직원이 그런 건 없다고 했어요.", "I was looking for a quiet vacuum cleaner, but the clerk said there was no such thing."],
    ["그건 삼십만 원이었는데, 제 한 달 식비 전부였어요.", "It cost three hundred thousand won, which was my whole food budget for the month."],
    ["저는 가구를 사기 전에 제 방의 크기를 확인해요.", "Before I buy furniture, I check the size of my room."],
    ["그게 제시간에 도착하지 않아서 주문을 취소했어요.", "It didn't arrive on time, so I canceled the order."],
    ["아이가 빨리 자란다면 중고 옷을 사는 건 그만한 가치가 있어요.", "It's worth buying used clothes if your child is growing fast."],
    ["등산화를 찾고 있었는데, 가게가 일찍 문을 닫았어요.", "I was looking for hiking boots, but the store closed early."],
    ["결혼식에 입을 옷을 찾고 있었는데, 모든 게 너무 화려했어요.", "I was looking for something to wear to a wedding, but everything was too fancy."],
    ["그건 배송비까지 만이천 원이었는데, 꽤 괜찮은 가격이었어요.", "It cost twelve thousand won with shipping, which was a pretty good deal."],
    ["그건 제 첫 월급의 절반이었는데, 그때 저에게는 큰돈이었어요.", "It cost half of my first paycheck, which was a lot for me back then."],
    ["저는 중고 물건을 사기 전에 판매자의 평점을 확인해요.", "Before I buy secondhand things, I check the seller's rating."],
    ["저는 화장품을 사기 전에 안에 뭐가 들어 있는지 확인해요.", "Before I buy makeup, I check what's in it."],
    ["그게 화면에서 본 것과 똑같아 보이지 않아서 환불을 받았어요.", "It didn't look the same as it did on the screen, so I got a refund."],
    ["거기에 설명서가 안 들어 있어서 인터넷에서 영상을 찾아봤어요.", "It didn't come with instructions, so I looked for a video online."],
    ["비가 자주 오는 곳에 산다면 튼튼한 우산에 돈을 쓰는 건 그만한 가치가 있어요.", "It's worth spending money on a strong umbrella if you live in a rainy place."],
    ["같은 물건을 자주 산다면 회원 카드를 만드는 건 그만한 가치가 있어요.", "It's worth getting a membership card if you often buy the same things."],
  ],
  listening: [
    ["조카에게 줄 장난감 기차를 찾고 있었는데, 결국 제 것까지 하나 샀어요.", "I was looking for a toy train for my nephew, but I ended up buying one for myself, too."],
    ["그건 겨우 팔천 원이었는데, 매일 쓰는 물건이라 정말 잘 산 거였어요.", "It cost only eight thousand won, which was a great deal because I use it every single day."],
    ["저는 온라인에서 뭔가를 사기 전에 별점이 가장 낮은 후기를 먼저 확인해요.", "Before I buy something online, I check the reviews with the lowest ratings first."],
    ["첫 세탁 후에 그 색이 그대로 남아 있지 않아서 고객 센터에 전화했어요.", "It didn't keep its color after the first wash, so I called customer service."],
    ["치수를 재는 데 시간을 더 들이는 건 그만한 가치가 있어요, 특히 반품 비용이 비싸다면요.", "It's worth taking more time to measure, especially if returning things is expensive."],
  ],
  conversation: [
    ["Do you prefer shopping online or in stores?", "I prefer shopping in stores, at least for clothes. Before I buy pants, I check how they look when I sit down. I can't do that online, and I hate sending things back."],
    ["What's the last thing you bought for yourself?", "I bought a rice cooker last Friday. It cost a hundred and forty thousand won, which was more than I wanted to spend. But my old one was twelve years old, and the rice was always dry."],
    ["Have you ever had a problem with something you bought?", "Yes, I bought a blender last year. It didn't work the first time I used it, so I called the store. They were really polite, and they sent me a new one the next day."],
    ["Have you ever gone shopping for one thing and bought another?", "That happens to me all the time. Last month, I was looking for a frying pan, but I came home with a beach chair. It was on sale, and I thought it would be nice on my balcony."],
    ["What do you think is worth spending money on?", "I think it's worth spending money on a good mattress if you have trouble sleeping. I bought one two years ago, and my back pain is almost gone. For other things, I usually choose the cheapest one."],
    ["Where do people in your area usually shop?", "Most people go to a big supermarket near the subway station because parking is free. Older people like the street market, which opens every fifth day. I go there for fruit because you can taste it first."],
    ["Who do you like to go shopping with?", "I like shopping with my cousin Seoyeon because she's honest. If something looks bad on me, she just says no. My husband says everything looks fine because he wants to go home."],
    ["How did you shop when you were a teenager?", "I got a little money every Saturday and went to an underground shopping center with my friends. We tried on hats for hours and usually bought only one pair of socks. The clerks probably didn't like us."],
    ["How do you save money when you shop?", "I put things in my online cart and wait for three days. Most of the time, I don't want them anymore. It's a simple trick, but I spend a lot less than I did last year."],
    ["Tell me about a gift you bought for someone.", "I bought my grandfather a radio with big buttons because he can't see very well. It cost about sixty thousand won. He listens to baseball games on it every night, so I think I chose well."],
  ],
  speaking: [
    [
      "Tell me about something you bought recently. What did you buy, why did you need it, and are you happy with it?",
      "Last month, I bought a used bicycle, and I'm really happy with it. I was looking for a new one, but everything in the stores was over five hundred thousand won. Then my coworker showed me a secondhand app, and I found a green bike just two subway stops away. It cost ninety thousand won, which was a great price. Before I buy used things, I check them carefully, so I met the seller in a park and rode it around for ten minutes. The brakes were fine, but the seat was a little torn. It didn't look very nice, so I bought a new seat for fifteen thousand won. Now I ride it to work three days a week, and I save money on bus fare. I think it's worth buying a used bike if you know what to look for.",
    ],
    [
      "Tell me about a time when you had a problem while you were shopping. What was the problem, and how did you solve it?",
      "About six months ago, I ordered a bookshelf online for my daughter's room. It cost eighty thousand won, which was cheaper than in the stores. When the box came, I was excited, so I started building it right away. After an hour, I noticed that one of the boards was missing. It didn't stand up straight, so I couldn't use it at all. I called the company, but nobody answered. In the end, I took three pictures and sent them a message. A man called me back the next morning, said he was sorry, and sent the missing board for free. My daughter and I finished the shelf together that weekend, and she put all her comic books on it. Now, before I start building anything, I check that all the parts are in the box.",
    ],
  ],
  mistakes: [
    ["The jacket costed eighty dollars.", "The jacket cost eighty dollars.", "cost는 현재형과 과거형이 같아서 -ed를 붙이지 않아요."],
    ["It's worth to buy a good pair of shoes.", "It's worth buying a good pair of shoes.", "worth 뒤에는 to 부정사가 아니라 -ing 형태가 와요."],
    ["I was finding a birthday present for my niece all afternoon.", "I was looking for a birthday present for my niece all afternoon.", "찾는 과정은 look for예요. find는 찾아낸 결과를 말해요."],
    ["The price was very expensive, so I didn't buy it.", "The price was very high, so I didn't buy it.", "가격(price)은 high나 low라고 해요. expensive는 물건에 써요."],
    ["This pants is too long for me.", "These pants are too long for me.", "pants는 항상 복수라서 these와 are를 써요."],
    ["Before I will buy a computer, I check the reviews.", "Before I buy a computer, I check the reviews.", "before가 이끄는 절에서는 미래의 일이어도 will을 쓰지 않아요."],
    ["I bought it on online because it was cheaper.", "I bought it online because it was cheaper.", "online은 부사라서 앞에 on을 붙이지 않아요."],
    ["The shirt didn't fitted, so I returned it.", "The shirt didn't fit, so I returned it.", "didn't 뒤에는 항상 동사원형이 와요."],
  ],
  challenge: {
    translate: [
      ["할머니가 쓰시던 것과 비슷한 찻잔을 찾고 있었는데, 벼룩시장에서 똑같은 걸 발견할 줄은 생각도 못 했어요.", "I was looking for a teacup like my grandmother's, but I never thought I'd find exactly the same one at a flea market."],
      ["그건 거의 백만 원이었는데, 제가 옷 한 벌에 지금까지 쓴 돈 중에 가장 큰 액수였어요.", "It cost almost a million won, which was the most money I've ever spent on one piece of clothing."],
      ["저는 큰 가전제품을 사기 전에, 고장 났을 때 누가 고쳐 주는지와 그게 전기를 얼마나 쓰는지 확인해요.", "Before I buy a big appliance, I check who will fix it if it breaks and how much electricity it uses."],
      ["그 소파는 엄청 컸고 우리 현관문을 통과하지 못해서, 저는 이웃 세 명에게 그걸 창문으로 들어 넣는 걸 도와 달라고 부탁했어요.", "The sofa was huge, and it didn't go through our front door, so I asked three neighbors to help us lift it through the window."],
      ["선물이 정말 중요하다면, 몇 군데 가게를 돌아다니며 직원들에게 질문하는 건 그만한 가치가 있어요.", "It's worth visiting a few different shops and asking the clerks questions if the gift is really important."],
    ],
    converse: [
      ["Describe a store you like. What does it sell, what do you usually buy there, and what makes it better than other stores?", "I like a stationery store near Hongik University. It's on two floors, and it sells notebooks, pens and cards from many different countries. I usually buy one nice pen a month, which costs around five thousand won. You can test everything at a big table by the window, and nobody hurries you. It's a little more expensive than shopping online, but I think it's worth paying more if you enjoy choosing."],
      ["How has shopping changed since you were a child? Do you think the changes are good or bad?", "When I was a child, my mom took me to the market every other day. She knew all the sellers, and they always gave me something to eat. Now I order groceries at night, and they're at my door before breakfast. It saves a lot of time because I work full-time. But I think something is missing, because I don't know anyone who sells me food anymore. So it's good and bad."],
    ],
  },
  homework: [
    "D02를 60초 동안 녹음하기",
    "최근에 산 물건 다섯 개의 가격을 It cost ..., which was로 말하기",
    "It's worth ...-ing ... if로 쇼핑 조언 네 가지 만들기",
    "교환이나 환불을 했던 경험을 과거형으로 여섯 문장 말하기",
  ],
};

export default lesson;
