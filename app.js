// app.js
App({
  onLaunch() {
    console.log('小程序启动')
    
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 延迟执行登录，避免启动时的网络问题
    setTimeout(() => {
      this.performLogin()
    }, 1000)
  },

  // 执行登录
  performLogin() {
    wx.login({
      timeout: 10000,
      success: res => {
        console.log('微信登录成功', res.code)
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      },
      fail: err => {
        console.error('微信登录失败', err)
        // 不显示错误提示，避免影响用户体验
        if (err.errMsg && err.errMsg.includes('webapi_getwxaasyncsecinfo')) {
          console.log('网络连接问题，将在后台重试')
          // 延迟重试
          setTimeout(() => {
            this.performLogin()
          }, 5000)
        }
      }
    })
  },

  globalData: {
    userInfo: null
  }
})
