(() => {
    const chinese = {
        'System': '跟随系统',
        'Light': '浅色',
        'Dark': '深色',
        'Switch theme: System, Light, Dark': '切换主题：跟随系统、浅色、深色',
        'Contact and profiles': '联系方式与个人主页',
        'Page sections': '站内导航',
        'Zhihu': '知乎',
        'Kimi series': 'Kimi 系列',
        'OpenBA series': 'OpenBA 系列',
        'Qwen-Image series': 'Qwen-Image 系列',
        'NUWA series': 'NUWA 系列',
        'Zecheng Tang (汤泽成)': '汤泽成 （Zecheng\u00a0Tang）',
        'Biography': '简介',
        'Experience': '经历',
        'Publication': '论文',
        'Honor': '荣誉',
        'Talk': '报告与分享',
        'Service': '学术服务',
        'Google Scholar': '谷歌学术',
        'CV (PDF)': '简历 (PDF)',
        'Brief Bio': '个人简介',
        'Foundation models:': '基础模型：',
        'Generative AI:': '生成式人工智能：',
        'Work Experience': '工作与科研经历',
        '2026.04 - Present': '2026.04 至今',
        'Moonshot AI': '月之暗面（Moonshot AI）',
        'Member of Technical Staff (full-time)': '研究员（全职）',
        'Rep. Work:': '代表作：',
        '(contributor; tech report)': '（贡献者，技术报告）',
        '(contributor; tech blog)': '（贡献者，技术博客）',
        '(core contributor; tech report)': '（核心贡献者，技术报告）',
        '(Foundation Model)': '（基础模型）',
        'Alibaba Cloud (Tongyi-Qwen)': '阿里云（通义千问）',
        'Research Intern': '研究实习生',
        '(Generative AI & AI-Infra & Post-training)': '（生成式人工智能、AI 基础设施与后训练）',
        'Shanghai AI Lab (OpenDataLab)': '上海人工智能实验室（OpenDataLab）',
        'Academic Collaboration': '学术合作',
        '(Long Sequence Modeling and Aligning)': '（长序列建模与对齐）',
        'StepFun AI (Sora Team)': '阶跃星辰（Sora 团队）',
        '(Video Generation & Evaluation)': '（视频生成与评测）',
        'Microsoft Research Asia (NLC Group)': '微软亚洲研究院（NLC 组）',
        '(Symbolic Representation in Multimodal LLMs)': '（多模态大语言模型中的符号表示）',
        'Selected Conference & Journal': '会议与期刊论文选集',
        '* indicates equal contribution; Full list:': '* 表示同等贡献。完整列表：',
        '; Rank system:': '；分级标准：',
        'CCF (China Computer Federation)': '中国计算机学会（CCF）',
        '[Click to hide / view selected paper list]': '[展开或收起论文列表]',
        'Long Sequence Modeling (Optimization)': '长序列建模与优化',
        'Generative Model (AIGC)': '生成模型（AIGC）',
        'Foundation Model': '基础模型',
        'Selected Preprint': '预印本选集',
        'Technical Reports & Blogs': '技术报告与博客',
        'Contributor (technical blog; no public contributor list)': '贡献者（技术博客未公开贡献者名单）',
        'Contributor*': '贡献者*',
        'Core Contributor*': '核心贡献者*',
        '[Paper]': '[论文]',
        '[Code]': '[代码]',
        '[Blog]': '[博客]',
        '[Model]': '[模型]',
        '[Media]': '[报道]',
        'Honor & Award': '荣誉与奖励',
        'Key terminology translation reference:': '项目名称翻译参考：',
        'Chinese Fund Translation.': '中国科研基金项目英文译名',
        'Young Elite Scientists Sponsorship Program (Doctoral Student Special Plan)': '青年人才托举工程博士生专项计划',
        ', China Association for Science and Technology': '，中国科学技术协会',
        'Top Reviewer': '优秀审稿人',
        ', NeurIPS Program Committee.': '，NeurIPS 程序委员会',
        'National Scholarship': '国家奖学金',
        ', Soochow University.': '，苏州大学',
        'Star of Tomorrow': '明日之星',
        ', Microsoft Research Asia.': '，微软亚洲研究院',
        'Outstanding Graduate (ranked 1st/380, GPA 3.95/4.0)': '优秀毕业生（排名 1/380，GPA 3.95/4.0）',
        'Huawei Scholarship (Top 5% Undergraduate)': '华为奖学金（本科生前 5%）',
        ', Huawei Inc.': '，华为',
        '[Nov 2024]': '[2024 年 11 月]',
        'Long Context Modeling in LLMs: Advances and Challenges': '大语言模型的长上下文建模：进展与挑战',
        ', NLPCC 2024 Tutorial.': '，NLPCC 2024 教程',
        '[Slides]': '[幻灯片]',
        '[Apr 2023]': '[2023 年 4 月]',
        'Leveraging Large Language Models for Tool Invocation': '利用大语言模型调用工具',
        ', OPPO (closed-door seminar).': '，OPPO 闭门研讨会',
        'I have been serving as a reviewer for the following conferences:': '我曾为以下学术会议担任审稿人：',
        'Natural Language Processing': '自然语言处理',
        'Machine Learning': '机器学习',
        'Computer Vision': '计算机视觉',
        'Artificial Intelligence': '人工智能',
        'Homepage last updated: 2026-12 | CV last updated: 2026-12': '主页更新：2026-12 | 简历更新：2026-12',
    };

    const container = document.querySelector('.container');
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const phrases = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        const english = node.data.trim();
        if (Object.hasOwn(chinese, english) && !node.parentElement.closest('.bio [lang]')) {
            phrases.push([node, node.data, node.data.replace(english, chinese[english])]);
        }
    }
    for (const element of container.querySelectorAll('[title], [aria-label]')) {
        for (const attribute of element.attributes) {
            if (attribute.name === 'title' || attribute.name === 'aria-label') {
                phrases.push([attribute, attribute.value, chinese[attribute.value]]);
            }
        }
    }

    const button = document.getElementById('language');
    const key = 'homepage-language';
    function setLanguage(isChinese) {
        document.documentElement.lang = isChinese ? 'zh-CN' : 'en';
        document.title = isChinese ? '汤泽成的个人主页' : 'Zecheng Tang Homepage';
        button.lang = isChinese ? 'en' : 'zh-CN';
        button.querySelector('span').textContent = isChinese ? 'English' : '中文';
        for (const [node, english, translation] of phrases) {
            node.nodeValue = isChinese ? translation : english;
        }
    }

    button.addEventListener('click', () => {
        setLanguage(document.documentElement.lang === 'en');
        try {
            localStorage.setItem(key, document.documentElement.lang);
        } catch (error) {
            if (!['SecurityError', 'QuotaExceededError'].includes(error.name)) throw error;
        }
    });
    try {
        if (localStorage.getItem(key) === 'zh-CN') setLanguage(true);
    } catch (error) {
        if (error.name !== 'SecurityError') throw error;
    }
})();
