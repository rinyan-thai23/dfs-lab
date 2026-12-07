// ★1・2の口コミを取り、本文はその場で場面タグに変える。保存するのはタグ・言語・年月だけ（本文は保存しない）。
import fs from 'fs';
const base=new URL('./',import.meta.url).pathname;
const S=JSON.parse(fs.readFileSync(base+'data/stores.json'));
const T={
 '混雑・レジ待ち':/レジ|行列|並ぶ|並ん|待たされ|待ち時間|混雑|混んで|混み|長蛇|queue|line|crowded|wait/i,
 '免税の手続き':/免税|パスポート|タックスフリー|tax.?free|refund|passport/i,
 '店員・接客':/店員|スタッフ|接客|態度|無愛想|横柄|不親切|対応が|staff|rude|cashier|service/i,
 '探しにくい・通路':/探し|見つから|迷路|通路|狭い|分かりにく|わかりにく|圧縮|陳列|ごちゃごちゃ|散らか|maze|narrow|aisle|find/i,
 '価格・値札':/高い|値段|価格|値札|表示|割高|安くな|expensive|price|overpriced/i,
 '品切れ・品揃え':/品切れ|欠品|在庫|品揃え|売り切れ|品ぞろえ|out of stock|sold out/i,
 '期限切れ・汚れ・におい':/賞味期限|消費期限|期限切れ|腐|カビ|汚れ|汚い|臭|ゴミ|不潔|dirty|smell|expired/i,
 '騒音・音楽':/うるさ|騒音|音楽|BGM|店内放送|ミュージック|noise|loud|music/i,
 '客層・治安・万引き':/治安|客層|酔っ|ヤンキー|怖|万引|警備|警察|dangerous|drunk|shoplift/i,
 '返品・ポイント・アプリ':/返品|返金|返却|ポイント|majica|マジカ|アプリ|会員|クーポン|レシート|return|coupon|receipt/i,
 '駐車場・エレベーター・トイレ':/駐車|エレベーター|エスカレーター|トイレ|階段|parking|elevator|toilet|restroom/i,
};
const post=async(p,b,m='POST')=>(await fetch('https://api.dataforseo.com/v3/'+p,{method:m,headers:{'Content-Type':'application/json'},body:b?JSON.stringify(b):undefined})).json();
const ids=[];let cost=0;
for(let i=0;i<S.length;i+=30){const r=await post('business_data/google/reviews/task_post',S.slice(i,i+30).map((x,j)=>({place_id:x.place_id,location_code:2392,language_code:'ja',depth:20,sort_by:'lowest_rating',tag:String(i+j)})));cost+=r.cost||0;r.tasks.forEach(t=>ids.push([t.id,t.data?.tag]))}
console.log('posted',ids.length,'cost',cost);
await new Promise(r=>setTimeout(r,60000));
const out=[];let pending=ids,tcost=0;
for(let k=0;k<10&&pending.length;k++){const next=[];for(const [id,tag] of pending){const r=await post('business_data/google/reviews/task_get/'+id,null,'GET');const t=r.tasks?.[0];if(t?.status_code===20000&&t.result){tcost+=t.cost||0;for(const it of t.result[0].items||[]){const v=it.rating?.value;if(!v||v>2)continue;const tx=(it.original_review_text||it.review_text||'');out.push({s:+tag,star:v,lang:it.original_language||'?',ts:(it.timestamp||'').slice(0,7),own:!!it.owner_answer,guide:!!it.local_guide,hasText:tx.trim().length>=10,themes:Object.keys(T).filter(k=>T[k].test(tx))})}}else next.push([id,tag])}
pending=next;if(pending.length)await new Promise(r=>setTimeout(r,20000))}
fs.writeFileSync(base+'data/review_tags.json',JSON.stringify(out));
console.log('pending',pending.length,'reviews',out.length,'taskget cost',tcost);
const L={};out.forEach(o=>L[o.lang]=(L[o.lang]||0)+1);console.log(JSON.stringify(L));
