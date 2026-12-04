const setup=document.getElementById('setup'), msg=document.getElementById('message'), form=document.getElementById('tokenForm');
let started=false;
async function start(token){
 if(started)return;
 if(!window.Cesium){msg.textContent='Cesium 라이브러리 연결 실패. 인터넷 연결을 확인하고 새로고침하세요.';return;}
 if(!token.trim()){msg.textContent='토큰을 입력하세요.';return;}
 started=true;window.KB_TOKEN=token.trim();document.getElementById('token').value='';setup.hidden=true;
 try{await import('./dashboard.mjs');}catch(err){console.error(err);setup.hidden=false;form.hidden=true;msg.textContent='지도 초기화 중 오류가 발생했습니다. 토큰 권한, 허용 URL 및 개발자 도구 Console을 확인한 후 페이지를 새로고침하세요.';}
}
form.addEventListener('submit',e=>{e.preventDefault();start(document.getElementById('token').value);});
if(window.KB_PUBLIC_TOKEN?.trim())start(window.KB_PUBLIC_TOKEN);
