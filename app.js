const seedDeals=[
{id:1,title:"Lampe d'ambiance LED",merchant:"Amazon",category:"Maison",price:"19,99 €",oldPrice:"29,99 €",discount:"-33%",emoji:"💡",url:"",status:"published"},
{id:2,title:"Écouteurs sans fil",merchant:"AliExpress",category:"Tech",price:"14,50 €",oldPrice:"22,00 €",discount:"Bon plan",emoji:"🎧",url:"",status:"published"},
{id:3,title:"Organisateur de bureau",merchant:"Cdiscount",category:"Maison",price:"12,90 €",oldPrice:"18,90 €",discount:"-32%",emoji:"🗂️",url:"",status:"published"},
{id:4,title:"Sac tendance",merchant:"Temu",category:"Mode",price:"16,00 €",oldPrice:"",discount:"Sélection",emoji:"👜",url:"",status:"published"},
{id:5,title:"Mini projecteur",merchant:"Amazon",category:"Tech",price:"49,90 €",oldPrice:"69,90 €",discount:"-29%",emoji:"📽️",url:"",status:"published"},
{id:6,title:"Kit soin visage",merchant:"AliExpress",category:"Beauté",price:"9,80 €",oldPrice:"",discount:"Petit prix",emoji:"🧴",url:"",status:"published"}
];
const KEY="trendora_deals_v1";
function getDeals(){try{return JSON.parse(localStorage.getItem(KEY))||seedDeals}catch(e){return seedDeals}}
function saveDeals(items){localStorage.setItem(KEY,JSON.stringify(items))}
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){const grid=document.querySelector("#grid");if(!grid)return;const q=document.querySelector("#search").value.toLowerCase(),m=document.querySelector("#merchant").value,c=document.querySelector("#category").value;const items=getDeals().filter(d=>d.status==="published"&&(!q||(d.title+" "+d.merchant).toLowerCase().includes(q))&&(!m||d.merchant===m)&&(!c||d.category===c));document.querySelector("#count").textContent=items.length+" offre(s)";document.querySelector("#empty").hidden=items.length!==0;grid.innerHTML=items.map(d=>`<article class="deal"><div class="product-art"><span class="tag">${safe(d.discount||"Bon plan")}</span>${safe(d.emoji||"✨")}</div><div class="deal-body"><div class="merchant">${safe(d.merchant)}</div><h3>${safe(d.title)}</h3><div class="price"><strong>${safe(d.price)}</strong>${d.oldPrice?`<del>${safe(d.oldPrice)}</del>`:""}</div><div class="deal-foot"><span class="category-label">${safe(d.category)}</span>${d.url?`<a class="deal-btn" href="${safe(d.url)}" target="_blank" rel="noopener sponsored">Voir l'offre ↗</a>`:`<span class="deal-btn" style="opacity:.5">Lien à venir</span>`}</div></div></article>`).join("");}
if(document.querySelector("#grid")){["search","merchant","category"].forEach(id=>document.getElementById(id).addEventListener("input",render));document.querySelector("#year").textContent=new Date().getFullYear();render();}
