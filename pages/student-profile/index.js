// student-profile/index.js
Page({
  data: {
    // 当前活跃标签
    activeTab: 'cases',
    
    // 学生信息
    studentInfo: {
      id: '',
      name: '',
      grade: '',
      subject: '',
      studentId: '',
      avatar: '',
      progress: 0
    },
    
    // 用户类型
    userType: '',
    teacherAvatar: null,
    
    // 成长案例
    growthCases: [],
    
    // 电子勋章
    allBadges: [
      { id: 'b1', name: '学习之星', icon: '⭐', description: '学习态度认真，成绩优秀' },
      { id: 'b2', name: '进步之星', icon: '📈', description: '学习有明显进步' },
      { id: 'b3', name: '助人为乐', icon: '🤝', description: '乐于帮助同学' },
      { id: 'b4', name: '创新思维', icon: '💡', description: '思维活跃，有创新精神' },
      { id: 'b5', name: '团队合作', icon: '👥', description: '善于团队协作' },
      { id: 'b6', name: '勇敢表达', icon: '🎤', description: '敢于表达自己的想法' },
      { id: 'b7', name: '细心观察', icon: '🔍', description: '观察细致入微' },
      { id: 'b8', name: '坚持不懈', icon: '💪', description: '遇到困难不放弃' }
    ],
    earnedBadges: [],
    
    // 悄悄话
    messages: [],
    
    // 弹窗状态
    showCaseModal: false,
    showMessageModal: false,
    
    // 添加案例表单
    caseTypes: [
      { name: '精彩回答', value: 'answer' },
      { name: '进步作业', value: 'homework' },
      { name: '助人为乐', value: 'help' },
      { name: '课堂表现', value: 'performance' },
      { name: '创新思维', value: 'innovation' },
      { name: '团队合作', value: 'teamwork' }
    ],
    caseTypeIndex: 0,
    caseTitle: '',
    caseDescription: '',
    caseTags: [],
    tagInput: '',
    canSaveCase: false,
    
    // 发送消息
    messageContent: ''
  },

  onLoad(options) {
    // 获取学生ID
    const studentId = options.id || 's1'
    
    // 检查登录状态
    this.checkLoginStatus()
    
    // 加载学生信息
    this.loadStudentInfo(studentId)
    
    // 加载学生数据
    this.loadStudentData(studentId)
  },

  // 检查登录状态
  checkLoginStatus() {
    const isLoggedIn = wx.getStorageSync('is_logged_in')
    const userInfo = wx.getStorageSync('user_info')
    
    if (!isLoggedIn || !userInfo) {
      wx.showModal({
        title: '提示',
        content: '请先登录',
        showCancel: false,
        success: () => {
          wx.navigateTo({ url: '/pages/login/index' })
        }
      })
      return
    }
    
    this.setData({ userType: userInfo ? userInfo.userType : '' })
  },

  // 加载学生信息
  loadStudentInfo(studentId) {
    // 使用与 cases 页面一致的数据源
    const cases = [
      { 
        id: 's1', 
        name: '小李', 
        grade: '八年级',
        subject: '化学',
        progress: 68, 
        thumb: '../../images/student/xiaoli.jpg'
      },
      { 
        id: 's2', 
        name: '小陈', 
        grade: '九年级',
        subject: '历史',
        progress: 72, 
        thumb: '../../images/student/xiaochen.jpg'
      },
      { 
        id: 's3', 
        name: '小黄', 
        grade: '八年级',
        subject: '生物',
        progress: 58, 
        thumb: '../../images/student/xiaohuang.jpg'
      },
      { 
        id: 's4', 
        name: '小林', 
        grade: '七年级',
        subject: '语文',
        progress: 35, 
        thumb: '../../images/student/xiaoyuan.jpg'
      },
      { 
        id: 's5', 
        name: '小张', 
        grade: '七年级',
        subject: '物理',
        progress: 50, 
        thumb: '../../images/student/xiaozhang.jpg'
      },
      { 
        id: 's6', 
        name: '小王', 
        grade: '九年级',
        subject: '英语',
        progress: 78, 
        thumb: '../../images/student/xiaowang.jpg'
      },
      { 
        id: 's7', 
        name: '小刘', 
        grade: '七年级',
        subject: '地理',
        progress: 45, 
        thumb: '../../images/student/xiaoliu.jpg'
      },
      { 
        id: 's8', 
        name: '小周', 
        grade: '八年级',
        subject: '数学',
        progress: 62, 
        thumb: '../../images/student/xiaozhou.jpg'
      }
    ]

    const found = cases.find(s => s.id === studentId) || cases[0]
    const student = {
      id: found.id,
      name: found.name,
      grade: found.grade,
      subject: found.subject,
      studentId: '2024' + found.id.replace('s','').padStart(3, '0'),
      avatar: found.thumb,
      progress: found.progress
    }
    this.setData({ studentInfo: student })
    
    // 设置页面标题
    wx.setNavigationBarTitle({
      title: `${student.name}的成长档案`
    })
  },

  // 加载学生数据
  loadStudentData(studentId) {
    // 为不同学生设置个性化的数据
    const studentData = this.getStudentPersonalizedData(studentId)
    
    this.setData({
      growthCases: studentData.growthCases,
      earnedBadges: studentData.earnedBadges,
      allBadges: studentData.allBadges,
      messages: studentData.messages
    })
  },

  // 获取学生个性化数据
  getStudentPersonalizedData(studentId) {
    const studentDataMap = {
      's1': {
        // 小李 - 八年级化学，实验能力强
        growthCases: [
          {
            id: 'c1',
            date: '2024-01-15',
            type: 'answer',
            typeName: '精彩回答',
            title: '化学实验现象分析',
            description: '在酸碱中和实验中，小李能够准确预测实验现象，并详细解释反应原理，展现了扎实的化学基础。',
            tags: ['化学', '实验分析', '理论扎实'],
            media: null
          },
          {
            id: 'c2',
            date: '2024-01-12',
            type: 'homework',
            typeName: '进步作业',
            title: '化学方程式配平练习',
            description: '在化学方程式配平练习中，小李的准确率从60%提升到95%，进步显著，解题思路也更加清晰。',
            tags: ['化学', '方程式', '进步显著'],
            media: null
          },
          {
            id: 'c3',
            date: '2024-01-10',
            type: 'help',
            typeName: '助人为乐',
            title: '帮助同学理解化学概念',
            description: '主动帮助同桌理解原子结构模型，用生动的比喻解释电子排布规律，体现了良好的互助精神。',
            tags: ['助人为乐', '化学概念', '互助'],
            media: null
          },
          {
            id: 'c4',
            date: '2024-01-08',
            type: 'innovation',
            typeName: '创新思维',
            title: '设计家庭化学小实验',
            description: '小李设计了一个用家庭材料制作酸碱指示剂的实验，创意十足，体现了对化学的浓厚兴趣。',
            tags: ['创新实验', '家庭化学', '兴趣浓厚'],
            media: null
          }
        ],
        earnedBadges: [
      { id: 'b1', name: '学习之星', icon: '⭐', date: '2024-01-15' },
      { id: 'b2', name: '进步之星', icon: '📈', date: '2024-01-10' },
          { id: 'b3', name: '助人为乐', icon: '🤝', date: '2024-01-08' },
          { id: 'b4', name: '创新思维', icon: '💡', date: '2024-01-05' }
        ],
        messages: [
      {
        id: 'm1',
        sender: 'teacher',
        content: '小林，你今天的回答很棒！继续保持这种思考问题的深度。',
        time: '2024-01-15 14:30'
      },
      {
        id: 'm2',
        sender: 'student',
        content: '谢谢老师！我会继续努力的。',
        time: '2024-01-15 15:20'
      },
      {
        id: 'm3',
        sender: 'teacher',
        content: '你的作文进步很大，特别是描写部分，很有画面感。',
        time: '2024-01-10 16:00'
          },
          {
            id: 'm4',
            sender: 'student',
            content: '老师，我想多读一些古诗词，您能推荐一些吗？',
            time: '2024-01-05 12:00'
          }
        ]
      },
      's2': {
        // 小陈 - 九年级历史，历史知识丰富
        growthCases: [
          {
            id: 'c5',
            date: '2024-01-14',
            type: 'answer',
            typeName: '精彩回答',
            title: '历史事件深度分析',
            description: '在分析辛亥革命的历史意义时，小陈能够从政治、经济、文化等多个角度进行深入分析，展现了深厚的历史素养。',
            tags: ['历史', '深度分析', '多角度思考'],
            media: null
          },
          {
            id: 'c6',
            date: '2024-01-12',
            type: 'teamwork',
            typeName: '团队合作',
            title: '历史小组讨论',
            description: '在历史小组讨论中，小陈主动分享自己的历史知识，帮助组员理解复杂的历史事件，体现了良好的团队合作精神。',
            tags: ['团队合作', '历史知识', '互助'],
            media: null
          },
          {
            id: 'c7',
            date: '2024-01-09',
            type: 'performance',
            typeName: '课堂表现',
            title: '历史人物评价',
            description: '在评价历史人物时，小陈能够客观分析人物的功过是非，用历史唯物主义观点进行评价，展现了良好的历史思维。',
            tags: ['历史人物', '客观评价', '历史思维'],
            media: null
          },
          {
            id: 'c8',
            date: '2024-01-06',
            type: 'homework',
            typeName: '进步作业',
            title: '历史时间轴制作',
            description: '在制作历史时间轴时，小陈的时间线清晰准确，重要事件标注详细，体现了扎实的历史基础。',
            tags: ['历史时间轴', '时间线', '基础扎实'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b1', name: '学习之星', icon: '⭐', date: '2024-01-14' },
          { id: 'b4', name: '创新思维', icon: '💡', date: '2024-01-14' },
          { id: 'b5', name: '团队合作', icon: '👥', date: '2024-01-12' },
          { id: 'b6', name: '勇敢表达', icon: '🎤', date: '2024-01-09' }
        ],
        messages: [
          {
            id: 'm5',
            sender: 'teacher',
            content: '小周，你的几何证明思路很独特，继续保持这种创新思维！',
            time: '2024-01-14 15:30'
          },
          {
            id: 'm6',
            sender: 'student',
            content: '谢谢老师！我觉得数学很有趣，想挑战更难的问题。',
            time: '2024-01-14 16:00'
          },
          {
            id: 'm7',
            sender: 'teacher',
            content: '很好！我推荐你试试奥数题，相信你会喜欢的。',
            time: '2024-01-12 14:20'
          },
          {
            id: 'm8',
            sender: 'student',
            content: '老师，我想参加数学竞赛，需要准备什么？',
            time: '2024-01-09 13:45'
          }
        ]
      },
      's3': {
        // 小黄 - 八年级生物，观察能力强
        growthCases: [
          {
            id: 'c9',
            date: '2024-01-13',
            type: 'performance',
            typeName: '课堂表现',
            title: '生物实验观察记录',
            description: '在观察植物细胞实验中，小黄能够准确识别细胞壁、细胞膜等结构，观察记录详细准确，展现了良好的观察能力。',
            tags: ['生物', '实验观察', '观察能力'],
            media: null
          },
          {
            id: 'c10',
            date: '2024-01-11',
            type: 'teamwork',
            typeName: '团队合作',
            title: '生物小组实验',
            description: '在生物小组实验中，小黄主动承担实验记录工作，与组员配合默契，体现了良好的团队合作精神。',
            tags: ['生物实验', '团队合作', '配合默契'],
            media: null
          },
          {
            id: 'c11',
            date: '2024-01-08',
            type: 'homework',
            typeName: '进步作业',
            title: '生物知识总结',
            description: '在生物知识总结作业中，小黄的知识点梳理清晰，重点突出，体现了扎实的生物基础。',
            tags: ['生物', '知识总结', '基础扎实'],
            media: null
          },
          {
            id: 'c12',
            date: '2024-01-05',
            type: 'help',
            typeName: '助人为乐',
            title: '帮助同学理解生物概念',
            description: '主动帮助同学理解光合作用的过程，用生动的比喻解释复杂的生物过程，体现了良好的互助精神。',
            tags: ['生物概念', '互助', '生动解释'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b1', name: '学习之星', icon: '⭐', date: '2024-01-13' },
          { id: 'b5', name: '团队合作', icon: '👥', date: '2024-01-11' },
          { id: 'b6', name: '勇敢表达', icon: '🎤', date: '2024-01-13' },
          { id: 'b3', name: '助人为乐', icon: '🤝', date: '2024-01-05' }
        ],
        messages: [
          {
            id: 'm9',
            sender: 'teacher',
            content: '小王，你的英语演讲太棒了！发音很标准，表达也很流畅。',
            time: '2024-01-13 16:30'
          },
          {
            id: 'm10',
            sender: 'student',
            content: '谢谢老师！我想继续提高英语水平，有什么建议吗？',
            time: '2024-01-13 17:00'
          },
          {
            id: 'm11',
            sender: 'teacher',
            content: '建议你多听英语广播，多看英语电影，这样能提高语感。',
            time: '2024-01-11 15:20'
          },
          {
            id: 'm12',
            sender: 'student',
            content: '老师，我想参加英语演讲比赛，可以吗？',
            time: '2024-01-08 14:15'
          }
        ]
      },
      's4': {
        // 小林 - 七年级语文，文学理解能力强
        growthCases: [
          {
            id: 'c13',
            date: '2024-01-15',
            type: 'answer',
            typeName: '精彩回答',
            title: '对《春》的独特理解',
            description: '在分析朱自清《春》的修辞手法时，小林提出了"春风像母亲的手"这个比喻不仅写出了春风的温柔，还体现了作者对春天的喜爱之情，理解很深刻。',
            tags: ['语文', '阅读理解', '思维活跃'],
            media: null
          },
          {
            id: 'c14',
            date: '2024-01-10',
            type: 'homework',
            typeName: '进步作业',
            title: '作文《我的家乡》',
            description: '这次的作文相比之前有了很大进步，语言更加生动，结构更加清晰，特别是对家乡景色的描写很有画面感。',
            tags: ['作文', '进步', '描写'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b1', name: '学习之星', icon: '⭐', date: '2024-01-15' },
          { id: 'b2', name: '进步之星', icon: '📈', date: '2024-01-10' }
        ],
        messages: [
          {
            id: 'm13',
            sender: 'teacher',
            content: '小林，你今天的回答很棒！继续保持这种思考问题的深度。',
            time: '2024-01-15 14:30'
          }
        ]
      },
      's5': {
        // 小张 - 七年级物理，动手能力强
        growthCases: [
          {
            id: 'c15',
            date: '2024-01-14',
            type: 'performance',
            typeName: '课堂表现',
            title: '物理实验操作',
            description: '在测量物体密度的实验中，小张的操作规范准确，数据记录详细，体现了良好的实验素养。',
            tags: ['物理', '实验操作', '操作规范'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b7', name: '细心观察', icon: '🔍', date: '2024-01-14' }
        ],
        messages: []
      },
      's6': {
        // 小王 - 九年级英语，口语表达能力强
        growthCases: [
          {
            id: 'c16',
            date: '2024-01-13',
            type: 'performance',
            typeName: '课堂表现',
            title: '英语演讲《我的梦想》',
            description: '在英语课上，小王用流利的英语进行了主题演讲，发音标准，表达清晰，赢得了全班同学的掌声。',
            tags: ['英语', '演讲', '口语'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b6', name: '勇敢表达', icon: '🎤', date: '2024-01-13' }
        ],
        messages: []
      },
      's7': {
        // 小刘 - 七年级地理，空间想象能力强
        growthCases: [
          {
            id: 'c17',
            date: '2024-01-12',
            type: 'answer',
            typeName: '精彩回答',
            title: '地理空间分析',
            description: '在分析中国地形特点时，小刘能够准确描述各种地形的分布规律，展现了良好的空间想象能力。',
            tags: ['地理', '空间分析', '想象能力'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b4', name: '创新思维', icon: '💡', date: '2024-01-12' }
        ],
        messages: []
      },
      's8': {
        // 小周 - 八年级数学，逻辑思维强
        growthCases: [
          {
            id: 'c18',
            date: '2024-01-11',
            type: 'answer',
            typeName: '精彩回答',
            title: '几何证明题的创新解法',
            description: '在解决一道复杂的几何证明题时，小周提出了一个非常巧妙的辅助线添加方法，让原本复杂的证明变得简洁明了。',
            tags: ['数学', '几何', '创新解法'],
            media: null
          }
        ],
        earnedBadges: [
          { id: 'b4', name: '创新思维', icon: '💡', date: '2024-01-11' }
        ],
        messages: []
      }
    }

    const defaultData = studentDataMap['s1']
    const studentData = studentDataMap[studentId] || defaultData
    
    // 处理勋章数据，添加是否已获得的状态
    const allBadges = (this.data.allBadges || []).map(badge => {
      const earnedBadge = studentData.earnedBadges.find(eb => eb.id === badge.id)
      return {
        ...badge,
        isEarned: !!earnedBadge,
        earnedDate: earnedBadge ? earnedBadge.date : null
      }
    })
    
    return {
      growthCases: studentData.growthCases,
      earnedBadges: studentData.earnedBadges,
      allBadges: allBadges,
      messages: studentData.messages
    }
  },

  // 切换标签
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })
  },

  // 添加成长案例
  addCase() {
    if (this.data.userType !== 'teacher') {
      wx.showToast({
        title: '只有教师可以添加记录',
        icon: 'none'
      })
      return
    }
    
    this.setData({ showCaseModal: true })
  },

  // 隐藏案例弹窗
  hideCaseModal() {
    this.setData({
      showCaseModal: false,
      caseTypeIndex: 0,
      caseTitle: '',
      caseDescription: '',
      caseTags: [],
      tagInput: '',
      canSaveCase: false
    })
  },

  // 案例类型选择
  onCaseTypeChange(e) {
    const index = Number(e.detail.value)
    this.setData({ caseTypeIndex: index })
    this.checkCanSaveCase()
  },

  // 案例标题输入
  onCaseTitleInput(e) {
    const title = e.detail.value
    this.setData({ caseTitle: title })
    this.checkCanSaveCase()
  },

  // 案例描述输入
  onCaseDescInput(e) {
    const description = e.detail.value
    this.setData({ caseDescription: description })
    this.checkCanSaveCase()
  },

  // 标签输入
  onTagInput(e) {
    const input = e.detail.value
    this.setData({ tagInput: input })
  },

  // 添加标签
  addTag(e) {
    const tag = e.detail.value.trim()
    if (tag && !(this.data.caseTags || []).includes(tag)) {
      const tags = [...(this.data.caseTags || []), tag]
      this.setData({ caseTags: tags, tagInput: '' })
      this.checkCanSaveCase()
    }
  },

  // 移除标签
  removeTag(e) {
    const tag = e.currentTarget.dataset.tag
    const tags = (this.data.caseTags || []).filter(t => t !== tag)
    this.setData({ caseTags: tags })
    this.checkCanSaveCase()
  },

  // 检查是否可以保存
  checkCanSaveCase() {
    const { caseTitle, caseDescription } = this.data
    const canSave = caseTitle.trim().length > 0 && caseDescription.trim().length > 0
    this.setData({ canSaveCase: canSave })
  },

  // 保存案例
  saveCase() {
    if (!this.data.canSaveCase) return
    
    const { caseTypeIndex, caseTitle, caseDescription, caseTags } = this.data
    const caseType = (this.data.caseTypes || [])[caseTypeIndex]
    
    if (!caseType) {
      wx.showToast({
        title: '请选择记录类型',
        icon: 'none'
      })
      return
    }
    
    const newCase = {
      id: 'c' + Date.now(),
      date: this.formatDate(new Date()),
      type: caseType.value,
      typeName: caseType.name,
      title: caseTitle,
      description: caseDescription,
      tags: caseTags,
      media: null
    }
    
    const growthCases = [newCase, ...(this.data.growthCases || [])]
    this.setData({ growthCases })
    
    wx.showToast({
      title: '添加成功',
      icon: 'success'
    })
    
    this.hideCaseModal()
  },

  // 编辑案例
  editCase(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: '编辑功能开发中',
      icon: 'none'
    })
  },

  // 删除案例
  deleteCase(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条成长记录吗？',
      success: (res) => {
        if (res.confirm) {
          const growthCases = (this.data.growthCases || []).filter(c => c.id !== id)
          this.setData({ growthCases })
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  // 颁发勋章
  awardBadge(e) {
    const badgeId = e.currentTarget.dataset.id
    const badge = (this.data.allBadges || []).find(b => b.id === badgeId)
    
    if (!badge) {
      wx.showToast({
        title: '勋章不存在',
        icon: 'none'
      })
      return
    }
    
    wx.showModal({
      title: '颁发勋章',
      content: `确定要颁发"${badge.name}"勋章给${this.data.studentInfo ? this.data.studentInfo.name : '学生'}吗？`,
      success: (res) => {
        if (res.confirm) {
          const earnedDate = this.formatDate(new Date())
          
          // 更新已获得勋章列表
          const newEarnedBadge = {
            id: badgeId,
            name: badge.name,
            icon: badge.icon,
            date: earnedDate
          }
          
          const earnedBadges = [...(this.data.earnedBadges || []), newEarnedBadge]
          
          // 更新所有勋章状态
          const allBadges = (this.data.allBadges || []).map(b => {
            if (b.id === badgeId) {
              return {
                ...b,
                isEarned: true,
                earnedDate: earnedDate
              }
            }
            return b
          })
          
          this.setData({ 
            earnedBadges,
            allBadges
          })
          
          wx.showToast({
            title: '勋章颁发成功',
            icon: 'success'
          })
        }
      }
    })
  },

  // 发送悄悄话
  sendMessage() {
    if (this.data.userType !== 'teacher') {
      wx.showToast({
        title: '只有教师可以发送消息',
        icon: 'none'
      })
      return
    }
    
    this.setData({ showMessageModal: true })
  },

  // 隐藏消息弹窗
  hideMessageModal() {
    this.setData({
      showMessageModal: false,
      messageContent: ''
    })
  },

  // 消息内容输入
  onMessageInput(e) {
    const content = e.detail.value
    this.setData({ messageContent: content })
  },

  // 发送消息确认
  sendMessageConfirm() {
    const content = this.data.messageContent.trim()
    if (!content) return
    
    const newMessage = {
      id: 'm' + Date.now(),
      sender: 'teacher',
      content: content,
      time: this.formatDateTime(new Date())
    }
    
    const messages = [...(this.data.messages || []), newMessage]
    this.setData({ messages })
    
    wx.showToast({
      title: '发送成功',
      icon: 'success'
    })
    
    this.hideMessageModal()
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空函数，用于阻止事件冒泡
  },

  // 格式化日期
  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 格式化日期时间
  formatDateTime(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}`
  }
})