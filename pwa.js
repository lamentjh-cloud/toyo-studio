'use strict';
(()=>{
const btn=document.getElementById('installApp'),label=document.getElementById('installLabel'),hint=document.getElementById('pwaHint');
let promptEvent=null,installed=false,ready=false;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||installed;
const supported=location.protocol!=='file:'&&window.isSecureContext&&'serviceWorker' in navigator;
function refresh(message){btn.hidden=standalone();label.textContent='앱 설치';hint.textContent=message||(standalone()?(ready?'앱 설치됨 · 오프라인 준비 완료':'앱 설치됨'):promptEvent?'앱 설치 버튼을 눌러 주세요.':ready?'오프라인 준비 완료':supported?'앱 설치 준비 중…':'HTTPS 배포 후 설치 가능');}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;refresh()});
addEventListener('appinstalled',()=>{installed=true;promptEvent=null;refresh()});
btn.addEventListener('click',async()=>{if(standalone())return;if(!promptEvent){refresh(supported?'Chrome 메뉴(⋮) → 앱 설치 / 홈 화면에 추가를 선택하세요.':'GitHub Pages HTTPS 주소를 Chrome에서 열어 주세요.');return}const p=promptEvent;promptEvent=null;btn.disabled=true;try{await p.prompt();const c=await p.userChoice;refresh(c.outcome==='accepted'?'설치 요청 완료':'설치 취소 · Chrome 메뉴에서도 설치할 수 있습니다.')}catch{refresh('설치 요청 실패 · Chrome 메뉴에서 설치해 주세요.')}finally{btn.disabled=false}});
refresh();
if(supported)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;refresh()}).catch(()=>refresh('오프라인 준비 실패 · 인터넷 연결 후 새로고침'));
})();
