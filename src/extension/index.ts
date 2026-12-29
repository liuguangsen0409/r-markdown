/**
 * Extension component library:
 * - Authentic original 20 r-markdown components restored from commit 7bb1070
 * - Remaining 10 standard components (PTitle_DA02, Table, Mermaid, layout tags)
 * - 6 new gzh-design P0 configurable components (Prompt, CodeBlock, QuoteCard, SecTag, TipCard, Placeholder)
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

// ── 原版 20 个组件（自 commit 7bb1070 还原） ──
import { Badges_DA01 } from './Badges_DA01'
import { Breaking_DA01 } from './Breaking_DA01'
import { CaseFlow_DA01 } from './CaseFlow_DA01'
import { Chart_DA01 } from './Chart_DA01'
import { Compare_DA01 } from './Compare_DA01'
import { Compare_DA02 } from './Compare_DA02'
import { CTA_DA01, Cta_DA01 } from './Cta_DA01'
import { Engage_DA01 } from './Engage_DA01'
import { Engage_DA02 } from './Engage_DA02'
import { Img_DA01 } from './Img_DA01'
import { Lead_DA01 } from './Lead_DA01'
import { PTitle, PTitle_DA01 } from './PTitle_DA01'
import { ReadingPath_DA01 } from './ReadingPath_DA01'
import { Slider_DA01 } from './Slider_DA01'
import { Statement_DA01 } from './Statement_DA01'
import { Steps_DA01 } from './Steps_DA01'
import { Steps_DA02 } from './Steps_DA02'
import { Timeline_DA01 } from './Timeline_DA01'
import { Title_DA01 } from './Title_DA01'
import { Title_DA02 } from './Title_DA02'

// ── 其余 10 个标准组件（开源实现） ──
import { PTitle_DA02 } from './PTitle_DA02'
import { Mermaid_DA01 } from './Mermaid_DA01'
import { Table_DA01 } from './Table_DA01'
import { Column_DA01 } from './Column_DA01'
import { Container_DA01 } from './Container_DA01'
import { Row_DA01 } from './Row_DA01'
import { Text_DA01 } from './Text_DA01'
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

  // ── 原版 20 个 r-markdown 组件（样式完整保留） ──
  Title_DA01,
  Title_DA02,
  ReadingPath_DA01,
  PTitle,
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
  Breaking_DA01,
  Steps_DA01,
  Steps_DA02,
  CaseFlow_DA01,
  Compare_DA01,
  Compare_DA02,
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

  // ── 其余标准扩展组件 ──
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
  // Original 20 + aliases
  Title_DA01,
  Title_DA02,
  PTitle_DA01,
  PTitle,
  ReadingPath_DA01,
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
  // Remaining standard 10
  PTitle_DA02,
  Column_DA01,
  Container_DA01,
  Row_DA01,
  Text_DA01,
  Mermaid_DA01,
  Table_DA01,
  Html_DA01,
  Stack_DA01,
  Positioned_DA01,
}
