// markdown 渲染工具
// html:false 关闭原始 HTML 输入，避免系统提示词中的 HTML 造成 XSS
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
  typographer: false,
})

/** 将 markdown 文本渲染为 HTML */
export function renderMarkdown(src: string): string {
  return md.render(src ?? '')
}
