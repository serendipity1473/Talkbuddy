/* ==========================================================================
   Talkbuddy — Open-Choice Episodes (Stages 2, 3, 4 for all 3 Beijing Worlds)
   Allows learners to freely jump into ANY Beijing episode in any order!
   ========================================================================== */

window.TALKBUDDY_EXTRA_STAGES = {
  /* ========================= TRAVEL (BEIJING · LEO) ========================= */
  'travel:2': {
    sceneImage: 'assets/map-travel-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Order Beijing Night BBQ & Spice Level', cn: '成功点出烤串并说出「微辣就好」' },
      { id: 'q2', label: 'Survive the “Beijing Mild Spicy” Twist', cn: '接住超辣烤串/扫码支付反转' },
      { id: 'q3', label: 'Compare Midnight Food Culture', cn: '聊出 1 个两国夜宵文化差异' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Gui Street 10 PM · Spice Tolerance Check',
        subtitle: 'Neon red lanterns everywhere on Beijing’s legendary Gui Street (簋街). How much spice can you actually handle?',
        vibeOptions: [
          { id: 'zero', icon: '🥛', label: 'Zero Spice Please', cn: '一点辣都不能吃', reaction: 'Leo laughs: “Smart! Always say ‘Bùyào là’ (不要辣) in Beijing!”' },
          { id: 'mild', icon: '🌶️', label: 'Mild Spicy (微辣)', cn: '微辣就好', reaction: 'Leo grins: “Careful—‘Beijing mild spicy’ still makes tourists sweat!”' },
          { id: 'fire', icon: '🔥', label: 'Bring the Heat!', cn: '越辣越爽', reaction: 'Leo cheers: “Respect!! Wait till you try Gui Street spicy crayfish!”' }
        ],
        copilot: {
          goal: '30 秒带老外感受北京簋街深夜烟火气，测试他的吃辣战斗力！',
          sayCn: '“欢迎来到北京最火的宵夜街——簋街！现在晚上十点，满街红灯笼和小龙虾！你平时能吃辣吗？”',
          rescueEn: '“Welcome to Gui Street! This is Beijing’s most famous midnight food street—how spicy can you go?”',
          fallbackTwoChoice: '“Team Zero Spice 🥛 or Team Spicy Lover 🔥?”',
          tip: '顺口分享你吃簋街小龙虾/烤串必点的一道菜！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Gui Street Night Food Chain · 词成链',
        subtitle: '4 street-smart phrases to dominate any Chinese night market like a Beijing regular.',
        storyChainHint: '喊老板点菜 → 控制辣度 → 潇洒扫码 → 碰杯夸爽',
        phrases: [
          { id: 't2_1', stepTag: '1 · Call the Waiter', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Lǎo',t:3},{p:'bǎn,',t:3},{p:'diǎn',t:3},{p:'cài!',t:4}], hanzi: '老板，点菜！', english: 'Boss, ready to order! (super natural in China)', literal: 'Boss, order dishes!', speak: '老板，点菜！' },
          { id: 't2_2', stepTag: '2 · Spice Shield', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Wēi',t:1},{p:'là',t:4},{p:'jiù',t:4},{p:'hǎo',t:3}], hanzi: '微辣就好', english: 'Mild spicy is plenty (lifesaver phrase!)', literal: 'Micro-spicy then good', speak: '微辣就好' },
          { id: 't2_3', stepTag: '3 · Cashless China', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Sǎo',t:3},{p:'mǎ',t:3},{p:'zhī',t:1},{p:'fù',t:4}], hanzi: '扫码支付', english: 'Scan QR code to pay', literal: 'Scan-code pay', speak: '扫码支付' },
          { id: 't2_4', stepTag: '4 · Night Market Joy', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Gān',t:1},{p:'bēi!',t:1},{p:'Tài',t:4},{p:'shuǎng',t:3},{p:'le!',t:0}], hanzi: '干杯！太爽了！', english: 'Cheers! This hits the spot!!', literal: 'Dry-cup! Too refreshing!', speak: '干杯！太爽了！' }
        ],
        copilot: {
          goal: '告诉老外在中国夜市喊“老板”一点都不奇怪，反而是最地道的称呼！',
          sayCn: '“在北京大排档别傻等服务员，大声喊一句 ‘Lǎobǎn, diǎncài!’ 老板立刻就过来了！”',
          rescueEn: '“Calling the shop owner ‘Lǎobǎn’ (Boss) is super friendly and normal in China—try saying it with confidence!”',
          fallbackTwoChoice: '练完立刻点下方按钮点亮表达发 XP！',
          tip: '解释 `太爽了 (tài shuǎng le)` 是喝完冰啤酒吃烤串那种极度痛快的感觉。'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Gui Street Table · Late-Night Skewers Battle',
        subtitle: 'Leo plays the lively Beijing BBQ stall owner. Practice calling him over, setting your spice, and handling the surprise!',
        roleplayType: 'quickCards',
        sceneBanner: '🍢 Leo wipes the table: “小伙子/美女，今晚吃点啥？烤串、小龙虾还是冰啤酒？”',
        twist: {
          badge: '🔥 GUI STREET SPICE TWIST',
          title: 'Whoa—Your “Mild Spicy” Crayfish Is Glowing Bright Red! 🦞🌶️',
          cn: '反转：老板端上一大盆红彤彤的麻辣小龙虾，说“这就是北京微辣呀！另外咱家不收现金，扫码付哈！”',
          prompt: 'React to the spicy shock & pay with your phone!',
          comebacks: [
            { audioId: 't2_tw1', pinyin: 'Tài là le! Kuài gěi wǒ bīng shuǐ!', hanzi: '太辣了！快给我冰水！', en: 'Way too spicy! Quick, iced water!', speak: '太辣了！快给我冰水！' },
            { audioId: 't2_tw2', pinyin: 'Méi wèntí, wǒ sǎomǎ zhīfù!', hanzi: '没问题，我扫码支付！', en: 'No problem, I’ll scan QR to pay!', speak: '没问题，我扫码支付！' }
          ]
        },
        copilot: {
          goal: '先让老外点菜，然后点「⚡ 甩出剧情反转卡」演北京“微辣”其实超级辣的搞笑名场面！',
          sayCn: '“来咯！这盆微辣小龙虾趁热吃！顺便扫桌上二维码结账哈～”',
          rescueEn: '“Plot twist! Beijing ‘mild spicy’ is actually volcanic! Pick your reaction card and survive!”',
          fallbackTwoChoice: '“Do you ask for iced water 🧊 or brave the spice 🔥?”',
          tip: '演完别忘了喊一句“干杯！太爽了！”一起点干杯表情！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Midnight Eats Around the World',
        subtitle: 'Drop the script and compare late-night food scenes in Beijing vs. your city!',
        prompts: [
          { tag: '🌙 After Midnight', q: 'In Beijing, you can walk out at 1 AM and eat hot skewers safely on the street. What’s open at midnight in your city?', hint: 'Slip in “Tài shuǎng le!” if you describe your favorite comfort food!' },
          { tag: '📱 Cashless Shock', q: 'In China even a $1 street snack uses QR scan pay (sǎomǎ zhīfù). Do you still carry cash or cards?', hint: 'Ask Leo what happens if your phone battery dies in Beijing!' }
        ],
        copilot: {
          goal: '聊中美夜宵文化和移动支付差异，欧美老外对凌晨安全撸串和万物扫码超级好奇！',
          sayCn: '“北京半夜一两点街上还全是吃烧烤的人，而且超安全！你们那边半夜饿了吃什么呀？”',
          rescueEn: '“Wait, everything closes at 9 PM?! You definitely need a real midnight Gui Street food tour in Beijing!”',
          fallbackTwoChoice: '“Pizza slice 🍕, Tacos 🌮, or Chinese BBQ skewers 🍢 at midnight?”',
          tip: '顺手更新一下右侧的交接小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'DAY 2 CLEAR · Gui Street Legend!',
        subtitle: 'You survived Beijing midnight skewers! Pick any other Beijing landmark next:',
        souvenirStamp: 'GUI STREET BBQ · CLEARED',
        defaultBuddyNote: 'You ordered like a true Beijing night-owl! “Wēi là jiù hǎo” will save your life here! 🍢🔥',
        nextBranches: [
          { id: 'forbiddencity', icon: '🏯', title: 'Explore Day 3 · 故宫角楼日落问路', desc: 'Stroll the imperial moat & chat with local Beijingers!' },
          { id: 'cbd', icon: '🌃', title: 'Jump to Boss · 国贸 CBD 夜景终章', desc: 'Skip straight to the rooftop skyline free-talk!' }
        ],
        copilot: {
          goal: '庆祝通关簋街，点击下方按钮把 Day 2 盖上 CLEAR ⭐⭐⭐ 印章！',
          sayCn: '“簋街通关啦！下次去哪一关完全按你的兴趣自己挑！”',
          rescueEn: '“Awesome job on Gui Street! Click clear to stamp your Beijing map—you can jump to any spot next!”',
          fallbackTwoChoice: '引导他挑下一站想去故宫角楼还是直接去国贸天台！',
          tip: '点「🏆 盖章通关」立刻给 Day 2 盖上独立三星印章！'
        }
      }
    ]
  },

  'travel:3': {
    sceneImage: 'assets/map-travel-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Ask Directions & Bargain in a Hutong', cn: '用中文问路并说出「可以便宜一点吗」' },
      { id: 'q2', label: 'Decode the Fast Beijing Uncle Twist', cn: '接住北京大爷儿化音指路反转' },
      { id: 'q3', label: 'Swap 1 Iconic Landmark Story', cn: '聊 1 个彼此城市的必去地标' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Forbidden City Moat · Golden Hour Stroll',
        subtitle: 'Golden roofs, weeping willows, and bustling hutong souvenir stalls. What kind of traveler are you?',
        vibeOptions: [
          { id: 'photo', icon: '📸', label: 'Golden-Hour Photographer', cn: '疯狂拍照打卡党', reaction: 'Leo laughs: “The Forbidden City Corner Tower at sunset is Beijing’s #1 photo spot!”' },
          { id: 'wander', icon: '🚶', label: 'No-Plan Alley Explorer', cn: '随性胡同漫步派', reaction: 'Leo nods: “Best way to see real Beijing—just don’t get lost in the hutongs!”' },
          { id: 'shop', icon: '🛍️', label: 'Souvenir Bargain Hunter', cn: '淘货砍价高手', reaction: 'Leo grins: “Ooh, wait till I teach you how to politely bargain in Chinese!”' }
        ],
        copilot: {
          goal: '带老外感受故宫角楼护城河日落与老北京胡同氛围！',
          sayCn: '“现在我们在故宫角楼旁边看日落！旅游的时候你是喜欢疯狂拍照，还是喜欢随便逛胡同淘纪念品？”',
          rescueEn: '“Sunset at the Forbidden City Corner Tower is unreal! What’s your travel style?”',
          fallbackTwoChoice: '“Planned itinerary 📋 or totally winging it 🚶?”',
          tip: '顺口提一句北京人超爱在护城河边遛弯散步。'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Hutong Explorer Chain · 词成链',
        subtitle: '4 warm, practical phrases to ask locals for directions and charm shopkeepers.',
        storyChainHint: '礼貌问路 → 确认远近 → 微笑砍价 → 真诚道谢',
        phrases: [
          { id: 't3_1', stepTag: '1 · Polite Ask', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Qǐng',t:3},{p:'wèn,',t:4},{p:'Gù',t:4},{p:'gōng',t:1},{p:'zěn',t:3},{p:'me',t:0},{p:'zǒu?',t:3}], hanzi: '请问，故宫怎么走？', english: 'Excuse me, how do I get to the Forbidden City?', literal: 'Please ask, Forbidden City how walk?', speak: '请问，故宫怎么走？' },
          { id: 't3_2', stepTag: '2 · Distance Check', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Lí',t:2},{p:'zhèr',t:4},{p:'yuǎn',t:3},{p:'ma?',t:0}], hanzi: '离这儿远吗？', english: 'Is it far from here? (notice the Beijing “zhèr”儿!)', literal: 'From here far?', speak: '离这儿远吗？' },
          { id: 't3_3', stepTag: '3 · Friendly Bargain', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Kě',t:3},{p:'yǐ',t:3},{p:'pián',t:2},{p:'yi',t:0},{p:'yī',t:1},{p:'diǎn',t:3},{p:'ma?',t:0}], hanzi: '可以便宜一点吗？', english: 'Could it be a little cheaper?', literal: 'Can cheap a-bit?', speak: '可以便宜一点吗？' },
          { id: 't3_4', stepTag: '4 · Instant Warmth', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Xiè',t:4},{p:'xie',t:0},{p:'nǐ,',t:3},{p:'nǐ',t:3},{p:'rén',t:2},{p:'zhēn',t:1},{p:'hǎo!',t:3}], hanzi: '谢谢你，你人真好！', english: 'Thank you, you’re so kind!', literal: 'Thank you, your person really good!', speak: '谢谢你，你人真好！' }
        ],
        copilot: {
          goal: '教老外一个纯正北京彩蛋：“这儿 (zhèr)”卷舌儿化音，老外觉得超有北京特色！',
          sayCn: '“听我读 ‘离这儿远吗’——北京人特别爱加儿化音！而且砍价时笑眯眯说‘可以便宜一点吗’，成功率翻倍！”',
          rescueEn: '“Bonus Beijing accent tip: locals love adding an ‘r’ sound like ‘zhèr’! Try it—it sounds super authentic!”',
          fallbackTwoChoice: '每念通一句立刻点亮发 +30 XP！',
          tip: '夸一句“你人真好”在问路和砍价时简直是万能核武器。'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Hutong Souvenir & Directions Quest',
        subtitle: 'Leo plays both a friendly Beijing shopkeeper and a local grandpa by the moat!',
        roleplayType: 'quickCards',
        sceneBanner: '🏯 Leo grins like a Beijing shopkeeper: “这个手工京剧脸谱冰箱贴 80 块，帅哥/美女来一个？”',
        twist: {
          badge: '🗣️ BEIJING ACCENT TWIST',
          title: 'A Super Enthusiastic Beijing Grandpa Replies at 2x Speed! 😄',
          cn: '反转：热心北京大爷指着前面大喊：“一直往前走，拐个弯儿就到角楼儿啦！不远儿！”',
          prompt: 'Smile, thank him warmly, or politely ask him to slow down!',
          comebacks: [
            { audioId: 't3_tw1', pinyin: 'Xièxie nǐ! Nǐ rén zhēn hǎo!', hanzi: '谢谢你！你人真好！', en: 'Thank you! You’re so kind!', speak: '谢谢你！你人真好！' },
            { audioId: 't3_tw2', pinyin: 'Qǐng shuō màn yīdiǎn!', hanzi: '请说慢一点！', en: 'Please speak a little slower!', speak: '请说慢一点！' }
          ]
        },
        copilot: {
          goal: '先演胡同老板报高价让老外砍价，再点反转卡模仿热心北京大爷带儿化音指路！',
          sayCn: '“哈哈 80 块太贵啦？看你中文说得这么好，50 块卖给你！”',
          rescueEn: '“Haha nice bargaining! Now watch out—a super friendly Beijing grandpa is giving you fast directions!”',
          fallbackTwoChoice: '“Thank him warmly ❤️ or ask him to slow down 🐢?”',
          tip: '老外如果真的敢试着砍价，夸张地演老板“哎呀行吧卖你了”，节目效果满分！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · History Meets Modern City',
        subtitle: 'Chat freely about historic spots, bargaining culture, and travel surprises.',
        prompts: [
          { tag: '💸 Bargaining Culture', q: 'Is bargaining normal at local markets where you live, or does it feel terrifying?', hint: 'Tell Leo the best (or funniest) bargain you ever got!' },
          { tag: '🗺️ Bucket List', q: 'Between the Great Wall, Forbidden City, and hidden Beijing hutongs, which one goes #1 on your list?', hint: 'Ask Leo his secret local spot tourists never find!' }
        ],
        copilot: {
          goal: '聊聊彼此城市的地标和砍价文化差异（欧美很多人不敢砍价，聊这个超有趣）！',
          sayCn: '“欧美买东西是不是几乎不砍价？在北京红桥市场砍价其实像玩游戏一样！”',
          rescueEn: '“In China, market bargaining is almost like a friendly game—have you ever tried haggling?”',
          fallbackTwoChoice: '“Great Wall hike 🏔️ or Hidden Hutong food walk 🥟?”',
          tip: '顺手记下他最想去的北京景点到交接小纸条里！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'DAY 3 CLEAR · True Hutong Navigator!',
        subtitle: 'You charmed the hutongs and survived the Beijing accent!',
        souvenirStamp: 'FORBIDDEN CITY MOAT · CLEARED',
        defaultBuddyNote: 'Your Beijing “zhèr” accent and polite bargaining were legendary! 🏯✨',
        nextBranches: [
          { id: 'cbd', icon: '🌃', title: 'Head to Boss · 国贸 CBD 夜景终章', desc: 'Wrap up your Beijing trip overlooking the skyline!' },
          { id: 'romance', icon: '❤️', title: 'Try Romance World · 京城心动指南', desc: 'Switch worlds for a Beijing sunset rom-com!' }
        ],
        copilot: {
          goal: '夸奖他的北京儿化音，点下方按钮把 Day 3 盖章通关！',
          sayCn: '“故宫角楼这一关太丝滑了！你的‘你人真好’说得特别真诚！”',
          rescueEn: '“You totally charmed the hutongs! Stamp Day 3 on your map and pick your next Beijing adventure!”',
          fallbackTwoChoice: '问他下一站想直接打 CBD 终章还是换个世界玩玩！',
          tip: '点击「🏆 盖章通关」给 Day 3 点亮三星！'
        }
      }
    ]
  },

  'travel:4': {
    sceneImage: 'assets/map-travel-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Express Your Favorite Beijing Moment', cn: '用中文说出「北京太酷了 / 我最喜欢…」' },
      { id: 'q2', label: 'Complete the 30-Sec Skyline Lightning Round', cn: '完成天台快问快答终极挑战' },
      { id: 'q3', label: 'Keep in Touch Like Real Friends', cn: '自然说出「下次一定再来 / 保持联系」' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Beijing CBD Rooftop · Skyline Finale',
        subtitle: 'You made it to the rooftop facing the iconic CCTV Tower & China Zun! How’s your Beijing vibe?',
        vibeOptions: [
          { id: 'amazed', icon: '🤯', label: 'Mind Blown by Modern Beijing', cn: '被现代北京震撼到', reaction: 'Leo smiles: “Most people only picture ancient palaces—then they see Beijing CBD at night!”' },
          { id: 'foodie', icon: '🥟', label: 'Here 100% for the Food', cn: '彻底沦陷北京美食', reaction: 'Leo laughs: “Honestly, best reason to visit China!”' },
          { id: 'ready', icon: '✈️', label: 'Booking a Flight ASAP', cn: '马上想买机票飞北京', reaction: 'Leo cheers: “Deal!! First cup of boba in Beijing is on me!”' }
        ],
        copilot: {
          goal: '终章氛围感拉满：站在北京国贸天台俯瞰大裤衩和中国尊夜景，像老朋友一样聊收官！',
          sayCn: '“欢迎来到终章——国贸 CBD 夜景天台！站在大裤衩和中国尊对面，感觉北京和你想象的一样吗？”',
          rescueEn: '“Welcome to the Beijing CBD skyline rooftop! Does modern Beijing look different from what you imagined?”',
          fallbackTwoChoice: '“More futuristic than expected 🌆 or more cozy & historic 🏮?”',
          tip: '这一关轻松自由为主，让老外享受“我真的能聊起来”的巅峰爽感！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Skyline Finale Chain · 词成链',
        subtitle: '4 natural wrap-up expressions to share favorites and stay connected.',
        storyChainHint: '赞叹城市 → 分享最爱 → 约定再来 → 保持联系',
        phrases: [
          { id: 't4_1', stepTag: '1 · Big Reaction', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Běi',t:3},{p:'jīng',t:1},{p:'tài',t:4},{p:'kù',t:4},{p:'le!',t:0}], hanzi: '北京太酷了！', english: 'Beijing is SO cool!', literal: 'Beijing too cool!', speak: '北京太酷了！' },
          { id: 't4_2', stepTag: '2 · Share Favorite', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Wǒ',t:3},{p:'zuì',t:4},{p:'xǐ',t:3},{p:'huan...',t:0}], hanzi: '我最喜欢……', english: 'My favorite thing is...', literal: 'I most like...', speak: '我最喜欢' },
          { id: 't4_3', stepTag: '3 · Promise Return', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Xià',t:4},{p:'cì',t:4},{p:'wǒ',t:3},{p:'yī',t:1},{p:'dìng',t:4},{p:'zài',t:4},{p:'lái!',t:2}], hanzi: '下次我一定再来！', english: 'Next time I’ll definitely come back!', literal: 'Next time I definitely again come!', speak: '下次我一定再来！' },
          { id: 't4_4', stepTag: '4 · Real Friendship', imgFallback: 'assets/map-travel-beijing.jpg', syllables: [{p:'Bǎo',t:3},{p:'chí',t:2},{p:'lián',t:2},{p:'xì!',t:4}], hanzi: '保持联系！', english: 'Keep in touch!', literal: 'Keep connection!', speak: '保持联系！' }
        ],
        copilot: {
          goal: '带他把前面学过的奶茶/烤串/故宫都填进 `我最喜欢……` 里，瞬间形成成就闭环！',
          sayCn: '“你可以把今天最喜欢的放进 ‘Wǒ zuì xǐhuan...’ 里，比如 ‘Wǒ zuì xǐhuan Běijīng nǎichá!’”',
          rescueEn: '“Plug anything you loved into ‘Wǒ zuì xǐhuan...’—boba, skewers, or the skyline!”',
          fallbackTwoChoice: '每说顺一句就点亮发 XP！',
          tip: '最后一句 `保持联系` 很有真实跨国友谊的温度。'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'CBD Rooftop · Boss Lightning Round',
        subtitle: 'Take the mic on the Beijing skyline! Answer Leo’s rapid-fire rooftop interview using any Mandarin you know.',
        roleplayType: 'quickCards',
        sceneBanner: '🌃 Leo holds up a mock mic: “Tonight’s special guest in Beijing! What’s your #1 highlight?”',
        twist: {
          badge: '👑 FINAL BOSS CHALLENGE',
          title: '30-Second Beijing Vlog Outro! 🎥✨',
          cn: '终极挑战：假装你在拍一条爆款 TikTok/YouTube China Travel 视频结尾，用中文对镜头说两句！',
          prompt: 'Deliver your coolest Mandarin sign-off line on camera:',
          comebacks: [
            { audioId: 't4_tw1', pinyin: 'Běijīng tài kù le! Xià cì wǒ yīdìng zài lái!', hanzi: '北京太酷了！下次我一定再来！', en: 'Beijing is so cool! I’m definitely coming back!', speak: '北京太酷了！下次我一定再来！' },
            { audioId: 't4_tw2', pinyin: 'Wǒ zuì xǐhuan Běijīng nǎichá! Bǎochí liánxì!', hanzi: '我最喜欢北京奶茶！保持联系！', en: 'I love Beijing boba most! Keep in touch!', speak: '我最喜欢北京奶茶！保持联系！' }
          ]
        },
        copilot: {
          goal: '假装帮他录一段超酷的“China Travel 杀青 Vlog 镜头”，给足喝彩和情绪价值！',
          sayCn: '“3、2、1，Action！对着镜头来一句最酷的北京旅行杀青感言！”',
          rescueEn: '“3, 2, 1—Action! Give your best China Travel vlog outro in Mandarin!”',
          fallbackTwoChoice: '给他放满屏礼花 🎉，瞬间成就感爆棚！',
          tip: '老外最爱这种能发朋友圈/TikTok 的仪式感！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · If You Visited Beijing For Real',
        subtitle: 'No rules—just two friends planning a real trip and swapping perspectives.',
        prompts: [
          { tag: '✈️ Real Trip', q: 'What surprised you most about modern China or Beijing from talking with a real local student?', hint: 'Be 100% honest—Leo loves hearing outside perspectives!' },
          { tag: '🌍 Swap Cities', q: 'If Leo flew to your hometown tomorrow, what’s the first spot you’d take him to?', hint: 'Invite him back—cross-cultural friendship unlocked!' }
        ],
        copilot: {
          goal: '把关系从“模拟旅游”变成“真实的跨国朋友”，聊聊如果我去你的城市你会带我逛哪！',
          sayCn: '“如果明年我飞去你的城市，第一站你会带我去吃什么好玩的？”',
          rescueEn: '“If I visited your city tomorrow, where are we going first?”',
          fallbackTwoChoice: '“Favorite local food spot 🍔 or secret sunset viewpoint 🌅?”',
          tip: '顺手把他的城市推荐写进交接小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'BOSS CLEAR · Certified Beijing Insider! 👑',
        subtitle: 'You conquered the Beijing CBD skyline finale!',
        souvenirStamp: 'BEIJING CBD BOSS · ⭐⭐⭐',
        defaultBuddyNote: 'Official Beijing Insider! Next time you land at PEK airport, you’re 100% ready! 🌃👑',
        nextBranches: [
          { id: 'romance', icon: '❤️', title: 'Next World · 京城心动恋综指南', desc: 'Switch to Romance World in Wudaoying & Shichahai!' },
          { id: 'rant', icon: '🌙', title: 'Next World · 北京高校深夜吐槽局', desc: 'Switch to Late Night Dorm Talk in Wudaokou!' }
        ],
        copilot: {
          goal: '颁发北京通终极徽章，并顺势安利他去玩另外两个世界（恋爱线 / 深夜吐槽线）！',
          sayCn: '“恭喜打通国贸大裤衩终章！接下来可以去体验五道营恋爱线或者五道口深夜吐槽局哦！”',
          rescueEn: '“Boss cleared!! Ready to explore our Romance or Late Night Beijing worlds next?”',
          fallbackTwoChoice: '点下方按钮盖上 BOSS 终极三星章！',
          tip: '点击「🏆 盖章通关」返回地图验收成就！'
        }
      }
    ]
  },

  /* ========================= ROMANCE (BEIJING · MIA) ========================= */
  'romance:2': {
    sceneImage: 'assets/map-romance-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Unlock 3+ Lakeside Stroll Phrases', cn: '解锁 3 个以上什刹海漫步浪漫表达' },
      { id: 'q2', label: 'Survive the Sudden Summer Rain Twist', cn: '接住什刹海突然下起小雨反转' },
      { id: 'q3', label: 'Trade 1 Dream Travel Destination', cn: '聊出 1 个彼此最想去的旅行地' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Shichahai Lake · Sunset Breeze Walk',
        subtitle: 'Willow trees, warm lakeside lanterns, and sunset reflections on the water. Pick your walk soundtrack!',
        vibeOptions: [
          { id: 'boat', icon: '🚣', label: 'Rent a Sunset Pedal Boat', cn: '湖上划船看晚霞', reaction: 'Mia laughs: “Classic Beijing rom-com move! Just don’t steer us into the willows!”' },
          { id: 'walk', icon: '🚶', label: 'Slow Lantern-Lit Walk', cn: '湖边吹风慢走', reaction: 'Mia smiles: “Honestly the best vibe in Beijing—especially around 7 PM!”' },
          { id: 'music', icon: '🎸', label: 'Stop for Live Acoustic Music', cn: '停下来听湖边民谣', reaction: 'Mia grins: “Shichahai live folk singers at dusk hit different!”' }
        ],
        copilot: {
          goal: '营造什刹海黄昏晚风的浪漫松弛感，自然开场！',
          sayCn: '“欢迎来到 EP2——北京什刹海湖边！柳树、晚霞还有小船，你更想划船、吹风散步还是听民谣？”',
          rescueEn: '“Welcome to Shichahai Lake at sunset! Which vibe feels most like your ideal evening?”',
          fallbackTwoChoice: '“Sunset boat ride 🚣 or live music walk 🎸?”',
          safetyScript: '🛡️ 保持清新浪漫电影感，轻松聊生活与旅行梦想。',
          tip: '可以夸他选得很有品位！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Lakeside Heartbeat Chain · 词成链',
        subtitle: '4 warm, movie-worthy phrases for an unforgettable evening walk.',
        storyChainHint: '感叹晚风 → 聊旅行足迹 → 分享想去的地方 → 表达开心',
        phrases: [
          { id: 'r2_1', stepTag: '1 · Set the Mood', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Jīn',t:1},{p:'wǎn',t:3},{p:'de',t:0},{p:'fēng',t:1},{p:'hǎo',t:3},{p:'shū',t:1},{p:'fu',t:0}], hanzi: '今晚的风好舒服', english: 'Tonight’s breeze feels so nice', literal: 'Tonight’s wind so comfortable', speak: '今晚的风好舒服' },
          { id: 'r2_2', stepTag: '2 · Spark Curiosity', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Nǐ',t:3},{p:'qù',t:4},{p:'guo',t:0},{p:'nǎ',t:3},{p:'xiē',t:1},{p:'dì',t:4},{p:'fang?',t:0}], hanzi: '你去过哪些地方？', english: 'What places have you traveled to?', literal: 'You been-to which places?', speak: '你去过哪些地方？' },
          { id: 'r2_3', stepTag: '3 · Sweet Invite', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Wǒ',t:3},{p:'xiǎng',t:3},{p:'dài',t:4},{p:'nǐ',t:3},{p:'qù...',t:4}], hanzi: '我想带你去……', english: 'I want to take you to...', literal: 'I want bring you go...', speak: '我想带你去' },
          { id: 'r2_4', stepTag: '4 · Warm Closer', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Gēn',t:1},{p:'nǐ',t:3},{p:'liáo',t:2},{p:'tiān',t:1},{p:'hěn',t:3},{p:'kāi',t:1},{p:'xīn',t:1}], hanzi: '跟你聊天很开心', english: 'Talking with you makes me really happy', literal: 'With you chat very open-heart', speak: '跟你聊天很开心' }
        ],
        copilot: {
          goal: '带老外说出这 4 句极其浪漫又毫不土气的中文，尤其第 1 句“今晚的风好舒服”超有电影感！',
          sayCn: '“中文里表达浪漫特别含蓄高级，比如散步时随口说一句 ‘Jīnwǎn de fēng hǎo shūfu’！”',
          rescueEn: '“In Chinese dramas, saying ‘Tonight’s breeze feels so nice’ is peak subtle romance—try it!”',
          fallbackTwoChoice: '每念一句就帮他点亮 + 涨心动值！',
          tip: '第 4 句 `跟你聊天很开心` 既适合约会，也适合交普通朋友，实用度爆表。'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Shichahai Lakeside · Rom-Com Scene',
        subtitle: 'Walk along the glowing lanterns with Mia and play your smooth lines—watch the sky!',
        roleplayType: 'quickCards',
        sceneBanner: '🚣 Mia looks at the sunset over the water: “哇，什刹海的晚霞太美了！你平时喜欢旅行吗？”',
        twist: {
          badge: '🌧️ ROM-COM RAIN TWIST',
          title: 'Sudden Beijing Summer Drizzle! ☔✨',
          cn: '浪漫偶像剧名场面：什刹海突然飘起温柔的夏夜小雨，路边正好有一家暖黄灯光的胡同甜品店！',
          prompt: 'Make your rom-com call in Mandarin:',
          comebacks: [
            { audioId: 'r2_tw1', pinyin: 'Wǒ xiǎng dài nǐ qù nà jiā diàn!', hanzi: '我想带你去那家店！', en: 'I want to take you to that cozy shop!', speak: '我想带你去那家店！' },
            { audioId: 'r2_tw2', pinyin: 'Jīnwǎn de fēng hǎo shūfu, gēn nǐ liáotiān hěn kāixīn!', hanzi: '今晚的风好舒服，跟你聊天很开心！', en: 'The breeze is lovely, I’m so happy talking with you!', speak: '今晚的风好舒服，跟你聊天很开心！' }
          ]
        },
        copilot: {
          goal: '先聊两句旅行，接着甩出「突然下起夏夜小雨」的偶像剧经典反转！',
          sayCn: '“哎呀下雨了！快看前面那家亮着暖灯的胡同小店，我们去躲雨吧？”',
          rescueEn: '“Classic K-drama/C-drama rain twist! Pick your smooth Mandarin line right now!”',
          fallbackTwoChoice: '“Dash into the cozy dessert shop 🍰 or walk under one umbrella ☔?”',
          safetyScript: '🛡️ 演完轻喜剧笑一笑，顺滑切入 Real Talk 聊真实旅行经历。',
          tip: '顺手放几颗 💕 爱心特效！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Dream Trips & Ideal Dates',
        subtitle: 'Drop the script and swap real travel dreams and evening-out favorites!',
        prompts: [
          { tag: '✈️ Dream Trip', q: 'What’s the single best trip you’ve ever taken—and where are you dying to go next?', hint: 'Try asking Mia: “Nǐ qùguo nǎxiē dìfang?”' },
          { tag: '🌅 Ideal Evening', q: 'Do you prefer an active adventure date or a slow sunset walk with good conversation?', hint: 'Mix in “Gēn nǐ liáotiān hěn kāixīn” naturally!' }
        ],
        copilot: {
          goal: '聊真实旅行经历和理想约会节奏，气氛特别治愈！',
          sayCn: '“你去过最难忘的地方是哪里？如果是你设计一次完美约会，会怎么安排？”',
          rescueEn: '“What’s the best trip you’ve ever been on? Tell me your dream destination!”',
          fallbackTwoChoice: '“Beach sunset 🏖️ or Big city lights 🌃?”',
          tip: '把他的梦想旅行地记进右侧交接小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'EPISODE 2 CLEAR · Sunset Chemistry!',
        subtitle: 'Shichahai unlocked! Pick any Beijing episode next:',
        souvenirStamp: 'SHICHAHAI LAKE · EP.2 CLEAR',
        defaultBuddyNote: 'That summer-rain plot twist was straight out of a movie! Loved our lakeside chat! 🚣💕',
        nextBranches: [
          { id: 'sanlitun', icon: '🎷', title: 'Next · EP3 三里屯爵士酒馆聊 MBTI', desc: 'Debate MBTI, zodiac & green flags!' },
          { id: 'finale', icon: '✨', title: 'Jump to Finale · 国贸天台星光夜话', desc: 'Go straight to the romantic skyline finale!' }
        ],
        copilot: {
          goal: '表扬他的浪漫表达，点击下方按钮把 EP2 盖章通关！',
          sayCn: '“什刹海这集太有电影感了！点击盖章通关吧～”',
          rescueEn: '“Episode 2 wrapped! Stamp Shichahai on your map and choose wherever you want to go next!”',
          fallbackTwoChoice: '引导他挑下一集去三里屯聊 MBTI！',
          tip: '点「🏆 盖章通关」给 EP2 点亮三星！'
        }
      }
    ]
  },

  'romance:3': {
    sceneImage: 'assets/scene-romance-cafe.jpg',
    questChecklist: [
      { id: 'q1', label: 'Ask MBTI & Share Green Flags', cn: '用中文聊 MBTI 与「这太加分了」' },
      { id: 'q2', label: 'Survive the Zodiac Compatibility Twist', cn: '接住星座配对灵魂拷问反转' },
      { id: 'q3', label: 'Compare China vs. West Dating Culture', cn: '聊出 1 个两国相亲/交友文化梗' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Sanlitun Jazz Lounge · Personality Check',
        subtitle: 'Warm jazz, dim neon outside in Beijing’s trendiest district. First question every Chinese Gen-Z asks:',
        vibeOptions: [
          { id: 'introvert', icon: '🌙', label: 'I-Person (I人 · Introvert)', cn: '我是安静的 I 人', reaction: 'Mia smiles: “In China, calling yourself an ‘I-rén’ is literally an instant personality badge!”' },
          { id: 'extrovert', icon: '⚡', label: 'E-Person (E人 · Extrovert)', cn: '我是社牛 E 人', reaction: 'Mia laughs: “E-rén energy!! You’ll make 10 friends in Sanlitun in 5 minutes!”' },
          { id: 'mystery', icon: '🔮', label: 'Don’t Know My MBTI Yet', cn: '还没测过 MBTI', reaction: 'Mia grins: “No worries! By the end of tonight I’ll guess yours!”' }
        ],
        copilot: {
          goal: '老外对中国年轻人张口就聊 “I人 / E人” 超级感兴趣，开场秒破冰！',
          sayCn: '“欢迎来到三里屯爵士小酒馆！在中国交朋友第一句必问：你是 I 人还是 E 人？”',
          rescueEn: '“In Beijing, everyone calls introverts ‘I-rén’ and extroverts ‘E-rén’—which one are you?”',
          fallbackTwoChoice: '“Recharge alone at home 🌙 or recharge at a party ⚡?”',
          safetyScript: '🛡️ 轻松聊性格与文化趣闻，零压力！',
          tip: '顺口报一下你自己的 MBTI！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Sanlitun Chemistry Chain · 词成链',
        subtitle: '4 super trendy Beijing social phrases for deeper late-evening banter.',
        storyChainHint: '问 MBTI → 自报 I/E 人 → 问择偶看重啥 → 狂夸加分项',
        phrases: [
          { id: 'r3_1', stepTag: '1 · China’s #1 Icebreaker', imgFallback: 'assets/scene-romance-cafe.jpg', syllables: [{p:'Nǐ',t:3},{p:'shì',t:4},{p:'shén',t:2},{p:'me',t:0},{p:'MBTI?',t:0}], hanzi: '你是什么 MBTI？', english: 'What’s your MBTI type?', literal: 'You are what MBTI?', speak: '你是什么MBTI？' },
          { id: 'r3_2', stepTag: '2 · Trendy Identity', imgFallback: 'assets/scene-romance-cafe.jpg', syllables: [{p:'Wǒ',t:3},{p:'shì',t:4},{p:'I',t:0},{p:'rén',t:2},{p:'/',t:0},{p:'E',t:0},{p:'rén',t:2}], hanzi: '我是 I 人 / E 人', english: 'I’m an Introvert (I-rén) / Extrovert (E-rén)', literal: 'I am I-person / E-person', speak: '我是I人，还是E人呢？' },
          { id: 'r3_3', stepTag: '3 · Go Deeper', imgFallback: 'assets/scene-romance-cafe.jpg', syllables: [{p:'Nǐ',t:3},{p:'zuì',t:4},{p:'kàn',t:4},{p:'zhòng',t:4},{p:'shén',t:2},{p:'me?',t:0}], hanzi: '你最看重什么？', english: 'What do you value most (in someone)?', literal: 'You most value what?', speak: '你最看重什么？' },
          { id: 'r3_4', stepTag: '4 · Ultimate Green Flag', imgFallback: 'assets/scene-romance-cafe.jpg', syllables: [{p:'Zhè',t:4},{p:'tài',t:4},{p:'jiā',t:1},{p:'fēn',t:1},{p:'le!',t:0}], hanzi: '这太加分了！', english: 'That’s SUCH a huge green flag / plus!', literal: 'This too add-points!', speak: '这太加分了！' }
        ],
        copilot: {
          goal: '教老外 `太加分了 (tài jiāfēn le)`——对应英文里的 “huge green flag / bonus points”，老外超爱用！',
          sayCn: '“英文说 huge green flag，中国年轻人就说 ‘Zhè tài jiāfēn le!’（太加分了）！”',
          rescueEn: '“‘Tài jiāfēn le’ literally means ‘adds so many points’—China’s exact slang for a huge green flag!”',
          fallbackTwoChoice: '每念通一句立刻点亮发 XP！',
          tip: '聊完可以顺嘴夸对方一句 “学中文说这么好，太加分了！”'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Sanlitun Lounge · Green Flag Debate',
        subtitle: 'Trade personality hot takes with Mia—and handle the classic Chinese zodiac twist!',
        roleplayType: 'quickCards',
        sceneBanner: '🎷 Mia leans in curiously: “我觉得幽默感和准时特别加分！你最看重什么呀？”',
        twist: {
          badge: '🔮 SANLITUN ZODIAC TWIST',
          title: 'Mia Pulls Out a Zodiac Compatibility Chart! 😂✨',
          cn: '反转：Mia 笑着问：“等等！你是什星座？我查一下咱俩星座配不配，哈哈！”',
          prompt: 'Play along in smooth Mandarin:',
          comebacks: [
            { audioId: 'r3_tw1', pinyin: 'Zhēn de ma? Zhè tài jiāfēn le!', hanzi: '真的吗？这太加分了！', en: 'Really? That’s such a huge green flag!', speak: '真的吗？这太加分了！' },
            { audioId: 'r3_tw2', pinyin: 'Wǒ shì E rén, wǒmen hěn pèi!', hanzi: '我是 E 人，我们很配！', en: 'I’m an E-person, we’re a great match!', speak: '我是E人，我们很配！' }
          ]
        },
        copilot: {
          goal: '聊择偶加分项，再点反转卡玩“查星座配对”的中式约会名梗！',
          sayCn: '“哈哈别紧张，中国女生超喜欢问星座和 MBTI，快接招吧！”',
          rescueEn: '“Plot twist! Zodiac check! Tell me your sign or drop your smoothest comeback!”',
          fallbackTwoChoice: '“Big believer in Astrology 🔮 or total skeptic 😂?”',
          safetyScript: '🛡️ 保持好玩有趣的文化吐槽感！',
          tip: '气氛嗨起来后直接切进 Real Talk！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Green Flags vs. Red Flags',
        subtitle: 'Compare what counts as charming vs. instant ick in Beijing vs. the West!',
        prompts: [
          { tag: '💚 Top Green Flag', q: 'What is ONE small habit that makes you instantly think “Zhè tài jiāfēn le!”?', hint: 'Being kind to waiters? Remembering small details? Good humor?' },
          { tag: '🏮 Cultural Fun Fact', q: 'In China, “drinking hot water (多喝热水)” is a famous boyfriend cliché. What’s a funny dating cliché in your country?', hint: 'Ask Mia why Chinese people tell everyone to drink hot water!' }
        ],
        copilot: {
          goal: '讲讲中国“多喝热水”梗，欧美老外听到绝对笑翻！',
          sayCn: '“你知道中国男生最容易踩雷的一句话是‘多喝热水’吗哈哈？你们国家有没有类似的约会梗？”',
          rescueEn: '“Fun China meme: telling your date to ‘drink hot water’ is a famous joke here! Any funny clichés where you live?”',
          fallbackTwoChoice: '“Good listener 👂 or great sense of humor 😂?”',
          tip: '顺手勾一下交接小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'EPISODE 3 CLEAR · Sanlitun Vibe Master!',
        subtitle: 'You mastered China’s MBTI & green-flag slang!',
        souvenirStamp: 'SANLITUN JAZZ · EP.3 CLEAR',
        defaultBuddyNote: 'Total green-flag energy tonight—your “Tài jiāfēn le!” was spot on! 🎷💕',
        nextBranches: [
          { id: 'finale', icon: '✨', title: 'Play Season Finale · 国贸天台星光夜话', desc: 'Deliver the ultimate rom-com skyline finale!' },
          { id: 'rant', icon: '🌙', title: 'Switch World · 深夜宿舍吐槽局', desc: 'Vent about Monday with Chen in Wudaokou!' }
        ],
        copilot: {
          goal: '点击盖章解锁 EP3 三星成就！',
          sayCn: '“三里屯这集聊得太开心了！点盖章收藏今晚的徽章吧！”',
          rescueEn: '“Episode 3 cleared! Stamp Sanlitun on your map!”',
          fallbackTwoChoice: '邀请他去玩终章国贸天台！',
          tip: '点「🏆 盖章通关」返回地图！'
        }
      }
    ]
  },

  'romance:4': {
    sceneImage: 'assets/map-romance-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Ask for Date #2 Smoothly in Mandarin', cn: '用中文自然说出「下次什么时候见」' },
      { id: 'q2', label: 'Deliver the Midnight Skyline Sign-Off', cn: '完成天台星光杀青告别台词' },
      { id: 'q3', label: 'Share Your Favorite Moment from the Series', cn: '聊出本季最难忘的瞬间' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'China Zun Rooftop · Starlight Finale',
        subtitle: 'Midnight lights sparkling across Beijing CBD. It’s the Season Finale of your Beijing Rom-Com!',
        vibeOptions: [
          { id: 'sweet', icon: '✨', label: 'Sweet Movie Ending', cn: '温柔电影感结局', reaction: 'Mia smiles: “Cue the soft piano soundtrack over the Beijing skyline!”' },
          { id: 'bold', icon: '🔥', label: 'Boldly Lock In Date #2', cn: '直接爽快约下次', reaction: 'Mia laughs: “Confidence looks great in Mandarin!”' },
          { id: 'funny', icon: '😂', label: 'Keep It Playful & Witty', cn: '幽默搞笑收尾', reaction: 'Mia grins: “Best couples are always best friends first!”' }
        ],
        copilot: {
          goal: '恋综大结局的仪式感拉满，温馨又自然！',
          sayCn: '“不知不觉来到大结局——国贸星光天台！你想要一个温柔电影结局，还是直接爽快约下次？”',
          rescueEn: '“Welcome to the Season Finale under the Beijing skyline! How do we end our rom-com episode?”',
          fallbackTwoChoice: '“Sweet & cinematic ✨ or playful & funny 😂?”',
          safetyScript: '🛡️ 保持恋综演完杀青的体面感与好心情。',
          tip: '告诉他今天学完这 4 句，中文约会收尾直接毕业！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Starlight Finale Chain · 词成链',
        subtitle: '4 heartwarming Mandarin lines to end a great night and lock in the next hangout.',
        storyChainHint: '感叹难忘 → 顺势约下次 → 暖心叮嘱 → 温柔晚安',
        phrases: [
          { id: 'r4_1', stepTag: '1 · Highlight', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Jīn',t:1},{p:'wǎn',t:3},{p:'tài',t:4},{p:'nán',t:2},{p:'wàng',t:4},{p:'le',t:0}], hanzi: '今晚太难忘了', english: 'Tonight was unforgettable', literal: 'Tonight too hard-to-forget', speak: '今晚太难忘了' },
          { id: 'r4_2', stepTag: '2 · Lock In Next Time', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Xià',t:4},{p:'cì',t:4},{p:'shén',t:2},{p:'me',t:0},{p:'shí',t:2},{p:'hou',t:0},{p:'jiàn?',t:4}], hanzi: '下次什么时候见？', english: 'When can I see you next?', literal: 'Next time what time meet?', speak: '下次什么时候见？' },
          { id: 'r4_3', stepTag: '3 · Caring Touch', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Dào',t:4},{p:'jiā',t:1},{p:'gěi',t:3},{p:'wǒ',t:3},{p:'fā',t:1},{p:'xiāo',t:1},{p:'xi',t:0}], hanzi: '到家给我发消息', english: 'Text me when you get home safe', literal: 'Arrive home give me send message', speak: '到家给我发消息' },
          { id: 'r4_4', stepTag: '4 · Sweet Goodbye', imgFallback: 'assets/map-romance-beijing.jpg', syllables: [{p:'Wǎn',t:3},{p:'ān,',t:1},{p:'hǎo',t:3},{p:'mèng!',t:4}], hanzi: '晚安，好梦！', english: 'Goodnight, sweet dreams!', literal: 'Evening-peace, good dream!', speak: '晚安，好梦！' }
        ],
        copilot: {
          goal: '尤其重点夸第 3 句 `到家给我发消息`——全球通用最高情商暖心金句！',
          sayCn: '“‘Dào jiā gěi wǒ fā xiāoxi’（到家给我发消息），无论对约会对象还是好朋友说都超级暖心！”',
          rescueEn: '“‘Text me when you get home’ in Mandarin is instant 10/10 thoughtful energy—give it a try!”',
          fallbackTwoChoice: '每学会一句就点亮给足鼓励！',
          tip: '最后一句 `晚安，好梦` 温柔轻读，特别好听。'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Midnight Skyline · Season Finale Scene',
        subtitle: 'The rooftop lights twinkle behind you—deliver your unforgettable finale line to Mia!',
        roleplayType: 'quickCards',
        sceneBanner: '✨ Mia checks her watch under the Beijing skyline: “哇，已经快十二点了，时间过得太快了！”',
        twist: {
          badge: '🎬 SEASON FINALE CUT',
          title: 'Director Calls: “Final Close-Up! Deliver Your Best Line!” 🎥💕',
          cn: '终极杀青镜头：灯光打亮，用一句最自然暖心的中文为本季恋综画上完美句号！',
          prompt: 'Pick your closing line live:',
          comebacks: [
            { audioId: 'r4_tw1', pinyin: 'Jīnwǎn tài nánwàng le! Xià cì shénme shíhou jiàn?', hanzi: '今晚太难忘了！下次什么时候见？', en: 'Tonight was unforgettable! When do we meet next?', speak: '今晚太难忘了！下次什么时候见？' },
            { audioId: 'r4_tw2', pinyin: 'Dào jiā gěi wǒ fā xiāoxi! Wǎn ān, hǎo mèng!', hanzi: '到家给我发消息！晚安，好梦！', en: 'Text me when you get home! Goodnight, sweet dreams!', speak: '到家给我发消息！晚安，好梦！' }
          ]
        },
        copilot: {
          goal: '演完杀青镜头疯狂鼓掌放礼花，让他有“演完一部高分网飞恋综”的快乐！',
          sayCn: '“咔！杀青大吉！！你这句台词简直可以直接去演偶像剧了！”',
          rescueEn: '“AND CUT!! That was a 10/10 Season Finale performance!”',
          fallbackTwoChoice: '点「🎉 放礼花夸老外」庆祝杀青！',
          tip: '顺滑切入 Real Talk 聊聊整个恋爱线最喜欢的瞬间。'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Behind the Scenes Cast Chat',
        subtitle: 'Actors out of character! Share honest takeaways from the Beijing Rom-Com series.',
        prompts: [
          { tag: '🎬 Cast Reflection', q: 'Which Mandarin phrase from our episodes are you ACTUALLY most excited to use in real life?', hint: 'Tell Mia why it stuck with you!' },
          { tag: '🌏 Next Adventure', q: 'If we wrote Season 2 of First Date in China, which city should we shoot in—Chengdu, Shanghai, or Yunnan?', hint: 'Ask Mia her favorite romantic city in China!' }
        ],
        copilot: {
          goal: '像剧组杀青花絮一样轻松聊天，顺便收集他对下季题材的真实反馈！',
          sayCn: '“如果咱们拍第二季，你最想去成都吃火锅、去云南看雪山，还是继续逛北京？”',
          rescueEn: '“If we filmed Season 2, where in China should we set it—Chengdu, Shanghai, or Yunnan?”',
          fallbackTwoChoice: '“Chengdu pandas & hotpot 🐼 or Yunnan mountains 🏔️?”',
          tip: '写好一句暖心评语留在结尾战利品卡上！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'SEASON FINALE CLEAR · Rom-Com Star! ✨',
        subtitle: 'You wrapped the Beijing skyline finale!',
        souvenirStamp: 'BEIJING ROM-COM · FINALE ⭐⭐⭐',
        defaultBuddyNote: 'Best co-star ever! “Wǎn ān, hǎo mèng!” See you in Season 2! ✨💕',
        nextBranches: [
          { id: 'travel', icon: '🧋', title: 'Explore Travel World · 北京奇幻 7 日通关', desc: 'Try the Pixar 3D Beijing food & hutong adventure!' },
          { id: 'rant', icon: '🌙', title: 'Explore Late Night · 北京高校深夜吐槽局', desc: 'Hang out in Wudaokou & learn viral youth slang!' }
        ],
        copilot: {
          goal: '点下方按钮盖上大结局三星章！',
          sayCn: '“大结局圆满杀青！盖上三星章回北京地图看看吧！”',
          rescueEn: '“Season Finale cleared!! Stamp your map and explore any other Beijing world anytime!”',
          fallbackTwoChoice: '恭喜他解锁天台徽章！',
          tip: '点「🏆 盖章通关」返回地图！'
        }
      }
    ]
  },

  /* ========================= LATE NIGHT (BEIJING · CHEN) ========================= */
  'rant:2': {
    sceneImage: 'assets/map-rant-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Master “Shèsǐ (社死)” & Viral Reactions', cn: '学会「我社死了 / 救命啊 / 笑死我了」' },
      { id: 'q2', label: 'Survive the 2 AM Accidental Like Twist', cn: '接住半夜手滑点赞暗恋对象旧照反转' },
      { id: 'q3', label: 'Trade 1 Real Cringe Story with Chen', cn: '互爆 1 个真实搞笑社死瞬间' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Wudaokou Midnight Snacks · Cringe Confession',
        subtitle: 'Sitting on tiny plastic stools outside a steaming Beijing snack cart at midnight. How often do you have awkward “cringe” moments?',
        vibeOptions: [
          { id: 'daily', icon: '😳', label: 'Literally Every Single Day', cn: '每天都在社死边缘', reaction: 'Chen laughs: “SAME!! You are about to fall in love with the Chinese word ‘Shèsǐ’ (Social Death)!”' },
          { id: 'text', icon: '📱', label: 'Mostly Texting Disasters', cn: '主要靠发错消息社死', reaction: 'Chen winces: “Sending a screenshot to the person it’s about... instant shèsǐ!!”' },
          { id: 'chill', icon: '😎', label: 'I Play It Off Smooth', cn: '只要我不尴尬就行', reaction: 'Chen grins: “Ooh, teach me your secret! Let’s see if you survive tonight’s twist!”' }
        ],
        copilot: {
          goal: '一开场就抛出中国年轻人最爱的爆梗词“社死（Social Death）”，老外听完必笑！',
          sayCn: '“欢迎来到五道口深夜宵夜摊！今晚教你一个老外学完都会疯狂爱上的词——社死（Social Death）！”',
          rescueEn: '“Tonight’s star slang is ‘Shèsǐ’—literally ‘Social Death’ when something is SO awkward you want to vanish!”',
          fallbackTwoChoice: '“Waving at someone who wasn’t waving at you 👋, or sending a text to the wrong chat 📱?”',
          tip: '先自爆一个你自己的搞笑社死小事，老外马上就放开了！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Social Death Reaction Chain · 词成链',
        subtitle: '4 insanely expressive Chinese internet slang reactions young people say 20 times a day.',
        storyChainHint: '突发尴尬（社死）→ 喊救命 → 听完笑喷 → 别再提了',
        phrases: [
          { id: 'n2_1', stepTag: '1 · Viral Slang', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Wǒ',t:3},{p:'shè',t:4},{p:'sǐ',t:3},{p:'le!',t:0}], hanzi: '我社死了！', english: 'I just died of embarrassment! (lit. social death)', literal: 'I socially-died!', speak: '我社死了！' },
          { id: 'n2_2', stepTag: '2 · Dramatic S.O.S.', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Jiù',t:4},{p:'mìng',t:4},{p:'a!',t:0}], hanzi: '救命啊！', english: 'HELP ME!! (used playfully when cringing or laughing)', literal: 'Save life ah!', speak: '救命啊！' },
          { id: 'n2_3', stepTag: '3 · Chinese “LMAO”', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Xiào',t:4},{p:'sǐ',t:3},{p:'wǒ',t:3},{p:'le!',t:0}], hanzi: '笑死我了！', english: 'I’m dying laughing! (exact equivalent of LMAO)', literal: 'Laugh-dead me!', speak: '笑死我了！' },
          { id: 'n2_4', stepTag: '4 · Move On!', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Bié',t:2},{p:'tí',t:2},{p:'le!',t:0}], hanzi: '别提了！', english: 'Don’t even bring it up!!', literal: 'Don’t mention it!', speak: '别提了！' }
        ],
        copilot: {
          goal: '这 4 句全是欧美年轻人一学就停不下来的高频网梗（尤其 `笑死我了 = LMAO` 和 `救命啊 = HELP`）！',
          sayCn: '“你看中国年轻人聊天多有戏剧张力：尴尬叫‘社死’，好笑叫‘笑死我了’，崩溃叫‘救命啊’！”',
          rescueEn: '“‘Xiào sǐ wǒ le’ is literally Chinese ‘LMAO / I’m dead’—you’ll hear Beijing students say it nonstop!”',
          fallbackTwoChoice: '每念一句就点亮 + 放 😂 表情！',
          tip: '提醒他带点夸张搞笑的语气念，比正经朗读好玩十倍！'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Midnight Snack Table · Cringe Reaction Game',
        subtitle: 'Chen drops real-life disasters—slam your funniest Mandarin reaction!',
        roleplayType: 'quickCards',
        sceneBanner: '🥟 Chen laughs: “昨天我在食堂对着一个背影猛拍肩膀，结果人家一转身——完全不认识！！”',
        twist: {
          badge: '📱 2:00 AM SHÈSǏ EMERGENCY',
          title: 'You Accidentally Liked Your Crush’s Photo From 3 Years Ago! 😳❤️',
          cn: '午夜社死核弹：凌晨两点刷别人主页，手一滑点赞了三年前的一张自拍！',
          prompt: 'Scream your reaction in authentic Beijing youth slang:',
          comebacks: [
            { audioId: 'n2_tw1', pinyin: 'Jiùmìng a! Wǒ shèsǐ le!', hanzi: '救命啊！我社死了！', en: 'HELP!! I just died of social death!', speak: '救命啊！我社死了！' },
            { audioId: 'n2_tw2', pinyin: 'Xiàosǐ wǒ le! Bié tí le!', hanzi: '笑死我了！别提了！', en: 'LMAO! Don’t even mention it!', speak: '笑死我了！别提了！' }
          ]
        },
        copilot: {
          goal: '先让老外用 `笑死我了` 吐槽你的食堂故事，接着甩出「凌晨两点手滑点赞三年前照片」的全球共鸣社死反转！',
          sayCn: '“哈哈快用 ‘Xiàosǐ wǒ le’ 笑我！好了现在轮到你——凌晨两点手滑点赞了三年前的照片怎么办？！”',
          rescueEn: '“2 AM nightmare twist: you accidentally liked a 3-year-old post while scrolling! What do you yell?!”',
          fallbackTwoChoice: '“Delete your whole account immediately 😂 or pretend it never happened 😎?”',
          tip: '这个反转绝对能笑疯全场！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Hall of Fame Cringe Moments',
        subtitle: 'Judgment-free zone! Trade one funny awkward moment and drop “shèsǐ” into English.',
        prompts: [
          { tag: '😳 True Story', q: 'What’s a harmless, hilarious “shèsǐ” moment from school, travel, or work that you can laugh about now?', hint: 'Start with: “Bié tí le! One time I...”' },
          { tag: '😂 Slang Trade', q: 'Teach Chen your favorite slang word for laughing or cringing in English!', hint: 'Compare “I’m dead / LMAO” with “Xiàosǐ wǒ le!”' }
        ],
        copilot: {
          goal: '互换一个搞笑社死小故事，顺便让老外教你一个地道英文梗——双向交流最有朋友感！',
          sayCn: '“讲一个现在回想起来很好笑的社死经历吧，讲完你也教我一个你们那边最潮的英文梗！”',
          rescueEn: '“Trade me one funny ‘shèsǐ’ story, and teach me your favorite English slang for it!”',
          fallbackTwoChoice: '“Pronouncing a word hilariously wrong 🗣️ or tripping in public 👟?”',
          tip: '顺手把你们互换的梗记进交接小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'ROOM 102 CLEAR · Certified Shèsǐ Survivor!',
        subtitle: 'You unlocked China’s funniest midnight slang!',
        souvenirStamp: 'WUDAOKOU SNACKS · SHÈSǏ CLEAR',
        defaultBuddyNote: '“Xiàosǐ wǒ le!” Best midnight cringe-story swap ever! 🥟😂',
        nextBranches: [
          { id: 'spend', icon: '💸', title: 'Next · RM 103 消费观大乱斗', desc: 'Learn “Duòshǒu (剁手)” & debate impulse spending!' },
          { id: 'rooftop', icon: '🎙️', title: 'Jump to Rooftop · 海淀天台自由连麦', desc: 'Unscripted late-night podcast hangout!' }
        ],
        copilot: {
          goal: '点击盖章解锁 Room 102 三星成就！',
          sayCn: '“五道口宵夜摊通关！今晚的社死和笑死我了太地道了！”',
          rescueEn: '“Room 102 cleared! Stamp it on your map and jump to any room you like next!”',
          fallbackTwoChoice: '推荐他下次去玩消费观大乱斗！',
          tip: '点「🏆 盖章通关」返回地图！'
        }
      }
    ]
  },

  'rant:3': {
    sceneImage: 'assets/map-rant-beijing.jpg',
    questChecklist: [
      { id: 'q1', label: 'Unlock “Duòshǒu (剁手)” & “Chītǔ (吃土)”', cn: '学会「剁手 / 吃土 / 开心最重要」' },
      { id: 'q2', label: 'Survive the 11.11 Midnight Cart Twist', cn: '接住双十一购物车爆单反转' },
      { id: 'q3', label: 'Compare Gen-Z Money Habits', cn: '聊出 1 个中美年轻人花钱/存钱差异' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Lantern Alley · Splurge vs. Save Check',
        subtitle: 'It’s payday night in Beijing. What happens to your bank account in the first 48 hours?',
        vibeOptions: [
          { id: 'splurge', icon: '🛍️', label: 'Instant Treat Myself Mode', cn: '立刻买买买奖励自己', reaction: 'Chen laughs: “In China we call that ‘Duòshǒu’ (chopping off your own hand from shopping)!”' },
          { id: 'food', icon: '🍜', label: '90% Goes to Food & Coffee', cn: '全花在吃喝和咖啡上', reaction: 'Chen nods: “Zero regrets! Good food is basically an investment!”' },
          { id: 'save', icon: '🏦', label: 'Strict Saver Mode', cn: '冷静存钱理智派', reaction: 'Chen bows: “Teach me your ways—Taobao sales destroy my willpower every month!”' }
        ],
        copilot: {
          goal: '聊年轻人最共鸣的话题：花钱一时爽，月底吃土！',
          sayCn: '“欢迎来到深夜消费观大乱斗！发工资第一天，你是立刻买买买，还是全花在吃喝上？”',
          rescueEn: '“Payday night! Are you a ‘treat myself’ spender 🛍️ or a disciplined saver 🏦?”',
          fallbackTwoChoice: '“Impulse online shopping 📦 or fancy coffee & food ☕?”',
          tip: '解释中文里的“剁手”和“吃土”，画面感极强老外必记牢！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Broke-But-Happy Slang Chain · 词成链',
        subtitle: '4 hilarious Chinese money-slang gems that every college student & young worker uses.',
        storyChainHint: '冲动买单（剁手）→ 没钱吃土 → 安慰自己值得 → 感叹省钱难',
        phrases: [
          { id: 'n3_1', stepTag: '1 · Impulse Buy', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Wǒ',t:3},{p:'duò',t:4},{p:'shǒu',t:3},{p:'le!',t:0}], hanzi: '我剁手了！', english: 'I splurged again! (lit. chopped off my shopping hand)', literal: 'I chop-hand!', speak: '我剁手了！' },
          { id: 'n3_2', stepTag: '2 · Broke Mode', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Wǒ',t:3},{p:'yào',t:4},{p:'chī',t:1},{p:'tǔ',t:3},{p:'le',t:0}], hanzi: '我要吃土了', english: 'I’m totally broke! (lit. going to eat dirt)', literal: 'I will eat dirt', speak: '我要吃土了' },
          { id: 'n3_3', stepTag: '3 · Zero Regrets', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Zhí',t:2},{p:'de!',t:0},{p:'Kāi',t:1},{p:'xīn',t:1},{p:'zuì',t:4},{p:'zhòng',t:4},{p:'yào',t:4}], hanzi: '值得！开心最重要', english: 'Worth it! Happiness matters most!', literal: 'Worth! Happy most important', speak: '值得！开心最重要！' },
          { id: 'n3_4', stepTag: '4 · Universal Truth', imgFallback: 'assets/map-rant-beijing.jpg', syllables: [{p:'Shěng',t:3},{p:'qián',t:2},{p:'tài',t:4},{p:'nán',t:2},{p:'le',t:0}], hanzi: '省钱太难了', english: 'Saving money is SO hard!', literal: 'Save money too hard', speak: '省钱太难了' }
        ],
        copilot: {
          goal: '解释 `吃土 = eat dirt`（月底穷到只能吃土），老外听完都会笑到拍桌！',
          sayCn: '“买太多叫‘剁手’，月底没钱叫‘吃土’，但最后还是会安慰自己：‘值得！开心最重要！’”',
          rescueEn: '“‘Chī tǔ’ literally means ‘eating dirt’ because you spent all your money—China’s funniest slang for being broke!”',
          fallbackTwoChoice: '每念一句就点亮发 XP！',
          tip: '这 4 句又是一条超顺的心理因果链！'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: '11.11 Shopping Festival · Cart Showdown',
        subtitle: 'It’s 11:59 PM on China’s giant Singles’ Day sale—decide the fate of your shopping cart!',
        roleplayType: 'quickCards',
        sceneBanner: '💸 Chen stares at his phone: “完了，我淘宝购物车已经塞满 ¥2,000 了，还有一分钟开抢！买不买？！”',
        twist: {
          badge: '🛒 11:59 PM DOUBLE-11 TWIST',
          title: 'Flash Sale Countdown: 10 Seconds Left on That Dream Gadget! ⏱️💳',
          cn: '反转：你种草半年的绝美耳机/球鞋突然限时七折，最后 10 秒倒计时！',
          prompt: 'Make your midnight money decision in Mandarin:',
          comebacks: [
            { audioId: 'n3_tw1', pinyin: 'Wǒ duòshǒu le! Zhíde, kāixīn zuì zhòngyào!', hanzi: '我剁手了！值得，开心最重要！', en: 'I bought it! Worth it, happiness first!', speak: '我剁手了！值得，开心最重要！' },
            { audioId: 'n3_tw2', pinyin: 'Shěngqián tài nán le, wǒ yào chītǔ le!', hanzi: '省钱太难了，我要吃土了！', en: 'Saving is so hard, I’m gonna eat dirt!', speak: '省钱太难了，我要吃土了！' }
          ]
        },
        copilot: {
          goal: '演双十一零点抢购的紧张感，让他当场决定剁手还是忍住！',
          sayCn: '“10、9、8……限时七折最后几秒了！快做决定——剁手还是省钱？！”',
          rescueEn: '“10 seconds left on China’s Black Friday (11.11)! Hit checkout or save yourself from eating dirt?!”',
          fallbackTwoChoice: '“Buy it now 🛒 or Close the app fast 🏃?”',
          tip: '气氛直接拉满！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Best & Worst Impulse Buys',
        subtitle: 'Confess your funniest splurges and compare cost of living!',
        prompts: [
          { tag: '📦 Best Splurge', q: 'What’s one purchase where you thought “Wǒ duòshǒu le”... but it was 100% “Zhíde!”?', hint: 'A trip? Headphones? Coffee machine?' },
          { tag: '🛍️ Black Friday vs 11.11', q: 'Do you go crazy on Black Friday / Cyber Monday, or ignore sales completely?', hint: 'Ask Chen how fast same-day delivery is in Beijing!' }
        ],
        copilot: {
          goal: '聊最值的一次剁手和两国网购/快递速度对比！',
          sayCn: '“你买过最贵但觉得‘太值得了’的东西是什么？北京外卖和快递经常半小时就送到！”',
          rescueEn: '“What’s the most ‘worth it’ impulse buy you’ve ever made?”',
          fallbackTwoChoice: '“Tech gadgets 💻, Travel tickets ✈️, or Clothes/Shoes 👟?”',
          tip: '顺手更新交接小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'ROOM 103 CLEAR · Smart Spender Certified!',
        subtitle: 'You mastered China’s funniest shopping & money slang!',
        souvenirStamp: 'LANTERN ALLEY · 剁手 CLEAR',
        defaultBuddyNote: '“Zhíde! Kāixīn zuì zhòngyào!” Hope you don’t have to chītǔ this month! 💸😂',
        nextBranches: [
          { id: 'rooftop', icon: '🎙️', title: 'Head to Rooftop · 海淀天台自由连麦', desc: 'Unscripted late-night podcast hangout!' },
          { id: 'travel', icon: '🧋', title: 'Switch World · 北京奇幻 7 日通关', desc: 'Go grab a Beijing boba or night BBQ!' }
        ],
        copilot: {
          goal: '点击盖章解锁 Room 103 三星！',
          sayCn: '“消费观大乱斗通关啦！点盖章去领你的剁手徽章吧！”',
          rescueEn: '“Room 103 cleared! Stamp your map and pick your next hangout!”',
          fallbackTwoChoice: '引导他去天台自由连麦！',
          tip: '点「🏆 盖章通关」返回地图！'
        }
      }
    ]
  },

  'rant:4': {
    sceneImage: 'assets/scene-rant-dorm.jpg',
    questChecklist: [
      { id: 'q1', label: 'Use Conversational Fillers Like a Native', cn: '用出「说实话 / 我懂你的意思 / 交个朋友吧」' },
      { id: 'q2', label: 'Survive the “Ask Anything About China” Twist', cn: '完成天台真心话快问快答' },
      { id: 'q3', label: 'Wrap Up Like Real Late-Night Friends', cn: '自然说出「随时找我聊」' }
    ],
    phases: [
      {
        id: 'vibe', short: '01 Vibe', duration: '03:00',
        title: 'Haidian Rooftop · Late-Night Podcast Party',
        subtitle: 'Fairy lights, cool Beijing night air, and two friends on a rooftop podcast. Pick tonight’s vibe!',
        vibeOptions: [
          { id: 'curious', icon: '🌏', label: 'Ask Anything About China', cn: '真实中国好奇问答', reaction: 'Chen grins: “No filter tonight—ask me anything about real life in Beijing!”' },
          { id: 'deep', icon: '🌌', label: '2 AM Deep Life Thoughts', cn: '凌晨两点深度夜话', reaction: 'Chen smiles: “Peak dorm rooftop energy—let’s get philosophical!”' },
          { id: 'comedy', icon: '🎙️', label: 'Pure Comedy Banter', cn: '纯纯搞笑唠嗑局', reaction: 'Chen laughs: “Welcome to the Beijing-LA Midnight Show!”' }
        ],
        copilot: {
          goal: '海淀天台终极自由局——彻底告别教材，像两个真的好朋友录播客一样聊！',
          sayCn: '“欢迎来到海淀宿舍天台！今儿没有剧本限制，你想聊真实中国冷知识、人生哲理还是纯搞笑？”',
          rescueEn: '“Welcome to the Haidian Rooftop Podcast! Zero textbook rules tonight—what vibe are we rolling with?”',
          fallbackTwoChoice: '“Wild China Q&A 🌏 or Funny life stories 🎙️?”',
          tip: '把氛围聊松弛，这就是 Talkbuddy 最让人上瘾的“真朋友”感觉！'
        }
      },
      {
        id: 'phrases', short: '02 Gear Up', duration: '05:00',
        title: 'Real-Friend Flow Chain · 词成链',
        subtitle: '4 natural conversational glue phrases that make your Mandarin sound 10x more fluent.',
        storyChainHint: '坦诚开头 → 表示懂你 → 爽快交友 → 随时再聊',
        phrases: [
          { id: 'n4_1', stepTag: '1 · Be Honest', imgFallback: 'assets/scene-rant-dorm.jpg', syllables: [{p:'Shuō',t:1},{p:'shí',t:2},{p:'huà...',t:4}], hanzi: '说实话……', english: 'To be honest / Honestly...', literal: 'Speak real-words...', speak: '说实话' },
          { id: 'n4_2', stepTag: '2 · True Empathy', imgFallback: 'assets/scene-rant-dorm.jpg', syllables: [{p:'Wǒ',t:3},{p:'dǒng',t:3},{p:'nǐ',t:3},{p:'de',t:0},{p:'yì',t:4},{p:'si',t:0}], hanzi: '我懂你的意思', english: 'I totally get what you mean', literal: 'I understand your meaning', speak: '我懂你的意思' },
          { id: 'n4_3', stepTag: '3 · Instant Friend', imgFallback: 'assets/scene-rant-dorm.jpg', syllables: [{p:'Jiāo',t:1},{p:'ge',t:0},{p:'péng',t:2},{p:'you',t:0},{p:'ba!',t:0}], hanzi: '交个朋友吧！', english: 'Let’s be friends!', literal: 'Make a friend!', speak: '交个朋友吧！' },
          { id: 'n4_4', stepTag: '4 · Always Welcome', imgFallback: 'assets/scene-rant-dorm.jpg', syllables: [{p:'Suí',t:2},{p:'shí',t:2},{p:'zhǎo',t:3},{p:'wǒ',t:3},{p:'liáo!',t:2}], hanzi: '随时找我聊！', english: 'Hit me up to chat anytime!', literal: 'Anytime find me chat!', speak: '随时找我聊！' }
        ],
        copilot: {
          goal: '这 4 句是极佳的“万能对话润滑剂”，老外哪怕只夹在英文句子开头说一句 `Shuō shíhuà...` 听起来都巨像母语者！',
          sayCn: '“英文老爱说 ‘Honestly...’，中文你就说 ‘Shuō shíhuà...’，一开口就超地道！”',
          rescueEn: '“Starting any thought with ‘Shuō shíhuà...’ (Honestly...) instantly makes you sound fluent!”',
          fallbackTwoChoice: '每念一句就点亮发 XP！',
          tip: '最后两句 `交个朋友吧` / `随时找我聊` 天然促成老外下次复购再约你！'
        }
      },
      {
        id: 'roleplay', short: '03 Roleplay', duration: '08:00',
        title: 'Rooftop Podcast · Live Rapid-Fire',
        subtitle: 'You’re co-hosting the Midnight Beijing Show with Chen—react fast and keep the banter flowing!',
        roleplayType: 'quickCards',
        sceneBanner: '🎙️ Chen taps the mic: “欢迎收听北京海淀深夜电台！说实话，你觉得学中文最难的是什么？”',
        twist: {
          badge: '🎙️ LIVE LISTENER CALL-IN',
          title: 'Surprise Question: “What’s One Thing About China That Totally Surprised You?” 🌏✨',
          cn: '播客听众来电：用“说实话……”开头回答一个最让你意外的中国印象，并向对方发出交友邀请！',
          prompt: 'Drop your live podcast sign-off:',
          comebacks: [
            { audioId: 'n4_tw1', pinyin: 'Shuō shíhuà, wǒ dǒng nǐ de yìsi! Tài kù le!', hanzi: '说实话，我懂你的意思！太酷了！', en: 'Honestly, I totally get you! So cool!', speak: '说实话，我懂你的意思！太酷了！' },
            { audioId: 'n4_tw2', pinyin: 'Jiāo ge péngyou ba! Suíshí zhǎo wǒ liáo!', hanzi: '交个朋友吧！随时找我聊！', en: 'Let’s be friends! Hit me up anytime!', speak: '交个朋友吧！随时找我聊！' }
          ]
        },
        copilot: {
          goal: '玩一场真真正正的“双人深夜电台连麦”，完全放开聊！',
          sayCn: '“叮！有听众打进热线啦～请嘉宾用 ‘Shuō shíhuà...’ 开头回答！”',
          rescueEn: '“Live caller on the air!! Start with ‘Shuō shíhuà...’ and give us your honest take!”',
          fallbackTwoChoice: '点礼花 🎉 为你们的首期深夜播客干杯！',
          tip: '气氛最好时切入 Real Talk 自由聊！'
        }
      },
      {
        id: 'realtalk', short: '04 Real Talk', duration: '06:00',
        title: 'Real Talk · Free Rooftop Hangout',
        subtitle: 'No cards, no limits—just two friends across time zones.',
        prompts: [
          { tag: '🌏 Myth Buster', q: 'Ask Chen ONE candid question about daily student life, food, music, or cities in China!', hint: 'Start with “Shuō shíhuà...”!' },
          { tag: '🤝 Real Connection', q: 'What kind of topics or future Beijing episodes would make you excited to jump back on Talkbuddy next week?', hint: 'Tell Chen—he’ll note it down for your next hangout!' }
        ],
        copilot: {
          goal: '真挚地听老外聊他对中国的好奇，以及他下次最想聊什么主题（帮平台顺便做用户调研！）',
          sayCn: '“说实话，跟你聊完感觉像认识很久的朋友！你下次还想在北京聊什么主题呀？”',
          rescueEn: '“Honestly, this felt like hanging out with a real friend! What topic should we do next time?”',
          fallbackTwoChoice: '“Chinese street food 🥟, Gaming/Movies 🎮, or Everyday dating/work talk 💬?”',
          tip: '把他的反馈写进右侧小纸条！'
        }
      },
      {
        id: 'wrap', short: '05 Clear!', duration: '03:00',
        title: 'ROOFTOP CLEAR · Official Beijing Homie! 🎙️',
        subtitle: 'You conquered the Haidian Rooftop Hangout!',
        souvenirStamp: 'HAIDIAN ROOFTOP · HOMIE ⭐⭐⭐',
        defaultBuddyNote: '“Jiāo ge péngyou ba! Suíshí zhǎo wǒ liáo!” Best late-night podcast co-host! 🎙️🌙',
        nextBranches: [
          { id: 'travel', icon: '🧋', title: 'Explore Travel World · 北京奇幻 7 日通关', desc: 'Jump into the Pixar 3D Beijing food & hutong adventure!' },
          { id: 'romance', icon: '❤️', title: 'Explore Romance World · 京城心动指南', desc: 'Jump into the Wudaoying & Shichahai sunset rom-com!' }
        ],
        copilot: {
          goal: '点击盖章解锁天台三星徽章！',
          sayCn: '“海淀天台通关！随时找我聊，下次见！”',
          rescueEn: '“Rooftop cleared!! Hit me up anytime—Suíshí zhǎo wǒ liáo!”',
          fallbackTwoChoice: '点下方按钮盖章返回地图！',
          tip: '点「🏆 盖章通关」返回地图！'
        }
      }
    ]
  }
};
