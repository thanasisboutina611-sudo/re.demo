"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (!res.ok) {
      setError("密码错误");
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="adm-login-page">
      <form className="adm-login-card" onSubmit={submit}>
        <div className="adm-brand adm-brand-center">
          <span className="adm-brand-mark">R</span>
          <div><b>Re:Life</b><small>管理后台</small></div>
        </div>
        <h1>登录</h1>
        <p>默认密码：admin123（可通过 ADMIN_PASSWORD 环境变量修改）</p>
        <label>
          管理员密码
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="输入密码"
            autoFocus
          />
        </label>
        {error && <div className="adm-error">{error}</div>}
        <button type="submit" className="adm-btn adm-btn-primary" disabled={loading}>
          {loading ? "登录中..." : "进入后台"}
        </button>
      </form>
    </div>
  );
}
