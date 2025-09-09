Page({
  data: {
    posts: [
      { 
        id: 'b1', 
        title: '从一次课堂提问谈启发式教学', 
        author: '张老师', 
        date: '2025-08-20', 
        excerpt: '今天在讲授"能量守恒"时，我改变了提问方式，从直接问"什么是能量守恒"改为"为什么小球从高处落下后能弹得更高？"这样的问题更能激发学生的思考...',
        likes: 23,
        comments: 8,
        tags: ['教学反思', '启发式教学'],
        commentList: [
          { id: 'c1', author: '李老师', content: '这个方法很好，我也要试试！', time: '2024-09-21 10:30' },
          { id: 'c2', author: '王老师', content: '启发式教学确实能提高学生的参与度', time: '2024-09-21 14:20' },
          { id: 'c3', author: '陈老师', content: '感谢分享，学到了！', time: '2024-09-22 09:15' }
        ]
      },
      { 
        id: 'b2', 
        title: '如何让孩子爱上背诵', 
        author: '李老师', 
        date: '2025-8-20', 
        excerpt: '背诵不是负担，而是节奏与情感的结合。我发现通过音乐、游戏、故事等方式，可以让枯燥的背诵变得生动有趣。孩子们在轻松愉快的氛围中学习，效果反而更好...',
        likes: 45,
        comments: 12,
        tags: ['语文教学', '学习方法'],
        commentList: [
          { id: 'c4', author: '张老师', content: '音乐教学法很有效果！', time: '2024-10-03 08:45' },
          { id: 'c5', author: '刘老师', content: '我也试过游戏化背诵，学生很喜欢', time: '2024-10-03 16:20' }
        ]
      },
      { 
        id: 'b3', 
        title: '数学课堂中的"错误"价值', 
        author: '王老师', 
        date: '2028-8-15', 
        excerpt: '学生的错误不是失败，而是学习的起点。当学生犯错时，我从不急于纠正，而是引导他们分析错误原因，从中发现思维的盲点，这样的学习更有意义...',
        likes: 31,
        comments: 6,
        tags: ['数学教学', '错误分析']
      },
      { 
        id: 'b4', 
        title: '英语口语教学的创新尝试', 
        author: '陈老师', 
        date: '2025-8-08', 
        excerpt: '为了提高学生的英语口语能力，我尝试了"角色扮演"、"情景对话"等教学方法。学生们在模拟真实场景中练习，不仅提高了口语水平，还增强了自信心...',
        likes: 38,
        comments: 15,
        tags: ['英语教学', '口语训练']
      },
      { 
        id: 'b5', 
        title: '物理实验中的安全教育', 
        author: '刘老师', 
        date: '2025-8-05', 
        excerpt: '物理实验课安全第一。我制定了详细的安全规范，从实验前的准备到实验中的操作，再到实验后的清理，每个环节都有明确的要求。安全意识的培养比知识传授更重要...',
        likes: 27,
        comments: 9,
        tags: ['物理教学', '安全教育']
      },
      { 
        id: 'b6', 
        title: '家校合作的重要性', 
        author: '赵老师', 
        date: '2025-7-28', 
        excerpt: '教育不是学校单方面的事情，需要家校共同努力。我定期与家长沟通，了解学生在家的情况，也向家长反馈学生在校的表现。只有家校形成合力，才能更好地促进学生成长...',
        likes: 52,
        comments: 18,
        tags: ['家校合作', '教育理念']
      }
    ]
  },
  newPost() { 
    wx.showActionSheet({
      itemList: ['写教学反思', '分享教学心得', '记录学生成长', '教育理念分享'],
      success: (res) => {
        const types = ['写教学反思', '分享教学心得', '记录学生成长', '教育理念分享']
        wx.showToast({ title: `选择了：${types[res.tapIndex]}`, icon: 'none' })
      }
    })
  },
  openPost(e) { 
    const id = e.currentTarget.dataset.id
    const post = this.data.posts.find(p => p.id === id)
    wx.showModal({
      title: post.title,
      content: `作者：${post.author}\n日期：${post.date}\n\n${post.excerpt}\n\n点赞：${post.likes}  评论：${post.comments}`,
      showCancel: false
    })
  },
  comment(e) { 
    const id = e.currentTarget.dataset.id
    const post = this.data.posts.find(p => p.id === id)
    
    // 显示评论列表
    const commentText = post.commentList ? post.commentList.map(c => `${c.author}: ${c.content}`).join('\n\n') : '暂无评论'
    
    wx.showModal({
      title: `评论 (${post.comments}条)`,
      content: commentText,
      showCancel: true,
      cancelText: '发表评论',
      confirmText: '关闭',
      success: (res) => {
        if (res.cancel) {
          // 发表评论
          wx.showModal({
            title: '发表评论',
            editable: true,
            placeholderText: '请输入您的评论...',
            success: (res) => {
              if (res.confirm && res.content.trim()) {
                const newComment = {
                  id: 'c' + Date.now(),
                  author: '我',
                  content: res.content.trim(),
                  time: new Date().toLocaleString()
                }
                
                const index = this.data.posts.findIndex(p => p.id === id)
                if (!this.data.posts[index].commentList) {
                  this.data.posts[index].commentList = []
                }
                this.data.posts[index].commentList.push(newComment)
                this.data.posts[index].comments++
                this.setData({ posts: this.data.posts })
                
                wx.showToast({ title: '评论发表成功', icon: 'success' })
              }
            }
          })
        }
      }
    })
  },
  likePost(e) {
    const id = e.currentTarget.dataset.id
    const index = this.data.posts.findIndex(p => p.id === id)
    this.data.posts[index].likes++
    this.setData({ posts: this.data.posts })
    wx.showToast({ title: '点赞成功', icon: 'success' })
  }
})

