window.BOOK_DATA = {
  "metadata": {
    "title": "计算广告",
    "subtitle": "互联网商业变现的市场与技术",
    "authors": [
      "刘鹏",
      "王超"
    ],
    "language": "中文",
    "edition": "第2版",
    "sourcePdf": "/Users/zhangjiahui/Downloads/计算广告 (刘鹏) (z-library.sk, 1lib.sk, z-lib.sk).pdf",
    "pdfPageCount": 355,
    "chapterCount": 16,
    "appendix": "主要术语及缩写索引",
    "diagnosis": {
      "type": "产品逻辑 + 工程算法 + 市场机制混合型教材",
      "density": "中高",
      "formulaLoad": "整体中等，第10章和第14章高",
      "figureTableCaseLoad": "图表和产品案例较多，适合可视化和表格化",
      "suitableLearners": "商业化产品/运营、广告算法工程师、推荐系统工程师、互联网创业者、计算机相关研究生",
      "recommendedStyle": "先按章节通读，再用公式卡、术语表和 Feynman 复述做二刷。"
    }
  },
  "parts": [
    {
      "id": "part-1",
      "title": "在线广告市场与背景",
      "originalTitle": "第一部分 在线广告市场与背景",
      "chapterIds": [
        "ch01",
        "ch02"
      ],
      "summary": "建立在线广告的商业背景、收入分解和计算广告的核心优化问题。"
    },
    {
      "id": "part-2",
      "title": "在线广告产品逻辑",
      "originalTitle": "第二部分 在线广告产品逻辑",
      "chapterIds": [
        "ch03",
        "ch04",
        "ch05",
        "ch06",
        "ch07",
        "ch08"
      ],
      "summary": "沿广告产品演进顺序解释合约、竞价、程序化、数据与原生广告。"
    },
    {
      "id": "part-3",
      "title": "计算广告关键技术",
      "originalTitle": "第三部分 计算广告关键技术",
      "chapterIds": [
        "ch09",
        "ch10",
        "ch11",
        "ch12",
        "ch13",
        "ch14",
        "ch15",
        "ch16"
      ],
      "summary": "从系统架构、基础算法到 CTR、检索、DSP、反作弊等核心技术。"
    },
    {
      "id": "part-4",
      "title": "附录",
      "originalTitle": "第四部分 附录",
      "chapterIds": [],
      "summary": "主要术语及缩写索引被整理为全站 glossary。"
    }
  ],
  "chapters": [
    {
      "id": "ch01",
      "slug": "chapter-01-online-ad-overview",
      "number": 1,
      "title": "在线广告综述",
      "originalTitle": "第1章 在线广告综述",
      "pageStart": 35,
      "pageEnd": 51,
      "printedPageStart": 3,
      "printedPageEnd": 19,
      "partId": "part-1",
      "summary": "从免费模式、流量/数据/影响力资产和在线广告形态进入全书。",
      "coreProblem": "解释为什么互联网免费产品需要广告，以及在线广告与传统广告的根本差异。",
      "learningGoals": [
        "区分流量、数据、影响力三类资产",
        "理解广告是一项商业活动，不只是推荐算法",
        "建立在线广告主要表现形式的直观图景"
      ],
      "prerequisites": [
        "互联网产品基本概念",
        "对广告主、媒体、用户三方关系有初步认识"
      ],
      "positionInBook": "全书开门章，负责给后续产品和技术讨论搭建商业背景。",
      "difficulty": "基础",
      "estimatedTime": "2-3 小时",
      "sections": [
        {
          "number": "1.1",
          "title": "免费模式与互联网核心资产",
          "printedPage": 4,
          "pdfPage": 36,
          "readingMode": "精读",
          "why": "这是理解后向变现的起点。"
        },
        {
          "number": "1.2",
          "title": "大数据与广告的关系",
          "printedPage": 5,
          "pdfPage": 37,
          "readingMode": "精读",
          "why": "数据为什么能变现，会在后续 DMP、定向、CTR 中反复出现。"
        },
        {
          "number": "1.3",
          "title": "广告的定义与目的",
          "printedPage": 7,
          "pdfPage": 39,
          "readingMode": "精读",
          "why": "明确广告主、媒体和用户利益平衡。"
        },
        {
          "number": "1.4",
          "title": "在线广告表现形式",
          "printedPage": 9,
          "pdfPage": 41,
          "readingMode": "通读",
          "why": "建立 banner、搜索、社交、视频等广告形态感知。"
        },
        {
          "number": "1.5",
          "title": "在线广告简史",
          "printedPage": 15,
          "pdfPage": 47,
          "readingMode": "略读",
          "why": "用于理解产品形态演进，不必背时间线。"
        }
      ],
      "concepts": [
        {
          "id": "concept-免费模式",
          "title": "免费模式",
          "originalLocation": "第1章 1.1 / PDF 36",
          "originalProblem": "免费服务如何获得收入。",
          "intuition": "当商品可以低边际成本传播信息时，前台免费体验和后台商业化可以分离。",
          "formalExpression": "后向变现 = 免费产品获取资产 + 商业产品转化资产",
          "example": "搜索、社交、内容社区提供免费服务，再通过广告变现。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第2章把这种商业化进一步量化为 eCPM。",
          "misconception": "把免费理解为没有商业模式，而不是另一侧付费。",
          "feynmanPrompt": "用一个你常用的免费 App 解释它可能拥有哪三类可变现资产。",
          "source": "原书核心"
        },
        {
          "id": "concept-流量-数据-影响力",
          "title": "流量、数据、影响力",
          "originalLocation": "第1章 1.1 / PDF 36",
          "originalProblem": "广告收入来自哪些可变现资产。",
          "intuition": "流量提供展示机会，数据提升匹配效率，影响力提升说服和信任。",
          "formalExpression": "三类资产共同影响广告效果和价格",
          "example": "新闻 App 有流量，电商 App 有购买数据，头部创作者有影响力。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第7章会专门展开数据加工与交易。",
          "misconception": "只把广告价值看成访问量，忽略数据和影响力。",
          "feynmanPrompt": "分别给出一个流量变现、数据变现、影响力变现的例子。",
          "source": "原书核心"
        },
        {
          "id": "concept-在线广告的三方平衡",
          "title": "在线广告的三方平衡",
          "originalLocation": "第1章 1.3 / PDF 39",
          "originalProblem": "广告系统为什么不能只对广告主或媒体一方最优。",
          "intuition": "可持续广告产品需要同时考虑广告主效果、媒体收益和用户体验。",
          "formalExpression": "广告市场 = 需求方 + 供给方 + 用户注意力",
          "example": "强行塞满广告会短期增收，但会伤害用户和媒体长期价值。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "后续排序、定价、频控和原生广告都围绕这个平衡。",
          "misconception": "认为广告系统只要最大化点击率就足够。",
          "feynmanPrompt": "解释为什么高 CTR 但低用户满意度的广告不一定是好广告。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-ctr",
        "term-roi",
        "term-native-ad"
      ],
      "misconceptions": [
        "把在线广告等同于网页横幅广告。",
        "把数据价值理解为越多越好，而不是能否提升决策。"
      ],
      "examples": [
        "用公众号软文和展示广告对比影响力变现与流量变现。",
        "用搜索广告说明用户意图如何影响广告价值。"
      ],
      "applications": [
        "用公众号软文和展示广告对比影响力变现与流量变现。",
        "用搜索广告说明用户意图如何影响广告价值。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "免费互联网产品背后通常有后向变现体系。",
        "在线广告的本质是商业活动和技术系统的结合。",
        "后续所有算法都要回到三方利益平衡中理解。"
      ],
      "checklist": [
        "我能说清流量、数据、影响力的区别。",
        "我能解释在线广告和传统广告至少两个差异。",
        "我能用三方关系解释为什么广告不能只追求点击。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "用今天的信息流、短视频和内容电商重新观察第1章的广告表现形式，但不要替代原书定义。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "高",
        "caseLevel": "中"
      }
    },
    {
      "id": "ch02",
      "slug": "chapter-02-computational-ad-basics",
      "number": 2,
      "title": "计算广告基础",
      "originalTitle": "第2章 计算广告基础",
      "pageStart": 52,
      "pageEnd": 64,
      "printedPageStart": 20,
      "printedPageEnd": 32,
      "partId": "part-1",
      "summary": "把广告效果、计费方式和 eCPM 统一成计算广告的核心问题。",
      "coreProblem": "回答广告中的计算到底在优化什么，以及常见计费方式如何分配估计责任。",
      "learningGoals": [
        "掌握 eCPM、CTR、点击价值的关系",
        "理解 CPC/CPM/CPA/CPT 的差异",
        "能用约束优化语言描述广告收入问题"
      ],
      "prerequisites": [
        "第1章的三方关系",
        "基础概率和业务指标概念"
      ],
      "positionInBook": "第一部分的关键章，是后续竞价、CTR、DSP 出价的共同底座。",
      "difficulty": "中等",
      "estimatedTime": "3-4 小时",
      "sections": [
        {
          "number": "2.1",
          "title": "广告有效性原理",
          "printedPage": 21,
          "pdfPage": 53,
          "readingMode": "通读",
          "why": "理解广告从曝光到转化的阶段。"
        },
        {
          "number": "2.2",
          "title": "互联网广告的技术特点",
          "printedPage": 23,
          "pdfPage": 55,
          "readingMode": "精读",
          "why": "可衡量、可优化是在线广告区别于线下广告的关键。"
        },
        {
          "number": "2.3",
          "title": "计算广告的核心问题",
          "printedPage": 24,
          "pdfPage": 56,
          "readingMode": "精读",
          "why": "全书技术问题的抽象入口。"
        },
        {
          "number": "2.3.1",
          "title": "广告收入的分解",
          "printedPage": 25,
          "pdfPage": 57,
          "readingMode": "精读",
          "why": "eCPM、CTR、点击价值都在这里建立。"
        },
        {
          "number": "2.3.2",
          "title": "结算方式与 eCPM 估计的关系",
          "printedPage": 26,
          "pdfPage": 58,
          "readingMode": "精读",
          "why": "计费方式背后是供需双方估计责任的切分。"
        },
        {
          "number": "2.4",
          "title": "在线广告相关行业协会",
          "printedPage": 29,
          "pdfPage": 61,
          "readingMode": "略读",
          "why": "了解行业角色即可。"
        }
      ],
      "concepts": [
        {
          "id": "concept-ecpm",
          "title": "eCPM",
          "originalLocation": "第2章 2.3.1 / PDF 58",
          "originalProblem": "如何量化一次广告展示的期望收入。",
          "intuition": "eCPM 把点击概率和点击价值乘在一起，使不同广告候选可比较。",
          "formalExpression": "eCPM=\\mu(a,u,c)\\cdot v(a,u,c)",
          "example": "一个广告 CTR 低但客单价高，仍可能比高 CTR 低价值广告更值得展示。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第5章竞价、第14章 CTR、第15章 DSP 出价都会用它。",
          "misconception": "只按 CTR 排序，忽略点击后的价值。",
          "feynmanPrompt": "不用公式解释为什么 eCPM 比 CTR 更适合广告排序。",
          "source": "原书核心"
        },
        {
          "id": "concept-结算方式",
          "title": "结算方式",
          "originalLocation": "第2章 2.3.2 / PDF 58-60",
          "originalProblem": "不同计费方式为什么会改变市场分工。",
          "intuition": "CPT、CPM、CPC、CPA 并不是名字差异，而是风险和估计责任在媒体与广告主之间的分配。",
          "formalExpression": "计费方式决定谁承担 CTR/CVR 估计风险",
          "example": "CPC 下媒体更关心 CTR，CPA 下转化估计也被推向供给侧或平台。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第5章比较合约广告和竞价广告时会再次出现。",
          "misconception": "以为 CPA 一定更先进，而不看可衡量性与反作弊成本。",
          "feynmanPrompt": "解释 CPC 与 CPM 对媒体侧优化目标的影响。",
          "source": "原书核心"
        },
        {
          "id": "concept-利润优化框架",
          "title": "利润优化框架",
          "originalLocation": "第2章 2.3 / PDF 56-57",
          "originalProblem": "广告系统如何在约束下优化收益。",
          "intuition": "每次展示都有收入和成本，同时还受预算、库存、合约量等约束。",
          "formalExpression": "\\max \\sum_i(r_i-q_i)",
          "example": "合约广告必须满足量，竞价广告要平衡价格、点击率与库存。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第11章在线分配和第15章询价优化都是此框架的具体化。",
          "misconception": "把优化看成单个广告位排序，不考虑全局约束。",
          "feynmanPrompt": "把一次展示的收益、成本和约束各举一个例子。",
          "source": "原书核心"
        }
      ],
      "formulas": [
        "f-ecpm",
        "f-allocation"
      ],
      "terms": [
        "term-ecpm",
        "term-ctr",
        "term-cpc",
        "term-cpm",
        "term-cpa",
        "term-cvr"
      ],
      "misconceptions": [
        "把点击率当成广告收益。",
        "以为计费方式只是合同写法。"
      ],
      "examples": [
        "用两个广告候选比较 CTR 排序和 eCPM 排序的差异。",
        "用外卖广告解释点击价值为什么会变化。"
      ],
      "applications": [
        "用两个广告候选比较 CTR 排序和 eCPM 排序的差异。",
        "用外卖广告解释点击价值为什么会变化。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "eCPM 是贯穿全书的收益语言。",
        "计费方式是市场结构，不只是报价单位。",
        "计算广告问题通常是带约束的收益优化。"
      ],
      "checklist": [
        "我能解释 eCPM = CTR × 点击价值。",
        "我能比较 CPC、CPM、CPA 的风险分配。",
        "我能说出为什么广告排序不能只看点击率。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "可单独补充现代归因和增量实验，但原书本章的核心仍是 eCPM 分解。"
      ],
      "density": {
        "formulaLevel": "中",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch03",
      "slug": "chapter-03-ad-products-overview",
      "number": 3,
      "title": "在线广告产品概览",
      "originalTitle": "第3章 在线广告产品概览",
      "pageStart": 65,
      "pageEnd": 72,
      "printedPageStart": 33,
      "printedPageEnd": 40,
      "partId": "part-2",
      "summary": "从商业产品设计和广告系统接口理解后续产品形态。",
      "coreProblem": "说明广告系统作为商业产品，需要面向广告主、媒体和平台提供哪些接口。",
      "learningGoals": [
        "理解商业产品设计原则",
        "识别广告主层级组织",
        "看懂供需双方接口形态"
      ],
      "prerequisites": [
        "第1-2章的广告市场角色",
        "基础产品/运营概念"
      ],
      "positionInBook": "第二部分开篇，是后续合约、竞价、程序化产品的接口地图。",
      "difficulty": "基础",
      "estimatedTime": "1.5-2 小时",
      "sections": [
        {
          "number": "3.1",
          "title": "商业产品的设计原则",
          "printedPage": 34,
          "pdfPage": 66,
          "readingMode": "精读",
          "why": "广告系统首先是商业产品。"
        },
        {
          "number": "3.2",
          "title": "广告系统的产品接口",
          "printedPage": 35,
          "pdfPage": 67,
          "readingMode": "精读",
          "why": "理解广告主和媒体如何接入系统。"
        },
        {
          "number": "3.2.1",
          "title": "广告主层级组织与投放管理",
          "printedPage": 35,
          "pdfPage": 67,
          "readingMode": "精读",
          "why": "campaign/ad group 等术语会长期出现。"
        },
        {
          "number": "3.2.2",
          "title": "供给方管理接口",
          "printedPage": 38,
          "pdfPage": 70,
          "readingMode": "通读",
          "why": "媒体侧库存与售卖接口基础。"
        },
        {
          "number": "3.2.3",
          "title": "供需之间多种接口形式",
          "printedPage": 39,
          "pdfPage": 71,
          "readingMode": "通读",
          "why": "为程序化交易做铺垫。"
        }
      ],
      "concepts": [
        {
          "id": "concept-商业产品",
          "title": "商业产品",
          "originalLocation": "第3章 3.1 / PDF 66",
          "originalProblem": "广告系统为什么不能只按用户产品思路设计。",
          "intuition": "商业产品直接服务付费客户，需要把目标、预算、投放、报表等业务对象产品化。",
          "formalExpression": "广告产品 = 客户目标 + 资源约束 + 可操作接口",
          "example": "广告主需要设置预算、受众、创意和目标，而不是只上传一张图。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第4-6章的产品形态都是不同商业接口的演化。",
          "misconception": "认为广告后台只是一个发布广告的表单。",
          "feynmanPrompt": "用一条广告计划解释它为什么需要层级结构。",
          "source": "原书核心"
        },
        {
          "id": "concept-广告主层级组织",
          "title": "广告主层级组织",
          "originalLocation": "第3章 3.2.1 / PDF 67",
          "originalProblem": "如何管理复杂投放需求。",
          "intuition": "账户、广告计划、广告组、创意等层级让预算、定向、出价和素材可被分层管理。",
          "formalExpression": "account > campaign > ad group > creative",
          "example": "一个电商平台按大促、品类、人群拆分广告组。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第5章搜索广告和第15章 DSP 都依赖这种组织方式。",
          "misconception": "把层级当成 UI 设计，而不是业务控制结构。",
          "feynmanPrompt": "解释 campaign 和 ad group 各适合承载什么决策。",
          "source": "原书核心"
        },
        {
          "id": "concept-供需接口",
          "title": "供需接口",
          "originalLocation": "第3章 3.2 / PDF 67-71",
          "originalProblem": "广告主和媒体如何形成交易。",
          "intuition": "供给侧提供库存与流量，需求侧表达预算、目标和出价，接口决定交易效率。",
          "formalExpression": "供给接口 + 需求接口 + 交易协议",
          "example": "直接售卖、广告网络、ADX 都是不同接口复杂度的结果。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第6章程序化交易会把接口进一步实时化。",
          "misconception": "只关注广告主后台，忽略媒体库存管理。",
          "feynmanPrompt": "画出一个从广告主到媒体的最小投放链路。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-dsp",
        "term-ssp",
        "term-campaign"
      ],
      "misconceptions": [
        "把广告产品接口看成纯运营表单。",
        "忽略供给侧库存和需求侧目标之间的映射。"
      ],
      "examples": [
        "拆解一个信息流广告后台的账户层级。",
        "对比直接销售和自助投放后台。"
      ],
      "applications": [
        "拆解一个信息流广告后台的账户层级。",
        "对比直接销售和自助投放后台。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "广告系统的界面背后是商业对象模型。",
        "产品接口决定交易效率和市场结构。",
        "理解层级组织能帮助读懂后续平台产品。"
      ],
      "checklist": [
        "我能解释广告计划、广告组、创意的区别。",
        "我能说出供给方接口要管理什么。",
        "我能把广告系统看成商业产品而非普通后台。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "可以补充现代广告平台中的自动化投放和智能创建，但应标为现代延伸。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "高",
        "caseLevel": "中"
      }
    },
    {
      "id": "ch04",
      "slug": "chapter-04-contract-advertising",
      "number": 4,
      "title": "合约广告",
      "originalTitle": "第4章 合约广告",
      "pageStart": 73,
      "pageEnd": 84,
      "printedPageStart": 41,
      "printedPageEnd": 52,
      "partId": "part-2",
      "summary": "解释广告位合约、受众定向和展示量合约的产品逻辑。",
      "coreProblem": "回答在非实时竞价之前，媒体和广告主如何通过合约售卖广告资源。",
      "learningGoals": [
        "区分广告位合约和展示量合约",
        "理解受众定向在合约广告中的作用",
        "认识流量预测、流量塑形和在线分配"
      ],
      "prerequisites": [
        "第3章广告产品接口",
        "基本广告库存概念"
      ],
      "positionInBook": "从产品逻辑进入带量约束的广告分配，为第11章核心技术做铺垫。",
      "difficulty": "中等",
      "estimatedTime": "2-3 小时",
      "sections": [
        {
          "number": "4.1",
          "title": "广告位合约",
          "printedPage": 42,
          "pdfPage": 74,
          "readingMode": "通读",
          "why": "理解传统合约售卖形式。"
        },
        {
          "number": "4.2",
          "title": "受众定向",
          "printedPage": 43,
          "pdfPage": 75,
          "readingMode": "精读",
          "why": "定向思想会在第12章深入展开。"
        },
        {
          "number": "4.2.1",
          "title": "受众定向方法概览",
          "printedPage": 43,
          "pdfPage": 75,
          "readingMode": "精读",
          "why": "分类框架很重要。"
        },
        {
          "number": "4.2.2",
          "title": "受众定向标签体系",
          "printedPage": 46,
          "pdfPage": 78,
          "readingMode": "精读",
          "why": "DMP 与标签体系的前置知识。"
        },
        {
          "number": "4.2.3",
          "title": "标签体系的设计思路",
          "printedPage": 47,
          "pdfPage": 79,
          "readingMode": "通读",
          "why": "理解标签设计权衡。"
        },
        {
          "number": "4.3",
          "title": "展示量合约",
          "printedPage": 48,
          "pdfPage": 80,
          "readingMode": "精读",
          "why": "本章核心产品形态。"
        },
        {
          "number": "4.3.1",
          "title": "流量预测",
          "printedPage": 49,
          "pdfPage": 81,
          "readingMode": "精读",
          "why": "第11章技术依赖。"
        },
        {
          "number": "4.3.2",
          "title": "流量塑形",
          "printedPage": 50,
          "pdfPage": 82,
          "readingMode": "通读",
          "why": "理解库存管理策略。"
        },
        {
          "number": "4.3.3",
          "title": "在线分配",
          "printedPage": 50,
          "pdfPage": 82,
          "readingMode": "精读",
          "why": "第11章会展开算法。"
        },
        {
          "number": "4.3.4",
          "title": "产品案例",
          "printedPage": 51,
          "pdfPage": 83,
          "readingMode": "略读",
          "why": "用于建立产品感。"
        }
      ],
      "concepts": [
        {
          "id": "concept-广告位合约",
          "title": "广告位合约",
          "originalLocation": "第4章 4.1 / PDF 74",
          "originalProblem": "如何直接售卖一个位置或时间段。",
          "intuition": "广告主购买确定广告位或时间资源，媒体承诺展示位置。",
          "formalExpression": "CPT 常见于广告位合约",
          "example": "首页顶部 banner 包天售卖。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第11章讨论混合排期系统。",
          "misconception": "以为合约广告一定没有技术问题。",
          "feynmanPrompt": "解释为什么 CPT 广告不天然需要个性化排序。",
          "source": "原书核心"
        },
        {
          "id": "concept-展示量合约",
          "title": "展示量合约",
          "originalLocation": "第4章 4.3 / PDF 80",
          "originalProblem": "如何售卖指定受众上的一定展示量。",
          "intuition": "广告主购买特定受众和数量，系统必须边投放边保证量。",
          "formalExpression": "GD = audience + impression guarantee + pacing",
          "example": "某汽车广告主购买一线城市男性用户 1000 万展示。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第11章在线分配是其技术核心。",
          "misconception": "只看定向，不看是否能按时完成合约量。",
          "feynmanPrompt": "用库存约束解释展示量合约比广告位合约复杂在哪里。",
          "source": "原书核心"
        },
        {
          "id": "concept-受众定向标签体系",
          "title": "受众定向标签体系",
          "originalLocation": "第4章 4.2.2 / PDF 78",
          "originalProblem": "如何把用户描述成可投放的商业对象。",
          "intuition": "标签把复杂用户行为和属性压缩成广告系统可使用的条件。",
          "formalExpression": "用户 -> 标签 -> 可购买受众",
          "example": "汽车兴趣、母婴人群、地域、设备等都可形成标签。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第12章会讨论上下文、主题、行为和人口属性预测。",
          "misconception": "认为标签越细越好，忽略覆盖率和准确性。",
          "feynmanPrompt": "说出一个标签体系设计时必须权衡的因素。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-gd",
        "term-audience-targeting",
        "term-online-allocation"
      ],
      "misconceptions": [
        "把合约广告看成落后的简单广告。",
        "把标签定向看成越细越精确。"
      ],
      "examples": [
        "用一个视频网站首页包天广告对比一个定向 CPM 合约。",
        "设计一个健身 App 的受众标签。"
      ],
      "applications": [
        "用一个视频网站首页包天广告对比一个定向 CPM 合约。",
        "设计一个健身 App 的受众标签。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "合约广告的难点从卖位置转向卖人群和卖数量。",
        "受众定向让展示量合约比广告位合约更有效也更复杂。",
        "在线分配是合约广告技术核心。"
      ],
      "checklist": [
        "我能区分 CPT 广告位合约和 CPM 展示量合约。",
        "我能解释为什么展示量合约需要流量预测。",
        "我能说出标签体系的一项设计风险。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充零售媒体和保量/保 ROI 的混合合约产品。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "中",
        "caseLevel": "中"
      }
    },
    {
      "id": "ch05",
      "slug": "chapter-05-search-and-auction-ads",
      "number": 5,
      "title": "搜索广告与竞价广告",
      "originalTitle": "第5章 搜索广告与竞价广告",
      "pageStart": 85,
      "pageEnd": 109,
      "printedPageStart": 53,
      "printedPageEnd": 77,
      "partId": "part-2",
      "summary": "从搜索广告进入位置拍卖、机制设计和竞价广告网络。",
      "coreProblem": "解释为什么广告从固定合约走向按效果、按拍卖自动分配。",
      "learningGoals": [
        "理解搜索广告产品形态",
        "掌握位置拍卖与 GSP 的直觉",
        "比较竞价广告和合约广告"
      ],
      "prerequisites": [
        "第2章 eCPM 与计费方式",
        "第3章广告主层级组织"
      ],
      "positionInBook": "第二部分的核心章之一，直接连接第13章竞价广告技术。",
      "difficulty": "中等偏高",
      "estimatedTime": "4-5 小时",
      "sections": [
        {
          "number": "5.1",
          "title": "搜索广告",
          "printedPage": 55,
          "pdfPage": 87,
          "readingMode": "精读",
          "why": "搜索广告是竞价广告的代表。"
        },
        {
          "number": "5.1.1",
          "title": "搜索广告产品形态",
          "printedPage": 55,
          "pdfPage": 87,
          "readingMode": "精读",
          "why": "理解 query、关键词、广告位。"
        },
        {
          "number": "5.1.2",
          "title": "搜索广告产品新形式",
          "printedPage": 57,
          "pdfPage": 89,
          "readingMode": "通读",
          "why": "建立产品演进视角。"
        },
        {
          "number": "5.1.3",
          "title": "搜索广告产品策略",
          "printedPage": 60,
          "pdfPage": 92,
          "readingMode": "精读",
          "why": "广告放置和策略指标很关键。"
        },
        {
          "number": "5.1.4",
          "title": "产品案例",
          "printedPage": 62,
          "pdfPage": 94,
          "readingMode": "略读",
          "why": "用于感知实际系统。"
        },
        {
          "number": "5.2",
          "title": "位置拍卖与机制设计",
          "printedPage": 64,
          "pdfPage": 96,
          "readingMode": "精读",
          "why": "本章最重要的理论段落。"
        },
        {
          "number": "5.2.1",
          "title": "市场保留价",
          "printedPage": 65,
          "pdfPage": 97,
          "readingMode": "精读",
          "why": "影响平台收益与市场质量。"
        },
        {
          "number": "5.2.2",
          "title": "定价问题",
          "printedPage": 66,
          "pdfPage": 98,
          "readingMode": "精读",
          "why": "理解 GSP、VCG、第二高价。"
        },
        {
          "number": "5.2.3",
          "title": "价格挤压",
          "printedPage": 68,
          "pdfPage": 100,
          "readingMode": "通读",
          "why": "理解拍卖市场风险。"
        },
        {
          "number": "5.2.4",
          "title": "Myerson 最优拍卖",
          "printedPage": 69,
          "pdfPage": 101,
          "readingMode": "略读",
          "why": "知道理论位置即可。"
        },
        {
          "number": "5.2.5",
          "title": "定价结果示例",
          "printedPage": 69,
          "pdfPage": 101,
          "readingMode": "通读",
          "why": "用例子校准定价直觉。"
        },
        {
          "number": "5.3",
          "title": "竞价广告网络",
          "printedPage": 70,
          "pdfPage": 102,
          "readingMode": "精读",
          "why": "展示广告竞价化的重要阶段。"
        },
        {
          "number": "5.4",
          "title": "竞价广告需求方产品",
          "printedPage": 74,
          "pdfPage": 106,
          "readingMode": "通读",
          "why": "为 DSP 做铺垫。"
        },
        {
          "number": "5.5",
          "title": "竞价广告与合约广告的比较",
          "printedPage": 77,
          "pdfPage": 109,
          "readingMode": "精读",
          "why": "建立产品谱系。"
        }
      ],
      "concepts": [
        {
          "id": "concept-搜索广告",
          "title": "搜索广告",
          "originalLocation": "第5章 5.1 / PDF 87",
          "originalProblem": "如何把用户主动意图转化为广告机会。",
          "intuition": "搜索 query 表达明确需求，广告系统可以围绕关键词、相关性和价格做匹配。",
          "formalExpression": "query -> ads retrieval -> ranking -> pricing",
          "example": "搜索“考研培训”时出现的付费搜索结果。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章会展开搜索广告系统和广告检索。",
          "misconception": "把搜索广告理解成普通展示广告，只是位置不同。",
          "feynmanPrompt": "解释为什么搜索广告的意图信号通常更强。",
          "source": "原书核心"
        },
        {
          "id": "concept-位置拍卖",
          "title": "位置拍卖",
          "originalLocation": "第5章 5.2 / PDF 96",
          "originalProblem": "多个广告主竞争多个展示位置时如何分配和定价。",
          "intuition": "位置不同带来的点击率不同，拍卖机制决定谁排在前面以及付多少钱。",
          "formalExpression": "GSP、VCG、MRP 都服务于位置拍卖设计",
          "example": "搜索结果页上方多个广告位的排序和价格。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章计价算法与广告放置会深入。",
          "misconception": "以为出价最高者总是拿最优位置且付自己的出价。",
          "feynmanPrompt": "用两个广告位和三个广告主讲一遍第二高价直觉。",
          "source": "原书核心"
        },
        {
          "id": "concept-竞价广告网络",
          "title": "竞价广告网络",
          "originalLocation": "第5章 5.3 / PDF 102",
          "originalProblem": "展示广告如何从合约走向按效果竞价。",
          "intuition": "广告网络汇聚流量和广告主需求，使用竞价和 eCPM 排序提高资源效率。",
          "formalExpression": "ADN = inventory aggregation + targeting + auction",
          "example": "长尾网站把剩余流量接入广告网络。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章会讨论广告网络的检索和排序技术。",
          "misconception": "认为竞价广告只适用于搜索，不适用于展示流量。",
          "feynmanPrompt": "说明广告网络如何解决长尾媒体变现问题。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-gsp",
        "term-mrp",
        "term-vcg",
        "term-adn"
      ],
      "misconceptions": [
        "把竞价广告理解为价高者得。",
        "忽略位置、质量和点击率对排序的影响。"
      ],
      "examples": [
        "用搜索关键词广告解释 query、bid term、ad placement。",
        "用二手车广告网络解释长尾流量变现。"
      ],
      "applications": [
        "用搜索关键词广告解释 query、bid term、ad placement。",
        "用二手车广告网络解释长尾流量变现。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "搜索广告是理解竞价广告的最好入口。",
        "拍卖机制设计决定平台收益、广告主激励和市场稳定。",
        "竞价广告和合约广告的差异在于交易方式和风险分配。"
      ],
      "checklist": [
        "我能解释 GSP 的基本直觉。",
        "我能说出市场保留价的作用。",
        "我能比较合约广告和竞价广告的适用场景。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充自动出价、智能广告系列和零售搜索广告。"
      ],
      "density": {
        "formulaLevel": "中",
        "visualLevel": "高",
        "caseLevel": "高"
      }
    },
    {
      "id": "ch06",
      "slug": "chapter-06-programmatic-trading-ads",
      "number": 6,
      "title": "程序化交易广告",
      "originalTitle": "第6章 程序化交易广告",
      "pageStart": 110,
      "pageEnd": 130,
      "printedPageStart": 78,
      "printedPageEnd": 98,
      "partId": "part-2",
      "summary": "解释 RTB、优选、PMP、ADX、DSP、SSP 等程序化交易产品。",
      "coreProblem": "回答广告交易如何从批量售卖走向每次展示的实时自动交易。",
      "learningGoals": [
        "理解程序化交易谱系",
        "区分 ADX、DSP、SSP",
        "认识重定向、新客推荐和 Header Bidding"
      ],
      "prerequisites": [
        "第5章竞价广告",
        "第3章供需接口"
      ],
      "positionInBook": "第二部分的关键平台章，直接通往第15章程序化交易核心技术。",
      "difficulty": "中等",
      "estimatedTime": "3-4 小时",
      "sections": [
        {
          "number": "6.1",
          "title": "实时竞价",
          "printedPage": 79,
          "pdfPage": 111,
          "readingMode": "精读",
          "why": "RTB 是程序化交易的核心形式。"
        },
        {
          "number": "6.2",
          "title": "其他程序化交易方式",
          "printedPage": 82,
          "pdfPage": 114,
          "readingMode": "精读",
          "why": "理解开放竞价之外的交易谱系。"
        },
        {
          "number": "6.2.1",
          "title": "优选",
          "printedPage": 82,
          "pdfPage": 114,
          "readingMode": "通读",
          "why": "知道与 RTB 的关系。"
        },
        {
          "number": "6.2.2",
          "title": "私有市场",
          "printedPage": 83,
          "pdfPage": 115,
          "readingMode": "通读",
          "why": "理解 PMP 的位置。"
        },
        {
          "number": "6.2.3",
          "title": "程序化直投",
          "printedPage": 84,
          "pdfPage": 116,
          "readingMode": "通读",
          "why": "连接合约和程序化。"
        },
        {
          "number": "6.2.4",
          "title": "广告交易方式谱系",
          "printedPage": 84,
          "pdfPage": 116,
          "readingMode": "精读",
          "why": "建议做成对比图。"
        },
        {
          "number": "6.3",
          "title": "广告交易平台",
          "printedPage": 85,
          "pdfPage": 117,
          "readingMode": "精读",
          "why": "ADX 是交易枢纽。"
        },
        {
          "number": "6.4",
          "title": "需求方平台",
          "printedPage": 87,
          "pdfPage": 119,
          "readingMode": "精读",
          "why": "DSP 是需求侧算法与出价核心。"
        },
        {
          "number": "6.5",
          "title": "供给方平台",
          "printedPage": 93,
          "pdfPage": 125,
          "readingMode": "精读",
          "why": "SSP 管理媒体收益和交易接入。"
        }
      ],
      "concepts": [
        {
          "id": "concept-rtb",
          "title": "RTB",
          "originalLocation": "第6章 6.1 / PDF 111",
          "originalProblem": "如何对每次展示实时完成询价、竞价和投放。",
          "intuition": "当用户请求广告位时，交易平台把机会广播给需求方，需求方实时出价，胜出者展示广告。",
          "formalExpression": "impression request -> bid request -> bid response -> auction -> ad serving",
          "example": "用户打开 App 信息流的一瞬间，多个 DSP 可能同时竞价。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章会讨论 cookie 映射、询价优化和 DSP 出价。",
          "misconception": "把 RTB 当成广告主手动实时出价。",
          "feynmanPrompt": "用 5 个步骤讲清一次 RTB 交易。",
          "source": "原书核心"
        },
        {
          "id": "concept-dsp-ssp-adx",
          "title": "DSP/SSP/ADX",
          "originalLocation": "第6章 6.3-6.5 / PDF 117-125",
          "originalProblem": "程序化市场为什么需要分工平台。",
          "intuition": "ADX 组织交易，DSP 代表需求方做决策，SSP 代表媒体侧管理库存和收益。",
          "formalExpression": "Demand -> DSP -> ADX -> SSP -> Supply",
          "example": "品牌广告主通过 DSP 购买多个媒体的目标人群。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章分别分析 ADX、DSP、SSP 技术挑战。",
          "misconception": "把这些平台看成同一种广告投放后台。",
          "feynmanPrompt": "不用缩写，解释三个平台各代表谁的利益。",
          "source": "原书核心"
        },
        {
          "id": "concept-重定向与新客推荐",
          "title": "重定向与新客推荐",
          "originalLocation": "第6章 6.4 / PDF 121",
          "originalProblem": "需求方如何利用数据提高投放效果。",
          "intuition": "重定向面向已表现兴趣的人，新客推荐寻找与已有用户相似的潜在用户。",
          "formalExpression": "retargeting vs look-alike",
          "example": "电商对浏览过商品未购买的人投广告，对相似用户做人群扩展。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章会把它转化为 DSP 的定制化标签和建模问题。",
          "misconception": "把重定向和新客推荐混为一谈。",
          "feynmanPrompt": "举一个重定向和一个 look-alike 的业务例子。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-rtb",
        "term-adx",
        "term-dsp",
        "term-ssp",
        "term-pmp"
      ],
      "misconceptions": [
        "把程序化交易等同于 RTB。",
        "把平台缩写当成术语背诵，而不看利益方。"
      ],
      "examples": [
        "用一次 App 开屏广告请求模拟 RTB 流程。",
        "用电商浏览记录解释重定向。"
      ],
      "applications": [
        "用一次 App 开屏广告请求模拟 RTB 流程。",
        "用电商浏览记录解释重定向。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "程序化交易的核心是把展示机会实时市场化。",
        "DSP、SSP、ADX 分别服务不同市场角色。",
        "交易方式谱系连接合约、优选、PMP、RTB。"
      ],
      "checklist": [
        "我能画出一次 RTB 的交易链路。",
        "我能区分 DSP、SSP、ADX。",
        "我能说明重定向和新客推荐的差异。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充浏览器隐私变化、服务端竞价和零售媒体网络。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "高",
        "caseLevel": "高"
      }
    },
    {
      "id": "ch07",
      "slug": "chapter-07-data-processing-and-trading",
      "number": 7,
      "title": "数据加工与交易",
      "originalTitle": "第7章 数据加工与交易",
      "pageStart": 131,
      "pageEnd": 146,
      "printedPageStart": 99,
      "printedPageEnd": 114,
      "partId": "part-2",
      "summary": "解释有价值的数据来源、DMP、数据交易、隐私保护和数据安全。",
      "coreProblem": "回答广告市场如何把用户行为和属性数据加工成可交易、可使用的商业资产。",
      "learningGoals": [
        "识别第一方、第二方、第三方数据",
        "理解 DMP 的产品位置",
        "认识隐私保护和数据安全约束"
      ],
      "prerequisites": [
        "第1章数据资产",
        "第4章受众定向"
      ],
      "positionInBook": "连接产品逻辑与定向技术，是第12章和第15章的数据前提。",
      "difficulty": "中等",
      "estimatedTime": "2.5-3.5 小时",
      "sections": [
        {
          "number": "7.1",
          "title": "有价值的数据来源",
          "printedPage": 100,
          "pdfPage": 132,
          "readingMode": "精读",
          "why": "数据价值来自可提升广告决策。"
        },
        {
          "number": "7.2",
          "title": "数据管理平台",
          "printedPage": 102,
          "pdfPage": 134,
          "readingMode": "精读",
          "why": "DMP 是全章核心产品。"
        },
        {
          "number": "7.2.1",
          "title": "三方数据划分",
          "printedPage": 102,
          "pdfPage": 134,
          "readingMode": "精读",
          "why": "第一方、第二方、第三方必须分清。"
        },
        {
          "number": "7.2.2",
          "title": "第一方数据管理平台",
          "printedPage": 102,
          "pdfPage": 134,
          "readingMode": "精读",
          "why": "广告主和媒体自有数据的使用。"
        },
        {
          "number": "7.2.3",
          "title": "第三方数据管理平台",
          "printedPage": 103,
          "pdfPage": 135,
          "readingMode": "通读",
          "why": "理解数据交易生态。"
        },
        {
          "number": "7.2.4",
          "title": "产品案例",
          "printedPage": 104,
          "pdfPage": 136,
          "readingMode": "略读",
          "why": "看案例即可。"
        },
        {
          "number": "7.3",
          "title": "数据交易的基本过程",
          "printedPage": 107,
          "pdfPage": 139,
          "readingMode": "通读",
          "why": "了解交易链路。"
        },
        {
          "number": "7.4",
          "title": "隐私保护和数据安全",
          "printedPage": 109,
          "pdfPage": 141,
          "readingMode": "精读",
          "why": "现代广告技术中更重要。"
        }
      ],
      "concepts": [
        {
          "id": "concept-三方数据",
          "title": "三方数据",
          "originalLocation": "第7章 7.2.1 / PDF 134",
          "originalProblem": "不同来源的数据为什么权利、质量和用途不同。",
          "intuition": "第一方数据来自自有业务，第二方通常来自合作方，第三方来自外部数据提供者。",
          "formalExpression": "first-party / second-party / third-party data",
          "example": "电商自有购买记录是第一方数据，合作媒体曝光数据可能是第二方数据。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章 DSP 会同时使用多方数据做出价。",
          "misconception": "把所有外部数据都当成同质数据。",
          "feynmanPrompt": "为一个旅游 App 列出三类数据来源。",
          "source": "原书核心"
        },
        {
          "id": "concept-dmp",
          "title": "DMP",
          "originalLocation": "第7章 7.2 / PDF 134",
          "originalProblem": "如何管理和使用受众数据。",
          "intuition": "DMP 把用户标识、标签、行为和人群包组织起来，供定向、分析和交易使用。",
          "formalExpression": "identity + profile + segment + activation",
          "example": "广告主把 CRM 用户导入 DMP，再做人群扩展投放。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第12章人口属性预测和第15章 DSP 标签依赖此能力。",
          "misconception": "把 DMP 当成普通数据库，而不看激活场景。",
          "feynmanPrompt": "解释 DMP 和广告投放系统的边界。",
          "source": "原书核心"
        },
        {
          "id": "concept-隐私保护与数据安全",
          "title": "隐私保护与数据安全",
          "originalLocation": "第7章 7.4 / PDF 141",
          "originalProblem": "广告数据为什么不能只从效果角度使用。",
          "intuition": "用户标识、行为数据和交易链路都存在隐私与安全风险，产品设计必须受约束。",
          "formalExpression": "数据可用性与隐私风险之间的权衡",
          "example": "第三方数据在程序化交易中被调用，需要控制泄露和滥用。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第16章还会讨论广告安全、去匿名化和隐私保护。",
          "misconception": "认为数据越开放越能提高效果。",
          "feynmanPrompt": "说出一个广告数据交易中的安全风险。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-dmp",
        "term-idf",
        "term-pii"
      ],
      "misconceptions": [
        "把数据管理平台理解成报表平台。",
        "忽略数据来源和授权差异。"
      ],
      "examples": [
        "用电商、资讯媒体和数据公司三方解释数据交易。",
        "设计一个高价值但高风险的广告数据标签。"
      ],
      "applications": [
        "用电商、资讯媒体和数据公司三方解释数据交易。",
        "设计一个高价值但高风险的广告数据标签。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "广告数据的价值来自提高决策，而不是简单堆积。",
        "DMP 是把数据转化为受众和标签的关键产品。",
        "隐私与安全是数据交易的硬约束。"
      ],
      "checklist": [
        "我能区分第一方、第二方、第三方数据。",
        "我能解释 DMP 管理什么。",
        "我能说出一个数据交易的隐私风险。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充隐私计算、数据洁净室、设备标识限制等主题，但应独立阅读。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "中",
        "caseLevel": "中"
      }
    },
    {
      "id": "ch08",
      "slug": "chapter-08-feed-and-native-ads",
      "number": 8,
      "title": "信息流与原生广告",
      "originalTitle": "第8章 信息流与原生广告",
      "pageStart": 147,
      "pageEnd": 168,
      "printedPageStart": 115,
      "printedPageEnd": 136,
      "partId": "part-2",
      "summary": "解释移动广告、信息流广告、原生广告平台和程序化交易的结合。",
      "coreProblem": "回答移动和内容场景如何改变广告创意、展示和用户体验。",
      "learningGoals": [
        "理解信息流广告的定义和关键",
        "区分表现原生与场景原生",
        "认识原生广告与程序化交易的关系"
      ],
      "prerequisites": [
        "第1章在线广告形式",
        "第6章程序化交易"
      ],
      "positionInBook": "第二部分收束章，把广告形态从搜索/展示推向移动内容场景。",
      "difficulty": "中等",
      "estimatedTime": "3 小时",
      "sections": [
        {
          "number": "8.1",
          "title": "移动广告的现状与挑战",
          "printedPage": 116,
          "pdfPage": 148,
          "readingMode": "通读",
          "why": "理解移动场景变化。"
        },
        {
          "number": "8.2",
          "title": "信息流广告",
          "printedPage": 121,
          "pdfPage": 153,
          "readingMode": "精读",
          "why": "本章核心。"
        },
        {
          "number": "8.2.1",
          "title": "信息流广告的定义",
          "printedPage": 121,
          "pdfPage": 153,
          "readingMode": "精读",
          "why": "明确定义。"
        },
        {
          "number": "8.2.2",
          "title": "信息流广告产品关键",
          "printedPage": 123,
          "pdfPage": 155,
          "readingMode": "精读",
          "why": "与用户体验强相关。"
        },
        {
          "number": "8.3",
          "title": "其他原生广告相关产品",
          "printedPage": 124,
          "pdfPage": 156,
          "readingMode": "通读",
          "why": "了解产品谱系。"
        },
        {
          "number": "8.4",
          "title": "原生广告平台",
          "printedPage": 126,
          "pdfPage": 158,
          "readingMode": "精读",
          "why": "表现原生、场景原生是关键对比。"
        },
        {
          "number": "8.5",
          "title": "原生广告与程序化交易",
          "printedPage": 134,
          "pdfPage": 166,
          "readingMode": "精读",
          "why": "连接第6章和第15章。"
        }
      ],
      "concepts": [
        {
          "id": "concept-信息流广告",
          "title": "信息流广告",
          "originalLocation": "第8章 8.2 / PDF 153",
          "originalProblem": "广告如何进入内容消费流而不破坏场景。",
          "intuition": "信息流广告嵌入内容流，样式和交互更接近原生内容，但仍服务广告目标。",
          "formalExpression": "feed context + native creative + ranking",
          "example": "资讯 App 的推荐流中穿插广告卡片。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第14章 CTR 和第16章创意优化都会影响信息流效果。",
          "misconception": "以为信息流广告只是换了样式的 banner。",
          "feynmanPrompt": "解释信息流广告为什么特别依赖内容场景。",
          "source": "原书核心"
        },
        {
          "id": "concept-表现原生与场景原生",
          "title": "表现原生与场景原生",
          "originalLocation": "第8章 8.4 / PDF 158",
          "originalProblem": "原生广告到底原生在哪里。",
          "intuition": "表现原生关注视觉形式融入，场景原生更强调广告诉求与使用场景匹配。",
          "formalExpression": "native = form fit + context fit",
          "example": "旅游攻略中的酒店推荐比普通横幅更接近场景原生。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第16章创意优化会讨论如何把推荐原因表达在创意中。",
          "misconception": "把样式像内容就当成真正原生。",
          "feynmanPrompt": "给一个表现原生但不场景原生的例子。",
          "source": "原书核心"
        },
        {
          "id": "concept-原生广告与程序化交易",
          "title": "原生广告与程序化交易",
          "originalLocation": "第8章 8.5 / PDF 166",
          "originalProblem": "原生广告如何进入自动化交易。",
          "intuition": "当原生广告以标准化素材和接口进入交易系统，就能结合实时竞价和定向能力。",
          "formalExpression": "native assets + programmatic transaction",
          "example": "广告主提交标题、图片、落地页等素材，由平台在信息流中组合展示。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章 DSP 出价和第16章创意优化会继续使用。",
          "misconception": "认为原生广告无法规模化交易。",
          "feynmanPrompt": "解释为什么原生广告需要素材结构化。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-native-ad",
        "term-rtb",
        "term-social-ad"
      ],
      "misconceptions": [
        "把原生广告等同于软文。",
        "只看素材样式，不看场景意图。"
      ],
      "examples": [
        "拆解短视频信息流中的广告卡片。",
        "用本地生活广告解释场景原生。"
      ],
      "applications": [
        "拆解短视频信息流中的广告卡片。",
        "用本地生活广告解释场景原生。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "信息流广告的关键是内容场景与广告目标的平衡。",
        "原生不只是样式，更是场景匹配。",
        "原生广告程序化需要素材和接口标准化。"
      ],
      "checklist": [
        "我能区分信息流广告和普通展示广告。",
        "我能解释表现原生与场景原生。",
        "我能说出原生广告程序化的一个难点。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充短视频广告、创作者广告和生成式创意，但不要混入原书定义。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "高",
        "caseLevel": "中"
      }
    },
    {
      "id": "ch09",
      "slug": "chapter-09-ad-tech-overview",
      "number": 9,
      "title": "计算广告技术概览",
      "originalTitle": "第9章 计算广告技术概览",
      "pageStart": 169,
      "pageEnd": 185,
      "printedPageStart": 137,
      "printedPageEnd": 153,
      "partId": "part-3",
      "summary": "从个性化系统、优化目标、系统架构和开源工具看广告技术全貌。",
      "coreProblem": "回答广告系统在工程上由哪些模块组成，以及不同广告产品优化什么。",
      "learningGoals": [
        "掌握广告系统的总体架构",
        "理解投放引擎、数据高速公路、离线/在线处理",
        "知道常见开源工具在系统中的位置"
      ],
      "prerequisites": [
        "第二部分产品逻辑",
        "基本后端系统概念"
      ],
      "positionInBook": "第三部分总览章，把前半本书的产品逻辑翻译成系统架构。",
      "difficulty": "中等",
      "estimatedTime": "3 小时",
      "sections": [
        {
          "number": "9.1",
          "title": "个性化系统框架",
          "printedPage": 138,
          "pdfPage": 170,
          "readingMode": "精读",
          "why": "广告系统是典型个性化系统。"
        },
        {
          "number": "9.2",
          "title": "各类广告系统优化目标",
          "printedPage": 139,
          "pdfPage": 171,
          "readingMode": "精读",
          "why": "不同产品目标不同。"
        },
        {
          "number": "9.3",
          "title": "计算广告系统架构",
          "printedPage": 140,
          "pdfPage": 172,
          "readingMode": "精读",
          "why": "全章核心图谱。"
        },
        {
          "number": "9.3.1",
          "title": "广告投放引擎",
          "printedPage": 142,
          "pdfPage": 174,
          "readingMode": "精读",
          "why": "在线决策核心。"
        },
        {
          "number": "9.3.2",
          "title": "数据高速公路",
          "printedPage": 143,
          "pdfPage": 175,
          "readingMode": "通读",
          "why": "理解日志和实时数据流。"
        },
        {
          "number": "9.3.3",
          "title": "离线数据处理",
          "printedPage": 143,
          "pdfPage": 175,
          "readingMode": "通读",
          "why": "模型与特征生产。"
        },
        {
          "number": "9.3.4",
          "title": "在线数据处理",
          "printedPage": 144,
          "pdfPage": 176,
          "readingMode": "通读",
          "why": "实时反馈与缓存。"
        },
        {
          "number": "9.4",
          "title": "计算广告系统主要技术",
          "printedPage": 144,
          "pdfPage": 176,
          "readingMode": "精读",
          "why": "建立技术地图。"
        },
        {
          "number": "9.5",
          "title": "用开源工具搭建计算广告系统",
          "printedPage": 146,
          "pdfPage": 178,
          "readingMode": "略读",
          "why": "工具可能过时，理解角色即可。"
        }
      ],
      "concepts": [
        {
          "id": "concept-个性化系统框架",
          "title": "个性化系统框架",
          "originalLocation": "第9章 9.1 / PDF 170",
          "originalProblem": "广告系统如何把用户、内容和目标连接起来。",
          "intuition": "广告、搜索、推荐都可被看成候选生成、排序和反馈优化的个性化系统。",
          "formalExpression": "candidate retrieval + ranking + feedback loop",
          "example": "广告先检索候选，再按 eCPM 排序，最后记录曝光和点击反馈。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章广告检索和第14章 CTR 都在此框架内。",
          "misconception": "把广告系统看成单一模型，而不是多模块闭环。",
          "feynmanPrompt": "画出广告系统从请求到反馈的闭环。",
          "source": "原书核心"
        },
        {
          "id": "concept-投放引擎",
          "title": "投放引擎",
          "originalLocation": "第9章 9.3.1 / PDF 174",
          "originalProblem": "在线请求到来时系统如何实时做决策。",
          "intuition": "投放引擎负责候选、过滤、排序、定价和返回广告，是低延迟在线核心。",
          "formalExpression": "request -> match -> rank -> price -> serve",
          "example": "用户刷新页面时，投放引擎必须在毫秒级返回广告。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章和第15章都围绕投放引擎展开技术细节。",
          "misconception": "只关注离线模型，不关注在线延迟和可用性。",
          "feynmanPrompt": "解释投放引擎为什么要和离线模型分工。",
          "source": "原书核心"
        },
        {
          "id": "concept-数据高速公路",
          "title": "数据高速公路",
          "originalLocation": "第9章 9.3.2 / PDF 175",
          "originalProblem": "广告系统如何把线上行为变成可学习数据。",
          "intuition": "曝光、点击、转化等日志要被稳定采集、传输和处理，才能支持报表、特征和模型。",
          "formalExpression": "logs -> stream/batch processing -> features/models",
          "example": "点击日志进入流系统，更新实时特征或第二天训练数据。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第14章动态特征和第16章实验框架都依赖它。",
          "misconception": "以为模型训练只需要静态表，不需要完整数据链路。",
          "feynmanPrompt": "讲清一次点击日志如何影响下一次广告排序。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-ir",
        "term-bt",
        "term-stream-computing"
      ],
      "misconceptions": [
        "把技术概览当工具列表背诵。",
        "忽略实时系统约束。"
      ],
      "examples": [
        "把 Nginx、Kafka/Flume、Hadoop/Spark、Redis 分别放进广告系统图。",
        "用一次曝光日志说明数据闭环。"
      ],
      "applications": [
        "把 Nginx、Kafka/Flume、Hadoop/Spark、Redis 分别放进广告系统图。",
        "用一次曝光日志说明数据闭环。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "第三部分的所有算法都需要落在系统架构中理解。",
        "广告投放引擎是在线决策核心。",
        "数据链路决定模型、报表和实验能否闭环。"
      ],
      "checklist": [
        "我能画出计算广告系统主要模块。",
        "我能解释投放引擎和离线处理的分工。",
        "我能说出至少三个开源工具在架构中的角色。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充云原生、实时特征平台和向量检索，但本章工具列表应按原书理解。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch10",
      "slug": "chapter-10-foundations",
      "number": 10,
      "title": "基础知识准备",
      "originalTitle": "第10章 基础知识准备",
      "pageStart": 186,
      "pageEnd": 212,
      "printedPageStart": 154,
      "printedPageEnd": 180,
      "partId": "part-3",
      "summary": "集中补齐信息检索、最优化、统计机器学习、分布式优化和深度学习基础。",
      "coreProblem": "回答后续广告算法章节需要哪些共同数学和工程基础。",
      "learningGoals": [
        "理解倒排索引、VSM、TF-IDF",
        "掌握优化问题的基本语言",
        "建立统计机器学习和深度学习的连接"
      ],
      "prerequisites": [
        "线性代数、概率、基础机器学习",
        "第9章系统架构"
      ],
      "positionInBook": "第三部分的工具箱章，是第11-14章算法阅读的主要前置。",
      "difficulty": "较高",
      "estimatedTime": "5-7 小时",
      "sections": [
        {
          "number": "10.1",
          "title": "信息检索",
          "printedPage": 155,
          "pdfPage": 187,
          "readingMode": "精读",
          "why": "广告检索和搜索广告系统基础。"
        },
        {
          "number": "10.1.1",
          "title": "倒排索引",
          "printedPage": 155,
          "pdfPage": 187,
          "readingMode": "精读",
          "why": "候选召回核心技术。"
        },
        {
          "number": "10.1.2",
          "title": "向量空间模型",
          "printedPage": 157,
          "pdfPage": 189,
          "readingMode": "精读",
          "why": "相关性计算基础。"
        },
        {
          "number": "10.2",
          "title": "最优化方法",
          "printedPage": 158,
          "pdfPage": 190,
          "readingMode": "精读",
          "why": "后续模型求解共同语言。"
        },
        {
          "number": "10.2.1",
          "title": "拉格朗日法与凸优化",
          "printedPage": 159,
          "pdfPage": 191,
          "readingMode": "精读",
          "why": "带约束优化基础。"
        },
        {
          "number": "10.2.2",
          "title": "下降单纯形法",
          "printedPage": 160,
          "pdfPage": 192,
          "readingMode": "略读",
          "why": "知道适用范围即可。"
        },
        {
          "number": "10.2.3",
          "title": "梯度下降法",
          "printedPage": 160,
          "pdfPage": 192,
          "readingMode": "精读",
          "why": "模型训练基本方法。"
        },
        {
          "number": "10.2.4",
          "title": "拟牛顿法",
          "printedPage": 162,
          "pdfPage": 194,
          "readingMode": "通读",
          "why": "为 LR 优化做准备。"
        },
        {
          "number": "10.3",
          "title": "统计机器学习",
          "printedPage": 167,
          "pdfPage": 199,
          "readingMode": "精读",
          "why": "CTR、定向、主题模型基础。"
        },
        {
          "number": "10.4",
          "title": "统计模型分布式优化框架",
          "printedPage": 174,
          "pdfPage": 206,
          "readingMode": "通读",
          "why": "理解工业规模训练。"
        },
        {
          "number": "10.5",
          "title": "深度学习",
          "printedPage": 175,
          "pdfPage": 207,
          "readingMode": "通读",
          "why": "第2版补充重点。"
        }
      ],
      "concepts": [
        {
          "id": "concept-倒排索引",
          "title": "倒排索引",
          "originalLocation": "第10章 10.1.1 / PDF 187",
          "originalProblem": "如何在海量文档或广告中快速找到候选。",
          "intuition": "倒排索引从词指向包含该词的文档列表，使检索不必逐篇扫描。",
          "formalExpression": "term -> posting list",
          "example": "查询“二手车”时先找到包含相关词的广告集合。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章广告检索直接使用检索思想。",
          "misconception": "把倒排索引理解成普通关键词匹配表。",
          "feynmanPrompt": "用三个文档手写一个倒排索引。",
          "source": "原书核心"
        },
        {
          "id": "concept-带约束优化",
          "title": "带约束优化",
          "originalLocation": "第10章 10.2.1 / PDF 191",
          "originalProblem": "为什么广告问题常常不能只最小化一个损失。",
          "intuition": "预算、合约量、频次、流量和成本都是约束，优化必须带着这些边界进行。",
          "formalExpression": "\\min f(x), g(x)\\le0, h(x)=0",
          "example": "GD 要完成合约量，DSP 要在预算内最大化价值。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第11章、15章会把它具体化。",
          "misconception": "只看目标函数，不写约束。",
          "feynmanPrompt": "给一个广告问题写出目标和两个约束。",
          "source": "原书核心"
        },
        {
          "id": "concept-统计机器学习",
          "title": "统计机器学习",
          "originalLocation": "第10章 10.3 / PDF 199",
          "originalProblem": "如何从数据中学习可泛化的广告决策。",
          "intuition": "机器学习把历史数据中的规律转化为模型，用于定向、预测、排序和出价。",
          "formalExpression": "data -> features -> model -> prediction",
          "example": "用历史曝光点击训练 CTR 模型。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第12章主题/行为定向和第14章 CTR 都依赖。",
          "misconception": "把机器学习当成单个算法名称。",
          "feynmanPrompt": "解释样本、特征、标签在广告中的对应物。",
          "source": "原书核心"
        },
        {
          "id": "concept-深度学习",
          "title": "深度学习",
          "originalLocation": "第10章 10.5 / PDF 207",
          "originalProblem": "复杂非线性关系如何被模型自动表达。",
          "intuition": "深度神经网络通过多层非线性变换学习特征组合和表示。",
          "formalExpression": "multi-layer nonlinear representation",
          "example": "DNN 可学习广告、用户、上下文特征之间复杂交互。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第14章深度学习 CTR 模型会用到。",
          "misconception": "认为深度学习可以跳过业务特征理解。",
          "feynmanPrompt": "说出 DNN 相比 LR 解决了什么表达问题。",
          "source": "原书核心"
        }
      ],
      "formulas": [
        "f-idf",
        "f-constrained-optimization",
        "f-gradient"
      ],
      "terms": [
        "term-ir",
        "term-idf",
        "term-vsm",
        "term-sgd",
        "term-em",
        "term-lr"
      ],
      "misconceptions": [
        "试图一次读懂所有推导，不区分精读和查阅。",
        "把工具章节当成孤立数学，而不连接广告场景。"
      ],
      "examples": [
        "用广告检索解释 TF-IDF。",
        "用 CTR 模型解释梯度下降为什么有用。"
      ],
      "applications": [
        "用广告检索解释 TF-IDF。",
        "用 CTR 模型解释梯度下降为什么有用。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "第10章是后半本书的算法工具箱。",
        "信息检索解释候选怎么来，优化解释模型怎么求，机器学习解释预测怎么做。",
        "读不懂某个推导时，先定位它属于哪类基础知识。"
      ],
      "checklist": [
        "我能解释倒排索引和 VSM 的区别。",
        "我能给一个广告优化问题写目标和约束。",
        "我能说出 LR、EM、DNN 分别属于哪类基础方法。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充 embedding、Transformer、向量检索和参数服务器演进。"
      ],
      "density": {
        "formulaLevel": "高",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch11",
      "slug": "chapter-11-contract-ad-core-tech",
      "number": 11,
      "title": "合约广告核心技术",
      "originalTitle": "第11章 合约广告核心技术",
      "pageStart": 213,
      "pageEnd": 232,
      "printedPageStart": 181,
      "printedPageEnd": 200,
      "partId": "part-3",
      "summary": "深入讲解合约广告中的排期、担保式投送、流量预测、频次控制和在线分配。",
      "coreProblem": "回答有合约量约束时，系统如何在未知未来流量下完成投放并优化效果。",
      "learningGoals": [
        "理解担保式投送系统",
        "掌握在线分配问题的建模直觉",
        "认识流量预测和频次控制的支持作用"
      ],
      "prerequisites": [
        "第4章合约广告",
        "第10章优化基础"
      ],
      "positionInBook": "第4章产品逻辑的技术展开，也是后续询价优化的前置框架。",
      "difficulty": "较高",
      "estimatedTime": "4-5 小时",
      "sections": [
        {
          "number": "11.1",
          "title": "广告排期系统",
          "printedPage": 182,
          "pdfPage": 214,
          "readingMode": "通读",
          "why": "了解 CPT 和混合排期。"
        },
        {
          "number": "11.2",
          "title": "担保式投送系统",
          "printedPage": 183,
          "pdfPage": 215,
          "readingMode": "精读",
          "why": "本章产品技术核心。"
        },
        {
          "number": "11.2.1",
          "title": "流量预测",
          "printedPage": 185,
          "pdfPage": 217,
          "readingMode": "精读",
          "why": "在线分配依赖预测。"
        },
        {
          "number": "11.2.2",
          "title": "频次控制",
          "printedPage": 186,
          "pdfPage": 218,
          "readingMode": "通读",
          "why": "广告有效性与用户体验约束。"
        },
        {
          "number": "11.3",
          "title": "在线分配",
          "printedPage": 188,
          "pdfPage": 220,
          "readingMode": "精读",
          "why": "本章算法核心。"
        },
        {
          "number": "11.3.1",
          "title": "在线分配问题",
          "printedPage": 188,
          "pdfPage": 220,
          "readingMode": "精读",
          "why": "先理解问题定义。"
        },
        {
          "number": "11.3.2",
          "title": "在线分配问题举例",
          "printedPage": 190,
          "pdfPage": 222,
          "readingMode": "精读",
          "why": "用例子校准直觉。"
        },
        {
          "number": "11.3.3",
          "title": "极限性能研究",
          "printedPage": 192,
          "pdfPage": 224,
          "readingMode": "通读",
          "why": "理论部分可二刷。"
        },
        {
          "number": "11.3.4",
          "title": "实用优化算法",
          "printedPage": 194,
          "pdfPage": 226,
          "readingMode": "精读",
          "why": "连接工程实现。"
        }
      ],
      "concepts": [
        {
          "id": "concept-担保式投送",
          "title": "担保式投送",
          "originalLocation": "第11章 11.2 / PDF 215",
          "originalProblem": "如何保证广告主买到的量真的送达。",
          "intuition": "GD 系统既要满足合约展示量，又要尽量把合适的展示分配给合适广告。",
          "formalExpression": "guarantee + pacing + targeting + allocation",
          "example": "未来 7 天必须向目标人群投完 500 万次展示。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章询价优化也借用了量约束优化思想。",
          "misconception": "只关注点击效果，忽略合约完成率。",
          "feynmanPrompt": "解释为什么担保式投送需要预测未来流量。",
          "source": "原书核心"
        },
        {
          "id": "concept-在线分配",
          "title": "在线分配",
          "originalLocation": "第11章 11.3 / PDF 220",
          "originalProblem": "流量逐次到达时如何决策。",
          "intuition": "系统不能提前知道未来所有请求，只能在当前展示到来时决定是否分配给某个合约。",
          "formalExpression": "online decision under future uncertainty",
          "example": "现在来了一个北京用户展示，要不要给汽车合约。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章 ADX 询价优化是类似在线决策。",
          "misconception": "用离线最优思路处理在线问题。",
          "feynmanPrompt": "讲一个当前决策影响未来合约完成的例子。",
          "source": "原书核心"
        },
        {
          "id": "concept-频次控制",
          "title": "频次控制",
          "originalLocation": "第11章 11.2.2 / PDF 218",
          "originalProblem": "为什么不是同一用户看越多次越好。",
          "intuition": "过高频次会浪费库存并降低用户体验，频控把效果和用户感受纳入约束。",
          "formalExpression": "user-level exposure cap",
          "example": "同一用户每天最多看到某汽车广告 3 次。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第14章还会讨论智能频次控制。",
          "misconception": "把频控只当成用户体验规则，不看收益优化。",
          "feynmanPrompt": "解释频控如何影响合约完成。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-gd",
        "term-online-allocation",
        "term-frequency-capping"
      ],
      "misconceptions": [
        "把在线分配想成离线排表。",
        "只用 CTR 评价担保式投送。"
      ],
      "examples": [
        "用演唱会广告合约模拟一周投放节奏。",
        "用同一用户多次曝光解释频控。"
      ],
      "applications": [
        "用演唱会广告合约模拟一周投放节奏。",
        "用同一用户多次曝光解释频控。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "合约广告技术的核心是量约束下的效果优化。",
        "在线分配需要同时看当前展示和未来不确定性。",
        "流量预测与频次控制是投送系统的支撑技术。"
      ],
      "checklist": [
        "我能解释 GD 系统需要哪些输入。",
        "我能说出在线分配难在哪里。",
        "我能说明频控如何影响效果和库存。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充 pacing、预算平滑和实验系统中的约束分流。"
      ],
      "density": {
        "formulaLevel": "中",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch12",
      "slug": "chapter-12-audience-targeting-tech",
      "number": 12,
      "title": "受众定向核心技术",
      "originalTitle": "第12章 受众定向核心技术",
      "pageStart": 233,
      "pageEnd": 251,
      "printedPageStart": 201,
      "printedPageEnd": 219,
      "partId": "part-3",
      "summary": "系统讲解上下文定向、主题模型、行为定向、人口属性预测和 DMP。",
      "coreProblem": "回答广告系统如何从内容、行为和属性数据中识别可投放人群。",
      "learningGoals": [
        "建立受众定向技术分类",
        "理解文本主题模型在定向中的用途",
        "掌握行为定向的建模与评测思路"
      ],
      "prerequisites": [
        "第4章受众定向",
        "第7章 DMP",
        "第10章机器学习基础"
      ],
      "positionInBook": "把第二部分的数据和定向产品落到模型方法上。",
      "difficulty": "较高",
      "estimatedTime": "4-5 小时",
      "sections": [
        {
          "number": "12.1",
          "title": "受众定向技术分类",
          "printedPage": 202,
          "pdfPage": 234,
          "readingMode": "精读",
          "why": "先建立分类框架。"
        },
        {
          "number": "12.2",
          "title": "上下文定向",
          "printedPage": 203,
          "pdfPage": 235,
          "readingMode": "精读",
          "why": "无需用户历史的定向基础。"
        },
        {
          "number": "12.3",
          "title": "文本主题挖掘",
          "printedPage": 205,
          "pdfPage": 237,
          "readingMode": "精读",
          "why": "LSA、PLSI、LDA、word2vec 集中出现。"
        },
        {
          "number": "12.4",
          "title": "行为定向",
          "printedPage": 209,
          "pdfPage": 241,
          "readingMode": "精读",
          "why": "本章核心应用。"
        },
        {
          "number": "12.4.1",
          "title": "行为定向建模问题",
          "printedPage": 210,
          "pdfPage": 242,
          "readingMode": "精读",
          "why": "明确建模对象。"
        },
        {
          "number": "12.4.2",
          "title": "行为定向特征生成",
          "printedPage": 211,
          "pdfPage": 243,
          "readingMode": "精读",
          "why": "理解特征如何从行为来。"
        },
        {
          "number": "12.4.3",
          "title": "行为定向决策过程",
          "printedPage": 214,
          "pdfPage": 246,
          "readingMode": "通读",
          "why": "连接上线决策。"
        },
        {
          "number": "12.4.4",
          "title": "行为定向的评测",
          "printedPage": 215,
          "pdfPage": 247,
          "readingMode": "精读",
          "why": "评测非常关键。"
        },
        {
          "number": "12.5",
          "title": "人口属性预测",
          "printedPage": 217,
          "pdfPage": 249,
          "readingMode": "通读",
          "why": "了解属性推断。"
        },
        {
          "number": "12.6",
          "title": "数据管理平台",
          "printedPage": 218,
          "pdfPage": 250,
          "readingMode": "通读",
          "why": "回扣第7章。"
        }
      ],
      "concepts": [
        {
          "id": "concept-上下文定向",
          "title": "上下文定向",
          "originalLocation": "第12章 12.2 / PDF 235",
          "originalProblem": "没有用户历史时如何选择广告。",
          "intuition": "通过页面内容、查询、场景等上下文判断广告相关性。",
          "formalExpression": "context -> topic/keywords -> ads",
          "example": "汽车评测文章旁边投汽车保险广告。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第13章相关性检索也会用文本相关性。",
          "misconception": "认为定向一定需要个人历史数据。",
          "feynmanPrompt": "举一个不依赖个人数据的上下文定向例子。",
          "source": "原书核心"
        },
        {
          "id": "concept-主题模型",
          "title": "主题模型",
          "originalLocation": "第12章 12.3 / PDF 237",
          "originalProblem": "如何从文本中抽取更高层的兴趣主题。",
          "intuition": "主题模型把词和文档映射到潜在主题空间，帮助广告系统理解内容或用户兴趣。",
          "formalExpression": "document -> latent topics",
          "example": "用户常看育儿文章，可被映射到母婴相关主题。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第14章 CTR 特征可使用主题或 embedding。",
          "misconception": "把主题模型结果当成绝对准确的人工标签。",
          "feynmanPrompt": "用三个文章标题推断一个可能主题。",
          "source": "原书核心"
        },
        {
          "id": "concept-行为定向",
          "title": "行为定向",
          "originalLocation": "第12章 12.4 / PDF 241",
          "originalProblem": "如何用用户行为预测广告兴趣。",
          "intuition": "浏览、搜索、点击、购买等行为可以形成特征，预测用户对广告类别或商品的兴趣。",
          "formalExpression": "behavior logs -> features -> segment/score",
          "example": "最近浏览过多款 SUV 的用户进入汽车兴趣人群。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章 DSP 标签和点击价值估计会用到。",
          "misconception": "把过去行为直接等同于当前意图。",
          "feynmanPrompt": "解释行为定向为什么需要时间衰减。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-audience-targeting",
        "term-lda",
        "term-plsi",
        "term-bt"
      ],
      "misconceptions": [
        "以为定向越精准一定越好。",
        "把用户历史行为当作稳定偏好。"
      ],
      "examples": [
        "为一个新闻站设计上下文定向。",
        "为一个电商站设计行为定向特征。"
      ],
      "applications": [
        "为一个新闻站设计上下文定向。",
        "为一个电商站设计行为定向特征。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "受众定向既可以来自上下文，也可以来自行为和属性。",
        "主题模型帮助把文本和兴趣压缩成可用特征。",
        "行为定向的难点在特征、时效和评测。"
      ],
      "checklist": [
        "我能分类说明受众定向方法。",
        "我能解释 LSA/PLSI/LDA 大致解决什么问题。",
        "我能说出行为定向评测为什么不简单。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充 embedding、召回模型、隐私保护定向和数据洁净室。"
      ],
      "density": {
        "formulaLevel": "中",
        "visualLevel": "高",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch13",
      "slug": "chapter-13-auction-ad-core-tech",
      "number": 13,
      "title": "竞价广告核心技术",
      "originalTitle": "第13章 竞价广告核心技术",
      "pageStart": 252,
      "pageEnd": 278,
      "printedPageStart": 220,
      "printedPageEnd": 246,
      "partId": "part-3",
      "summary": "深入竞价广告计价、搜索广告系统、广告网络和广告检索。",
      "coreProblem": "回答竞价广告系统如何从查询或定向条件中召回广告并完成计价排序。",
      "learningGoals": [
        "理解竞价广告计价算法",
        "掌握搜索广告系统关键模块",
        "理解布尔检索、相关性检索和语义检索"
      ],
      "prerequisites": [
        "第5章搜索与竞价广告",
        "第10章信息检索"
      ],
      "positionInBook": "第5章产品逻辑的技术实现章，并为第14章排序模型提供候选基础。",
      "difficulty": "较高",
      "estimatedTime": "5-6 小时",
      "sections": [
        {
          "number": "13.1",
          "title": "竞价广告计价算法",
          "printedPage": 220,
          "pdfPage": 252,
          "readingMode": "精读",
          "why": "连接机制设计与工程计价。"
        },
        {
          "number": "13.2",
          "title": "搜索广告系统",
          "printedPage": 222,
          "pdfPage": 254,
          "readingMode": "精读",
          "why": "搜索广告技术主线。"
        },
        {
          "number": "13.2.1",
          "title": "查询扩展",
          "printedPage": 223,
          "pdfPage": 255,
          "readingMode": "精读",
          "why": "召回率与相关性权衡。"
        },
        {
          "number": "13.2.2",
          "title": "广告放置",
          "printedPage": 226,
          "pdfPage": 258,
          "readingMode": "精读",
          "why": "位置和用户体验策略。"
        },
        {
          "number": "13.3",
          "title": "广告网络",
          "printedPage": 227,
          "pdfPage": 259,
          "readingMode": "通读",
          "why": "理解展示竞价系统。"
        },
        {
          "number": "13.4",
          "title": "广告检索",
          "printedPage": 229,
          "pdfPage": 261,
          "readingMode": "精读",
          "why": "本章技术核心。"
        },
        {
          "number": "13.4.1",
          "title": "布尔表达式的检索",
          "printedPage": 230,
          "pdfPage": 262,
          "readingMode": "精读",
          "why": "定向条件检索。"
        },
        {
          "number": "13.4.2",
          "title": "相关性检索",
          "printedPage": 234,
          "pdfPage": 266,
          "readingMode": "精读",
          "why": "文本匹配。"
        },
        {
          "number": "13.4.3",
          "title": "基于 DNN 的语义建模",
          "printedPage": 238,
          "pdfPage": 270,
          "readingMode": "通读",
          "why": "第2版新技术线索。"
        },
        {
          "number": "13.4.4",
          "title": "最近邻语义检索",
          "printedPage": 241,
          "pdfPage": 273,
          "readingMode": "通读",
          "why": "知道工程目的即可。"
        }
      ],
      "concepts": [
        {
          "id": "concept-竞价广告计价",
          "title": "竞价广告计价",
          "originalLocation": "第13章 13.1 / PDF 252",
          "originalProblem": "拍卖结果如何转化为实际扣费。",
          "intuition": "计价算法把机制设计中的定价规则落到广告系统中，影响广告主激励与平台收益。",
          "formalExpression": "pricing after ranking",
          "example": "搜索广告排序后，平台根据下一名和质量因素计算扣费。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第5章位置拍卖的工程化。",
          "misconception": "以为排序和计价是同一个步骤。",
          "feynmanPrompt": "解释为什么广告系统需要单独的计价模块。",
          "source": "原书核心"
        },
        {
          "id": "concept-广告检索",
          "title": "广告检索",
          "originalLocation": "第13章 13.4 / PDF 261",
          "originalProblem": "如何从海量广告中找出候选。",
          "intuition": "投放引擎不能对所有广告逐一打分，必须先用定向条件、关键词或语义召回候选。",
          "formalExpression": "retrieval before ranking",
          "example": "先找出满足地域、关键词和预算的广告，再预测 CTR。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第14章 CTR 排序依赖检索结果。",
          "misconception": "只关注排序模型，忽略召回质量。",
          "feynmanPrompt": "说明漏召回和误召回分别会造成什么问题。",
          "source": "原书核心"
        },
        {
          "id": "concept-语义检索",
          "title": "语义检索",
          "originalLocation": "第13章 13.4.3-13.4.4 / PDF 270-273",
          "originalProblem": "关键词不完全匹配时如何理解相关性。",
          "intuition": "语义模型把查询和广告映射到向量空间，寻找意思相近的候选。",
          "formalExpression": "text -> embedding -> nearest neighbor",
          "example": "搜索“搬家”时召回“货运服务”广告。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "现代广告召回和推荐系统会更依赖向量检索。",
          "misconception": "认为语义检索可以完全替代规则和布尔定向。",
          "feynmanPrompt": "给一个关键词不匹配但语义相关的广告例子。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-gsp",
        "term-ir",
        "term-cf",
        "term-vsm"
      ],
      "misconceptions": [
        "只看 CTR 模型，忽略候选召回。",
        "认为语义模型不需要规则约束。"
      ],
      "examples": [
        "用一个搜索词模拟关键词扩展。",
        "用受众定向条件构造布尔表达式。"
      ],
      "applications": [
        "用一个搜索词模拟关键词扩展。",
        "用受众定向条件构造布尔表达式。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "竞价广告技术分为计价、检索、排序和投放策略。",
        "检索质量决定排序模型的上限。",
        "语义检索解决相关性扩展，但仍需业务约束。"
      ],
      "checklist": [
        "我能区分广告检索和广告排序。",
        "我能解释查询扩展的收益和风险。",
        "我能说出布尔检索与相关性检索的不同。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充 ANN 向量检索、双塔模型和混合召回架构。"
      ],
      "density": {
        "formulaLevel": "中",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch14",
      "slug": "chapter-14-ctr-prediction",
      "number": 14,
      "title": "点击率预测模型",
      "originalTitle": "第14章 点击率预测模型",
      "pageStart": 279,
      "pageEnd": 303,
      "printedPageStart": 247,
      "printedPageEnd": 271,
      "partId": "part-3",
      "summary": "系统讲解 CTR 预测、LR 优化、特征、评测、FM/GBDT/DNN 和探索利用。",
      "coreProblem": "回答广告候选召回之后，系统如何估计点击概率并在不确定性中持续学习。",
      "learningGoals": [
        "掌握 CTR 预测为什么是回归问题",
        "理解 LR、FM、GBDT、DNN 的角色",
        "认识 AUC、校正、动态特征和 E&E"
      ],
      "prerequisites": [
        "第2章 eCPM",
        "第10章优化与机器学习",
        "第13章广告检索"
      ],
      "positionInBook": "全书技术高峰章，也是公式卡和模型卡最密集的章节。",
      "difficulty": "高",
      "estimatedTime": "6-8 小时",
      "sections": [
        {
          "number": "14.1",
          "title": "点击率预测",
          "printedPage": 248,
          "pdfPage": 280,
          "readingMode": "精读",
          "why": "全章主线。"
        },
        {
          "number": "14.1.1",
          "title": "点击率基本模型",
          "printedPage": 248,
          "pdfPage": 280,
          "readingMode": "精读",
          "why": "二项分布与 LR 起点。"
        },
        {
          "number": "14.1.2",
          "title": "LR 模型优化算法",
          "printedPage": 249,
          "pdfPage": 281,
          "readingMode": "精读",
          "why": "理解求解方法和工程规模。"
        },
        {
          "number": "14.1.3",
          "title": "点击率模型的校正",
          "printedPage": 256,
          "pdfPage": 288,
          "readingMode": "精读",
          "why": "正负样本不均衡与偏差。"
        },
        {
          "number": "14.1.4",
          "title": "点击率模型的特征",
          "printedPage": 257,
          "pdfPage": 289,
          "readingMode": "精读",
          "why": "特征工程和动态特征核心。"
        },
        {
          "number": "14.1.5",
          "title": "点击率模型评测",
          "printedPage": 262,
          "pdfPage": 294,
          "readingMode": "精读",
          "why": "AUC、PR、校准等。"
        },
        {
          "number": "14.1.6",
          "title": "智能频次控制",
          "printedPage": 264,
          "pdfPage": 296,
          "readingMode": "通读",
          "why": "连接第11章频控。"
        },
        {
          "number": "14.2",
          "title": "其他点击率模型",
          "printedPage": 264,
          "pdfPage": 296,
          "readingMode": "精读",
          "why": "FM、GBDT、DNN 比较。"
        },
        {
          "number": "14.3",
          "title": "探索与利用",
          "printedPage": 268,
          "pdfPage": 300,
          "readingMode": "精读",
          "why": "线上学习与冷启动核心问题。"
        }
      ],
      "concepts": [
        {
          "id": "concept-ctr-预测",
          "title": "CTR 预测",
          "originalLocation": "第14章 14.1 / PDF 279",
          "originalProblem": "广告候选如何排序和估价。",
          "intuition": "CTR 预测估计用户在当前广告与上下文下点击的概率，是 eCPM 排序的重要组成。",
          "formalExpression": "p(h=1\\mid a,u,c)",
          "example": "广告 A 出价高但点击率低，广告 B 出价低但点击率高，排序要估计期望收益。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "第15章 DSP 出价会继续使用 CTR 和点击价值估计。",
          "misconception": "把 CTR 模型当成搜索排序模型，只关注顺序不关注概率校准。",
          "feynmanPrompt": "解释为什么 CTR 预测更像回归而不只是排序。",
          "source": "原书核心"
        },
        {
          "id": "concept-逻辑回归与特征工程",
          "title": "逻辑回归与特征工程",
          "originalLocation": "第14章 14.1.1-14.1.4 / PDF 280-292",
          "originalProblem": "线性模型如何处理复杂广告信号。",
          "intuition": "LR 用特征加权估计点击概率，表达能力依赖特征设计和组合。",
          "formalExpression": "p=\\sigma(w^Tx)",
          "example": "把广告类目、用户兴趣、位置、时间组合成高维稀疏特征。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "FM、GBDT、DNN 都是在解决更强表达和特征组合问题。",
          "misconception": "以为 LR 过时就没有阅读价值。",
          "feynmanPrompt": "说出一个必须人工构造的广告特征组合。",
          "source": "原书核心"
        },
        {
          "id": "concept-模型评测与校正",
          "title": "模型评测与校正",
          "originalLocation": "第14章 14.1.3-14.1.5 / PDF 288-295",
          "originalProblem": "如何判断 CTR 模型真的有用。",
          "intuition": "模型既要排序好，也要概率准，还要处理样本不均衡和偏差。",
          "formalExpression": "AUC / PR / calibration / CoEC",
          "example": "只用位置偏差也可能得到不低 AUC，但不一定改善广告相关性。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "DSP 出价需要更准确的概率校准。",
          "misconception": "把 AUC 当成唯一评价指标。",
          "feynmanPrompt": "解释为什么高 AUC 不一定代表广告排序贡献大。",
          "source": "原书核心"
        },
        {
          "id": "concept-探索与利用",
          "title": "探索与利用",
          "originalLocation": "第14章 14.3 / PDF 300",
          "originalProblem": "系统如何在未知广告和新特征上学习。",
          "intuition": "如果永远只投当前最优，系统会错过未知潜力；如果探索太多，又损失短期收益。",
          "formalExpression": "exploration vs exploitation",
          "example": "新广告缺少点击数据，需要给少量探索流量。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "推荐广告、创意测试和在线学习都会遇到。",
          "misconception": "把探索理解成随机试错，而不是受控学习。",
          "feynmanPrompt": "说明一次新广告冷启动为什么需要探索。",
          "source": "原书核心"
        }
      ],
      "formulas": [
        "f-binomial-click",
        "f-logistic-regression",
        "f-bias-model",
        "f-coec",
        "f-fm",
        "f-linucb"
      ],
      "terms": [
        "term-ctr",
        "term-lr",
        "term-auc",
        "term-gbdt",
        "term-mab",
        "term-ucb"
      ],
      "misconceptions": [
        "把 CTR 预测只当排序问题。",
        "用模型名替代特征和评测理解。",
        "把探索流量看成浪费。"
      ],
      "examples": [
        "用一个电商重定向广告解释动态特征。",
        "用新广告上线解释 Bandit。"
      ],
      "applications": [
        "用一个电商重定向广告解释动态特征。",
        "用新广告上线解释 Bandit。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "CTR 预测是 eCPM 的概率基础。",
        "LR、FM、GBDT、DNN 是表达能力和工程效率的不同权衡。",
        "评测不能只看 AUC，校正和业务贡献同样重要。",
        "探索与利用解决的是线上学习的长期收益问题。"
      ],
      "checklist": [
        "我能写出 CTR 预测的建模对象。",
        "我能解释 LR 为什么需要组合特征。",
        "我能比较 FM、GBDT、DNN 的直觉差异。",
        "我能说明 AUC 的局限。",
        "我能讲清探索与利用的业务例子。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充 DeepFM、DIN/DIEN、双塔排序、校准层和大模型辅助创意特征。"
      ],
      "density": {
        "formulaLevel": "高",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch15",
      "slug": "chapter-15-programmatic-core-tech",
      "number": 15,
      "title": "程序化交易核心技术",
      "originalTitle": "第15章 程序化交易核心技术",
      "pageStart": 304,
      "pageEnd": 317,
      "printedPageStart": 272,
      "printedPageEnd": 285,
      "partId": "part-3",
      "summary": "讲解 ADX 的 cookie 映射和询价优化，以及 DSP 的标签、CTR、点击价值和出价策略。",
      "coreProblem": "回答程序化交易中需求方和交易平台各自面临哪些技术挑战。",
      "learningGoals": [
        "理解 cookie 映射和询价优化",
        "掌握 DSP 中 CTR 与点击价值估计的关系",
        "认识出价策略和 SSP 收益优化"
      ],
      "prerequisites": [
        "第6章程序化交易",
        "第11章在线分配",
        "第14章 CTR"
      ],
      "positionInBook": "第6章产品逻辑的技术展开，连接交易市场与效果优化。",
      "difficulty": "较高",
      "estimatedTime": "4 小时",
      "sections": [
        {
          "number": "15.1",
          "title": "广告交易平台",
          "printedPage": 273,
          "pdfPage": 305,
          "readingMode": "精读",
          "why": "ADX 技术挑战。"
        },
        {
          "number": "15.1.1",
          "title": "cookie 映射",
          "printedPage": 273,
          "pdfPage": 305,
          "readingMode": "精读",
          "why": "跨平台身份对应问题。"
        },
        {
          "number": "15.1.2",
          "title": "询价优化",
          "printedPage": 277,
          "pdfPage": 309,
          "readingMode": "精读",
          "why": "交易平台成本和效率。"
        },
        {
          "number": "15.2",
          "title": "需求方平台",
          "printedPage": 278,
          "pdfPage": 310,
          "readingMode": "精读",
          "why": "DSP 是本章重点。"
        },
        {
          "number": "15.2.1",
          "title": "定制化用户标签",
          "printedPage": 280,
          "pdfPage": 312,
          "readingMode": "精读",
          "why": "数据和建模接口。"
        },
        {
          "number": "15.2.2",
          "title": "DSP 中的点击率预测",
          "printedPage": 282,
          "pdfPage": 314,
          "readingMode": "精读",
          "why": "第14章在 DSP 中的应用。"
        },
        {
          "number": "15.2.3",
          "title": "点击价值估计",
          "printedPage": 283,
          "pdfPage": 315,
          "readingMode": "精读",
          "why": "eCPM 的另一半。"
        },
        {
          "number": "15.2.4",
          "title": "出价策略",
          "printedPage": 284,
          "pdfPage": 316,
          "readingMode": "精读",
          "why": "DSP 收益核心。"
        },
        {
          "number": "15.3",
          "title": "供给方平台",
          "printedPage": 284,
          "pdfPage": 316,
          "readingMode": "通读",
          "why": "理解 SSP 收益优化。"
        }
      ],
      "concepts": [
        {
          "id": "concept-cookie-映射",
          "title": "cookie 映射",
          "originalLocation": "第15章 15.1.1 / PDF 305",
          "originalProblem": "不同广告平台如何识别同一用户。",
          "intuition": "交易链路中各方有自己的用户标识，需要映射才能使用需求方数据进行决策。",
          "formalExpression": "id_A <-> id_B mapping",
          "example": "ADX 请求里携带的用户标识需要与 DSP 的用户画像对应。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "现代隐私环境下这个问题会更复杂。",
          "misconception": "把身份映射当成简单字段传递。",
          "feynmanPrompt": "解释为什么没有映射就难以做重定向。",
          "source": "原书核心"
        },
        {
          "id": "concept-询价优化",
          "title": "询价优化",
          "originalLocation": "第15章 15.1.2 / PDF 309",
          "originalProblem": "ADX 是否需要向所有 DSP 发询价。",
          "intuition": "为了降低成本和延迟，交易平台要预测哪些 DSP 可能出价并赢得拍卖。",
          "formalExpression": "call out decision under cost constraint",
          "example": "一个展示请求只询价最可能有需求的 20 个 DSP。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "与第11章在线分配共享约束优化思路。",
          "misconception": "认为开放市场就必须广播给所有需求方。",
          "feynmanPrompt": "说明询价优化会在收入和成本之间怎样权衡。",
          "source": "原书核心"
        },
        {
          "id": "concept-dsp-出价策略",
          "title": "DSP 出价策略",
          "originalLocation": "第15章 15.2.4 / PDF 316",
          "originalProblem": "需求方如何把价值估计变成出价。",
          "intuition": "DSP 需要综合 CTR、点击价值、预算和竞价环境决定出价。",
          "formalExpression": "bid = function(CTR, value, budget, market)",
          "example": "同样的用户和广告，在竞争激烈流量上出价策略可能不同。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "连接第2章 eCPM 和第14章 CTR。",
          "misconception": "把出价简单理解为广告主愿付价格。",
          "feynmanPrompt": "用 CTR 和点击价值解释一次 DSP 出价。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-dsp",
        "term-adx",
        "term-coec",
        "term-click-value"
      ],
      "misconceptions": [
        "以为程序化交易只有拍卖，没有身份和成本问题。",
        "把 DSP 出价当作固定价格。"
      ],
      "examples": [
        "用一次重定向请求解释 cookie 映射。",
        "设计一个只询价部分 DSP 的规则。"
      ],
      "applications": [
        "用一次重定向请求解释 cookie 映射。",
        "设计一个只询价部分 DSP 的规则。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "程序化交易的技术难点来自身份、询价、出价和多方利益。",
        "DSP 需要同时估计点击率和点击价值。",
        "ADX 也需要优化服务成本，而不只是撮合拍卖。"
      ],
      "checklist": [
        "我能解释 cookie 映射为什么必要。",
        "我能说出询价优化优化什么。",
        "我能把 CTR、点击价值和出价联系起来。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充隐私沙盒、服务端转化回传、数据洁净室和供应路径优化。"
      ],
      "density": {
        "formulaLevel": "中",
        "visualLevel": "中",
        "caseLevel": "低"
      }
    },
    {
      "id": "ch16",
      "slug": "chapter-16-related-ad-tech",
      "number": 16,
      "title": "其他广告相关技术",
      "originalTitle": "第16章 其他广告相关技术",
      "pageStart": 318,
      "pageEnd": 342,
      "printedPageStart": 286,
      "printedPageEnd": 310,
      "partId": "part-3",
      "summary": "补充创意优化、实验框架、监测归因、广告安全、反作弊、隐私和技术选型。",
      "coreProblem": "回答一个真实广告系统除了核心投放和排序，还必须处理哪些外围但关键的问题。",
      "learningGoals": [
        "理解创意优化和程序化创意",
        "掌握实验框架的必要性",
        "认识监测、归因、反作弊和隐私保护"
      ],
      "prerequisites": [
        "前15章产品和技术全貌",
        "基础实验与风控概念"
      ],
      "positionInBook": "全书收束章，把真实广告系统的工程运营问题补齐。",
      "difficulty": "中等",
      "estimatedTime": "3-4 小时",
      "sections": [
        {
          "number": "16.1",
          "title": "创意优化",
          "printedPage": 287,
          "pdfPage": 319,
          "readingMode": "精读",
          "why": "效果不只来自定向。"
        },
        {
          "number": "16.1.1",
          "title": "程序化创意",
          "printedPage": 287,
          "pdfPage": 319,
          "readingMode": "精读",
          "why": "创意与数据结合。"
        },
        {
          "number": "16.1.2",
          "title": "点击热力图",
          "printedPage": 288,
          "pdfPage": 320,
          "readingMode": "通读",
          "why": "理解创意诊断。"
        },
        {
          "number": "16.1.3",
          "title": "创意的发展趋势",
          "printedPage": 289,
          "pdfPage": 321,
          "readingMode": "通读",
          "why": "建立趋势视角。"
        },
        {
          "number": "16.2",
          "title": "实验框架",
          "printedPage": 291,
          "pdfPage": 323,
          "readingMode": "精读",
          "why": "线上验证核心。"
        },
        {
          "number": "16.3",
          "title": "广告监测与归因",
          "printedPage": 292,
          "pdfPage": 324,
          "readingMode": "精读",
          "why": "效果度量核心。"
        },
        {
          "number": "16.4",
          "title": "作弊与反作弊",
          "printedPage": 296,
          "pdfPage": 328,
          "readingMode": "精读",
          "why": "流量保护。"
        },
        {
          "number": "16.5",
          "title": "产品技术选型实战",
          "printedPage": 301,
          "pdfPage": 333,
          "readingMode": "通读",
          "why": "按角色综合复盘。"
        }
      ],
      "concepts": [
        {
          "id": "concept-程序化创意",
          "title": "程序化创意",
          "originalLocation": "第16章 16.1.1 / PDF 319",
          "originalProblem": "如何让创意也随用户和场景变化。",
          "intuition": "程序化创意把推荐理由、地域、商品等信息动态组合进素材，以提高相关性。",
          "formalExpression": "creative template + dynamic signals",
          "example": "汽车广告按城市展示本地经销商电话。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "现代生成式创意是这一方向的延伸，但不等于原书内容。",
          "misconception": "把创意优化看成只换图片和文案。",
          "feynmanPrompt": "解释为什么创意变化会改变广告诉求。",
          "source": "原书核心"
        },
        {
          "id": "concept-实验框架",
          "title": "实验框架",
          "originalLocation": "第16章 16.2 / PDF 323",
          "originalProblem": "如何判断新策略真的提升效果。",
          "intuition": "线上实验把部分真实流量分给候选方案，观察统计指标变化。",
          "formalExpression": "traffic split -> treatment/control -> metrics",
          "example": "新 CTR 模型先在 5% 流量上 A/B 测试。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "广告系统持续迭代离不开实验平台。",
          "misconception": "只看离线 AUC 就直接全量上线。",
          "feynmanPrompt": "设计一个验证新出价策略的实验。",
          "source": "原书核心"
        },
        {
          "id": "concept-广告监测-归因与反作弊",
          "title": "广告监测、归因与反作弊",
          "originalLocation": "第16章 16.3-16.4 / PDF 324-328",
          "originalProblem": "如何确认效果真实且流量有效。",
          "intuition": "监测与归因回答效果来自哪里，反作弊过滤恶意或非主动流量。",
          "formalExpression": "measurement + attribution + traffic protection",
          "example": "异常点击、虚假曝光和归因抢占都会影响广告主判断。",
          "relationsWithinChapter": "它通常与本章其他概念一起解释广告产品为什么这样设计。",
          "relationsLater": "隐私保护会改变监测和归因方式。",
          "misconception": "把广告效果数据当成天然可信。",
          "feynmanPrompt": "说出一个作弊行为会如何扭曲 CTR 或 ROI。",
          "source": "原书核心"
        }
      ],
      "formulas": [],
      "terms": [
        "term-tp",
        "term-experimentation-framework",
        "term-ad-safety"
      ],
      "misconceptions": [
        "把广告效果完全归因给模型。",
        "忽略作弊和归因误差对业务指标的影响。"
      ],
      "examples": [
        "用两个保险广告创意说明诉求变化。",
        "用一次异常点击流量说明反作弊必要性。"
      ],
      "applications": [
        "用两个保险广告创意说明诉求变化。",
        "用一次异常点击流量说明反作弊必要性。"
      ],
      "relationships": [],
      "keyTakeaways": [
        "真实广告系统必须同时管理创意、实验、监测、归因和风控。",
        "线上实验是策略迭代的安全阀。",
        "效果数据需要被验证，不能天然相信。"
      ],
      "checklist": [
        "我能说明创意优化和受众优化的差异。",
        "我能设计一个最小 A/B 实验。",
        "我能解释监测、归因和反作弊的关系。"
      ],
      "feynmanPrompts": [
        "用自己的话解释本章核心问题。",
        "不用公式解释一个关键概念。",
        "举一个你自己的广告产品例子。",
        "写出你仍然卡住的地方。"
      ],
      "modernExtensions": [
        "现代延伸可补充增量实验、MMM/MTA、生成式创意、隐私保护归因和广告安全标准。"
      ],
      "density": {
        "formulaLevel": "低",
        "visualLevel": "高",
        "caseLevel": "低"
      }
    }
  ],
  "formulas": [
    {
      "id": "f-ecpm",
      "name": "eCPM 收入分解",
      "latex": "eCPM = r(a,u,c)=\\mu(a,u,c)\\cdot v(a,u,c)",
      "chapter": "ch02",
      "section": "2.3.1",
      "symbols": [
        {
          "symbol": "a",
          "meaning": "广告"
        },
        {
          "symbol": "u",
          "meaning": "用户"
        },
        {
          "symbol": "c",
          "meaning": "上下文"
        },
        {
          "symbol": "\\mu",
          "meaning": "点击率"
        },
        {
          "symbol": "v",
          "meaning": "点击价值"
        }
      ],
      "intuition": "一次展示的期望收益不是只看会不会点，还要看点击之后的价值。",
      "useCase": "排序广告候选、理解 CPC/CPM/CPA 的职责分工。",
      "commonMistake": "把 CTR 排序直接等同于广告收入排序，忽略点击价值。",
      "relatedConcepts": [
        "CTR",
        "click value",
        "auction-based advertising"
      ],
      "category": "收入优化",
      "difficulty": "基础",
      "source": "原书核心"
    },
    {
      "id": "f-allocation",
      "name": "广告展示上的利润优化框架",
      "latex": "\\max \\sum_i (r_i-q_i),\\quad s.t.\\ \\sum_i d_{ik}\\le D_k",
      "chapter": "ch02",
      "section": "2.3",
      "symbols": [
        {
          "symbol": "r_i",
          "meaning": "第 i 次展示的收入"
        },
        {
          "symbol": "q_i",
          "meaning": "第 i 次展示的成本"
        },
        {
          "symbol": "d_{ik}",
          "meaning": "展示对约束 k 的消耗"
        },
        {
          "symbol": "D_k",
          "meaning": "约束 k 的总量"
        }
      ],
      "intuition": "计算广告的核心不是单点点击率，而是在业务约束下最大化整体收益。",
      "useCase": "合约量约束、展示分配、询价优化。",
      "commonMistake": "只优化某次展示的局部效果，不看量、成本和约束。",
      "relatedConcepts": [
        "GD",
        "online allocation",
        "call out optimization"
      ],
      "category": "优化框架",
      "difficulty": "中等",
      "source": "原书核心"
    },
    {
      "id": "f-idf",
      "name": "IDF",
      "latex": "IDF(m)=\\log\\frac{N}{DF(m)}",
      "chapter": "ch10",
      "section": "10.1.2",
      "symbols": [
        {
          "symbol": "N",
          "meaning": "文档总数"
        },
        {
          "symbol": "DF(m)",
          "meaning": "包含词 m 的文档数"
        }
      ],
      "intuition": "越少见的词，越能区分文档；越常见的词，区分能力越弱。",
      "useCase": "广告检索、关键词相关性、文本特征权重。",
      "commonMistake": "把高频词直接当成更重要的词，忽略其区分度。",
      "relatedConcepts": [
        "TF",
        "VSM",
        "IR"
      ],
      "category": "信息检索",
      "difficulty": "基础",
      "source": "原书核心"
    },
    {
      "id": "f-constrained-optimization",
      "name": "带约束优化问题",
      "latex": "\\min f(x),\\quad g(x)\\le 0,\\quad h(x)=0",
      "chapter": "ch10",
      "section": "10.2.1",
      "symbols": [
        {
          "symbol": "f(x)",
          "meaning": "目标函数"
        },
        {
          "symbol": "g(x)",
          "meaning": "不等式约束"
        },
        {
          "symbol": "h(x)",
          "meaning": "等式约束"
        }
      ],
      "intuition": "广告系统的很多问题都不是自由优化，而是在预算、库存、频次、成本下优化。",
      "useCase": "合约广告在线分配、DSP 出价、询价优化。",
      "commonMistake": "把约束当成实现细节，而不是模型定义的一部分。",
      "relatedConcepts": [
        "constrained optimization",
        "online allocation"
      ],
      "category": "优化方法",
      "difficulty": "中等",
      "source": "原书核心"
    },
    {
      "id": "f-gradient",
      "name": "梯度下降更新",
      "latex": "x_{t+1}=x_t-\\eta\\nabla f(x_t)",
      "chapter": "ch10",
      "section": "10.2.3",
      "symbols": [
        {
          "symbol": "x_t",
          "meaning": "第 t 步参数"
        },
        {
          "symbol": "\\eta",
          "meaning": "学习率"
        },
        {
          "symbol": "\\nabla f",
          "meaning": "目标函数梯度"
        }
      ],
      "intuition": "沿着让目标函数下降最快的局部方向，一步步移动参数。",
      "useCase": "LR、DNN、CTR 模型训练。",
      "commonMistake": "只记公式，不理解学习率和特征尺度会影响收敛。",
      "relatedConcepts": [
        "gradient descent",
        "SGD",
        "LR"
      ],
      "category": "优化方法",
      "difficulty": "基础",
      "source": "补充理解"
    },
    {
      "id": "f-binomial-click",
      "name": "点击事件的二项分布表达",
      "latex": "p(h)=\\mu^h(1-\\mu)^{1-h}",
      "chapter": "ch14",
      "section": "14.1.1",
      "symbols": [
        {
          "symbol": "h",
          "meaning": "是否点击，通常取 0 或 1"
        },
        {
          "symbol": "\\mu",
          "meaning": "点击率"
        }
      ],
      "intuition": "CTR 预测先把点击看成一个概率事件，再估计这个概率。",
      "useCase": "点击率统计、平滑、贝叶斯估计。",
      "commonMistake": "把单个用户的一次点击当成确定行为，而不是概率建模对象。",
      "relatedConcepts": [
        "CTR",
        "LR",
        "CoEC"
      ],
      "category": "CTR 预测",
      "difficulty": "基础",
      "source": "原书核心"
    },
    {
      "id": "f-logistic-regression",
      "name": "逻辑回归点击率模型",
      "latex": "p(h\\mid a,u,c)=\\sigma\\left((2h-1)w^T x(a,u,c)\\right)",
      "chapter": "ch14",
      "section": "14.1.1",
      "symbols": [
        {
          "symbol": "x(a,u,c)",
          "meaning": "广告、用户、上下文组合上的特征向量"
        },
        {
          "symbol": "w",
          "meaning": "模型参数"
        },
        {
          "symbol": "\\sigma",
          "meaning": "sigmoid 函数"
        }
      ],
      "intuition": "把广告、用户和上下文的特征加权后映射成点击概率。",
      "useCase": "广告候选排序、DSP 估价、基线 CTR 模型。",
      "commonMistake": "认为 LR 简单就不重要；实际工业系统常把它作为基线或特征来源。",
      "relatedConcepts": [
        "LR",
        "CTR",
        "DNN"
      ],
      "category": "CTR 预测",
      "difficulty": "中等",
      "source": "原书核心"
    },
    {
      "id": "f-bias-model",
      "name": "点击率偏差模型",
      "latex": "\\mu_{bias}(u,c)=P_{bias}(h=1\\mid u,c)",
      "chapter": "ch14",
      "section": "14.1.4",
      "symbols": [
        {
          "symbol": "u",
          "meaning": "用户"
        },
        {
          "symbol": "c",
          "meaning": "上下文"
        },
        {
          "symbol": "\\mu_{bias}",
          "meaning": "与广告无关的偏差点击倾向"
        }
      ],
      "intuition": "有些点击倾向来自位置、用户或场景，而不是广告本身，需要单独识别。",
      "useCase": "CTR 校正、动态特征、模型评测。",
      "commonMistake": "把所有 AUC 提升都归因于广告相关性提升。",
      "relatedConcepts": [
        "AUC",
        "CTR",
        "CoEC"
      ],
      "category": "CTR 预测",
      "difficulty": "中等",
      "source": "原书核心"
    },
    {
      "id": "f-coec",
      "name": "CoEC",
      "latex": "CoEC=\\frac{\\sum_i h_i}{\\sum_i EC_i}",
      "chapter": "ch14",
      "section": "14.1.4",
      "symbols": [
        {
          "symbol": "h_i",
          "meaning": "实际点击"
        },
        {
          "symbol": "EC_i",
          "meaning": "期望点击"
        }
      ],
      "intuition": "用实际点击与期望点击的比值衡量反馈是否超出预期。",
      "useCase": "动态点击反馈、长尾特征平滑。",
      "commonMistake": "把短期噪声当作稳定兴趣信号。",
      "relatedConcepts": [
        "EC",
        "CTR",
        "frequency capping"
      ],
      "category": "CTR 预测",
      "difficulty": "中等",
      "source": "原书核心"
    },
    {
      "id": "f-fm",
      "name": "二阶因子分解机",
      "latex": "\\hat y=w_0+\\sum_i w_ix_i+\\sum_{i<j}\\langle v_i,v_j\\rangle x_ix_j",
      "chapter": "ch14",
      "section": "14.2.1",
      "symbols": [
        {
          "symbol": "x_i",
          "meaning": "第 i 个特征"
        },
        {
          "symbol": "v_i",
          "meaning": "第 i 个特征的隐向量"
        },
        {
          "symbol": "\\langle v_i,v_j\\rangle",
          "meaning": "两个特征隐向量的内积"
        }
      ],
      "intuition": "用低维向量描述特征组合，避免显式枚举所有交叉特征。",
      "useCase": "稀疏广告特征上的 CTR 预测。",
      "commonMistake": "把 FM 只当作模型名，不理解它解决的是组合特征爆炸。",
      "relatedConcepts": [
        "FM",
        "LR",
        "GBDT"
      ],
      "category": "CTR 预测",
      "difficulty": "中等",
      "source": "原书核心"
    },
    {
      "id": "f-linucb",
      "name": "上下文 Bandit 的线性回报表达",
      "latex": "E[r\\mid a,u,c]=x(a,u,c)^T\\theta_a",
      "chapter": "ch14",
      "section": "14.3.3",
      "symbols": [
        {
          "symbol": "x(a,u,c)",
          "meaning": "动作、用户、上下文组合特征"
        },
        {
          "symbol": "\\theta_a",
          "meaning": "动作 a 的参数"
        }
      ],
      "intuition": "探索不再只面对一组广告，而是在广告、用户、上下文空间里做选择。",
      "useCase": "探索与利用、新广告冷启动、推荐广告排序。",
      "commonMistake": "以为探索只是随机留一点流量，没有考虑上下文结构。",
      "relatedConcepts": [
        "MAB",
        "UCB",
        "E&E"
      ],
      "category": "探索与利用",
      "difficulty": "较高",
      "source": "原书核心"
    }
  ],
  "terms": [
    {
      "id": "term-4a",
      "zh": "美国广告代理协会",
      "en": "American Association of Advertising Agencies",
      "abbr": "4A",
      "chapter": "ch02",
      "section": "2.4.2",
      "shortDefinition": "广告行业组织，用于理解广告市场中的代理方角色。",
      "bookContext": "原书附录术语索引列出，参考章节：2.4.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-adx",
      "zh": "广告交易平台",
      "en": "AD Exchange",
      "abbr": "ADX",
      "chapter": "ch06",
      "section": "6.3, 15.1",
      "shortDefinition": "连接多方需求与供给的广告交易市场。",
      "bookContext": "原书附录术语索引列出，参考章节：6.3, 15.1。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-adn",
      "zh": "广告网络",
      "en": "Ad Network",
      "abbr": "ADN",
      "chapter": "ch05",
      "section": "5.3, 13.3",
      "shortDefinition": "聚合媒体库存并提供竞价广告投放的网络。",
      "bookContext": "原书附录术语索引列出，参考章节：5.3, 13.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-ad-safety",
      "zh": "广告安全",
      "en": "Ad Safety",
      "abbr": "",
      "chapter": "ch16",
      "section": "16.3.2",
      "shortDefinition": "围绕广告展示环境、流量质量和品牌风险的安全问题。",
      "bookContext": "原书附录术语索引列出，参考章节：16.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-auc",
      "zh": "曲线下面积",
      "en": "Area Under Curve",
      "abbr": "AUC",
      "chapter": "ch14",
      "section": "14.1.5",
      "shortDefinition": "CTR 模型评测中常用的排序能力指标。",
      "bookContext": "原书附录术语索引列出，参考章节：14.1.5。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-auction-based-advertising",
      "zh": "竞价广告",
      "en": "Auction-based Advertising",
      "abbr": "",
      "chapter": "ch05",
      "section": "5, 13",
      "shortDefinition": "通过拍卖机制决定广告排序与价格的产品形态。",
      "bookContext": "原书附录术语索引列出，参考章节：5, 13。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-audience-targeting",
      "zh": "受众定向",
      "en": "Audience Targeting",
      "abbr": "",
      "chapter": "ch04",
      "section": "4.2, 12",
      "shortDefinition": "基于用户属性、上下文或行为选择受众。",
      "bookContext": "原书附录术语索引列出，参考章节：4.2, 12。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-bow",
      "zh": "词袋",
      "en": "Bag of Words",
      "abbr": "",
      "chapter": "ch10",
      "section": "10.1.2",
      "shortDefinition": "文本表示方法，忽略词序，关注词是否出现或出现频次。",
      "bookContext": "原书附录术语索引列出，参考章节：10.1.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-bt",
      "zh": "行为定向",
      "en": "Behavioral Targeting",
      "abbr": "BT",
      "chapter": "ch12",
      "section": "12.4",
      "shortDefinition": "利用用户历史行为推断兴趣或意图。",
      "bookContext": "原书附录术语索引列出，参考章节：12.4。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-campaign",
      "zh": "广告计划",
      "en": "Campaign",
      "abbr": "",
      "chapter": "ch03",
      "section": "3.2.1",
      "shortDefinition": "广告主投放管理中的计划层级，通常承载预算和目标。",
      "bookContext": "原书附录术语索引列出，参考章节：3.2.1。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-coec",
      "zh": "点击与期望点击之比",
      "en": "Click on Expected Click",
      "abbr": "",
      "chapter": "ch14",
      "section": "14.1.4",
      "shortDefinition": "用于衡量实际点击反馈是否高于模型期望。",
      "bookContext": "原书附录术语索引列出，参考章节：14.1.4。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-ctr",
      "zh": "点击率",
      "en": "Click Through Rate",
      "abbr": "CTR",
      "chapter": "ch02",
      "section": "2.3.1, 14.1",
      "shortDefinition": "展示后产生点击的概率，是广告排序和估价核心变量。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.1, 14.1。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-click-value",
      "zh": "点击价值",
      "en": "Click Value",
      "abbr": "",
      "chapter": "ch02",
      "section": "2.3.1, 15.2.3",
      "shortDefinition": "单次点击对广告主或平台带来的价值。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.1, 15.2.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-cf",
      "zh": "协同过滤",
      "en": "Collaborative Filtering",
      "abbr": "CF",
      "chapter": "ch13",
      "section": "13.2.1",
      "shortDefinition": "利用相似用户或相似物品关系进行推荐或扩展。",
      "bookContext": "原书附录术语索引列出，参考章节：13.2.1。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-cpa",
      "zh": "按转化付费",
      "en": "Cost per Action",
      "abbr": "CPA",
      "chapter": "ch02",
      "section": "2.3.2",
      "shortDefinition": "广告主按行动或转化结果付费。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-cpc",
      "zh": "按点击付费",
      "en": "Cost per Click",
      "abbr": "CPC",
      "chapter": "ch02",
      "section": "2.3.2",
      "shortDefinition": "广告主按点击次数付费。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-cpm",
      "zh": "按千次展示付费",
      "en": "Cost per Mille",
      "abbr": "CPM",
      "chapter": "ch02",
      "section": "2.3.2",
      "shortDefinition": "广告主按千次展示付费。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-cpt",
      "zh": "按时间付费",
      "en": "Cost per Time",
      "abbr": "CPT",
      "chapter": "ch02",
      "section": "2.3.2",
      "shortDefinition": "广告主按投放时间段购买广告位。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-cvr",
      "zh": "转化率",
      "en": "Conversion Rate",
      "abbr": "CVR",
      "chapter": "ch02",
      "section": "2.3.1",
      "shortDefinition": "点击或到达后的转化比例。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.1。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-dmp",
      "zh": "数据管理平台",
      "en": "Data Management Platform",
      "abbr": "DMP",
      "chapter": "ch07",
      "section": "7.2.2, 12.6",
      "shortDefinition": "管理、加工和使用受众数据的平台。",
      "bookContext": "原书附录术语索引列出，参考章节：7.2.2, 12.6。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-dsp",
      "zh": "需求方平台",
      "en": "Demand Side Platform",
      "abbr": "DSP",
      "chapter": "ch06",
      "section": "6.4, 15.2",
      "shortDefinition": "代表广告主在程序化交易中做出价和投放决策。",
      "bookContext": "原书附录术语索引列出，参考章节：6.4, 15.2。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-ecpm",
      "zh": "千次展示期望收入",
      "en": "Expected Cost per Mille",
      "abbr": "eCPM",
      "chapter": "ch02",
      "section": "2.3.1",
      "shortDefinition": "每千次展示的期望收入，是广告收益排序核心量。",
      "bookContext": "原书附录术语索引列出，参考章节：2.3.1。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-eande",
      "zh": "探索与利用",
      "en": "Explore and Exploit",
      "abbr": "E&E",
      "chapter": "ch14",
      "section": "14.3",
      "shortDefinition": "在已知最优和探索未知机会之间做平衡。",
      "bookContext": "原书附录术语索引列出，参考章节：14.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-em",
      "zh": "最大期望",
      "en": "Expectation-Maximization",
      "abbr": "EM",
      "chapter": "ch10",
      "section": "10.3.2",
      "shortDefinition": "含隐变量模型的常用迭代求解方法。",
      "bookContext": "原书附录术语索引列出，参考章节：10.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-experimentation-framework",
      "zh": "实验框架",
      "en": "Experimentation Framework",
      "abbr": "",
      "chapter": "ch16",
      "section": "16.2",
      "shortDefinition": "用线上流量分组验证策略、模型或产品改动的系统。",
      "bookContext": "原书附录术语索引列出，参考章节：16.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-frequency-capping",
      "zh": "频次控制",
      "en": "Frequency Capping",
      "abbr": "",
      "chapter": "ch11",
      "section": "11.2.2, 14.1.6",
      "shortDefinition": "控制同一用户看到同一广告的次数。",
      "bookContext": "原书附录术语索引列出，参考章节：11.2.2, 14.1.6。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-gbdt",
      "zh": "梯度提升决策树",
      "en": "Gradient Boosted Decision Trees",
      "abbr": "GBDT",
      "chapter": "ch14",
      "section": "14.2.2",
      "shortDefinition": "由多棵决策树叠加而成的非线性模型。",
      "bookContext": "原书附录术语索引列出，参考章节：14.2.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-gd",
      "zh": "担保式投送",
      "en": "Guaranteed Delivery",
      "abbr": "GD",
      "chapter": "ch04",
      "section": "4.3, 11.2",
      "shortDefinition": "保证给广告主投送约定展示量的合约广告形式。",
      "bookContext": "原书附录术语索引列出，参考章节：4.3, 11.2。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-gsp",
      "zh": "广义第二高价",
      "en": "Generalized Second Price",
      "abbr": "GSP",
      "chapter": "ch05",
      "section": "5.2.2",
      "shortDefinition": "搜索广告等位置拍卖中常见的定价方式。",
      "bookContext": "原书附录术语索引列出，参考章节：5.2.2。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-idf",
      "zh": "倒数文档频率",
      "en": "Inverse Document Frequency",
      "abbr": "IDF",
      "chapter": "ch10",
      "section": "10.1.2",
      "shortDefinition": "衡量词在文档集合中的区分能力。",
      "bookContext": "原书附录术语索引列出，参考章节：10.1.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-ir",
      "zh": "信息检索",
      "en": "Information Retrieval",
      "abbr": "IR",
      "chapter": "ch10",
      "section": "10.1",
      "shortDefinition": "大规模查找相关文档或广告候选的技术基础。",
      "bookContext": "原书附录术语索引列出，参考章节：10.1。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-lda",
      "zh": "潜在狄利克雷分配",
      "en": "Latent Dirichlet Allocation",
      "abbr": "LDA",
      "chapter": "ch12",
      "section": "12.3",
      "shortDefinition": "主题模型的一种，用于文本主题挖掘。",
      "bookContext": "原书附录术语索引列出，参考章节：12.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-lr",
      "zh": "逻辑回归",
      "en": "Logistic Regression",
      "abbr": "LR",
      "chapter": "ch14",
      "section": "14.1.1",
      "shortDefinition": "CTR 预测中的经典基线模型。",
      "bookContext": "原书附录术语索引列出，参考章节：14.1.1。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-mab",
      "zh": "多臂老虎机",
      "en": "Multi-Arm Bandit",
      "abbr": "MAB",
      "chapter": "ch14",
      "section": "14.3",
      "shortDefinition": "探索与利用问题的简化数学框架。",
      "bookContext": "原书附录术语索引列出，参考章节：14.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-mrp",
      "zh": "市场保留价",
      "en": "Market Reserve Price",
      "abbr": "MRP",
      "chapter": "ch05",
      "section": "5.2.1",
      "shortDefinition": "拍卖中平台设置的最低有效价格。",
      "bookContext": "原书附录术语索引列出，参考章节：5.2.1。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-native-ad",
      "zh": "原生广告",
      "en": "Native Ad",
      "abbr": "",
      "chapter": "ch08",
      "section": "8.3, 8.4",
      "shortDefinition": "与内容场景更自然融合的广告形式。",
      "bookContext": "原书附录术语索引列出，参考章节：8.3, 8.4。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-online-allocation",
      "zh": "在线分配",
      "en": "Online Allocation",
      "abbr": "",
      "chapter": "ch04",
      "section": "4.3.3, 11.3",
      "shortDefinition": "流量逐次到达时实时决定如何投放。",
      "bookContext": "原书附录术语索引列出，参考章节：4.3.3, 11.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-pmp",
      "zh": "私有交易市场",
      "en": "Private Marketplace",
      "abbr": "PMP",
      "chapter": "ch06",
      "section": "6.2",
      "shortDefinition": "在开放 RTB 和直接合约之间的私有化交易方式。",
      "bookContext": "原书附录术语索引列出，参考章节：6.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-pii",
      "zh": "个人可辨识信息",
      "en": "Personal Identifiable Information",
      "abbr": "PII",
      "chapter": "ch07",
      "section": "7.4",
      "shortDefinition": "可以识别到个人身份的信息，广告数据使用中需谨慎处理。",
      "bookContext": "原书附录术语索引列出，参考章节：7.4。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-plsi",
      "zh": "概率潜在语义索引",
      "en": "Probabilistic Latent Semantic Indexing",
      "abbr": "PLSI",
      "chapter": "ch12",
      "section": "12.3",
      "shortDefinition": "文本主题模型中的概率方法。",
      "bookContext": "原书附录术语索引列出，参考章节：12.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-programmatic-trade",
      "zh": "程序化交易",
      "en": "Programmatic Trade",
      "abbr": "",
      "chapter": "ch06",
      "section": "6, 15",
      "shortDefinition": "通过自动化系统进行广告交易和投放。",
      "bookContext": "原书附录术语索引列出，参考章节：6, 15。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-rtb",
      "zh": "实时竞价",
      "en": "Real Time Bidding",
      "abbr": "RTB",
      "chapter": "ch06",
      "section": "6.1",
      "shortDefinition": "每次展示请求实时询价和竞价的交易方式。",
      "bookContext": "原书附录术语索引列出，参考章节：6.1。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-roc",
      "zh": "接收机操作特性",
      "en": "Receiver Operating Characteristic",
      "abbr": "ROC",
      "chapter": "ch14",
      "section": "14.1.5",
      "shortDefinition": "二分类模型评测曲线，AUC 是其面积。",
      "bookContext": "原书附录术语索引列出，参考章节：14.1.5。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-retargeting",
      "zh": "重定向",
      "en": "Retargeting",
      "abbr": "",
      "chapter": "ch06",
      "section": "6.4.4",
      "shortDefinition": "向曾经访问或表现出兴趣的用户再次投放。",
      "bookContext": "原书附录术语索引列出，参考章节：6.4.4。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-roi",
      "zh": "投入产出比",
      "en": "Return on Investment",
      "abbr": "ROI",
      "chapter": "ch01",
      "section": "1.3",
      "shortDefinition": "投入与收益的比例，衡量广告效果。",
      "bookContext": "原书附录术语索引列出，参考章节：1.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-sgd",
      "zh": "随机梯度下降",
      "en": "Stochastic Gradient Descent",
      "abbr": "SGD",
      "chapter": "ch10",
      "section": "10.2.3",
      "shortDefinition": "使用样本或小批量样本更新参数的优化方法。",
      "bookContext": "原书附录术语索引列出，参考章节：10.2.3。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-social-ad",
      "zh": "社交广告",
      "en": "Social Ad",
      "abbr": "",
      "chapter": "ch01",
      "section": "1.4, 8.2",
      "shortDefinition": "出现在社交关系或信息流场景中的广告形式。",
      "bookContext": "原书附录术语索引列出，参考章节：1.4, 8.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-ssp",
      "zh": "供给方平台",
      "en": "Supply Side Platform",
      "abbr": "SSP",
      "chapter": "ch06",
      "section": "6.5, 15.3",
      "shortDefinition": "代表媒体侧管理库存和收益优化。",
      "bookContext": "原书附录术语索引列出，参考章节：6.5, 15.3。",
      "relatedTerms": [],
      "highFrequency": true,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-tf",
      "zh": "词频",
      "en": "Term Frequency",
      "abbr": "TF",
      "chapter": "ch10",
      "section": "10.1.2",
      "shortDefinition": "词在文档中出现的频率。",
      "bookContext": "原书附录术语索引列出，参考章节：10.1.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-tp",
      "zh": "流量保护",
      "en": "Traffic Protection",
      "abbr": "TP",
      "chapter": "ch16",
      "section": "16.4",
      "shortDefinition": "识别并过滤恶意或非主动流量。",
      "bookContext": "原书附录术语索引列出，参考章节：16.4。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-ucb",
      "zh": "置信上界",
      "en": "Upper Confidence Bound",
      "abbr": "UCB",
      "chapter": "ch14",
      "section": "14.3.2",
      "shortDefinition": "Bandit 中兼顾估计值和不确定性的选择方法。",
      "bookContext": "原书附录术语索引列出，参考章节：14.3.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-vsm",
      "zh": "向量空间模型",
      "en": "Vector Space Model",
      "abbr": "VSM",
      "chapter": "ch10",
      "section": "10.1.2",
      "shortDefinition": "把文本表示为向量并计算相似度的模型。",
      "bookContext": "原书附录术语索引列出，参考章节：10.1.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    },
    {
      "id": "term-vcg",
      "zh": "VCG 机制",
      "en": "Vickrey-Clarke-Groves",
      "abbr": "VCG",
      "chapter": "ch05",
      "section": "5.2.2",
      "shortDefinition": "机制设计中的激励相容拍卖思想。",
      "bookContext": "原书附录术语索引列出，参考章节：5.2.2。",
      "relatedTerms": [],
      "highFrequency": false,
      "source": "原书索引 + 站点释义"
    }
  ],
  "learningPaths": [
    {
      "id": "path-systematic",
      "title": "系统读书路径",
      "audience": "想完整掌握计算广告产品和技术全貌的读者。",
      "sequence": [
        "ch01",
        "ch02",
        "ch03",
        "ch04",
        "ch05",
        "ch06",
        "ch07",
        "ch08",
        "ch09",
        "ch10",
        "ch11",
        "ch12",
        "ch13",
        "ch14",
        "ch15",
        "ch16"
      ],
      "skipAdvice": "第10章和第14章可二刷；第一次读遇到公式卡住时先保留问题，不要中断全书主线。",
      "estimatedTime": "6-8 周，每周 4-6 小时。",
      "stageGoals": [
        "第1-2章建立收益语言",
        "第3-8章画出产品谱系",
        "第9-16章把产品问题落到技术模块"
      ]
    },
    {
      "id": "path-product",
      "title": "产品/运营快速路径",
      "audience": "商业化产品、运营、销售和创业者。",
      "sequence": [
        "ch01",
        "ch02",
        "ch03",
        "ch04",
        "ch05",
        "ch06",
        "ch07",
        "ch08",
        "ch16"
      ],
      "skipAdvice": "第10-15章先看章节导读和 Key Takeaways，再按工作需要回看细节。",
      "estimatedTime": "2-3 周。",
      "stageGoals": [
        "理解广告市场角色",
        "掌握产品形态演进",
        "能用术语和技术团队沟通"
      ]
    },
    {
      "id": "path-engineer",
      "title": "算法/工程路径",
      "audience": "广告系统工程师、算法工程师、数据工程师。",
      "sequence": [
        "ch02",
        "ch05",
        "ch06",
        "ch09",
        "ch10",
        "ch11",
        "ch12",
        "ch13",
        "ch14",
        "ch15",
        "ch16"
      ],
      "skipAdvice": "不要跳过第2章、第5章和第6章，否则后面的技术目标会失去商业语境。",
      "estimatedTime": "5-7 周。",
      "stageGoals": [
        "先确认优化指标",
        "再理解系统架构",
        "最后拆解模型和在线决策"
      ]
    },
    {
      "id": "path-interview",
      "title": "面试复习路径",
      "audience": "准备广告算法、推荐、商业化产品岗位的读者。",
      "sequence": [
        "ch02",
        "ch05",
        "ch06",
        "ch07",
        "ch09",
        "ch10",
        "ch12",
        "ch13",
        "ch14",
        "ch15",
        "ch16"
      ],
      "skipAdvice": "每章优先复述核心问题、关键术语和一个业务例子。",
      "estimatedTime": "10-14 天。",
      "stageGoals": [
        "能讲 eCPM 和计费方式",
        "能讲 RTB/DSP/ADX/SSP",
        "能讲 CTR 模型与评测"
      ]
    },
    {
      "id": "path-beginner",
      "title": "零基础扫盲路径",
      "audience": "对广告业务不熟，但想快速建立直觉的读者。",
      "sequence": [
        "ch01",
        "ch02",
        "ch03",
        "ch04",
        "ch05",
        "ch06",
        "ch08",
        "ch09"
      ],
      "skipAdvice": "先不追公式，重点画流程图和角色图。",
      "estimatedTime": "1-2 周。",
      "stageGoals": [
        "能解释广告为什么赚钱",
        "能识别主要广告产品",
        "能读懂技术章节入口"
      ]
    },
    {
      "id": "path-research",
      "title": "研究入门路径",
      "audience": "对计算广告、机制设计、在线学习、推荐广告研究感兴趣的读者。",
      "sequence": [
        "ch02",
        "ch05",
        "ch10",
        "ch11",
        "ch13",
        "ch14",
        "ch15",
        "ch16"
      ],
      "skipAdvice": "结合原书参考文献阅读，不把站点现代延伸当成原书结论。",
      "estimatedTime": "6 周以上。",
      "stageGoals": [
        "抽象优化问题",
        "识别工业约束",
        "定位可继续读论文的主题"
      ]
    }
  ],
  "graphEdges": [
    {
      "fromChapter": "ch01",
      "toChapter": "ch02",
      "relation": "商业背景 -> 收益量化",
      "reason": "第2章把第1章的后向变现转成 eCPM 和优化问题。"
    },
    {
      "fromChapter": "ch02",
      "toChapter": "ch05",
      "relation": "eCPM -> 竞价排序",
      "reason": "竞价广告排序需要收入分解。"
    },
    {
      "fromChapter": "ch04",
      "toChapter": "ch11",
      "relation": "合约产品 -> 核心技术",
      "reason": "第11章展开展示量合约的投送技术。"
    },
    {
      "fromChapter": "ch05",
      "toChapter": "ch13",
      "relation": "竞价产品 -> 检索计价",
      "reason": "第13章实现搜索与竞价广告系统。"
    },
    {
      "fromChapter": "ch06",
      "toChapter": "ch15",
      "relation": "程序化产品 -> 交易技术",
      "reason": "第15章处理 RTB、ADX、DSP、SSP 技术问题。"
    },
    {
      "fromChapter": "ch07",
      "toChapter": "ch12",
      "relation": "数据资产 -> 定向模型",
      "reason": "第12章把数据转为人群定向能力。"
    },
    {
      "fromChapter": "ch08",
      "toChapter": "ch16",
      "relation": "原生场景 -> 创意优化",
      "reason": "第16章继续讨论创意和场景适配。"
    },
    {
      "fromChapter": "ch09",
      "toChapter": "ch10",
      "relation": "系统地图 -> 算法基础",
      "reason": "第10章补齐实现第9章系统所需基础。"
    },
    {
      "fromChapter": "ch10",
      "toChapter": "ch14",
      "relation": "机器学习基础 -> CTR 模型",
      "reason": "第14章大量依赖优化和统计学习。"
    },
    {
      "fromChapter": "ch13",
      "toChapter": "ch14",
      "relation": "候选召回 -> 点击率排序",
      "reason": "检索得到候选后需要 CTR 预测。"
    },
    {
      "fromChapter": "ch14",
      "toChapter": "ch15",
      "relation": "CTR/价值估计 -> DSP 出价",
      "reason": "DSP 出价需要 CTR 和点击价值。"
    }
  ],
  "siteConfig": {
    "learningGoal": "系统读书 + 长期知识库",
    "contentDepth": "标准版偏深度",
    "pageStructure": "严格按章节划分 + 术语/主题索引辅助",
    "interactionModules": [
      "公式卡片",
      "概念卡片",
      "知识图谱",
      "章节 checklist",
      "搜索",
      "Feynman 复述区",
      "对比表"
    ],
    "visualStyle": "Notion + Linear + Vercel Docs",
    "modernExtensionStrategy": "独立现代延伸页，不混入原书内容",
    "memoryStrategy": "localStorage 本地学习进度 + 章节笔记 + Feynman 复述草稿",
    "technologyStack": "静态 HTML/CSS/JS + MathJax + 本地搜索"
  }
};
