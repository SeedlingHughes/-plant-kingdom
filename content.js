/*
  ┌──────────────────────────────────────────────────────────────┐
  │  禾苗的植物王国 · 内容填写区                             │
  │  文件夹的母子关系已经写进 items / entries 数组。              │
  │                                                              │
  │  1. 文字：修改双引号 " " 里面的内容。                        │
  │  2. 图片：放到 assets/images/，再把路径改成                 │
  │     "./assets/images/你的图片名.jpg"                         │
  │  3. 子文件夹：放到对应母文件夹的 items 数组里。              │
  │  4. 照片：放到对应叶子文件夹的 entries 数组里。              │
  │  5. 上传的照片只出现在自己的相册页，不会被拿来当封面。       │
  │                                                              │
  │  详细步骤请看同文件夹里的《内容填写指南.md》。                │
  └──────────────────────────────────────────────────────────────┘
*/

window.SITE_CONTENT = {
  profile: {
    name: "禾苗",
    tag: "PLAYER 01 · PLANT KINGDOM",
    title: "你好",
    titleSecond: "我是禾苗",
    titleAccent: "欢迎来到植物王国",
    intro: "植物王国里 充满的幸福的碎片",
    hint: "今天也要开心发芽。",
    portrait: "./assets/images/pixel-hero.svg",
    portraitAlt: "方块风的植物小角色",
    aboutTitle: "国王简介",
    aboutParagraphs: [
      "我是一颗对生活充满好奇的植物",
      "这部分还在更新中"
    ],
    facts: [
      {
        label: "幸运色",
        value: "绿色"
      },
      {
        label: "生日",
        value: "2008 02 15"
      },
      {
        label: "星座",
        value: "水瓶座"
      },
      {
        label: "MBTI",
        value: "ENFP"
      },
      {
        label: "存档点",
        value: "一直在长大"
      }
    ],
    contactLabel: "联系",
    contactTitle: "给植物国王寄一封信",
    contactText: "欢迎来植物王国找我玩！如果也喜欢电影、旅行，或者只是想聊聊天，都可以写信给我。",
    contactEmail: "seedlinghughes@icloud.com",
    footerNote: "在植物王国里，慢慢长大。"
  },
  root: {
    eyebrow: "ROOT",
    title: "根脉",
    description: "在根脉中了解植物国王吧！",
    folder: "植物王国/root",
    items: [
      {
        id: "land",
        slug: "root/land",
        title: "蔓延过的土地",
        english: "PLACES I'VE TOUCHED",
        kind: "gallery",
        pixelType: "land",
        folder: "植物王国/root/蔓延过的土地",
        description: "这个文件夹还在等第一片土地。以后把旅行照片和文字放进去，就会出现在这里。",
        entries: []
      },
      {
        id: "art",
        slug: "root/art",
        title: "影响我的艺术",
        english: "ART THAT SHAPED ME",
        kind: "folder",
        pixelType: "art",
        folder: "植物王国/root/影响我的艺术",
        description: "这里是国王的精神世界",
        items: [
          {
            id: "film",
            slug: "root/art/film",
            title: "电影",
            english: "FILM",
            kind: "gallery",
            pixelType: "film",
            folder: "植物王国/root/影响我的艺术/电影",
            description: "这个子文件夹还没有内容，等下一部喜欢的电影入住。",
            entries: []
          },
          {
            id: "novel",
            slug: "root/art/novel",
            title: "小说",
            english: "NOVEL",
            kind: "gallery",
            pixelType: "novel",
            folder: "植物王国/root/影响我的艺术/小说",
            description: "这个子文件夹还没有内容，等一本想反复读的小说入住。",
            entries: []
          },
          {
            id: "script",
            slug: "root/art/script",
            title: "剧本",
            english: "SCRIPT",
            kind: "gallery",
            pixelType: "script",
            folder: "植物王国/root/影响我的艺术/剧本",
            description: "这个子文件夹还没有内容，等一个正在构思的故事入住。",
            entries: []
          }
        ]
      }
    ]
  },
  branches: {
    eyebrow: "BRANCHES",
    title: "枝叶",
    description: "这里是植物很重要的部分",
    folder: "植物王国/branches",
    items: [
      {
        id: "king",
        slug: "branches/king",
        title: "国王",
        english: "THE KING",
        kind: "gallery",
        pixelType: "camera",
        folder: "植物王国/branches/国王",
        description: "国王的自恋拍拍",
        entries: [
          {
            title: "国王相册 · 01",
            image: "./assets/images/selfie-01.jpg",
            imageAlt: "国王相册中的第 01 张照片",
            text: "和茗茗猪在北京的Lolita party"
          },
          {
            title: "国王相册 · 02",
            image: "./assets/images/selfie-02.jpg",
            imageAlt: "国王相册中的第 02 张照片",
            text: "2026 10 30到武汉和心悦见面啦"
          },
          {
            title: "国王相册 · 03",
            image: "./assets/images/selfie-03.jpg",
            imageAlt: "国王相册中的第 03 张照片",
            text: "高高藻趁运动会来上海找我玩啦"
          },
          {
            title: "国王相册 · 04",
            image: "./assets/images/selfie-04.jpg",
            imageAlt: "国王相册中的第 04 张照片",
            text: "2026年的圣诞和菲菲汪在一起"
          },
          {
            title: "国王相册 · 05",
            image: "./assets/images/selfie-05.jpg",
            imageAlt: "国王相册中的第 05 张照片",
            text: "拍了一上午照片 累累"
          },
          {
            title: "国王相册 · 06",
            image: "./assets/images/selfie-06.jpg",
            imageAlt: "国王相册中的第 06 张照片",
            text: "这张很漂亮 喜欢喜欢"
          },
          {
            title: "国王相册 · 07",
            image: "./assets/images/selfie-07.jpg",
            imageAlt: "国王相册中的第 07 张照片",
            text: "这是菲菲汪给我拍的第一张哦"
          },
          {
            title: "国王相册 · 08",
            image: "./assets/images/selfie-09.jpg",
            imageAlt: "国王相册中的第 08 张照片",
            text: "好萌"
          },
          {
            title: "国王相册 · 09",
            image: "./assets/images/selfie-10.jpg",
            imageAlt: "国王相册中的第 09 张照片",
            text: "和高高藻大吃一顿"
          },
          {
            title: "国王相册 · 10",
            image: "./assets/images/selfie-11.jpg",
            imageAlt: "国王相册中的第 10 张照片",
            text: "QAQ在准备比赛发言"
          },
          {
            title: "国王相册 · 11",
            image: "./assets/images/selfie-12.jpg",
            imageAlt: "国王相册中的第 11 张照片",
            text: "突发奇想和舍友去吃滨寿司"
          },
          {
            title: "国王相册 · 12",
            image: "./assets/images/selfie-13.jpg",
            imageAlt: "国王相册中的第 12 张照片",
            text: "喜欢鳗鱼"
          },
          {
            title: "国王相册 · 13",
            image: "./assets/images/selfie-14.jpg",
            imageAlt: "国王相册中的第 13 张照片",
            text: "今天化了美美的妆"
          },
          {
            title: "国王相册 · 14",
            image: "./assets/images/selfie-15.jpg",
            imageAlt: "国王相册中的第 14 张照片",
            text: "想把这个货架全部拿下"
          },
          {
            title: "国王相册 · 15",
            image: "./assets/images/selfie-16.jpg",
            imageAlt: "国王相册中的第 15 张照片",
            text: "18岁的第一张照片是朝朝拍哒"
          },
          {
            title: "国王相册 · 16",
            image: "./assets/images/selfie-17.jpg",
            imageAlt: "国王相册中的第 16 张照片",
            text: "高高藻也是国王的御用摄影师"
          },
          {
            title: "国王相册 · 17",
            image: "./assets/images/selfie-18.jpg",
            imageAlt: "国王相册中的第 17 张照片",
            text: "朝朝的大作"
          },
          {
            title: "国王相册 · 18",
            image: "./assets/images/selfie-19.jpg",
            imageAlt: "国王相册中的第 18 张照片",
            text: "还是在北京哦"
          },
          {
            title: "国王相册 · 19",
            image: "./assets/images/selfie-20.jpg",
            imageAlt: "国王相册中的第 19 张照片",
            text: "来自茗茗猪"
          },
          {
            title: "国王相册 · 20",
            image: "./assets/images/selfie-22.jpg",
            imageAlt: "国王相册中的第 20 张照片",
            text: "五蚂蚁～"
          }
        ]
      },
      {
        id: "members",
        slug: "branches/members",
        title: "王国成员",
        english: "KINGDOM MEMBERS",
        kind: "folder",
        pixelType: "members",
        folder: "植物王国/branches/王国成员",
        description: "国王和友友们的快乐日常",
        items: [
          {
            id: "friends",
            slug: "branches/members/friends",
            title: "友友",
            english: "FRIENDS",
            kind: "folder",
            pixelType: "folder",
            folder: "植物王国/branches/王国成员/友友",
            description: "或许你想探索友谊魔法",
            items: [
              {
                id: "zhaozhao",
                slug: "branches/members/friends/zhaozhao",
                title: "朝朝",
                english: "ZHAOZHAO",
                kind: "gallery",
                pixelType: "camera",
                folder: "植物王国/branches/王国成员/友友/朝朝",
                description: "朝朝是植物的小太阳",
                entries: [
                  {
                    title: "和朝朝在一起",
                    image: "./assets/images/friendship-01.jpg",
                    imageAlt: "朝朝文件夹中的第 1 张照片",
                    text: "我们见面最多 但是合照最少T-T"
                  },
                  {
                    title: "朝朝的快乐碎片",
                    image: "./assets/images/friendship-02.jpg",
                    imageAlt: "朝朝文件夹中的第 2 张照片",
                    text: "好开心嘿嘿"
                  }
                ]
              },
              {
                id: "plant-table",
                slug: "branches/members/friends/plant-table",
                title: "植物桌",
                english: "PLANT TABLE",
                kind: "gallery",
                pixelType: "camera",
                folder: "植物王国/branches/王国成员/友友/植物桌",
                description: "神秘植物桌",
                note: "这个文件夹里还有 1 个 .MOV 视频，当前相册只展示图片。",
                entries: [
                  {
                    title: "植物桌小聚",
                    image: "./assets/images/friendship-03.jpg",
                    imageAlt: "植物桌文件夹中的第 1 张照片",
                    text: "高高藻是植物的翻译官"
                  },
                  {
                    title: "植物桌的快乐时刻",
                    image: "./assets/images/friendship-04.jpg",
                    imageAlt: "植物桌文件夹中的第 2 张照片",
                    text: "王国不能没有高高藻"
                  }
                ]
              }
            ]
          },
          {
            id: "love",
            slug: "branches/members/love",
            title: "💗",
            english: "LOVE",
            kind: "folder",
            pixelType: "heart",
            folder: "植物王国/branches/王国成员/💗",
            description: "心悦心悦心悦",
            items: [
              {
                id: "confession",
                slug: "branches/members/love/confession",
                title: "10.5心悦向我表白啦",
                english: "10.05",
                kind: "gallery",
                pixelType: "heart",
                folder: "植物王国/branches/王国成员/💗/10.5心悦向我表白啦",
                description: "",
                entries: [
                  {
                    title: "10.5 心悦向我表白啦",
                    image: "./assets/images/love-01.jpg",
                    imageAlt: "10.5 心悦向我表白啦 · 照片 01",
                    text: ""
                  },
                  {
                    title: "",
                    image: "./assets/images/love-02.jpg",
                    imageAlt: " · 照片 02",
                    text: ""
                  },
                  {
                    title: "",
                    image: "./assets/images/love-03.jpg",
                    imageAlt: " · 照片 03",
                    text: ""
                  },
                  {
                    title: "",
                    image: "./assets/images/love-04.jpg",
                    imageAlt: " · 照片 04",
                    text: ""
                  },
                  {
                    title: "",
                    image: "./assets/images/love-05.jpg",
                    imageAlt: " · 照片 05",
                    text: ""
                  }
                ]
              },
              {
                id: "together",
                slug: "branches/members/love/together",
                title: "10.31我们在一起啦",
                english: "10.31",
                kind: "gallery",
                pixelType: "heart",
                folder: "植物王国/branches/王国成员/💗/10.31我们在一起啦",
                description: "",
                entries: [
                  {
                    title: "10.31 我们在一起啦",
                    image: "./assets/images/love-06.jpg",
                    imageAlt: "10.31 我们在一起啦 · 照片 06",
                    text: "10 月的最后一天，我们正式写下了属于两个人的第一页。"
                  },
                  {
                    title: "在一起的第一页",
                    image: "./assets/images/love-07.jpg",
                    imageAlt: "在一起的第一页 · 照片 07",
                    text: ""
                  }
                ]
              },
              {
                id: "long-distance",
                slug: "branches/members/love/long-distance",
                title: "异地恋日常",
                english: "DAILY LIFE",
                kind: "gallery",
                pixelType: "heart",
                folder: "植物王国/branches/王国成员/💗/异地恋日常",
                description: "",
                entries: [
                  {
                    title: "异地恋日常",
                    image: "./assets/images/love-08.jpg",
                    imageAlt: "异地恋日常 · 照片 08",
                    text: "",
                    fit: "contain"
                  }
                ]
              },
              {
                id: "senior-year",
                slug: "branches/members/love/senior-year",
                title: "读高三时，心悦回来看我",
                english: "SENIOR YEAR",
                kind: "gallery",
                pixelType: "heart",
                folder: "植物王国/branches/王国成员/💗/读高三时，心悦回来看我",
                description: "",
                entries: [
                  {
                    title: "读高三时，心悦回来看我",
                    image: "./assets/images/love-09.jpg",
                    imageAlt: "读高三时，心悦回来看我 · 照片 09",
                    text: ""
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
};
