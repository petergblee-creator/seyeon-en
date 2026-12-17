(function(){
  if(window.__mascot)return;window.__mascot=1;
  var C={"id": "en", "name": "Biscuit the Corgi", "aria": "Biscuit the corgi — tap for a tax tip", "bub": "#eaf4ff", "accent": "#c92a2a", "peek": "🐶", "wingOrigin": "22px 84px", "tailOrigin": "30px 84px", "svg": "<svg viewBox=\"0 0 120 120\" width=\"100%\" height=\"100%\"><g class=\"tail\"><ellipse cx=\"22\" cy=\"84\" rx=\"10\" ry=\"7\" fill=\"#f59f42\"/></g>\n<ellipse cx=\"54\" cy=\"86\" rx=\"32\" ry=\"20\" fill=\"#f59f42\"/><ellipse cx=\"58\" cy=\"92\" rx=\"20\" ry=\"12\" fill=\"#fff\"/>\n<rect x=\"34\" y=\"98\" width=\"9\" height=\"13\" rx=\"4\" fill=\"#f59f42\"/><rect x=\"66\" y=\"98\" width=\"9\" height=\"13\" rx=\"4\" fill=\"#f59f42\"/>\n<path d=\"M58 34 L52 8 L72 26Z\" fill=\"#e8892f\"/><path d=\"M90 30 L100 6 L104 34Z\" fill=\"#e8892f\"/><path d=\"M58 30 L55 16 L66 26Z\" fill=\"#ffc9d4\"/>\n<circle cx=\"80\" cy=\"48\" r=\"26\" fill=\"#f59f42\"/><path d=\"M80 40 Q66 64 74 70 L86 70 Q94 64 80 40Z\" fill=\"#fff\"/>\n<circle class=\"eye\" cx=\"70\" cy=\"46\" r=\"3.6\" fill=\"#1b1f27\"/><circle class=\"eye\" cx=\"91\" cy=\"46\" r=\"3.6\" fill=\"#1b1f27\"/>\n<ellipse cx=\"80\" cy=\"60\" rx=\"4.5\" ry=\"3.2\" fill=\"#1b1f27\"/><path d=\"M76 66 Q80 70 84 66\" stroke=\"#1b1f27\" stroke-width=\"2\" fill=\"none\"/><path d=\"M80 67 Q80 74 83 72\" fill=\"#ff6b81\"/>\n<circle cx=\"64\" cy=\"58\" r=\"4\" fill=\"#ff8fa3\" opacity=\".6\"/><circle cx=\"96\" cy=\"58\" r=\"4\" fill=\"#ff8fa3\" opacity=\".6\"/>\n<path d=\"M60 26 Q80 18 100 26 L98 30 Q80 24 62 30Z\" fill=\"#1b1f27\"/><path d=\"M66 26 Q68 6 80 6 Q92 6 94 26Z\" fill=\"#26303f\"/><rect x=\"66\" y=\"21\" width=\"28\" height=\"4\" fill=\"#c92a2a\"/>\n<path d=\"M70 76 L80 81 L70 86Z M90 76 L80 81 L90 86Z\" fill=\"#1c3f94\"/><circle cx=\"80\" cy=\"81\" r=\"3\" fill=\"#c92a2a\"/>\n<g class=\"spark\"><path d=\"M108 70 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z\" fill=\"#4dabf7\"/></g><g class=\"spark\"><path d=\"M14 30 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z\" fill=\"#ff6b6b\"/></g></svg>", "tips": ["Cheerio! Korean withholding tax is due on the 10th of every month.", "Jolly good timing: the VAT final return is due January 25.", "Paying HQ for services? Check withholding and the tax-treaty forms first.", "Fancy a chat? Drop Peter a line through the contact form.", "Year-end settlement runs through February payroll. Start collecting receipts!", "Keep calm and reconcile your intercompany balances."], "mt": {"1": ["VAT final return for H2 is due January 25.", "Collect year-end settlement receipts in January."], "2": ["Year-end settlement runs through February payroll.", "VAT-exempt sole proprietors report by Feb 10."], "3": ["December year-end companies file corporate tax by March 31.", "Payment statements are due March 10."], "4": ["VAT Q1 preliminary return is due April 25.", "A quiet April is perfect for a tax health check."], "5": ["May is personal income tax month: due May 31.", "Assignees with side income: check May filing."], "6": ["Half-year close: reconcile intercompany balances.", "Some individual filers have until June 30."], "7": ["VAT H1 final return is due July 25.", "Half-yearly withholding filers pay by July 10."], "8": ["Corporate tax interim prepayment is due August 31.", "Fancy a holiday? Sort August deadlines first!"], "9": ["A calm month: time for a mid-year TP review.", "Chuseok holidays can push deadlines later."], "10": ["VAT Q3 preliminary return is due October 25.", "Three months to year-end: plan ahead."], "11": ["Plan year-end bonuses and accruals in November.", "Check TP documentation status before December."], "12": ["TP documentation for Dec year-ends is due Dec 31.", "Apply for half-yearly withholding by Dec 31."]}};var MT=(C.mt&&C.mt[new Date().getMonth()+1])||[];C.tips=MT.concat(C.tips);
  try{if(localStorage.getItem('mascotOff_'+C.id)==='1'&&!/[?&]mascot/.test(location.search)){addPeek();return;}}catch(e){}
  var css='#msc{position:fixed;left:14px;bottom:14px;z-index:9990;display:flex;align-items:flex-end;gap:6px;font-family:\"Noto Sans KR\",\"Apple SD Gothic Neo\",\"Malgun Gothic\",system-ui,sans-serif;pointer-events:none}'+
  '#msc .mb{pointer-events:auto;width:78px;height:78px;cursor:pointer;animation:mscBob 2.6s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(0,0,0,.18));-webkit-tap-highlight-color:transparent}'+
  '#msc .mb:hover{animation:mscHop .5s ease-in-out 2}'+
  '#msc .bub{pointer-events:auto;position:relative;max-width:210px;background:'+C.bub+';color:#1b1f27;border-radius:14px;padding:8px 26px 8px 11px;font-size:13px;line-height:1.4;box-shadow:0 3px 10px rgba(0,0,0,.15);margin-bottom:40px;opacity:0;transform:translateY(6px) scale(.96);transition:all .35s}'+
  '#msc .bub.on{opacity:1;transform:none}'+
  '#msc .bub:before{content:"";position:absolute;left:-7px;bottom:12px;border:7px solid transparent;border-right-color:'+C.bub+';border-left:0}'+
  '#msc .bub b{display:block;font-size:11px;color:'+C.accent+';margin-bottom:2px}'+
  '#msc .x{position:absolute;top:3px;right:6px;border:0;background:none;font-size:14px;color:#888;cursor:pointer;padding:2px}'+
  '#msc .wing{transform-origin:'+C.wingOrigin+';animation:mscFlap 1.3s ease-in-out infinite}'+
  '#msc .tail{transform-origin:'+C.tailOrigin+';animation:mscWag .5s ease-in-out infinite alternate}'+
  '#msc .eye{animation:mscBlink 4.2s infinite;transform-origin:center;transform-box:fill-box}'+
  '#msc .spark{animation:mscSpark 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}'+
  '@keyframes mscBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}'+
  '@keyframes mscHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-16px) rotate(-6deg)}}'+
  '@keyframes mscFlap{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg)}}'+
  '@keyframes mscWag{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}'+
  '@keyframes mscBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'+
  '@keyframes mscSpark{0%,100%{transform:scale(.6) rotate(0);opacity:.5}50%{transform:scale(1.15) rotate(45deg);opacity:1}}'+
  '@media (max-width:600px){#msc .mb{width:60px;height:60px}#msc .bub{max-width:170px;font-size:12px;margin-bottom:30px}}'+
  '@media (prefers-reduced-motion:reduce){#msc *{animation:none!important}}'+
  '@media print{#msc,#mscPeek{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var w=document.createElement('div');w.id='msc';w.setAttribute('aria-live','polite');
  w.innerHTML='<div class="mb" role="button" tabindex="0" aria-label="'+C.aria+'">'+C.svg+'</div><div class="bub"><button class="x" aria-label="close">×</button><b>'+C.name+'</b><span class="t"></span></div>';
  document.body.appendChild(w);
  var b=w.querySelector('.bub'),t=w.querySelector('.t'),i=MT.length?0:Math.floor(Math.random()*C.tips.length),timer;
  function show(){t.textContent=C.tips[i%C.tips.length];i++;b.classList.add('on');clearTimeout(timer);timer=setTimeout(function(){b.classList.remove('on')},7000)}
  setTimeout(show,1800);setInterval(show,16000);
  w.querySelector('.mb').addEventListener('click',show);
  w.querySelector('.mb').addEventListener('keydown',function(e){if(e.key==='Enter')show()});
  w.querySelector('.x').addEventListener('click',function(){w.remove();try{localStorage.setItem('mascotOff_'+C.id,'1')}catch(e){}addPeek()});
  function addPeek(){var p=document.createElement('button');p.id='mscPeek';p.textContent=C.peek;p.title=C.aria;
    p.style.cssText='position:fixed;left:10px;bottom:10px;z-index:9990;border:0;border-radius:50%;width:34px;height:34px;background:'+C.bub+';box-shadow:0 2px 6px rgba(0,0,0,.2);font-size:18px;cursor:pointer';
    p.onclick=function(){try{localStorage.removeItem('mascotOff_'+C.id)}catch(e){}location.reload()};
    (document.body||document.documentElement).appendChild(p);}
})();
