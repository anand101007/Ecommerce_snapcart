// Central product catalog (online images via picsum.photos seeds & unsplash placeholders)
window.CATALOG = (function(){
  const p = id => `https://picsum.photos/seed/${id}/800/600`;

  const products = [
    { id:'n001', title:'Aero Runner', category:'Footwear', price:3499, rating:4.6, img:p('runner1'), desc:'Lightweight runner with neon sole.' },
    { id:'n002', title:'Pulse Headset', category:'Electronics', price:8999, rating:4.8, img:p('headset1'), desc:'Immersive noise-cancelling headset.' },
    { id:'n003', title:'Quantum Watch', category:'Electronics', price:7499, rating:4.5, img:p('watch1'), desc:'Smart watch with holographic face.' },
    { id:'n004', title:'Neo Jacket', category:'Apparel', price:6999, rating:4.3, img:p('jacket1'), desc:'Waterproof neon-trim jacket.' },
    { id:'n005', title:'Luma Lamp', category:'Home', price:1299, rating:4.1, img:p('lamp1'), desc:'Mood lamp with color cycles.' },
    { id:'n006', title:'Sound Tile Speaker', category:'Electronics', price:4999, rating:4.2, img:p('speaker1'), desc:'Portable tile speaker with bass.' },
    { id:'n007', title:'Grip Sneakers', category:'Footwear', price:2799, rating:4.4, img:p('sneaker2'), desc:'Everyday sneakers with grip.' },
    { id:'n008', title:'Carbon Backpack', category:'Accessories', price:2499, rating:4.0, img:p('bag1'), desc:'Slim anti-theft backpack.' },
    { id:'n009', title:'Nova Sunglasses', category:'Accessories', price:1599, rating:4.2, img:p('sung1'), desc:'Polarized neon frame shades.' },
    { id:'n010', title:'Pro Yoga Mat', category:'Sports', price:999, rating:4.3, img:p('yoga1'), desc:'Non-slip performance mat.' },
    { id:'n011', title:'Chef Pro Pan', category:'Home', price:2199, rating:4.6, img:p('pan1'), desc:'Non-stick ceramic pan 28cm.' },
    { id:'n012', title:'Edge Formal', category:'Footwear', price:4299, rating:4.1, img:p('shoes1'), desc:'Sleek formal leather shoes.' },
    { id:'n013', title:'Vibe Tee Pack', category:'Apparel', price:1199, rating:4.0, img:p('tee1'), desc:'Soft breathable tees.' },
    { id:'n014', title:'Frame Watch', category:'Accessories', price:2999, rating:4.4, img:p('watch2'), desc:'Minimal analog with neon tick.' },
    { id:'n015', title:'ChargePad', category:'Electronics', price:799, rating:3.9, img:p('charger1'), desc:'Fast wireless charge pad.' },
    { id:'n016', title:'Dumbbell Set', category:'Sports', price:3999, rating:4.2, img:p('dumb1'), desc:'Adjustable dumbbells 10kg.' },
    { id:'n017', title:'Kitchen Knife', category:'Home', price:3299, ratin
