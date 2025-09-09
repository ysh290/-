Page({
  data: {
    draft: '',
    currentStudent: '小林',
    studentInfo: {
      name: '小林',
      grade: '七年级',
      subject: '语文',
      recentScore: 85,
      attendance: 98,
      homework: 92
    },
    messages: [
      { id: 'm1', role: 'parent', text: '老师您好，孩子最近作业情况如何？', time: '09:12', date: '2024-11-15' },
      { id: 'm2', role: 'teacher', text: '您好，最近作业完成度很好，课堂回答也更积极了。', time: '09:15', date: '2024-11-15' },
      { id: 'm3', role: 'parent', text: '谢谢老师，他在家也经常主动看书了。', time: '09:18', date: '2024-11-15' },
      { id: 'm4', role: 'teacher', text: '很好！建议可以多鼓励他分享读书心得。', time: '09:20', date: '2024-11-15' },
      { id: 'm5', role: 'parent', text: '老师，下周的家长会我们一定参加。', time: '14:30', date: '2024-11-16' },
      { id: 'm6', role: 'teacher', text: '好的，期待与您面对面交流孩子的成长情况。', time: '14:32', date: '2024-11-16' },
      { id: 'm7', role: 'parent', text: '老师，孩子说您今天表扬了他，他很开心！', time: '18:45', date: '2024-11-16' },
      { id: 'm8', role: 'teacher', text: '是的，他在课堂上表现很出色，值得表扬！', time: '18:47', date: '2024-11-16' }
    ]
  },
  onInput(e) { this.setData({ draft: e.detail.value }) },
  send() {
    const text = this.data.draft.trim()
    if (!text) return
    const now = new Date()
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    const date = now.toISOString().split('T')[0]
    const msg = { id: 'm' + Date.now(), role: 'teacher', text, time: `${hh}:${mm}`, date }
    this.setData({
      messages: this.data.messages.concat(msg),
      draft: ''
    })
  },
  onStudentSelect() {
    wx.showActionSheet({
      itemList: ['小林 - 七年级语文', '小周 - 八年级数学', '小王 - 九年级英语', '小张 - 七年级物理'],
      success: (res) => {
        const students = [
          { name: '小林', grade: '七年级', subject: '语文', recentScore: 85, attendance: 98, homework: 92 },
          { name: '小周', grade: '八年级', subject: '数学', recentScore: 78, attendance: 95, homework: 88 },
          { name: '小王', grade: '九年级', subject: '英语', recentScore: 92, attendance: 100, homework: 95 },
          { name: '小张', grade: '七年级', subject: '物理', recentScore: 73, attendance: 97, homework: 85 }
        ]
        this.setData({ 
          currentStudent: students[res.tapIndex].name,
          studentInfo: students[res.tapIndex]
        })
      }
    })
  }
})

