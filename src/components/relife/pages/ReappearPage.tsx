/**
 * @file ReappearPage.tsx
 * @description Reappear AI 数字人 — 三步向导（上传 → 配置 → 对话）
 */
"use client";

import Image from "next/image";
import { useState } from "react";
import { RelifePage } from "@/components/relife/RelifePage";
import { REAPPEAR_FORM } from "@/lib/relife-data";

export function ReappearPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", tone: REAPPEAR_FORM.tones[0] as string, style: REAPPEAR_FORM.styles[0] as string, story: "" });

  return (
    <RelifePage title="Reappear · 重现" subtitle="AI 数字人创建 — 让记忆拥有新的载体">
      <div className="rl-steps" data-reveal="up">
        {REAPPEAR_FORM.steps.map((label, i) => (
          <button key={label} type="button" className={i <= step ? "is-active" : ""} onClick={() => setStep(i)}>
            <span>{i + 1}</span>{label}
          </button>
        ))}
      </div>

      {step === 0 && (
        <div className="rl-panel" data-reveal="scale">
          <h2>上传照片 / 视频 / 声音</h2>
          <div className="rl-upload-zone">
            <Image src="/assets/generated/team-priestess.png" alt="示例" width={120} height={120} />
            <p>拖拽文件到此处，或点击上传</p>
            <button type="button" className="rl-btn-outline">选择文件</button>
          </div>
          <button type="button" className="rl-btn-primary" onClick={() => setStep(1)}>下一步</button>
        </div>
      )}

      {step === 1 && (
        <div className="rl-panel" data-reveal="scale">
          <h2>AI 生成数字人</h2>
          <div className="rl-form-grid">
            <label>名称<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="给数字人起名" /></label>
            <label>语气<select value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })}>{REAPPEAR_FORM.tones.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label>语言风格<select value={form.style} onChange={(e) => setForm({ ...form, style: e.target.value })}>{REAPPEAR_FORM.styles.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="full">背景故事<textarea value={form.story} onChange={(e) => setForm({ ...form, story: e.target.value })} placeholder="描述性格、习惯与重要记忆..." rows={4} /></label>
          </div>
          <div className="rl-loading-demo"><div className="rl-spinner" /><span>AI 正在学习记忆...</span></div>
          <button type="button" className="rl-btn-primary" onClick={() => setStep(2)}>开始创建</button>
        </div>
      )}

      {step === 2 && (
        <div className="rl-panel rl-chat-panel" data-reveal="up">
          <div className="rl-chat-avatar">
            <Image src="/assets/generated/team-priestess.png" alt="数字人" width={80} height={80} />
            <div><b>{form.name || "数字伙伴"}</b><small>在线 · 已就绪</small></div>
          </div>
          <div className="rl-chat-box">
            <div className="rl-chat-msg bot">你好，很高兴再次与你对话。</div>
            <div className="rl-chat-msg user">我想听听你的声音。</div>
          </div>
          <div className="rl-chat-input">
            <input placeholder="输入消息..." />
            <button type="button" className="rl-btn-primary">发送</button>
          </div>
        </div>
      )}
    </RelifePage>
  );
}
