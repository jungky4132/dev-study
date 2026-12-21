(function(){
var M={"인터프리터": "interp", "바이트코드": "bytecode", "Big-O": "bigo", "시간 복잡도": "bigo", "동적 배열": "dynarray", "연결 리스트": "linked", "스택": "stack", "큐": "queue", "덱": "deque", "deque": "deque", "해시 테이블": "hash", "해시": "hash", "재귀": "recursion", "콜 스택": "recursion", "정렬": "sort", "이진 탐색": "bsearch", "힙": "heap", "우선순위 큐": "heap", "heapq": "heap", "그래프": "graph", "인접 리스트": "graph", "BFS": "bfs", "너비 우선 탐색": "bfs", "DFS": "dfs", "깊이 우선 탐색": "dfs"};
var keys=Object.keys(M).sort(function(a,b){return b.length-a.length;});
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function w(c){return /[A-Za-z0-9]/.test(c);}
var RE=new RegExp(keys.map(function(k){var p=esc(k);if(w(k[0]))p='(?<![A-Za-z0-9])'+p;if(w(k[k.length-1]))p+='(?![A-Za-z0-9])';return p;}).join('|'),'g');
var st=document.createElement('style');
st.textContent='a.gl{color:inherit;text-decoration:underline dotted;text-decoration-color:var(--muted,#888);text-underline-offset:3px}a.gl:hover{color:var(--pu-s,#534AB7);text-decoration-color:currentColor}';
document.head.appendChild(st);
var GP=document.body.classList.contains('gl-page'),PRE=GP?'#':'glossary.html#';
function pcIsComputer(t,i){var b=t.slice(Math.max(0,i-4),i),a=t.slice(i+2,i+8);return /(IBM |일반 |비트 |새 |지금 )$/.test(b)||/^(용|에 RAM|에서| 통신| 메인보드| AT| SSD| 운영체제|는 )/.test(a);}
function mbrSkip(t,i,aid){var a=t.slice(i+3,i+12);if(['mbrgpt','bios','uefi','firmware'].indexOf(aid)>=0)return !/^\(메모리 버퍼/.test(a);return /^(\(Master| 파티션)/.test(a);}
function link(root,used,skipDesc,noPC,aid){
  var sel='a,button,script,style,svg,code,pre,h1,textarea,#stitle'+(skipDesc?',#sdesc':'');
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
  while((n=tw.nextNode())){if(n.nodeValue.trim()&&!n.parentElement.closest(sel))list.push(n);}
  list.forEach(function(node){
    var t=node.nodeValue,m,last=0,frag=null;RE.lastIndex=0;
    while((m=RE.exec(t))){
      var id=M[m[0]];if(m[0]==='PC'&&(noPC||pcIsComputer(t,m.index)))continue;if(m[0]==='MBR'&&mbrSkip(t,m.index,aid))continue;if(used.has(id))continue;used.add(id);
      if(!frag)frag=document.createDocumentFragment();
      frag.appendChild(document.createTextNode(t.slice(last,m.index)));
      var a=document.createElement('a');a.className='gl';a.href=PRE+id;a.textContent=m[0];
      frag.appendChild(a);last=m.index+m[0].length;
    }
    if(frag){frag.appendChild(document.createTextNode(t.slice(last)));node.parentNode.replaceChild(frag,node);}
  });
}
var PCOK=['pcb','thread','process','ctxsw','interrupt','isr','ivec','sp','icycle','flags','register','cu','ir','mar','mbr','gpr'];
if(GP){document.querySelectorAll('article.term').forEach(function(art){var d=art.querySelector('dl');if(d)link(d,new Set([art.id]),false,PCOK.indexOf(art.id)<0,art.id);});}
else{var MN=document.querySelector('main')||document.body;if(MN.getAttribute('data-gl-scope')==='panel'){MN.querySelectorAll('.panel').forEach(function(pn){link(pn,new Set(),true);});link(MN,new Set(),true);}else link(MN,new Set(),true);}
var f=document.querySelector('footer');
if(!GP&&f&&!f.querySelector('a[href="glossary.html"]')){f.appendChild(document.createTextNode(' · '));var g=document.createElement('a');g.href='glossary.html';g.textContent='용어 사전';f.appendChild(g);}
var T={"interp": ["인터프리터", "1950s–1991", "소스 코드를 미리 기계어 파일로 바꾸지 않고, 실행하면서 읽어 처리하는 프로그램."], "bytecode": ["바이트코드", "1970s", "소스를 가상 머신(PVM)이 실행하기 좋은 작은 명령 목록으로 바꾼 것."], "bigo": ["Big-O · 시간 복잡도", "1894 · 1976", "입력 크기 N이 커질 때 연산 횟수가 늘어나는 모양을 가장 큰 항만 남겨 나타낸 것."], "dynarray": ["리스트 (동적 배열)", "1940s–1960s", "칸이 메모리에 붙어 있고 필요하면 스스로 커지는 배열."], "linked": ["연결 리스트", "1955–1956", "각 칸(노드)이 값과 다음 칸의 주소를 들고 사슬처럼 이어진 구조."], "stack": ["스택", "1946 · 1955", "마지막에 넣은 것을 먼저 꺼내는(LIFO) 구조."], "queue": ["큐", "1909 · 1950s", "먼저 넣은 것을 먼저 꺼내는(FIFO) 구조."], "deque": ["덱", "1960s · 2004", "양쪽 끝 모두에서 O(1)로 넣고 뺄 수 있는 구조."], "hash": ["해시 테이블 (dict · set)", "1953", "키를 해시 함수로 숫자로 바꿔 그 칸에 저장하는 구조."], "recursion": ["재귀 · 콜 스택", "1958–1960", "함수가 더 작은 문제로 자기 자신을 다시 부르는 방법."], "sort": ["정렬", "1890 · 1945 · 2002", "데이터를 기준(key)에 따라 순서대로 늘어놓는 것."], "bsearch": ["이진 탐색", "1946 · 1962", "정렬된 데이터에서 가운데와 비교해 절반씩 버리며 찾는 방법."], "heap": ["힙 · 우선순위 큐", "1964", "부모가 자식보다 작거나 같다는 규칙만 지키는 완전 이진 트리."], "graph": ["그래프", "1736", "노드(점)와 간선(선)으로 연결 관계를 나타낸 구조."], "bfs": ["BFS · 너비 우선 탐색", "1945 · 1959", "시작점에서 가까운 노드부터 한 겹씩 넓혀 가며 방문하는 탐색."], "dfs": ["DFS · 깊이 우선 탐색", "19세기 · 1972", "한 갈래를 끝까지 따라간 뒤 되돌아와 다음 갈래로 가는 탐색."]};
var st2=document.createElement('style');
st2.textContent='.gltip{position:absolute;z-index:50;max-width:280px;background:var(--card,#fff);color:var(--fg,#1F1E1B);border:1px solid var(--border,#D9D7CF);border-radius:10px;padding:8px 12px;font-size:13px;line-height:1.55;box-shadow:0 4px 14px rgba(0,0,0,.12);pointer-events:none;opacity:0;transition:opacity .12s}.gltip.on{opacity:1}.gltip b{font-weight:500}.gltip .e{font-size:11px;color:var(--am-s,#854F0B);margin-left:6px}.gltip .m{display:block;font-size:11px;color:var(--muted,#5F5E5A);margin-top:4px}';
document.head.appendChild(st2);
var tip=document.createElement('div');tip.className='gltip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
function show(a){
  var d=T[a.hash.slice(1)];if(!d)return;
  tip.innerHTML='';var b=document.createElement('b');b.textContent=d[0];var e=document.createElement('span');e.className='e';e.textContent=d[1];
  var p=document.createElement('div');p.textContent=d[2];var m=document.createElement('span');m.className='m';m.textContent=GP?'누르면 이 용어 항목으로 이동':'누르면 시대적 배경까지 자세히';
  tip.appendChild(b);tip.appendChild(e);tip.appendChild(p);tip.appendChild(m);
  var r=a.getBoundingClientRect(),vw=document.documentElement.clientWidth;
  tip.style.left='0px';tip.style.top='0px';tip.classList.add('on');
  var w=tip.offsetWidth,h=tip.offsetHeight;
  var x=Math.min(Math.max(8,r.left),vw-w-8),y=r.bottom+6;
  if(y+h>window.innerHeight-8&&r.top-h-6>8)y=r.top-h-6;
  tip.style.left=(x+window.scrollX)+'px';tip.style.top=(y+window.scrollY)+'px';
}
function hide(){tip.classList.remove('on');}
document.addEventListener('mouseover',function(ev){var a=ev.target.closest&&ev.target.closest('a.gl');if(a)show(a);});
document.addEventListener('mouseout',function(ev){var a=ev.target.closest&&ev.target.closest('a.gl');if(a&&!a.contains(ev.relatedTarget))hide();});
document.addEventListener('focusin',function(ev){var a=ev.target.closest&&ev.target.closest('a.gl');if(a)show(a);else hide();});
document.addEventListener('focusout',hide);
window.addEventListener('scroll',hide,{passive:true});
var DS=[].slice.call(document.querySelectorAll('#sdesc,.panel [id$="desc"]'));
DS.forEach(function(sd){
  var obs=new MutationObserver(run);
  function run(){obs.disconnect();var used=new Set();sd.querySelectorAll('a.gl').forEach(function(a){used.add(a.hash.slice(1));});link(sd,used,false);obs.observe(sd,{childList:true,subtree:true,characterData:true});}
  run();
});
})();
