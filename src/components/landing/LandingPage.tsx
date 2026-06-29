"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";

const worlds = [
  { id: "aether", index: "01", name: "浮空森域", en: "Aether Wilds", type: "自然生态", image: "/assets/generated/env-forest.png", description: "在云海、巨木与浮空群岛间探索失落文明。", status: "可探索" },
  { id: "mirror", index: "02", name: "镜都零区", en: "Mirror City", type: "未来城市", image: "/assets/generated/env-cyber.png", description: "由玩家共同塑造秩序的数字文明中心。", status: "开放中" },
  { id: "frost", index: "03", name: "霜境边陲", en: "Frost Frontier", type: "极地荒野", image: "/assets/generated/env-snow.png", description: "穿越冰川裂谷，寻找埋藏在雪线之下的能源。", status: "探索中" },
  { id: "harbor", index: "04", name: "潮汐港湾", en: "Tidal Harbor", type: "海洋贸易", image: "/assets/generated/env-harbor.png", description: "驾驶飞船与舰艇，连接遍布世界的自由市场。", status: "即将开放" },
];

const systems = [
  { no: "01", label: "创造", title: "你的选择，塑造世界", text: "从一间小屋到一座城市。土地、建筑与规则，都由玩家共同创造。", image: "/assets/generated/activity-building.png" },
  { no: "02", label: "生活", title: "每一种职业都有价值", text: "采集、种植、制造、运输与交易，构成持续运转的真实经济。", image: "/assets/generated/activity-farming.png" },
  { no: "03", label: "拥有", title: "资产真正属于创造者", text: "关键资产拥有清晰的数字凭证，能够被使用、组合与自由流通。", image: "/assets/generated/feature-own.png" },
];

const roadmap = [
  { date: "2025 Q4", title: "原型世界", text: "世界编辑器与核心生存系统", done: true },
  { date: "2026 Q1", title: "Alpha 测试", text: "首批探索者封闭测试", active: true },
  { date: "2026 Q2", title: "创造者经济", text: "资产市场与职业系统上线" },
  { date: "2026 Q3", title: "镜像协议", text: "AI 数字角色与开放接口" },
  { date: "2026 Q4", title: "开放世界", text: "多区域互联与全球测试" },
];

const faqs = [
  ["Mirror World 是什么？", "一个由玩家共同创造、经营并拥有的开放数字世界。我们将游戏世界、AI 角色与可验证的数字资产组合在同一套持续演化的生态中。"],
  ["如何参与测试？", "加入探索者名单后，我们会按测试阶段分批发送资格与客户端说明。"],
  ["支持哪些平台？", "首个 Alpha 版本以 PC 为主，移动端与空间计算设备将在后续版本逐步适配。"],
];

function Mark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand" aria-label="Mirror World">
      <svg className="brand-mark" viewBox="0 0 44 32" aria-hidden="true"><path d="M2 28 9 4l13 17L35 4l7 24h-7l-3.5-12L22 29 12.5 16 9 28H2Z" fill="currentColor" /></svg>
      {!compact && <div><b>MIRROR WORLD</b><span>镜相世界</span></div>}
    </div>
  );
}

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function LandingPage() {
  useLenis(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeWorld, setActiveWorld] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mw-site">
      <header className={`mw-header ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}><Mark /></a>
        <nav className={menuOpen ? "is-open" : ""} aria-label="主导航">
          <a href="#worlds" onClick={() => setMenuOpen(false)}>探索世界</a><a href="#systems" onClick={() => setMenuOpen(false)}>核心玩法</a><a href="#reappear" onClick={() => setMenuOpen(false)}>数字生命</a><a href="#roadmap" onClick={() => setMenuOpen(false)}>路线图</a><a href="#about" onClick={() => setMenuOpen(false)}>关于我们</a>
        </nav>
        <div className="header-actions"><span className="language">CN <i /> EN</span><a href="#join" className="nav-cta">申请测试 <ArrowIcon /></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="切换菜单" aria-expanded={menuOpen}><span /><span /></button></div>
      </header>

      <main>
        <section className="hero" id="home">
          <Image src="/assets/generated/hero-mirror-world-v2.png" alt="探索者眺望镜相世界" fill priority quality={90} className="hero-image" sizes="100vw" />
          <div className="hero-shade" /><div className="hero-grid" />
          <div className="hero-content">
            <div className="eyebrow"><span>WORLD PROTOCOL · 001</span><i /></div>
            <h1>进入另一个<br /><em>真实的世界</em></h1>
            <p>现实的规则在这里被重新书写。探索、创造、交易，与全球玩家共同建立持续生长的数字文明。</p>
            <div className="hero-actions"><a href="#worlds" className="primary-btn">开始探索 <ArrowIcon /></a><button className="text-btn" onClick={() => document.querySelector("#systems")?.scrollIntoView({ behavior: "smooth" })}><span className="play"><i /></span> 观看世界预告 <small>02:14</small></button></div>
          </div>
          <div className="hero-meta"><div><span>SERVER</span><b><i className="live-dot" /> ASIA · 01</b></div><div><span>WORLD STATE</span><b>ALPHA / ONLINE</b></div><div><span>COORDINATES</span><b>31.2304° N, 121.4737° E</b></div></div>
          <a href="#worlds" className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></a>
        </section>

        <section className="signal-bar" aria-label="实时数据"><div><span>探索者</span><strong>128,460</strong><small>+12.4%</small></div><div><span>在线居民</span><strong>8,932</strong><small className="online">LIVE</small></div><div><span>已创造资产</span><strong>2.41M</strong><small>ON-CHAIN</small></div><div><span>世界覆盖</span><strong>32</strong><small>REGIONS</small></div></section>

        <section className="worlds section-shell" id="worlds">
          <div className="section-heading"><div><span className="section-index">01 / DISCOVER</span><h2>世界没有边界</h2></div><p>从自然荒野到未来都市，每个区域都拥有独立生态、资源与社会规则。</p></div>
          <div className="world-stage">
            <div className="world-visual">
              {worlds.map((world, index) => <Image key={world.id} src={world.image} alt={world.name} fill className={index === activeWorld ? "is-active" : ""} sizes="(max-width: 900px) 100vw, 68vw" />)}
              <div className="world-visual-shade" /><div className="world-copy"><span>{worlds[activeWorld].type}</span><h3>{worlds[activeWorld].name}</h3><p>{worlds[activeWorld].en}</p></div><span className="world-counter">{worlds[activeWorld].index} / 04</span>
            </div>
            <div className="world-list">{worlds.map((world, index) => <button key={world.id} onMouseEnter={() => setActiveWorld(index)} onFocus={() => setActiveWorld(index)} onClick={() => setActiveWorld(index)} className={index === activeWorld ? "is-active" : ""}><span className="world-no">{world.index}</span><span><b>{world.name}</b><small>{world.description}</small></span><i>{world.status}</i></button>)}</div>
          </div>
        </section>

        <section className="systems section-shell" id="systems">
          <div className="section-heading compact"><div><span className="section-index">02 / PLAY YOUR WAY</span><h2>不只是在游戏</h2></div><p>在一个真正持续运行的世界里，每个行动都会留下结果。</p></div>
          <div className="system-grid">{systems.map((system) => <article key={system.no} className="system-card"><Image src={system.image} alt={system.title} fill sizes="(max-width: 800px) 100vw, 33vw" /><div className="system-overlay" /><div className="system-top"><span>{system.no}</span><i>{system.label}</i></div><div className="system-copy"><h3>{system.title}</h3><p>{system.text}</p><button aria-label={`了解${system.label}`}><ArrowIcon /></button></div></article>)}</div>
        </section>

        <section className="reappear" id="reappear">
          <div className="reappear-art"><Image src="/assets/generated/team-mage.png" alt="AI 数字角色" fill sizes="(max-width: 900px) 100vw, 50vw" /><div className="digital-line l1" /><div className="digital-line l2" /><div className="digital-line l3" /></div>
          <div className="reappear-copy"><span className="section-index">03 / REAPPEAR</span><p className="kicker">数字生命计划</p><h2>让记忆拥有<br />新的载体</h2><p>在合法授权、隐私保护与清晰边界之下，AI 学习你的表达、记忆与偏好，成为可持续成长的数字伙伴。</p><div className="feature-lines"><div><span>01</span><b>多模态记忆</b><small>文本 · 声音 · 影像</small></div><div><span>02</span><b>持续成长</b><small>对话 · 学习 · 陪伴</small></div><div><span>03</span><b>用户掌控</b><small>授权 · 隐私 · 删除</small></div></div><a href="#join" className="outline-btn">了解数字生命计划 <ArrowIcon /></a></div>
        </section>

        <section className="roadmap section-shell" id="roadmap">
          <div className="section-heading"><div><span className="section-index">04 / ROADMAP</span><h2>通往镜相世界</h2></div><p>每一个里程碑都向创造者开放。世界的下一步，由社区共同决定。</p></div>
          <div className="timeline">{roadmap.map((phase, index) => <article key={phase.date} className={`${phase.done ? "is-done" : ""} ${phase.active ? "is-active" : ""}`}><div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div><p>{phase.date}</p><h3>{phase.title}</h3><small>{phase.text}</small>{phase.active && <b>IN PROGRESS</b>}</article>)}</div>
        </section>

        <section className="about section-shell" id="about">
          <div className="manifesto"><span className="section-index">05 / MANIFESTO</span><p>“我们不是在创造另一个游戏，<br />而是在构建一个由所有人共同拥有的世界。”</p></div>
          <div className="faq-list">{faqs.map(([question, answer], index) => <button key={question} className={openFaq === index ? "is-open" : ""} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{String(index + 1).padStart(2, "0")}</span><b>{question}</b><i>+</i><small>{answer}</small></button>)}</div>
        </section>

        <section className="join" id="join"><Image src="/assets/generated/env-castle.png" alt="镜相世界城市" fill sizes="100vw" /><div className="join-shade" /><div className="join-content"><Mark compact /><span>THE WORLD IS WAITING</span><h2>成为第一批<br />镜相世界探索者</h2><p>获取 Alpha 测试资格、世界开发日志与创造者计划更新。</p><form onSubmit={(event) => event.preventDefault()}><input type="email" aria-label="邮箱地址" placeholder="输入你的邮箱地址" required /><button type="submit">加入探索者名单 <ArrowIcon /></button></form></div></section>
      </main>

      <footer className="mw-footer"><Mark /><p>© 2026 Mirror World Foundation. Build beyond reality.</p><div><a href="#">X / Twitter</a><a href="#">Discord</a><a href="#">GitHub</a></div></footer>
    </div>
  );
}
