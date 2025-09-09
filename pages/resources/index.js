Page({
  data: {
    q: '',
    categories: ['课件', '教案', '试卷', '题库', '素材', '视频'],
    activeCategory: '全部',
    allResources: [
      { id: 'r1', title: '七年级下·诗歌鉴赏课件', subject: '语文', grade: '七年级', type: '课件', size: '2.3MB', downloads: 156 },
      { id: 'r2', title: '函数单元测试卷', subject: '数学', grade: '九年级', type: '试卷', size: '1.8MB', downloads: 89 },
      { id: 'r3', title: '英语语法专项练习', subject: '英语', grade: '八年级', type: '题库', size: '3.1MB', downloads: 234 },
      { id: 'r4', title: '物理实验演示视频', subject: '物理', grade: '九年级', type: '视频', size: '45.2MB', downloads: 67 },
      { id: 'r5', title: '化学元素周期表教案', subject: '化学', grade: '高一', type: '教案', size: '1.2MB', downloads: 123 },
      { id: 'r6', title: '历史时间轴素材包', subject: '历史', grade: '八年级', type: '素材', size: '5.6MB', downloads: 78 },
      { id: 'r7', title: '地理气候类型课件', subject: '地理', grade: '七年级', type: '课件', size: '4.2MB', downloads: 145 },
      { id: 'r8', title: '生物细胞结构教案', subject: '生物', grade: '七年级', type: '教案', size: '2.1MB', downloads: 98 },
      { id: 'r9', title: '政治时事热点题库', subject: '政治', grade: '九年级', type: '题库', size: '2.8MB', downloads: 167 },
      { id: 'r10', title: '数学几何证明题集', subject: '数学', grade: '八年级', type: '试卷', size: '3.5MB', downloads: 112 },
      { id: 'r11', title: '语文作文素材库', subject: '语文', grade: '九年级', type: '素材', size: '6.8MB', downloads: 189 },
      { id: 'r12', title: '英语听力训练视频', subject: '英语', grade: '七年级', type: '视频', size: '38.7MB', downloads: 203 }
    ],
    resources: []
  },
  onLoad() {
    this.setData({ resources: this.data.allResources })
  },
  onSearchInput(e) { 
    this.setData({ q: e.detail.value })
    this.filterResources()
  },
  onSearch() { 
    this.filterResources()
  },
  onCategoryTap(e) { 
    this.setData({ activeCategory: e.currentTarget.dataset.cat })
    this.filterResources()
  },
  filterResources() {
    let filtered = this.data.allResources
    
    // 按分类筛选
    if (this.data.activeCategory !== '全部') {
      filtered = filtered.filter(item => item.type === this.data.activeCategory)
    }
    
    // 按搜索关键词筛选
    if (this.data.q.trim()) {
      const keyword = this.data.q.trim().toLowerCase()
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(keyword) ||
        item.subject.toLowerCase().includes(keyword) ||
        item.grade.toLowerCase().includes(keyword)
      )
    }
    
    this.setData({ resources: filtered })
  },
  preview(e) { 
    const id = e.currentTarget.dataset.id
    const resource = this.data.allResources.find(r => r.id === id)
    wx.showModal({
      title: '预览资源',
      content: `资源：${resource.title}\n大小：${resource.size}\n下载次数：${resource.downloads}`,
      showCancel: false
    })
  },
  download(e) { 
    const id = e.currentTarget.dataset.id
    const resource = this.data.allResources.find(r => r.id === id)
    wx.showModal({
      title: '下载资源',
      content: `确定下载"${resource.title}"吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '下载成功', icon: 'success' })
          // 更新下载次数
          const index = this.data.allResources.findIndex(r => r.id === id)
          this.data.allResources[index].downloads++
          this.setData({ allResources: this.data.allResources })
          this.filterResources()
        }
      }
    })
  },
  onUpload() { 
    wx.showActionSheet({
      itemList: ['选择文件', '拍照上传', '从相册选择'],
      success: (res) => {
        const actions = ['选择文件', '拍照上传', '从相册选择']
        wx.showToast({ title: `选择了：${actions[res.tapIndex]}`, icon: 'none' })
      }
    })
  }
})

