Page({
  data: {
    answers: [],
    summary: "",
    evidenceList: []
  },

  onLoad(query) {
    const answers = this.parseAnswers(query.answers);
    const evidenceList = this.buildEvidenceList(answers);

    this.setData({
      answers,
      summary: this.buildSummary(answers),
      evidenceList
    });
  },

  parseAnswers(rawAnswers) {
    if (!rawAnswers) {
      return [];
    }

    try {
      return JSON.parse(decodeURIComponent(rawAnswers));
    } catch (error) {
      tt.showToast({
        title: "报告数据解析失败",
        icon: "none"
      });
      return [];
    }
  },

  buildSummary(answers) {
    if (!answers.length) {
      return "暂无答题数据，请返回答题页重新提交。";
    }

    return "本报告根据你的选择整理出可优先收集和归档的证据材料，适合用于复盘事实、准备沟通记录或形成后续处理清单。";
  },

  buildEvidenceList(answers) {
    const evidenceMap = {
      q1: "保存你最关注的信息页面，并记录查看时间和来源入口。",
      q2: "优先固定与宣传、沟通、付款或实际履约相关的原始材料。",
      q3: "围绕你希望重点梳理的事项，补充时间线、关键截图和沟通诉求。"
    };

    return answers.map((answer, index) => {
      const suggestion = evidenceMap[answer.id] || "补充与该选择相关的截图、记录和说明。";
      return `${index + 1}. ${suggestion} 已选答案：${answer.optionLabel}. ${answer.optionText}`;
    });
  },

  handleBack() {
    tt.navigateBack();
  }
});
