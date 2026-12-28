import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Explaining how to do something",
  titleKo: "방법과 순서 설명하기",
  objective: "Explain how to do something step by step, with tips and warnings.",
  objectiveKo: "요령과 주의할 점을 넣어 어떤 일을 하는 방법을 순서대로 설명한다.",
  grammarNote:
    "방법을 설명할 때는 일반적인 사람을 뜻하는 you를 주어로 쓰고 현재형으로 말해요. First, you need to ..., and then you ...로 순서를 열고, Make sure you ... before ...로 주의할 점을, by -ing로 방법을 말하세요. by 뒤에는 동사원형이 아니라 -ing가 와요. Once it's ...는 '일단 ~되면'이라는 뜻이고, 뒤에는 익은(cooked), 마른(dry)처럼 상태를 나타내는 말이 와요. and then만 반복하면 단조롭게 들리니 어려운 점(The hardest part is)과 이유를 하나씩 넣어 보세요. 순서가 분명한 설명은 문단으로 말하는 힘을 보여 줘서 IH에 도움이 돼요.",
  board: [
    {
      pattern: "First, you need to [...], and then you [...].",
      ko: "먼저 쌀을 씻어야 하고, 그다음에 30분 동안 물에 불려요.",
      en: "First, you need to wash the rice, and then you soak it for thirty minutes.",
    },
    {
      pattern: "Make sure you [...] before [...].",
      ko: "고기를 넣기 전에 꼭 프라이팬을 달구세요.",
      en: "Make sure you heat the pan before you add the meat.",
    },
    {
      pattern: "You can [...] by [...]-ing [...].",
      ko: "설탕을 조금 넣으면 신맛을 줄일 수 있어요.",
      en: "You can make it less sour by adding a little sugar.",
    },
    {
      pattern: "The hardest part is [...]-ing [...].",
      ko: "가장 어려운 부분은 양파를 울지 않고 써는 거예요.",
      en: "The hardest part is cutting the onions without crying.",
    },
    {
      pattern: "Once it's [...], you can [...].",
      ko: "일단 식으면 냉장고에 넣어도 돼요.",
      en: "Once it's cool, you can put it in the fridge.",
    },
  ],
  build: [
    "You need to boil the water.",
    "First, you need to boil the water, and then you add the noodles.",
    "First, you need to boil the water, and then you add the noodles and stir them so they don't stick together.",
  ],
  change: [
    ["먼저 앱을 내려받아야 하고, 그다음에 계정을 만들어요.", "First, you need to download the app, and then you create an account."],
    ["먼저 테이블을 닦아야 하고, 그다음에 접시를 놓아요.", "First, you need to wipe the table, and then you put out the plates."],
    ["나가기 전에 꼭 창문을 닫으세요.", "Make sure you close the windows before you go out."],
    ["청바지를 빨기 전에 꼭 주머니를 확인하세요.", "Make sure you check the pockets before you wash your jeans."],
    ["온라인으로 예매하면 돈을 절약할 수 있어요.", "You can save money by booking online."],
    ["베이킹 소다를 쓰면 얼룩을 지울 수 있어요.", "You can remove the stain by using baking soda."],
    ["가장 어려운 부분은 반죽을 둥글게 만드는 거예요.", "The hardest part is making the dough round."],
    ["가장 어려운 부분은 매일 계속할 시간을 내는 거예요.", "The hardest part is finding time to do it every day."],
    ["일단 충전되면 한 달 동안 쓸 수 있어요.", "Once it's charged, you can use it for a month."],
    ["일단 끓으면 불을 줄여도 돼요.", "Once it's boiling, you can turn down the heat."],
  ],
  translate: [
    ["먼저 번호표를 뽑아야 하고, 그다음에 의자에 앉아서 기다려요.", "First, you need to take a number, and then you wait in a chair."],
    ["보내기 버튼을 누르기 전에 꼭 이름을 다시 확인하세요.", "Make sure you check the name again before you press send."],
    ["원어민의 말을 따라 하면 발음을 개선할 수 있어요.", "You can improve your pronunciation by copying native speakers."],
    ["가장 어려운 부분은 바퀴를 다시 끼우는 거예요.", "The hardest part is putting the wheel back on."],
    ["일단 마르면 두 번째 칠을 할 수 있어요.", "Once it's dry, you can put on a second coat of paint."],
    ["먼저 오래된 흙을 버려야 하고, 그다음에 식물을 더 큰 화분으로 옮겨요.", "First, you need to throw out the old soil, and then you move the plant to a bigger pot."],
    ["먼저 상자를 접어야 하고, 그다음에 바닥에 테이프를 붙여요.", "First, you need to fold the box, and then you tape the bottom."],
    ["수영장에 들어가기 전에 꼭 샤워를 하세요.", "Make sure you take a shower before you get in the pool."],
    ["비행기를 타기 전에 꼭 휴대폰을 충전하세요.", "Make sure you charge your phone before you get on the plane."],
    ["얇게 썰면 더 빨리 익힐 수 있어요.", "You can cook it faster by slicing it thin."],
    ["이 번호로 전화하면 예약을 바꿀 수 있어요.", "You can change your reservation by calling this number."],
    ["가장 어려운 부분은 아이들을 가만히 앉아 있게 하는 거예요.", "The hardest part is getting the kids to sit still."],
    ["가장 어려운 부분은 물이 뜨거워질 때까지 기다리는 거예요.", "The hardest part is waiting for the water to get hot."],
    ["일단 노릇노릇해지면 뒤집어도 돼요.", "Once it's golden brown, you can flip it over."],
    ["일단 설치되면 비밀번호 없이 로그인할 수 있어요.", "Once it's installed, you can log in without a password."],
  ],
  listening: [
    ["먼저 병과 캔을 분리해야 하고, 그다음에 다른 통에 넣어요.", "First, you need to separate the bottles and cans, and then you put them in different bins."],
    ["병원에 가기 전에 꼭 미리 전화하세요. 점심시간에는 문을 닫거든요.", "Make sure you call before you visit the clinic, because it's closed at lunchtime."],
    ["작은 신문지 한 장을 안에 넣어 두면 신발 냄새를 없앨 수 있어요.", "You can get rid of the smell by leaving a piece of newspaper inside your shoes."],
    ["가장 어려운 부분은 불을 너무 세지 않게 유지하는 거예요.", "The hardest part is keeping the fire from getting too strong."],
    ["일단 부드러워지면 포크로 으깨서 버터를 조금 넣을 수 있어요.", "Once it's soft, you can mash it with a fork and add some butter."],
  ],
  conversation: [
    ["What is one easy dish you can cook, and how do you make it?", "I make egg fried rice. First, you need to scramble two eggs, and then you add cold rice and soy sauce. Make sure you use a hot pan, or the rice gets sticky."],
    ["How do people in your country recycle at home?", "We separate paper, plastic, glass and cans. You need to rinse the containers first, and then you take them out on the right day. In my building, that's Thursday night."],
    ["How do you get ready for an important presentation?", "First, I write down my three main points, and then I practice in front of my cat. The hardest part is remembering to speak slowly, so I put a note on my first slide."],
    ["Can you explain how to use public transportation in your city?", "It's easy once you have a transportation card. You just tap it when you get on, and then you tap it again when you get off. If you forget the second tap, you may pay more next time."],
    ["What's a good way to learn a new language?", "I think you can learn a lot by watching short videos and repeating the lines. Choose something you enjoy, because the hardest part is doing it every single day."],
    ["How do you wash a thick winter coat?", "I wash mine in cold water with a small amount of soap. Then I dry it flat for two days. Once it's dry, you can shake it a few times to make it fluffy again."],
    ["How do you book a doctor's appointment where you live?", "Most people use an app these days. You search for a clinic, pick a time and fill in a short form. My father doesn't like apps, though, so he just calls the front desk."],
    ["What should someone do before moving to a new home?", "Make sure you throw away old things before you start packing. I didn't do that last year, and I paid to move three boxes of broken toys. You can also save money by moving on a weekday."],
    ["How do you take care of a pet or a plant?", "I have a big rubber plant, and it's pretty easy. You only need to water it about once every ten days. The hardest part is not giving it too much water."],
    ["Can you teach me a game that people play in your country?", "Sure, let me explain yutnori. You throw four wooden sticks, and then you move your piece on the board. You can win by getting all four pieces home before the other team does."],
  ],
  speaking: [
    [
      "Explain how to cook a dish that you know well. What do you need, and what are the steps?",
      "Let me tell you how to make kimchi stew, because I cook it almost every week. You need old kimchi, some pork, tofu and an onion. First, you need to cut the kimchi into small pieces, and then you fry it with the pork for about five minutes. Make sure you fry the kimchi before you add water, because it gives the soup a much deeper taste. After that, pour in two cups of water and let it boil. The hardest part is waiting, because it smells so good! Once it's boiling, you can turn down the heat and add the tofu and onion. If it's too sour, you can fix it by adding half a spoon of sugar. My aunt taught me that trick when I moved out. It takes about thirty minutes in total, and it tastes even better the next day.",
    ],
    [
      "Tell me how to do something that people often need help with, such as using a machine, an app or a service.",
      "I'll explain how to send a package from a convenience store, because my mother asks me about it all the time. First, you need to put everything in a strong box, and then you take it to the store. There's a small machine with a scale near the door. Make sure you know the address and phone number before you start, because the machine is slow and people wait behind you. Next, put your box on the scale and type in the information. The hardest part is typing the address on that tiny screen. You can make it easier by filling in everything on the app at home. Once it's done, you can print the label, stick it on the box and pay at the counter. It usually takes two days to arrive. Last month, my mother finally did it alone, and she sent me a photo of the receipt!",
    ],
  ],
  mistakes: [
    ["You can save time by use a rice cooker.", "You can save time by using a rice cooker.", "전치사 by 뒤에는 동사원형이 아니라 -ing를 써요."],
    ["First, you need to peel the potatoes, and then you boil it.", "First, you need to peel the potatoes, and then you boil them.", "potatoes는 복수라서 it이 아니라 them으로 받아요."],
    ["Make sure you turn off the gas before leave the house.", "Make sure you turn off the gas before you leave the house.", "before 뒤에는 주어 + 동사나 -ing가 와야 해요."],
    ["Once it will be ready, you can take it out.", "Once it's ready, you can take it out.", "once가 이끄는 절에서는 미래의 일도 현재형으로 말해요."],
    ["You should to stir the soup every few minutes.", "You should stir the soup every few minutes.", "should 같은 조동사 뒤에는 to 없이 동사원형을 써요."],
    ["The most hard part is folding the corners.", "The hardest part is folding the corners.", "hard의 최상급은 most hard가 아니라 hardest예요."],
    ["Put some salts in the water before the pasta.", "Put some salt in the water before the pasta.", "salt는 셀 수 없는 명사라서 -s를 붙이지 않아요."],
    ["I'll explain you how to use the washing machine.", "I'll explain to you how to use the washing machine.", "explain 뒤에 사람이 오면 to가 필요해요."],
  ],
  challenge: {
    translate: [
      ["먼저 사진을 전부 컴퓨터로 옮겨야 하고, 그다음에 휴대폰에서 지우면 공간이 많이 생겨요.", "First, you need to move all your photos to a computer, and then you delete them from your phone, which gives you a lot of space."],
      ["텐트를 치기 전에 꼭 바닥이 평평한지 확인하세요. 안 그러면 잠을 잘 못 잘 거예요.", "Make sure you check that the ground is flat before you set up the tent, or you won't sleep well."],
      ["전날 밤에 재료를 준비해 두면 아침에 시간을 많이 절약할 수 있는데, 저는 매주 일요일에 그렇게 해요.", "You can save a lot of time in the morning by preparing the ingredients the night before, and I do that every Sunday."],
      ["가장 어려운 부분은 두 색을 고르게 섞는 거라서, 서두르지 말고 작은 붓을 써야 해요.", "The hardest part is mixing the two colors evenly, so you shouldn't rush, and you should use a small brush."],
      ["일단 완전히 얼면 작은 조각으로 잘라서 꿀과 과일을 곁들여 낼 수 있어요.", "Once it's completely frozen, you can cut it into small pieces and serve it with honey and fruit."],
    ],
    converse: [
      ["Explain how to plan a birthday party for a friend. What do you do first, what is difficult, and what tip would you give?", "First, you need to choose a date, and then you ask everyone if they're free. The hardest part is keeping it a secret, because someone always talks too much. Make sure you order the cake at least three days before the party. You can also save money by asking each guest to bring one dish. We did that for my coworker in May, and there was way too much food!"],
      ["Tell me about a skill you learned recently. How do you do it, and what mistakes did you make at the beginning?", "I recently learned how to change a bicycle tire. First, you need to take off the wheel, and then you pull out the old tube with a plastic tool. The hardest part is putting the new one in without folding it. On my first try, I made a hole in the new tube, so I had to buy another one. Now it takes me about fifteen minutes."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "자주 만드는 음식 하나를 First, Make sure, Once를 모두 써서 설명하기",
    "by + -ing로 생활 요령 다섯 가지를 영어로 말하기",
    "외국인 친구에게 우리 집 근처 버스 타는 법을 네 문장으로 설명하기",
  ],
};

export default lesson;
