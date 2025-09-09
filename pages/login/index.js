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
  },
  
  // 账号密码登录
  loginWithPassword() {
    const { username, password, userTypeIndex } = this.data
    if (!this.data.canLoginPassword) return
    
    wx.showLoading({ title: '登录中...' })
    
    // 模拟登录请求
    setTimeout(() => {
      wx.hideLoading()
      const userType = this.data.userTypes[userTypeIndex]
      
      // 保存用户信息
      wx.setStorageSync('user_info', {
        username: username,
        userType: userType.value,
        userTypeName: userType.name
      })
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
    if (!this.data.canLoginPhone) return
    
    wx.showLoading({ title: '登录中...' })
    
    // 模拟登录请求
    setTimeout(() => {
      wx.hideLoading()
      const userType = this.data.userTypes[userTypeIndex]
      
      // 保存用户信息
      wx.setStorageSync('user_info', {
        phone: phone,
        userType: userType.value,
        userTypeName: userType.name
      })
      wx.setStorageSync('is_logged_in', true)
      
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' })
      }, 1500)
    }, 2000)
  },
  
  onWechatLogin(e) {
    if (e.detail.userInfo) {
      wx.setStorageSync('user_info', {
        ...e.detail.userInfo,
        userType: 'wechat',
        userTypeName: '微信用户'
      })
      wx.setStorageSync('is_logged_in', true)
      
      wx.showToast({ title: '登录成功', icon: 'success' })
      
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' })
      }, 1500)
    } else {
      wx.showToast({ title: '登录失败', icon: 'none' })
    }
  }
})
