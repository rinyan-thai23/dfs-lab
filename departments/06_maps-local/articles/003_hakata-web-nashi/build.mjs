import fs from 'fs';
const R=JSON.parse(fs.readFileSync(new URL('./aggregated.json',import.meta.url)));
const used=Object.entries(R).filter(([k,v])=>v.n>=30).sort((a,b)=>b[1].noOwn-a[1].noOwn);
const bar=used.map(([k,v])=>{const a=100*v.noUrl/v.n,b=100*v.portalOnly/v.n,c=100*v.own/v.n;return `<div class="r"><div class="top"><b>${k}</b><span>${v.noOwn}%</span></div><div class="stk"><i class="u" style="width:${a}%"></i><i class="p" style="width:${b}%"></i><i class="o" style="width:${c}%"></i></div><small>${v.n}軒　URLなし ${Math.round(a)}%・予約サイト/SNSのみ ${Math.round(b)}%・自分のサイト ${Math.round(c)}%</small></div>`}).join('');
const un=used.map(([k,v])=>`<tr><td>${k}</td><td>${v.n}軒</td><td>${v.unclaimed}%</td></tr>`).join('');
const g=k=>R[k];
const html=`<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ウェブの営業先になりやすい業種</title>
<style>${process.env.CSS}
.r{margin:1em 0}.r .top{display:flex;justify-content:space-between}.r .top span{color:var(--hi);font-weight:700;font-size:1.1rem}.stk{display:flex;height:14px;border-radius:4px;overflow:hidden;background:var(--card)}.stk i{display:block;height:14px}.u{background:var(--hi)}.p{background:#f0a97f}.o{background:var(--bar)}.lg{display:flex;gap:12px;flex-wrap:wrap;font-size:.8rem;color:var(--mut)}.lg b{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px}
</style></head><body><main>
<h1>どの業種が、<br>ウェブの営業先になりやすい？<br><small>見本：博多駅から徒歩10分圏・8業種</small></h1>
<p class="lead">地域のお店に、ホームページや集客を提案する人へ。<br>題材は見本です。駅も業種も、同じ形で調べられます。</p>
<div class="card">営業は<b>釣り</b>に似ています。魚がいない池に糸を垂らしても、時間がもったいない。<br>先に、<b>どの池に魚が多いか</b>を地図で見ておく、という見本です。</div>

<h2>1. 「自分のサイトがない店」の割合</h2>
<p>駅から約800mのお店のうち、<b>自分のサイトを持たない店</b>（URLがない、または予約サイト・SNSのページだけ）の割合です。</p>
<div class="lg"><span><b style="background:var(--hi)"></b>URLなし</span><span><b style="background:#f0a97f"></b>予約サイト・SNSのみ</span><span><b style="background:var(--bar)"></b>自分のサイトあり</span></div>
${bar}
<ul><li><b>ネイル（${g('ネイルサロン').noOwn}%）と美容室（${g('美容室').noOwn}%）</b>は、7割前後が自分のサイトなし。しかも内訳は、<b>予約サイトやSNSだけ</b>が約半分（ネイル${Math.round(100*g('ネイルサロン').portalOnly/g('ネイルサロン').n)}%・美容室${Math.round(100*g('美容室').portalOnly/g('美容室').n)}%）。</li>
<li><b>カフェ（${g('カフェ').noOwn}%）と不動産（${g('不動産').noOwn}%）</b>は、すでに自分のサイトを持っている店が多い。</li>
<li><b>税理士（${g('税理士事務所').noOwn}%）</b>は、<b>URLがない店が${Math.round(100*g('税理士事務所').noUrl/g('税理士事務所').n)}%</b>と目立つ。</li></ul>
<div class="card"><b>使い道：</b>営業の順番は、ネイル・美容室 → 税理士 → 居酒屋 → 整体。カフェと不動産は、後回しでよい。</div>

<h2>2. 切り口は、業種で変わる</h2>
<ul><li><b>ネイル・美容室</b>（予約サイト・SNSのみが多い）：予約サイトの手数料や、SNSだけの不安定さ、自前の予約ページ。</li>
<li><b>税理士</b>（URLなしが多い）：はじめての「名刺がわりのサイト」。</li>
<li><b>居酒屋・整体</b>（自分のサイトなしが4割前後）：メニュー・料金・予約がひと目で分かる自社ページ。</li></ul>
<p class="note">切り口は、この割合から筆者が考えた案です。実際に効くかは、このデータでは分かりません。</p>

<h2>3. もう1つの入口：Googleの「お店情報」を、まだ自分で管理していない店</h2>
<table><tr><th>業種</th><th>調べた軒数</th><th>オーナー確認が<br>まだの店</th></tr>${un}</table>
<ul><li><b>税理士は${g('税理士事務所').unclaimed}%</b>が、お店情報をまだ自分のものにしていない。歯科も${g('歯科医院').unclaimed}%。</li>
<li>美容室は${g('美容室').unclaimed}%と、ほぼ全店が済ませている。</li></ul>
<div class="card"><b>使い道：</b>サイトの提案が難しい業種でも、「Googleのお店情報を整える」という小さな入口から入れる。</div>

<h2>この表の作り方（あなたの街でも）</h2>
<ol><li>駅（または営業エリアの中心）を決める。</li><li>業種ごとに、地図で検索して、お店の一覧を集める。</li><li>お店ごとに「URLがあるか・予約サイトやSNSだけか」を数える。</li></ol>
<p>どの駅でも、どの業種でも、同じ形で作れます。</p>

<h2>分からないこと</h2>
<ul><li>1業種につき、地図に出る上位100件までしか取れていません。<b>ネイル・美容室・歯科・居酒屋・カフェ・不動産・税理士</b>は、100件に届いています。目立たない小さな店は、入っていない可能性があります。</li>
<li>学習塾（${g('学習塾').n}軒）と動物病院（${g('動物病院').n}軒）は、軒数が少なすぎて外しました。</li>
<li>サイトが古い、見づらい、は見ていません。「あるか・ないか」だけです。</li></ul>
<hr><p class="note">調べたもの：Googleマップで、博多駅から約800mの、10業種のお店を検索（上位100件まで）。業種のしぼりこみと、「予約サイト・SNS」の分け方は筆者の判断です。個別のお店の名前や情報は載せていません。</p>
</main></body></html>`;
fs.writeFileSync(new URL('./index.html',import.meta.url).pathname,html);
