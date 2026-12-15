# 股票研究模型与实时估值总库 (Stock Research Models · Live Quotes & Market Cap)

- **在线总控台（GitHub Pages 即开即用）**：<https://bianhezhen.github.io/stock-research-models/>
- **香港 12 家金矿股深度分析 v3（在线交互仪表板｜53 座单矿 × 7 档金价压测）**：<https://bianhezhen.github.io/stock-research-models/gold/hk-12-gold-miners-v3.html>
- **模型一（在线交互版）｜全港股护城河收息组合模型 (`v0.3 R2`)**：<https://bianhezhen.github.io/stock-research-models/value/moat-dividend.html>
- **模型二（在线交互版）｜港股破净现金收息组合模型 (`市值 ≤ 1.0× 严格净现金`)**：<https://bianhezhen.github.io/stock-research-models/value/net-cash-dividend.html>
- **港股回购监控 App & PWA**：<https://bianhezhen.github.io/hkex-buyback-monitor/>

## 本机预览（Uvicorn）

在项目根目录执行以下命令，然后打开 <http://127.0.0.1:8889/>。

```bash
python3 -m pip install -r requirements.txt
uvicorn app:app --host 127.0.0.1 --port 8889
```

如需在同一局域网内用手机测试，将 `--host` 改为 `0.0.0.0`，然后用手机打开 `http://电脑的局域网IP:8889/`。本机预览不执行 Vercel 密码验证，请只在可信任的网络上分享。按 `Ctrl+C` 停止服务。

---

## 一、港股收息双模型独立分拆专区（护城河收息模型 vs 破净现金收息模型）

原有的「双引擎收息组合」已拆分为**两个独立收息模型**，持仓互相独立。每个模型均提供 GitHub Pages 交互页面、可在 GitHub 上直接阅读的报告和独立的 Excel 底稿。交互页面支持实时股价、A+H 实算市值和每手整股测算。

| 独立模型 | 选股哲学与硬门槛 | 核心代表持股 | 正常化税后净息率 | 在线交互网页 (GitHub Pages) | GitHub 原生直读报告 | 独立 Excel 底稿 |
| :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| **模型一：全港股护城河收息组合模型** *(v0.3 R2)* | 扫描全市场 2,767 只普通股+REIT；美债 **5.06%** 门槛、严格高净现金、10年低谷正 FCF 与 6 栏极端压测；`PENDING=0%` | `00811` 新华文轩、`02669` 中海物业、`01126` 德林国际、`02232` 晶苑国际、`01127` 狮子山 *(及模式C `00941`/`00883`)* | **5.92%** *(模式A 46%+54%现金)* / **6.29%** *(模式C)* | [打开模型一在线版 ↗](https://bianhezhen.github.io/stock-research-models/value/moat-dividend.html) | [`value/MOAT_DIVIDEND_MODEL.md`](./value/MOAT_DIVIDEND_MODEL.md) | [`全港股护城河收息组合模型_v03_r2_20261207.xlsx`](./models/value/%E5%85%A8%E6%B8%AF%E8%82%A1%E6%8A%A4%E5%9F%8E%E6%B2%B3%E6%94%B6%E6%81%AF%E7%BB%84%E5%90%88%E6%A8%A1%E5%9E%8B_v03_r2_20261207.xlsx) |
| **模型二：港股破净现金收息组合模型** *(Negative EV)* | 主板 2,453 只股票精筛 **实时总市值 ≤ 1.0× 严格净现金**（A 级 `0.45×–0.86×`）；剔除零普通息陷阱与假并表 | `03983` 中海化、`06626` 越秀服务、`00710` 京东方精电、`02877` 神威、`00032` 港通、`02348` 东瑞、`00113` 迪生、`00420` 福田、`01896` 猫眼 *(备含 `00909`)* | **6.64%** *(模式A 常规息；TTM 8.08%；穿透净现金 1.52×)* | [打开模型二在线版 ↗](https://bianhezhen.github.io/stock-research-models/value/net-cash-dividend.html) | [`value/NET_CASH_DIVIDEND_MODEL.md`](./value/NET_CASH_DIVIDEND_MODEL.md) | [`港股破净现金收息组合模型_20261207.xlsx`](./models/value/%E6%B8%AF%E8%82%A1%E7%A0%B4%E5%87%80%E7%8E%B0%E9%87%91%E6%94%B6%E6%81%AF%E7%BB%84%E5%90%88%E6%A8%A1%E5%9E%8B_20261207.xlsx) |

---

## 二、选配：iPhone 私人密码锁部署（Vercel 3 分钟设置）

如需独立部署并设置访问密码，项目已内置服务端密码验证（`middleware.js` + `vercel.json`）和 iPhone PWA 图标配置（`manifest.json` / `icon.svg`）。

1. 登录免费的 [Vercel](https://vercel.com)（以 GitHub 账号授权登录），点击 **Add New Project** 并导入仓库 `bianhezhen/stock-research-models`（Root Directory 保持根目录 `/` 即可）。
2. 在 **Environment Variables** 新增 `ACCESS_PASSWORD`（必填）及选填 `BUYBACK_APP_URL`。
3. 点击 **Deploy**，在 iPhone 上用 Safari 打开生成的网址 `https://你的项目.vercel.app`，选择「添加到主屏幕」。

---

## 三、研究模型目录（GitHub Pages 在线直达与相对路径）

### 1. 石油与天然气
- **中海油 CNOOC Research v34 (`00883.HK`)**：[`oil/index.html`](./oil/index.html)
- **六大油企盈利预测引擎 (`00883` · `XOM` · `CVX` · `COP` · `OXY` · `PBR`)**：[`oil/earnings-lab.html`](./oil/earnings-lab.html)
- **中国石油油价敏感度模型 (`00857.HK`)**：[`oil/petrochina/index.html`](./oil/petrochina/index.html)
- **全球上游油企 Brent $85 估值研究**：[`oil/brent85.html`](./oil/brent85.html)
- **Occidental (`OXY`) 页岩油四季业绩与经济性**：[`oil/oxy-2025.html`](./oil/oxy-2025.html)

### 2. 黄金与矿业
- **香港 12 家金矿股深度分析 v3（2023A–2026Q3 传导 · 53 座单矿 LOM · 2,500–5,000 美元/盎司七档压测 · 统一亿港元）**：[在线交互版 ↗](https://bianhezhen.github.io/stock-research-models/gold/hk-12-gold-miners-v3.html) · [GitHub 报告](./gold/HK_12_GOLD_MINERS_V3_REPORT.md) · [Excel 模型](./models/gold/1031_%E9%A6%99%E6%B8%AF12%E9%87%91%E7%9F%BF%E8%82%A1%E6%B7%B1%E5%BA%A6%E5%88%86%E6%9E%90_%E4%B8%9A%E7%BB%A9%E5%AF%BF%E5%91%BD%E4%B8%8E%E9%87%91%E4%BB%B7%E6%95%8F%E6%84%9F%E5%BA%A6_20261208.xlsx)
- **金矿股研究室 v2（`02259.HK` 逐矿桥接 · US$2,000–5,000 压力测试 · 18 家港股／国际金矿实时市值对比）**：[`gold/index.html`](./gold/index.html)
- **紫金矿业 2026 业绩预测与五年分析框架 (`02899.HK` A+H 实算实时市值)**：[`mining/zijin-2899.html`](./mining/zijin-2899.html)

### 3. 煤炭
- **香港煤炭股 IFRS 18 季交互与分部敏感度模型 (`01088` · `01171` · `01898`)**：[`coal/index.html`](./coal/index.html)

### 4. 集运与油运
- **航运盈利研究室｜中远海控 (`01919.HK`) 与国际集运同业敏感度**：[`shipping/index.html`](./shipping/index.html)
- **中远海能 (`01138.HK`) 18 季财务回测与 VLCC 运价敏感度**：[`shipping/cosco-energy-1138.html`](./shipping/cosco-energy-1138.html)

### 5. 半导体与存储芯片
- **三星电子 (`005930.KS`) & SK 海力士 (`000660.KS`) 五年 K-IFRS 与 2027 HBM 情景估值**：[`value/semiconductor.html`](./value/semiconductor.html)

### 6. 港股高息、护城河、破净现金与事件驱动
- **模型一（独立版）：全港股护城河收息组合模型 (`v0.3 R2 · 2,767 股全扫描`)**：[在线交互版 ↗](https://bianhezhen.github.io/stock-research-models/value/moat-dividend.html) · [GitHub 报告](./value/MOAT_DIVIDEND_MODEL.md)
- **模型二（独立版）：港股破净现金收息组合模型 (`市值 ≤ 1.0× 严格净现金`)**：[在线交互版 ↗](https://bianhezhen.github.io/stock-research-models/value/net-cash-dividend.html) · [GitHub 报告](./value/NET_CASH_DIVIDEND_MODEL.md)
- **港股主板严格净现金核心实时监控 (16只) · PB<1 价值池 (17只) · `00655` 穿透 NAV · `03818` Level 3 核对**：[在线交互版 ↗](https://bianhezhen.github.io/stock-research-models/value/net-cash-pb.html)
- **高息低估值核心三股 (`00941` · `00883` · `00288`)**：[`value/hsi-core-three.html`](./value/hsi-core-three.html)
- **恒指低估值高派息及环球估值折让**：[`value/hsi-high-dividend.html`](./value/hsi-high-dividend.html)
- **万洲国际 (`00288.HK`) 完整投资分析**：[`value/wh-group-0288.html`](./value/wh-group-0288.html)

---

## 四、实时股价与市值更新架构

1. **浏览器直连实时行情 (`assets/live-quotes.js`)**：通过支持跨域访问（`Access-Control-Allow-Origin: *`）的腾讯财经批量行情接口 (`qt.gtimg.cn`) 及实时汇率接口 (`open.er-api.com`)，在页面打开时获取港股、沪深 A 股、美股及六大商品期货（Brent、WTI、Henry Hub、COMEX 黄金、白银、美铜），并每 60–90 秒自动刷新。
2. **双重上市市值精算**：针对 A+H 双重上市标的（如 `00883`、`00857`、`01088`、`01171`、`01898`、`01919`、`01138`、`02899`、`01787`、`00941`、`00811`），同时计算并展示 **A+H 实算总市值**（港股流通市值 ＋ A股流通市值折合港元）与 **H股口径总市值**（总股本 × H股现价）。
3. **跨市场定时快照 (`data/market-snapshot.json` & `.github/workflows/update-market-snapshot.yml`)**：针对韩国 KRX（`005930.KS`、`005935.KS`、`000660.KS`）、澳洲 ASX 及台湾 TWSE 同业，由 GitHub Actions 定时自动更新快照，并作为离线安全备份，确保零 `NaN` 错误。
4. **完整 Excel 底稿 (`models/`)**：完整同步并保留各板块最新核实 `.xlsx` 工作簿。
