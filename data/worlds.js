/* ==========================================================================
   Talkbuddy — Beijing 3-World Game Data & Buddy Copilot Director Scripts
   ========================================================================== */

window.TALKBUDDY_WORLDS = [
  /* ------------------------------------------------------------------------
     WORLD 1: TRAVEL — SURVIVE 7 DAYS IN BEIJING (Pixar 3D Miniature Style)
     ------------------------------------------------------------------------ */
  {
    id: 'travel',
    tabLabel: '🧋 Travel',
    tabShort: '01 TRAVEL',
    worldName: 'Survive 7 Days in Beijing',
    worldNameCn: '北京奇幻 7 日通关',
    themeClass: 'theme-travel',
    artStyleBadge: 'Pixar 3D Miniature · Beijing',
    mapImage: 'assets/map-travel-beijing.jpg',
    sceneImage: 'assets/scene-travel-boba.jpg',
    accentColor: '#FF6B4A',
    accentSecondary: '#14B8A6',
    learner: { name: 'Alex', city: 'NYC', time: '9:15 AM' },
    buddy: {
      name: 'Leo',
      city: 'Beijing · Haidian',
      school: 'Tsinghua / Haidian Univ.',
      time: '9:15 PM',
      greeting: '你好！走，喝奶茶去！',
      avatarEmoji: '🧋',
      avatarBg: 'linear-gradient(135deg, #0D9488, #F59E0B)'
    },
    meterName: 'Survival XP',
    meterIcon: '🧋',
    mapNodes: [
      {
        id: 1,
        x: 24,
        y: 59,
        code: 'DAY 1',
        title: 'Hutong Boba Shop',
        titleCn: '胡同网红奶茶小店',
        icon: '🧋',
        playable: true,
        buddyLine: 'Leo · Online 🧋',
        preview: 'Master "Shǎo bīng, wēi táng" & survive a sold-out topping twist!'
      },
      {
        id: 2,
        x: 53,
        y: 62,
        code: 'DAY 2',
        title: 'Gui Street Night BBQ',
        titleCn: '簋街夜市大排档',
        icon: '🍢',
        playable: true,
        buddyLine: 'Leo · Online 🍢',
        preview: 'Order late-night skewers, survive the "mild spicy" trap & scan QR pay.'
      },
      {
        id: 3,
        x: 50,
        y: 28,
        code: 'DAY 3',
        title: 'Forbidden City Moat',
        titleCn: '故宫角楼日落问路',
        icon: '🏯',
        playable: true,
        buddyLine: 'Leo · Ready 🏯',
        preview: 'Chat with Beijing locals at sunset & bargain at a hutong market.'
      },
      {
        id: 4,
        x: 79,
        y: 38,
        code: 'BOSS',
        title: 'CBD Skyline Rooftop',
        titleCn: '国贸大裤衩夜景终章',
        icon: '🌃',
        playable: true,
        buddyLine: 'Leo · Rooftop 👑',
        preview: '10-minute unscripted rooftop hangout overlooking Beijing CBD.'
      }
    ],
    questChecklist: [
      { id: 'q1', label: 'Unlock 3+ Beijing Boba Slang Cards', cn: '成功说出 3 个以上本关地道表达' },
      { id: 'q2', label: 'Survive the Sold-Out Plot Twist', cn: '接住「珍珠卖完」店员突发反转' },
      { id: 'q3', label: 'Discover 1 Real Beijing Fun Fact', cn: '聊出 1 个关于北京/对方城市的真事' }
    ],
    phases: [
      {
        id: 'vibe',
        short: '01 Vibe',
        duration: '03:00',
        title: 'Hutong Arrival · Vibe Check',
        subtitle: 'You just landed in Beijing and walked into a sunny hutong tea shop. Pick your daily fuel!',
        vibeOptions: [
          { id: 'coffee', icon: '☕', label: 'Iced Americano', cn: '冰美式续命', reaction: 'Leo laughs: “Classic! Wait till you try Beijing iced jasmine boba for $2!”' },
          { id: 'boba', icon: '🧋', label: 'Brown Sugar Boba', cn: '黑糖波霸奶茶', reaction: 'Leo cheers: “Yes!! You are about to order like a true Beijing local!”' },
          { id: 'tea', icon: '🍵', label: 'Oolong / Matcha', cn: '清爽乌龙茶', reaction: 'Leo nods: “Pro move! Beijing tea shops are insane for fresh oolong!”' }
        ],
        copilot: {
          goal: '30 秒内破冰让老外笑出来，绝不讲语法！',
          sayCn: '“Hi Alex! Welcome to Beijing! 我是 Leo，在北京海淀读大学。今天带你打卡第一站——胡同奶茶店！”',
          rescueEn: '“Hey! Don’t worry about tones today—just imagine we’re actually walking into a cool Beijing tea shop together!”',
          fallbackTwoChoice: '如果老外没接住，立刻用二选一问：“Are you more of a Coffee person ☕, or a Tea/Boba person 🧋?”',
          tip: '老外选完后，顺口聊聊你自己平时最爱喝喜茶/霸王茶姬/一点点的哪一款，瞬间拉近距离。'
        }
      },
      {
        id: 'phrases',
        short: '02 Gear Up',
        duration: '05:00',
        title: 'Your Beijing Ordering Chain · 词成链',
        subtitle: 'Not random vocab! These 4 phrases connect into one real Beijing ordering flow.',
        storyChainHint: '起手点单 → 定制冰糖 → 临时换料 → 喝完夸爆',
        phrases: [
          {
            id: 't1',
            stepTag: '1 · Open Order',
            syllables: [
              { p: 'Wǒ', t: 3 }, { p: 'yào', t: 4 }, { p: 'yī', t: 1 },
              { p: 'bēi', t: 1 }, { p: 'nǎi', t: 3 }, { p: 'chá', t: 2 }
            ],
            hanzi: '我要一杯奶茶',
            english: "I'd like a cup of milk tea",
            literal: 'I want one cup milk-tea',
            speak: '我要一杯奶茶'
          },
          {
            id: 't2',
            stepTag: '2 · Local Secret Code',
            syllables: [
              { p: 'Shǎo', t: 3 }, { p: 'bīng,', t: 1 }, { p: 'wēi', t: 1 }, { p: 'táng', t: 2 }
            ],
            hanzi: '少冰，微糖',
            english: 'Less ice, 30% sugar (the local gold standard!)',
            literal: 'Less ice, micro sugar',
            speak: '少冰，微糖'
          },
          {
            id: 't3',
            stepTag: '3 · Custom Swap',
            syllables: [
              { p: 'Bù', t: 4 }, { p: 'yào', t: 4 }, { p: 'zhēn', t: 1 }, { p: 'zhū,', t: 1 },
              { p: 'jiā', t: 1 }, { p: 'nǎi', t: 3 }, { p: 'gài', t: 4 }
            ],
            hanzi: '不要珍珠，加奶盖',
            english: 'No boba pearls, add cheese foam',
            literal: 'No pearls, add milk-cap',
            speak: '不要珍珠，加奶盖'
          },
          {
            id: 't4',
            stepTag: '4 · Native Reaction',
            syllables: [
              { p: 'Tài', t: 4 }, { p: 'hǎo', t: 3 }, { p: 'hē', t: 1 }, { p: 'le!', t: 0 },
              { p: 'Zhēn', t: 1 }, { p: 'xiāng!', t: 1 }
            ],
            hanzi: '太好喝了！真香！',
            english: 'So good!! Tastes/smells incredible!',
            literal: 'Too good-to-drink! Really fragrant!',
            speak: '太好喝了！真香！'
          }
        ],
        copilot: {
          goal: '按“点单→冰糖→换料→喝完夸赞”串讲，老外每跟读成功一句，立刻点右侧「✅ 点亮解锁」给他发 XP！',
          sayCn: '“你看这 4 句连起来就是一个完整点单流程！跟我念一遍最酷的本地暗语：Shǎo bīng, wēi táng！”',
          rescueEn: '“Awesome! In Beijing, almost nobody orders full sugar. If you say ‘Shǎo bīng, wēi táng’, the cashier will think you live here!”',
          fallbackTwoChoice: '声调别死抠！只要大概听懂就大夸特夸：“Nailed it! 9 out of 10—let’s unlock this card!”',
          tip: '每点一次「点亮」，老外屏幕都会弹出 +30 XP 成就动效，多用它给正反馈！'
        }
      },
      {
        id: 'roleplay',
        short: '03 Roleplay',
        duration: '08:00',
        title: 'Live Hutong Boba Counter · 实时拼单实战',
        subtitle: 'Leo plays the fast-talking Beijing barista. Build your custom cup below, then say your order live!',
        roleplayType: 'bobaBuilder',
        twist: {
          badge: '⚡ BEIJING RUSH HOUR TWIST',
          title: 'OMG! Boba Pearls Just Sold Out!! 😱',
          cn: '店员语速飞快：“不好意思同学，珍珠刚卖完！换芝士奶盖还是椰果？要袋子吗？扫微信还是支付宝？”',
          prompt: 'Quick! Tell Leo you want to switch to Cheese Foam (nǎigài) or Coconut Jelly (yēguǒ)!',
          comebacks: [
            { audioId: 't_twist1', pinyin: 'Bùyào zhēnzhū, jiā nǎigài!', hanzi: '不要珍珠，加奶盖！', en: 'No pearls, add cheese foam!', speak: '不要珍珠，加奶盖' },
            { audioId: 't_twist2', pinyin: 'Hǎo de, huàn yēguǒ ba!', hanzi: '好的，换椰果吧！', en: 'Okay, swap to coconut jelly!', speak: '好的，换椰果吧' }
          ]
        },
        copilot: {
          goal: '你演北京奶茶店店员，先让老外在屏幕上拼好自己的奶茶并念出来；念完后立刻点下方「⚡ 甩出剧情反转卡」！',
          sayCn: '“欢迎光临！请问喝点什么？要什么冰度和糖度呀？”（老外说完后，点反转卡演珍珠卖完！）',
          rescueEn: '“Oh no, plot twist! The pearls just sold out! Don’t panic—check the card on screen and swap your topping!”',
          fallbackTwoChoice: '老外卡壳时给二选一：“Do you want Cheese Foam (nǎigài) or Coconut Jelly (yēguǒ)?”',
          tip: '反转通关后，点一下「🧋 干杯」按钮一起庆祝喝到第一口，顺便勾掉任务 2！'
        }
      },
      {
        id: 'realtalk',
        short: '04 Real Talk',
        duration: '06:00',
        title: 'Real Talk · Beijing vs. Your City',
        subtitle: 'Drop the script! Mix English & your new Mandarin words freely.',
        prompts: [
          {
            tag: '💸 Price Shock',
            q: 'A craft boba in Beijing is ¥16 (~$2.20). How much is an iced latte or boba in your city?',
            hint: 'Try slipping in: “Tài guì le (太贵了 - too expensive)” or “Zhēn xiāng!”'
          },
          {
            tag: '🏙️ Local Life',
            q: 'If you came to Beijing for 48 hours, what’s the #1 street food or spot you’d drag Leo to?',
            hint: 'No strict rules—Chinglish flow is the best way to level up!'
          }
        ],
        copilot: {
          goal: '这是老外决定“下次还约不约你”的黄金 6 分钟！放下课件像真朋友一样聊物价和北京生活。',
          sayCn: '“其实北京这杯只要 16 块人民币，差不多两美元！你们那边一杯星巴克多少钱啊？”',
          rescueEn: '“Wait, $7 for one iced latte?! That’s crazy! In Beijing you can get boba AND a jianbing crepe for $3!”',
          fallbackTwoChoice: '如果聊得有点静，抛出：“What’s the weirdest drink flavor you’ve ever tried in your country?”',
          tip: '一边聊一边在右侧「交接小纸条」勾 2 个他的特点（比如爱甜食/想来北京看长城），下节课会用到！'
        }
      },
      {
        id: 'wrap',
        short: '05 Clear!',
        duration: '03:00',
        title: 'STAGE 1 CLEAR · Beijing Explorer!',
        subtitle: 'You survived your first Beijing Hutong order. Pick your Day 2 route below!',
        souvenirStamp: 'BEIJING HUTONG · CLEARED',
        defaultBuddyNote: 'Your “Shǎo bīng, wēi táng” sounded smoother than half of Beijing! Can’t wait for Day 2! 🧋',
        nextBranches: [
          { id: 'guijie', icon: '🦞', title: 'Route A · 簋街凌晨麻辣小龙虾', desc: 'Survive Beijing’s legendary midnight food street & spice test!' },
          { id: 'nanluogu', icon: '🍡', title: 'Route B · 胡同糖葫芦与扫码大冒险', desc: 'Try candied hawthorns & master WeChat/Alipay street talk!' }
        ],
        copilot: {
          goal: '收尾留住“意犹未尽”感！夸他今天表现，提醒他投票选 Day 2 路线，然后点「🎉 确认盖章通关」！',
          sayCn: '“今天太棒了！你刚刚真的用中文点完了一杯地道的北京奶茶！选一下明天想去簋街还是胡同呀？”',
          rescueEn: '“You crushed Stage 1! Pick which Beijing street we explore next—I’ll remember your favorite drink for Day 2!”',
          fallbackTwoChoice: '提醒他截屏保存战利品海报卡，顺便问一句：“Same time next week for Day 2?”',
          tip: '记得写完 1 句交接小纸条，然后点击「🏆 盖章通关并返回北京地图」看路线解锁动效！'
        }
      }
    ]
  },

  /* ------------------------------------------------------------------------
     WORLD 2: ROMANCE — FIRST DATE IN BEIJING (Shinkai Sunset Urban RPG)
     ------------------------------------------------------------------------ */
  {
    id: 'romance',
    tabLabel: '❤️ Romance',
    tabShort: '02 DATING',
    worldName: 'First Date in Beijing',
    worldNameCn: '京城心动恋综指南',
    themeClass: 'theme-romance',
    artStyleBadge: 'Shinkai Sunset RPG · Beijing',
    mapImage: 'assets/map-romance-beijing.jpg',
    sceneImage: 'assets/scene-romance-cafe.jpg',
    accentColor: '#FF4F79',
    accentSecondary: '#FFB84D',
    learner: { name: 'Alex', city: 'NYC', time: '9:15 AM' },
    buddy: {
      name: 'Mia',
      city: 'Beijing · Chaoyang',
      school: 'CUC · Beijing',
      time: '9:15 PM',
      greeting: '走吧！五道营见！',
      avatarEmoji: '☕',
      avatarBg: 'linear-gradient(135deg, #FF4F79, #FFB84D)'
    },
    meterName: 'Vibe Chemistry',
    meterIcon: '💕',
    mapNodes: [
      {
        id: 1,
        x: 19,
        y: 72,
        code: 'EP 01',
        title: 'Wudaoying Sunset Café',
        titleCn: '五道营胡同夕阳咖啡馆',
        icon: '☕',
        playable: true,
        buddyLine: 'Mia · Waiting ☕',
        preview: 'Play a Beijing Rom-Com Episode: smooth compliments & the “Who Pays?” twist!'
      },
      {
        id: 2,
        x: 46,
        y: 58,
        code: 'EP 02',
        title: 'Shichahai Lakeside Walk',
        titleCn: '什刹海湖畔晚风散步',
        icon: '🚣',
        playable: true,
        buddyLine: 'Mia · Online 🚣',
        preview: 'Sunset stroll by the willows—talk travel dreams & Chinese dating culture.'
      },
      {
        id: 3,
        x: 75,
        y: 60,
        code: 'EP 03',
        title: 'Sanlitun Jazz & MBTI',
        titleCn: '三里屯爵士酒馆',
        icon: '🎷',
        playable: true,
        buddyLine: 'Mia · Jazz 🎷',
        preview: 'Debate MBTI, zodiac signs & US vs. China relationship green flags.'
      },
      {
        id: 4,
        x: 79,
        y: 30,
        code: 'FINALE',
        title: 'China Zun Rooftop',
        titleCn: '国贸天台星光夜话',
        icon: '✨',
        playable: true,
        buddyLine: 'Mia · Finale ✨',
        preview: 'Ask for a second date in smooth, natural Mandarin under the skyline.'
      }
    ],
    questChecklist: [
      { id: 'q1', label: 'Unlock 3+ Smooth Rom-Com Phrases', cn: '解锁 3 个以上自然不油腻的约会表达' },
      { id: 'q2', label: 'Survive the Bill & Cilantro Latte Twist', cn: '接住「香菜拿铁 & 谁买单」反转' },
      { id: 'q3', label: 'Trade 1 Dating Culture Green Flag', cn: '聊出 1 个中美约会文化差异' }
    ],
    phases: [
      {
        id: 'vibe',
        short: '01 Vibe',
        duration: '03:00',
        title: 'Rom-Com Episode 1 · First Impression',
        subtitle: 'Golden hour at a cozy Beijing Wudaoying Hutong café. You’re co-starring in a light cross-cultural rom-com! What’s your opening vibe?',
        vibeOptions: [
          { id: 'honest', icon: '😅', label: 'Honest & Shy', cn: '坦白有点紧张', reaction: 'Mia smiles: “Honestly? Admitting you’re nervous is a huge green flag in China!”' },
          { id: 'smooth', icon: '✨', label: 'Smooth Compliment', cn: '真诚夸夸开场', reaction: 'Mia laughs: “Okay smooth operator! Let’s see if your Mandarin tones keep up!”' },
          { id: 'funny', icon: '☕', label: 'Coffee Joke First', cn: '先吐槽咖啡破冰', reaction: 'Mia grins: “Funny beats awkward every single time. Let’s roll cameras!”' }
        ],
        copilot: {
          goal: '先定调“这是一集轻松好玩的北京恋综轻喜剧”，既拉满粉红氛围，又自然建立体面的游戏边界！',
          sayCn: '“Hi Alex! 我是 Mia，今天我们一起演一集《北京五道营咖啡馆初约会》轻喜剧，准备开机了吗？”',
          rescueEn: '“Welcome to Episode 1! Think of this like a fun Netflix rom-com set in Beijing—we’re co-stars practicing real dating Mandarin!”',
          fallbackTwoChoice: '破冰二选一：“On a first date, are you team Coffee Walk ☕ or Dinner & Drinks 🍷?”',
          safetyScript: '🛡️ 安全边界护航（如对方话题略越界时笑着拉回）：“Haha love the energy! Let’s stay in our Wudaoying Café script and see if you can survive the next twist!”',
          tip: '保持轻快、爱笑的同龄朋友感，不用装播音腔！'
        }
      },
      {
        id: 'phrases',
        short: '02 Gear Up',
        duration: '05:00',
        title: 'The Smooth Date Chain · 词成链',
        subtitle: '4 natural phrases young Chinese people ACTUALLY use on a great first hangout.',
        storyChainHint: '坦白紧张破冰 → 真诚夸夸 → 自然问周末 → 共鸣接梗',
        phrases: [
          {
            id: 'r1',
            stepTag: '1 · Cute Vulnerability',
            syllables: [
              { p: 'Wǒ', t: 3 }, { p: 'yǒu', t: 3 }, { p: 'diǎn', t: 3 },
              { p: 'jǐn', t: 3 }, { p: 'zhāng', t: 1 }
            ],
            hanzi: '我有点紧张',
            english: "I'm a little bit nervous (super endearing!)",
            literal: 'I have a-bit nervous',
            speak: '我有点紧张'
          },
          {
            id: 'r2',
            stepTag: '2 · Genuine Compliment',
            syllables: [
              { p: 'Nǐ', t: 3 }, { p: 'xiào', t: 4 }, { p: 'qǐ', t: 3 }, { p: 'lái', t: 2 },
              { p: 'hěn', t: 3 }, { p: 'hǎo', t: 3 }, { p: 'kàn', t: 4 }
            ],
            hanzi: '你笑起来很好看',
            english: 'You have such a great smile (warm, never cheesy)',
            literal: 'You smile up very good-looking',
            speak: '你笑起来很好看'
          },
          {
            id: 'r3',
            stepTag: '3 · Real Small Talk',
            syllables: [
              { p: 'Nǐ', t: 3 }, { p: 'zhōu', t: 1 }, { p: 'mò', t: 4 },
              { p: 'xǐ', t: 3 }, { p: 'huan', t: 0 }, { p: 'gàn', t: 4 }, { p: 'má?', t: 2 }
            ],
            hanzi: '你周末喜欢干嘛？',
            english: 'What do you like doing on weekends?',
            literal: 'You weekend like do-what?',
            speak: '你周末喜欢干嘛'
          },
          {
            id: 'r4',
            stepTag: '4 · Instant Chemistry',
            syllables: [
              { p: 'Zhēn', t: 1 }, { p: 'de', t: 0 }, { p: 'ma?', t: 0 },
              { p: 'Wǒ', t: 3 }, { p: 'yě', t: 3 }, { p: 'shì!', t: 4 }
            ],
            hanzi: '真的吗？我也是！',
            english: 'Really?! Me too!!',
            literal: 'True? I also am!',
            speak: '真的吗？我也是！'
          }
        ],
        copilot: {
          goal: '带老外练这 4 句最有情绪张力的约会神句，告诉他 `干嘛 (gànmá)` 才是北京年轻人真正在说的话！',
          sayCn: '“老外教科书总教‘你周末做什么运动’，太像机器人了！北京年轻人都说：Nǐ zhōumò xǐhuan gànmá?”',
          rescueEn: '“Trust me—if you say ‘Nǐ xiào qǐlái hěn hǎokàn’, it’s 10x sweeter and more natural than just saying ‘beautiful’!”',
          fallbackTwoChoice: '如果他念长句卡壳，拆成两半带读：“Nǐ xiào qǐlái...” → “...hěn hǎokàn!” 念完马上点「✅ 点亮」涨心动值！',
          safetyScript: '🛡️ 保持恋综演戏感：如果对方问私人微信，微笑说 “We keep all our romance episodes right here on Talkbuddy!”',
          tip: '每次点亮表达，老外那边的「💕 Vibe Chemistry」进度条都会暴涨，特别上头！'
        }
      },
      {
        id: 'roleplay',
        short: '03 Roleplay',
        duration: '08:00',
        title: 'Wudaoying Café · Play Your Move',
        subtitle: 'Mia drops a line—pick a card from your hand to keep the chemistry rising, then brace for a twist!',
        roleplayType: 'romanceCards',
        promptsList: [
          'Mia smiles over her iced latte: “Haha, I’m a tiny bit nervous too... wait, what do you think of this café?”',
          'Mia laughs: “I usually go thrift-shopping in Beijing hutongs or hunt for good coffee on weekends!”'
        ],
        twist: {
          badge: '⚡ ROM-COM PLOT TWIST',
          title: 'Cilantro Latte + The Check Just Landed! 🌿💳',
          cn: '反转双连击：店员端错了一杯北京猎奇限定『香菜拿铁』，紧接着把账单放到了桌上！',
          prompt: 'How do you handle the bill on a Beijing first date? Pick your bold Mandarin move:',
          comebacks: [
            { audioId: 'r_twist1', pinyin: 'Wǒ qǐngkè! Xià cì nǐ qǐng!', hanzi: '我请客！下次你请！', en: 'My treat! You get the next one (smooth 2nd-date hook!)', speak: '我请客！下次你请！' },
            { audioId: 'r_twist2', pinyin: 'Wǒmen AA ba!', hanzi: '我们 AA 吧！', en: 'Let’s split the bill (50/50)!', speak: '我们AA吧！' }
          ]
        },
        copilot: {
          goal: '你念第一句开场白，等老外从扇形卡牌里选一张说出口，夸他一句；聊完周末后立刻点「⚡ 甩出剧情反转卡」！',
          sayCn: '“哈哈，其实我也有点紧张……不过这家五道营咖啡馆阳光真好！”（等他出牌夸你或问你周末）',
          rescueEn: '“Plot twist! The waiter just dropped the bill—in China, saying ‘Wǒ qǐngkè, xià cì nǐ qǐng’ is the ultimate smooth move to lock in Date #2!”',
          fallbackTwoChoice: '卡壳救急：“Team Split the Bill (AA), or Team ‘My Treat’ (Wǒ qǐngkè)?”',
          safetyScript: '🛡️ 若气氛过界：直接点「⚡ 甩出反转卡」用香菜拿铁的搞笑梗瞬间把节奏拉回轻喜剧！',
          tip: '“我请客，下次你请”这句老外一听就懂其中的约会小心机，一定会爆笑记住！'
        }
      },
      {
        id: 'realtalk',
        short: '04 Real Talk',
        duration: '06:00',
        title: 'Real Talk · Dating Culture Clash',
        subtitle: 'Cameras off! Compare real-life dating norms between Beijing and your hometown.',
        prompts: [
          {
            tag: '🚩 Green vs Red Flags',
            q: 'In China, asking your MBTI or zodiac on Date 1 is super common. What’s a classic first-date question where you’re from?',
            hint: 'Try reacting with: “Zhēn de ma? Wǒ yě shì!”'
          },
          {
            tag: '💳 Who Pays?',
            q: 'Is splitting the bill (AA) normal on a first date in the US/Europe, or is it awkward?',
            hint: 'Share a real funny or awkward coffee-date story!'
          }
        ],
        copilot: {
          goal: '脱离剧本，像真朋友一样聊中美约会文化反差（MBTI、谁买单、第一次约会去哪），这是最容易产生社媒分享欲的片段！',
          sayCn: '“在中国年轻人现在一见面就问 MBTI，你是 I 人还是 E 人呀？你们欧美也聊这个吗？”',
          rescueEn: '“Wait really?! In Beijing, almost every college student has their MBTI in their bio—are you an Introvert or Extrovert?”',
          fallbackTwoChoice: '冷场救急：“If someone is 20 minutes late on a first date—forgive or instant red flag?”',
          safetyScript: '🛡️ 聊文化观和趣味经历，不聊私密隐私，轻松大方最圈粉。',
          tip: '趁着聊天在右侧「交接小纸条」勾出他的 MBTI 或兴趣，下一集开场提一句他绝对惊喜！'
        }
      },
      {
        id: 'wrap',
        short: '05 Clear!',
        duration: '03:00',
        title: 'EPISODE 1 CLEAR · Heartbeat Unlocked!',
        subtitle: 'What a debut episode! Choose where Episode 2 takes place in Beijing:',
        souvenirStamp: 'WUDAOYING CAFÉ · EP.1 CLEAR',
        defaultBuddyNote: '10/10 Rom-Com co-star! Your “Wǒ qǐngkè, xià cì nǐ qǐng” totally stole the scene! ☕💕',
        nextBranches: [
          { id: 'shichahai', icon: '🚣', title: 'Route A · 什刹海黄昏划船吹晚风', desc: 'Golden-hour willow trees & teaching Mia your favorite English slang!' },
          { id: 'sanlitun', icon: '🎷', title: 'Route B · 三里屯爵士小酒馆聊 MBTI', desc: 'Cozy evening vibe, mocktails & deep-dive cultural hot takes!' }
        ],
        copilot: {
          goal: '像美剧结尾一样留足下集悬念！让他亲手选 EP2 去什刹海还是三里屯，再盖章解锁地图！',
          sayCn: '“EP1 杀青啦！你今天的‘你笑起来很好看’太地道了！下集你想去什刹海吹晚风，还是去三里屯听爵士？”',
          rescueEn: '“That’s a wrap on Episode 1! Vote on our next Beijing date spot—and don’t forget to save your Souvenir Card!”',
          fallbackTwoChoice: '引导复购：“Want to book Episode 2 together next week, or try another Beijing buddy?”',
          tip: '点「🏆 盖章通关并返回北京地图」，带他亲眼看着什刹海关卡亮起来！'
        }
      }
    ]
  },

  /* ------------------------------------------------------------------------
     WORLD 3: LATE NIGHT — BEIJING DORM TALK (Shinkai Midnight Neon Lounge)
     ------------------------------------------------------------------------ */
  {
    id: 'rant',
    tabLabel: '🌙 Late Night',
    tabShort: '03 LATE NIGHT',
    worldName: 'Late Night Dorm Talk',
    worldNameCn: '北京高校深夜吐槽局',
    themeClass: 'theme-rant',
    artStyleBadge: 'Midnight Beijing Zine · Wudaokou',
    mapImage: 'assets/map-rant-beijing.jpg',
    sceneImage: 'assets/scene-rant-dorm.jpg',
    accentColor: '#C8F550',
    accentSecondary: '#FF5757',
    learner: { name: 'Alex', city: 'LA', time: '8:15 AM' },
    buddy: {
      name: 'Chen',
      city: 'Beijing · Wudaokou',
      school: 'PKU / Wudaokou',
      time: '11:15 PM',
      greeting: '别卷了！快来摸鱼！',
      avatarEmoji: '🐟',
      avatarBg: 'linear-gradient(135deg, #6366F1, #C8F550)'
    },
    meterName: 'Rant Energy',
    meterIcon: '⚡',
    mapNodes: [
      {
        id: 1,
        x: 17,
        y: 72,
        code: 'RM 101',
        title: 'Surviving Monday Desk',
        titleCn: '101室 · 摸鱼与躺平',
        icon: '🐟',
        playable: true,
        buddyLine: 'Chen · Slacking 🐟',
        preview: 'Master China’s viral youth slang: Mō yú (摸鱼), Tǎng píng (躺平) & Tài juǎn le (太卷了)!'
      },
      {
        id: 2,
        x: 47,
        y: 67,
        code: 'RM 102',
        title: 'Wudaokou Midnight Snacks',
        titleCn: '五道口深夜宵夜摊',
        icon: '🥟',
        playable: true,
        buddyLine: 'Chen · Snacks 🥟',
        preview: 'Trade your most embarrassing “shèsǐ (社死)” stories over midnight skewers.'
      },
      {
        id: 3,
        x: 74,
        y: 60,
        code: 'RM 103',
        title: 'Lantern Alley & Spending',
        titleCn: '消费观大乱斗',
        icon: '💸',
        playable: true,
        buddyLine: 'Chen · Online 💸',
        preview: 'Splurge vs. Save: how Gen-Z in Beijing and LA survive rent & impulse buys.'
      },
      {
        id: 4,
        x: 86,
        y: 42,
        code: 'ROOFTOP',
        title: 'Haidian Rooftop Party',
        titleCn: '海淀宿舍天台连麦',
        icon: '🎙️',
        playable: true,
        buddyLine: 'Chen · Rooftop 🎙️',
        preview: 'Late-night unscripted podcast-style banter with your Beijing buddy.'
      }
    ],
    questChecklist: [
      { id: 'q1', label: 'Unlock the 4-Word Slang Survival Chain', cn: '串联说出「累→卷→躺平→摸鱼」' },
      { id: 'q2', label: 'Roast the 11:02 PM Boss Text Twist', cn: '用中文组合吐槽周日 11 点老板消息' },
      { id: 'q3', label: 'Confess 1 Guilty-Pleasure Mō Yú Move', cn: '互相坦白 1 个最爱用的摸鱼绝招' }
    ],
    phases: [
      {
        id: 'vibe',
        short: '01 Vibe',
        duration: '03:00',
        title: 'Room 101 · Monday Battery Check',
        subtitle: 'Drag the live battery slider to show your REAL energy level right now—no fake corporate politeness allowed!',
        isBatterySlider: true,
        copilot: {
          goal: '像深夜宿舍卧谈一样彻底放松！让老外拖一下自己的真实电量条，你也报一下自己今晚在五道口宿舍的电量！',
          sayCn: '“Yo Alex! 我是 Chen，现在北京晚上 11 点，我在海淀宿舍刚肝完作业，电量只剩 18%！你今天剩多少电？”',
          rescueEn: '“Welcome to Room 101! Drag your real battery level—zero textbook politeness tonight, just pure honest venting!”',
          fallbackTwoChoice: '破冰二选一：“Right now, are you ‘Ready to conquer the world’ 🔥 or ‘Just let me sleep’ 💀?”',
          tip: '老外看到自己居然能跟一个中国大学生吐槽周一，戒备心会瞬间清零！'
        }
      },
      {
        id: 'phrases',
        short: '02 Gear Up',
        duration: '05:00',
        title: 'The Viral Youth Slang Chain · 词成链',
        subtitle: '4 iconic Chinese internet words linked by pure human logic—learn the story, remember them forever.',
        storyChainHint: '状态（好累）→ 原因（太卷）→ 愿望（躺平）→ 现实策略（摸鱼）',
        phrases: [
          {
            id: 'n1',
            stepTag: '1 · The Mood',
            syllables: [
              { p: 'Wǒ', t: 3 }, { p: 'hǎo', t: 3 }, { p: 'lèi', t: 4 }, { p: 'a', t: 0 }
            ],
            hanzi: '我好累啊',
            english: "I'm sooo exhausted (the universal Monday sigh)",
            literal: 'I so tired ah',
            speak: '我好累啊'
          },
          {
            id: 'n2',
            stepTag: '2 · The Cause',
            syllables: [
              { p: 'Tài', t: 4 }, { p: 'juǎn', t: 3 }, { p: 'le!', t: 0 }
            ],
            hanzi: '太卷了！',
            english: 'Way too competitive / rat-race hustle!',
            literal: 'Too curled-inward! (involution)',
            speak: '太卷了！'
          },
          {
            id: 'n3',
            stepTag: '3 · The Dream',
            syllables: [
              { p: 'Wǒ', t: 3 }, { p: 'xiǎng', t: 3 }, { p: 'tǎng', t: 3 }, { p: 'píng', t: 2 }
            ],
            hanzi: '我想躺平',
            english: 'I just want to lie flat (opt out of the grind)',
            literal: 'I want lie-flat',
            speak: '我想躺平'
          },
          {
            id: 'n4',
            stepTag: '4 · The Strategy',
            syllables: [
              { p: 'Wǒ', t: 3 }, { p: 'zài', t: 4 }, { p: 'mō', t: 1 }, { p: 'yú', t: 2 }
            ],
            hanzi: '我在摸鱼',
            english: "I'm slacking off at work (lit. catching fish in muddy water!)",
            literal: 'I am touching fish',
            speak: '我在摸鱼'
          }
        ],
        copilot: {
          goal: '把这 4 个词按“累 → 太卷 → 想躺平 → 只能偷偷摸鱼”串成故事讲，解释“摸鱼 = touching fish”老外必笑！',
          sayCn: '“因为身边人‘太卷了’，所以我们都‘想躺平’；但还要交房租不能真辞职，所以只能上班偷偷‘摸鱼’！”',
          rescueEn: '“‘Mō yú’ literally means ‘touching fish’—it’s the #1 favorite Chinese word for slacking off while looking busy at your laptop!”',
          fallbackTwoChoice: '每学会一个立刻点「✅ 点亮」送他满屏 🐟/🔥 贴纸雨！',
          tip: '老外学完这 4 个词会觉得比背 100 个 HSK 生词酷一万倍！'
        }
      },
      {
        id: 'roleplay',
        short: '03 Roleplay',
        duration: '08:00',
        title: 'Mō Yú Confessions + Boss Raid · 摸鱼互认与突袭',
        subtitle: 'Pick your #1 guilty-pleasure way of slacking off, smash the soundboard, and brace for a Sunday-night Plot Twist!',
        roleplayType: 'moyuArena',
        moyuMoves: [
          { id: 'bathroom', audioId: 'moyu_1', imgId: 'n4', icon: '📱', title: '20-Min Paid Bathroom Scroll', cn: '带薪如厕刷手机 20 分钟', phrase: 'Wǒ zài mō yú!' },
          { id: 'typing', audioId: 'moyu_2', imgId: 'n1', icon: '⌨️', title: 'Loud Fake Typing (Actually Shopping)', cn: '疯狂敲键盘其实在网购', phrase: 'Wǒ hǎo lèi a, wǒ yào mō yú!' },
          { id: 'stare', audioId: 'moyu_3', imgId: 'n3', icon: '👀', title: 'Staring Intently at One Spreadsheet', cn: '盯着同一行表格放空灵魂', phrase: 'Tài juǎn le, wǒ xiǎng tǎng píng!' }
        ],
        twist: {
          badge: '📱 SUNDAY 11:02 PM · BOSS RAID',
          title: 'Manager: “Hey, quick question for Monday 8 AM...” 💀',
          cn: '周日晚上 11 点 02 分手机突然弹窗！老板/教授发来一条：“周一早八前顺手改个方案哈～”',
          prompt: 'Combo your new Chinese slang to roast this text live with Chen!',
          comebacks: [
            { audioId: 'n_twist1', pinyin: 'Tài juǎn le! Wǒ xiǎng tǎng píng!', hanzi: '太卷了！我想躺平！', en: 'Way too toxic hustle! I’m lying flat!', speak: '太卷了！我想躺平！' },
            { audioId: 'n_twist2', pinyin: 'Wǒ hǎo lèi a, míngtiān mō yú!', hanzi: '我好累啊，明天摸鱼！', en: 'I’m exhausted, definitely slacking off tomorrow!', speak: '我好累啊，明天摸鱼！' }
          ]
        },
        copilot: {
          goal: '先让老外选 1 张他最常干的「摸鱼方式」卡并念出对应中文，你也坦白自己在图书馆怎么摸鱼；接着甩出「⚡ 老板 11 点消息反转卡」！',
          sayCn: '“哈哈你最常干哪一种摸鱼？我先坦白，我在北京图书馆经常假装看论文其实在刷美食视频！”',
          rescueEn: '“Oh no! Look at your phone—Sunday 11:02 PM text from the boss! Roast them using our new Chinese slang right now!”',
          fallbackTwoChoice: '卡壳救急：“Are you yelling ‘Tài juǎn le!’ 🔥 or surrendering to ‘Tǎng píng’ 🛌?”',
          tip: '你可以多按下面表情音效板里的 🐟 摸鱼 / 💀 累了，一起笑场气氛直接拉满！'
        }
      },
      {
        id: 'realtalk',
        short: '04 Real Talk',
        duration: '06:00',
        title: 'Real Talk · Hustle Culture Worldwide',
        subtitle: 'Drop the cards—mix your new Mandarin slang straight into English! (e.g. “My boss is literally tài juǎn le!”)',
        prompts: [
          {
            tag: '🌏 Global Involution',
            q: 'Is hustle culture / “Nèijuǎn (内卷)” crazy in your city too, or is work-life balance actually chill?',
            hint: 'Try dropping “tài juǎn le” or “tǎng píng” right inside your English sentence!'
          },
          {
            tag: '🐟 Hall of Fame',
            q: 'What is the boldest “Mō yú” move you’ve ever pulled off at school or work without getting caught?',
            hint: 'Chen has a wild Beijing campus story ready to trade!'
          }
        ],
        copilot: {
          goal: '鼓励老外“中英混血（Chinglish）”地把 `mō yú / tài juǎn le` 嵌进英文句子里聊天——一旦他顺嘴用出来，他就彻底爱上这个平台了！',
          sayCn: '“你们美国/欧洲年轻人也会觉得太卷了吗？还是五点准时下班直接躺平？”',
          rescueEn: '“Try mixing it into English—like ‘Every Friday afternoon, I totally mō yú!’ That’s how real bilinguals talk!”',
          fallbackTwoChoice: '冷场救急：“If you won $1 million tomorrow, would you tǎng píng forever or start something crazy?”',
          tip: '别忘了在右侧「交接小纸条」勾一下他的职业/喜好，下回聊起来像老铁一样！'
        }
      },
      {
        id: 'wrap',
        short: '05 Clear!',
        duration: '03:00',
        title: 'ROOM 101 CLEAR · Certified Mō Yú Master!',
        subtitle: 'You survived Monday in Beijing! Vote on our next midnight dorm episode:',
        souvenirStamp: 'WUDAOKOU RM 101 · CERTIFIED 🐟',
        defaultBuddyNote: 'Official Certificate of Mō Yú! Never let a Sunday 11PM text ruin your vibe! 🐟⚡',
        nextBranches: [
          { id: 'shesi', icon: '😳', title: 'Route A · 深夜阳台互爆社死瞬间', desc: 'Learn “Shèsǐ (社死 - social death)” & trade wildest cringe moments!' },
          { id: 'spend', icon: '💸', title: 'Route B · 五道口撸串聊中美消费观', desc: 'Midnight skewers + debating rent, coffee budgets & impulse buys!' }
        ],
        copilot: {
          goal: '颁发“摸鱼大师”通关证书！让老外选下集去互爆社死（社死也是爆款神词！）还是五道口撸串！',
          sayCn: '“恭喜从北京 101 宿舍毕业！下集想学超好玩的‘社死 (shèsǐ)’，还是去五道口吃夜宵聊花钱？”',
          rescueEn: '“You are officially a Beijing Mō Yú Master! Pick Room 102’s topic so we can unlock it on the map!”',
          fallbackTwoChoice: '结尾留钩子：“Tell your coworkers you’re ‘mō yú-ing’ tomorrow and tell me their reaction next episode!”',
          tip: '点击「🏆 盖章通关并返回北京地图」解锁五道口夜宵摊！'
        }
      }
    ]
  }
];

window.MEMORY_PRESET_TAGS = [
  '☕ 爱喝冰美式',
  '🧋 嗜甜奶茶党',
  '🌶️ 不能吃辣',
  '🐱 家里养猫/狗',
  '✈️ 计划来北京旅游',
  '🎬 爱看东亚剧/动漫',
  '💻 互联网/科技打工人',
  '🎸 喜欢音乐/探店'
];
