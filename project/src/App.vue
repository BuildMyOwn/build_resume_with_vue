<template>
  <div class="page">
    <!-- 简介 -->
    <Card>
      <div class="card-header-row">
        <div class="header-title-row">
          <h2>刘易知</h2>
          <IconLink href="https://github.com/nookery" title="GitHub：nookery" />
        </div>
        <div class="badge-row">
          <Badge>手机（微信）：18812345678</Badge>
          <Badge>邮箱：liuyizhi@example.com</Badge>
        </div>
      </div>
      <div class="badge-row">
        <Badge>985 高校</Badge>
        <Badge>10 年经验</Badge>
        <Badge>当前在上海</Badge>
        <Badge>
          <a href="https://example.com/" target="_blank" rel="noopener noreferrer">
            个人网站：example.com
          </a>
        </Badge>
        <Badge>
          <a href="https://github.com/nookery" target="_blank" rel="noopener noreferrer">
            GitHub：nookery
          </a>
        </Badge>
      </div>
      <div class="intro-row" style="margin-top: 12px;">
        <div class="intro-column">
          <h3>兴趣爱好</h3>
          <ul class="list">
            <li>为了某个目标去学习新的技术</li>
            <li>用自动化工具和人工智能降低人力成本</li>
            <li>和某个小团队一起负责某个产品的成长</li>
            <li>通过代码实现想法，发布到开源社区</li>
          </ul>
        </div>
        <div class="intro-column intro-column-right">
          <h3>研究领域</h3>
          <ul class="list">
            <li>AI 智能体、AI 应用</li>
            <li>Web 前后端开发</li>
            <li>App 开发：SwiftUI、Flutter、Electron.js</li>
            <li>GitLab CI、GitHub Actions、Docker</li>
          </ul>
        </div>
      </div>
    </Card>

    <!-- 模块示例：研究成果 -->
    <Card>
      <div class="card-header-row">
        <h3>模块标题（示例）</h3>
        <p class="paragraph small card-header-tip">这里是提示文案示例，可根据实际内容进行修改。</p>
      </div>
      <ul class="list">
        <li>
          <p class="paragraph">
            <strong>成果名称示例一</strong>
            <IconLink href="https://example.com" title="打开网页" />
          </p>
        </li>
        <li>
          <p class="paragraph">
            <strong>成果名称示例二</strong>
            <IconLink href="https://example.com" title="打开网页" />
          </p>
        </li>
        <li>
          <p class="paragraph">
            <strong>成果名称示例三</strong>
            <IconLink href="https://example.com" title="打开网页" />
          </p>
        </li>
        <li>
          <p class="paragraph">
            <strong>成果名称示例四</strong>
            <IconLink href="https://example.com" title="打开网页" />
          </p>
        </li>
        <li>
          <p class="paragraph">
            <strong>成果名称示例五</strong>
            <IconLink href="https://example.com" title="打开网页" />
          </p>
        </li>
        <li>
          <p class="paragraph">
            <strong>成果名称示例六</strong>
            <IconLink href="https://example.com" title="打开网页" />
          </p>
        </li>
      </ul>
    </Card>

    <!-- 商业项目 -->
    <Card>
      <h3>商业项目</h3>
      <ul class="list">
        <li>
          <div class="project-row">
            <h3>Cursor</h3>
            <a href="https://cursor.com" target="_blank" rel="noopener noreferrer"
              class="project-link">https://cursor.com</a>
          </div>
          <p>AI 编辑器，具有代码生成、代码补全、代码解释等功能。</p>
          <p>我负责工具开发。</p>
        </li>
        <li>
          <div class="project-row">
            <h3>GitHub</h3>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              class="project-link">https://github.com</a>
          </div>
          <p>为全世界的软件工程师提供代码托管服务。</p>
        </li>
      </ul>
    </Card>

    <!-- 开源或个人项目 -->
    <Card>
      <h3>开源或个人项目</h3>
      <ul class="list">
        <li>
          <div class="project-row">
            <h3>Lumi</h3>
            <a href="https://github.com/CofficLab/Lumi" target="_blank" rel="noopener noreferrer"
              class="project-link">https://github.com/CofficLab/Lumi</a>
          </div>
          <p>我自己开发的 AI 工具软件，辅助我工作。</p>
        </li>
        <li>
          <div class="project-row">
            <h3>Wakey</h3>
            <a href="https://github.com/CofficLab/Wakey" target="_blank" rel="noopener noreferrer"
              class="project-link">https://github.com/CofficLab/Wakey</a>
          </div>
          <p>我自己开发的 macOS 软件，有防休眠、工作提醒等功能。</p>
        </li>
        <li>
          <div class="project-row">
            <h3>Cosy UI</h3>
            <a href="https://ui.coffic.cn" target="_blank" rel="noopener noreferrer"
              class="project-link">https://ui.coffic.cn</a>
          </div>
          <p>我自己开发的 Astro 组件库，做网站用。</p>
        </li>
        <li>
          <div class="project-row">
            <h3>Cisum</h3>
            <a href="https://coffic.cn/en/products/cisum/" target="_blank" rel="noopener noreferrer"
              class="project-link">https://coffic.cn/cisum/</a>
          </div>
          <p>我自己开发的音乐播放软件。</p>
        </li>
        <li>
          <div class="project-row">
            <h3>GitHub</h3>
            <a href="https://github.com/nookery" target="_blank" rel="noopener noreferrer"
              class="project-link">https://github.com/nookery</a>
          </div>
        </li>
      </ul>
    </Card>

    <!-- 工作经历 -->
    <Card>
      <h3>工作经历</h3>
      <div class="timeline">
        <TimelineItem>
          <p class="timeline-text">
            <span class="timeline-year">2014-今天</span> 微软（上海），作为高级软件工程师，开发了影响亿万用户的产品。
          </p>
        </TimelineItem>
        <TimelineItem>
          <p class="timeline-text">
            <span class="timeline-year">2023–2024</span> 字节跳动（上海），作为 CTO，带领团队开发了爆款产品。
          </p>
          <div class="timeline-tag">
            优秀员工奖
          </div>
        </TimelineItem>
      </div>
    </Card>

    <!-- 教育经历 -->
    <Card>
      <h3>教育经历</h3>
      <div class="timeline">
        <TimelineItem>
          <p class="timeline-text">
            <span class="timeline-year">2020–2023</span> 北京大学-软件与微电子学院-软件工程。
          </p>
          <div class="timeline-tag">发表了一篇 SCI 论文 </div>
        </TimelineItem>
        <TimelineItem>
          <p class="timeline-text">
            <span class="timeline-year">2016-2020</span> 中国科学技术大学-软件工程-嵌入式系统设计。
          </p>
          <div class="timeline-tag">优秀学生干部 · 优秀毕业生</div>
        </TimelineItem>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import IconLink from './components/IconLink.vue';
import Badge from './components/Badge.vue';
import TimelineItem from './components/TimelineItem.vue';
import Card from './components/Card.vue';
</script>

<style>
/* A4 打印与 PDF 优化 */
@page {
  size: A4;
  margin: 20mm;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  margin: 0;
  padding: 0;
  /* A4 内容区宽度：210mm - 40mm(边距) = 170mm */
  width: 170mm;
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.page {
  width: 100%;
  max-width: 170mm;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
}

.card h2 {
  margin: 0 0 2px;
  font-size: 18px;
  color: #0f172a;
}

.header-title-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.card-header-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}

.card-header-tip {
  margin: 0;
  color: #6b7280;
}

.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.intro-row {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.intro-column {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: #eef2ff;
  border: 1px solid #e5e7eb;
}

.intro-column-right {
  text-align: left;
}

.list {
  margin: 0;
  padding-left: 18px;
  color: #475569;
  font-size: 13px;
  line-height: 1.6;
}

.list li {
  margin-bottom: 6px;
}

.list li:last-child {
  margin-bottom: 0;
}

.project-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.project-row h3 {
  margin: 0;
}

.project-link {
  flex-shrink: 1;
  word-break: break-all;
  font-size: 12px;
}

.list h3 {
  margin: 0 0 2px;
  font-size: 14px;
  color: #1e293b;
}

.list p {
  margin: 2px 0 0;
}

a {
  color: #2563eb;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

.note {
  margin-top: 10px;
  font-size: 12px;
  color: #4b5563;
  padding: 8px 12px;
  border-radius: 8px;
  background: #e0f2fe;
}

.paragraph {
  margin: 2px 0 6px;
  font-size: 13px;
  color: #475569;
}

.paragraph.small {
  font-size: 12px;
}

.timeline {
  position: relative;
  padding-left: 1.5rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0.35rem;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #f97316, #ef4444);
}

.timeline-year {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.25rem;
  font-size: 14px;
}

.timeline-text {
  margin: 0 0 0.25rem;
  color: #6b7280;
  font-size: 13px;
}

.timeline-tag {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 999px;
  background: #fee2e2;
  color: #b91c1c;
  font-size: 11px;
}

/* 打印时隐藏可能的屏幕元素，优化 PDF 输出 */
@media print {
  body {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .card {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

.icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: 6px;
  border-radius: 6px;
  color: #2563eb;
  vertical-align: middle;
}

.icon-link:hover {
  background: rgba(37, 99, 235, 0.10);
  text-decoration: none;
}

.icon-link svg {
  width: 16px;
  height: 16px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
