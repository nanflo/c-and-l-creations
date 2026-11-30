const products = [
  {id:'birthday-blooms',name:'Birthday Blooms',category:'birthday',description:'A bright, floral wish for their special day.',price:4.50,symbol:'✿',art:'Birthday\nBlooms',bg:'#e9ded0',accent:'#f2c8a9',card:'#fff4e8',ink:'#a85d4d'},
  {id:'birthday-confetti',name:'A Year More Wonderful',category:'birthday',description:'Colorful confetti for another trip around the sun.',price:4.50,symbol:'✦',art:'HAPPY\nBIRTHDAY',bg:'#e5e9dd',accent:'#e9c07f',card:'#fff8e9',ink:'#4b694f'},
  {id:'birthday-sunshine',name:'Birthday Sunshine',category:'birthday',description:'Send a little sunshine to someone you love.',price:5.00,symbol:'☼',art:'A little\nsunshine',bg:'#f0e2c9',accent:'#e7b46d',card:'#fff8e7',ink:'#bd714e'},
  {id:'birthday-cake',name:'Make a Wish',category:'birthday',description:'A sweet, simple card for the birthday star.',price:4.00,symbol:'♡',art:'Make a\nWISH',bg:'#e9dfe1',accent:'#d7aeb1',card:'#fff4f1',ink:'#9d5960'},
  {id:'christmas-pine',name:'Pine & Holly',category:'christmas',description:'Classic greenery and warm wishes for the holidays.',price:5.00,symbol:'❋',art:'Merry\nChristmas',bg:'#dfe7df',accent:'#adc0a8',card:'#f7f5e8',ink:'#315844'},
  {id:'christmas-star',name:'A Starry Christmas',category:'christmas',description:'A peaceful little greeting for a cozy season.',price:4.50,symbol:'✦',art:'Peace &\nJoy',bg:'#e3e5e9',accent:'#bdc3d1',card:'#f8f4ec',ink:'#46546b'},
  {id:'christmas-cozy',name:'Cozy Season',category:'christmas',description:'A cheerful hello for your favorite people.',price:4.50,symbol:'❄',art:'Cozy\nWishes',bg:'#eee1d4',accent:'#dfb398',card:'#fff5ed',ink:'#a35442'},
  {id:'christmas-wreath',name:'Holiday Wreath',category:'christmas',description:'A timeless wreath to share a little holiday joy.',price:5.00,symbol:'❀',art:'Warmest\nWishes',bg:'#e1e8df',accent:'#b4c6ad',card:'#faf5e8',ink:'#47664b'}
];
let cart = JSON.parse(localStorage.getItem('cl-creations-cart') || '[]');
const grid=document.getElementById('productGrid');
const cartCount=document.getElementById('cartCount');
const cartDrawer=document.getElementById('cartDrawer');
const overlay=document.getElementById('overlay');
const modal=document.getElementById('modalBackdrop');
const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
function renderProducts(filter='all'){
  const list=filter==='all'?products:products.filter(item=>item.category===filter);
  grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-art" style="--art-bg:${p.bg};--art-accent:${p.accent}"><div class="mini-card" style="--card-bg:${p.card};--card-ink:${p.ink}"><span class="art-symbol" aria-hidden="true">${p.symbol}</span><strong>${p.art}</strong><small>C&amp;L Creations</small></div></div><div class="product-info"><p class="product-category">${p.category} card</p><h3>${p.name}</h3><p class="product-description">${p.description}</p><div class="product-buy"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to cart +</button></div></div></article>`).join('');
}
function saveCart(){localStorage.setItem('cl-creations-cart',JSON.stringify(cart));renderCart();}
function addToCart(id){const existing=cart.find(x=>x.id===id);existing?existing.quantity++:cart.push({id,quantity:1});saveCart();showToast('Added to your cart');}
function cartTotal(){return cart.reduce((sum,item)=>{const p=products.find(product=>product.id===item.id);return sum+(p?p.price*item.quantity:0)},0)}
function renderCart(){
  cart=cart.filter(item=>products.some(p=>p.id===item.id));
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);cartCount.textContent=count;cartCount.setAttribute('aria-label',`${count} items`);
  const items=document.getElementById('cartItems');
  if(!cart.length){items.innerHTML='<div class="empty-cart">Your cart is waiting for a little paper joy.<br>Browse the collection to add a card.</div>'}
  else{items.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-row"><div class="cart-thumb" style="--art-bg:${p.bg}">${p.symbol}</div><div><div class="cart-item-name">${p.name}</div><div class="cart-item-price">${money(p.price)} each</div><div class="quantity-controls"><button data-quantity="${p.id}" data-change="-1" aria-label="Remove one ${p.name}">−</button><span>${item.quantity}</span><button data-quantity="${p.id}" data-change="1" aria-label="Add one ${p.name}">+</button></div></div><div><strong>${money(p.price*item.quantity)}</strong><br><button class="remove-item" data-remove="${p.id}">Remove</button></div></div>`}).join('')}
  document.getElementById('subtotal').textContent=money(cartTotal());document.getElementById('modalTotal').textContent=money(cartTotal());
}
function openCart(){cartDrawer.classList.add('open');overlay.classList.add('open');cartDrawer.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll');document.getElementById('closeCart').focus()}
function closeCart(){cartDrawer.classList.remove('open');overlay.classList.remove('open');cartDrawer.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll')}
let toastTimer;function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2100)}
function openModal(){if(!cart.length){showToast('Add a card before checkout');return}document.getElementById('modalTotal').textContent=money(cartTotal());modal.classList.add('open');document.body.classList.add('no-scroll');document.getElementById('closeModal').focus()}
function closeModal(){modal.classList.remove('open');document.body.classList.remove('no-scroll')}
document.querySelector('.filters').addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(!button)return;document.querySelectorAll('.filter').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button))});renderProducts(button.dataset.filter)});
grid.addEventListener('click',event=>{const button=event.target.closest('[data-add]');if(button)addToCart(button.dataset.add)});
document.getElementById('cartItems').addEventListener('click',event=>{const quantity=event.target.closest('[data-quantity]');const remove=event.target.closest('[data-remove]');if(remove){cart=cart.filter(item=>item.id!==remove.dataset.remove);saveCart();return}if(quantity){const item=cart.find(x=>x.id===quantity.dataset.quantity);if(item){item.quantity+=Number(quantity.dataset.change);if(item.quantity<=0)cart=cart.filter(x=>x!==item);saveCart()}}});
document.getElementById('cartButton').addEventListener('click',openCart);document.getElementById('closeCart').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);document.getElementById('checkoutButton').addEventListener('click',()=>{closeCart();openModal()});document.getElementById('closeModal').addEventListener('click',closeModal);document.getElementById('continueShopping').addEventListener('click',closeModal);modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeModal();closeCart()}});
renderProducts();renderCart();
