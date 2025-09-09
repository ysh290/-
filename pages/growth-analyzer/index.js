Page({
  data: {
    students: [
      { id: 's1', name: '小李', grade: '八年级', subject: '化学' },
      { id: 's2', name: '小陈', grade: '九年级', subject: '历史' },
      { id: 's3', name: '小黄', grade: '八年级', subject: '生物' },
      { id: 's4', name: '小林', grade: '七年级', subject: '语文' },
      { id: 's5', name: '小张', grade: '七年级', subject: '物理' },
      { id: 's6', name: '小王', grade: '九年级', subject: '英语' },
      { id: 's7', name: '小刘', grade: '七年级', subject: '地理' },
      { id: 's8', name: '小周', grade: '八年级', subject: '数学' }
    ],
    selectedStudentIndex: 0,
    selectedDataPoint: null,
    growthStats: {
      totalMoments: 12,
      totalBadges: 4,
      avgScore: 85,
      growthRate: 15
    },
    monthlyReport: {
      learning: '本月学习表现优秀，化学实验操作准确率提升至95%，理论掌握扎实，能够独立完成复杂实验。',
      teamwork: '团队协作能力突出，主动帮助同学理解化学概念，在小组实验中担任组长角色，组织协调能力强。',
      innovation: '创新思维活跃，设计了家庭化学小实验，用生活材料制作酸碱指示剂，体现了良好的科学素养。',
      suggestions: '建议继续保持实验操作的规范性，可以尝试参加化学竞赛，进一步提升化学学科素养。'
    },
    analysisData: [
      { category: '学习积极性', score: 88, description: '课堂参与度高，主动提问和回答问题' },
      { category: '实验操作', score: 92, description: '实验步骤规范，数据记录准确' },
      { category: '团队协作', score: 85, description: '乐于助人，善于与同学合作' },
      { category: '创新思维', score: 78, description: '能够提出新颖的实验想法' },
      { category: '知识掌握', score: 90, description: '化学基础知识扎实，理解深入' }
    ]
  },

  onLoad() {
    this.drawGrowthChart()
  },

  onStudentChange(e) {
    const index = Number(e.detail.value)
    this.setData({ selectedStudentIndex: index })
    this.updateStudentData(index)
    this.drawGrowthChart()
  },

  updateStudentData(studentIndex) {
    const student = this.data.students[studentIndex]
    // 根据学生ID更新数据
    const studentData = this.getStudentGrowthData(student.id)
    this.setData({
      growthStats: studentData.stats,
      monthlyReport: studentData.report,
      analysisData: studentData.analysis
    })
  },

  getStudentGrowthData(studentId) {
    const dataMap = {
      's1': {
        chartData: [65, 70, 75, 80, 85, 90],
        stats: { totalMoments: 12, totalBadges: 4, avgScore: 85, growthRate: 15 },
        report: {
          learning: '本月学习表现优秀，化学实验操作准确率提升至95%，理论掌握扎实，能够独立完成复杂实验。',
          teamwork: '团队协作能力突出，主动帮助同学理解化学概念，在小组实验中担任组长角色，组织协调能力强。',
          innovation: '创新思维活跃，设计了家庭化学小实验，用生活材料制作酸碱指示剂，体现了良好的科学素养。',
          suggestions: '建议继续保持实验操作的规范性，可以尝试参加化学竞赛，进一步提升化学学科素养。'
        },
        analysis: [
          { category: '学习积极性', score: 88, description: '课堂参与度高，主动提问和回答问题' },
          { category: '实验操作', score: 92, description: '实验步骤规范，数据记录准确' },
          { category: '团队协作', score: 85, description: '乐于助人，善于与同学合作' },
          { category: '创新思维', score: 78, description: '能够提出新颖的实验想法' },
          { category: '知识掌握', score: 90, description: '化学基础知识扎实，理解深入' }
        ]
      },
      's2': {
        chartData: [60, 65, 70, 75, 78, 82],
        stats: { totalMoments: 8, totalBadges: 3, avgScore: 78, growthRate: 12 },
        report: {
          learning: '历史学习稳步提升，能够从多角度分析历史事件，历史思维逐渐成熟。',
          teamwork: '在历史小组讨论中表现积极，能够分享自己的历史知识，帮助组员理解复杂概念。',
          innovation: '在历史人物评价中展现了客观分析能力，能够运用历史唯物主义观点进行评价。',
          suggestions: '建议多阅读历史文献，提升史料分析能力，可以尝试参加历史知识竞赛。'
        },
        analysis: [
          { category: '历史素养', score: 85, description: '历史知识丰富，分析能力强' },
          { category: '批判思维', score: 82, description: '能够客观评价历史人物和事件' },
          { category: '表达能力', score: 80, description: '能够清晰表达历史观点' },
          { category: '学习态度', score: 88, description: '学习认真，积极参与讨论' }
        ]
      },
      's3': {
        chartData: [70, 72, 75, 78, 82, 85],
        stats: { totalMoments: 10, totalBadges: 3, avgScore: 82, growthRate: 18 },
        report: {
          learning: '生物学习表现良好，观察能力突出，能够准确识别细胞结构，实验记录详细。',
          teamwork: '在生物小组实验中配合默契，主动承担记录工作，体现了良好的团队精神。',
          innovation: '能够用生动的比喻解释复杂的生物过程，帮助同学理解抽象概念。',
          suggestions: '建议多进行实验操作练习，提升动手能力，可以尝试设计创新实验。'
        },
        analysis: [
          { category: '观察能力', score: 90, description: '实验观察细致，记录准确' },
          { category: '团队协作', score: 85, description: '配合默契，主动承担任务' },
          { category: '表达能力', score: 88, description: '能够生动解释复杂概念' },
          { category: '学习态度', score: 85, description: '学习认真，基础扎实' }
        ]
      },
      's4': {
        chartData: [68, 72, 76, 80, 83, 87],
        stats: { totalMoments: 6, totalBadges: 2, avgScore: 83, growthRate: 20 },
        report: {
          learning: '语文学习进步明显，阅读理解能力提升，作文水平有了显著提高。',
          teamwork: '在文学讨论中积极参与，能够分享自己的独特见解。',
          innovation: '对文学作品有独特的理解角度，能够提出新颖的观点。',
          suggestions: '建议多阅读经典文学作品，提升文学素养，可以尝试文学创作。'
        },
        analysis: [
          { category: '阅读理解', score: 88, description: '理解深刻，思维活跃' },
          { category: '写作能力', score: 85, description: '作文进步明显，语言生动' },
          { category: '文学素养', score: 82, description: '对文学有独特见解' },
          { category: '学习态度', score: 90, description: '学习认真，进步显著' }
        ]
      },
      's5': {
        chartData: [72, 75, 78, 80, 82, 85],
        stats: { totalMoments: 4, totalBadges: 1, avgScore: 82, growthRate: 16 },
        report: {
          learning: '物理学习稳步发展，实验操作规范，数据记录准确。',
          teamwork: '在物理实验中能够与同学良好配合。',
          innovation: '实验操作规范，体现了良好的科学素养。',
          suggestions: '建议多进行实验练习，提升动手能力。'
        },
        analysis: [
          { category: '实验操作', score: 88, description: '操作规范，数据准确' },
          { category: '学习态度', score: 85, description: '学习认真，基础扎实' },
          { category: '团队协作', score: 80, description: '能够良好配合' }
        ]
      },
      's6': {
        chartData: [75, 78, 80, 82, 85, 88],
        stats: { totalMoments: 5, totalBadges: 1, avgScore: 85, growthRate: 14 },
        report: {
          learning: '英语学习表现优秀，口语表达流利，发音标准。',
          teamwork: '在英语对话练习中表现积极。',
          innovation: '英语演讲表现突出，赢得了同学掌声。',
          suggestions: '建议继续保持口语练习，可以参加英语演讲比赛。'
        },
        analysis: [
          { category: '口语表达', score: 92, description: '发音标准，表达流利' },
          { category: '学习态度', score: 88, description: '学习积极，表现优秀' },
          { category: '表达能力', score: 90, description: '演讲能力强' }
        ]
      },
      's7': {
        chartData: [65, 68, 72, 75, 78, 82],
        stats: { totalMoments: 3, totalBadges: 1, avgScore: 78, growthRate: 22 },
        report: {
          learning: '地理学习进步明显，空间想象能力强，能够准确分析地形特点。',
          teamwork: '在地理学习中表现积极。',
          innovation: '空间分析能力突出，能够准确描述地形分布规律。',
          suggestions: '建议多进行地图练习，提升空间想象能力。'
        },
        analysis: [
          { category: '空间想象', score: 88, description: '空间分析能力强' },
          { category: '学习态度', score: 85, description: '学习认真，进步明显' },
          { category: '分析能力', score: 82, description: '能够准确分析地形' }
        ]
      },
      's8': {
        chartData: [70, 73, 76, 80, 84, 88],
        stats: { totalMoments: 7, totalBadges: 1, avgScore: 84, growthRate: 19 },
        report: {
          learning: '数学学习表现优秀，逻辑思维强，能够提出创新解法。',
          teamwork: '在数学学习中表现积极。',
          innovation: '几何证明中提出了巧妙的辅助线方法，体现了创新思维。',
          suggestions: '建议继续保持数学思维训练，可以参加数学竞赛。'
        },
        analysis: [
          { category: '逻辑思维', score: 90, description: '逻辑思维强，解法创新' },
          { category: '学习态度', score: 88, description: '学习认真，表现优秀' },
          { category: '创新思维', score: 85, description: '能够提出创新解法' }
        ]
      }
    }
    return dataMap[studentId] || dataMap['s1']
  },

  drawGrowthChart() {
    const query = wx.createSelectorQuery()
    query.select('#growthCanvas').fields({ node: true, size: true }).exec(res => {
      const canvas = res[0].node
      const width = res[0].width
      const height = res[0].height
      const dpr = wx.getSystemInfoSync().pixelRatio || 1
      canvas.width = width * dpr
      canvas.height = height * dpr
      const ctx = canvas.getContext('2d')
      ctx.scale(dpr, dpr)

      // 清空画布
      ctx.clearRect(0, 0, width, height)

      // 绘制渐变背景
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, '#f9f5ee')
      gradient.addColorStop(1, '#f4efe6')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // 设置边距
      const padding = { top: 20, right: 40, bottom: 30, left: 40 }
      const chartWidth = width - padding.left - padding.right
      const chartHeight = height - padding.top - padding.bottom

      // 绘制网格线
      ctx.strokeStyle = '#e8e8e8'
      ctx.lineWidth = 1
      ctx.setLineDash([2, 2])
      
      // 水平网格线
      for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i
        ctx.beginPath()
        ctx.moveTo(padding.left, y)
        ctx.lineTo(width - padding.right, y)
        ctx.stroke()
      }

      // 垂直网格线
      const months = ['1月', '2月', '3月', '4月', '5月', '6月']
      for (let i = 0; i < months.length; i++) {
        const x = padding.left + (chartWidth / (months.length - 1)) * i
        ctx.beginPath()
        ctx.moveTo(x, padding.top)
        ctx.lineTo(x, height - padding.bottom)
        ctx.stroke()
      }

      ctx.setLineDash([]) // 重置虚线

      // 获取学生数据
      const student = this.data.students[this.data.selectedStudentIndex]
      const growthData = this.getStudentGrowthData(student.id)
      const scores = growthData.chartData || [65, 70, 75, 80, 85, 90]

      // 绘制区域填充
      ctx.fillStyle = 'rgba(208, 83, 44, 0.1)'
      ctx.beginPath()
      ctx.moveTo(padding.left, height - padding.bottom)
      
      for (let i = 0; i < scores.length; i++) {
        const x = padding.left + (chartWidth / (scores.length - 1)) * i
        const y = height - padding.bottom - (scores[i] / 100) * chartHeight
        ctx.lineTo(x, y)
      }
      
      ctx.lineTo(width - padding.right, height - padding.bottom)
      ctx.closePath()
      ctx.fill()

      // 绘制主曲线
      ctx.strokeStyle = '#d0532c'
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      
      for (let i = 0; i < scores.length; i++) {
        const x = padding.left + (chartWidth / (scores.length - 1)) * i
        const y = height - padding.bottom - (scores[i] / 100) * chartHeight
        
        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // 绘制数据点
      for (let i = 0; i < scores.length; i++) {
        const x = padding.left + (chartWidth / (scores.length - 1)) * i
        const y = height - padding.bottom - (scores[i] / 100) * chartHeight
        
        // 外圈
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
        
        // 内圈
        ctx.fillStyle = '#d0532c'
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
        
        // 中心点
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fill()
      }

      // 绘制Y轴标签
      ctx.fillStyle = '#7a6a53'
      ctx.font = '11px sans-serif'
      ctx.textAlign = 'right'
      ctx.textBaseline = 'middle'
      for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i
        const value = 100 - (i * 20)
        ctx.fillText(value.toString(), padding.left - 8, y)
      }

      // 绘制X轴标签
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      for (let i = 0; i < months.length; i++) {
        const x = padding.left + (chartWidth / (months.length - 1)) * i
        ctx.fillText(months[i], x, height - padding.bottom + 8)
      }

      // 绘制标题
      ctx.fillStyle = '#7a5b38'
      ctx.font = 'bold 12px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      ctx.fillText(`${student.name}的成长趋势`, width / 2, 8)

      // 绘制图例
      const legendY = height - 8
      ctx.fillStyle = '#d0532c'
      ctx.fillRect(padding.left, legendY - 2, 12, 2)
      ctx.fillStyle = '#7a6a53'
      ctx.font = '10px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText('综合成长指数', padding.left + 16, legendY - 4)
    })
  },

  onChartTouch(e) {
    const touch = e.touches[0]
    const query = wx.createSelectorQuery()
    query.select('#growthCanvas').boundingClientRect().exec(res => {
      if (res[0]) {
        const rect = res[0]
        const x = touch.clientX - rect.left
        const y = touch.clientY - rect.top
        
        // 计算点击位置对应的数据点
        const padding = { top: 20, right: 40, bottom: 30, left: 40 }
        const chartWidth = rect.width - padding.left - padding.right
        const months = ['1月', '2月', '3月', '4月', '5月', '6月']
        const student = this.data.students[this.data.selectedStudentIndex]
        const growthData = this.getStudentGrowthData(student.id)
        const scores = growthData.chartData || [65, 70, 75, 80, 85, 90]
        
        // 找到最近的数据点
        let closestIndex = 0
        let minDistance = Infinity
        
        for (let i = 0; i < scores.length; i++) {
          const pointX = padding.left + (chartWidth / (scores.length - 1)) * i
          const distance = Math.abs(x - pointX)
          if (distance < minDistance) {
            minDistance = distance
            closestIndex = i
          }
        }
        
        // 显示数据点信息
        this.setData({
          selectedDataPoint: {
            month: months[closestIndex],
            value: scores[closestIndex]
          }
        })
        
        // 3秒后隐藏提示
        setTimeout(() => {
          this.setData({ selectedDataPoint: null })
        }, 3000)
      }
    })
  }
})
