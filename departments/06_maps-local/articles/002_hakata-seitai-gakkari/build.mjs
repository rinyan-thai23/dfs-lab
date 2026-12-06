import fs from 'fs';
const A=JSON.parse(fs.readFileSync(new URL('./aggregated.json',import.meta.url)));
const W=A.withText;
const sc=[
 ['施術の腕・痛み・悪化','施術の腕・痛み・悪化','「痛いだけ」「揉んだ後に悪化した」「効かなかった」。いちばん多い不満は、結局ここ。','強さを聞く、痛い時にすぐ止める、を当たり前にする。'],
 ['接客・態度','接客・態度','感じが悪い、上から目線、タメ口、あいさつがない。','技術より先に、入口のあいさつと言葉づかいで印象が決まる。'],
 ['料金が高い・見合わない','料金が高い・見合わない','施術の長さや内容に、値段が釣り合わないという声。','料金の根拠（何分で何をするか）を先に見せる。'],
 ['勧誘・契約','勧誘・契約（回数券・サブスク・高いコース）','初回で「通う前提」で話が進む、断りにくい、帰り際に態度が冷たくなる。','「初回は勧誘しません」と決めて書くだけで、街で目立つ。'],
 ['時間（待たされた・施術が短い・話ばかり）','時間（待たされた・施術が短い・話ばかり）','予約時間を過ぎても案内がない。お試しなのに、営業が長くて施術は短い。','時間の使い方（説明・施術・会計）を予約前に伝える。'],
 ['予約・連絡','予約・連絡（取れない・直前キャンセル・返信なし）','予約したのに断られた、返信が来ない、直前の変更。','予約が重なった時の連絡のルールを決めておく。'],
 ['部屋・におい・音','部屋・におい・音','隣の部屋の声が丸聞こえ、においが気になる、部屋が狭い。','個室感・防音は、写真や説明で先に伝えられる。'],
 ['口コミ・広告と実際がちがう','口コミ・広告と実際がちがう','「口コミが良いから行ったのに」「広告のお試しと中身がちがう」。','広告や口コミで期待させすぎない。ありのままの方が、あとで評価が崩れない。'],
 ['外国人への料金・断り','外国人への料金・断り','外国人だけ料金が高い、予約後に受け入れ不可と言われた。','外国人のお客を受けるか・料金は同じか、予約前に載せておく。']
];
const th=A.themes;
const rows=sc.map(([k,name,desc,tip])=>{const n=th[Object.keys(th).find(x=>x.startsWith(k.slice(0,4)))];const p=Math.round(100*n/W);return `<div class="sc"><div class="top"><b>${name}</b><span>${p}%（${n}件）</span></div><div class="bar"><i style="width:${p*2}%"></i></div><p>${desc}</p><p class="tip">→ ${tip}</p></div>`}).join('');
const checks=['初回で、回数券や長期プランを「断りにくい空気」にしていない','料金（初回割引のあとも）を、来店前に分かる形で出している','待ち時間・説明・施術の時間配分を、予約前に伝えている','予約時間を過ぎるときは、ひと言あやまる','スタッフが変わっても、施術の質や時間がそろう仕組みがある','予約が取れない・変更になるときは、早めに連絡している','外国人のお客を受けるか、料金は同じかを、予約前に載せている','部屋の音やにおいを、お客の目線でチェックした','口コミは「お願い」で集めている（その場で書かせない）'].map((c,i)=>`<label><input type="checkbox" class="ck"> ${c}</label>`).join('');
const html=`<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>となりの同業者がガッカリされた場面</title>
<style>${process.env.CSS}
.sc{margin:1em 0}.sc .top{display:flex;justify-content:space-between;gap:8px}.sc .top span{white-space:nowrap;color:var(--hi);font-weight:700}.sc .bar{height:8px;background:var(--card);border-radius:4px}.sc .bar i{display:block;height:8px;background:var(--hi);border-radius:4px}.sc p{margin:.3em 0}.tip{color:var(--mut);font-size:.9rem}.chk label{display:block;margin:.5em 0;font-size:.95rem}.chk input{margin-right:6px;transform:scale(1.2)}.big{font-size:2rem;font-weight:700;color:var(--hi);line-height:1.2}
</style></head><body><main>
<h1>となりの同業者が、<br>お客をガッカリさせた場面<br><small>見本：博多駅から徒歩10分圏の整体院</small></h1>
<p class="lead">駅前でお店を開こうとしている人、開いている店主へ。<br>題材は見本です。業種も駅も、同じ形で調べられます。</p>
<div class="card">お客が「ガッカリ」した場面を知るのは、<b>よそ様の失敗から学ぶ</b>のと同じです。自分で失敗しなくていい。<br>この見本では、★1・★2の口コミを<b>「場面」に分けて</b>数えました。店名は出しません。</div>

<h2>1. 博多駅の周りに、整体系は何軒？</h2>
<p>駅から約800m（歩いて10分ほど）に、整体・接骨・鍼灸・マッサージ系が <span class="big">${A.stores}軒</span></p>
<ul><li>★1か★2がついた口コミが1件でもあるお店：<b>${A.storesWithLow}軒</b>（約4割）。</li>
<li>でも、口コミ全体（約${A.allVotes.toLocaleString()}件）のうち、★1・2は<b>${A.lowShare}%</b>だけ。<b>少ないからこそ、1件1件に理由がある</b>。</li></ul>

<h2>2. ガッカリされた場面ランキング</h2>
<p>★1・2の口コミのうち、文章があった<b>${W}件</b>を、場面に分けました（1件が複数に入ることがあります）。</p>
${rows}
<div class="card"><b>気づいたこと：</b>「勧誘」「料金」「時間」は、<b>技術と関係ない</b>不満です。技術が同じでも、ここで差がつきます。</div>
<p class="note">キーワードで機械的に分けたので、誤りがあります。「どれにも当てはまらない」は${A.unmatched}件でした。旅行中の外国人のお客の口コミも含みます。</p>

<h2>3. あなたの店は、大丈夫？</h2>
<div class="card chk">${checks}<div id="res" style="margin-top:.8em;font-weight:600"></div></div>

<h2>4. 「自分のサイト」を持っているお店は？</h2>
<p>同じ${A.stores}軒のうち、<b>自分のサイトがない</b>お店は<b>${Math.round(100*(A.noOwnSite.noUrl+A.noOwnSite.portalOnly)/A.stores)}%</b>。</p>
<ul><li>サイトのURLがない：${A.noOwnSite.noUrl}軒。</li><li>予約サイトやSNSのページだけ：${A.noOwnSite.portalOnly}軒。</li><li>自分のサイトがある：${A.noOwnSite.own}軒。</li></ul>
<div class="card"><b>使い道：</b>ガッカリされた場面を<b>先に答えておく</b>ページ（料金・時間・勧誘しない、など）を、自分のサイトに置く。4割のお店は、置き場所すら持っていません。</div>

<h2>分からないこと</h2>
<ul><li>口コミは、お客の一部の声です。売上や、お客の数は分かりません。</li><li>口コミの時期はそろえていません。古いものも含みます。</li><li>1店で取れたのは、最も低い評価から最大10件です。</li></ul>
<hr><p class="note">調べたもの：Googleマップで駅の周りを検索した、整体・接骨・鍼灸・マッサージ系${A.stores}軒（駅から約800m）。★1・2の口コミのうち、${A.fetched}件を取得。本文は保存せず、場面ごとの数だけ残しています。分け方・分類は筆者の判断です。</p>
<script>
const ck=[...document.querySelectorAll('.ck')],res=document.getElementById('res');
function f(){const n=ck.filter(c=>c.checked).length;res.textContent=n+' / '+ck.length+' ： '+(n===ck.length?'ぜんぶ大丈夫です。':n>=6?'あと少し。チェックのない所が、伸びしろです。':'チェックのない所から直すと、同業者と差がつきます。')}
ck.forEach(c=>c.addEventListener('change',f));f();
</script></main></body></html>`;
fs.writeFileSync(new URL('./index.html',import.meta.url).pathname,html);
