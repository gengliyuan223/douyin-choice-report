const questions = [
  {
    id: "q1",
    title: "你在购买课程前最看重哪类信息？",
    options: [
      { value: "a", label: "A", text: "课程大纲是否完整" },
      { value: "b", label: "B", text: "讲师资质是否清晰" },
      { value: "c", label: "C", text: "学员反馈是否真实" },
      { value: "d", label: "D", text: "退款规则是否明确" }
    ]
  },
  {
    id: "q2",
    title: "如果遇到宣传与实际不符，你会优先保存什么？",
    options: [
      { value: "a", label: "A", text: "宣传页面截图" },
      { value: "b", label: "B", text: "客服聊天记录" },
      { value: "c", label: "C", text: "付款凭证" },
      { value: "d", label: "D", text: "课程实际内容记录" }
    ]
  },
  {
    id: "q3",
    title: "你希望报告重点帮助你梳理哪件事？",
    options: [
      { value: "a", label: "A", text: "事实经过" },
      { value: "b", label: "B", text: "证据材料" },
      { value: "c", label: "C", text: "沟通诉求" },
      { value: "d", label: "D", text: "后续行动" }
    ]
  }
];

Page({
  data: {
    questions,
    answers: {}
  },

  onChoose(event) {
    const { questionId } = event.currentTarget.dataset;

    this.setData({
      [`answers.${questionId}`]: event.detail.value
    });
  },

  onSubmit() {
    const { answers } = this.data;
    const unanswered = questions.find((question) => !answers[question.id]);

    if (unanswered) {
      tt.showToast({
        title: "请完成所有题目",
        icon: "none"
      });
      return;
    }

    const selectedAnswers = questions.map((question, index) => {
      const selectedValue = answers[question.id];
      const selectedOption = question.options.find(
        (option) => option.value === selectedValue
      );

      return {
        id: question.id,
        index: index + 1,
        title: question.title,
        optionLabel: selectedOption.label,
        optionText: selectedOption.text
      };
    });

    tt.navigateTo({
      url: `/pages/report/report?answers=${encodeURIComponent(
        JSON.stringify(selectedAnswers)
      )}`
    });
  }
});
