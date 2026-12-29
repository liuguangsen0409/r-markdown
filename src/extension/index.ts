/**
 * Open-source extension component library + gzh-design P0 configurable components.
 * Exports the exact same interface as extension-stubs/index.ts.
 */

export interface ComponentAttrDef {
  key: string
  label: string
  required?: boolean
  hidden?: boolean
  default?: string
  options?: string[]
  description?: string
  inputType?: string
}

export interface ComponentDef {
  id: string
  name: string
  tag: string
  description?: string
  example?: string
  attrs?: ComponentAttrDef[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: (attrs: any, body: any, t?: any, ...rest: any[]) => string
}

// ── gzh-design P0 可配置组件 ──
import { Prompt_CA01 } from './Prompt_CA01'
import { CodeBlock_CA01 } from './CodeBlock_CA01'
import { QuoteCard_CA01 } from './QuoteCard_CA01'
import { SecTag_CA01 } from './SecTag_CA01'
import { TipCard_CA01 } from './TipCard_CA01'
import { Placeholder_CA01 } from './Placeholder_CA01'

// ── 原有 30 个标准组件（开源实现） ──
import { Badges_DA01 } from './Badges_DA01'
import { Breaking_DA01 } from './Breaking_DA01'
import { CaseFlow_DA01 } from './CaseFlow_DA01'
import { Chart_DA01 } from './Chart_DA01'
import { Compare_DA01 } from './Compare_DA01'
import { Compare_DA02 } from './Compare_DA02'
import { Cta_DA01, CTA_DA01 } from './Cta_DA01'
import { Engage_DA01 } from './Engage_DA01'
import { Engage_DA02 } from './Engage_DA02'
import { Img_DA01 } from './Img_DA01'
import { Lead_DA01 } from './Lead_DA01'
import { Mermaid_DA01 } from './Mermaid_DA01'
import { PTitle_DA01, PTitle } from './PTitle_DA01'
import { PTitle_DA02 } from './PTitle_DA02'
import { ReadingPath_DA01 } from './ReadingPath_DA01'
import { Slider_DA01 } from './Slider_DA01'
import { Statement_DA01 } from './Statement_DA01'
import { Steps_DA01 } from './Steps_DA01'
import { Steps_DA02 } from './Steps_DA02'
import { Timeline_DA01 } from './Timeline_DA01'
import { Table_DA01 } from './Table_DA01'
import { Column_DA01 } from './Column_DA01'
import { Container_DA01 } from './Container_DA01'
import { Row_DA01 } from './Row_DA01'
import { Text_DA01 } from './Text_DA01'
import { Title_DA01 } from './Title_DA01'
import { Title_DA02 } from './Title_DA02'
import { Html_DA01 } from './Html_DA01'
import { Stack_DA01 } from './Stack_DA01'
import { Positioned_DA01 } from './Positioned_DA01'

export const components: ComponentDef[] = [
  // ── gzh-design P0 新增组件 ──
  {
    id: 'Prompt_CA01',
    name: 'Prompt / 话术卡片',
    tag: 'prompt',
    description: '支持浅/深 Mac 圆点固定顶栏 + 可滚动正文，适合展示 AI 提示词、谈薪话术与单行命令',
    example: `<prompt variant="light-mac" title="校招谈薪话术对比" max-height="180px">
**反面示例**：我期望 8k。

**推荐示例**：我了解到这个岗位的薪资范围在 6k–8k。结合我之前做的自动化测试项目，我希望争取到 **8k** 左右；如果现金空间有限，也想了解下转正调薪或绩效奖金的机制，方便我在本周五前做决定。
</prompt>`,
    attrs: [
      {
        key: 'variant',
        label: '卡片风格',
        default: 'light-mac',
        options: ['light-mac', 'dark-mac', 'light-bar', 'inline-prompt', 'inline-cmd'],
      },
      { key: 'title', label: '顶栏标题', default: 'PROMPT' },
      {
        key: 'max-height',
        label: '最大高度',
        default: '180px',
        description: '超出后正文区竖向滚动，顶栏固定；填 none 不限高',
      },
      { key: 'color', label: '强调色', default: '' },
    ],
    render: Prompt_CA01.render,
  },
  {
    id: 'CodeBlock_CA01',
    name: '增强代码块',
    tag: 'code-block',
    description: '支持深色/浅色 Mac 圆点顶栏、自动换行与限高滚动的代码高亮块（纯内联样式）',
    example: `<code-block theme="light-mac" lang="javascript" title="demo.js" wrap="true" max-height="220px">
function greet(name) {
  const message = \`你好，\${name}，欢迎使用 R-Markdown 增强代码块！\`
  console.log(message)
}
greet('创作者')
</code-block>`,
    attrs: [
      {
        key: 'theme',
        label: '主题',
        default: 'dark-mac',
        options: ['dark-mac', 'light-mac', 'light-bar'],
      },
      { key: 'lang', label: '语言', default: 'javascript' },
      { key: 'title', label: '顶栏标题', default: '' },
      { key: 'wrap', label: '自动换行', default: 'true', options: ['true', 'false'] },
      { key: 'max-height', label: '最大高度', default: '', description: '如 240px，留空不限高' },
      { key: 'color', label: '强调色', default: '' },
    ],
    render: CodeBlock_CA01.render,
  },
  {
    id: 'QuoteCard_CA01',
    name: '金句 / 引言卡片',
    tag: 'quote-card',
    description: '5 种排版变体：左竖条、柔光开篇、极简双线、禅意衬线与侧边批注',
    example: `<quote-card variant="opening-glow" label="KEY TAKEAWAY" author="职场沟通笔记">
谈判不是报一个数字然后等判决，而是用**事实锚点**把对话拉进共同解决问题的频道。
</quote-card>`,
    attrs: [
      {
        key: 'variant',
        label: '样式变体',
        default: 'bar',
        options: ['bar', 'opening-glow', 'opening-line', 'zen-serif', 'aside'],
      },
      { key: 'label', label: '顶部标签', default: 'QUOTE' },
      { key: 'author', label: '署名/来源', default: '' },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: QuoteCard_CA01.render,
  },
  {
    id: 'SecTag_CA01',
    name: '小节标牌',
    tag: 'sec-tag',
    description: '4 种轻量小节引导标记：左竖条、胶囊徽章、大数字底线、步骤线',
    example: `<sec-tag variant="pill" badge="STEP 01" title="先问清楚薪资结构"></sec-tag>`,
    attrs: [
      {
        key: 'variant',
        label: '样式变体',
        default: 'bar',
        options: ['bar', 'pill', 'num', 'step'],
      },
      { key: 'badge', label: '编号/徽章', default: '01' },
      { key: 'title', label: '标题文字', default: '' },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: SecTag_CA01.render,
  },
  {
    id: 'TipCard_CA01',
    name: '提示 / 避坑卡片',
    tag: 'tip-card',
    description: '用于展示贴士、踩坑提醒与注意事项，支持胶囊徽章、红色避坑、琥珀警告与极简样式',
    example: `<tip-card variant="pitfall" label="避坑提醒">
不要在没问清薪资构成（月薪 / 年终 / 社保基数）之前，只抛一个没有解释的最高数字。
</tip-card>`,
    attrs: [
      {
        key: 'variant',
        label: '卡片类型',
        default: 'badge',
        options: ['badge', 'pitfall', 'warning', 'minimal'],
      },
      { key: 'label', label: '标题标签', default: '提示' },
      { key: 'color', label: '自定义颜色', default: '' },
    ],
    render: TipCard_CA01.render,
  },
  {
    id: 'Placeholder_CA01',
    name: '素材占位框',
    tag: 'placeholder',
    description: '草稿阶段用于占位待补图片、视频、图表或附件的虚线框',
    example: `<placeholder type="image" title="待补对比截图" desc="此处插入手机端预览效果截图（建议比例 4:3）"></placeholder>`,
    attrs: [
      {
        key: 'type',
        label: '素材类型',
        default: 'image',
        options: ['image', 'video', 'chart', 'file'],
      },
      { key: 'title', label: '占位标题', default: '待补素材' },
      { key: 'desc', label: '说明文字', default: '' },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: Placeholder_CA01.render,
  },

  // ── 原有 30 个标准组件 ──
  {
    id: 'Title_DA01',
    name: '标题卡片',
    tag: 'title',
    description: '带顶部徽章、字数统计与关键词标签的文章标题卡片',
    example: `<title type="DA01" badge="GUIDE" subtitle="这是一段副标题说明" chips="排版|组件">文章标题示例</title>`,
    attrs: [
      { key: 'type', label: '样式变体', default: 'DA01', options: ['DA01', 'DA02'] },
      { key: 'badge', label: '顶部徽章', default: '' },
      { key: 'subtitle', label: '副标题', default: '' },
      { key: 'chips', label: '关键词(|分隔)', default: '' },
      { key: 'color', label: '主题色', default: '' },
      { key: 'title-size', label: '标题字号', default: '26px' },
      { key: 'title-weight', label: '标题字重', default: '900' },
      { key: 'title-color', label: '标题颜色', default: '' },
      { key: 'margin', label: '外边距', default: '' },
    ],
    render: Title_DA01.render,
  },
  {
    id: 'Title_DA02',
    name: '标题卡片(多风格)',
    tag: 'title',
    description: '支持 banner / float / info / highlight / gradient 等多种风格的标题卡片',
    example: `<title type="DA02" style="banner" badge="UPDATE" subtitle="新增 gzh-design P0 可配置组件。" chips="组件化|公众号">v2.0 排版引擎升级</title>`,
    attrs: [
      { key: 'type', label: '样式变体', default: 'DA02', options: ['DA01', 'DA02'] },
      {
        key: 'style',
        label: '卡片风格',
        default: '',
        options: ['', 'banner', 'float', 'info', 'highlight', 'gradient'],
      },
      { key: 'badge', label: '顶部徽章', default: '' },
      { key: 'subtitle', label: '副标题', default: '' },
      { key: 'avatar', label: '头像URL(info风格)', default: '' },
      { key: 'chips', label: '关键词(|分隔)', default: '' },
      { key: 'color', label: '主题色', default: '' },
      { key: 'title-size', label: '标题字号', default: '26px' },
      { key: 'title-weight', label: '标题字重', default: '900' },
      { key: 'title-color', label: '标题颜色', default: '' },
      { key: 'margin', label: '外边距', default: '' },
    ],
    render: Title_DA02.render,
  },
  {
    id: 'PTitle_DA01',
    name: '段落标题',
    tag: 'p-title',
    description: '支持 1-4 级编号标题，并新增 watermark / part / serif 三种装饰变体',
    example: `<p-title num="01" title="核心观点拆解" subtitle="CORE INSIGHTS" level="1" variant="default"></p-title>`,
    attrs: [
      { key: 'type', label: '变体', default: 'DA01', options: ['DA01', 'DA02'] },
      {
        key: 'variant',
        label: '视觉风格',
        default: 'default',
        options: ['default', 'watermark', 'part', 'serif'],
      },
      { key: 'num', label: '序号', default: '' },
      { key: 'title', label: '标题', default: '' },
      { key: 'subtitle', label: '副标题', default: '' },
      { key: 'level', label: '层级', default: '1', options: ['1', '2', '3', '4'] },
      { key: 'size', label: '大小', default: 'normal', options: ['normal', 'medium', 'small'] },
      { key: 'num-style', label: '序号样式', default: '', options: ['', 'circle', 'square'] },
      { key: 'prefix', label: '前缀', default: '' },
      { key: 'suffix', label: '后缀', default: '' },
      { key: 'hide', label: '隐藏项', default: '', options: ['', 'num', 'line'] },
      { key: 'color', label: '标题颜色', default: '' },
      { key: 'num-color', label: '序号颜色', default: '' },
      { key: 'subtitle-color', label: '副标题颜色', default: '' },
    ],
    render: PTitle_DA01.render,
  },
  {
    id: 'PTitle_DA02',
    name: '段落标题(竖线)',
    tag: 'p-title',
    description: '三段式竖线分隔编号标题',
    example: `<p-title type="DA02" num="02" title="实操步骤说明" subtitle="STEP BY STEP" level="1"></p-title>`,
    attrs: [
      { key: 'type', label: '变体', default: 'DA02', options: ['DA01', 'DA02'] },
      { key: 'num', label: '序号', default: '' },
      { key: 'title', label: '标题', default: '' },
      { key: 'subtitle', label: '副标题', default: '' },
      { key: 'level', label: '层级', default: '1', options: ['1', '2', '3', '4'] },
      { key: 'color', label: '标题颜色', default: '' },
      { key: 'num-color', label: '序号颜色', default: '' },
      { key: 'subtitle-color', label: '副标题颜色', default: '' },
    ],
    render: PTitle_DA02.render,
  },
  {
    id: 'ReadingPath_DA01',
    name: '阅读路线',
    tag: 'reading-path',
    description: '自动收集文内一级 p-title 生成章节导航',
    example: `<reading-path></reading-path>`,
    attrs: [
      { key: 'margin', label: '外边距', default: '20px 0' },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: ReadingPath_DA01.render,
  },
  {
    id: 'Breaking_DA01',
    name: '突发卡片',
    tag: 'breaking',
    description: '适合文章开头的重要结论、快讯或更新公告卡片',
    example: `<breaking badge="NEW" title="重要结论摘要" subtitle="先看这里" chips="核心|必读">
**一句话总结**：先问清楚规则，再用结果支撑你的报价。
</breaking>`,
    attrs: [
      { key: 'badge', label: '顶部徽章', default: 'BREAKING' },
      { key: 'title', label: '标题', default: '' },
      { key: 'subtitle', label: '副标题', default: '' },
      { key: 'chips', label: '关键词(|分隔)', default: '' },
      { key: 'color', label: '主题色', default: '' },
      { key: 'top', label: '去掉顶距', default: '' },
    ],
    render: Breaking_DA01.render,
  },
  {
    id: 'Lead_DA01',
    name: '引导文字',
    tag: 'lead',
    description: '带左侧色条的导语与摘要段落',
    example: `<lead>一段简短的引导语，用来自然引出接下来的核心话题。</lead>`,
    attrs: [
      { key: 'color', label: '边框颜色', default: '' },
      { key: 'text-color', label: '文字颜色', default: '' },
      { key: 'bg', label: '背景颜色', default: '' },
      { key: 'round', label: '圆角', default: '0px 10px 10px 0px' },
    ],
    render: Lead_DA01.render,
  },
  {
    id: 'Statement_DA01',
    name: '居中强调语',
    tag: 'statement',
    description: '大字号居中金句，可选上下分割线',
    example: `<statement divider="true">把绝对句，改成有边界的句子。</statement>`,
    attrs: [
      { key: 'color', label: '文字/线色', default: '' },
      { key: 'divider', label: '上下分割线', default: 'false', options: ['false', 'true'] },
    ],
    render: Statement_DA01.render,
  },
  {
    id: 'Steps_DA01',
    name: '步骤流',
    tag: 'steps',
    description: '支持横向滚动与竖向排列的步骤卡片',
    example: `<steps label="HOW IT WORKS" title="三步跑通流程" hint="左右滑动查看" active="2">
- 输入 | 准备原始素材
- 排版 | 套用组件标签
- 发布 | 一键复制贴入公众号
</steps>`,
    attrs: [
      { key: 'label', label: '顶部标签', default: '' },
      { key: 'title', label: '标题', default: '' },
      { key: 'hint', label: '底部提示', default: '' },
      { key: 'active', label: '高亮步骤', default: '1' },
      {
        key: 'direction',
        label: '方向',
        default: 'horizontal',
        options: ['horizontal', 'vertical'],
      },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: Steps_DA01.render,
  },
  {
    id: 'Steps_DA02',
    name: '步骤流(竖向)',
    tag: 'steps',
    description: '默认竖向时间轴风格的步骤卡片',
    example: `<steps type="DA02" label="WORKFLOW" title="操作清单" active="1">
- 准备资料 | 汇总数据与截图
- 撰写初稿 | 保持自然口语
- 视觉排版 | 适度使用卡片
</steps>`,
    attrs: [
      { key: 'type', label: '变体', default: 'DA02', options: ['DA01', 'DA02'] },
      { key: 'label', label: '顶部标签', default: '' },
      { key: 'title', label: '标题', default: '' },
      { key: 'active', label: '高亮步骤', default: '1' },
      {
        key: 'direction',
        label: '方向',
        default: 'vertical',
        options: ['vertical', 'horizontal'],
      },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: Steps_DA02.render,
  },
  {
    id: 'CaseFlow_DA01',
    name: '实践案例流',
    tag: 'case-flow',
    description: '带编号徽章的案例列表卡片',
    example: `<case-flow>
- [案例 01] 校招谈薪：用项目成绩支撑薪资上限锚点。
- [案例 02] 社招复盘：把现金差距转成期权与调薪承诺。
</case-flow>`,
    attrs: [{ key: 'color', label: '标签色', default: '' }],
    render: CaseFlow_DA01.render,
  },
  {
    id: 'Timeline_DA01',
    name: '时间线',
    tag: 'timeline',
    description: '竖向节点时间轴',
    example: `<timeline>
- 2024年01月 | 项目启动 | 完成需求分析与原型设计
- 2024年06月 | 版本上线 | 首批用户突破 1 万
- 2025年01月 | 开源升级 | 内置全量可配置排版组件
</timeline>`,
    attrs: [{ key: 'color', label: '时间线颜色', default: '' }],
    render: Timeline_DA01.render,
  },
  {
    id: 'Compare_DA01',
    name: '对比',
    tag: 'compare',
    description: '左右两栏或上下两栏 Before / After 对比卡片',
    example: `<compare left-label="BEFORE" left-title="裸报数字" right-label="AFTER" right-title="带锚点沟通">
<left>
我期望薪资 8k。
</left>
<right>
结合自动化测试项目经验，希望争取 **8k**，也想了解调薪节奏。
</right>
</compare>`,
    attrs: [
      { key: 'type', label: '变体', default: 'DA01', options: ['DA01', 'DA02'] },
      {
        key: 'direction',
        label: '布局方向',
        default: 'horizontal',
        options: ['horizontal', 'vertical'],
      },
      { key: 'left-label', label: '左侧标签', default: 'BEFORE' },
      { key: 'left-title', label: '左侧标题', default: '' },
      { key: 'right-label', label: '右侧标签', default: 'AFTER' },
      { key: 'right-title', label: '右侧标题', default: '' },
      { key: 'color', label: '强调色', default: '' },
    ],
    render: Compare_DA01.render,
  },
  {
    id: 'Compare_DA02',
    name: '对比(纵向)',
    tag: 'compare',
    description: '纵向堆叠的 Before / After 对比卡片',
    example: `<compare type="DA02" left-label="旧写法" right-label="新写法">
<left>
只甩出一个冷冰冰的数字。
</left>
<right>
先问薪资结构，再给出有事实支撑的锚点。
</right>
</compare>`,
    attrs: [
      { key: 'type', label: '变体', default: 'DA02', options: ['DA01', 'DA02'] },
      { key: 'left-label', label: '上部标签', default: 'BEFORE' },
      { key: 'left-title', label: '上部标题', default: '' },
      { key: 'right-label', label: '下部标签', default: 'AFTER' },
      { key: 'right-title', label: '下部标题', default: '' },
      { key: 'color', label: '强调色', default: '' },
    ],
    render: Compare_DA02.render,
  },
  {
    id: 'CTA_DA01',
    name: '行动号召',
    tag: 'cta',
    description: '深色渐变或浅色风格的行动号召卡片',
    example: `<cta label="GET STARTED" title="准备好开始排版了吗？" button="点击复制到公众号"></cta>`,
    attrs: [
      { key: 'label', label: '顶部标签', default: 'ACTION' },
      { key: 'title', label: '标题', default: '' },
      { key: 'button', label: '按钮文字', default: '' },
      { key: 'color', label: '主题色', default: '' },
      { key: 'light', label: '浅色背景', default: 'false', options: ['false', 'true'] },
    ],
    render: Cta_DA01.render,
  },
  {
    id: 'Badges_DA01',
    name: '彩色标签徽章',
    tag: 'badges',
    description: '支持 preset 色调或渐变底色的胶囊标签组',
    example: `<badges tone="accent">Vue|TypeScript|Vite|Tailwind</badges>`,
    attrs: [
      {
        key: 'tone',
        label: '预设色调',
        default: 'accent',
        options: ['accent', 'green', 'yellow', 'dark'],
      },
      { key: 'color', label: '文字颜色', default: '' },
      { key: 'bg', label: '背景颜色(|渐变)', default: '' },
      { key: 'margin', label: '外边距', default: '14px 0px' },
    ],
    render: Badges_DA01.render,
  },
  {
    id: 'Engage_DA01',
    name: '底部引导卡片',
    tag: 'engage',
    description: '简约版文末互动引导卡片',
    example: `<engage type="DA01" title="希望这篇文章对你有帮助" label="THANKS FOR READING"></engage>`,
    attrs: [
      { key: 'type', label: '样式变体', default: 'DA01', options: ['DA01', 'DA02'] },
      { key: 'title', label: '主标题', default: '希望这篇文章对你有帮助' },
      { key: 'label', label: '顶部小字', default: 'THANKS FOR READING' },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: Engage_DA01.render,
  },
  {
    id: 'Engage_DA02',
    name: '底部引导卡片(彩色)',
    tag: 'engage',
    description: '三列彩色 SVG 图标互动引导卡片',
    example: `<engage type="DA02" title="感谢你的阅读与支持！" subtitle="喜欢就互动一下吧～ ♥️" color="red|green|yellow"></engage>`,
    attrs: [
      { key: 'type', label: '样式变体', default: 'DA02', options: ['DA01', 'DA02'] },
      { key: 'title', label: '主标题', default: '感谢你的阅读与支持！' },
      { key: 'subtitle', label: '副标题', default: '喜欢就互动一下吧～ 💚' },
      { key: 'color', label: '三列颜色(|分隔)', default: 'red|green|yellow' },
    ],
    render: Engage_DA02.render,
  },
  {
    id: 'Img_DA01',
    name: '图片',
    tag: 'img',
    description: '可扩展宽高、圆角、阴影及 card/ticket 外框的单图组件',
    example: `<img src="https://robocopmao.github.io/r-markdown/banner4.webp" width="100%" height="180px" radius="8px" fit="cover" frame="card" desc="图片说明文字" />`,
    attrs: [
      { key: 'src', label: '图片地址', required: true, default: '' },
      { key: 'alt', label: '替代文本', default: '' },
      { key: 'desc', label: '图片说明', default: '' },
      { key: 'width', label: '宽度', default: '100%' },
      { key: 'height', label: '高度', default: 'auto' },
      { key: 'radius', label: '圆角', default: '8px' },
      {
        key: 'fit',
        label: '裁切方式',
        default: 'cover',
        options: ['cover', 'contain', 'fill', 'none', 'scale-down'],
      },
      { key: 'align', label: '对齐方式', default: 'left', options: ['left', 'center', 'right'] },
      { key: 'frame', label: '外框风格', default: 'none', options: ['none', 'card', 'ticket'] },
      { key: 'gif', label: 'GIF角标', default: 'false', options: ['false', 'true'] },
      { key: 'shadow', label: '阴影', default: '' },
      { key: 'margin', label: '外边距', default: '' },
      { key: 'overflow', label: '溢出处理', default: 'hidden' },
    ],
    render: Img_DA01.render,
  },
  {
    id: 'Slider_DA01',
    name: '轮播图',
    tag: 'slider',
    description: '横向滑动多图展示容器（公众号原生兼容）',
    example: `<slider images="https://robocopmao.github.io/r-markdown/banner1.webp,https://robocopmao.github.io/r-markdown/banner2.webp" width="1080" height="463"></slider>`,
    attrs: [
      { key: 'images', label: '图片列表(逗号分隔)', required: true, default: '' },
      { key: 'width', label: '参考宽度', default: '600' },
      { key: 'height', label: '参考高度', default: '200' },
      { key: 'color', label: '主题色', default: '' },
    ],
    render: Slider_DA01.render,
  },
  {
    id: 'Chart_DA01',
    name: '图表',
    tag: 'chart',
    description: '纯内联 SVG 图表（无 defs/id，公众号安全），支持柱状/折线/饼图/散点',
    example: `<chart type="bar" labels="一月,二月,三月,四月" values="120,200,150,240" title="月度增长" unit="篇"></chart>`,
    attrs: [
      {
        key: 'type',
        label: '图表类型',
        default: 'bar',
        options: ['bar', 'line', 'pie', 'scatter'],
      },
      { key: 'labels', label: '标签(逗号分隔)', default: '' },
      { key: 'values', label: '数值(逗号分隔)', required: true, default: '' },
      { key: 'title', label: '标题', default: '' },
      { key: 'unit', label: '单位', default: '' },
      { key: 'colors', label: '自定义色板', default: '' },
      { key: 'color', label: '基础色', default: '' },
      { key: 'width', label: '宽度(px)', default: '375' },
      { key: 'height', label: '高度(px)', default: '230' },
      { key: 'legends', label: '图例(逗号分隔)', default: '' },
    ],
    render: Chart_DA01.render,
  },
  {
    id: 'Mermaid_DA01',
    name: 'Mermaid 图表',
    tag: 'mermaid',
    description: '流程图、时序图与甘特图渲染占位块',
    example: `<mermaid width="100%" align="center">
flowchart LR
  A[初稿] --> B[排版] --> C[发布]
</mermaid>`,
    attrs: [
      { key: 'width', label: '宽度', default: '100%' },
      { key: 'align', label: '对齐', default: 'center', options: ['left', 'center', 'right'] },
      {
        key: 'theme',
        label: '主题',
        default: 'default',
        options: ['default', 'neutral', 'forest', 'dark'],
      },
    ],
    render: Mermaid_DA01.render,
  },
  {
    id: 'Table_DA01',
    name: '表格扩展',
    tag: 'table',
    description: '支持斑马纹、边框、合并单元格与滚动的扩展表格',
    example: `<table striped border>
| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| striped | 斑马条纹 | false |
| border | 单元格边框 | false |
</table>`,
    attrs: [
      { key: 'striped', label: '斑马条纹', default: 'false', options: ['false', 'true'] },
      { key: 'compact', label: '紧凑模式', default: 'false', options: ['false', 'true'] },
      { key: 'border', label: '边框线', default: 'false', options: ['false', 'true'] },
      { key: 'scroll-x', label: '横向滚动', default: 'true', options: ['true', 'false'] },
      { key: 'scroll-y', label: '竖向滚动', default: 'false', options: ['false', 'true'] },
      { key: 'nowrap', label: '禁止换行', default: 'false', options: ['false', 'true'] },
      { key: 'width', label: '宽度', default: '' },
      { key: 'height', label: '最大高度', default: '' },
      { key: 'padding', label: '内边距', default: '16px' },
      { key: 'margin', label: '外边距', default: '24px 0px' },
      { key: 'radius', label: '圆角', default: '14px' },
      { key: 'font-size', label: '字号', default: '13px' },
      { key: 'header-bg', label: '表头背景', default: '' },
      { key: 'header-color', label: '表头文字色', default: '#334155' },
      { key: 'bg', label: '背景色', default: '' },
      { key: 'cell-color', label: '文字色', default: '' },
      { key: 'striped-bg', label: '斑马纹背景', default: '' },
      { key: 'border-color', label: '边框色', default: '' },
    ],
    render: Table_DA01.render,
  },
  { id: 'Container_DA01', name: '容器', tag: 'container', render: Container_DA01.render },
  { id: 'Row_DA01', name: '横向布局', tag: 'row', render: Row_DA01.render },
  { id: 'Column_DA01', name: '纵向布局', tag: 'column', render: Column_DA01.render },
  { id: 'Text_DA01', name: '文本样式', tag: 'text', render: Text_DA01.render },
  { id: 'Html_DA01', name: 'HTML', tag: 'html', render: Html_DA01.render },
  { id: 'Stack_DA01', name: '层叠容器', tag: 'stack', render: Stack_DA01.render },
  { id: 'Positioned_DA01', name: '定位层', tag: 'positioned', render: Positioned_DA01.render },
]

export const componentMap = Object.fromEntries(components.map((c) => [c.id, c]))
export const tagMap = Object.fromEntries(components.map((c) => [c.tag, c]))

export {
  // gzh-design P0
  Prompt_CA01,
  CodeBlock_CA01,
  QuoteCard_CA01,
  SecTag_CA01,
  TipCard_CA01,
  Placeholder_CA01,
  // Standard 30 + aliases
  Title_DA01,
  Title_DA02,
  PTitle_DA01,
  PTitle,
  PTitle_DA02,
  ReadingPath_DA01,
  Column_DA01,
  Container_DA01,
  Row_DA01,
  Text_DA01,
  Breaking_DA01,
  Steps_DA01,
  Steps_DA02,
  CaseFlow_DA01,
  Compare_DA01,
  Compare_DA02,
  Cta_DA01,
  CTA_DA01,
  Badges_DA01,
  Statement_DA01,
  Lead_DA01,
  Engage_DA01,
  Engage_DA02,
  Timeline_DA01,
  Slider_DA01,
  Img_DA01,
  Chart_DA01,
  Mermaid_DA01,
  Table_DA01,
  Html_DA01,
  Stack_DA01,
  Positioned_DA01,
}
