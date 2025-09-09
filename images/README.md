# 图片资源说明

## 当前状态
由于图片文件缺失，所有图片引用已被替换为占位符，应用可以正常运行。

## 已修复的问题
- ✅ 移除了所有不存在的本地图片引用
- ✅ 添加了图片占位符显示
- ✅ 修复了视频poster属性错误
- ✅ 应用可以正常编译和运行

## 如需添加图片，建议的文件结构

### 学生头像
- student1.jpg - 学生小林头像
- student2.jpg - 学生小周头像
- student3.jpg - 学生小王头像
- student4.jpg - 学生小张头像
- student5.jpg - 学生小李头像
- student6.jpg - 学生小陈头像
- student7.jpg - 学生小刘头像
- student8.jpg - 学生小赵头像

### 教师头像
- teacher1.jpg - 张老师头像
- teacher2.jpg - 李老师头像
- teacher3.jpg - 王老师头像

### 课堂照片
- math-class1.jpg - 数学课堂照片1
- math-class2.jpg - 数学课堂照片2
- chinese-class.jpg - 语文课堂照片
- spring-analysis.jpg - 春的分析照片

### 视频资源
- chemistry-experiment.mp4 - 化学实验视频
- chemistry-poster.jpg - 化学实验视频封面

## 图片规格建议
- 头像：200x200px，正方形，PNG格式
- 课堂照片：400x300px，JPG格式
- 视频封面：400x300px，JPG格式
- 视频：MP4格式，最大90秒

## 添加图片后的配置
在相应的JS文件中将 `null` 替换为实际的图片路径，例如：
```javascript
avatar: '/images/student1.jpg'
```

## 占位符说明
当前使用emoji作为占位符：
- 👤 - 学生头像占位符
- 👨‍🏫 - 教师头像占位符
- 📷 - 图片占位符
- 🎥 - 视频占位符
