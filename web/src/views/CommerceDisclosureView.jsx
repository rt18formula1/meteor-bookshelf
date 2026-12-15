import React from "react";

/* 特定商取引法に基づく表記（/legal/commerce-disclosure）。
   ログイン不要で表示する単独ページ。 */
const ROWS = [
  ["販売事業者", "請求があった場合に遅滞なく開示します。"],
  ["運営責任者", "塚本隆正"],
  ["所在地", "請求があった場合に遅滞なく開示します。"],
  ["電話番号", "請求があった場合に遅滞なく開示します。"],
  ["メールアドレス", "support@meteora-cs.com"],
  ["販売価格", "エクスポートプラン：月額300円（税込）"],
  ["商品代金以外の必要料金", "ありません。インターネット接続に必要な通信料金等はお客様のご負担となります。"],
  ["支払方法", "クレジットカード決済（利用可能なカードブランドは決済画面に表示されます）"],
  ["支払時期", "お申し込み時に初回分をお支払いいただき、以後は毎月の更新日に自動で請求します。"],
  ["役務の提供時期", "決済完了後、直ちにご利用いただけます。"],
  ["動作環境", "インターネット接続環境と、JavaScriptが有効な最新のWebブラウザが必要です。"],
  [
    "解約について",
    "ログイン後、設定画面のエクスポートプラン欄にある「解約を予約する」ボタンからいつでも解約予約ができます。解約予約後は次回以降の自動更新と請求が停止し、契約期間満了日までご利用いただけます。解約予約は、契約期間満了日までは同じ画面から取り消すことができます。",
  ],
  [
    "返金について",
    "デジタルサービスの性質上、決済完了後の返金は原則として行いません。ただし、重複請求があった場合や、当方の不具合によりサービスをご利用いただけなかった場合は、メールにてご連絡ください。内容を確認のうえ、個別に対応します。",
  ],
];

const wrap = { maxWidth: 820, margin: "0 auto", padding: "0 20px" };

export default function CommerceDisclosureView() {
  return (
    <div style={{ background: "#fdf6ee", color: "#2d1a08", minHeight: "100vh", fontFamily: "'Noto Sans JP', sans-serif" }}>
      <header style={{ ...wrap, display: "flex", alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 4 }}>
        <img src="/icon-192.png" alt="" width="40" height="40" style={{ borderRadius: 10 }} />
        <span style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 700, fontSize: 20 }}>わたしの本棚の手帖</span>
        <span style={{ marginLeft: "auto" }}>
          <a href="/lp" style={{ color: "#b8620a", fontWeight: 700, textDecoration: "none" }}>トップページ</a>
        </span>
      </header>

      <main style={{ ...wrap, paddingTop: 28, paddingBottom: 48 }}>
        <h1 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "clamp(26px, 5vw, 36px)", margin: "0 0 24px" }}>
          特定商取引法に基づく表記
        </h1>
        <div style={{ background: "#fff8f0", border: "1px solid #eee0cb", borderRadius: 16, overflow: "hidden" }}>
          {ROWS.map(([label, value], index) => (
            <div
              key={label}
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(130px, 220px) 1fr",
                borderTop: index === 0 ? "none" : "1px solid #eee0cb",
              }}
            >
              <div style={{ padding: "16px 18px", fontWeight: 700, color: "#6b543f", background: "#fbf1e2" }}>{label}</div>
              <div style={{ padding: "16px 18px", lineHeight: 1.8 }}>{value}</div>
            </div>
          ))}
        </div>
      </main>

      <footer style={{ borderTop: "1px solid #eee0cb", padding: "18px 0 26px", textAlign: "center", color: "#8a715a", fontSize: 13 }}>
        <p style={{ margin: 0 }}>© Meteor Creator Studio</p>
      </footer>
    </div>
  );
}
