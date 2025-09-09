const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    user: { name: '', avatarUrl: defaultAvatarUrl }
  },
  onShow() {
    const isLoggedIn = wx.getStorageSync('is_logged_in')
    if (!isLoggedIn) {
      wx.navigateTo({ url: '/pages/login/index' })
      return
    }
    
    const name = wx.getStorageSync('user_name') || ''
    const avatarUrl = wx.getStorageSync('user_avatar') || defaultAvatarUrl
    this.setData({ user: { name, avatarUrl } })
  },
  login() {
    if (this.data.user.name) {
      wx.setStorageSync('user_name', '')
      wx.setStorageSync('user_avatar', defaultAvatarUrl)
      wx.setStorageSync('is_logged_in', false)
      this.setData({ user: { name: '', avatarUrl: defaultAvatarUrl } })
      wx.showToast({ title: '已退出', icon: 'none' })
      wx.navigateTo({ url: '/pages/login/index' })
      return
    }
    wx.navigateTo({ url: '/pages/login/index' })
  },
  about() { wx.showModal({ title: '关于', content: '伴学时光：教师教学成果展示与分享平台' }) }
})

