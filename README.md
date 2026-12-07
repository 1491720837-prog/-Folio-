# 页间 Folio

## 不止读完，更要读懂。让阅读成为思考发生的地方。

Read deeply. Think visually. Make knowledge your own.

**一个为深度阅读与知识探索而设计的 AI 协同阅读工作台。**

页间 Folio 是一个面向文献研究、深度阅读与个人学习的 AI 协同阅读工作台。

无论是一篇英文论文、一段播客，还是一篇值得深读的公众号文章，你都可以在同一个空间里阅读原文、向 AI 提问、用画布展开思考，并将自己的理解沉淀到个人知识库。

它不只是一个阅读器，也不只是一个 AI 聊天框。

Folio 希望把原本散落在 PDF、翻译工具、AI 对话与笔记软件里的学习过程连接起来，让你不用离开正在阅读的内容，就能从一个疑问出发，逐渐构建自己的知识体系。

![Folio 实拍界面，左侧为论文原文与中文对照，右侧为思考画布](docs/folio-readme/bilingual-workspace.webp)

原文阅读

Reading

双语理解

Understanding

画布式思考

Thinking

*Folio 实拍：论文原文、中文对照与思考画布。*

---

## 01 / 你是否也有这样的阅读经历？

<img src="https://images.openai.com/static-rsc-4/EEcyBYiFmuF8MKh6wwc9AiFQzda8l_Dc5TRVi9Zy418UkFSt4v6iPmodilrCAPmztH4NfU25HCG2x_oT2fQxmLF2VHqetbd9Z-wotE3JS3XM28LWFn2dXk6ujpKRoKHVSaENrqG4yHxGghUd221pF1jzNzGmrHfv1KKAkn5tH0g?purpose=inline" alt="阅读场景参考图" width="112">

**读一篇英文论文，却开了四五个窗口。**

一边看原文，一边查翻译，遇到不懂的地方再复制给 AI，最后还要打开笔记软件整理。不断切换窗口，刚刚形成的思路也被打断。

Folio：将原文、中文对照、思考画布与 AI 对话放在同一个工作台。

<img src="https://images.openai.com/static-rsc-4/Mq7MKXg4kUgWpvzY0urFfLhH9NjeK5GPwFsx58KV2whMwFtKNDa9knvxvtlFtoSZIOmi_2jeoDr-BwSwR58yhBl_WUmTBhpnfBnFB9mf-whOkXpbX_ieVd0QH218Up1DmhutLWbIRry412QqTJkOtRBj9rr1zX-slUkmJPm3Pxg?purpose=inline" alt="阅读场景参考图" width="112">

**和 AI 聊了很多，却找不回自己的思考过程。**

一个概念引出了三个问题，每个问题又有新的探索方向。聊着聊着，对话越来越长，不同方向的讨论混在一起，想回到之前的问题却要不断往上翻。

Folio：让每一个问题成为独立节点，让思考能够沿不同方向自由展开。

<img src="https://images.openai.com/static-rsc-4/nWuKlv9SEmAGuh4rQO2Y3iKVRJimf07n-XR8jx6ac7e2_v6g8yKGXMCTRSpkQ0E5IPK_uZuZ2BfXnw-QPRmL2dVh8ppPzXpywBjCSo_p0mc1k0gsniyqKa0lVyXqd0MztVOU6jvgggqGX2dEpDT8y1VGOUVvlrcXhovzgMPt69w?purpose=inline" alt="阅读场景参考图" width="112">

**划了很多重点，却没有真正形成自己的理解。**

高亮留在 PDF 里，解释留在 AI 对话里，笔记散落在各种软件里。几天后重新打开，发现自己又需要从头理解一遍。

Folio：将摘录、AI 解释、个人思考与知识关联组织成一张能够持续积累的画布。

<img src="https://images.openai.com/static-rsc-4/TyK69qZkWNbk_KL4SxDYWUrlHDtlLxp3tRtDcAaPnR1jXY97ft6wLoxodqvwTeVaV-uFpHcmk276Iee1RlnSXHWp7tejonBvhkXbx4wDl9t00lpu-tUtcZtXcCe3Nfu-qjw6KMS18wWIczzv_Hrl8Q8wDJqiPYC4JA22UNXQR-0?purpose=inline" alt="阅读场景参考图" width="112">

**听完一小时的播客，却只记得几个零散观点。**

明明听到很多有价值的内容，但想回去找某个观点时，只能反复拖动进度条，很难进一步理解和整理。

Folio：将播客转化为可阅读、可摘录、可提问的逐字稿与知识画布。

Folio 希望改变的，不只是阅读的效率，更是我们与知识交互的方式。

Before

**碎片化的阅读过程**

<img src="docs/folio-readme/diagram-2.svg" alt="Folio 示意图 2" width="420">

在不同工具之间不断迁移内容与思路。

After

**一体化的思考空间**

<img src="docs/folio-readme/diagram-3.svg" alt="Folio 示意图 3" width="420">

在同一个工作台中完成从阅读到理解的全过程。

---

## 02 / 三大核心体验

## Feature 01. 一个工作台，阅读各种知识

**打破信息载体的限制，让不同形式的知识拥有统一的学习体验。**

论文、播客、公众号文章、小红书内容，虽然来自不同的信息渠道，但理解、提问、思考与整理的过程可以在同一个空间完成。

<img src="https://images.openai.com/static-rsc-4/iQGYcAJjsNAaGnMFlzk2RT6-lI6xRxgLfBJ4wS1APqGFXLI4LBEoJw8SOEhiaBnufyuNi_-6Iv2EYpITmuvcnqS6lJou2ls4zVtK4nEBuShbPhT5_mqyfwOKp3PpQTwvfhb61ewsX82rqDsIs1cFEtNXELTghQxu1WQpjQpJ4fw?purpose=inline" alt="阅读场景参考图" width="120">

**文献深度阅读**

英文原文与中文译本双窗对照、同步滚动。支持划词摘录、图表截图、AI 问答、多文献关联阅读。

<img src="https://images.openai.com/static-rsc-4/NOit2iY8JvD1t4UR-QcPdvgzgb7u9duxKhjqgvINEUOEoqzVuiW9WXyoGdCrampCj8TuCIpRIiTQo0v5TTlfVgAckIOYTTvf0K0KVa4D91nzPW9px9s-bWBwswefhtTKTMFzC9fY6P4_vb14D4_jHrqxkAnU6PrXvSi7uaebpuI?purpose=inline" alt="阅读场景参考图" width="120">

**把播客变成可阅读的知识**

导入公开播客链接，借助飞书妙记生成带时间戳的完整逐字稿，还可以将播客内容整理为层级知识节点。

<img src="https://images.openai.com/static-rsc-4/i2mZ5ClIRYsT_YjwXy20kgvyrkBXqQtsbXl4QFBXLTPsmv4y_Rp3nUIuZSTzUTomjHWHXCkwAqCeKcPkFQaFe_ReZPibP4UIu4oZKsu5GOfKOe62eNFhPZAReuRWropowyFMK0AH6xXG6QsX9B0S49yETqMG3tzMK2f5k-670LY?purpose=inline" alt="阅读场景参考图" width="120">

**网页文章采集**

通过浏览器扩展，将公众号、小红书及普通网页中可访问的正文与图片采集到工作台，进入统一的深度阅读流程。

以上为各类阅读场景的视觉参考，并非 Folio 实际界面截图。

![Folio 网页文章阅读、项目目录和思考画布](docs/folio-readme/article-workspace.webp)

## Feature 02. 在画布上，与 AI 一起思考

**让每一个疑问，都有自己的探索路径。**

这是 Folio 最核心的交互创新。

当你在阅读过程中遇到不理解的概念、值得深入的观点，或者产生新的想法时，只需要划选原文，便可以在当前阅读情境下向 AI 提问。

AI 的回答不再只是出现在一条线性对话中，而是可以成为画布上的知识节点。

核心交互演示 · 从原文到思考节点

![选中文字后快捷高亮并生成节点，再在画布上调整和连接节点](docs/folio-readme/highlight-and-connect.gif)

正在阅读 · Agent Memory

Episodic memory stores experiences, while semantic memory captures general knowledge and facts.

**Episodic memory stores experiences**

直接摘录

总结概括

问问 AI

新建画布节点

**什么是 Episodic Memory？**

经历记忆用于保存 Agent 或用户过去发生过的具体事件，包括情境、行为与结果。

关联原文 · 可返回出处

探索分支 A

**它与 Semantic Memory 有什么区别？**

探索分支 B

**它如何应用到 Personal Agent？**

你可以基于一个回答不断追问，也可以随时开启一个新的探索分支。不同分支保留各自的思考上下文，避免不同问题之间的讨论相互干扰。

### 从线性对话到非线性思考

FOLIO / INTERACTION PARADIGM

让 AI 对话更接近人的思考方式

传统 AI 对话

<img src="docs/folio-readme/diagram-4.svg" alt="Folio 示意图 4" width="420">

思考只能沿时间顺序展开，不同问题被压进同一条聊天记录。

Folio 画布式探索

<img src="docs/folio-readme/diagram-5.svg" alt="Folio 示意图 5" width="420">

每个疑问都能独立展开、继续追问，并与其他知识建立连接。

### 两种互补的 AI 协同方式

Folio 不仅提供节点问答，还提供独立的项目级 AI 对话。

| | 节点级 AI | 项目级 AI |
|---|---|---|
| 使用场景 | 理解一个概念、追问一个问题 | 综合理解整篇文章或多份资料 |
| Context | 当前节点、祖先分支、相关原文 | 项目原始资料、项目对话及选定画布范围 |
| 输出方式 | 直接形成知识节点 | 对话回答，可将内容拖入画布 |
| 核心价值 | 局部深入探索 | 全局综合思考 |

既可以深入一棵树，也可以回头观察整片森林。

---

## Feature 03. 让阅读成果成为真正属于你的知识

**不止保存 AI 的答案，更要保存自己的思考。**

在 Folio 中，原文摘录、AI 解释、个人笔记、图片、知识关联，都可以成为画布的一部分。

一张逐渐生长的个人知识画布

![Folio 实拍界面，展示节点大纲、层级和关联线](docs/folio-readme/canvas-outline.webp)

原文知识

AI 辅助理解

个人思考与应用

*Folio 实拍：通过节点大纲定位内容，在画布上组织节点层级与关联。*

阅读结束后，可以将知识画布同步到飞书知识库。节点标题、正文、层级、引用和图片被整理成结构化文档，而不是一张无法继续编辑的静态思维导图。

**探索时 · Folio**

<img src="docs/folio-readme/diagram-7.svg" alt="Folio 示意图 7" width="420">

非线性的思考与自由探索

**沉淀时 · 飞书**

![飞书知识库中已同步的 Folio 文档，展示正文、配图和章节结构](docs/folio-readme/feishu-knowledge.gif)

结构化、可回顾的个人知识文档

你也可以直接在飞书文档中通过评论继续向 AI 提问，或者将阅读成果导出为 Markdown、图片及完整项目备份。

**让思考发生在画布上，让知识积累在自己的知识库中。**

---

## 03 / 核心产品链路

## From Reading to Understanding

从获取知识，到理解知识，再到将知识变成自己的。

FOLIO / LEARNING WORKFLOW

从信息输入，到个人知识

<img src="docs/folio-readme/diagram-9.svg" alt="Folio 示意图 9" width="420">

图 1 · Folio 深度阅读链路。阅读不是单向的消费过程，用户可以随时返回原文、继续提问或重新组织自己的理解。

## 04 / 核心智能机制

## Context-aware Reading

传统 AI 对话通常需要用户手动复制资料、解释背景、描述之前讨论过的问题。

而 Folio 将 AI 放进当前阅读情境中，让用户更自然地表达疑问。

FOLIO / CONTEXT-AWARE INTELLIGENCE

AI 不只是回答你的问题，也理解你正在读什么。

<img src="docs/folio-readme/diagram-10.svg" alt="Folio 示意图 10" width="420">

图 2 · Folio 情境感知式 AI 协同机制。节点问答与项目级对话采用不同的上下文范围。

Folio 的 AI 协同建立在三个设计原则上：

| 设计原则 | 用户体验 |
|---|---|
| **Context-aware 情境感知** | 不需要每次重新向 AI 解释正在阅读什么、之前问过什么 |
| **Source-grounded 原文关联** | 回答可按需查阅项目资料，用户能够回到原文核对 |
| **Human-led 人主导思考** | AI 帮助解释和探索，用户决定问题、思考方向及最终知识结构 |

AI 不是替用户读完整篇文章并直接给出结论，而是降低理解过程中的障碍，帮助用户沿着自己的问题深入探索。

---

## 05 / Aha Moment

## 原来一篇难懂的论文，可以这样读。

**01 · 从一个不理解的概念开始**

你正在阅读一篇关于 Personal Agent 的英文论文，通过双语对照阅读，遇到了一个不理解的问题。

为什么 Agent 需要区分 Episode 和 Profile？它们不都是记忆吗？

**02 · 不离开原文，直接向 AI 提问**

划选相关内容，点击「问问 AI」。AI 结合当前文献解释两个概念之间的区别，回答直接形成一个知识节点，并保留原文出处。

**03 · 从一个问题，展开多个探索方向**

你突然又想到三个问题。

这两种记忆分别是怎么形成的？

在 Agent 运行时，什么时候会调用它们？

如果应用到我自己的项目中，应该如何设计？

每个问题独立形成一条分支，你可以自由切换探索方向，而不用在长长的聊天记录中来回寻找。

**04 · 将 AI 的解释变成自己的理解**

你在画布中添加自己的思考，将理论、案例和实际项目建立关联。

原本陌生的概念，逐渐成为自己能够理解和使用的知识。

**05 · 让整个思考过程沉淀下来**

阅读结束，将整理后的知识画布同步到飞书。

下次回顾时，你看到的不再只是一篇论文或一长串 AI 聊天记录，而是自己从不理解到理解的整个思考过程。

从「我读过这篇文章」，到「我能够解释它，并将它用到自己的项目中」。

**这就是 Folio 希望带来的改变。**

---

## 06 / 从 Folio 到 DropIn

## 构建属于自己的个人知识飞轮

我建议在 Folio README 的末尾增加两个项目之间的关系介绍。这可以帮助别人理解，你并不是在开发两个彼此无关的 AI 产品，而是在探索一个完整的个人知识系统。

<img src="docs/folio-readme/diagram-11.svg" alt="Folio 示意图 11" width="420">

两个产品的长期协同愿景，不代表所有跨产品能力均已上线。

| 产品 | 定位 | 核心价值 |
|---|---|---|
| DropIn | 主动式个人知识助手 | 让知识在合适的时候找到你 |
| Folio | AI 协同深度阅读工作台 | 让你真正理解并消化知识 |
| 飞书知识库 | 个人知识沉淀空间 | 让学习成果持续积累和复用 |

DropIn 负责让学习自然地发生，Folio 负责让学习真正产生价值。

两者共同探索从知识获取、知识理解到知识应用的完整闭环。

---

## 07 / 开始使用

本机版需要 Node.js 22.16+。

macOS 用户可以双击项目目录中的 `start.command`，也可以通过终端运行：

```bash
npm run dev
```

打开 [http://127.0.0.1:4318](http://127.0.0.1:4318)，进入 Folio 阅读工作台。

支持已登录的 Codex 作为本机 AI 阅读助手，也支持 OpenAI 兼容 API。播客转写、飞书同步及完整 PDF 翻译需要相应的服务授权或本机环境配置。

更多信息：[浏览器扩展](https://github.com/1491720837-prog/-Folio-/tree/main/browser-extension) · [部署与迁移](https://github.com/1491720837-prog/-Folio-/blob/main/DEPLOYMENT.md)。

---

**页间 Folio — Read. Think. Connect.**

让阅读留下思考。

让思考建立连接。

让知识真正成为自己的。


[原有功能与工程说明](https://github.com/1491720837-prog/-Folio-/blob/2864291cdd2bdb32d408f6f9529a412ff8cc6f71/README.md) · [AI 接手说明](docs/AI-HANDOFF.md)
