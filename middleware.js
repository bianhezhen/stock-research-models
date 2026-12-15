import { next } from "@vercel/functions";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "gemcodex_auth";
const TOKEN_CONTEXT = "gemcodex-private-v1";
const COOKIE_MAX_AGE = 31536000; // 1 year

function sha256Bytes(value) {
  return createHash("sha256").update(String(value ?? ""), "utf8").digest();
}

function safeEqualStrings(a, b) {
  return timingSafeEqual(sha256Bytes(a), sha256Bytes(b));
}

function computeAuthToken(password) {
  return createHmac("sha256", String(password)).update(TOKEN_CONTEXT).digest("hex");
}

function sanitizeNext(raw) {
  if (typeof raw !== "string" || !raw) return "/";
  if (
    !raw.startsWith("/") ||
    raw.startsWith("//") ||
    raw.startsWith("/\\") ||
    raw.startsWith("/__auth")
  ) {
    return "/";
  }
  return raw;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getCookie(cookieHeader, name) {
  if (!cookieHeader) return "";
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    if (part.slice(0, eq).trim() === name) {
      const rawVal = part.slice(eq + 1).trim();
      try {
        return decodeURIComponent(rawVal);
      } catch {
        return rawVal;
      }
    }
  }
  return "";
}

function isHttpsRequest(request, url) {
  const fwdProto = (request.headers.get("x-forwarded-proto") || "").toLowerCase();
  return url.protocol === "https:" || fwdProto === "https";
}

function buildCookieHeader(value, maxAge, isHttps) {
  let header = `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
  if (isHttps) header += "; Secure";
  return header;
}

function renderShell({ title, body }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${escapeHtml(title)}</title>
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="股票模型" />
  <meta name="theme-color" content="#0f2942" />
  <meta name="robots" content="noindex, nofollow" />
  <link rel="manifest" href="/manifest.json" />
  <link rel="apple-touch-icon" href="/icon.svg" />
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(20px, env(safe-area-inset-top)) 20px max(24px, env(safe-area-inset-bottom));
      background: radial-gradient(circle at top, #173a5e 0%, #091524 68%);
      color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Noto Sans SC", sans-serif;
    }
    .card {
      width: 100%;
      max-width: 400px;
      background: rgba(15, 31, 51, 0.92);
      border: 1px solid rgba(148, 163, 184, 0.24);
      border-radius: 20px;
      padding: 28px 24px;
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
    }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.16);
      color: #7dd3fc;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 12px;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 22px;
      line-height: 1.3;
    }
    p {
      margin: 0 0 18px;
      font-size: 14px;
      line-height: 1.55;
      color: #cbd5e1;
    }
    .err {
      margin: 0 0 14px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(239, 68, 68, 0.18);
      border: 1px solid rgba(248, 113, 113, 0.45);
      color: #fecaca;
      font-size: 13.5px;
    }
    label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      color: #94a3b8;
    }
    input[type="password"],
    input[type="url"] {
      width: 100%;
      padding: 13px 14px;
      border-radius: 12px;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: #0b1829;
      color: #ffffff;
      font-size: 16px;
      outline: none;
      margin-bottom: 16px;
    }
    input[type="password"]:focus,
    input[type="url"]:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2);
    }
    button,
    .btn-secondary {
      width: 100%;
      display: inline-block;
      text-align: center;
      text-decoration: none;
      padding: 13px 16px;
      border: 0;
      border-radius: 12px;
      font-size: 15.5px;
      font-weight: 600;
      cursor: pointer;
    }
    button {
      background: linear-gradient(135deg, #0284c7, #2563eb);
      color: #ffffff;
    }
    .btn-secondary {
      margin-top: 10px;
      background: rgba(148, 163, 184, 0.15);
      color: #e2e8f0;
      border: 1px solid rgba(148, 163, 184, 0.25);
      font-size: 14px;
    }
    code {
      padding: 2px 6px;
      border-radius: 6px;
      background: rgba(148, 163, 184, 0.18);
      font-size: 13px;
    }
  </style>
</head>
<body>
  <main class="card">
    ${body}
  </main>
</body>
</html>`;
}

function renderLoginHtml(nextPath, errorMsg = "") {
  const safeNext = sanitizeNext(nextPath);
  const errHtml = errorMsg ? `<div class="err">${escapeHtml(errorMsg)}</div>` : "";
  return renderShell({
    title: "私人验证｜股票研究模型总控台",
    body: `
      <span class="badge">仅限私人访问</span>
      <h1>股票研究模型总控台</h1>
      <p>请输入访问密码，在此设备上解锁研究模型库。</p>
      ${errHtml}
      <form method="post" action="/__auth/login">
        <input type="hidden" name="next" value="${escapeHtml(safeNext)}" />
        <label for="access-pw">私人访问密码</label>
        <input id="access-pw" type="password" name="password" autocomplete="current-password" placeholder="输入私人访问密码" required autofocus />
        <button type="submit">解锁进入（记住此 iPhone 一年）</button>
      </form>
    `,
  });
}

function renderMissingEnvHtml() {
  return renderShell({
    title: "尚未设置访问密码｜股票研究模型总控台",
    body: `
      <span class="badge">503 未完成设置</span>
      <h1>尚未设置私人访问密码</h1>
      <p>为保护研究模型和 Excel 底稿，设置密码前暂时无法访问。</p>
      <p>请在 Vercel 项目的 <strong>Settings → Environment Variables</strong> 中添加 <code>ACCESS_PASSWORD</code>，填写密码后点击 <strong>Redeploy</strong>。</p>
    `,
  });
}

function renderBuybackLinkerHtml() {
  return renderShell({
    title: "设置港股回购监控 App 链接",
    body: `
      <span class="badge">App 互通设置</span>
      <h1>关联私人部署的港股回购监控应用</h1>
      <p id="status-msg">粘贴你部署好的私人 <code>hkex-buyback-monitor</code> Vercel 网址，之后点击「港股回购监控 App」便会自动跳转。</p>
      <form id="linker-form">
        <label for="buyback-url">港股回购监控 Vercel 网址</label>
        <input id="buyback-url" type="url" placeholder="https://your-buyback-app.vercel.app" required />
        <button type="submit">保存并打开港股回购监控</button>
      </form>
      <a class="btn-secondary" href="/">返回模型总控台</a>
      <script>
        (function () {
          var KEY = "gemcodex_buyback_url";
          var params = new URLSearchParams(window.location.search);
          var edit = params.get("edit") === "1";
          var saved = "";
          try { saved = localStorage.getItem(KEY) || ""; } catch (e) {}
          var input = document.getElementById("buyback-url");
          if (saved) input.value = saved;
          if (!edit && saved && /^https?:\\/\\//i.test(saved)) {
            window.location.replace(saved);
            return;
          }
          document.getElementById("linker-form").addEventListener("submit", function (ev) {
            ev.preventDefault();
            var val = (input.value || "").trim();
            if (!/^https?:\\/\\//i.test(val)) {
              alert("请输入以 https:// 开头的完整网址");
              return;
            }
            try { localStorage.setItem(KEY, val); } catch (e) {}
            window.location.href = val;
          });
        })();
      </script>
    `,
  });
}

function handleGoBuyback() {
  const configured = (process.env.BUYBACK_APP_URL || "").trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: configured,
        "Cache-Control": "private, no-store",
      },
    });
  }
  return new Response(renderBuybackLinkerHtml(), {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname;

  // Keep manifest and Home Screen icon accessible so iOS PWA icon generation always works
  if (path === "/manifest.json" || path === "/icon.svg") {
    return next();
  }

  const isHttps = isHttpsRequest(request, url);

  if (path === "/__auth/logout") {
    return new Response(null, {
      status: 303,
      headers: {
        Location: "/",
        "Set-Cookie": buildCookieHeader("", 0, isHttps),
        "Cache-Control": "private, no-store",
      },
    });
  }

  const accessPassword = process.env.ACCESS_PASSWORD || "";
  if (!accessPassword) {
    if (process.env.VERCEL) {
      return new Response(renderMissingEnvHtml(), {
        status: 503,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "private, no-store",
        },
      });
    }
    if (path === "/go/buyback") {
      return handleGoBuyback();
    }
    return next();
  }

  const expectedToken = computeAuthToken(accessPassword);

  if (path === "/__auth/login") {
    if (request.method !== "POST") {
      return new Response(null, {
        status: 303,
        headers: {
          Location: "/",
          "Cache-Control": "private, no-store",
        },
      });
    }
    const rawBody = await request.text();
    const form = new URLSearchParams(rawBody);
    const submitted = form.get("password") || "";
    const safeNext = sanitizeNext(form.get("next") || "/");

    if (safeEqualStrings(submitted, accessPassword)) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: safeNext,
          "Set-Cookie": buildCookieHeader(expectedToken, COOKIE_MAX_AGE, isHttps),
          "Cache-Control": "private, no-store",
        },
      });
    }

    return new Response(renderLoginHtml(safeNext, "密码不正确，请重新输入。"), {
      status: 401,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "private, no-store",
      },
    });
  }

  const cookieVal = getCookie(request.headers.get("cookie") || "", COOKIE_NAME);
  if (cookieVal && safeEqualStrings(cookieVal, expectedToken)) {
    if (path === "/go/buyback") {
      return handleGoBuyback();
    }
    return next({
      headers: {
        "Cache-Control": "private, no-store",
      },
    });
  }

  const accept = (request.headers.get("accept") || "").toLowerCase();
  if (path.endsWith(".json") || accept.includes("application/json")) {
    return new Response(JSON.stringify({ detail: "Unauthorized" }), {
      status: 401,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "private, no-store",
      },
    });
  }

  return new Response(renderLoginHtml(path + url.search), {
    status: 401,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}
