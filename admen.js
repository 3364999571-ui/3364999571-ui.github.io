const admen = {
  company: '广告人文化集团', role: '项目部 · 策划实习生', date: '2026.12', status: '实习进行中',
  projects: [
    { id:'leapmotor', title:'零跑汽车品牌研究与策略分析', subtitle:'从认识零跑到理解零跑', type:'品牌研究 / 消费者洞察 / 前期策略分析', intro:'从个人消费视角出发，研究零跑汽车的品牌价值、传播表现及现有人格，分析企业实力与消费者感知之间的关系。', tags:['5项品牌优势','6项品牌感知差距','6维人格分析','8组用户视角传播选题'], slides:['项目封面','个人品牌认知变化','品牌优势分析','竞品品牌观察','真实用户内容洞察','用户视角选题对照','品牌现有人物档案','人格证据分析'].map(label=>({label})) },
    { id:'procurement', title:'金融行业营销服务采购项目', type:'商业投标支持 / 项目协作', intro:'参与营销宣传服务采购项目的投标沟通会议，协助修改采购项目报价汇总表，学习真实商业项目的采购需求、报价结构及协作流程。', tags:['投标会议','报价资料修改','商业项目协作'] },
  ],
  photos: [{label:'会议现场工作记录（已脱敏）',src:'assets/admen/meeting-redacted.jpg'},{label:'资料整理工作记录（已脱敏）',src:'assets/admen/desk-redacted.jpg'}],
};
const admenLink = id => '#practice-admen-' + id;
const admenTags = tags => `<ul class="admen-tags">${tags.map(t=>`<li>${t}</li>`).join('')}</ul>`;
const admenSection = (title,body) => `<section class="profile-section"><h2>${title}</h2>${body}</section>`;
function admenGallery(items) {
  return `<div class="admen-grid">${items.map(({label,src})=>src
    ? `<figure><button class="admen-image" type="button" data-zoom="${src}" aria-label="放大${label}"><img src="${src}" alt="${label}" loading="lazy"></button><figcaption>${label}</figcaption></figure>`
    : `<div class="admen-placeholder"><strong>${label}</strong><small>待补 · 经许可的展示素材</small></div>`).join('')}</div>`;
}
function admenPage(project) {
  const {company,role,date,status,projects,photos} = admen;
  const back = `<div class="profile-actions">${project?'<a class="button" href="#practice-admen">返回实习记录</a>':''}<a class="button" href="#category-4">返回实践经历</a><a class="button" href="#map">返回小岛</a></div>`;
  let content;
  if (!project) {
    const work = [['品牌研究','梳理品牌价值体系、企业发展及产品矩阵，分析品牌优势、感知差距与现有品牌人格。'],['消费者洞察','通过社交媒体内容观察、竞品对比及个人消费体验，挖掘真实用户需求与潜在传播机会。'],['营销策划','围绕品牌及专项需求，探索内容选题、真实用户叙事、兴趣圈层传播及用户共创方向。'],['项目协作','参与商业投标沟通及采购资料处理，学习真实商业项目的需求理解、报价结构与协作流程。']];
    content = `
      <section class="admen-file"><small>INTERNSHIP FILE</small><h1>从校园创意走向真实商业策划</h1>
      <p><strong>${company}</strong>｜${role}｜${date} · ${status}</p>
      <p>从校园广告竞赛走向真实商业项目，我开始尝试以更加专业、务实的视角理解品牌与消费者之间的关系。</p>
      <p>实习期间，参与商业项目的前期研究与策划工作，围绕品牌价值、市场竞争、消费者需求及内容传播展开分析，同时参与商业投标沟通与采购资料整理工作。</p>
      <p>在这里，我不仅关注创意是否有趣，更开始思考创意为什么成立、是否符合品牌需求，以及能否为真实用户创造价值。</p>
      ${admenTags(['品牌研究','消费者洞察','竞品分析','营销策划','策略呈现','项目协作'])}</section>
      ${admenSection('我的工作内容', `<div class="admen-grid">${work.map(([title,body])=>`<div class="admen-panel"><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>`)}
      ${admenSection('商业项目档案', `<div class="admen-grid">${projects.map((p,i)=>`<article class="admen-panel"><div class="admen-cover ${i===0?'admen-green':''}"><small>PROJECT 0${i+1}</small><strong>${p.subtitle || p.title}</strong></div><h3>${p.title}</h3><p class="caption">${date}｜${p.type}</p>${p.id==='leapmotor'?`<p>${p.intro}</p>${admenTags(p.tags)}`:''}<a class="button" href="${admenLink(p.id)}">查看项目详情 →</a></article>`).join('')}</div>`)}
      ${admenSection('小红书商业化运营专项研究', `<div class="admen-panel"><div class="admen-cover"><strong>内容价值 → 平台能力 → 用户触达 → 数据反馈</strong></div><h3>从内容价值到有效触达</h3><p>结合品牌项目传播需求，开展小红书商业化平台专项学习，完成广告操作流程研究、模拟创编、数据分析及个人消费者洞察。</p>${admenTags(['商业化运营','品牌研究','消费者洞察','数据分析','SOP沉淀'])}<p>7 个学习阶段 · 13 项参考 SOP · 3 项核心洞察 · 22 页汇报</p><a class="button" href="redbook-research.html">查看研究详情 →</a></div>`)}
      ${admenSection('实习工作纪实', admenGallery([{label:'广告人文化集团办公环境',src:'assets/admen/office.jpg'},...photos]))}
      ${admenSection('我的实习成长', '<h3>从想出一个好创意，到理解一个创意为什么成立。</h3><p>过去，我更多关注创意的独特性与表达效果。</p><p>在真实商业项目中，我开始学习从品牌需求、消费者洞察、项目预算及实际执行条件出发，思考创意背后的策略逻辑。</p><p>我希望自己不仅是创意的生产者，也能够成为问题的发现者与解决者。</p><p>实习进行中，更多商业实践持续更新……</p>')}`;
  } else if (project.id === 'leapmotor') {
    const examples = [['零跑A05高颜值上市','人生第一辆车，颜值和实用性到底哪个更重要？'],['零跑智能泊车','拿了驾照却不敢开车的人，到底在害怕什么？'],['零跑用户共创','如果汽车像手机壳一样可以自由设计，你会怎么改？'],['零跑好而不贵','买一辆几万元的小电车，一年实际需要花多少钱？']];
    content = `
      <section class="admen-file admen-green"><small>商业品牌研究 / 前期策略分析</small><h1>${project.subtitle}</h1><p>零跑汽车品牌优劣势及现有人设分析</p><p>${company}｜${role}｜${date}</p></section>
      ${admenSection('项目背景','<p>基于项目需求，从自身消费视角出发，对零跑汽车已有品牌资料、企业实力、产品价值及传播表现进行研究，分析其品牌优势、不足及现有品牌人格。</p><p>研究范围为品牌现状分析。</p>')}
      ${admenSection('我的主要职责','<ul><li>梳理品牌公开资料、企业发展、品牌价值体系及产品矩阵。</li><li>开展零跑、五菱、小米汽车的社交媒体内容横向观察。</li><li>分析品牌记忆、审美偏好、内容需求及用户关系。</li><li>提炼品牌优势、感知差距及现有品牌人格。</li><li>探索用户视角内容选题及个性化共创方向。</li><li>完成品牌研究报告及汇报PPT初稿。</li></ul>')}
      ${admenSection('研究过程','<ol class="admen-flow"><li>品牌学习</li><li>竞品观察</li><li>消费者洞察</li><li>策略提炼</li></ol>')}
      ${admenSection('我对零跑品牌优劣势的分析', `<p>以下是我从年轻消费者视角出发，对品牌已有基础与实际感受的对照。</p><div class="admen-grid"><div class="admen-panel"><h3>五项品牌优势</h3><ol><li><strong>企业成长性</strong>｜持续发展与市场表现提供信任基础。</li><li><strong>全域自研</strong>｜技术研发与成本控制支撑产品价值。</li><li><strong>好而不贵</strong>｜合理预算也能获得配置、品质和体验。</li><li><strong>产品矩阵丰富</strong>｜覆盖通勤、首购、家庭出行等需求。</li><li><strong>品牌理念有情感延展空间</strong>｜从技术价值延伸到出行和生活中的幸福感。</li></ol></div><div class="admen-panel"><h3>六项个人感知差距</h3><ol><li>企业实力与品牌记忆之间有落差。</li><li>理性价值突出，感性吸引力仍有空间。</li><li>部分车型设计与我的年轻化审美存在距离。</li><li>品牌内容偏重产品介绍，独立阅读价值有限。</li><li>真实用户表达与情感连接可以深化。</li><li>共创载体与车型、兴趣人群的匹配值得优化。</li></ol></div></div>`)}
      ${admenSection('核心洞察',`<h3>认可品牌，不等于喜欢品牌。</h3><p>我发现企业实力和理性产品价值，并不必然转化为消费者的情感认同及品牌喜爱。</p><h3>我想看到真实的人，而不是空心的广告。</h3><p>相比常规产品推介，我更愿意阅读真实消费者的生活需求、消费困惑及使用体验。</p><h3>从产品本位到用户本位。</h3><p class="caption">个人创意选题示例 · 非已执行广告案例</p><dl class="admen-examples">${examples.map(([from,to])=>`<div><dt>${from}</dt><dd>→ ${to}</dd></div>`).join('')}</dl>`)}
      ${admenSection('品牌现有人格分析','<h3>务实进取的工程师型实干家</h3><ol><li><strong>能力人格</strong>｜专业、自主、实干。以全域自研和技术创新解决实际问题。</li><li><strong>价值观人格</strong>｜理性、务实，重视实际价值。科技普惠和好而不贵体现了这一点。</li><li><strong>事业人格</strong>｜进取、有目标、有成长性。通过技术迭代和实际成果寻求认可。</li><li><strong>审美人格</strong>｜成熟、稳重、偏理性。注重品质感、科技感和实用性。</li><li><strong>社交人格</strong>｜擅长讲产品、技术和成果，趣味性与亲近感相对内敛。</li><li><strong>生活人格</strong>｜关心普通人的生活需求，正在通过宠物友好与用户共创探索更多场景。</li></ol><p>基于已有品牌理念及实际传播观察，零跑给我的印象是一个有技术能力、有事业心、注重实际价值的人，习惯通过产品、技术和成果介绍自己。</p><p class="caption">个人观察及品牌事实基础上的拟人化判断 · 非品牌官方人设</p>')}
      ${admenSection('项目成果',admenTags(project.tags)+'<p class="caption">以上为研究及策划交付成果，不代表广告曝光、转化或销售成绩。</p>')}
      ${admenSection('完整PPT展示', admenGallery([{label:'《从认识零跑到理解零跑》PPT封面',src:'assets/admen/leapmotor-cover.jpg'}]) + '<p>汇报重点为品牌优势、个人感知差距及品牌现有人格。</p><a class="button" href="assets/admen/leapmotor-slides.pdf" target="_blank" rel="noopener">查看完整PPT（PDF） ↗</a>')}
      ${admenSection('完整品牌研究报告','<p>查看品牌资料梳理、优劣势分析、竞品观察、用户视角传播选题及人格推导的完整过程。</p><a class="button" href="assets/admen/leapmotor-report.pdf" target="_blank" rel="noopener">查看完整报告（PDF） ↗</a>')}
      ${admenSection('项目复盘','<p>通过这次品牌研究，我开始学习如何区分客观品牌事实、个人消费者感知与策略建议，并尝试将个人体验转化为具有分析逻辑的消费者洞察。</p><p>这是我将校园广告策划能力应用于真实商业项目的一次实践。</p>')}`;
  } else {
    content = `
      <section class="admen-file"><small>${project.type}</small><h1>${project.title}</h1><p>${date}｜${role}</p></section>
      ${admenSection('工作记录',admenGallery(photos))}`;
  }
  return `<article class="admen-case"><small>04 实践经历 / 实习记录</small>${content}${back}</article>`;
}
