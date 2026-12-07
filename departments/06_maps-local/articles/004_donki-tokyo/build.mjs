import fs from 'fs';
const A=JSON.parse(fs.readFileSync(new URL('./aggregated.json',import.meta.url)));
const W=A.withText,p=n=>Math.round(100*n/W);
const sc=[
 ['店員・接客','店員・接客','声かけがない、態度が冷たい、質問に答えてもらえない。店員まわりの言葉が入った口コミ。','「ひと言あいさつ」「質問にはその場で答える」を決めて、全員で。'],
 ['混雑・レジ待ち','混雑・レジ待ち','レジの行列、待ち時間、レジが少ない。','レジを開ける基準（何人待ちで増やすか）を決めておく。'],
 ['探しにくい・通路','探しにくい・通路','売り場が分かりにくい、通路が狭い、商品が見つからない。','よく探される物の場所を、入口で見せる。'],
 ['返品・ポイント・アプリ','返品・ポイント・アプリ','返品や返金、ポイント、アプリ、クーポン、レシートの手続きでもめた。','ルールを、レジ前に短く貼る。'],
 ['価格・値札','価格・値札','値段が高い、値札が分かりにくい。','値札の見せ方を点検する。'],
 ['品切れ・品揃え','品切れ・品揃え','欲しい物がない、売り切れ。','欠品をお客に先に伝える（棚の表示）。'],
 ['駐車場・エレベーター・トイレ','駐車場・エレベーター・トイレ','駐車場、エレベーター、トイレ、階段などの使いにくさ。','案内表示と清掃の点検。'],
 ['客層・治安・万引き','客層・治安・万引き','客層や治安が不安、万引きまわり。','夜の見回りと、警備の見える化。'],
 ['期限切れ・汚れ・におい','期限切れ・汚れ・におい','賞味期限が切れていた、汚れ、におい。','期限チェックの回数と、記録を見直す。'],
 ['免税の手続き','免税の手続き','免税カウンターの手続きや待ち。','免税の流れを、外国語で貼る。'],
 ['騒音・音楽','騒音・音楽','店内の音楽や放送がうるさい。','']
].filter(s=>A.themes[s[0]]);
const rows=sc.map(([k,n,d,t])=>{const v=A.themes[k],pp=p(v);return `<div class="sc"><div class="top"><b>${n}</b><span>${pp}%（${v}件）</span></div><div class="bar"><i style="width:${pp}%"></i></div><p>${d}</p>${t?`<p class="tip">→ ${t}</p>`:''}</div>`}).join('');
const area=A.areas.sort((a,b)=>b.tax-a.tax).map(a=>`<tr><td>${a.g}</td><td>${a.stores}店</td><td>${a.cong}%</td><td>${a.serv}%</td><td>${a.tax}%</td></tr>`).join('');
const f=A.foreign,s=A.service;
const html=`<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>東京のドンキ、お客のガッカリ場面</title>
<style>${process.env.CSS}
.sc{margin:1em 0}.sc .top{display:flex;justify-content:space-between;gap:8px}.sc .top span{white-space:nowrap;color:var(--hi);font-weight:700}.sc .bar{height:8px;background:var(--card);border-radius:4px}.sc .bar i{display:block;height:8px;background:var(--hi);border-radius:4px}.sc p{margin:.3em 0}.tip{color:var(--mut);font-size:.9rem}.big{font-size:2rem;font-weight:700;color:var(--hi);line-height:1.2}
</style></head><body><main>
<h1>東京のドンキ${A.stores}店で、<br>お客がガッカリした場面<br><small>★1・2の口コミ${A.reviews.toLocaleString()}件を、場面に分けた</small></h1>
<p class="lead">店長、エリア担当、接客や免税を助言する人へ。<br>見本です。チェーンも街も、同じ形で調べられます。</p>
<div class="card">お客の「ガッカリ」は、店の外から見える<b>通知表</b>です。ただし、これは<b>低い評価だけ</b>を集めたもの。<br>良い所は書いていません。<b>直す所のヒント集</b>として読んでください。<br>店名は出しません。口コミの本文は、保存も転載もしていません。</div>

<h2>1. ★1・2は、どれくらいある？</h2>
<p>東京都内の${A.stores}店の口コミは、合わせて約<b>${Math.round(A.lowShare.votes/1000)/10}万件</b>。そのうち★1・2は<span class="big">${A.lowShare.pct}%</span></p>
<ul><li>店ごとの真ん中は<b>${A.lowShare.medianStore}%</b>。</li><li>さっき調べた整体院の約2.8%と比べると、<b>約4倍</b>。</li></ul>

<h2>2. ガッカリされた場面ランキング</h2>
<p>文章のあった<b>${W.toLocaleString()}件</b>を、場面に分けました（1件が複数に入ります）。</p>
${rows}
<div class="card"><b>いちばん多いのは「店員・接客」</b>（${p(A.themes['店員・接客'])}%）。次が「混雑・レジ待ち」（${p(A.themes['混雑・レジ待ち'])}%）。<br>商品や値段より、<b>人と待ち時間</b>に不満が集まっています。</div>
<p class="note">キーワードで機械的に分けています。「店員・接客」は言葉が広めで、多めに出ます。どの場面にも当てはまらない口コミは${A.none}件。</p>

<h2>3. 同じ会社でも、店で大きくちがう</h2>
<p>口コミが15件以上ある${s.stores}店で、「店員・接客」を含む割合を比べました。</p>
<div class="card"><span class="big">${s.min}% 〜 ${s.max}%</span><br>真ん中の店は${s.med}%。</div>
<p><b>最も少ない店と多い店で、約${Math.round(s.max/s.min)}倍</b>。ガッカリの中身は、店ごとに全然ちがいます。</p>
<div class="card"><b>使い道：</b>全店に同じ研修を回すより、<b>どの店のどの場面が多いか</b>を先に見る。（店名はここでは出しません。自分の店のデータは、自分で取り直せます。）</div>

<h2>4. エリアでも、ちがう</h2>
<table><tr><th>エリア</th><th>店数</th><th>混雑・<br>レジ待ち</th><th>店員・<br>接客</th><th>免税</th></tr>${area}</table>
<ul><li><b>免税</b>は、台東区（${A.areas.find(a=>a.g==='台東区').tax}%）と新宿区（${A.areas.find(a=>a.g==='新宿区').tax}%）で目立つ。多摩では${A.areas.find(a=>a.g.startsWith('多摩')).tax}%。観光客の多い街に集中しています。</li>
<li>混雑と接客は、どのエリアでも似た水準。</li></ul>
<p class="note">台東区は4店、新宿区は7店と、店数が少ないエリアは参考値です。</p>

<h2>5. 外国人のお客の声は？</h2>
<p>口コミの言語が日本語以外のものは、${f.n}件（全体の約${Math.round(100*f.n/W)}%）。英語、中国語、韓国語など。</p>
<table><tr><th>場面</th><th>日本語</th><th>それ以外</th></tr><tr><td>免税</td><td>${f.taxJa}%</td><td>${f.taxFo}%</td></tr><tr><td>店員・接客</td><td>${f.servJa}%</td><td>${f.servFo}%</td></tr><tr><td>混雑・レジ待ち</td><td>${f.congJa}%</td><td>${f.congFo}%</td></tr></table>
<ul><li>外国人の声では、<b>免税が約3倍</b>（${f.taxFo}% 対 ${f.taxJa}%）。</li><li>ただし<b>${f.n}件だけ</b>。大まかな傾向としてだけ見てください。</li></ul>
<div class="card"><b>使い道：</b>免税の不満は、外国人のお客が多い店に集まる。観光地の店は、免税の流れを外国語で見せるだけでも、場面を1つ減らせる（仮説）。</div>

<h2>6. 低評価への返事は？</h2>
<div class="card"><span class="big">${A.reply.own}件 / ${A.reply.n.toLocaleString()}件</span><br>${A.stores}店のどれも、取れた★1・2の口コミに、<b>お店からの返事がありませんでした</b>。</div>
<ul><li>さっきの整体院では、返事がついた口コミが目立ちました（数えてはいません）。</li><li>★1・2を書いた人の<b>約${A.guide}%</b>は、口コミをたくさん書く人（ローカルガイド）でした。</li></ul>
<div class="card"><b>使い道：</b>返事を書く店は少ないほど、返事の1通が目立つ。ひな形を作るところから始められる（仮説）。</div>

<h2>7. 分からないこと・気をつけること</h2>
<ul><li>各店の<b>最も低い評価から20件まで</b>です（${A.star1}%が★1）。全部の低評価ではありません。</li><li>${A.recent}%が2025〜2026年の口コミ。新しい声に偏っています。</li><li>場面分けは、キーワードによる機械判定です。</li><li>口コミは、お客の一部の声。売上や満足度の全体は分かりません。</li></ul>
<hr><p class="note">調べたもの：Googleマップで東京のドン・キホーテを検索し、ディスカウントストア分類の${A.stores}店を対象に、★1・2の口コミ${A.reviews.toLocaleString()}件のうち文章のあった${W.toLocaleString()}件を場面に分類。本文は保存せず、場面・言語・返信の有無だけ残しました。エリア分けと分類は筆者の判断です。個別の店は載せていません。</p>
</main></body></html>`;
fs.writeFileSync(new URL('./index.html',import.meta.url).pathname,html);
