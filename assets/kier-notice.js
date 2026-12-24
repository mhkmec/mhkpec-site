/* Adds the KIER source line to copied text. */
(function(){
  var SKIP='#publications,#home-pubs,#contact,#home-contact,input,textarea,.cite';
  function line(){
    var d=new Date(),p=function(n){return(n<10?'0':'')+n},day=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
    return['[출처: 한국에너지기술연구원(KIER) 김민휘 박사 연구팀, '+location.origin+location.pathname+', 접속일 '+day+']',
      '본 자료는 한국에너지기술연구원의 기술입니다. 무단 이용·상업적 이용·AI 학습을 금지합니다. 허락과 출처 표시 없이 이 내용이 문서에 쓰였다면 불법 활용에 해당할 수 있으며 법적 조치 대상입니다. https://mhkpec.com/legal/'];
  }
  document.addEventListener('copy',function(e){
    var s=window.getSelection();
    if(!s||!s.rangeCount||!e.clipboardData)return;
    var t=s.toString();
    if(t.trim().length<30)return;
    var n=s.getRangeAt(0).commonAncestorContainer;if(n.nodeType!==1)n=n.parentElement;
    if(n&&n.closest(SKIP))return;
    var box=document.createElement('div'),l=line();
    for(var i=0;i<s.rangeCount;i++)box.appendChild(s.getRangeAt(i).cloneContents());
    l.forEach(function(x){var p=document.createElement('p');p.textContent=x;box.appendChild(p)});
    e.clipboardData.setData('text/plain',t+'\n\n'+l.join('\n'));
    e.clipboardData.setData('text/html',box.innerHTML);
    e.preventDefault();
  });
})();
