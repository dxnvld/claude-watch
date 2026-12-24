const WD=VO.words.map(w=>({t:w[0],p:w[1],s:w[2],e:w[3]}));
const PS=i=>WD.find(w=>w.p===i).s,PE=i=>WD.filter(w=>w.p===i).pop().e; // inicio/fin de frase
const WT=(re,n=0)=>WD.filter(w=>re.test(w.t))[n].s;
// trozos de subtitulo: 1-3 palabras
const CH=[];(()=>{let c=null;for(const w of WD){const n=c?c.w.map(x=>x.t).join(' ').length+w.t.length+1:0;if(!c||c.p!==w.p||c.w.length>=3||n>15){c={p:w.p,w:[],s:w.s};CH.push(c)}c.w.push(w);c.e=w.e}CH.forEach((c,i)=>{const nx=CH[i+1];c.e=nx?Math.min(nx.s,c.e+.45):c.e+.3})})();
const T={s2:PS(1)-.12,fort:PS(2),bills:PS(3)-.08,idea:PS(5)-.06,press:PS(6)-.12,booth:PS(8)-.12,dream:PS(9)-.16,draw:PS(10)-.12,bert:PS(12)-.12,win:PS(14)-.04,scr:PE(16)+.03,well:PS(17),notx:PS(18),lost:PS(19)-.14,barb:PS(21)-.14,name:PS(23),mill:PS(24),susp:PS(25)-.14,deed:PS(27)-.12,to:PS(28),date:WT(/^DECEMBER/),seven:PS(31)-.04,before:PS(32)-.03,raf:WT(/^raffle\.$/),owed:PS(33)-.14,end:PS(35)-.14,give:WT(/GIVEAWAY/),scam:WT(/SCAM/)};
const END=VO.dur+.95;
const NOCAP=[[T.seven-.05,PS(33)]];
const CAPY=t=>t>=T.s2&&t<T.press?1500:t>=T.press&&t<T.booth?1470:t>=T.booth&&t<T.draw?1490:t>=T.draw&&t<T.bert?1310:t>=T.bert&&t<T.win?1470:t>=T.win&&t<T.lost?1480:t>=T.lost&&t<T.barb?1490:t>=T.barb&&t<T.susp?1490:t>=T.owed&&t<T.end?1490:t>=T.end?1470:t>=T.deed?1435:t<T.s2?1350:1470;
function captions(t){if(NOCAP.some(([a,b])=>t>=a&&t<b))return;const c=CH.find(c=>t>=c.s&&t<c.e);if(!c)return;const s=c.w.map(w=>/^[A-Z0-9$,]+[A-Z0-9][?.!:]*$/.test(w.t)&&w.t.length>2||/^(HALF|\$1)/.test(w.t)?w.t.split('').length&&'*'+w.t:w.t).join(' ').replace(/[.,:]+$/,m=>m.length>2?'...':'').toUpperCase();caption(s,W/2,CAPY(t),t-c.s)}
