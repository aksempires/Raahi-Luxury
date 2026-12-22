import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";
const defaults = {
  settings:{heroText:"Exceptional cars. Thoughtful service. Journeys designed around you.",aboutText:"At Raahi, every detail matters. From the car that arrives to the care behind the wheel, we make every journey feel effortless, personal and memorable.",whatsapp:"919876543210",logo:"assets/raahi-logo.png"},
  services:[
    {title:"City Chauffeur",icon:"✦",description:"A seamless city ride with comfort, privacy and a professional touch."},
    {title:"Airport Transfers",icon:"✈",description:"On-time pickups and smooth drop-offs, with your travel stress left behind."},
    {title:"Outstation Journeys",icon:"↗",description:"Take the long way in comfort. Thoughtful travel for every destination."},
    {title:"Weddings & Events",icon:"◇",description:"Make your special day even more memorable with elegant arrivals."},
    {title:"Corporate Travel",icon:"▤",description:"Reliable premium mobility for meetings, guests and business travel."},
    {title:"Custom Experiences",icon:"♡",description:"A ride shaped around your plans, preferences and occasion."}
  ],
  cars:[
    {name:"Executive Sedan",image:"",description:"Refined comfort for city and business journeys.",rate:"₹2,499",unit:"starting / trip",features:"3 passengers · AC"},
    {name:"Premium SUV",image:"",description:"Room to relax, with a confident and elevated ride.",rate:"₹3,999",unit:"starting / trip",features:"6 passengers · AC"},
    {name:"Luxury Collection",image:"",description:"A statement arrival for your most special occasions.",rate:"₹6,999",unit:"starting / trip",features:"Premium class · AC"}
  ]
};
async function loadData(){
  try{const local=JSON.parse(localStorage.getItem("raahi_public_data")||"null");if(local)return local;}catch{}
  if(isFirebaseConfigured){try{const {initializeApp}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");const {getFirestore,doc,getDoc}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");const app=initializeApp(firebaseConfig);const snap=await getDoc(doc(getFirestore(app),"site","content"));if(snap.exists())return snap.data();}catch(e){console.warn("Firebase content unavailable; using starter content.",e);}}
  return defaults;
}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const data=await loadData();
document.getElementById("heroText").textContent=data.settings?.heroText||defaults.settings.heroText;
document.getElementById("aboutText").textContent=data.settings?.aboutText||defaults.settings.aboutText;
document.querySelector(".brand img").src=data.settings?.logo||defaults.settings.logo;
document.querySelector(".footer-brand img").src=data.settings?.logo||defaults.settings.logo;
document.getElementById("serviceGrid").innerHTML=(data.services||[]).map(s=>`<article class="service-card"><div class="service-icon">${esc(s.icon||"✦")}</div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></article>`).join("");
document.getElementById("fleetGrid").innerHTML=(data.cars||[]).map(c=>`<article class="car-card"><div class="car-image">${c.image?`<img src="${esc(c.image)}" alt="${esc(c.name)}">`:`<div class="placeholder">✧</div>`}</div><div class="car-info"><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p><div class="car-meta"><span>${esc(c.features||"Premium comfort")}</span><span class="car-price">${esc(c.rate)}</span></div><div class="car-meta"><span></span><span>${esc(c.unit||"starting rate")}</span></div></div></article>`).join("");
const wa=data.settings?.whatsapp||"919876543210";
document.getElementById("contactWhatsApp").href=`https://wa.me/${wa}`;
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const msg=`Hello Raahi! I'd like to request a booking.%0AName: ${encodeURIComponent(f.get("name"))}%0APhone: ${encodeURIComponent(f.get("phone"))}%0AJourney: ${encodeURIComponent(f.get("journey"))}%0ARoute: ${encodeURIComponent(f.get("route"))}%0ADate: ${encodeURIComponent(f.get("date")||"Not decided")}`;window.open(`https://wa.me/${wa}?text=${msg}`,"_blank");});
