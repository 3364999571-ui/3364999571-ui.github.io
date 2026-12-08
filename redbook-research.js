document.querySelectorAll('.xr-tabs').forEach(group => {
  const buttons = [...group.querySelectorAll('button')];
  const panels = group.querySelectorAll('.xr-panel');
  buttons.forEach((button, selected) => button.addEventListener('click', () => {
    buttons.forEach((item, index) => {
      item.setAttribute('aria-pressed', index === selected);
      panels[index].hidden = index !== selected;
    });
  }));
});

const search = document.querySelector('#xr-search');
const procedures = [...document.querySelectorAll('#xr-sops details')];
function filterProcedures() {
  const query = search.value.trim().toLowerCase();
  procedures.forEach(item => { item.hidden = !item.textContent.toLowerCase().includes(query); });
  document.querySelector('#xr-search-status').textContent = '找到 ' + procedures.filter(item => !item.hidden).length + ' 项 SOP';
}
search.addEventListener('input', filterProcedures);
filterProcedures();

const lab = document.querySelector('#xr-lab');
lab.innerHTML = '<div class="xr-options"><button type="button">需求唤醒</button><button type="button">购车咨询</button></div><div class="xr-chart" aria-live="polite"></div>';
const goals = [...lab.querySelectorAll('button')];
const ads = ['品牌官宣','生活痛点','产品解读'];
const metrics = [
  {label:'点击量', values:[50,400,200], conclusion:'生活痛点类内容可能更加贴近消费者真实需求，帮助用户发现潜在的生活改善机会，并产生进一步了解的兴趣。因此，在本次模拟案例中，可以优先研究其需求唤醒价值。'},
  {label:'购车咨询量', values:[0,1,8], conclusion:'产品解读类内容的受众可能已经具备购车需求，正在进行多维度车型比较，因此具有进一步咨询的可能性。在本次模拟案例中，可以优先研究产品解读类内容的咨询承接价值。'}
];
function showMetric(index) {
  const {label,values,conclusion} = metrics[index];
  const max = Math.max(...values);
  goals.forEach((button,i) => button.setAttribute('aria-pressed',i===index));
  lab.querySelector('.xr-chart').innerHTML = `<h3>${label}（次）</h3><p class="xr-axis">0 <span>${max/2}</span> ${max} 次</p>${values.map((value,i)=>`<div class="xr-bar ${value===max?'xr-leading':''}"><strong>${ads[i]}</strong><div aria-hidden="true"><span style="width:${value/max*100}%"></span></div><span>${value} 次</span></div>`).join('')}<p>${conclusion}</p>`;
}
goals.forEach((button,index)=>button.addEventListener('click',()=>showMetric(index)));
showMetric(0);

const budget = document.querySelector('#xr-budget');
const categories = ['需求唤醒','体验种草','产品决策','品牌认知'];
const defaults = [4,3,2,1];
const counts = [...defaults];
budget.innerHTML = `<h4>内容组合分配模拟器</h4><p>课堂假设 · 100 篇候选内容，最多选 10 篇</p><div class="xr-stack" aria-hidden="true">${categories.map(()=>'<span></span>').join('')}</div><p role="status"></p>${categories.map(name=>`<div class="xr-allocation"><strong>${name}</strong><button type="button" aria-label="减少${name}">−</button><output></output><button type="button" aria-label="增加${name}">＋</button></div>`).join('')}<button type="button" class="xr-reset">恢复默认分配</button>`;
const rows = [...budget.querySelectorAll('.xr-allocation')];
function showBudget() {
  const total = counts.reduce((sum,count)=>sum+count,0);
  budget.querySelector('[role="status"]').textContent = `已选 ${total} 篇 · 剩余 ${10-total} 篇`;
  rows.forEach((row,i)=>{
    const [minus,plus]=row.querySelectorAll('button');
    row.querySelector('output').textContent = counts[i];
    minus.disabled = counts[i]===0;
    plus.disabled = total===10;
    budget.querySelectorAll('.xr-stack span')[i].style.width = counts[i]*10+'%';
  });
}
rows.forEach((row,i)=>row.querySelectorAll('button').forEach((button,direction)=>button.addEventListener('click',()=>{
  counts[i] += direction ? 1 : -1;
  showBudget();
})));
budget.querySelector('.xr-reset').addEventListener('click',()=>{ counts.splice(0,counts.length,...defaults); showBudget(); });
showBudget();

const slides = document.querySelector('#xr-slides');
const pageCount = 22;
const slideFile = n => 'assets/redbook-research/slide-'+String(n).padStart(2,'0')+'.jpg';
slides.innerHTML = `<figure><button type="button" class="xr-slide-image" aria-label="放大当前幻灯片"><img alt=""></button></figure><div class="xr-options"><button type="button" data-prev>上一页</button><span role="status"></span><button type="button" data-next>下一页</button></div><div class="xr-thumbs" aria-label="幻灯片缩略图">${Array.from({length:pageCount},(_,i)=>`<button type="button" aria-label="跳转第 ${i+1} 页"><img loading="lazy" src="${slideFile(i+1)}" alt=""><span>${i+1}</span></button>`).join('')}</div><dialog><button type="button" aria-label="关闭放大预览">关闭</button><img alt=""></dialog>`;
const prev = slides.querySelector('[data-prev]');
const next = slides.querySelector('[data-next]');
const thumbs = [...slides.querySelectorAll('.xr-thumbs button')];
const dialog = slides.querySelector('dialog');
let current = 1;
function showSlide(n) {
  current=n;
  const image=slides.querySelector('figure img');
  image.src=slideFile(n);
  image.alt=`《从内容价值到有效触达》第 ${n} 页`;
  prev.disabled=n===1;
  next.disabled=n===pageCount;
  slides.querySelector('[role="status"]').textContent=`${n} / ${pageCount}`;
  thumbs.forEach((thumb,i)=>thumb.setAttribute('aria-pressed',i===n-1));
}
prev.addEventListener('click',()=>showSlide(current-1));
next.addEventListener('click',()=>showSlide(current+1));
thumbs.forEach((thumb,i)=>thumb.addEventListener('click',()=>showSlide(i+1)));
slides.querySelector('figure button').addEventListener('click',()=>{
  const image=slides.querySelector('figure img');
  const enlarged=dialog.querySelector('img');
  enlarged.src=image.src;
  enlarged.alt=image.alt;
  dialog.showModal();
});
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
showSlide(1);

const sections = [...document.querySelectorAll('.xr-page section[id]')];
const links = [...document.querySelectorAll('.xr-nav a')];
function markCurrentSection() {
  const active = sections.findLastIndex(section=>section.getBoundingClientRect().top<=160);
  links.forEach((link,index)=>index===Math.max(active,0) ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
}
window.addEventListener('scroll',markCurrentSection,{passive:true});
markCurrentSection();
