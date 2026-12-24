const WD=VO.words.map(w=>({t:w[0],p:w[1],s:w[2],e:w[3]}));
const PS=i=>WD.find(w=>w.p===i).s,PE=i=>WD.filter(w=>w.p===i).pop().e; // inicio/fin de frase
const WT=(re,n=0)=>WD.filter(w=>re.test(w.t))[n].s;
// trozos de subtitulo: 1-3 palabras
const CH=[];(()=>{let c=null;for(const w of WD){const n=c?c.w.map(x=>x.t).join(' ').length+w.t.length+1:0;if(!c||c.p!==w.p||c.w.length>=3||n>15){c={p:w.p,w:[],s:w.s};CH.push(c)}c.w.push(w);c.e=w.e}})();
const HIT=1.18;
const T={HIT,xmas:PS(1),one:WT(/^ONE/),s2:PS(3)-.26,flip:PS(3)+.49,broke:WT(/^broke/)-.04,plan:PS(5)-.04,press:PS(6)-.12,buck:PS(7),booth:PS(8)-.12,forty:WT(/^40,000/),dream:WT(/^people/)+.02,draw:PS(9)-.12,bert:PS(10)+.5,win:WT(/^lucky/)-.06,scr:PE(13)+.03,well:PS(14),notx:PS(15),days:PS(16)-.12,claim:WT(/^suddenly/)-.05,barb:PS(18)-.12,name:WT(/^William/),held:WT(/^held/)-.12,susp:PS(20)-.12,deed:PS(21)-.12,deedw:WT(/^Museum/)-.1,trans:PS(22)-.55,to:WT(/^Barbour/,1)-.15,date:WT(/^drawn/)-.3,seven:PS(23)-.04,before:WT(/^before/)-.02,raf:WT(/^raffle/,1),owed:PS(24)-.12,owedW:WT(/^owed/),end:PS(26)-.12,never:WT(/^never/),so:PS(27)-.1,give:WT(/^miracle/),scam:WT(/^SCAM/)};
const END=Math.round((VO.dur+.85)*60)/60;T.END=END;
{const CUTS=[T.s2,T.press,T.booth,T.draw,T.bert,T.win,T.scr,T.days,T.barb,T.susp,T.seven,T.owed,T.end,T.so];CH.forEach((c,i)=>{const nx=CH[i+1];const cut=CUTS.find(x=>x>c.e+.04)??99;c.e=Math.min(nx?nx.s:99,c.e+.4,cut-.03)})}
const NOCAP=[];
const CAPY=t=>t<T.s2?1500:t<T.press?1510:t<T.booth?1500:t<T.draw?1500:t<T.bert?1420:t<T.days?1490:t<T.barb?1500:t<T.susp?1555:t<T.deed?1470:t<T.seven?1445:t<T.owed?1560:t<T.end?1510:t<T.so?1510:1470;
function captions(t){if(NOCAP.some(([a,b])=>t>=a&&t<b))return;const c=CH.find(c=>t>=c.s&&t<c.e);if(!c)return;const s=c.w.map(w=>(/^[A-Z0-9$,]+[A-Z0-9][?.!:]*$/.test(w.t)&&w.t.length>2||/^(1900|21-room|17th)/.test(w.t)?'*':'')+w.t).join(' ').replace(/[.,:]+$/,m=>m.length>2?'...':'').toUpperCase();caption(s,W/2,CAPY(t),t-c.s)}
