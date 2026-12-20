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

// Demo authentication and admin publishing (localStorage only).
function users(){try{return JSON.parse(localStorage.getItem('users')||'[]')}catch(e){return[]}}
function readCurrent(){try{return JSON.parse(localStorage.getItem('current')||'null')}catch(e){return null}}
function readPosts(){try{return JSON.parse(localStorage.getItem('posts')||'[]')}catch(e){return[]}}
const cur=readCurrent();
const authNav=document.getElementById('authNav');
if(authNav&&cur){
  const adminLink=cur.role==='admin'?'<li class="nav-item"><a class="nav-link" href="admin.html"><i class="bi bi-plus-circle"></i> Мэдээ нэмэх</a></li>':'';
  authNav.innerHTML=adminLink+'<li class="nav-item"><span class="nav-link text-warning"><i class="bi bi-person-circle"></i> Сайн уу, '+String(cur.name||'').replace(/[&<>"']/g,'')+'</span></li><li class="nav-item"><a class="nav-link" href="#" id="logout"><i class="bi bi-box-arrow-right"></i> Гарах</a></li>';
  const logout=document.getElementById('logout');
  if(logout) logout.addEventListener('click',e=>{e.preventDefault();localStorage.removeItem('current');location.href='index.html';});
}
function msg(id,text,ok){const m=document.getElementById(id);if(m){m.className='alert mt-3 alert-'+(ok?'success':'danger');m.textContent=text;}}
const reg=document.getElementById('registerForm');
if(reg) reg.addEventListener('submit',e=>{
  e.preventDefault();
  const name=reg.name.value.trim(),email=reg.email.value.trim().toLowerCase(),p=reg.password.value,p2=reg.password2.value;
  if(p.length<6) return msg('regMsg','Нууц үг дор хаяж 6 тэмдэгттэй байна.',false);
  if(p!==p2) return msg('regMsg','Нууц үг хоорондоо таарахгүй байна.',false);
  const u=users(); if(u.some(x=>x.email===email)) return msg('regMsg','Энэ имэйл бүртгэлтэй байна.',false);
  u.push({name,email,p,role:'user'}); localStorage.setItem('users',JSON.stringify(u));
  msg('regMsg','Амжилттай бүртгэгдлээ! Нэвтрэх хуудас руу шилжиж байна...',true);
  setTimeout(()=>location.href='login.html',1200);
});
const lg=document.getElementById('loginForm');
if(lg) lg.addEventListener('submit',e=>{
  e.preventDefault();
  const identity=(lg.username?lg.username.value:lg.email.value).trim(),p=lg.password.value;
  if(identity==='admin'&&p==='admin123'){
    localStorage.setItem('current',JSON.stringify({name:'admin',username:'admin',role:'admin'}));
    msg('loginMsg','Админ эрхээр нэвтэрлээ. Удирдлагын хэсэг рүү шилжиж байна.',true);
    setTimeout(()=>location.href='admin.html',700); return;
  }
  const email=identity.toLowerCase();
  const u=users().find(x=>x.email===email&&x.p===p);
  if(!u) return msg('loginMsg','Хэрэглэгчийн нэр/имэйл эсвэл нууц үг буруу байна.',false);
  localStorage.setItem('current',JSON.stringify({name:u.name,email:u.email,role:'user'}));
  msg('loginMsg','Тавтай морил, '+u.name+'!',true);
  setTimeout(()=>location.href='index.html',900);
});

// Render admin-created posts on homepage and the all-news page.
function escapeHtml(value){return String(value||'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
const dynamicNews=document.getElementById('dynamicNews');
if(dynamicNews){
  const posts=readPosts();
  dynamicNews.innerHTML=posts.map(post=>{
    const image=post.image||'images/banner.gif';
    const category=escapeHtml(post.category||'Бусад');
    return '<div class="col-md-6 col-lg-4 news-item reveal" data-cat="'+escapeHtml(post.categoryKey||'other')+'"><div class="card h-100 shadow-sm news-card"><img src="'+image+'" class="card-img-top" alt="'+escapeHtml(post.title)+'"><div class="card-body d-flex flex-column"><span class="badge mb-2 align-self-start bg-primary">'+category+'</span><h5 class="card-title fs-6 fw-bold">'+escapeHtml(post.title)+'</h5><p class="card-text text-muted small">'+escapeHtml(post.summary)+'</p><div class="mt-auto"><small class="text-muted"><i class="bi bi-calendar3"></i> '+escapeHtml(post.date)+'</small></div></div></div></div>';
  }).join('');
  dynamicNews.querySelectorAll('.reveal').forEach(el=>{if(window.IntersectionObserver){el.classList.add('show');}});
}
const adminForm=document.getElementById('adminPostForm');
if(adminForm){
  if(!cur||cur.role!=='admin'){location.replace('login.html');}
  else{
    const list=document.getElementById('adminPostList');
    function renderAdminPosts(){
      const posts=readPosts();
      list.innerHTML=posts.length?posts.map((post,index)=>'<div class="list-group-item d-flex justify-content-between align-items-center gap-3"><div><strong>'+escapeHtml(post.title)+'</strong><div class="small text-muted">'+escapeHtml(post.category)+' · '+escapeHtml(post.date)+'</div></div><button class="btn btn-sm btn-outline-danger" data-delete="'+index+'">Устгах</button></div>').join(''):'<p class="text-muted">Одоогоор мэдээ алга.</p>';
    }
    renderAdminPosts();
    list.addEventListener('click',e=>{
      const btn=e.target.closest('[data-delete]'); if(!btn)return;
      const posts=readPosts(); posts.splice(Number(btn.dataset.delete),1);
      localStorage.setItem('posts',JSON.stringify(posts)); renderAdminPosts();
    });
    adminForm.addEventListener('submit',e=>{
      e.preventDefault();
      const title=adminForm.elements.namedItem('title').value.trim(),summary=adminForm.elements.namedItem('summary').value.trim(),category=adminForm.elements.namedItem('category').value;
      if(!title||!summary)return msg('adminMsg','Гарчиг болон товч агуулгыг бөглөнө үү.',false);
      const file=adminForm.elements.namedItem('image').files[0];
      const save=image=>{
        const posts=readPosts();
        posts.unshift({title,summary,category:({world:'Дэлхий',sport:'Спорт',economy:'Эдийн засаг',tech:'Технологи',culture:'Соёл',other:'Бусад'})[category],categoryKey:category,image,date:new Date().toISOString().slice(0,10)});
        if(image)posts[0].image=image;
        try{localStorage.setItem('posts',JSON.stringify(posts));}
        catch(err){return msg('adminMsg','Зураг хэт том байна. Жижиг зураг сонгоод дахин оролдоно уу.',false);}
        msg('adminMsg','Мэдээ амжилттай нэмэгдлээ!',true); adminForm.reset(); renderAdminPosts();
      };
      if(file){
        if(file.size>900000)return msg('adminMsg','Зургийн хэмжээ 900KB-аас бага байх ёстой.',false);
        const reader=new FileReader(); reader.onload=()=>save(reader.result); reader.onerror=()=>msg('adminMsg','Зураг уншиж чадсангүй.',false); reader.readAsDataURL(file);
      }else save('');
    });
  }
}
const ct=document.getElementById('contactForm');
if(ct) ct.addEventListener('submit',e=>{e.preventDefault();msg('contactMsg','Таны зурвас илгээгдлээ. Баярлалаа!',true);ct.reset();});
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
