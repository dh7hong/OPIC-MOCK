import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Describing your home",
  titleKo: "집 자세히 묘사하기",
  objective: "Describe your home clearly, saying where things are, how big it is and what you can see.",
  objectiveKo: "물건의 위치, 크기, 창밖 풍경을 담아 집을 또렷하게 묘사한다.",
  grammarNote:
    "집 묘사는 OPIc에 정말 자주 나와요. 방 이름만 나열하지 말고, 가장 오래 머무는 방 하나를 골라 자세히 말하세요. 위치는 On the left, On the wall처럼 앞에 두고 there's로 물건을 소개해요. there's 뒤에는 단수, there are 뒤에는 복수가 와요. 크기는 It's big enough to처럼 무엇을 할 수 있는지로 보여 주세요. enough big이라고 순서를 바꾸는 실수가 많으니 형용사 + enough를 꼭 기억하세요. It looks 뒤에는 형용사가 바로 와요. 위치, 느낌, 이유가 함께 들어간 묘사가 IM3-IH 답변을 만들어 줘요.",
  board: [
    {
      pattern: "The room I spend the most time in is [...].",
      ko: "제가 가장 많은 시간을 보내는 방은 작은 서재예요.",
      en: "The room I spend the most time in is my small study.",
    },
    {
      pattern: "On the [...], there's [...], and [...].",
      ko: "왼쪽에는 책장이 있고, 그 옆에는 기타가 있어요.",
      en: "On the left, there's a bookshelf, and there's a guitar next to it.",
    },
    {
      pattern: "It's big enough to [...].",
      ko: "그건 식탁과 의자 여섯 개를 놓을 만큼 넓어요.",
      en: "It's big enough to fit a dining table and six chairs.",
    },
    {
      pattern: "It looks [...], but it's actually [...].",
      ko: "그건 무거워 보이지만, 사실은 아주 가벼워요.",
      en: "It looks heavy, but it's actually very light.",
    },
    {
      pattern: "If you look out the window, you can see [...].",
      ko: "창밖을 내다보면 초등학교 운동장이 보여요.",
      en: "If you look out the window, you can see an elementary school playground.",
    },
  ],
  build: [
    "There's a desk.",
    "On the right, there's a desk, and there's a lamp on it.",
    "On the right, there's a desk, and there's a lamp on it that my father made for me when I moved out.",
  ],
  change: [
    ["제가 가장 많은 시간을 보내는 방은 거실이에요.", "The room I spend the most time in is the living room."],
    ["제가 가장 많은 시간을 보내는 방은 아이들 놀이방이에요.", "The room I spend the most time in is my kids' playroom."],
    ["벽에는 큰 달력이 있고, 우리는 모든 계획을 거기에 적어요.", "On the wall, there's a big calendar, and we write all our plans on it."],
    ["오른쪽에는 세탁실이 있고, 욕실은 그 맞은편에 있어요.", "On the right, there's a laundry room, and the bathroom is across from it."],
    ["그건 친구 열 명을 초대할 만큼 넓어요.", "It's big enough to have ten friends over."],
    ["그건 자전거 두 대를 보관할 만큼 넓어요.", "It's big enough to keep two bikes in."],
    ["그건 비싸 보이지만, 사실은 중고예요.", "It looks expensive, but it's actually secondhand."],
    ["그건 어두워 보이지만, 사실은 오후에 꽤 밝아요.", "It looks dark, but it's actually quite bright in the afternoon."],
    ["창밖을 내다보면 기차가 지나가는 게 보여요.", "If you look out the window, you can see trains passing by."],
    ["창밖을 내다보면 이웃의 옥상 정원이 보여요.", "If you look out the window, you can see my neighbor's rooftop garden."],
  ],
  translate: [
    ["제가 가장 많은 시간을 보내는 방은 부엌이에요. 요리하는 걸 좋아하거든요.", "The room I spend the most time in is the kitchen because I love cooking."],
    ["선반 위에는 어항이 있고, 제 아들이 매일 아침 물고기에게 먹이를 줘요.", "On the shelf, there's a fish tank, and my son feeds the fish every morning."],
    ["그건 요가 매트를 두 개 깔 만큼 넓어요.", "It's big enough to put down two yoga mats."],
    ["그건 낡아 보이지만, 사실은 새것이에요.", "It looks old, but it's actually brand-new."],
    ["창밖을 내다보면 멀리 다리가 보여요.", "If you look out the window, you can see a bridge in the distance."],
    ["제가 가장 많은 시간을 보내는 방은 침실인데, 거기에 제 컴퓨터가 있어요.", "The room I spend the most time in is my bedroom, where I keep my computer."],
    ["제가 가장 많은 시간을 보내는 방은 햇볕이 잘 드는 손님방이에요.", "The room I spend the most time in is the sunny guest room."],
    ["문에는 거울이 있고, 저는 나가기 전에 항상 그걸 봐요.", "On the door, there's a mirror, and I always look in it before I go out."],
    ["2층에는 작은 발코니가 있고, 우리는 거기서 빨래를 말려요.", "On the second floor, there's a small balcony, and we dry our clothes there."],
    ["그건 우리 가족 모두가 앉을 만큼 넓어요.", "It's big enough to seat my whole family."],
    ["그건 겨울옷을 전부 넣을 만큼 넓어요.", "It's big enough to store all of our winter clothes."],
    ["그건 작아 보이지만, 사실은 우리 둘에게 딱 맞아요.", "It looks small, but it's actually perfect for the two of us."],
    ["그건 진짜처럼 보이지만, 사실은 플라스틱 식물이에요.", "It looks real, but it's actually a plastic plant."],
    ["창밖을 내다보면 노란 은행나무가 줄지어 있는 게 보여요.", "If you look out the window, you can see a row of yellow ginkgo trees."],
    ["창밖을 내다보면 사람들이 시장에서 장 보는 게 보여요.", "If you look out the window, you can see people shopping at the market."],
  ],
  listening: [
    ["제가 가장 많은 시간을 보내는 방은 우리가 작은 영화관으로 바꾼 손님방이에요.", "The room I spend the most time in is the guest room that we turned into a small theater."],
    ["탁자 위에는 오래된 재봉틀이 있고, 저희 어머니는 아직도 그걸로 커튼을 만드세요.", "On the table, there's an old sewing machine, and my mother still makes curtains with it."],
    ["그건 숨바꼭질을 할 만큼 넓어서, 비 오는 날 아이들이 정말 좋아해요.", "It's big enough to play hide-and-seek in, so the kids love it on rainy days."],
    ["그건 평범한 벽장 문처럼 보이지만, 사실은 다락방으로 가는 문이에요.", "It looks like an ordinary closet door, but it's actually the door to the attic."],
    ["창밖을 내다보면 매일 아침 어르신들이 체조하는 게 보여요.", "If you look out the window, you can see older people exercising together every morning."],
  ],
  conversation: [
    ["What kind of home do you live in?", "I live in a three-bedroom apartment on the fourteenth floor. It's about twenty years old, so it looks a little dated, but it's actually very warm in winter."],
    ["Which room do you use the most, and what do you do there?", "The room I spend the most time in is the kitchen. It's big enough to have a small table, so I pay bills and help my son with his homework there."],
    ["What can you see from your window?", "If you look out the window, you can see a small stream with ducks in it. I often watch them while I'm brushing my teeth, and it's a nice way to start the day."],
    ["Tell me about your bedroom. What is in it?", "It's simple. On the left, there's a bed, and there's a desk by the window. I don't have a closet, so my clothes are hanging on a metal rack."],
    ["Is there anything you'd like to change about your home?", "I'd like to change the bathroom because it's too small. There's no space for a washing machine, so we have to keep ours on the balcony, and it's freezing there in January."],
    ["What is your favorite piece of furniture at home?", "It's a wooden rocking chair that I got from my grandfather. It looks uncomfortable, but it's actually great for naps, and I often fall asleep in it on Sundays."],
    ["Do you live near your neighbors, and do you know them well?", "Yes, there are four homes on each floor of my building. I know the couple next door well because we share vegetables from their garden and look after each other's packages."],
    ["How is your home different from the one you grew up in?", "I grew up in a house with a yard, but now I live in a studio on the ninth floor. I miss the yard, but it's much easier to clean one room."],
    ["What did you do the last time you decorated your home?", "Last spring, I painted one wall in the living room light green. On the first day, it looked terrible, but after two coats of paint, it was actually very pretty."],
    ["Where do you keep things you don't use often?", "We keep them in a storage room next to the front door. It's big enough to hold our camping gear, two suitcases and a Christmas tree, but it's hard to find anything in there."],
  ],
  speaking: [
    [
      "I'd like to know about the place where you live. What does it look like, and what is your favorite room?",
      "I live in an old brick house in Cheongju with my parents and my younger brother. It has two floors, and there's a tiny yard with a plum tree. The room I spend the most time in is my bedroom upstairs. On the left, there's a bed, and there's a long desk under the window. It's big enough to hold two computer screens and all my drawing tools. On the wall, there's a cork board, and I put movie tickets and postcards on it. My chair looks cheap, but it's actually the most expensive thing in the room because I sit in it for hours. If you look out the window, you can see the tree and our neighbor's white dog. I like this room best because it's quiet, and everything I need is there.",
    ],
    [
      "Tell me about a change you made to your home. What was it like before, what did you do, and how do you feel about it now?",
      "About two years ago, my husband and I changed our balcony. Before that, it was full of boxes, broken toys and an old exercise bike, so we almost never went out there. One weekend in April, we threw most of the things away and washed the floor. Then we put down wooden tiles and bought two folding chairs. On the right, there's a shelf now, and I grow mint and lettuce on it. It looks small, but it's actually big enough to have breakfast for two. If you look out the window, you can see the hills behind our town. I was tired after all that work, but I'm really happy with it. Now I drink my tea there every morning before my family wakes up.",
    ],
  ],
  mistakes: [
    ["The living room is enough big to play in.", "The living room is big enough to play in.", "enough는 형용사 뒤에 와요. big enough로 기억하세요."],
    ["There is three bedrooms on the second floor of our house.", "There are three bedrooms on the second floor of our house.", "뒤에 복수 명사가 오면 there is가 아니라 there are를 써요."],
    ["My house is consist of three rooms and a bathroom.", "My house has three rooms and a bathroom.", "consist는 be동사와 함께 쓰지 않아요. 말할 때는 간단히 has가 가장 자연스러워요."],
    ["The sofa looks like comfortable, but it isn't.", "The sofa looks comfortable, but it isn't.", "look 뒤에 형용사가 오면 like를 쓰지 않아요. look like 뒤에는 명사가 와요."],
    ["I live in the seventh floor of an apartment building.", "I live on the seventh floor of an apartment building.", "층 앞에는 in이 아니라 on을 써요."],
    ["In the wall, there's a photo of my family.", "On the wall, there's a photo of my family.", "벽 표면에 걸려 있는 것은 on the wall이에요. in the wall은 벽 속이라는 뜻이에요."],
    ["My room has a lot of books and it have a small window.", "My room has a lot of books, and it has a small window.", "주어 it에는 have가 아니라 has를 써요."],
    ["The room that I spend the most time is my bedroom.", "The room that I spend the most time in is my bedroom.", "'방 안에서' 시간을 보내는 거라서 spend time 뒤에 in이 남아 있어야 해요."],
  ],
  challenge: {
    translate: [
      ["제가 가장 많은 시간을 보내는 방은 거실인데, 재택근무를 해서 창가에 책상을 뒀거든요.", "The room I spend the most time in is the living room because I work from home and have my desk by the window."],
      ["벽에는 우리 결혼식 사진이 있고, 그 아래에는 우리가 여행에서 모은 돌들이 놓인 낮은 선반이 있어요.", "On the wall, there's a photo from our wedding, and below it is a low shelf with rocks we collected on trips."],
      ["그건 침대와 책상을 놓을 만큼 넓지만, 친구가 자고 갈 때는 누군가 바닥에서 자야 해요.", "It's big enough to fit a bed and a desk, but when a friend stays over, somebody has to sleep on the floor."],
      ["그건 밖에서 보면 낡고 추워 보이지만, 사실은 우리가 작년에 전부 고쳐서 아주 아늑해요.", "It looks old and cold from the outside, but it's actually very cozy because we fixed everything last year."],
      ["밤에 창밖을 내다보면 항구로 천천히 들어오는 배들의 불빛이 보여요.", "If you look out the window at night, you can see the lights of ships slowly coming into the harbor."],
    ],
    converse: [
      ["Describe your living room, tell me what your family does there, and explain one thing you'd like to change.", "Our living room is bright because it has a large window on the south side. On the left, there's a gray sofa, and my dad's piano is across from it. We watch quiz shows there after dinner and shout the answers at the TV. I'd like to change the floor because it's old and makes noise when we walk, so the people downstairs sometimes complain."],
      ["Would you rather live in an apartment or a house? Talk about both, and tell me about your own experience.", "I'd rather live in an apartment. I grew up in a house, and it was nice to have a yard, but something was always broken. In winter, the pipes froze, and my father had to warm them with a hair dryer. Now I live in an apartment, so I just call the office when there's a problem. It's noisier, but it's actually much easier for a busy person like me."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기 (왼쪽, 오른쪽, 벽을 모두 넣기)",
    "내 방에서 형용사 + enough to를 쓸 수 있는 물건 세 개를 골라 문장 만들기",
    "지금 창밖에 보이는 것 다섯 가지를 영어로 말하기",
    "겉보기와 다른 물건 세 개를 It looks ..., but it's actually ...로 소개하기",
  ],
};

export default lesson;
