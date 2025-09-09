// class-dynamics/index.js
Page({
  data: {
    // 动态列表
    dynamics: [
      {
        id: 'd1',
        teacherName: '李老师',
        teacherAvatar: null,
        publishTime: '5小时前',
        content: '化学实验课上，同学们分组合作完成酸碱中和实验。看到大家认真观察实验现象，记录数据，团队协作精神值得表扬！',
        tags: ['团队协作', '实验成功'],
        media: [
          {
            type: 'image',
            url: '/images/class-dynamics/chemistry-experiment.jpg',
            name: '实验现场.jpg'
          },
          {
            type: 'image', 
            url: '/images/class-dynamics/students-working.jpg',
            name: '学生合作.jpg'
          }
        ],
        likeCount: 8,
        isLiked: true,
        viewCount: 32,
        commentCount: 5,
        showComments: false,
        comments: [
          { id: 'c4', author: '小张', content: '实验很有趣，我们组配合得很好！', time: '4小时前' },
          { id: 'c5', author: '小王', content: '学到了很多化学知识，期待下次实验', time: '3小时前' },
          { id: 'c6', author: '小刘', content: '老师指导得很仔细，谢谢老师', time: '2小时前' },
          { id: 'c7', author: '小陈', content: '团队合作真的很重要', time: '1小时前' },
          { id: 'c8', author: '张老师', content: '看到大家的进步，老师很欣慰', time: '30分钟前' }
        ]
      },
      {
        id: 'd2',
        teacherName: '张老师',
        teacherAvatar: null,
        publishTime: '2小时前',
        content: '今天数学课上，同学们对几何证明题的热情让我很感动！特别是小明的解题思路，从不同角度思考问题，展现了很好的数学思维。',
        tags: ['智慧火花', '数学思维'],
        media: [],
        likeCount: 12,
        isLiked: false,
        viewCount: 45,
        commentCount: 3,
        showComments: false,
        comments: [
          { id: 'c1', author: '小明', content: '谢谢老师的鼓励！我会继续努力的！', time: '1小时前' },
          { id: 'c2', author: '小红', content: '小明的思路真的很棒，我也学到了很多', time: '1小时前' },
          { id: 'c3', author: '李老师', content: '确实，这种多角度思考问题的方法值得推广', time: '30分钟前' }
        ]
      },
      
      {
        id: 'd3',
        teacherName: '王老师',
        teacherAvatar: null,
        publishTime: '1天前',
        content: '语文课上，小红主动举手分享她写的作文《我的梦想》。语言优美，情感真挚，让全班同学都为之动容。这就是文字的力量！',
        tags: ['奇思妙想', '温暖一刻'],
        media: [
          {
            type: 'video',
            url: '/videos/student-speech.mp4',
            poster: '/images/speech-poster.jpg',
            duration: 45,
            name: '学生演讲.mp4'
          }
        ],
        likeCount: 15,
        isLiked: false,
        viewCount: 67,
        commentCount: 8,
        showComments: false,
        comments: [
          { id: 'c9', author: '小红', content: '谢谢老师的夸奖，我会继续努力写作的', time: '20小时前' },
          { id: 'c10', author: '小明', content: '小红的作文写得真好，我也要向她学习', time: '18小时前' },
          { id: 'c11', author: '小张', content: '文字的力量真的很神奇', time: '15小时前' },
          { id: 'c12', author: '小王', content: '老师说得对，写作需要真情实感', time: '12小时前' },
          { id: 'c13', author: '小刘', content: '期待下次的作文分享', time: '10小时前' },
          { id: 'c14', author: '小陈', content: '小红加油！', time: '8小时前' },
          { id: 'c15', author: '小李', content: '我也要写出这样的好作文', time: '5小时前' },
          { id: 'c16', author: '小赵', content: '文字确实有治愈人心的力量', time: '2小时前' }
        ]
      },
      {
        id: 'd4',
        teacherName: '刘老师',
        teacherAvatar: null,
        publishTime: '2天前',
        content: '英语课上，同学们进行了角色扮演活动。大家用英语对话，虽然有些紧张，但都勇敢地表达了自己。语言学习就是要敢于开口！',
        tags: ['勇敢表达', '英语学习'],
        media: [
          {
            type: 'image',
            url: '/images/class-dynamics/english-roleplay.jpg',
            name: '英语角色扮演.jpg'
          },
          {
            type: 'image',
            url: '/images/class-dynamics/students-speaking.jpg', 
            name: '学生对话.jpg'
          },
          {
            type: 'image',
            url: '/images/class-dynamics/award-prize.jpg',
            name: '颁奖活动.jpg'
          }
        ],
        likeCount: 9,
        isLiked: true,
        viewCount: 28,
        commentCount: 4,
        showComments: false,
        comments: [
          { id: 'c17', author: '小孙', content: '刚开始很紧张，但后来就放松了', time: '1天前' },
          { id: 'c18', author: '小周', content: '英语对话很有趣，希望多组织这样的活动', time: '20小时前' },
          { id: 'c19', author: '小吴', content: '谢谢老师给我们这样的机会', time: '15小时前' },
          { id: 'c20', author: '小郑', content: '我会继续练习英语口语的', time: '10小时前' }
        ]
      },
      {
        id: 'd5',
        teacherName: '陈老师',
        teacherAvatar: null,
        publishTime: '3天前',
        content: '物理课上，同学们对光的折射现象很感兴趣。通过实验观察，大家理解了光在不同介质中的传播规律。科学实验的魅力就在于此！',
        tags: ['科学实验', '物理学习'],
        media: [
          {
            type: 'video',
            url: '/videos/physics-experiment.mp4',
            poster: '/images/physics-poster.jpg',
            duration: 78,
            name: '物理实验.mp4'
          },
          {
            type: 'image',
            url: '/images/class-dynamics/light-refraction.jpg',
            name: '光的折射.jpg'
          }
        ],
        likeCount: 11,
        isLiked: false,
        viewCount: 35,
        commentCount: 6,
        showComments: false,
        comments: [
          { id: 'c21', author: '小冯', content: '实验现象很神奇，光真的会弯曲', time: '2天前' },
          { id: 'c22', author: '小陈', content: '物理实验比想象中有趣多了', time: '1天前' },
          { id: 'c23', author: '小褚', content: '老师解释得很清楚，我明白了', time: '20小时前' },
          { id: 'c24', author: '小卫', content: '希望以后有更多这样的实验', time: '15小时前' },
          { id: 'c25', author: '小蒋', content: '科学真的很神奇', time: '10小时前' },
          { id: 'c26', author: '小沈', content: '我要好好学习物理', time: '5小时前' }
        ]
      },
      {
        id: 'd6',
        teacherName: '赵老师',
        teacherAvatar: null,
        publishTime: '4天前',
        content: '历史课上，同学们对古代丝绸之路的历史很感兴趣。通过讨论，大家了解了文化交流的重要性。历史不仅是过去，更是现在的镜子。',
        tags: ['历史文化', '学习讨论'],
        media: [],
        likeCount: 7,
        isLiked: true,
        viewCount: 22,
        commentCount: 3,
        showComments: false,
        comments: [
          { id: 'c27', author: '小韩', content: '丝绸之路的历史很精彩', time: '3天前' },
          { id: 'c28', author: '小杨', content: '文化交流真的很重要', time: '2天前' },
          { id: 'c29', author: '小朱', content: '历史课让我学到了很多', time: '1天前' }
        ]
      },
      {
        id: 'd7',
        teacherName: '孙老师',
        teacherAvatar: null,
        publishTime: '5天前',
        content: '生物课上，同学们观察了植物细胞的结构。通过显微镜，大家看到了细胞壁、细胞膜等结构。微观世界的奥秘令人着迷！',
        tags: ['生物实验', '微观世界'],
        media: [],
        likeCount: 13,
        isLiked: false,
        viewCount: 41,
        commentCount: 5,
        showComments: false,
        comments: [
          { id: 'c30', author: '小秦', content: '显微镜下的世界太神奇了', time: '4天前' },
          { id: 'c31', author: '小尤', content: '细胞结构比想象中复杂', time: '3天前' },
          { id: 'c32', author: '小许', content: '生物实验很有趣', time: '2天前' },
          { id: 'c33', author: '小何', content: '我要好好学习生物', time: '1天前' },
          { id: 'c34', author: '小吕', content: '期待下次的实验', time: '20小时前' }
        ]
      },
      {
        id: 'd8',
        teacherName: '周老师',
        teacherAvatar: null,
        publishTime: '6天前',
        content: '地理课上，同学们学习了地球的自转和公转。通过模型演示，大家理解了四季变化的原因。地理知识让我们的视野更加开阔！',
        tags: ['地理知识', '模型演示'],
        media: [],
        likeCount: 6,
        isLiked: true,
        viewCount: 19,
        commentCount: 2,
        showComments: false,
        comments: [
          { id: 'c35', author: '小施', content: '地球运动的知识很有趣', time: '5天前' },
          { id: 'c36', author: '小张', content: '模型演示很直观，容易理解', time: '4天前' }
        ]
      },
      {
        id: 'bd1',
        teacherName: '张老师',
        teacherAvatar: null,
        publishTime: '2025-08-20',
        content: '从一次课堂提问谈启发式教学：今天在讲授"能量守恒"时，我改变了提问方式，从直接问"什么是能量守恒"改为"为什么小球从高处落下后能弹得更高？"这样的问题更能激发学生的思考...',
        tags: ['教学反思', '启发式教学'],
        media: [],
        likeCount: 23,
        isLiked: false,
        viewCount: 0,
        commentCount: 8,
        showComments: false,
        comments: [
          { id: 'bc1', author: '李老师', content: '这个方法很好，我也要试试！', time: '2024-09-21 10:30' },
          { id: 'bc2', author: '王老师', content: '启发式教学确实能提高学生的参与度', time: '2024-09-21 14:20' },
          { id: 'bc3', author: '陈老师', content: '感谢分享，学到了！', time: '2024-09-22 09:15' },
          { id: 'bc4', author: '刘老师', content: '提问的艺术确实很重要', time: '2024-09-22 15:30' },
          { id: 'bc5', author: '赵老师', content: '这种引导式提问能激发学生思考', time: '2024-09-23 08:45' },
          { id: 'bc6', author: '孙老师', content: '我也要改变我的提问方式', time: '2024-09-23 16:20' },
          { id: 'bc7', author: '周老师', content: '启发式教学值得推广', time: '2024-09-24 09:30' },
          { id: 'bc8', author: '吴老师', content: '学生的反应会更好', time: '2024-09-24 14:15' }
        ]
      },
      {
        id: 'bd2',
        teacherName: '李老师',
        teacherAvatar: null,
        publishTime: '2025-8-18',
        content: '如何让孩子爱上背诵：背诵不是负担，而是节奏与情感的结合。我发现通过音乐、游戏、故事等方式，可以让枯燥的背诵变得生动有趣。孩子们在轻松愉快的氛围中学习，效果反而更好...',
        tags: ['语文教学', '学习方法'],
        media: [],
        likeCount: 45,
        isLiked: false,
        viewCount: 0,
        commentCount: 12,
        showComments: false,
        comments: [
          { id: 'bc9', author: '张老师', content: '音乐教学法很有效果！', time: '2024-10-03 08:45' },
          { id: 'bc10', author: '刘老师', content: '我也试过游戏化背诵，学生很喜欢', time: '2024-10-03 16:20' },
          { id: 'bc11', author: '王老师', content: '故事化教学确实能提高兴趣', time: '2024-10-04 09:15' },
          { id: 'bc12', author: '陈老师', content: '节奏感很重要，我也要试试', time: '2024-10-04 14:30' },
          { id: 'bc13', author: '赵老师', content: '寓教于乐是最好的方式', time: '2024-10-05 10:20' },
          { id: 'bc14', author: '孙老师', content: '学生的参与度明显提高了', time: '2024-10-05 15:45' },
          { id: 'bc15', author: '周老师', content: '感谢分享这么好的方法', time: '2024-10-06 08:30' },
          { id: 'bc16', author: '吴老师', content: '我也要改变我的教学方式', time: '2024-10-06 13:20' },
          { id: 'bc17', author: '郑老师', content: '孩子们确实更喜欢这种方式', time: '2024-10-07 09:45' },
          { id: 'bc18', author: '冯老师', content: '背诵不再是负担了', time: '2024-10-07 16:10' },
          { id: 'bc19', author: '陈老师', content: '效果比想象中好很多', time: '2024-10-08 11:30' },
          { id: 'bc20', author: '褚老师', content: '学生主动要求背诵了', time: '2024-10-08 14:50' }
        ]
      },
      {
        id: 'bd3',
        teacherName: '王老师',
        teacherAvatar: null,
        publishTime: '2025-8-15',
        content: '数学课堂中的"错误"价值：学生的错误不是失败，而是学习的起点。当学生犯错时，我从不急于纠正，而是引导他们分析错误原因，从中发现思维的盲点，这样的学习更有意义...',
        tags: ['数学教学', '错误分析'],
        media: [],
        likeCount: 31,
        isLiked: false,
        viewCount: 0,
        commentCount: 6,
        showComments: false,
        comments: [
          { id: 'bc21', author: '赵老师', content: '错误分析确实很重要', time: '2024-10-16 09:30' },
          { id: 'bc22', author: '孙老师', content: '引导学生从错误中学习，这个方法很棒', time: '2024-10-16 15:20' },
          { id: 'bc23', author: '张老师', content: '错误是学习的好机会', time: '2024-10-17 08:45' },
          { id: 'bc24', author: '李老师', content: '我也要改变对待错误的态度', time: '2024-10-17 14:15' },
          { id: 'bc25', author: '刘老师', content: '学生的思维盲点确实需要引导', time: '2024-10-18 10:30' },
          { id: 'bc26', author: '陈老师', content: '这种方法能让学生更深入地理解', time: '2024-10-18 16:45' }
        ]
      }
    ],

    // 发布动态相关
    showPublishModal: false,
    publishContent: '',
    selectedTags: [],
    selectedMedia: [],
    canPublish: false,

    // 预设标签
    presetTags: ['智慧火花', '团队协作', '奇思妙想', '温暖一刻', '实验成功', '学生演讲', '课堂互动', '学习进步']
  },

  onLoad() {
    // 检查登录状态
    this.checkLoginStatus()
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

    // 只有教师可以发布动态
    if (!userInfo || userInfo.userType !== 'teacher') {
      wx.showToast({
        title: '只有教师可以发布动态',
        icon: 'none'
      })
    }
  },


  // 显示发布弹窗
  showPublishModal() {
    const userInfo = wx.getStorageSync('user_info')
    if (!userInfo || userInfo.userType !== 'teacher') {
      wx.showToast({
        title: '只有教师可以发布动态',
        icon: 'none'
      })
      return
    }
    
    this.setData({ showPublishModal: true })
  },

  // 隐藏发布弹窗
  hidePublishModal() {
    this.setData({ 
      showPublishModal: false,
      publishContent: '',
      selectedTags: [],
      selectedMedia: [],
      canPublish: false
    })
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空函数，用于阻止事件冒泡
  },

  // 内容输入
  onContentInput(e) {
    const content = e.detail.value
    this.setData({ publishContent: content })
    this.checkCanPublish()
  },

  // 切换标签选择
  toggleTag(e) {
    const tag = e.currentTarget.dataset.tag
    const selectedTags = [...(this.data.selectedTags || [])]
    const index = selectedTags.indexOf(tag)
    
    if (index > -1) {
      selectedTags.splice(index, 1)
    } else {
      selectedTags.push(tag)
    }
    
    this.setData({ selectedTags })
    this.checkCanPublish()
  },

  // 选择图片
  chooseImage() {
    const currentMediaCount = this.data.selectedMedia ? this.data.selectedMedia.length : 0
    const maxCount = 9 - currentMediaCount
    
    if (maxCount <= 0) {
      wx.showToast({
        title: '最多只能选择9个媒体文件',
        icon: 'none'
      })
      return
    }
    
    wx.chooseMedia({
      count: maxCount,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      sizeType: ['compressed'], // 使用压缩图片
      success: (res) => {
        const newMedia = res.tempFiles.map(file => ({
          type: 'image',
          url: file.tempFilePath,
          size: file.size,
          name: file.tempFilePath.split('/').pop()
        }))
        
        this.setData({
          selectedMedia: [...(this.data.selectedMedia || []), ...newMedia]
        })
        this.checkCanPublish()
        
        wx.showToast({
          title: `已添加${newMedia.length}张图片`,
          icon: 'success'
        })
      },
      fail: (err) => {
        console.error('选择图片失败:', err)
        wx.showToast({
          title: '选择图片失败',
          icon: 'none'
        })
      }
    })
  },

  // 选择视频
  chooseVideo() {
    const currentMediaCount = this.data.selectedMedia ? this.data.selectedMedia.length : 0
    
    if (currentMediaCount >= 9) {
      wx.showToast({
        title: '最多只能选择9个媒体文件',
        icon: 'none'
      })
      return
    }
    
    wx.chooseVideo({
      sourceType: ['album', 'camera'],
      maxDuration: 90, // 限制90秒
      camera: 'back', // 默认后置摄像头
      success: (res) => {
        const newMedia = [{
          type: 'video',
          url: res.tempFilePath,
          poster: res.thumbTempFilePath,
          duration: res.duration,
          size: res.size,
          name: res.tempFilePath.split('/').pop()
        }]
        
        this.setData({
          selectedMedia: [...(this.data.selectedMedia || []), ...newMedia]
        })
        this.checkCanPublish()
        
        wx.showToast({
          title: '视频添加成功',
          icon: 'success'
        })
      },
      fail: (err) => {
        console.error('选择视频失败:', err)
        if (err.errMsg.includes('duration')) {
          wx.showToast({
            title: '视频时长不能超过90秒',
            icon: 'none'
          })
        } else if (err.errMsg.includes('size')) {
          wx.showToast({
            title: '视频文件过大',
            icon: 'none'
          })
        } else {
          wx.showToast({
            title: '选择视频失败',
            icon: 'none'
          })
        }
      }
    })
  },

  // 移除媒体
  removeMedia(e) {
    const index = e.currentTarget.dataset.index
    const selectedMedia = [...(this.data.selectedMedia || [])]
    selectedMedia.splice(index, 1)
    
    this.setData({ selectedMedia })
    this.checkCanPublish()
  },

  // 检查是否可以发布
  checkCanPublish() {
    const { publishContent, selectedMedia } = this.data
    const canPublish = publishContent.trim().length > 0 || (selectedMedia && selectedMedia.length > 0)
    
    this.setData({ canPublish })
  },

  // 发布动态
  publishDynamic() {
    if (!this.data.canPublish) return
    
    const { publishContent, selectedTags, selectedMedia } = this.data
    const userInfo = wx.getStorageSync('user_info')
    
    wx.showLoading({ title: '发布中...' })
    
    // 模拟发布请求
    setTimeout(() => {
      wx.hideLoading()
      
      // 创建新动态
      const newDynamic = {
        id: 'd' + Date.now(),
        teacherName: (userInfo && userInfo.userTypeName) || '教师',
        teacherAvatar: (userInfo && userInfo.avatarUrl) || null,
        publishTime: '刚刚',
        content: publishContent,
        tags: selectedTags,
        media: selectedMedia,
        likeCount: 0,
        isLiked: false,
        viewCount: 0,
        commentCount: 0
      }
      
      // 添加到动态列表顶部
      const dynamics = [newDynamic, ...(this.data.dynamics || [])]
      this.setData({ dynamics })
      
      wx.showToast({
        title: '发布成功',
        icon: 'success'
      })
      
      this.hidePublishModal()
    }, 2000)
  },

  // 点赞动态
  likeDynamic(e) {
    const id = e.currentTarget.dataset.id
    const dynamics = (this.data.dynamics || []).map(dynamic => {
      if (dynamic.id === id) {
        return {
          ...dynamic,
          isLiked: !dynamic.isLiked,
          likeCount: dynamic.isLiked ? dynamic.likeCount - 1 : dynamic.likeCount + 1
        }
      }
      return dynamic
    })
    
    this.setData({ dynamics })
  },

  // 预览媒体
  previewMedia(e) {
    const { media, index } = e.currentTarget.dataset
    const dynamicId = e.currentTarget.dataset.dynamicId
    const currentDynamic = (this.data.dynamics || []).find(d => d.id === dynamicId)
    
    if (media.type === 'image') {
      const urls = (currentDynamic && currentDynamic.media ? currentDynamic.media : [])
        .filter(m => m.type === 'image')
        .map(m => m.url)
      
      if (urls.length > 0) {
      wx.previewImage({
        current: media.url,
        urls: urls
      })
      }
    } else if (media.type === 'video') {
      // 直接播放视频
      wx.showModal({
        title: '播放视频',
        content: `视频时长：${media.duration}秒\n\n点击确定开始播放`,
        success: (res) => {
          if (res.confirm) {
            // 这里可以集成视频播放器
            wx.showToast({
              title: '视频播放功能开发中',
              icon: 'none'
            })
          }
        }
      })
    }
  },

  // 切换展开/收起评论
  viewComments(e) {
    const id = e.currentTarget.dataset.id
    const dynamics = (this.data.dynamics || []).map(d => d.id === id ? { ...d, showComments: !d.showComments } : d)
    this.setData({ dynamics })
  },

  // 显示评论输入弹窗
  showCommentModal(dynamicId) {
    const userInfo = wx.getStorageSync('user_info')
    if (!userInfo) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      return
    }
    
    wx.showModal({
      title: '发表评论',
      editable: true,
      placeholderText: '请输入您的评论...',
      success: (res) => {
        if (res.confirm && res.content.trim()) {
          this.addComment(dynamicId, res.content.trim())
        }
      }
    })
  },

  // 添加评论
  addComment(dynamicId, content) {
    const userInfo = wx.getStorageSync('user_info')
    const author = userInfo.userTypeName || (userInfo.userType === 'student' ? '学生' : '教师')
    
    const newComment = {
      id: 'c' + Date.now(),
      author: author,
      content: content,
      time: '刚刚'
    }
    
    const dynamics = this.data.dynamics.map(dynamic => {
      if (dynamic.id === dynamicId) {
        const comments = dynamic.comments || []
        return {
          ...dynamic,
          comments: [newComment, ...comments],
          commentCount: dynamic.commentCount + 1,
          showComments: true
        }
      }
      return dynamic
    })
    
    this.setData({ dynamics })
    
    wx.showToast({
      title: '评论发表成功',
      icon: 'success'
    })
  }
})
