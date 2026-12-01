const projects=[
 {title:'島嶼採集誌',author:'林予安・陳以晴',year:2025,category:'視覺設計',tags:['地方文化','編輯設計'],desc:'從市場與巷弄採集日常色彩，編輯成一本地方觀察誌。',art:'a'},
 {title:'慢一點生活器',author:'黃子庭',year:2025,category:'產品設計',tags:['生活設計','陶藝'],desc:'以手作陶器重新思考忙碌日常裡的用餐節奏。',art:'b'},
 {title:'港邊新想像',author:'張書寧・吳承翰',year:2024,category:'地方創生',tags:['地方創生','品牌'],desc:'與港區店家共同描繪老街的新品牌與散步路徑。',art:'c'},
 {title:'山海之間：聲音地圖',author:'周宥蓁',year:2024,category:'影像與聲音',tags:['聲音採集','文化記憶'],desc:'記錄海岸聚落的聲音，製作一張可以聆聽的地圖。',art:'d'},
 {title:'再生紙的第二人生',author:'李昀潔・王品妍',year:2023,category:'產品設計',tags:['永續設計','材料實驗'],desc:'以回收紙纖維開發包裝與紙材的循環應用。',art:'e'},
 {title:'記憶留聲：老屋計畫',author:'許柏叡',year:2023,category:'影像與聲音',tags:['老屋','口述歷史'],desc:'採集街區居民的記憶，留下屬於老屋的聲音故事。',art:'f'},
 {title:'巷口的植物學',author:'蔡佳恩',year:2022,category:'視覺設計',tags:['植物觀察','插畫'],desc:'用插畫整理巷弄裡隨處可見的野生植物。',art:'c'},
 {title:'一桌好日子',author:'鄭宇辰・陳妍希',year:2022,category:'地方創生',tags:['飲食文化','策展'],desc:'以家常菜串起社區故事，策劃一場共享餐桌。',art:'b'},
 {title:'紙上旅行：島的邊界',author:'曾心瑜',year:2021,category:'視覺設計',tags:['出版','旅行'],desc:'透過摺頁地圖重新閱讀島嶼邊界與旅行路線。',art:'a'}
];
const $=s=>document.querySelector(s),search=$('#search'),year=$('#year'),category=$('#category'),grid=$('#projects'),empty=$('#empty'),count=$('#result-count'),chips=$('#chips');
const categories=[...new Set(projects.map(p=>p.category))];
[...new Set(projects.map(p=>p.year))].sort((a,b)=>b-a).forEach(y=>year.insertAdjacentHTML('beforeend',`<option value="${y}">${y}</option>`));
categories.forEach(c=>category.insertAdjacentHTML('beforeend',`<option value="${c}">${c}</option>`));
chips.innerHTML=`<button class="chip active" data-cat="all">全部作品</button>`+categories.map(c=>`<button class="chip" data-cat="${c}">${c}</button>`).join('');
function render(){const q=search.value.trim().toLowerCase(),y=year.value,c=category.value;const found=projects.filter(p=>(y==='all'||String(p.year)===y)&&(c==='all'||p.category===c)&&(!q||[p.title,p.author,p.category,...p.tags,p.desc].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.year-a.year);grid.innerHTML=found.map((p,i)=>`<article class="project-card"><div class="project-image art-${p.art}"><span class="shape"></span><span class="number">${String(i+1).padStart(2,'0')} / ${String(found.length).padStart(2,'0')}</span><span class="type">${p.category.toUpperCase()}</span></div><div class="project-meta"><div class="project-topline"><h3>${p.title}</h3><span class="project-year">${p.year}</span></div><div class="project-author">${p.author}</div><div class="project-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><p class="project-desc">${p.desc}</p></div></article>`).join('');empty.hidden=found.length>0;grid.hidden=found.length===0;count.textContent=`找到 ${found.length} 件作品`}
function clear(){search.value='';year.value='all';category.value='all';chips.querySelectorAll('.chip').forEach(b=>b.classList.toggle('active',b.dataset.cat==='all'));render()}
search.addEventListener('input',render);year.addEventListener('change',render);category.addEventListener('change',()=>{chips.querySelectorAll('.chip').forEach(b=>b.classList.toggle('active',b.dataset.cat===category.value));render()});chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;category.value=b.dataset.cat;chips.querySelectorAll('.chip').forEach(x=>x.classList.toggle('active',x===b));render()});$('#clear').addEventListener('click',clear);$('#empty-clear').addEventListener('click',clear);
const menu=$('.menu-toggle'),nav=$('.nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'關閉導覽':'開啟導覽')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
render();
