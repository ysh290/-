Page({
  data: {
    grades: ['七年级', '八年级', '九年级', '高一', '高二', '高三'],
    subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治'],
    gradeIndex: 0,
    subjectIndex: 0,
    outline: [
      { title: '第一单元：走进文学世界', desc: '课文精读、文体入门、写作训练、文学常识积累' },
      { title: '第二单元：语言的魅力', desc: '修辞方法、词语积累、诵读技巧、语言表达' },
      { title: '第三单元：古诗词鉴赏', desc: '诗歌意象、情感表达、写作手法、文化内涵' },
      { title: '第四单元：现代文阅读', desc: '文章结构、主题思想、写作技巧、阅读理解' },
      { title: '第五单元：写作训练', desc: '记叙文、议论文、说明文写作技巧与实践' },
      { title: '第六单元：综合复习', desc: '知识梳理、题型训练、答题技巧、模拟测试' }
    ]
  },
  onGradeChange(e) {
    const index = Number(e.detail.value)
    this.setData({ gradeIndex: index })
    this.loadOutline()
  },
  onSubjectChange(e) {
    const index = Number(e.detail.value)
    this.setData({ subjectIndex: index })
    this.loadOutline()
  },
  loadOutline() {
    // 根据年级和科目加载不同的大纲内容
    const grade = this.data.grades[this.data.gradeIndex]
    const subject = this.data.subjects[this.data.subjectIndex]
    
    let outline = []
    
    // 七年级课程大纲
    if (grade === '七年级') {
      if (subject === '语文') {
        outline = [
          { title: '第一单元：春', desc: '朱自清《春》、老舍《济南的冬天》、刘湛秋《雨的四季》' },
          { title: '第二单元：亲情', desc: '史铁生《秋天的怀念》、莫怀戚《散步》、泰戈尔《金色花》' },
          { title: '第三单元：学习生活', desc: '鲁迅《从百草园到三味书屋》、海伦·凯勒《再塑生命的人》' },
          { title: '第四单元：人生哲理', desc: '宗璞《紫藤萝瀑布》、贾平凹《一棵小桃树》' }
        ]
      } else if (subject === '数学') {
        outline = [
          { title: '第一章：有理数', desc: '正负数、数轴、相反数、绝对值、有理数运算' },
          { title: '第二章：整式的加减', desc: '单项式、多项式、同类项、整式加减运算' },
          { title: '第三章：一元一次方程', desc: '方程概念、解方程、实际问题与一元一次方程' },
          { title: '第四章：几何图形初步', desc: '点线面、角的概念、角的度量、角的运算' }
        ]
      } else if (subject === '英语') {
        outline = [
          { title: 'Unit 1: My name\'s Gina', desc: '自我介绍、问候语、数字0-9、be动词用法' },
          { title: 'Unit 2: This is my sister', desc: '家庭成员、指示代词、名词所有格' },
          { title: 'Unit 3: Is this your pencil?', desc: '学习用品、一般疑问句、物主代词' },
          { title: 'Unit 4: Where\'s my schoolbag?', desc: '方位介词、房间物品、there be句型' }
        ]
      } else if (subject === '物理') {
        outline = [
          { title: '第一章：机械运动', desc: '长度和时间的测量、运动的描述、速度' },
          { title: '第二章：声现象', desc: '声音的产生与传播、声音的特性、噪声的危害' },
          { title: '第三章：物态变化', desc: '温度、熔化和凝固、汽化和液化、升华和凝华' },
          { title: '第四章：光现象', desc: '光的直线传播、光的反射、平面镜成像' }
        ]
      }
    }
    
    // 八年级课程大纲
    else if (grade === '八年级') {
      if (subject === '语文') {
        outline = [
          { title: '第一单元：新闻阅读', desc: '消息、通讯、新闻特写、新闻评论的阅读方法' },
          { title: '第二单元：回忆性散文', desc: '鲁迅《藤野先生》、朱德《回忆我的母亲》' },
          { title: '第三单元：山水游记', desc: '郦道元《三峡》、陶弘景《答谢中书书》' },
          { title: '第四单元：散文诗', desc: '泰戈尔《金色花》、冰心《荷叶·母亲》' }
        ]
      } else if (subject === '数学') {
        outline = [
          { title: '第十一章：三角形', desc: '三角形的边、角、高、中线、角平分线' },
          { title: '第十二章：全等三角形', desc: '全等图形、全等三角形的判定、角平分线的性质' },
          { title: '第十三章：轴对称', desc: '轴对称图形、线段的垂直平分线、等腰三角形' },
          { title: '第十四章：整式的乘法', desc: '同底数幂的乘法、幂的乘方、积的乘方' }
        ]
      } else if (subject === '英语') {
        outline = [
          { title: 'Unit 1: Where did you go on vacation?', desc: '一般过去时、不规则动词过去式、旅游话题' },
          { title: 'Unit 2: How often do you exercise?', desc: '频率副词、一般现在时、健康生活' },
          { title: 'Unit 3: I\'m more outgoing than my sister', desc: '形容词比较级、人物性格比较' },
          { title: 'Unit 4: What\'s the best movie theater?', desc: '形容词最高级、娱乐场所比较' }
        ]
      } else if (subject === '物理') {
        outline = [
          { title: '第六章：质量与密度', desc: '质量、密度、测量物质的密度、密度与社会生活' },
          { title: '第七章：力', desc: '力、弹力、重力、摩擦力' },
          { title: '第八章：运动和力', desc: '牛顿第一定律、二力平衡、摩擦力' },
          { title: '第九章：压强', desc: '压强、液体的压强、大气压强、流体压强' }
        ]
      }
    }
    
    // 九年级课程大纲
    else if (grade === '九年级') {
      if (subject === '语文') {
        outline = [
          { title: '第一单元：诗歌', desc: '毛泽东《沁园春·雪》、艾青《我爱这土地》、余光中《乡愁》' },
          { title: '第二单元：议论文', desc: '梁启超《敬业与乐业》、丁肇中《应有格物致知精神》' },
          { title: '第三单元：小说', desc: '鲁迅《故乡》、莫泊桑《我的叔叔于勒》' },
          { title: '第四单元：文言文', desc: '《出师表》、《陈涉世家》、《唐雎不辱使命》' }
        ]
      } else if (subject === '数学') {
        outline = [
          { title: '第二十一章：一元二次方程', desc: '一元二次方程、配方法、公式法、因式分解法' },
          { title: '第二十二章：二次函数', desc: '二次函数、二次函数的图像和性质、实际问题' },
          { title: '第二十三章：旋转', desc: '图形的旋转、中心对称、图案设计' },
          { title: '第二十四章：圆', desc: '圆、直线与圆的位置关系、正多边形和圆' }
        ]
      } else if (subject === '英语') {
        outline = [
          { title: 'Unit 1: How can we become good learners?', desc: '学习方式、学习方法、现在完成时' },
          { title: 'Unit 2: I think that mooncakes are delicious!', desc: '节日庆祝、宾语从句、感叹句' },
          { title: 'Unit 3: Could you please tell me where the restrooms are?', desc: '问路、礼貌用语、宾语从句' },
          { title: 'Unit 4: I used to be afraid of the dark', desc: '过去和现在的对比、used to的用法' }
        ]
      } else if (subject === '化学') {
        outline = [
          { title: '第一单元：走进化学世界', desc: '化学使世界变得更加绚丽多彩、化学是一门以实验为基础的科学' },
          { title: '第二单元：我们周围的空气', desc: '空气、氧气、制取氧气' },
          { title: '第三单元：物质构成的奥秘', desc: '分子和原子、原子的结构、元素' },
          { title: '第四单元：自然界的水', desc: '爱护水资源、水的净化、水的组成' }
        ]
      }
    }
    
    // 高中课程大纲
    else if (grade === '高一') {
      if (subject === '语文') {
        outline = [
          { title: '第一单元：青春激扬', desc: '毛泽东《沁园春·长沙》、郭沫若《立在地球边上放号》' },
          { title: '第二单元：劳动光荣', desc: '袁隆平《喜看稻菽千重浪》、张秉贵《心有一团火》' },
          { title: '第三单元：生命的诗意', desc: '曹操《短歌行》、陶渊明《归园田居》' },
          { title: '第四单元：家乡文化生活', desc: '记录家乡的人和物、家乡文化生活现状调查' }
        ]
      } else if (subject === '数学') {
        outline = [
          { title: '第一章：集合与常用逻辑用语', desc: '集合的概念、集合间的基本关系、集合的基本运算' },
          { title: '第二章：一元二次函数、方程和不等式', desc: '等式性质与不等式性质、基本不等式' },
          { title: '第三章：函数的概念与性质', desc: '函数的概念及其表示、函数的基本性质' },
          { title: '第四章：指数函数与对数函数', desc: '指数、对数、指数函数、对数函数' }
        ]
      } else if (subject === '英语') {
        outline = [
          { title: 'Unit 1: Teenage life', desc: '青少年生活、定语从句、校园活动' },
          { title: 'Unit 2: Travelling around', desc: '旅行话题、现在进行时表将来、旅游计划' },
          { title: 'Unit 3: Sports and fitness', desc: '体育运动、健康生活、过去分词作定语' },
          { title: 'Unit 4: Natural disasters', desc: '自然灾害、被动语态、环境保护' }
        ]
      } else if (subject === '物理') {
        outline = [
          { title: '第一章：运动的描述', desc: '质点、参考系、时间、位移、速度、加速度' },
          { title: '第二章：匀变速直线运动', desc: '匀变速直线运动、自由落体运动、竖直上抛运动' },
          { title: '第三章：相互作用', desc: '重力、弹力、摩擦力、力的合成与分解' },
          { title: '第四章：运动和力的关系', desc: '牛顿第一定律、牛顿第二定律、牛顿第三定律' }
        ]
      }
    }
    
    // 高二课程大纲
    else if (grade === '高二') {
      if (subject === '语文') {
        outline = [
          { title: '第一单元：中华文明之光', desc: '《论语》十二章、孟子《人皆有不忍人之心》' },
          { title: '第二单元：良知与悲悯', desc: '关汉卿《窦娥冤》、莎士比亚《哈姆莱特》' },
          { title: '第三单元：观察与批判', desc: '鲁迅《阿Q正传》、契诃夫《装在套子里的人》' },
          { title: '第四单元：媒介素养', desc: '认识多媒介、善用多媒介、辨识媒介信息' }
        ]
      } else if (subject === '数学') {
        outline = [
          { title: '第五章：三角函数', desc: '任意角和弧度制、任意角的三角函数、三角函数的图像和性质' },
          { title: '第六章：平面向量', desc: '平面向量的概念、平面向量的运算、平面向量基本定理' },
          { title: '第七章：复数', desc: '复数的概念、复数的四则运算、复数的几何意义' },
          { title: '第八章：立体几何初步', desc: '基本立体图形、立体图形的直观图、简单几何体的表面积' }
        ]
      } else if (subject === '英语') {
        outline = [
          { title: 'Unit 1: Science and scientists', desc: '科学发现、过去完成时、科学家的故事' },
          { title: 'Unit 2: Bridging cultures', desc: '文化交流、现在完成进行时、跨文化理解' },
          { title: 'Unit 3: Food and culture', desc: '饮食文化、被动语态、传统美食' },
          { title: 'Unit 4: Journey across a vast land', desc: '旅行经历、过去分词作状语、地理知识' }
        ]
      } else if (subject === '化学') {
        outline = [
          { title: '第一章：物质及其变化', desc: '物质的分类及转化、离子反应、氧化还原反应' },
          { title: '第二章：海水中的重要元素', desc: '钠及其化合物、氯及其化合物、物质的量' },
          { title: '第三章：铁金属材料', desc: '铁及其化合物、金属材料、合金' },
          { title: '第四章：物质结构元素周期律', desc: '原子结构与元素周期表、元素周期律、化学键' }
        ]
      }
    }
    
    // 高三课程大纲
    else if (grade === '高三') {
      if (subject === '语文') {
        outline = [
          { title: '第一单元：中华传统文化经典研习', desc: '《论语》选读、孟子选读、庄子选读' },
          { title: '第二单元：中国革命传统作品研习', desc: '毛泽东诗词、革命文学作品、红色经典' },
          { title: '第三单元：中国现当代作家作品研习', desc: '鲁迅作品、茅盾作品、巴金作品' },
          { title: '第四单元：外国作家作品研习', desc: '莎士比亚作品、托尔斯泰作品、海明威作品' }
        ]
      } else if (subject === '数学') {
        outline = [
          { title: '第九章：统计', desc: '随机抽样、用样本估计总体、成对数据的统计相关性' },
          { title: '第十章：概率', desc: '随机事件与概率、事件的相互独立性、频率与概率' },
          { title: '第十一章：空间向量与立体几何', desc: '空间向量及其运算、空间向量基本定理、空间向量的应用' },
          { title: '第十二章：直线和圆的方程', desc: '直线的倾斜角与斜率、直线的方程、圆的方程' }
        ]
      } else if (subject === '英语') {
        outline = [
          { title: 'Unit 1: Art', desc: '艺术形式、虚拟语气、艺术欣赏' },
          { title: 'Unit 2: Healthy lifestyle', desc: '健康生活、情态动词、生活方式' },
          { title: 'Unit 3: Environmental protection', desc: '环境保护、非谓语动词、可持续发展' },
          { title: 'Unit 4: Adversity and courage', desc: '逆境与勇气、倒装句、人生哲理' }
        ]
      } else if (subject === '生物') {
        outline = [
          { title: '第一章：走近细胞', desc: '细胞是生命活动的基本单位、细胞的多样性和统一性' },
          { title: '第二章：组成细胞的分子', desc: '细胞中的元素和化合物、细胞中的无机物、细胞中的糖类' },
          { title: '第三章：细胞的基本结构', desc: '细胞膜的结构和功能、细胞器之间的分工合作、细胞核' },
          { title: '第四章：细胞的物质输入和输出', desc: '被动运输、主动运输与胞吞胞吐' }
        ]
      }
    }
    
    this.setData({ outline })
  },
  onLoad() {
    this.loadOutline()
  }
})

