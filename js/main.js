const HEADLINES=["Монголын оюутнууд хиймэл оюун ухааны шинэ аппликейшн бүтээлээ", "Үндэсний шигшээ багийн бэлтгэл сургуулилалт эхэллээ", "Улаанбаатарт жижиг, дунд бизнесийн үзэсгэлэн болно", "Өвлийн урлагийн наадам үзэгчдээ угтлаа", "Дэлхийн цаг уурын чуулган хэлэлцүүлгээ эхлүүллээ", "Вэб хөгжүүлэлтийн сургалтад хамрагдагсдын тоо нэмэгджээ", "Хөдөө аж ахуйн экспортын шинэ боломжууд", "Дотоодын сагсан бөмбөгийн чансаа шинэчлэгдлээ", "Номын долоо хоног олон уншигчийг татлаа", "Олон улсын тэтгэлгийн хөтөлбөрүүд бүртгэл нээлээ"];
const DAYS=['Ням','Даваа','Мягмар','Лхагва','Пүрэв','Баасан','Бямба'];
function pad(n){return String(n).padStart(2,'0')}
function tick(){
  const d=new Date();
  const el=document.getElementById('today');
  if(el) el.textContent=d.getFullYear()+' оны '+(d.getMonth()+1)+' дүгээр сарын '+d.getDate()+', '+DAYS[d.getDay()]+' гараг';
  const c=document.getElementById('clock');
  if(c) c.textContent=pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());
}
tick(); setInterval(tick,1000);

// headline ticker animation
(function(){
  const t=document.getElementById('tickerText'); if(!t) return;
  let i=0; t.textContent=HEADLINES[0];
  setInterval(()=>{
    t.style.opacity=0; t.style.transform='translateY(-8px)';
    setTimeout(()=>{i=(i+1)%HEADLINES.length;t.textContent=HEADLINES[i];t.style.transform='translateY(8px)';
      requestAnimationFrame(()=>{t.style.opacity=1;t.style.transform='none';});},400);
  },3500);
})();

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));

// counters
document.querySelectorAll('[data-count]').forEach(el=>{
  const end=+el.dataset.count; let n=0; const step=Math.max(1,Math.ceil(end/60));
  const run=setInterval(()=>{n+=step; if(n>=end){n=end;clearInterval(run);} el.textContent=n.toLocaleString();},30);
});

// category filter
document.querySelectorAll('.filter-btn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active')); b.classList.add('active');
  const f=b.dataset.filter;
  document.querySelectorAll('.news-item').forEach(it=>{it.style.display=(f==='all'||it.dataset.cat===f)?'':'none';});
}));

// back to top
const top_=document.getElementById('toTop');
if(top_){window.addEventListener('scroll',()=>{top_.style.display=window.scrollY>300?'block':'none'});
top_.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}

// Facebook like button
document.querySelectorAll('.fb-like-box').forEach(b=>{
  const url=encodeURIComponent(location.href);
  b.innerHTML='<iframe src="https://www.facebook.com/plugins/like.php?href='+url+'&width=180&layout=button_count&action=like&size=large&share=true" width="190" height="40" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="encrypted-media"></iframe>';
});

// auth (demo, localStorage)
function users(){try{return JSON.parse(localStorage.getItem('users')||'[]')}catch(e){return[]}}
const cur=(()=>{try{return JSON.parse(localStorage.getItem('current')||'null')}catch(e){return null}})();
const authNav=document.getElementById('authNav');
if(authNav&&cur){
  authNav.innerHTML='<li class="nav-item"><span class="nav-link text-warning"><i class="bi bi-person-circle"></i> Сайн уу, '+cur.name+'</span></li><li class="nav-item"><a class="nav-link" href="#" id="logout"><i class="bi bi-box-arrow-right"></i> Гарах</a></li>';
  document.getElementById('logout').addEventListener('click',e=>{e.preventDefault();localStorage.removeItem('current');location.reload();});
}
function msg(id,text,ok){const m=document.getElementById(id);if(m){m.className='alert mt-3 alert-'+(ok?'success':'danger');m.textContent=text;}}
const reg=document.getElementById('registerForm');
if(reg) reg.addEventListener('submit',e=>{
  e.preventDefault();
  const name=reg.name.value.trim(),email=reg.email.value.trim().toLowerCase(),p=reg.password.value,p2=reg.password2.value;
  if(p.length<6) return msg('regMsg','Нууц үг дор хаяж 6 тэмдэгттэй байна.',false);
  if(p!==p2) return msg('regMsg','Нууц үг хоорондоо таарахгүй байна.',false);
  const u=users(); if(u.some(x=>x.email===email)) return msg('regMsg','Энэ имэйл бүртгэлтэй байна.',false);
  u.push({name,email,p}); localStorage.setItem('users',JSON.stringify(u));
  msg('regMsg','Амжилттай бүртгэгдлээ! Нэвтрэх хуудас руу шилжиж байна...',true);
  setTimeout(()=>location.href='login.html',1500);
});
const lg=document.getElementById('loginForm');
if(lg) lg.addEventListener('submit',e=>{
  e.preventDefault();
  const email=lg.email.value.trim().toLowerCase(),p=lg.password.value;
  const u=users().find(x=>x.email===email&&x.p===p);
  if(!u) return msg('loginMsg','Имэйл эсвэл нууц үг буруу байна.',false);
  localStorage.setItem('current',JSON.stringify({name:u.name,email:u.email}));
  msg('loginMsg','Тавтай морил, '+u.name+'!',true);
  setTimeout(()=>location.href='index.html',1000);
});
const ct=document.getElementById('contactForm');
if(ct) ct.addEventListener('submit',e=>{e.preventDefault();msg('contactMsg','Таны зурвас илгээгдлээ. Баярлалаа!',true);ct.reset();});


async function loadUBWeather() {
    const weatherEl = document.getElementById("ub-weather");
    if (!weatherEl) return;

    const url = "https://api.open-meteo.com/v1/forecast?latitude=47.9077&longitude=106.8832&current=temperature_2m,weather_code&timezone=Asia%2FUlaanbaatar";

    const conditions = {
        0: "☀️ Цэлмэг",
        1: "🌤️ Голдуу цэлмэг",
        2: "⛅ Бага зэрэг үүлтэй",
        3: "☁️ Бүрхэг",
        45: "🌫️ Манантай",
        48: "🌫️ Манантай",
        51: "🌦️ Шиврээ бороо",
        53: "🌦️ Шиврээ бороо",
        55: "🌧️ Ширүүн шиврээ",
        61: "🌧️ Бороотой",
        63: "🌧️ Бороотой",
        65: "🌧️ Ширүүн бороо",
        71: "🌨️ Цастай",
        73: "🌨️ Цастай",
        75: "❄️ Их цастай",
        85: "🌨️ Цасан шуурга",
        86: "❄️ Их цасан шуурга"
    };

    weatherEl.textContent = "Цаг агаар ачааллаж байна...";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather API error: " + response.status);
        }

        const data = await response.json();

        const temp = Math.round(data.current.temperature_2m);
        const code = data.current.weather_code;

        const sign = temp > 0 ? "+" : "";
        const label = conditions[code] || "🌡️ Цаг агаар";

        weatherEl.textContent = `${sign}${temp}°C · ${label}`;

    } catch (error) {
        console.error("Weather loading failed:", error);
        weatherEl.textContent = "Цаг агаар боломжгүй";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadUBWeather();
    setInterval(loadUBWeather, 900000);
});
