(() => {
 const products = window.GLOWE_PRODUCTS || [];
 const $ = s => document.querySelector(s);
 const money = n => "₹" + Number(n).toLocaleString("en-IN");
 let cart = JSON.parse(localStorage.getItem("glowe-cart") || "[]");
 let wishlist = JSON.parse(localStorage.getItem("glowe-wishlist") || "[]");
 let category = "All";
 const grid = $("#productGrid"), overlay = $("#overlay"), toast = $("#toast");
 const save = () => { localStorage.setItem("glowe-cart",JSON.stringify(cart)); localStorage.setItem("glowe-wishlist",JSON.stringify(wishlist)); };
 function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2300);}
 function renderProducts(){
  let list = products.filter(p => (category==="All"||p.category===category) && (p.name+" "+p.desc+" "+p.category).toLowerCase().includes($("#productSearch").value.toLowerCase()));
  const sort=$("#sortProducts").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
  grid.innerHTML = list.length ? list.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}"><span class="product-tag">${p.tag}</span><button class="wish-btn ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category} · ${p.size}</span><h3>${p.name}</h3><p class="product-description">${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">Add to bag +</button></div></div></article>`).join("") : '<p class="empty-state">No products found. Try another search.</p>';
 }
 function counts(){ $("#cartCount").textContent=cart.reduce((n,i)=>n+i.qty,0);$("#wishCount").textContent=wishlist.length;$("#bagHeadingCount").textContent=`(${cart.reduce((n,i)=>n+i.qty,0)})`; }
 function renderCart(){
  const holder=$("#cartItems");counts();
  if(!cart.length){holder.innerHTML='<p class="empty-state">Your bag is waiting for something lovely.</p>';}else{
   holder.innerHTML=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)} · ${p.size}</p><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${p.id}">Remove</button></div>`}).join("");
  }
  $("#cartSubtotal").textContent=money(cart.reduce((n,i)=>n+products.find(p=>p.id===i.id).price*i.qty,0));
 }
 function renderWishlist(){
  const holder=$("#wishlistItems");counts();const items=products.filter(p=>wishlist.includes(p.id));
  holder.innerHTML=items.length?items.map(p=>`<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><button class="add-btn" data-add="${p.id}">Add to bag +</button></div><button class="remove-item" data-wish="${p.id}">Remove</button></div>`).join(""):'<p class="empty-state">Save the pieces you love.</p>';
 }
 function openPanel(id){closePanels();$("#"+id).classList.add("open");overlay.classList.add("show");}
 function openModal(id){closePanels();$("#"+id).classList.add("open");overlay.classList.add("show");}
 function closePanels(){document.querySelectorAll(".side-panel,.modal").forEach(x=>x.classList.remove("open"));overlay.classList.remove("show");}
 grid.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add){const id=Number(add.dataset.add),found=cart.find(i=>i.id===id);found?found.qty++:cart.push({id,qty:1});save();renderCart();notify("Added to your bag.");}
  const wish=e.target.closest("[data-wish]");if(wish){const id=Number(wish.dataset.wish);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();renderWishlist();notify(wishlist.includes(id)?"Saved to wishlist.":"Removed from wishlist.");}
 });
 $("#cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]");const r=e.target.closest("[data-remove]");if(q){const item=cart.find(i=>i.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.delta);if(item.qty<1)cart=cart.filter(i=>i!==item);}if(r)cart=cart.filter(i=>i.id!==Number(r.dataset.remove));save();renderCart();});
 $("#wishlistItems").addEventListener("click",e=>{const w=e.target.closest("[data-wish]");const a=e.target.closest("[data-add]");if(w){wishlist=wishlist.filter(x=>x!==Number(w.dataset.wish));save();renderWishlist();renderProducts();}if(a){const id=Number(a.dataset.add),found=cart.find(i=>i.id===id);found?found.qty++:cart.push({id,qty:1});save();renderCart();notify("Added to your bag.");}});
 $("#categoryTabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
 $("#productSearch").addEventListener("input",renderProducts);$("#sortProducts").addEventListener("change",renderProducts);
 $("#cartToggle").addEventListener("click",()=>{renderCart();openPanel("cartPanel")});$("#wishlistToggle").addEventListener("click",()=>{renderWishlist();openPanel("wishlistPanel")});
 $("#searchToggle").addEventListener("click",()=>{$("#productSearch").focus();$("#shop").scrollIntoView({behavior:"smooth"});});
 overlay.addEventListener("click",closePanels);document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closePanels));
 $("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),is=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(is));});
 $("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}));
 $("#openQuiz").addEventListener("click",()=>openModal("quizModal"));
 $("#generateRoutine").addEventListener("click",()=>{
  const type=$("#skinType").value,goal=$("#skinGoal").value;
  let note=type.includes("dry")?"Choose a gentle cleanser and a moisturizer that feels comfortable; consider a hydrating layer if desired.":type.includes("oily")?"Choose a gentle cleanser and a lightweight moisturizer; avoid over-cleansing.":type.includes("sensitive")?"Keep the routine simple, introduce one product at a time and patch test first.":"Start with a gentle cleanser and a comfortable moisturizer.";
  if(goal.includes("tone"))note+=" If you use an active serum, introduce it gradually and use broad-spectrum sunscreen during the day.";
  $("#quizContent").hidden=true;$("#quizResult").hidden=false;$("#quizResult").innerHTML=`<h3>Your simple routine guide</h3><p><b>Your preference:</b> ${type}</p><p><b>Your focus:</b> ${goal}</p><h4>Morning</h4><ol><li>Gentle cleanse (or rinse if that suits your skin).</li><li>Optional hydrating or treatment step.</li><li>Moisturizer.</li><li>Broad-spectrum SPF 30+ sunscreen; reapply as directed on the label.</li></ol><h4>Evening</h4><ol><li>Gentle cleanse.</li><li>Optional treatment, introduced gradually.</li><li>Moisturizer.</li></ol><p>${note}</p><button class="btn btn-dark full" id="resetQuiz">Start again</button>`;$("#resetQuiz").addEventListener("click",()=>{$("#quizContent").hidden=false;$("#quizResult").hidden=true;});
 });
 $("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){notify("Your bag is empty.");return;}openModal("checkoutModal");});
 $("#placeDemoOrder").addEventListener("click",()=>{const name=$("#checkoutName").value.trim(),email=$("#checkoutEmail").value.trim();if(!name||!email||!email.includes("@")){notify("Please enter a name and valid email.");return;}cart=[];save();renderCart();closePanels();$("#checkoutName").value="";$("#checkoutEmail").value="";notify("Demo order complete. Thank you, "+name+"!");});
 $("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();notify("Thanks for joining the Glow Letter!");e.target.reset();});
 renderProducts();renderCart();renderWishlist();
})();
