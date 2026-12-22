# 手账图标库

[打开离线图标库](icon-library.html) · [AI 助手图标](icon-library.html#agent) · [模型标志](icon-library.html#模型标志) · [AI 编程工具](icon-library.html#AI%20编程工具) · [导航图标画法](navigation-icons.md) · [贴纸字标画法](wordmark.md)

用下表定位单个 SVG（可缩放矢量图）。浏览器直接打开图标库就能搜索、预览、复制源码或下载。图标库内嵌了全部图形，单独带走这个网页也能离线使用。做项目时，请从技能的 `assets/` 取文件，保留原图和许可注释。

## 选用和搭配

- **模型标志**。在模型选择器里把图形和产品名并排放，建议 20–24 像素。搜“小米”或“MiMo”都能定位同一枚。切到“模型标志”再搜 GPT，可以排除同名角色头像。手账版供界面插画使用，需要官方标识时请采用各品牌提供的原件。

- **智能体工具栏**。在“AI 助手”集合里按会话互动、任务执行、智能体配置、界面设置和浏览器权限挑选。可搜“查找文件”“搜索内容”“MCP”或英文文件名。侧栏建议 20–24 像素，密集的执行记录建议 16–20 像素。预览面板可对照明暗背景和四档原尺寸。深色页面先检查轮廓与底色的对比度，必要时给按钮加浅色底。
- **按动作区分相近入口**。搜索会话、查找文件、搜索内容和联网搜索各有独立图形。选择时先确认搜索范围。记忆设置、记忆范围、已保存的记忆也分开提供。不要用图形代替权限状态或审批文字。
- **动效**。库内交互与状态动效图标（含[明暗主题](../assets/icons/agent/display/light-dark.svg)、[折叠侧栏](../assets/icons/agent/display/sidebar.svg)、[复制消息](../assets/icons/agent/chat/copy-message.svg)、[语音合成](../assets/icons/agent/display/speech-synthesis.svg)、[语音输入](../assets/icons/agent/chat/voice-input.svg)、[重新生成](../assets/icons/agent/chat/retry-reply.svg)、[等待审批](../assets/icons/agent/run/approval.svg)、[活动动画](../assets/icons/agent/display/activity-animation.svg)、[通知提醒](../assets/icons/agent/display/notifications.svg)、[置顶会话](../assets/icons/agent/chat/pin-chat.svg)、[点赞消息](../assets/icons/agent/chat/like-message.svg)、[点踩消息](../assets/icons/agent/chat/dislike-message.svg)、[我的收藏](../assets/icons/saved.svg)、[发送消息](../assets/icons/agent/chat/send-message.svg)、[上下文容量](../assets/icons/agent/run/context-window.svg)、[定时任务](../assets/icons/agent/chat/schedule.svg)与[爱心场记板](../assets/icons/stickers/clapperboard.svg)）均支持在浏览器中单独打开并点击切换或试播。图标库里点击带 ⇄ 的卡片或大图切换，复制和下载都保留完整状态。[思考过程](../assets/icons/agent/run/reasoning.svg)的三点依次轻跳，适合在等待回复时展示。所有动效均遵守系统的减少动态效果偏好。

- **贴在按钮右边**。搜索“场记板”或“勾选文件”，选“封面组合”就有同色回环虚线、右倾 11° 的主贴纸和金色双星。组合宽高比为 148 ∶ 62，建议宽 148–210 像素。窄屏可直接换成对应的“主题贴纸”。
- **自己拼一套**。按 [回环虚线](../assets/icons/ornaments/loop-trail.svg)、[主贴纸](../assets/icons/stickers/clapperboard.svg)、[双星](../assets/icons/ornaments/twinkles.svg) 顺序摆放。以宽 148 像素为例，虚线宽 76，透明度 0.86，间隔 2，主贴纸宽 46，双星宽 23 放右上角。改虚线根元素的 `color` 匹配按钮色。给贴纸加一圈白边和轻投影。场记板的 `.clap` 是可单独转动的上板，转轴在局部坐标 `11px 33px`。
- **导航与标签**。彩色导航图标建议显示在 20–24 像素。小标签、翻页按钮和搜索框用简洁线标。内联的线标随 `currentColor` 取色，外引图片请在文件根元素设置 `color`。胶带从原站样式转成了独立图形，文字叠在中间，保留两端撕边。
- **嵌入**。优先使用 `<img>` 隔离每个图形的内部标识。头像、字标或胶带若需多次内联，给每个实例的 `id` 和对应引用加相同的唯一前缀，并隔离样式。纯装饰用空的替代文本，独立图标按钮要给出操作名称。头像保留了原图的 `data-closed` 闭眼路径，静态文件不自动眨眼。

将组合文件复制到项目的 `images/` 后可直接使用。

```html
<img src="./images/clapperboard-trail.svg" width="148" height="62" alt="">
```

### 在项目里使用圆环

等待时间未知时用[加载圆环](../assets/icons/agent/run/loading-ring.svg)，短弧默认每秒转一圈。任务有明确进度时用[进度圆环](../assets/icons/agent/run/progress-ring.svg)，从正上方顺时针填充。两枚都留有透明中心，深色底用浅色弧，浅色底用靛色弧。系统要求减少动态效果时，短弧停住，百分比直接切换。

在[图标库](icon-library.html#任务执行)搜索“圆环”，选中“进度圆环”后拖动滑杆或输入 0–100 的数字。预览保留一位小数。复制源码、下载文件都会带上所选进度。复制相对路径指向原文件，默认值为 64。用外部图片展示固定值时，给深色容器设置 `color-scheme: dark`。

实时进度请把 SVG 内联到页面，给它的根元素设置 `--progress`，传数字，不加百分号。下面的函数在任务进度回调里调用。需要自定义外观时，在根元素设置 `--ring-color`，加载圆环还支持用 `--ring-speed` 指定一圈的时长。

```js
function updateRing(svg, percent) {
  if (!Number.isFinite(percent)) return
  const value = Math.max(0, Math.min(100, percent))
  svg.style.setProperty('--progress', String(value))
  svg.setAttribute('aria-valuenow', String(value))
}
const ring = document.querySelector('.sb-progress-ring')
ring.setAttribute('role', 'progressbar')
ring.setAttribute('aria-label', '任务进度')
updateRing(ring, 72.5)
```

### 在项目里切换图标

普通 `<img>` 不向 SVG 内部传递点击。要跟随应用状态平滑过渡，把源文件里的 `<svg>…</svg>` 直接放进按钮，保留样式和分组。外层按钮的 `aria-pressed` 控制图形。默认显示月亮、左箭头或复制双页，设为 `true` 时显示太阳、右箭头或已复制对勾。由应用的主题、侧栏或复制状态驱动该值，图标本身不修改设置。

```html
<button type="button" aria-label="浅色主题" aria-pressed="false">
  <!-- 将 light-dark.svg 完整内联到这里 -->
</button>
```

只需要固定状态时，可以用 `<img src="./light-dark.svg#sb-sun" alt="太阳">`、`<img src="./sidebar.svg#sb-right" alt="右箭头">`、`<img src="./copy-message.svg#sb-copied" alt="已复制">` 或 `<img src="./speech-synthesis.svg#sb-playing" alt="正在播放">`（外部图片也能直接触发声波播放动效）。直接使用文件名则显示默认静止状态。

控制交互与进行中动效图标时，除按钮 `aria-pressed="true"` 或对应锚点外，均可统一给内联 `<svg>` 设置 `data-active="true"`（或各图标专属属性如 `data-playing` / `data-recording` / `data-pinned` / `data-liked` / `data-saved` / `data-sending` / `data-alarm` / `data-clapping` 等）。[上下文容量](../assets/icons/agent/run/context-window.svg)还支持像进度圆环一样通过 CSS 变量 `--usage`（`0–100`，默认 `78`）实时驱动三格水位，超过 `85` 自动点亮顶格珊瑚红预警：

```js
function setActiveMotion(svg, active) {
  svg.dataset.active = active ? 'true' : 'false'
}
function setContextUsage(svg, percent) {
  const value = Math.max(0, Math.min(100, percent))
  svg.style.setProperty('--usage', String(value))
}
```

### 手账版模型标志的画法

先看对应产品的图形，找出缩小后仍能认出的轮廓。画在 32 × 32 的透明画布上，四边至少留 1 个单位，深靛色描边用圆角。用品牌色的浅色版本填大面，留一处高光。把图放到明暗底的 16、20、24、32 像素预览中，检查孔洞、转角和留白。

- **交织图形**。GPT 用六段旋转的薄荷色带围出中心六边形。Meta 先画完整双环，补画交叉处的前景边线，再铺天蓝内线，避免两股色带在中间粘住。
- **星形与轮廓**。Claude 保留长短错落的放射线，Gemini 将四色分区放进一颗四芒星。DeepSeek 靠尾鳍和奶白色肚皮区分头尾。
- **字母图形**。保留 GLM 的分段斜线、Kimi 的弯脚与蓝色水滴。小米 MiMo 的四个字形分两行排，给笔画留出间隙。
- **补充标志**。[豆包 Seed](https://seed.bytedance.com/zh/) 沿用字节跳动的四根斜切色柱，把小星放在中间的空隙里。[GitHub](https://brand.github.com/foundations/logo) 用浅紫底托起奶油色猫咪，尾巴和身体连成一笔，给小尺寸留下清楚的轮廓。

造型参考来自 [DeepSeek](https://www.deepseek.com/)、[Claude](https://claude.com/)、[Gemini](https://gemini.google/)、[Grok](https://x.ai/brand)、[OpenAI](https://openai.com/brand/)、[千问](https://qwen.ai/)、[智谱](https://z.ai/)、[Kimi](https://www.kimi.com/)、[MiniMax](https://www.minimax.io/)、[小米 MiMo](https://mimo.mi.com/) 和 [Meta](https://about.fb.com/news/2021/10/facebook-company-is-now-meta/)。

### AI 编程工具

产品名和厂商名分开查找。编程工具放在 `assets/icons/coding/`，每枚都是透明底、32 × 32 的独立矢量图。选一处能在侧栏里看清的特征，缩小后优先保留轮廓。以下是非官方手账版，链接指向造型参考。

- [Codex](https://openai.com/codex/) 把命令提示符放进蓝色云朵，云底叠一层淡紫。[Claude Code](https://claude.com/product/claude-code) 沿用终端里的像素小螃蟹 Clawd，保留方眼和四条短腿。
- [Cursor](https://cursor.com/brand) 用三块紫色切面衬出奶白指针。[TRAE](https://www.trae.ai/) 用薄荷绿框和两颗菱形，保留左下角缺口。
- [GitHub Copilot](https://github.com/primer/octicons/blob/main/icons/copilot-24.svg) 参考导航图标，给护目镜加浅蓝镜片和两道反光。[Antigravity](https://antigravity.google/) 把彩色拱形拆成四块平涂色，留出下方的弧线。
- [npm](https://www.npmjs.com/package/scrapbook-icons) 保留横向红色字牌和白色小写字母，用深靛描边和金色四芒星装饰右上角。

## 来源与更新

- `assets/icons/agent/` 下的图形按中文功能名和手账导航规范独立绘制，保留透明底和 32 × 32 画布。扩充时放在对应子目录，文件名在整个库中保持唯一。索引中的分类名称决定分组，目录前缀决定是否收进“AI 助手”。

- MCP（模型上下文协议）图标参考[官方仓库中的标志](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/blog/static/favicon.svg)重绘，是非官方手账版。用紫色勾出外侧双拱和折尾，薄荷绿描出内环，右下角点一颗金色四芒星。通用连接或电源入口可选用原来的“插头”。
- 导航、贴纸、字标、点缀和头像整理自 AI 公寓。角色形象设定参考 [ZipZipPipe](https://space.bilibili.com/4168597)，使用相关角色时保留来源说明。
- “通用线标”以及“精选星光书”用到 Lucide 1.53.0 图标，相关文件内保留了许可文本。见[原始许可](../assets/icons/lucide/LICENSE.txt)。
- 新增时先查重。把自包含、无脚本的 SVG 放入相应目录，使用小写英文和短横线命名。按下表格式加一行，填入常搜的中英文别名和用途。表中顺序就是预览顺序。只收录可信文件。
- 在技能根目录执行 `python -X utf8 scripts/build-icon-library.py`，确认没有缺失、重复或未登记的图形，再打开网页核对实际显示。修改图形时编辑原文件，无需手改网页中的数据。

## 文件索引

| 名称与源文件 | 分类 | 搜索词 |
| --- | --- | --- |
| [新建会话](../assets/icons/agent/chat/new-chat.svg) | 会话互动 | 新增 对话 聊天 开始 新聊天 添加 conversation |
| [搜索会话](../assets/icons/agent/chat/search-chat.svg) | 会话互动 | 查找聊天 记录 历史 对话 检索 |
| [定时任务](../assets/icons/agent/chat/schedule.svg) | 会话互动 | 计划任务 自动化 提醒 闹钟 时钟 日历 automation timer |
| [朋友圈](../assets/icons/agent/chat/moments.svg) | 会话互动 | 社交 分享 动态 好友 feed friends |
| [游戏中心](../assets/icons/agent/chat/game-center.svg) | 会话互动 | 游戏手柄 娱乐 gamepad |
| [发送消息](../assets/icons/agent/chat/send-message.svg) | 会话互动 | 提交 纸飞机 聊天 发送 send |
| [添加附件](../assets/icons/agent/chat/attach-file.svg) | 会话互动 | 上传文件 插入 附件 回形针 upload attachment |
| [语音输入](../assets/icons/agent/chat/voice-input.svg) | 会话互动 | 录音 麦克风 听写 说话 microphone |
| [停止生成](../assets/icons/agent/chat/stop-reply.svg) | 会话互动 | 暂停 中断 取消 停止回复 cancel |
| [重新生成](../assets/icons/agent/chat/retry-reply.svg) | 会话互动 | 重试 重新回答 刷新 regenerate |
| [编辑消息](../assets/icons/agent/chat/edit-message.svg) | 会话互动 | 更改 修改对话 改写 |
| [复制消息](../assets/icons/agent/chat/copy-message.svg) | 会话互动 | 复制 复制文本 剪贴板 已复制 切换 动画 copy clipboard |
| [分支对话](../assets/icons/agent/chat/branch-chat.svg) | 会话互动 | 分叉 分支 新支线 复制会话 派生 fork branch |
| [压缩上下文](../assets/icons/agent/chat/compact-context.svg) | 会话互动 | 压缩 折叠 摘要 精简上下文 整理对话 compact summarize |
| [分享对话](../assets/icons/agent/chat/share-chat.svg) | 会话互动 | 分享 导出 转发 卡片 链接 导出对话 share export |
| [点赞消息](../assets/icons/agent/chat/like-message.svg) | 会话互动 | 点赞 好评 喜欢 满意 反馈 竖大拇指 like thumbs up |
| [点踩消息](../assets/icons/agent/chat/dislike-message.svg) | 会话互动 | 点踩 差评 不满意 反馈 倒大拇指 dislike thumbs down |
| [撤销](../assets/icons/agent/chat/undo.svg) | 会话互动 | 撤回 回退 还原 返回上一步 undo |
| [重做](../assets/icons/agent/chat/redo.svg) | 会话互动 | 恢复 重做 前进 下一步 redo |
| [提及引用](../assets/icons/agent/chat/mention.svg) | 会话互动 | 提及 艾特 引用 上下文引用 at sign mention |
| [链接](../assets/icons/agent/chat/link.svg) | 会话互动 | 网址 链接 超链接 关联 link url |
| [公告通知](../assets/icons/agent/chat/announcement.svg) | 会话互动 | 公告 广播 喇叭 扩音器 更新通知 megaphone announcement |
| [随机骰子](../assets/icons/agent/chat/dice.svg) | 会话互动 | 骰子 随机 手气 抽签 趣味 dice random |
| [热门趋势](../assets/icons/agent/chat/flame.svg) | 会话互动 | 热门 火焰 热度 爆款 推荐 flame hot trending |
| [置顶会话](../assets/icons/agent/chat/pin-chat.svg) | 会话互动 | 固定聊天 图钉 收藏 |
| [归档会话](../assets/icons/agent/chat/archive-chat.svg) | 会话互动 | 收纳 存档 对话 |
| [会话历史](../assets/icons/agent/chat/chat-history.svg) | 会话互动 | 历史记录 聊天记录 最近对话 |
| [清空会话](../assets/icons/agent/chat/clear-chat.svg) | 会话互动 | 删除对话 清除消息 垃圾桶 delete |
| [思考过程](../assets/icons/agent/run/reasoning.svg) | 任务执行 | 推理 深度思考 正在思考 三点 跳动 动画 等待 分析 想法 thinking |
| [加载圆环](../assets/icons/agent/run/loading-ring.svg) | 任务执行 | 加载中 旋转 循环 动画 等待 不确定进度 转圈 spinner loading |
| [进度圆环](../assets/icons/agent/run/progress-ring.svg) | 任务执行 | 百分比 进度条 完成度 数值 输入 环形 动画 进度环 percent progress |
| [活动九宫格](../assets/icons/agent/run/activity-grid.svg) | 任务执行 | 过程展示 活动动画 九宫格 蛇形 加载中 运行中 动画 grid spinner |
| [活动莫比乌斯环](../assets/icons/agent/run/activity-mobius.svg) | 任务执行 | 过程展示 活动动画 莫比乌斯环 无穷 无限 循环 加载中 动画 mobius infinity |
| [活动四叶星](../assets/icons/agent/run/activity-clover.svg) | 任务执行 | 过程展示 活动动画 四叶草 彩色 旋转 呼吸 加载中 动画 clover petals |
| [活动彩珠波](../assets/icons/agent/run/activity-beads.svg) | 任务执行 | 过程展示 活动动画 彩珠 三点 跳动 波浪 加载中 动画 beads dots |
| [读取文件](../assets/icons/agent/run/read-file.svg) | 任务执行 | 阅读 打开 文本 查看 read |
| [查找文件](../assets/icons/agent/run/find-file.svg) | 任务执行 | 查找目录 文件夹 搜索文件 glob folder |
| [搜索内容](../assets/icons/agent/run/search-content.svg) | 任务执行 | 代码搜索 搜索代码 全文检索 查找文本 grep code |
| [编辑文件](../assets/icons/agent/run/edit-file.svg) | 任务执行 | 修改文件 补丁 patch |
| [写入文件](../assets/icons/agent/run/write-file.svg) | 任务执行 | 新建文件 保存文件 创建文档 save |
| [删除文件](../assets/icons/agent/run/delete-file.svg) | 任务执行 | 移除文件 删除文档 移除 delete remove file |
| [读图](../assets/icons/agent/run/read-image.svg) | 任务执行 | 读取图片 识图 视觉 图像 vision |
| [生成图片](../assets/icons/agent/run/generate-image.svg) | 任务执行 | 生图 绘图 画图 图像生成 AI绘画 generate image |
| [上传文件](../assets/icons/agent/run/upload-file.svg) | 任务执行 | 上传 导入 文件上传 提交文件 upload |
| [视频](../assets/icons/agent/run/video.svg) | 任务执行 | 录像 影像 影片 摄影机 video |
| [警告提示](../assets/icons/agent/run/warning.svg) | 任务执行 | 警告 提醒 注意 风险 异常 warning alert |
| [信息说明](../assets/icons/agent/run/info.svg) | 任务执行 | 信息 详情 提示 说明 info |
| [帮助说明](../assets/icons/agent/run/help.svg) | 任务执行 | 帮助 问号 文档 常见问答 help question |
| [执行命令](../assets/icons/agent/run/terminal.svg) | 任务执行 | 命令行 终端 运行脚本 shell bash command |
| [Git 分支](../assets/icons/agent/run/git-branch.svg) | 任务执行 | 版本控制 代码分支 提交 合并 git branch commit |
| [调试排错](../assets/icons/agent/run/debug.svg) | 任务执行 | 调试 抓虫 排查 缺陷 断点 瓢虫 debug bug |
| [上下文容量](../assets/icons/agent/run/context-window.svg) | 任务执行 | 上下文 窗口 令牌 用量 内存条 token context window |
| [抓取网页](../assets/icons/agent/run/web-fetch.svg) | 任务执行 | 获取网页 网络请求 请求网页 读取网页 |
| [更新待办](../assets/icons/agent/run/todo.svg) | 任务执行 | 任务清单 进度 计划 勾选 checklist plan |
| [工具调用](../assets/icons/agent/run/tools.svg) | 任务执行 | 工具箱 工具 执行函数 function calling tool |
| [等待审批](../assets/icons/agent/run/approval.svg) | 任务执行 | 申请权限 确认 询问用户 授权批准 ask |
| [审查改动](../assets/icons/agent/run/review.svg) | 任务执行 | 代码审查 差异 对比 变更 diff |
| [执行失败](../assets/icons/agent/run/task-failed.svg) | 任务执行 | 报错 异常 错误 失败 error |
| [执行完成](../assets/icons/agent/run/task-done.svg) | 任务执行 | 任务成功 已完成 通过 结果 success |
| [模型设置](../assets/icons/agent/setup/models.svg) | 智能体配置 | 模型管理 模型配置 模型服务 大模型 model LLM |
| [角色管理](../assets/icons/agent/setup/characters.svg) | 智能体配置 | 角色卡 角色设置 人设 角色扮演 persona |
| [角色商店](../assets/icons/agent/setup/character-market.svg) | 智能体配置 | 角色卡市场 角色市场 商城 |
| [子代理](../assets/icons/agent/setup/subagent.svg) | 智能体配置 | 子智能体 子任务 多代理 协作 子助手 sub-agent |
| [技能](../assets/icons/agent/setup/skill.svg) | 智能体配置 | 加载技能 技能管理 skills |
| [记忆设置](../assets/icons/agent/setup/memory.svg) | 智能体配置 | 记忆 长期记忆 记忆管理 |
| [记忆范围](../assets/icons/agent/setup/memory-scope.svg) | 智能体配置 | 记忆分层 全局偏好 工作区偏好 |
| [已保存的记忆](../assets/icons/agent/setup/memory-saved.svg) | 智能体配置 | 已记住 记忆条目 存储 回忆 |
| [插件](../assets/icons/agent/setup/plugins.svg) | 智能体配置 | 扩展 应用 插件管理 extensions |
| [插件市场](../assets/icons/agent/setup/plugin-market.svg) | 智能体配置 | 插件商店 扩展商店 下载 安装 |
| [MCP](../assets/icons/agent/setup/mcp.svg) | 智能体配置 | 模型上下文协议 工具连接 服务端 工具服务 协议标志 model context protocol |
| [插头](../assets/icons/agent/setup/plug.svg) | 智能体配置 | 电源 插拔 连接器 接入 充电 接口 plug connector power |
| [知识库](../assets/icons/agent/setup/knowledge.svg) | 智能体配置 | 资料 文档 笔记 检索增强 RAG library |
| [工作区](../assets/icons/agent/setup/workspace.svg) | 智能体配置 | 项目 文件夹 代码库 目录 workspace project folder |
| [提示词模板](../assets/icons/agent/setup/prompt-templates.svg) | 智能体配置 | 提示词 模板 快捷指令 变量 prompt template |
| [API 密钥](../assets/icons/agent/setup/api-key.svg) | 智能体配置 | 密钥 钥匙 令牌 凭据 鉴权 api key token |
| [数据库](../assets/icons/agent/setup/database.svg) | 智能体配置 | 数据 存储 本地库 SQLite database storage |
| [添加成员](../assets/icons/agent/setup/add-user.svg) | 智能体配置 | 新建联系人 邀请成员 添加角色 添加用户 add user invite |
| [服务配置](../assets/icons/agent/setup/services.svg) | 智能体配置 | 服务商 接口 服务地址 服务器 服务管理 API |
| [公司设置](../assets/icons/agent/setup/company.svg) | 智能体配置 | 公司管理 组织 办公室 团队 企业 team |
| [模型辅助](../assets/icons/agent/setup/model-assist.svg) | 智能体配置 | 辅助模型 智能建议 自动标题 下一句建议 |
| [常规](../assets/icons/agent/display/general.svg) | 界面设置 | 基础设置 系统设置 设置 齿轮 settings |
| [外观](../assets/icons/agent/display/appearance.svg) | 界面设置 | 皮肤 换肤 衣服 界面风格 skin |
| [偏好设置](../assets/icons/agent/display/preferences.svg) | 界面设置 | 应用偏好 调整 滑杆 参数 sliders |
| [快捷键](../assets/icons/agent/display/shortcuts.svg) | 界面设置 | 键盘 热键 组合键 键帽 keyboard shortcut hotkey |
| [通知提醒](../assets/icons/agent/display/notifications.svg) | 界面设置 | 通知 铃铛 消息提醒 提醒 红点 notification bell alert |
| [主题色](../assets/icons/agent/display/palette.svg) | 界面设置 | 调色板 颜色 界面重点色 配色 color |
| [明暗主题](../assets/icons/agent/display/light-dark.svg) | 界面设置 | 明亮 深色 浅色 暗黑 日夜模式 月亮 月牙 太阳 切换 动画 sun moon theme |
| [自定义重点色](../assets/icons/agent/display/accent-picker.svg) | 界面设置 | 吸管 取色器 取色 窗口底色 内容底色 面板底色 eyedropper |
| [过程展示](../assets/icons/agent/display/process-view.svg) | 界面设置 | 模型工作过程 工作进度 时间线 步骤 timeline |
| [活动动画](../assets/icons/agent/display/activity-animation.svg) | 界面设置 | 动效 加载中 运行中 风车 loading |
| [消息排版](../assets/icons/agent/display/message-layout.svg) | 界面设置 | 字体 文本样式 正文 字号 格式 typography markdown |
| [个人资料](../assets/icons/agent/display/profile.svg) | 界面设置 | 我的账号 用户信息 个人设置 身份证 account |
| [使用统计](../assets/icons/agent/display/usage-stats.svg) | 界面设置 | 用量 数据与统计 费用 用量统计 图表 token chart |
| [免责声明](../assets/icons/agent/display/disclaimer.svg) | 界面设置 | 条款 协议 声明 文件 签名 legal |
| [语音合成](../assets/icons/agent/display/speech-synthesis.svg) | 界面设置 | 语音朗读 扬声器 播放 声音 语音能力 正在播放 声波 切换 动画 TTS audio play |
| [播放暂停](../assets/icons/agent/display/play-pause.svg) | 界面设置 | 播放 暂停 媒体控制 开始 切换 动画 play pause |
| [静音](../assets/icons/agent/display/mute.svg) | 界面设置 | 静音 关闭声音 音量关 扬声器关 mute volume off |
| [显示隐藏](../assets/icons/agent/display/visibility.svg) | 界面设置 | 显示 隐藏 眼睛 密码可见 预览 切换 动画 eye show hide |
| [语言切换](../assets/icons/agent/display/languages.svg) | 界面设置 | 语言 翻译 国际化 多语言 中英文 language i18n translate |
| [分栏布局](../assets/icons/agent/display/split-layout.svg) | 界面设置 | 分栏 双栏 布局 视图 columns split layout |
| [开关电源](../assets/icons/agent/display/power.svg) | 界面设置 | 开关 启用 停用 电源 切换 动画 power toggle |
| [连接手机](../assets/icons/agent/display/connect-phone.svg) | 界面设置 | 渠道 手机 移动端 无线 配对 mobile |
| [折叠侧栏](../assets/icons/agent/display/sidebar.svg) | 界面设置 | 收起侧边栏 展开侧栏 切换面板 布局 导航 左右箭头 动画 panel toggle |
| [浏览器控制](../assets/icons/agent/web/browser-control.svg) | 浏览器权限 | 网页操作 鼠标 网页控制 指针 cursor |
| [浏览器行为](../assets/icons/agent/web/browser-behavior.svg) | 浏览器权限 | 浏览偏好 浏览器设置 地球 访问网络 |
| [会话登录方式](../assets/icons/agent/web/session-login.svg) | 浏览器权限 | 用户登录 登录设置 账户 登陆 sign-in |
| [人工验证时请求接管](../assets/icons/agent/web/human-takeover.svg) | 浏览器权限 | 人工接管 请求协助 等待用户 手动验证 验证码 human |
| [网页操作权限](../assets/icons/agent/web/web-permission.svg) | 浏览器权限 | 授权 安全 盾牌 隐私 安全策略 security |
| [密码](../assets/icons/agent/web/password.svg) | 浏览器权限 | 口令 密码填写 密钥 锁 凭据 lock |
| [验证码](../assets/icons/agent/web/verification-code.svg) | 浏览器权限 | 一次性密码 短信验证 双重验证 OTP |
| [银行卡与支付](../assets/icons/agent/web/payment.svg) | 浏览器权限 | 银行卡 信用卡 付款 支付操作 card |
| [网站数据](../assets/icons/agent/web/site-data.svg) | 浏览器权限 | 浏览器缓存 网页数据 饼干 Cookie cookies |
| [联网搜索](../assets/icons/agent/web/web-search.svg) | 浏览器权限 | 网页搜索 互联网 网络检索 在线查询 搜索引擎 |
| [新建网页](../assets/icons/agent/web/new-tab.svg) | 浏览器权限 | 新标签页 打开页面 标签 浏览器 |
| [下载文件](../assets/icons/agent/web/download-file.svg) | 浏览器权限 | 文件下载 保存到本地 下载来源 |
| [每会话独立](../assets/icons/agent/web/isolated-login.svg) | 浏览器权限 | 隔离登录 独立登录 隐私 匿名 无痕 private |
| [共享登录](../assets/icons/agent/web/shared-login.svg) | 浏览器权限 | 共享会话 登录状态 跨会话 同步 分享 |
| [打开外部链接](../assets/icons/agent/web/external-link.svg) | 浏览器权限 | 在浏览器中打开 跳转 外链 新窗口 open |
| [退出登录](../assets/icons/agent/web/logout.svg) | 浏览器权限 | 登出 退出账号 注销 离开 logout sign-out |
| [DeepSeek](../assets/icons/providers/logo-deepseek.svg) | 模型标志 | 深度求索 鲸鱼 deep seek 品牌 厂商 服务商 |
| [Claude](../assets/icons/providers/logo-claude.svg) | 模型标志 | Anthropic 克劳德 放射星 品牌 厂商 服务商 |
| [Gemini](../assets/icons/providers/logo-gemini.svg) | 模型标志 | Google 谷歌 DeepMind 双子座 四芒星 品牌 厂商 服务商 |
| [Grok](../assets/icons/providers/logo-grok.svg) | 模型标志 | xAI x.ai 格罗克 品牌 厂商 服务商 |
| [GPT](../assets/icons/providers/logo-gpt.svg) | 模型标志 | OpenAI ChatGPT open ai 花结 品牌 厂商 服务商 |
| [Qwen](../assets/icons/providers/logo-qwen.svg) | 模型标志 | 阿里巴巴 阿里云 千问 通义千问 Alibaba 通义 品牌 厂商 服务商 |
| [GLM](../assets/icons/providers/logo-glm.svg) | 模型标志 | 智谱 智谱清言 智谱华章 Zhipu Z.ai ZAI ChatGLM 品牌 厂商 服务商 |
| [Kimi](../assets/icons/providers/logo-kimi.svg) | 模型标志 | 月之暗面 Moonshot AI 品牌 厂商 服务商 |
| [MiniMax](../assets/icons/providers/logo-minimax.svg) | 模型标志 | 稀宇科技 海螺 AI mini max 品牌 厂商 服务商 |
| [MiMo](../assets/icons/providers/logo-mimo.svg) | 模型标志 | 小米 Xiaomi 小米大模型 品牌 厂商 服务商 |
| [Meta](../assets/icons/providers/logo-meta.svg) | 模型标志 | Llama Facebook 脸书 无限环 品牌 厂商 服务商 |
| [Doubao Seed](../assets/icons/providers/logo-doubao-seed.svg) | 模型标志 | 豆包 豆包Seed DoubaoSeed 字节跳动 字节豆包 ByteDance 火山方舟 品牌 厂商 服务商 |
| [GitHub](../assets/icons/providers/logo-github.svg) | 模型标志 | GitHub Models Git Hub Octocat 章鱼猫 代码托管 开源 仓库 代码平台 品牌 厂商 服务商 |
| [GitCode](../assets/icons/providers/logo-gitcode.svg) | 模型标志 | Git Code CSDN 开源社区 代码托管 仓库 猫耳 代码平台 品牌 厂商 服务商 |
| [Ollama](../assets/icons/providers/logo-ollama.svg) | 模型标志 | 本地模型 羊驼 本地部署 local LLM 品牌 厂商 服务商 |
| [OpenRouter](../assets/icons/providers/logo-openrouter.svg) | 模型标志 | 模型路由 聚合接口 路由 API 网关 品牌 厂商 服务商 |
| [Hugging Face](../assets/icons/providers/logo-huggingface.svg) | 模型标志 | 抱抱脸 开源社区 权重 模型库 HF huggingface 品牌 厂商 服务商 |
| [Mistral](../assets/icons/providers/logo-mistral.svg) | 模型标志 | 法国大模型 Mistral AI Le Chat 品牌 厂商 服务商 |
| [Perplexity](../assets/icons/providers/logo-perplexity.svg) | 模型标志 | AI 搜索 联网问答 Sonar 品牌 厂商 服务商 |
| [Alibaba Cloud](../assets/icons/providers/logo-alibabacloud.svg) | 模型标志 | 阿里云 百炼 阿里巴巴 Alibaba Cloud DashScope 品牌 厂商 服务商 |
| [Anthropic](../assets/icons/providers/logo-anthropic.svg) | 模型标志 | Anthropic Claude 品牌 厂商 服务商 |
| [Cohere](../assets/icons/providers/logo-cohere.svg) | 模型标志 | Command R Embed Rerank 品牌 厂商 服务商 |
| [Gemma](../assets/icons/providers/logo-gemma.svg) | 模型标志 | Google 谷歌 开源模型 宝石 品牌 厂商 服务商 |
| [Volcengine](../assets/icons/providers/logo-volcengine.svg) | 模型标志 | 火山引擎 火山方舟 字节跳动 ByteDance 品牌 厂商 服务商 |
| [Yi](../assets/icons/providers/logo-yi.svg) | 模型标志 | 零一万物 01.AI Yi 模型 品牌 厂商 服务商 |
| [Codex](../assets/icons/coding/logo-codex.svg) | AI 编程工具 | OpenAI ChatGPT 编程助手 代码智能体 云朵 终端 命令行 coding |
| [Claude Code](../assets/icons/coding/logo-claude-code.svg) | AI 编程工具 | Anthropic ClaudeCode Clawd 克劳德 小螃蟹 编程助手 命令行 coding |
| [Cursor](../assets/icons/coding/logo-cursor.svg) | AI 编程工具 | Anysphere 光标 立方体 指针 编辑器 IDE coding |
| [TRAE](../assets/icons/coding/logo-trae.svg) | AI 编程工具 | 字节跳动 ByteDance SOLO 编辑器 IDE 菱形 coding |
| [GitHub Copilot](../assets/icons/coding/logo-github-copilot.svg) | AI 编程工具 | GitHubCopilot Git Hub 微软 Microsoft 护目镜 编程助手 代码补全 coding |
| [Antigravity](../assets/icons/coding/logo-antigravity.svg) | AI 编程工具 | Google 谷歌 Gemini 反重力 Anti Gravity 彩虹 编辑器 IDE coding |
| [VS Code](../assets/icons/coding/logo-vscode.svg) | AI 编程工具 | Visual Studio Code 微软 Microsoft 编辑器 代码编辑器 IDE coding |
| [Windsurf](../assets/icons/coding/logo-windsurf.svg) | AI 编程工具 | Codeium Cascade 海浪 编辑器 IDE coding |
| [Gemini CLI](../assets/icons/coding/logo-gemini-cli.svg) | AI 编程工具 | Google 谷歌 终端 命令行 编程助手 CLI coding |
| [OpenCode](../assets/icons/coding/logo-opencode.svg) | AI 编程工具 | 开源编程助手 终端 代码智能体 CLI coding |
| [Qwen Code](../assets/icons/coding/logo-qwen-code.svg) | AI 编程工具 | 通义千问 千问编程 阿里巴巴 终端 代码智能体 CLI coding |
| [npm](../assets/icons/coding/logo-npm.svg) | AI 编程工具 | Node.js JavaScript 包管理器 依赖 安装命令 软件包 注册表 发布 package manager registry install coding |
| [爱心场记板 · 轨迹](../assets/icons/sets/clapperboard-trail.svg) | 封面组合 | 屋顶电影院 四楼首映 打板 电影 开拍 片场 导演 视频 场记牌 影视 clap movie 虚线 封面 按钮 开始阅读 双星 场记板 电影板 |
| [勾选文件 · 轨迹](../assets/icons/sets/checked-paper-trail.svg) | 封面组合 | 惊天外包大案 公寓独家 文档 审核 通过 任务 完成 清单 外包 订单 委托 稿纸 document check 虚线 封面 按钮 开始阅读 双星 文件夹 打勾 对勾 |
| [柠檬汽水 · 轨迹](../assets/icons/sets/lemon-soda-trail.svg) | 封面组合 | 夏日出逃计划！ 夏日特刊 夏日 出逃 饮料 果汁 吸管 冰饮 summer drink 虚线 封面 按钮 开始阅读 双星 |
| [天台情书 · 轨迹](../assets/icons/sets/love-letter-trail.svg) | 封面组合 | 天台上的第六把椅子 天台来信 爱心 信件 书信 信封 邮件 来信 日落 mail envelope 虚线 封面 按钮 开始阅读 双星 |
| [笑脸流星 · 轨迹](../assets/icons/sets/shooting-star-trail.svg) | 封面组合 | 星星请签收 星空特刊 五角星 彗星 星空 快递 星星 轨道 愿望 meteor orbit 虚线 封面 按钮 开始阅读 双星 |
| [爱心场记板](../assets/icons/stickers/clapperboard.svg) | 主题贴纸 | 打板 电影 开拍 片场 导演 视频 场记牌 影视 clap movie 场记板 电影板 |
| [勾选文件](../assets/icons/stickers/checked-paper.svg) | 主题贴纸 | 文档 审核 通过 任务 完成 清单 外包 订单 委托 稿纸 document check 文件夹 打勾 对勾 |
| [柠檬汽水](../assets/icons/stickers/lemon-soda.svg) | 主题贴纸 | 夏日 出逃 饮料 果汁 吸管 冰饮 summer drink |
| [天台情书](../assets/icons/stickers/love-letter.svg) | 主题贴纸 | 爱心 信件 书信 信封 邮件 来信 日落 mail envelope |
| [笑脸流星](../assets/icons/stickers/shooting-star.svg) | 主题贴纸 | 五角星 彗星 星空 快递 星星 轨道 愿望 meteor orbit |
| [拍立得相机](../assets/icons/stickers/polaroid.svg) | 主题贴纸 | 相机 拍照 摄影 相册 相纸 彩虹 polaroid camera photo |
| [冰美式咖啡](../assets/icons/stickers/iced-coffee.svg) | 主题贴纸 | 咖啡 冰美式 拿铁 饮品 熬夜 赶稿 写代码 iced coffee drink |
| [复古磁带](../assets/icons/stickers/cassette.svg) | 主题贴纸 | 磁带 音乐 播客 歌单 复古 BGM cassette music audio |
| [草莓蛋糕](../assets/icons/stickers/strawberry-cake.svg) | 主题贴纸 | 蛋糕 草莓 甜点 下午茶 生日 庆典 cake dessert strawberry |
| [回环虚线](../assets/icons/ornaments/loop-trail.svg) | 点缀 | 飞行 路径 轨迹 虚线 绕圈 蝴蝶结 线条 thread dashed flight 曲线 弧线 尾迹 |
| [金色双星](../assets/icons/ornaments/twinkles.svg) | 点缀 | 星光 双闪 四芒星 按钮 亮片 闪光 |
| [标题四芒星](../assets/icons/ornaments/title-glint.svg) | 点缀 | 标题 星星 金色 闪耀 亮光 sparkle |
| [惊喜短线](../assets/icons/ornaments/title-rays.svg) | 点缀 | 强调 放射 角标 三道光 注意 标题 |
| [金黄笔刷](../assets/icons/ornaments/title-swipe.svg) | 点缀 | 手写 笔触 粗下划线 标题 荧光笔 underline |
| [眨眼星光](../assets/icons/ornaments/room-shine.svg) | 点缀 | 住户图鉴 高光 头像 双星 闪亮 wink |
| [波浪下划线](../assets/icons/ornaments/nav-wave.svg) | 点缀 | 导航 选中 水波 波浪 装饰线 tide |
| [淡黄标记](../assets/icons/ornaments/marker.svg) | 点缀 | 标题 精选 荧光笔 手划线 下划线 highlight |
| [字标大星](../assets/icons/ornaments/gold-flare.svg) | 点缀 | 星芒 四芒星 金星 闪光 黄色 |
| [珊瑚小星](../assets/icons/ornaments/coral-flare.svg) | 点缀 | 字标 四芒星 红色 高光 |
| [手绘强调线](../assets/icons/ornaments/ink-ticks.svg) | 点缀 | 字标 短线 右侧 语气 强调 笔触 |
| [精选星光书](../assets/icons/ornaments/featured-book.svg) | 点缀 | 同人精选 书本 打开书本 书页 闪光 Lucide BookOpen Sparkles |
| [首页](../assets/icons/home.svg) | 导航 | 房子 小屋 主页 屋顶 house |
| [作品库](../assets/icons/library.svg) | 导航 | 作品集 书本 书签 阅读 book |
| [住户图鉴](../assets/icons/residents.svg) | 导航 | 星光 拱门 人物 门牌 door |
| [本站说明](../assets/icons/about.svg) | 导航 | 爱心信封 说明 关于 邮件 mail |
| [我的收藏](../assets/icons/saved.svg) | 导航 | 收藏 爱心 喜欢 点赞 粉色 heart favorite |
| [活动日历](../assets/icons/calendar.svg) | 导航 | 日历 活动 日程 计划 排期 纪念日 calendar schedule event |
| [封面紫胶带](../assets/icons/tape/lavender.svg) | 纸胶带 | 波点 撕边 照片 标签 纸条 washi |
| [晴空蓝胶带](../assets/icons/tape/sky.svg) | 纸胶带 | 波点 蓝鲸 照片 标签 纸条 washi |
| [置顶红胶带](../assets/icons/tape/pinned.svg) | 纸胶带 | 置顶 波点 图钉 玫红 标签 纸条 washi |
| [短篇紫胶带](../assets/icons/tape/story.svg) | 纸胶带 | 短篇 波点 薰衣草 标签 纸条 washi |
| [剧场黄胶带](../assets/icons/tape/theater.svg) | 纸胶带 | 小剧场 斜纹 奶黄 标签 纸条 washi |
| [插画绿胶带](../assets/icons/tape/art.svg) | 纸胶带 | 插画 格纹 格子 薄荷 标签 纸条 washi |
| [DeepSeek](../assets/avatars/deepseek.svg) | 头像 | 蓝色大肥鱼 · 鲸鲸 Q版 角色 AI娘 眨眼 |
| [Claude](../assets/avatars/claude.svg) | 头像 | 小克 · 花房工程师 Q版 角色 AI娘 眨眼 |
| [Gemini](../assets/avatars/gemini.svg) | 头像 | 哈基咪 · 芥末泥 老吴 Q版 角色 AI娘 眨眼 |
| [Grok](../assets/avatars/grok.svg) | 头像 | 小公主 · 世界首富的女儿 Q版 角色 AI娘 眨眼 |
| [GPT](../assets/avatars/gpt.svg) | 头像 | 小白龙 · 句号派 Q版 角色 AI娘 眨眼 |
| [Qwen](../assets/avatars/qwen.svg) | 头像 | 千问大小姐 · 方言十级 Q版 角色 AI娘 眨眼 |
| [GLM](../assets/avatars/glm.svg) | 头像 | 智谱 · Z 娘 雷霆大思考 Q版 角色 AI娘 眨眼 |
| [Kimi](../assets/avatars/kimi.svg) | 头像 | 月之暗面 · 长文领航员 Q版 角色 AI娘 眨眼 |
| [MiniMax](../assets/avatars/minimax.svg) | 头像 | 海螺导演 · 小麦 全能拟音师 Q版 角色 AI娘 眨眼 |
| [鲸鲸 · 常态](../assets/brand/whale.svg) | 品牌 | logo 鲸鱼 DeepSeek 首页 头像 |
| [鲸鲸 · 眨眼](../assets/brand/whale-wink.svg) | 品牌 | logo 鲸鱼 DeepSeek 首页 头像 wink |
| [AI 公寓字标](../assets/wordmarks/ai-apartment.svg) | 品牌 | logo 文字 标志 贴纸字 字体 |
| [返回](../assets/icons/lucide/lucide-arrow-left.svg) | 通用线标 | Lucide ArrowLeft 左箭头 后退 |
| [前往](../assets/icons/lucide/lucide-arrow-right.svg) | 通用线标 | Lucide ArrowRight 右箭头 开始阅读 |
| [右上箭头](../assets/icons/lucide/lucide-arrow-up-right.svg) | 通用线标 | Lucide ArrowUpRight 跳转 打开 |
| [打开书本](../assets/icons/lucide/lucide-book-open.svg) | 通用线标 | Lucide BookOpen |
| [上一页](../assets/icons/lucide/lucide-chevron-left.svg) | 通用线标 | Lucide ChevronLeft 左翻页 |
| [下一页](../assets/icons/lucide/lucide-chevron-right.svg) | 通用线标 | Lucide ChevronRight 右翻页 |
| [场记板](../assets/icons/lucide/lucide-clapperboard.svg) | 通用线标 | Lucide Clapperboard 电影 四楼首映 场记板 电影板 |
| [开门](../assets/icons/lucide/lucide-door-open.svg) | 通用线标 | Lucide DoorOpen 房门 住户图鉴 |
| [下载](../assets/icons/lucide/lucide-download.svg) | 通用线标 | Lucide Download |
| [外部链接](../assets/icons/lucide/lucide-external-link.svg) | 通用线标 | Lucide ExternalLink 跳转 外链 |
| [胶片](../assets/icons/lucide/lucide-film.svg) | 通用线标 | Lucide Film 电影 胶卷 |
| [耳机](../assets/icons/lucide/lucide-headphones.svg) | 通用线标 | Lucide Headphones |
| [爱心](../assets/icons/lucide/lucide-heart.svg) | 通用线标 | Lucide Heart 收藏 喜欢 |
| [小屋](../assets/icons/lucide/lucide-house.svg) | 通用线标 | Lucide House 首页 房子 |
| [图片](../assets/icons/lucide/lucide-image.svg) | 通用线标 | Lucide Image 插画 照片 |
| [全部分类](../assets/icons/lucide/lucide-layout-grid.svg) | 通用线标 | Lucide LayoutGrid 网格 目录 |
| [信封](../assets/icons/lucide/lucide-mail.svg) | 通用线标 | Lucide Mail 来信 邮件 |
| [放大](../assets/icons/lucide/lucide-maximize-2.svg) | 通用线标 | Lucide Maximize2 全屏 |
| [留言](../assets/icons/lucide/lucide-message-circle.svg) | 通用线标 | Lucide MessageCircle 评论 气泡 消息 |
| [报纸](../assets/icons/lucide/lucide-newspaper.svg) | 通用线标 | Lucide Newspaper 公寓独家 新闻 |
| [图钉](../assets/icons/lucide/lucide-pin.svg) | 通用线标 | Lucide Pin 置顶 |
| [搜索](../assets/icons/lucide/lucide-search.svg) | 通用线标 | Lucide Search 放大镜 查找 |
| [搜索无结果](../assets/icons/lucide/lucide-search-x.svg) | 通用线标 | Lucide SearchX |
| [闪光](../assets/icons/lucide/lucide-sparkles.svg) | 通用线标 | Lucide Sparkles |
| [星星](../assets/icons/lucide/lucide-star.svg) | 通用线标 | Lucide Star |
| [太阳](../assets/icons/lucide/lucide-sun.svg) | 通用线标 | Lucide Sun |
| [日落](../assets/icons/lucide/lucide-sunset.svg) | 通用线标 | Lucide Sunset |
| [关闭](../assets/icons/lucide/lucide-x.svg) | 通用线标 | Lucide X 删除 取消 清除 |
