const products = [
  {id:1,name:'Laptop Pro',price:899,cat:'electronics',img:'https://source.unsplash.com/400x300/?laptop'},
  {id:2,name:'Smartphone X',price:499,cat:'electronics',img:'https://source.unsplash.com/400x300/?smartphone'},
  {id:3,name:'Running Shoes',price:79,cat:'sports',img:'https://source.unsplash.com/400x300/?shoes'},
  {id:4,name:'Wrist Watch',price:129,cat:'fashion',img:'https://source.unsplash.com/400x300/?watch'},
  {id:5,name:'Camera Pro',price:299,cat:'electronics',img:'https://source.unsplash.com/400x300/?camera'},
  {id:6,name:'Sofa Set',price:599,cat:'home',img:'https://source.unsplash.com/400x300/?sofa'}
];

let cart = JSON.parse(localStorage.getItem('cart')||'[]');

const $ = s=>document.querySelector(s);
const $$ = s=>document.querySelectorAll(s);

function renderGrid(list){
  const grid = document.getElementById('products-grid');
  grid.innerHTML='';
  list.forEach(p=>{
    const div = document.createElement('div'); div.className='card';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h4>${p.name}</h4>
      <div class="price">$${p.price}</div>
      <button class="btn view" data-id="${p.id}">View</button>
      <button class="btn add" data-id="${p.id}" style="background:#555;margin-left:6px">Add</button>
    `;
    grid.appendChild(div);
  });
  $$('.add').forEach(b=>b.onclick = e=> addToCart(Number(e.target.dataset.id)));
  $$('.view').forEach(b=>b.onclick = e=> openModal(Number(e.target.dataset.id)));
}

function addToCart(id){
  const p = products.find(x=>x.id===id);
  const item = cart.find(i=>i.id===id);
  if(item) item.qty++;
  else cart.push({id:p.id,name:p.name,price:p.price,qty:1});
  saveCart(); updateCartUI();
}

function saveCart(){ localStorage.setItem('cart', JSON.stringify(cart)); }

function updateCartUI(){
  $('#cart-count').innerText = cart.reduce((s,i)=>s+i.qty,0);
  const list = $('#cartItems'); list.innerHTML='';
  let total=0;
  cart.forEach(it=>{
    total += it.price*it.qty;
    const div = document.createElement('div'); div.className='cart-item';
    div.innerHTML = `<div>${it.name} x ${it.qty}</div><div>$${it.price*it.qty} <button class="btn small remove" data-id="${it.id}">-</button></div>`;
    list.appendChild(div);
  });
  $$('.remove').forEach(b=>b.onclick = e=> removeOne(Number(e.target.dataset.id)));
  $('#cartTotal').innerText = total.toFixed(2);
}

function removeOne(id){
  const idx = cart.findIndex(i=>i.id===id);
  if(idx===-1) return;
  cart[idx].qty--; if(cart[idx].qty<=0) cart.splice(idx,1);
  saveCart(); updateCartUI();
}

function openCart(){ $('#cartSidebar').classList.add('open'); }
function closeCart(){ $('#cartSidebar').classList.remove('open'); }

function openModal(id){
  const p = products.find(x=>x.id===id);
  $('#modalContent').innerHTML = `<div style="display:flex;gap:12px;align-items:center">
    <img src="${p.img}" style="width:200px;height:150px;object-fit:cover;border-radius:6px"/>
    <div><h3>${p.name}</h3><p>Price: $${p.price}</p>
    <p>Category: ${p.cat}</p>
    <button class="btn add" data-id="${p.id}">Add to cart</button></div></div>`;
  $$('.add').forEach(b=>b.onclick = e=> addToCart(Number(e.target.dataset.id)));
  $('#productModal').classList.add('open'); $('#productModal').ariaHidden = 'false';
}

function closeModal(){ $('#productModal').classList.remove('open'); $('#productModal').ariaHidden = 'true'; }

// init
renderGrid(products);
updateCartUI();

// events
$('#cartBtn').onclick = openCart;
$('#closeCart').onclick = closeCart;
$('#closeModal').onclick = closeModal;
$('#checkout').onclick = ()=> alert('Demo checkout - no payment.');

$('#searchBtn').onclick = ()=> {
  const q = $('#search').value.trim().toLowerCase();
  const res = products.filter(p=> p.name.toLowerCase().includes(q) || p.cat.includes(q));
  renderGrid(res);
};

$$('.cat').forEach(b=> b.onclick = e=> {
  const cat = e.target.dataset.cat;
  if(cat==='all') renderGrid(products);
  else renderGrid(products.filter(p=>p.cat===cat));
});

$('#priceRange').oninput = e=>{
  const v = Number(e.target.value);
  $('#priceVal').innerText = v;
  renderGrid(products.filter(p=>p.price<=v));
};

// close modal on click outside
document.getElementById('productModal').addEventListener('click', (e)=>{ if(e.target.id==='productModal') closeModal(); });
