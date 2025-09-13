// pages/ai-assistant/index.js
Page({
  data: {
    currentCategory: 'learning',
    inputText: '',
    functionPages: {
      // 学习分析功能页面
      'personalized-learning': 'pages/ai-functions/personalized-learning/index',
      'knowledge-gaps': 'pages/ai-functions/knowledge-gaps/index',
      'learning-progress': 'pages/ai-functions/learning-progress/index',
      'adaptive-exercises': 'pages/ai-functions/adaptive-exercises/index',
      'learning-recommendations': 'pages/ai-functions/learning-recommendations/index',
      
      // 情感监测功能页面
      'emotion-analysis': 'pages/ai-functions/emotion-analysis/index',
      'emotion-trend': 'pages/ai-functions/emotion-trend/index',
      'stress-detection': 'pages/ai-functions/stress-detection/index',
      'engagement-analysis': 'pages/ai-functions/engagement-analysis/index',
      'mood-insights': 'pages/ai-functions/mood-insights/index',
      
      // 智能干预功能页面
      'early-warning': 'pages/ai-functions/early-warning/index',
      'auto-intervention': 'pages/ai-functions/auto-intervention/index',
      'parent-notification': 'pages/ai-functions/parent-notification/index',
      'teacher-report': 'pages/ai-functions/teacher-report/index',
      'communication-tips': 'pages/ai-functions/communication-tips/index'
    }
  },

  onLoad() {
    console.log('AI助手页面加载完成')
  },

  // 切换功能分类
  switchCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      currentCategory: category
    })
  },

  // 导航到具体功能页面
  navigateToFunction(e) {
    const functionName = e.currentTarget.dataset.function
    const pagePath = this.data.functionPages[functionName]
    
    if (pagePath) {
      wx.navigateTo({
        url: `/${pagePath}?function=${functionName}`,
        success: () => {
          console.log(`导航到功能页面: ${functionName}`)
        },
        fail: (err) => {
          console.error('导航失败:', err)
          wx.showToast({
            title: '功能开发中',
            icon: 'none'
          })
        }
      })
    } else {
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      })
    }
  },

  // 显示更多功能
  showMoreFunctions() {
    wx.showActionSheet({
      itemList: ['学习报告', '家长沟通', '教师工具', '数据分析', '设置'],
      success: (res) => {
        const functions = ['学习报告', '家长沟通', '教师工具', '数据分析', '设置']
        wx.showToast({
          title: `${functions[res.tapIndex]}功能开发中`,
          icon: 'none'
        })
      }
    })
  },

  // 开始新对话
  startNewChat() {
    wx.showModal({
      title: '新建对话',
      content: '是否开始新的AI对话？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            inputText: ''
          })
          wx.showToast({
            title: '新对话已开始',
            icon: 'success'
          })
        }
      }
    })
  },

  // 选择AI模型
  selectAIModel() {
    wx.showActionSheet({
      itemList: ['GPT-4', 'Claude-3', '文心一言', '通义千问'],
      success: (res) => {
        const models = ['GPT-4', 'Claude-3', '文心一言', '通义千问']
        wx.showToast({
          title: `已选择${models[res.tapIndex]}`,
          icon: 'success'
        })
      }
    })
  },

  // 输入框内容变化
  onInputChange(e) {
    this.setData({
      inputText: e.detail.value
    })
  },

  // 发送消息
  sendMessage() {
    const text = this.data.inputText.trim()
    if (!text) {
      wx.showToast({
        title: '请输入内容',
        icon: 'none'
      })
      return
    }

    wx.showLoading({
      title: 'AI思考中...'
    })

    // 模拟AI回复
    setTimeout(() => {
      wx.hideLoading()
      wx.showModal({
        title: 'AI回复',
        content: `您的问题："${text}"\n\nAI建议：根据您的学习情况，建议重点关注薄弱环节，制定个性化学习计划。`,
        showCancel: false,
        success: () => {
          this.setData({
            inputText: ''
          })
        }
      })
    }, 2000)
  }
})
