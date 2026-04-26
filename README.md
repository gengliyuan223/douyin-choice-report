# douyin-choice-report

抖音小程序原生框架示例：用户完成 3 道选择题后，跳转到报告页展示所选答案并生成“证据清单”报告。

## 功能

- 页面 1：选择题答题页
  - 3 道示例选择题
  - 每题 4 个选项，单选
  - 底部“提交答案”按钮
- 页面 2：报告结果页
  - 展示用户所选答案
  - 生成“证据清单”标题和简单报告内容
  - 支持返回重新答题
- 包含抖音小程序原生页面跳转逻辑

## 目录结构

```text
.
├── app.js
├── app.json
├── app.ttss
├── project.config.json
└── pages
    ├── quiz
    │   ├── quiz.js
    │   ├── quiz.json
    │   ├── quiz.ttml
    │   └── quiz.ttss
    └── report
        ├── report.js
        ├── report.json
        ├── report.ttml
        └── report.ttss
```

## 运行方式

1. 打开抖音开发者工具。
2. 选择“导入项目”。
3. 项目目录选择本仓库根目录。
4. 如果需要真机调试或发布，请在 `project.config.json` 中填写自己的 `appid`。
5. 点击编译，即可进入选择题答题页。
