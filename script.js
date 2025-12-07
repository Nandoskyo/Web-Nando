const products = [
  {id:1,name:'T-Shirt Summit',price:149000,img:'https://images.unsplash.com/photo-1503342452485-86fe3c3f0b05?auto=format&fit=crop&w=800&q=60'},
  {id:2,name:'Hoodie Pine',price:229000,img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60'},
  {id:3,name:'Kaus Lengan Panjang Valley',price:179000,img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60'},
  {id:4,name:'Jaket Windproof Ridge',price:299000,img:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60'},
  {id:5,name:'Topi Trail',price:79000,img:'https://images.unsplash.com/photo-1520975913456-4b7f02d1f45b?auto=format&fit=crop&w=800&q=60'},
  {id:6,name:'Kaos Eco Hemp',price:199000,img:'https://images.unsplash.com/photo-1520975913456-4b7f02d1f45b?auto=format&fit=crop&w=800&q=60'}
];

const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const yearEl = document.getElementById('year');

let cart = [];

// format rupiah
function formatRp(v){ return 'Rp ' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

function renderProducts(){
  productGrid.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('div');
    card.className='card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="meta"><h3>${p.name}</h3><div class="price">${formatRp(p.price)}</div></div>
      <p style="color:var(--muted);margin-top:8px;font-size:14px">Ukuran: S • M • L • XL</p>
      <button data-id="${p.id}">Tambah ke Keranjang</button>`;
    productGrid.appendChild(card);
  });
}

function updateCartUI(){
  cartItemsEl.innerHTML='';
  let total=0;
  cart.forEach(item=>{
    total += item.qty*item.price;
    const el=document.createElement('div'); el.className='cart-item';
    el.innerHTML=`
      <img src="${item.img}" alt="${item.name}">
      <div style="flex:1">
        <div style="font-weight:700">${item.name}</div>
        <div style="color:var(--muted);font-size:13px">${formatRp(item.price)} × ${item.qty}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button onclick="changeQty(${item.id},1)" style="padding:6px;border-radius:8px;border:0;background:#e6eefb">+</button>
        <button onclick="changeQty(${item.id},-1)" style="padding:6px;border-radius:8px;border:0;background:#fee6e6">−</button>
      </div>`;
    cartItemsEl.appendChild(el);
  });
  cartTotalEl.textContent=formatRp(total);
  cartCountEl.textContent=cart.reduce((s,i)=>s+i.qty,0);
  cartCountEl.style.display=cart.length?'inline-block':'none';
}

function addToCart(id){
  const p=products.find(x=>x.id===id);
  const existing=cart.find(x=>x.id===id);
  if(existing){ existing.qty++; }
  else cart.push({...p,qty:1});
  updateCartUI();
  openCart();
}

function changeQty(id,delta){
  const idx=cart.findIndex(x=>x.id===id);
  if(idx===-1) return;
  cart[idx].qty+=delta;
  if(cart[idx].qty<=0) cart.splice(idx,1);
  updateCartUI();
}

function openCart(){ cartDrawer.classList.add('open'); }
function closeCart(){ cartDrawer.classList.remove('open'); }

document.addEventListener('click',e=>{
  if(e.target.matches('[data-id]')){
    const id=Number(e.target.getAttribute('data-id'));
    addToCart(id);
  }
});

document.getElementById('openCart').addEventListener('click',()=>{
  const isOpen=cartDrawer.classList.contains('open');
  if(isOpen) closeCart(); else openCart();
});

document.getElementById('checkout').addEventListener('click',()=>{
  if(!cart.length) return alert('Keranjang kosong. Tambahkan produk terlebih dahulu.');
  const nama=prompt('Masukkan nama penerima:');
  if(!nama) return alert('Checkout dibatalkan.');
  alert('Terima kasih, '+nama+'! Pesanan Anda sudah diterima (simulasi).');
  cart = [];
  updateCartUI();
  closeCart();
});

renderProducts();
updateCartUI();
yearEl.textContent = new Date().getFullYear();
window.changeQty = changeQty;
