Page({
  data: {
    cases: [
      { 
        id: 's1', 
        name: '小李', 
        grade: '八年级',
        subject: '化学',
        progress: 68, 
        thumb: '../../images/student/xiaoli.jpg',
        achievements: ['化学实验优秀奖', '团队合作奖'],
        recentWork: '化学元素周期表制作',
        teacherNote: '对化学元素理解深入，制作的作品很有创意！'
      },
      { 
        id: 's2', 
        name: '小陈', 
        grade: '九年级',
        subject: '历史',
        progress: 72, 
        thumb: '../../images/student/xiaochen.jpg',
        achievements: ['历史知识竞赛二等奖', '最佳表现奖'],
        recentWork: '历史时间轴制作',
        teacherNote: '历史知识掌握扎实，时间轴制作精美，逻辑清晰！'
      },
    
      { 
        id: 's3', 
        name: '小黄', 
        grade: '八年级',
        subject: '生物',
        progress: 58, 
        thumb: '../../images/student/xiaohuang.jpg',
        achievements: ['生物标本制作奖', '细心观察奖'],
        recentWork: '植物标本制作',
        teacherNote: '观察细致入微，标本制作精美，对生物充满兴趣！'
      },
      { 
        id: 's4', 
        name: '小林', 
        grade: '七年级',
        subject: '语文',
        progress: 35, 
        thumb: '../../images/student/xiaoyuan.jpg',
        achievements: ['作文进步奖', '课堂积极奖'],
        recentWork: '《我的家乡》作文',
        teacherNote: '从不敢表达到现在能主动举手发言，进步很大！'
      },
      
      { 
        id: 's5', 
        name: '小张', 
        grade: '七年级',
        subject: '物理',
        progress: 50, 
        thumb: '../../images/student/xiaozhang.jpg',
        achievements: ['实验操作能手', '创新思维奖'],
        recentWork: '物理实验报告',
        teacherNote: '动手能力强，实验操作规范，善于发现问题！'
      },
      { 
        id: 's6', 
        name: '小王', 
        grade: '九年级',
        subject: '英语',
        progress: 78, 
        thumb: '../../images/student/xiaowang.jpg',
        achievements: ['英语演讲比赛一等奖', '学习标兵'],
        recentWork: '英语口语展示',
        teacherNote: '口语表达流利，发音标准，是同学们的好榜样！'
      },
      
      { 
        id: 's7', 
        name: '小刘', 
        grade: '七年级',
        subject: '地理',
        progress: 45, 
        thumb: '../../images/student/xiaoliu.jpg',
        achievements: ['地理模型制作奖', '观察力奖'],
        recentWork: '地理模型制作',
        teacherNote: '空间想象能力强，地理模型制作精细，很有天赋！'
      },
      { 
        id: 's8', 
        name: '小周', 
        grade: '八年级',
        subject: '数学',
        progress: 62, 
        thumb: '../../images/student/xiaozhou.jpg',
        achievements: ['数学竞赛三等奖', '进步之星'],
        recentWork: '几何证明题集',
        teacherNote: '逻辑思维能力强，解题思路清晰，继续保持！'
      },
      
    ]
  },
  onCaseTap(e) {
    const id = e.currentTarget.dataset.id
    // 跳转到学生独立档案页面
    wx.navigateTo({
      url: `/pages/student-profile/index?id=${id}`
    })
  }
})

