import type { LessonSource } from "../source";

const lesson: LessonSource = {
  title: "Describing people",
  titleKo: "사람 묘사하기",
  objective: "Describe what someone looks like, how you know them and why you get along.",
  objectiveKo: "사람의 외모와 알게 된 사이, 잘 지내는 이유를 연결해서 설명한다.",
  grammarNote:
    "사람을 묘사할 때는 외모(has, wears), 알고 지낸 기간(We've known each other since), 잘 맞는 이유(get along well because), 역할(is the one who), 나에게 주는 영향(always makes me) 순서로 이어 가면 답변이 저절로 길어져요. 머리 모양이나 눈처럼 타고난 것은 has, 옷이나 안경은 wears를 써요. 한국어의 '알고 지낸 지 10년 됐어요'를 We know each other로 옮기는 실수가 많은데, 과거부터 지금까지 이어지므로 현재완료를 써야 해요. makes me 뒤에는 to 없이 동사원형이나 형용사가 와요. nice, kind 같은 형용사만 나열하지 않고 이유와 예를 붙이면 IM3-IH에 가까워져요.",
  board: [
    {
      pattern: "[...] has [...] and always wears [...].",
      ko: "제 사촌은 짧은 곱슬머리이고 항상 동그란 안경을 써요.",
      en: "My cousin has short curly hair and always wears round glasses.",
    },
    {
      pattern: "We've known each other since [...].",
      ko: "우리는 같은 초등학교에 다닐 때부터 알고 지냈어요.",
      en: "We've known each other since we were in the same elementary school.",
    },
    {
      pattern: "We get along well because [...].",
      ko: "우리는 둘 다 말하는 것보다 듣는 걸 더 좋아해서 잘 지내요.",
      en: "We get along well because we both like listening more than talking.",
    },
    {
      pattern: "[...] is the one who [...].",
      ko: "우리 가족 모임을 전부 계획하는 사람은 우리 누나예요.",
      en: "My older sister is the one who plans all our family get-togethers.",
    },
    {
      pattern: "[...] always makes me [...].",
      ko: "제 룸메이트는 제가 힘든 하루를 보냈을 때 항상 저를 웃게 해 줘요.",
      en: "My roommate always makes me laugh when I've had a bad day.",
    },
  ],
  build: [
    "My uncle has gray hair.",
    "My uncle has gray hair and always wears a fishing vest.",
    "My uncle has gray hair and always wears a fishing vest, even though he only goes fishing about twice a year.",
  ],
  change: [
    ["제 상사는 목소리가 크고 항상 어두운색 정장을 입어요.", "My boss has a loud voice and always wears a dark suit."],
    ["제 조카는 볼이 통통하고 항상 공룡 모자를 써요.", "My nephew has chubby cheeks and always wears a dinosaur hat."],
    ["우리는 부산에서 같이 군 복무를 했을 때부터 알고 지냈어요.", "We've known each other since we did our military service together in Busan."],
    ["우리는 우리 아이들이 같은 유치원에 다니기 시작했을 때부터 알고 지냈어요.", "We've known each other since our kids started going to the same kindergarten."],
    ["우리는 유머 감각이 비슷해서 잘 지내요.", "We get along well because we have a similar sense of humor."],
    ["우리는 사소한 일로 절대 다투지 않아서 잘 지내요.", "We get along well because we never argue about small things."],
    ["저에게 운전하는 법을 가르쳐 준 사람은 우리 아버지예요.", "My father is the one who taught me how to drive."],
    ["사무실에서 모두의 생일을 기억하는 사람은 수진 씨예요.", "Sujin is the one who remembers everyone's birthday at the office."],
    ["우리 할머니는 제가 배부를 때도 항상 저를 더 먹게 하세요.", "My grandmother always makes me eat more even when I'm full."],
    ["제 딸은 짧은 메시지로 항상 저를 행복하게 해 줘요.", "My daughter always makes me happy with her little messages."],
  ],
  translate: [
    ["우리 이웃은 긴 은발이고 항상 알록달록한 스카프를 둘러요.", "My neighbor has long silver hair and always wears a colorful scarf."],
    ["우리는 대학교 첫 주부터 알고 지냈어요.", "We've known each other since the first week of college."],
    ["우리는 둘 다 야구를 정말 좋아해서 잘 지내요.", "We get along well because we're both crazy about baseball."],
    ["제 노트북이 고장 나면 고쳐 주는 사람은 제 남동생이에요.", "My younger brother is the one who fixes my laptop when it breaks."],
    ["우리 코치님은 항상 제가 자신감을 느끼게 해 주세요.", "My coach always makes me feel confident."],
    ["그 배달 기사님은 미소가 따뜻하고 항상 노란 조끼를 입으세요.", "The delivery driver has a warm smile and always wears a yellow vest."],
    ["제 여동생은 팔에 작은 문신이 있고 항상 검은색 옷을 입어요.", "My younger sister has a small tattoo on her arm and always wears black."],
    ["우리는 2015년에 제가 이 회사에 들어왔을 때부터 알고 지냈어요.", "We've known each other since I joined this company in 2015."],
    ["우리는 여행 중에 같은 호스텔에 묵었을 때부터 알고 지냈어요.", "We've known each other since we stayed at the same hostel on a trip."],
    ["우리는 서로에게 솔직해서 잘 지내요.", "We get along well because we're honest with each other."],
    ["그녀는 조용하고 저는 말이 많아서 우리는 잘 지내요.", "We get along well because she's quiet and I'm talkative."],
    ["제가 가게를 여는 걸 도와준 사람은 제 아내예요.", "My wife is the one who helped me open my shop."],
    ["우리가 말다툼할 때 먼저 사과하는 사람은 민호예요.", "Minho is the one who apologizes first when we argue."],
    ["우리 치과 의사 선생님은 친절하시지만, 항상 저를 긴장하게 만드세요.", "My dentist always makes me nervous, even though he's kind."],
    ["우리 어머니는 추운 날에 항상 저에게 두꺼운 외투를 입게 하세요.", "My mother always makes me wear a thick coat on cold days."],
  ],
  listening: [
    ["우리 할아버지는 하얀 수염이 있고, 집 안에서도 항상 똑같은 갈색 모자를 쓰세요.", "My grandfather has a white beard and always wears the same brown hat, even inside the house."],
    ["우리는 열두 살 때부터 알고 지냈지만, 고등학교에 가서야 친한 친구가 됐어요.", "We've known each other since we were twelve, but we only became close friends in high school."],
    ["우리는 둘 다 맛있는 음식을 좋아하고 줄 서서 기다리는 걸 싫어하지 않아서 잘 지내요.", "We get along well because we both love good food and don't mind waiting in line for it."],
    ["직장에서 제가 실수를 하면 저를 도와주는 사람은 우리 팀장님이에요.", "My team leader is the one who helps me whenever I make a mistake at work."],
    ["제 친구 다니엘은 만나기 전에 전화해서 항상 저를 제시간에 오게 만들어요.", "My friend Daniel always makes me come on time by calling me before we meet."],
  ],
  conversation: [
    ["Which of your friends stands out the most, and what does she or he look like?", "She has a round face and really long black hair. She's shorter than me, but people always notice her first because she wears bright colors every day."],
    ["How did you first meet your closest coworker?", "We met at a training session six years ago. I couldn't find the right room, and he was lost too, so we walked around the building together. We've been friends since then."],
    ["Who in your family are you most similar to?", "I'm most similar to my dad. We both have big eyes and we're both a little stubborn. When we disagree about something, my mom just leaves the room and waits."],
    ["Tell me about a neighbor you know well.", "Mr. Jang lives right below me, and he's a retired bus driver. He's the one who fixes everyone's bikes in our building. I sometimes bring him fruit because he never takes any money."],
    ["What kind of person do you get along with easily?", "I get along with people who are relaxed and don't plan everything. My job is pretty stressful, so on weekends I like being with someone who can just laugh and take a walk."],
    ["Describe a teacher you still remember.", "My sixth-grade teacher had a deep voice and always wore a bow tie. He looked strict, but he was actually really funny. He read us a ghost story every Friday if we finished our work."],
    ["Who do you usually talk to when you're worried about something?", "I usually call my older sister because she listens until I'm finished. She doesn't always give me an answer, but she always makes me feel calmer. Sometimes we talk for an hour."],
    ["What do you and your friends usually do when you get together?", "There are four of us, and we usually play board games at Hyunwoo's place. He's the one who explains the rules because the rest of us are too lazy to read them."],
    ["Is there someone at your work or school who is difficult to deal with?", "There's one person on my team who always changes his mind at the last minute. He isn't a bad person, but it's tiring, so now I ask him to put everything in an email."],
    ["Tell me about a child in your family or neighborhood.", "My niece just turned five, and she has two missing front teeth. She asks questions all day long, like why fish don't sleep in beds. She makes me see things in a new way."],
  ],
  speaking: [
    [
      "Tell me about one of your friends. What does he or she look like, and how did you become friends?",
      "I'd like to talk about my friend Taeyang. He has broad shoulders and a shaved head, and he always wears a leather jacket, so he looks kind of scary at first. But he's actually one of the gentlest people I know. We've known each other since our first year of high school, when the teacher made us sit together. At first, we didn't talk much. Then one day I forgot my lunch, and he gave me half of his without saying anything. After that, we ate together every day. These days, he runs a small pet grooming shop in Daejeon, and I visit him about once a month. We get along well because we're both quiet, and we don't feel strange when nobody is talking. He always makes me feel comfortable, and I think that's why we're still so close.",
    ],
    [
      "Describe a family member you spend a lot of time with. What is that person like, and what do you do together?",
      "I spend a lot of time with my mother-in-law because she lives in the same apartment complex. She's in her late sixties, and she has short permed hair and always wears a purple jacket. She's full of energy, so it's hard to keep up with her. She's the one who taught me how to make kimchi after I got married. My first batch was way too salty, but she just laughed and told me to add some radish. On Tuesday mornings, we go swimming together at the community center, and then we have noodles nearby. We don't agree on everything. For example, she thinks I spend too much on coffee. But we get along well because she always asks for my opinion. She always makes me want to stay active when I get older.",
    ],
  ],
  mistakes: [
    ["My brother is tall and wears short hair.", "My brother is tall and has short hair.", "머리 모양은 입거나 쓰는 것이 아니라서 wear가 아니라 have를 써요."],
    ["We know each other since middle school.", "We've known each other since middle school.", "since가 있고 지금까지 이어지는 관계이므로 현재완료를 써요."],
    ["My manager always makes me to work late.", "My manager always makes me work late.", "make + 사람 뒤에는 to 없이 동사원형을 써요."],
    ["She is the one who help me with my homework.", "She is the one who helps me with my homework.", "who가 가리키는 the one이 단수라서 동사에 -s를 붙여요."],
    ["I get along well my coworkers on the sales team.", "I get along well with my coworkers on the sales team.", "뒤에 사람이 오면 get along with라고 해야 해요."],
    ["My aunt is very kindness to everyone.", "My aunt is very kind to everyone.", "kindness는 명사예요. 성격을 말할 때는 형용사 kind를 써요."],
    ["He resembles with his father a lot.", "He resembles his father a lot.", "resemble은 전치사 없이 바로 목적어를 써요."],
    ["She has a long hair and brown eyes.", "She has long hair and brown eyes.", "머리카락 전체를 말할 때 hair는 셀 수 없어서 a를 붙이지 않아요."],
  ],
  challenge: {
    translate: [
      ["우리 삼촌은 콧수염이 있고 여름에도 항상 긴소매 셔츠를 입어서, 사람들 속에서 찾기가 쉬워요.", "My uncle has a mustache and always wears long-sleeved shirts, even in summer, so he's easy to find in a crowd."],
      ["우리는 부모님들이 나란히 가게를 하셨을 때부터 알고 지냈고, 그래서 그는 저에게 형제 같아요.", "We've known each other since our parents had shops next to each other, so he's like a brother to me."],
      ["우리는 성격이 아주 다르지만, 서로의 시간을 존중하기 때문에 잘 지내요.", "Our personalities are very different, but we get along well because we respect each other's time."],
      ["제가 직장을 그만두고 싶었을 때 저에게 조언을 해 준 사람은 예전 동료인 은지예요.", "Eunji, a former coworker, is the one who gave me advice when I wanted to quit my job."],
      ["제 아들은 제가 피곤해도 항상 밖에 나가고 싶게 만드는데, 새로운 것을 발견하면 정말 신나 하기 때문이에요.", "My son always makes me want to go outside even when I'm tired because he gets so excited about new things."],
    ],
    converse: [
      ["Think of someone you didn't like at first but like now. What was your first impression, and what changed your mind?", "When I first met my roommate Junseo, I thought he was cold because he never smiled or said good morning. Then I got the flu during my first winter in the dorm. He's the one who bought me medicine and made me rice porridge. I realized that he was just shy. Now we get along well, and we even share a car to work."],
      ["Who do you respect the most? What is that person like, and what have you learned from him or her?", "I respect my aunt the most. She has a small frame and always wears running shoes because she's a nurse and never sits down. She raised two kids and still finished her master's degree at forty-five. I've learned from her that it's never too late to start something. When I want to give up, I think about her studying at the kitchen table."],
    ],
  },
  homework: [
    "D01을 60초 동안 녹음하기",
    "가족 한 명과 친구 한 명의 외모를 has와 wears를 써서 각각 두 문장으로 말하기",
    "We've known each other since로 시작하는 문장 세 개 쓰기",
    "성격 형용사 다섯 개를 고르고 각각 이유나 예를 한 문장씩 붙이기",
  ],
};

export default lesson;
