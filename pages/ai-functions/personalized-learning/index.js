// pages/ai-functions/personalized-learning/index.js
Page({
  data: {
    functionName: '',
    learningData: {
      currentLevel: '中等',
      weakSubjects: ['数学', '英语'],
      strongSubjects: ['语文', '物理'],
      learningStyle: '视觉型',
      recommendedPlan: [
        {
          subject: '数学',
          topic: '三角函数',
          difficulty: '基础',
          duration: '30分钟',
          method: '可视化讲解',
          progress: 0
        },
        {
          subject: '英语',
          topic: '语法',
          difficulty: '中等',
          duration: '45分钟',
          method: '渐进式练习',
          progress: 0
        }
      ]
    },
    isAnalyzing: false,
    analysisProgress: 0
  },

  onLoad(options) {
    const functionName = options.function || 'personalized-learning'
    this.setData({
      functionName: functionName
    })
    
    this.startAnalysis()
  },

  // 开始学习分析
  startAnalysis() {
    this.setData({
      isAnalyzing: true,
      analysisProgress: 0
    })

    // 模拟分析过程
    const interval = setInterval(() => {
      const progress = this.data.analysisProgress + 10
      this.setData({
        analysisProgress: progress
      })

      if (progress >= 100) {
        clearInterval(interval)
        this.setData({
          isAnalyzing: false
        })
        wx.showToast({
          title: '分析完成',
          icon: 'success'
        })
      }
    }, 200)
  },

  // 开始学习计划
  startLearningPlan(e) {
    const index = e.currentTarget.dataset.index
    const plan = this.data.learningData.recommendedPlan[index]
    
    wx.showModal({
      title: '开始学习',
      content: `即将开始${plan.subject} - ${plan.topic}的学习，预计用时${plan.duration}`,
      success: (res) => {
        if (res.confirm) {
          this.updateProgress(index)
        }
      }
    })
  },

  // 更新学习进度
  updateProgress(index) {
    const plans = this.data.learningData.recommendedPlan
    plans[index].progress = Math.min(plans[index].progress + 25, 100)
    
    this.setData({
      'learningData.recommendedPlan': plans
    })

    wx.showToast({
      title: '学习进度已更新',
      icon: 'success'
    })
  },

  // 重新分析
  reAnalyze() {
    wx.showModal({
      title: '重新分析',
      content: '是否重新分析学习情况？',
      success: (res) => {
        if (res.confirm) {
          this.startAnalysis()
        }
      }
    })
  },

  // 调整学习计划
  adjustPlan(e) {
    const index = e.currentTarget.dataset.index
    const plan = this.data.learningData.recommendedPlan[index]
    
    wx.showActionSheet({
      itemList: ['调整难度', '修改时长', '更换方法', '跳过此计划'],
      success: (res) => {
        const actions = ['调整难度', '修改时长', '更换方法', '跳过此计划']
        wx.showToast({
          title: `${actions[res.tapIndex]}功能开发中`,
          icon: 'none'
        })
      }
    })
  },

  // 查看学习报告
  viewReport() {
    wx.showModal({
      title: '学习报告',
      content: '根据您的学习情况，建议重点关注数学和英语的薄弱环节，采用可视化讲解和渐进式练习的方法。',
      showCancel: false
    })
  }
})
