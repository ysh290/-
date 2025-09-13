Page({
  data: {
    // 登录方式
    loginType: 'password', // 'password' 或 'phone'
    
    // 账号密码登录
    username: '',
    password: '',
    showPassword: false,
    canLoginPassword: false,
    
    // 手机验证码登录
    phone: '',
    code: '',
    codeDisabled: false,
    codeText: '获取验证码',
    canLoginPhone: false,
    
    // 用户类型选择
    userTypes: [
      { name: '请选择身份', value: '' },
      { name: '👨‍🏫 教师', value: 'teacher' },
      { name: '👨‍👩‍👧‍👦 家长', value: 'parent' },
      { name: '👨‍🎓 学生', value: 'student' }
    ],
    userTypeIndex: 0
  },

  onLoad() {
    // 页面加载时显示登录界面
    console.log('登录页面加载')
  },

  onShow() {
    // 页面显示时检查登录状态，但不自动跳转
    const isLoggedIn = wx.getStorageSync('is_logged_in')
    console.log('登录状态:', isLoggedIn)
  },

  // 跳过登录，直接进入首页
  skipLogin() {
    wx.showModal({
      title: '跳过登录',
      content: '跳过登录后，部分功能将受限。确定要继续吗？',
      success: (res) => {
        if (res.confirm) {
          // 设置为游客模式
          wx.setStorageSync('is_logged_in', false)
          wx.setStorageSync('user_info', {
            userType: 'guest',
            userTypeName: '游客用户'
          })
          wx.setStorageSync('user_name', '游客用户')
          
          wx.showToast({ title: '进入游客模式', icon: 'success' })
          
          setTimeout(() => {
            wx.switchTab({ url: '/pages/index/index' })
          }, 1500)
        }
      }
    })
  },

  
  // 切换登录方式
  switchLoginType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ loginType: type })
  },
  
  // 账号密码登录相关
  onUsernameInput(e) {
    const username = e.detail.value
    this.setData({ username })
    this.checkCanLoginPassword()
  },
  
  onPasswordInput(e) {
    const password = e.detail.value
    this.setData({ password })
    this.checkCanLoginPassword()
  },
  
  togglePassword() {
    this.setData({ showPassword: !this.data.showPassword })
  },
  
  checkCanLoginPassword() {
    const { username, password, userTypeIndex } = this.data
    this.setData({
      canLoginPassword: username.length >= 3 && password.length >= 6 && userTypeIndex > 0
    })
  },
  
  // 手机验证码登录相关
  onPhoneInput(e) {
    const phone = e.detail.value
    this.setData({ phone })
    this.checkCanLoginPhone()
  },
  
  onCodeInput(e) {
    const code = e.detail.value
    this.setData({ code })
    this.checkCanLoginPhone()
  },
  
  checkCanLoginPhone() {
    const { phone, code, userTypeIndex } = this.data
    this.setData({
      canLoginPhone: phone.length === 11 && code.length === 6 && userTypeIndex > 0
    })
  },
  
  // 用户类型选择
  onUserTypeChange(e) {
    const index = Number(e.detail.value)
    this.setData({ userTypeIndex: index })
    this.checkCanLoginPassword()
    this.checkCanLoginPhone()
  },
  
  sendCode() {
    const { phone } = this.data
    if (phone.length !== 11) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }
    
    this.setData({ codeDisabled: true })
    let countdown = 60
    this.setData({ codeText: `${countdown}s` })
    
    const timer = setInterval(() => {
      countdown--
      this.setData({ codeText: `${countdown}s` })
      
      if (countdown <= 0) {
        clearInterval(timer)
        this.setData({
          codeDisabled: false,
          codeText: '重新获取'
        })
      }
    }, 1000)
    
    wx.showToast({ title: '验证码已发送', icon: 'success' })
    
    // 测试用：显示验证码（实际项目中应该删除）
    setTimeout(() => {
      wx.showModal({
        title: '测试提示',
        content: '测试验证码：123456',
        showCancel: false
      })
    }, 1000)
  },
  
  // 账号密码登录
  loginWithPassword() {
    const { username, password, userTypeIndex } = this.data
    if (!this.data.canLoginPassword) {
      wx.showToast({ title: '请完善登录信息', icon: 'none' })
      return
    }
    
    wx.showLoading({ title: '登录中...' })
    
    // 模拟登录请求 - 这里可以替换为真实的API调用
    setTimeout(() => {
      wx.hideLoading()
      
      // 模拟登录验证（实际项目中应该调用后端API）
      if (username.length < 3 || password.length < 6) {
        wx.showToast({ title: '用户名或密码格式不正确', icon: 'none' })
        return
      }
      
      const userType = this.data.userTypes[userTypeIndex]
      
      // 保存用户信息
      wx.setStorageSync('user_info', {
        username: username,
        userType: userType.value,
        userTypeName: userType.name
      })
      // 同时保存到个人资料页面需要的字段
      wx.setStorageSync('user_name', username)
      wx.setStorageSync('user_avatar', 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0')
      wx.setStorageSync('is_logged_in', true)
      
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' })
      }, 1500)
    }, 2000)
  },
  
  // 手机验证码登录
  loginWithPhone() {
    const { phone, code, userTypeIndex } = this.data
    if (!this.data.canLoginPhone) {
      wx.showToast({ title: '请完善登录信息', icon: 'none' })
      return
    }
    
    wx.showLoading({ title: '登录中...' })
    
    // 模拟登录请求 - 这里可以替换为真实的API调用
    setTimeout(() => {
      wx.hideLoading()
      
      // 模拟验证码验证（实际项目中应该调用后端API）
      if (code !== '123456') {
        wx.showToast({ title: '验证码错误，请重新输入', icon: 'none' })
        return
      }
      
      const userType = this.data.userTypes[userTypeIndex]
      
      // 保存用户信息
      wx.setStorageSync('user_info', {
        phone: phone,
        userType: userType.value,
        userTypeName: userType.name
      })
      // 同时保存到个人资料页面需要的字段
      wx.setStorageSync('user_name', phone)
      wx.setStorageSync('user_avatar', 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0')
      wx.setStorageSync('is_logged_in', true)
      
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' })
      }, 1500)
    }, 2000)
  },
  
  // 微信登录 - 使用新的授权方式
  onWechatLogin() {
    wx.showLoading({ title: '登录中...' })
    
    // 获取用户信息
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        console.log('获取用户信息成功', res)
        
        // 保存用户信息
        const userInfo = res.userInfo
        wx.setStorageSync('user_info', {
          ...userInfo,
          userType: 'wechat',
          userTypeName: '微信用户'
        })
        // 同时保存到个人资料页面需要的字段
        wx.setStorageSync('user_name', userInfo.nickName)
        wx.setStorageSync('user_avatar', userInfo.avatarUrl)
        wx.setStorageSync('is_logged_in', true)
        
        wx.hideLoading()
        wx.showToast({ title: '登录成功', icon: 'success' })
        
        setTimeout(() => {
          wx.switchTab({ url: '/pages/index/index' })
        }, 1500)
      },
      fail: (err) => {
        console.error('获取用户信息失败', err)
        wx.hideLoading()
        
        if (err.errMsg.includes('auth deny')) {
          wx.showModal({
            title: '授权失败',
            content: '需要您的授权才能完成登录，请重新尝试',
            showCancel: false
          })
        } else {
          wx.showToast({ 
            title: '登录失败，请重试', 
            icon: 'none',
            duration: 2000
          })
        }
      }
    })
  }
})
