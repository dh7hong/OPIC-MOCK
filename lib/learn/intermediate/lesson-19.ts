import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Music, movies and shows",
  titleKo: "음악, 영화, 드라마",
  objective: "Talk about the music, movies and shows you like, what they're about, and why you'd recommend them.",
  objectiveKo: "좋아하는 음악, 영화, 드라마의 내용과 추천하는 이유를 말한다.",
  grammarNote:
    "취향을 말할 때는 요즘 빠진 것(I'm really into ...), 줄거리(It's a story about ...), 반복한 경험(I've ... times because ...), 떠오르는 것(It reminds me of ...), 추천(I'd recommend it to anyone who ...) 순서로 이어 보세요. into 뒤에는 명사나 -ing가 오고, 지금까지의 횟수는 과거형이 아니라 현재완료로 말해요. anyone은 단수라서 who 뒤 동사에 -s를 붙이는 것도 자주 놓치는 부분이에요. 그냥 I like it, it's fun으로 끝내지 않고 내용과 이유까지 말하면 답이 문단으로 길어져서 IM3-IH에 가까워져요.",
  board: [
    {
      pattern: "I'm really into [...] these days.",
      ko: "저는 요즘 옛날 재즈 음반에 푹 빠져 있어요.",
      en: "I'm really into old jazz records these days.",
    },
    {
      pattern: "It's a story about [...].",
      ko: "그건 작은 빵집을 물려받은 두 자매에 관한 이야기예요.",
      en: "It's a story about two sisters who take over a small bakery.",
    },
    {
      pattern: "I've [...] [...] times because [...].",
      ko: "결말이 너무 좋아서 저는 그 영화를 네 번 봤어요.",
      en: "I've watched the movie four times because I love the ending.",
    },
    {
      pattern: "It reminds me of [...].",
      ko: "그걸 들으면 아빠와 차를 타고 다니던 긴 여행이 생각나요.",
      en: "It reminds me of long car rides with my dad.",
    },
    {
      pattern: "I'd recommend it to anyone who [...].",
      ko: "추리물을 즐기는 사람이라면 누구에게나 그걸 추천하고 싶어요.",
      en: "I'd recommend it to anyone who enjoys a good mystery.",
    },
  ],
  build: [
    "I'm really into a hospital drama.",
    "I'm really into a hospital drama these days because the characters feel real.",
    "I'm really into a hospital drama these days because the characters feel real, and it reminds me of my first job as a nurse.",
  ],
  change: [
    ["저는 요즘 음악 다큐멘터리에 푹 빠져 있어요.", "I'm really into music documentaries these days."],
    ["제 여동생이 추천해 줘서 저는 요즘 한 인디 밴드에 푹 빠져 있어요.", "I'm really into an indie band these days because my sister recommended them."],
    ["그건 우주에서 길을 잃은 택배 기사에 관한 이야기예요.", "It's a story about a delivery driver who gets lost in space."],
    ["그건 다시 노래하는 법을 배우는 할머니에 관한 이야기예요.", "It's a story about a grandmother who learns to sing again."],
    ["가사가 저를 위로해 줘서 저는 그 노래를 수백 번 들었어요.", "I've heard that song hundreds of times because the lyrics comfort me."],
    ["배우들이 매번 달라서 저는 그 뮤지컬을 세 번 봤어요.", "I've seen that musical three times because the actors change every time."],
    ["그걸 보면 제 고등학교 시절 기숙사가 생각나요.", "It reminds me of my high school dormitory."],
    ["그걸 들으면 제가 군대에 있던 겨울이 생각나요.", "It reminds me of the winter I spent in the army."],
    ["힘든 한 주를 보낸 사람이라면 누구에게나 그걸 추천하고 싶어요.", "I'd recommend it to anyone who's had a hard week."],
    ["무서운 영화를 못 보는 사람이라면 누구에게나 그걸 추천하고 싶어요.", "I'd recommend it to anyone who can't watch scary movies."],
  ],
  translate: [
    ["저는 요즘 요리 경연 프로그램에 푹 빠져 있어요.", "I'm really into cooking competition shows these days."],
    ["그건 처음으로 도시로 이사 온 농부에 관한 이야기예요.", "It's a story about a farmer who moves to the city for the first time."],
    ["영어 연습에 도움이 돼서 저는 그 시리즈를 두 번 봤어요.", "I've watched the series two times because it helps me practice English."],
    ["그걸 보면 제가 자란 바닷가 마을이 생각나요.", "It reminds me of the seaside town where I grew up."],
    ["역사에 관심이 있는 사람이라면 누구에게나 그걸 추천하고 싶어요.", "I'd recommend it to anyone who's interested in history."],
    ["저는 요즘 클래식 기타 음악에 푹 빠져 있어서, 매일 밤 그걸 들어요.", "I'm really into classical guitar music these days, so I listen to it every night."],
    ["저는 원래 액션 영화를 좋아하지만, 요즘은 로맨틱 코미디에 푹 빠져 있어요.", "I usually like action movies, but I'm really into romantic comedies these days."],
    ["그건 바다 위에서 일어난 일을 숨기는 선장에 관한 이야기예요.", "It's a story about a captain who hides what happened at sea."],
    ["그건 같은 아파트에 살지만 서로 한 번도 말을 하지 않는 이웃들에 관한 이야기예요.", "It's a story about neighbors who live in the same building but never talk to each other."],
    ["제 아들이 그 만화 영화를 아주 좋아해서 저는 그걸 스무 번쯤 봤어요.", "I've seen that cartoon about twenty times because my son loves it."],
    ["그 밴드는 라이브가 정말 놀라워서 저는 그들의 콘서트에 다섯 번 갔어요.", "I've been to their concerts five times because they're amazing live."],
    ["그 노래를 좋아하는 이유는 그걸 들으면 제 결혼식 날이 생각나기 때문이에요.", "I like the song because it reminds me of my wedding day."],
    ["그걸 보면 어릴 때 할아버지가 해 주시던 이야기들이 생각나요.", "It reminds me of the stories my grandfather told me when I was little."],
    ["출퇴근 시간이 긴 사람이라면 누구에게나 그걸 추천하고 싶어요.", "I'd recommend it to anyone who has a long commute."],
    ["조금 슬프지만, 가족을 그리워하는 사람이라면 누구에게나 그걸 추천하고 싶어요.", "It's a little sad, but I'd recommend it to anyone who misses their family."],
  ],
  listening: [
    ["저는 요즘 팟캐스트에 푹 빠져 있어서, 운전할 때 음악을 거의 안 들어요.", "I'm really into podcasts these days, so I hardly listen to music when I drive."],
    ["그건 축구팀을 맡게 되지만 규칙을 하나도 모르는 선생님에 관한 이야기예요.", "It's a story about a teacher who has to coach a soccer team but doesn't know any of the rules."],
    ["볼 때마다 새로운 걸 발견해서 저는 그 영화를 여섯 번 봤어요.", "I've watched that film six times because I notice something new every time."],
    ["그걸 들으면 친구들과 제가 해변에서 기타를 치던 여름이 생각나요.", "It reminds me of the summer when my friends and I played guitar on the beach."],
    ["크게 웃고 싶은데 시간이 많지 않은 사람이라면 누구에게나 그걸 추천하고 싶어요.", "I'd recommend it to anyone who wants a good laugh but doesn't have much time."],
  ],
  conversation: [
    ["What kind of music have you been listening to lately?", "I'm really into Brazilian guitar music these days. It's soft and warm, so I play it while I'm cooking dinner. I don't understand the words, but that actually helps me relax."],
    ["What's the last movie you saw, and what was it about?", "I saw a Korean film called The Lighthouse Road last weekend. It's a story about a mailman who delivers a letter thirty years late. It was slow, but the last scene made me cry."],
    ["Is there a movie you've seen more than once?", "Yes, there's an old time-travel comedy. I've watched it at least seven times because it's funny even when I know what's coming. My brother and I can say most of the lines."],
    ["Is there a song that brings back memories for you?", "There's an old ballad that my mom used to sing while she was hanging up the laundry. It reminds me of our first apartment. Whenever I hear it, I call her."],
    ["Can you recommend a show for me to watch?", "Sure, try a show about a family that runs a tiny hotel. I'd recommend it to anyone who likes warm, funny stories. Each episode is only thirty minutes, so it's easy to finish."],
    ["Do you prefer watching movies at home or at the theater?", "I like watching them at home because I can pause whenever I want. But if it's a movie with great sound, I go to the theater, since my TV is pretty small."],
    ["When and where do you usually listen to music?", "I mostly listen to music on the bus, because my ride takes forty minutes. In the morning, I choose something fast to wake me up, but on the way home, I like quiet piano pieces."],
    ["Who's your favorite actor, and why do you like him or her?", "My favorite is an actress who mostly plays detectives. She doesn't talk much in her roles, but you can see everything in her eyes. I've seen her on stage once, and she was even better."],
    ["Have you ever been disappointed by a movie or a show?", "Yes, I was disappointed by a fantasy show last year. The first season was great, but the ending felt really rushed. I'd waited two years for it, so I was pretty annoyed."],
    ["How has your taste in music changed over the years?", "In middle school, I only listened to loud rock music, and my parents hated it. Now I'm in my forties, and I like calm songs with good lyrics. I still play the old albums when I clean, though."],
  ],
  speaking: [
    [
      "Tell me about a movie or a TV show you like. What is it about, and why do you like it?",
      "I'm really into a Korean drama called Second Lunch these days. It's a story about a retired bus driver who opens a small restaurant with his daughter. At first, they fight about everything because he wants to cook old-style food and she wants to sell pasta. Little by little, though, they start to understand each other. I've watched the first episode three times because the scene where they burn the rice is so funny. It also reminds me of my own dad, who's quiet but always leaves fruit on my desk. I usually watch it on Sunday nights with my husband, and we talk about it over tea. The story is simple, but the characters feel like real people. I'd recommend it to anyone who wants to feel good before a busy week.",
    ],
    [
      "Tell me about a concert, a play or a movie that you remember well. When did you go, who were you with, and what made it special?",
      "The concert I remember best was an outdoor jazz show in Daegu two summers ago. I went with two friends from my old job because one of them had won free tickets on the radio. We sat on the grass near the back, and we'd brought some gimbap and cold drinks. About thirty minutes after the show started, it began to rain. I thought everyone would leave, but the singer just smiled and kept singing, so we all stayed. People we didn't know shared their umbrellas with us. By the last song, everyone was wet and dancing. I've listened to that song many times since then because it reminds me of that night. I caught a cold the next day, but I didn't mind at all. It was one of the happiest evenings of my life.",
    ],
  ],
  mistakes: [
    ["I'm really into watch crime dramas these days.", "I'm really into watching crime dramas these days.", "into는 전치사라서 뒤에 명사나 -ing 형태가 와요."],
    ["I saw that movie three times so far.", "I've seen that movie three times so far.", "so far(지금까지)의 횟수는 현재완료로 말해요."],
    ["This song reminds me my college days.", "This song reminds me of my college days.", "'~을 떠올리게 하다'는 remind me of예요. of를 빼면 안 돼요."],
    ["I'd recommend it to anyone who like comedies.", "I'd recommend it to anyone who likes comedies.", "anyone은 단수라서 동사에 -s를 붙여요."],
    ["The ending was so shocked that nobody moved.", "The ending was so shocking that nobody moved.", "결말이 충격을 주는 것이라서 shocking이에요. shocked는 사람이 느끼는 감정이에요."],
    ["It's a story about a man who lose his memory.", "It's a story about a man who loses his memory.", "who가 가리키는 a man이 단수라서 loses라고 해야 해요."],
    ["I enjoy to listen to music on the train.", "I enjoy listening to music on the train.", "enjoy 뒤에는 to 부정사가 아니라 -ing 형태가 와요."],
    ["I listen music while I'm washing the dishes.", "I listen to music while I'm washing the dishes.", "listen은 뒤에 듣는 대상이 오면 to가 필요해요."],
  ],
  challenge: {
    translate: [
      ["저는 요즘 법정 드라마에 푹 빠져 있는데, 줄거리가 자주 바뀌어서 누가 거짓말을 하는지 절대 알 수가 없어요.", "I'm really into a courtroom drama these days, and the plot changes so often that I can never tell who's lying."],
      ["그건 전쟁 중에 헤어졌다가 오십 년 뒤에 기차역에서 우연히 만나는 두 친구에 관한 이야기예요.", "It's a story about two friends who are separated during a war and meet by chance at a train station fifty years later."],
      ["잠이 안 올 때마다 그 앨범을 틀어서 저는 그걸 적어도 백 번은 들었어요.", "I've listened to that album at least a hundred times because I play it whenever I can't fall asleep."],
      ["영화 자체는 평범했지만, 그걸 보면 제가 처음 혼자 살았던 동네가 생각나서 좋았어요.", "The movie itself was ordinary, but I liked it because it reminds me of the neighborhood where I first lived alone."],
      ["처음 몇 회는 조금 느리지만, 등장인물이 많은 이야기를 좋아하는 사람이라면 누구에게나 그걸 추천하고 싶어요.", "The first few episodes are a little slow, but I'd recommend it to anyone who likes stories with a lot of characters."],
    ],
    converse: [
      ["What's a show that everyone around you is watching right now? What is it about, and what do you think of it?", "Everyone at my office is watching a dating show where the couples have to run a farm together. They get up at five and take care of cows, so nobody looks perfect. I thought it would be silly at first, but now I'm really into it. I like it because people show their real personalities when they're tired. We talk about it at lunch every Monday."],
      ["Think of a singer or band you like. How did you first hear about them, and how do you usually enjoy their music?", "I like a folk duo from Jeju. I first heard them about four years ago, when a taxi driver was playing their CD. I asked him for the name and wrote it on my hand. These days, I listen to them when I'm walking my dog, and I've seen them live twice. Their songs are simple, so I'd recommend them to anyone who needs a quiet moment."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "가장 좋아하는 영화의 줄거리를 It's a story about으로 시작해 세 문장으로 말하기",
    "I've ... times because로 여러 번 보거나 들은 것 세 가지 말하기",
    "들으면 추억이 떠오르는 노래 한 곡을 골라 It reminds me of로 네 문장 말하기",
  ],
};

export default lesson;
