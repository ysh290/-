const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    user: { name: '', avatarUrl: defaultAvatarUrl },
    isLoggedIn: false,
    userTypeName: ''
  },
  onShow() {
    const isLoggedIn = wx.getStorageSync('is_logged_in')
    this.setData({ isLoggedIn })
    
    if (isLoggedIn) {
      const name = wx.getStorageSync('user_name') || ''
      const avatarUrl = wx.getStorageSync('user_avatar') || defaultAvatarUrl
      const userInfo = wx.getStorageSync('user_info') || {}
      const userTypeName = userInfo.userTypeName || '用户'
      
      this.setData({ 
        user: { name, avatarUrl },
        userTypeName
      })
    } else {
      this.setData({ 
        user: { name: '', avatarUrl: defaultAvatarUrl },
        userTypeName: ''
      })
      // 未登录用户跳转到登录页面
      wx.navigateTo({ url: '/pages/login/index' })
    }
  },
  // 登录/退出登录
  login() {
    if (this.data.isLoggedIn) {
      // 已登录用户，显示退出登录确认
      wx.showModal({
        title: '确认退出',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            this.logout()
          }
        }
      })
    } else {
      // 未登录用户，跳转到登录页面
      wx.navigateTo({ url: '/pages/login/index' })
    }
  },

  // 退出登录
  logout() {
    // 清除所有登录相关数据
    wx.removeStorageSync('is_logged_in')
    wx.removeStorageSync('user_info')
    wx.removeStorageSync('user_name')
    wx.removeStorageSync('user_avatar')
    
    // 更新页面状态
    this.setData({ 
      isLoggedIn: false,
      user: { name: '', avatarUrl: defaultAvatarUrl }
    })
    
    wx.showToast({ title: '已退出登录', icon: 'success' })
    
    // 跳转到登录页面
    setTimeout(() => {
      wx.navigateTo({ url: '/pages/login/index' })
    }, 1500)
  },
  about() { wx.showModal({ title: '关于', content: '伴学时光：教师教学成果展示与分享平台' }) }
})

