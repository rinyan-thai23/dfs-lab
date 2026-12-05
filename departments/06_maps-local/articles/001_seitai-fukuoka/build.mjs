import fs from 'fs';
const A=JSON.parse(fs.readFileSync(new URL('./aggregated.json',import.meta.url)));
const {votes:V,rating:R,hours:Hh,web:W,wards}=A;const dn=['月','火','水','木','金','土','日'];
const hrs=[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22];
const cell=v=>`<i style="--a:${(v/100).toFixed(2)}">${v}</i>`;
const heat=Hh.heat.map((r,i)=>`<b>${dn[i]}</b>${r.map(cell).join('')}`).join('');
const head=`<span></span>${hrs.map(h=>`<s>${h}</s>`).join('')}`;
const wt=wards.map(w=>`<tr><td>${w.w}</td><td>${w.n}</td><td>${w.med}件</td><td>${w.sunClosed}%</td></tr>`).join('');
const html=`<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>同業者マップ見本：福岡市の整体院</title>
<style>:root{--bg:#fffdf8;--fg:#2b2b2b;--mut:#6b6b6b;--bar:#e9c9a8;--hi:#e0612f;--card:#fff3e3}@media(prefers-color-scheme:dark){:root{--bg:#1d1b19;--fg:#efe9e1;--mut:#a9a39b;--bar:#6b5744;--hi:#ff8a5c;--card:#2b2723}}
body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.9 -apple-system,"Hiragino Sans",sans-serif}main{max-width:640px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:1.5rem;line-height:1.5}h2{font-size:1.2rem;margin-top:2.2em}.lead{color:var(--mut)}.card{background:var(--card);border-radius:12px;padding:12px 16px;margin:1em 0}
small,.note{color:var(--mut);font-size:.85rem;line-height:1.6}li{margin:.4em 0}table{width:100%;border-collapse:collapse;font-size:.9rem;margin:1em 0}th,td{padding:6px 6px;border-bottom:1px solid var(--bar);text-align:left}th{color:var(--mut);font-size:.8rem}
.calc label{display:block;margin:.4em 0}.calc input{font:inherit;width:6em;padding:4px 8px;border:1px solid var(--bar);border-radius:6px;background:var(--bg);color:var(--fg)}#out{margin-top:.8em;font-weight:600}
.heat{display:grid;grid-template-columns:22px repeat(15,1fr);gap:2px;font-size:10px;margin:1em 0}.heat b{font-size:12px;align-self:center}.heat s{text-decoration:none;text-align:center;color:var(--mut)}.heat i{font-style:normal;text-align:center;padding:5px 0;border-radius:3px;background:color-mix(in srgb,var(--hi) calc(var(--a)*100%),var(--card));color:var(--fg)}
.big{font-size:2rem;font-weight:700;color:var(--hi);line-height:1.2}</style></head><body><main>
<h1>あなたの街の同業者、<br>地図に出ている全店を並べてみた<br><small>見本：福岡市の整体院 ${A.stores}軒</small></h1>
<p class="lead">お店をやっている人、お店を支える人へ。<br>これは見本です。「整体院」「福岡市」は、たまたま選んだ題材。業種も街も、同じ形で調べられます。</p>
<div class="card">たとえるなら、同じ商店街の<b>全店の成績表を、店名を伏せて並べた</b>ものです。<br>自分は、街の中で上なのか、下なのか。まず入れてみてください。</div>

<h2>あなたのお店を、入れてみる</h2>
<div class="card calc"><label>Googleマップの口コミ数 <input id="v" type="number" min="0" value="30" inputmode="numeric"> 件</label>
<label>評価 <input id="r" type="number" min="1" max="5" step="0.1" value="4.8" inputmode="decimal"></label>
<div id="out"></div></div>
<p class="note">入力した数字は、この画面の中だけで計算します。どこにも送りません。</p>

<h2>1. 同業者は、何軒いる？</h2>
<p>福岡市の7区それぞれで「整体」と検索して、地図に出てきたお店を集めました(重なりは1軒に)。整体・接骨・鍼灸・マッサージ系に絞って、合計 <span class="big">${A.stores}軒</span></p>
<table><tr><th>区</th><th>軒数</th><th>口コミ数の<br>真ん中</th><th>日曜休みの<br>お店</th></tr>${wt}</table>
<ul><li>口コミの真ん中は、<b>中央区(${wards[1].med}件)・博多区(${wards[0].med}件)</b>と、<b>西区(${wards[4].med}件)・城南区・早良区(19件前後)</b>で2〜3倍ちがう。</li>
<li>日曜休みは、博多区が${wards[0].sunClosed}%、東区が${wards[2].sunClosed}%。<b>区で、ぜんぜん違う</b>。</li></ul>
<div class="card"><b>使い道：</b>「日曜に開けている店が少ない区」は、日曜に開けるだけで目立てる。出店や営業日を決める材料になる。</div>
<p class="note">各区、地図に出る上位100件までしか取れていません。軒数は「少なくともこれだけ」の数で、本当の全部ではありません。軒数が100より少ないのは、他の区のお店や整体以外のお店を除いたためです。</p>

<h2>2. 口コミ数は、ごく一部の店に集まっている</h2>
<ul><li>口コミ数の真ん中は<b>${V.median}件</b>。</li><li>口コミ<b>10件未満</b>のお店が<b>${V.lt10}%</b>。<b>100件以上</b>のお店は<b>${V.ge100}%</b>。</li>
<li>口コミ数の上位10%(${V.topN}軒)で、街の口コミ全部の<b>${V.top10share}%</b>を持っている。</li></ul>
<p>たとえるなら、<b>人気の行列店と、通りすぎられる店</b>にくっきり分かれています。</p>
<div class="card"><b>使い道：</b>上位25%に入るには約<b>${V.p75}件</b>、上位10%には約<b>${V.p90}件</b>。口コミを増やす目標を、街の数字で決められる。</div>

<h2>3. 評価の点数では、差がつかない</h2>
<ul><li>評価の真ん中は<b>${R.median}</b>。4.8以上が<b>${R.ge48}%</b>、4.5以上が<b>${R.ge45}%</b>。</li><li>4.0未満は、わずか<b>${R.lt4}%</b>。</li>
<li>口コミが10件未満のお店の平均は${R.avgLowVotes}、100件以上のお店は${R.avgHighVotes}。<b>ほぼ同じ</b>。</li></ul>
<div class="card"><b>使い道：</b>みんな高評価なので、点数だけでは選ばれない。差がつくのは<b>口コミの数</b>。「点数を上げる」より「声を増やす」が先。</div>

<h2>4. 街は、いつ開いている？</h2>
<p>「その時間に開いているお店の%」です。濃いほど、競争が多い時間帯です。</p>
<div class="heat">${head}${heat}</div>
<ul><li><b>日曜は、休みが${Hh.sunClosed}%</b>。開いている店も、夕方には減る。</li>
<li>平日の<b>夜20時を過ぎると、ぐっと減る</b>(19時台の約7割から、20時台は約3割)。</li>
<li>平日の午前11時は約9割が開いているのに、13時ごろは約6割。<b>お昼に閉めるお店が多い</b>。</li>
<li>7日すべて開いているお店は<b>${Hh.all7}%</b>。</li></ul>
<div class="card"><b>使い道：</b>仕事帰りの人が来る夜や、日曜は、開いているお店が少ない。時間を延ばす・日曜に開ける、が差になるかを、街の数字で確かめられる。</div>
<p class="note">営業時間はお店がGoogleに登録した内容です。実際と違うことがあります。</p>

<h2>5. ネット上の「顔」は？</h2>
<ul><li>Googleのお店情報を<b>オーナー確認済み</b>のお店：<b>${W.claimed}%</b>。ほぼ全店が、もう持っている。</li>
<li>お店のURLが<b>ない</b>：<b>${W.noUrl}%</b>。<b>予約サイトやSNSのページだけ</b>(自分のサイトではない)：<b>${W.portalOrSns}%</b>。</li>
<li>写真の枚数の真ん中は<b>${W.photosMedian}枚</b>。</li></ul>
<div class="card"><b>使い道：</b>お店情報の登録は「あって当たり前」。差がつくのは、写真の数や、自分のサイトを持っているか。</div>
<p class="note">「予約サイトやSNS」の分け方は筆者の判断です。</p>

<h2>調べても分からないこと</h2>
<ul><li>お店の<b>売上・客数</b>は分かりません。口コミ数は、人気の目安にすぎません。</li><li>口コミの<b>中身</b>(良い・悪い理由)は、取っていません。</li><li>地図に出なかったお店(上位100件の外)は入っていません。</li></ul>
<hr><p class="note">調べたもの：Googleマップで「整体 福岡市○○区」と検索した結果(7区、各上位100件)。重なりを除き、整体・接骨・鍼灸・マッサージ系に絞った${A.stores}軒(営業時間が登録されているのは${Hh.n}軒)。評価がないお店${R.none}軒は評価の計算から除きました。個々のお店の情報は載せていません。</p>
<script>
const PV=${JSON.stringify(A.pv)},PR=${JSON.stringify(A.pr)};
const share=(P,x)=>{let n=0;for(let i=0;i<100;i++)if(P[i]>=x)n++;return n};
function go(){const v=+document.getElementById('v').value,r=+document.getElementById('r').value;
const sv=share(PV,v),sr=share(PR,r);
const top=sv<1?'上位1%以内':'上位'+sv+'%';
document.getElementById('out').innerHTML='口コミ数 '+v+'件：街の<b>'+top+'</b><br>評価 '+r+'：この評価以上のお店は、街の約<b>'+sr+'%</b><br><small>（評価は高いお店が多いので、点数より口コミ数で差がつきます）</small>'}
['v','r'].forEach(i=>document.getElementById(i).addEventListener('input',go));go();
</script></main></body></html>`;
fs.writeFileSync(new URL('./index.html',import.meta.url).pathname,html);
