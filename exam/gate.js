// قفل ألعاب الصف لين يخلص اختبار ولي الأمر. ينحط بأول صفحة الصف وصفحات ألعابه. لو صار خطأ، اللعبة تفتح عادي.
(()=>{const g=(location.pathname.match(/\/(grade\d+)\//)||[])[1],to=new URL('index.html',document.currentScript.src).href;if(!g)return;
const check=()=>{try{const c=JSON.parse(localStorage.getItem('pexam1')||'{}').cur;if(c&&c[g])location.replace(to)}catch(e){}};
check();addEventListener('storage',check);addEventListener('pageshow',check);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})})();
