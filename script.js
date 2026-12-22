const products = [
  {id:1,name:"Studio Headphones",category:"Tech",price:2499,old:2999,emoji:"🎧",bg:"#e8d9ce",tag:"BESTSELLER"},
  {id:2,name:"Ceramic Table Vase",category:"Home",price:899,old:null,emoji:"🏺",bg:"#e6dfce",tag:""},
  {id:3,name:"Everyday Backpack",category:"Style",price:1799,old:2199,emoji:"🎒",bg:"#dce4d7",tag:"NEW"},
  {id:4,name:"Smart Desk Lamp",category:"Home",price:1499,old:null,emoji:"💡",bg:"#e9e4bd",tag:""},
  {id:5,name:"Wireless Speaker",category:"Tech",price:3299,old:3799,emoji:"🔊",bg:"#d9e0e8",tag:"POPULAR"},
  {id:6,name:"Classic Sneakers",category:"Style",price:2199,old:null,emoji:"👟",bg:"#e9d9d2",tag:""},
  {id:7,name:"Minimal Wristwatch",category:"Style",price:1899,old:2399,emoji:"⌚",bg:"#e2e0d6",tag:""},
  {id:8,name:"Coffee Set",category:"Home",price:1199,old:null,emoji:"☕",bg:"#e7d9c7",tag:""}
];
let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("urbancart-cart") || "{}");
const $ = (s) => document.querySelector(s);
const money = (n) => "₹" + n.toLocaleString("en-IN");

function renderProducts(){
  const term = $("#searchInput").value.trim().toLowerCase();
  let list = products.filter(p => (activeCategory === "All" || p.category === activeCategory) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
  const sort = $("#sortSelect").value;
  if(sort === "low") list.sort((a,b)=>a.price-b.price);
  if(sort === "high") list.sort((a,b)=>b.price-a.price);
  $("#productGrid").innerHTML = list.length ? list.map(p => `
    <article class="product-card">
      <div class="product-visual" style="background:${p.bg}">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        <span class="emoji" aria-hidden="true">${p.emoji}</span>
        <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>
      </div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><span class="product-price">${money(p.price)} ${p.old ? `<del>${money(p.old)}</del>` : ""}</span></div>
    </article>`).join("") : `<div class="empty-state">No products found. Try another search.</div>`;
}
function saveCart(){localStorage.setItem("urbancart-cart",JSON.stringify(cart));renderCart();}
function cartQuantity(){return Object.values(cart).reduce((sum,n)=>sum+n,0);}
function renderCart(){
  const count=cartQuantity(); $("#cartCount").textContent=count; $("#drawerCount").textContent=`(${count})`;
  const entries=Object.entries(cart).filter(([,qty])=>qty>0);
  $("#cartItems").innerHTML=entries.length?entries.map(([id,qty])=>{
    const p=products.find(x=>x.id===Number(id));
    return `<div class="cart-row"><div class="cart-thumb">${p.emoji}</div><div><h4>${p.name}</h4><small>${money(p.price)} each</small><div class="qty-controls"><button data-qty="${id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-qty="${id}" data-change="1" aria-label="Increase quantity">+</button></div></div><strong>${money(p.price*qty)}</strong></div>`;
  }).join(""):`<div class="empty-state">Your cart is waiting for a good find. ✳</div>`;
  const total=entries.reduce((sum,[id,qty])=>sum+products.find(p=>p.id===Number(id)).price*qty,0);
  $("#subtotal").textContent=money(total);
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false"); }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true"); }
let toastTimer;
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1800);}

$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;saveCart();toast("Added to your cart ✳");});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=b.dataset.qty;cart[id]=(cart[id]||0)+Number(b.dataset.change);if(cart[id]<=0)delete cart[id];saveCart();});
$("#searchInput").addEventListener("input",renderProducts);
$("#sortSelect").addEventListener("change",renderProducts);
$("#cartToggle").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeCart);
$("#overlay").addEventListener("click",closeCart);
$("#searchToggle").addEventListener("click",()=>{$("#searchInput").focus();$("#shop").scrollIntoView({behavior:"smooth"});});
$("#checkoutButton").addEventListener("click",()=>toast(cartQuantity()?"Demo only — checkout is not enabled.":"Your cart is empty."));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
renderProducts();renderCart();
