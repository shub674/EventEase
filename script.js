
const STORAGE_KEY = "eventease_events_v1";
const REG_KEY = "eventease_registrations_v1";
const NOTIFY_KEY = "eventease_notifications_v1";

const today = new Date();
const dateOffset = (days) => { const d = new Date(); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10); };
const starterEvents = [
  {id:"ev1",name:"Campus Tech Fest 2026",category:"Technology",date:dateOffset(12),location:"University Auditorium",capacity:250,status:"Upcoming",description:"A day of innovation, coding challenges, workshops and project showcases."},
  {id:"ev2",name:"Career & Learning Workshop",category:"Education",date:dateOffset(20),location:"Seminar Hall 2",capacity:120,status:"Upcoming",description:"Learn practical skills and get career guidance from experienced speakers."},
  {id:"ev3",name:"Community Music Evening",category:"Music",date:dateOffset(-8),location:"Open Air Theatre",capacity:180,status:"Completed",description:"An evening of performances and campus community activities."}
];
let events = load(STORAGE_KEY, starterEvents);
let registrations = load(REG_KEY, [
  {id:"r1",eventId:"ev1",name:"Aarav Sharma",email:"aarav@example.com",status:"Pending",created:dateOffset(0)},
  {id:"r2",eventId:"ev2",name:"Meera Singh",email:"meera@example.com",status:"Approved",created:dateOffset(-1)}
]);
let notifications = load(NOTIFY_KEY, [
  {title:"Welcome to EventEase",message:"Your event workspace is ready.",date:Date.now()},
  {title:"Registration received",message:"A new attendee request is waiting for review.",date:Date.now()-3600000}
]);

function load(key, fallback) {
  try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) : fallback; }
  catch { return fallback; }
}
function saveAll() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  localStorage.setItem(REG_KEY, JSON.stringify(registrations));
  localStorage.setItem(NOTIFY_KEY, JSON.stringify(notifications));
}
function escapeHTML(value="") {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function addNotification(title, message) {
  notifications.unshift({title,message,date:Date.now()});
  notifications = notifications.slice(0,8);
  saveAll();
}
function showToast(message) {
  const toast=document.getElementById("toast");
  toast.textContent=message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600);
}
function formatDate(value) {
  if(!value) return "Date not set";
  return new Date(value+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}
function updateDashboard() {
  const upcoming=events.filter(e=>e.status==="Upcoming" && e.date>=dateOffset(0)).length;
  const pending=registrations.filter(r=>r.status==="Pending").length;
  const capacity=events.reduce((sum,e)=>sum+Number(e.capacity||0),0);
  const approved=registrations.filter(r=>r.status==="Approved").length;
  const rate=capacity ? Math.min(100,Math.round(approved/capacity*100)) : 0;
  document.getElementById("totalEvents").textContent=events.length;
  document.getElementById("upcomingEvents").textContent=upcoming;
  document.getElementById("totalRegistrations").textContent=registrations.length;
  document.getElementById("pendingRequests").textContent=pending;
  document.getElementById("registrationRate").textContent=rate+"%";
  document.getElementById("registrationProgress").style.width=rate+"%";
  renderNotifications(); renderRegistrations();
}
function renderEvents() {
  const query=document.getElementById("searchInput").value.trim().toLowerCase();
  const category=document.getElementById("categoryFilter").value;
  const status=document.getElementById("statusFilter").value;
  const filtered=events.filter(e=>(!query || (e.name+" "+e.location+" "+e.description).toLowerCase().includes(query)) && (!category||e.category===category) && (!status||e.status===status));
  const list=document.getElementById("eventList");
  document.getElementById("emptyState").hidden=filtered.length>0;
  list.innerHTML=filtered.map(e=>{
    const count=registrations.filter(r=>r.eventId===e.id && r.status!=="Rejected").length;
    return `<article class="event-card">
      <div><div class="event-title-row"><span class="event-title">${escapeHTML(e.name)}</span><span class="category-tag">${escapeHTML(e.category)}</span><span class="status ${e.status.toLowerCase()}">${escapeHTML(e.status)}</span></div>
      <p class="event-meta">▦ ${formatDate(e.date)} &nbsp; · &nbsp; ⌖ ${escapeHTML(e.location)} &nbsp; · &nbsp; ♧ ${count}/${e.capacity} registered</p>
      <p class="event-description">${escapeHTML(e.description||"No description provided.")}</p></div>
      <div class="event-actions">
        <button class="small-btn" data-action="register" data-id="${e.id}">Register</button>
        <button class="small-btn" data-action="edit" data-id="${e.id}">Edit</button>
        <button class="small-btn danger" data-action="delete" data-id="${e.id}">Delete</button>
      </div></article>`;
  }).join("");
}
function renderNotifications() {
  const list=document.getElementById("notificationList");
  list.innerHTML=notifications.slice(0,5).map(n=>`<div class="notification"><span class="notification-dot"></span><div><strong>${escapeHTML(n.title)}</strong>${escapeHTML(n.message)}</div></div>`).join("") || '<p class="muted">No notifications yet.</p>';
}
function renderRegistrations() {
  const body=document.getElementById("registrationRows");
  document.getElementById("noRegistrations").hidden=registrations.length>0;
  body.innerHTML=registrations.map(r=>{
    const event=events.find(e=>e.id===r.eventId);
    return `<tr><td><strong>${escapeHTML(r.name)}</strong><br><span class="muted">${escapeHTML(r.email)}</span></td><td>${escapeHTML(event?.name||"Event removed")}</td><td>${formatDate(r.created)}</td><td><span class="status ${r.status.toLowerCase()}">${r.status}</span></td><td>${r.status==="Pending"?`<button class="small-btn" data-reg-action="Approved" data-id="${r.id}">Approve</button><button class="small-btn danger" data-reg-action="Rejected" data-id="${r.id}">Reject</button>`:"—"}</td></tr>`;
  }).join("");
}
function refresh() { saveAll(); renderEvents(); updateDashboard(); }

const eventDialog=document.getElementById("eventDialog");
const eventForm=document.getElementById("eventForm");
function openEventDialog(event=null) {
  eventForm.reset();
  document.getElementById("eventId").value=event?.id||"";
  document.getElementById("dialogTitle").textContent=event?"Edit event":"Create an event";
  document.getElementById("eventName").value=event?.name||"";
  document.getElementById("eventCategory").value=event?.category||"";
  document.getElementById("eventDate").value=event?.date||dateOffset(1);
  document.getElementById("eventLocation").value=event?.location||"";
  document.getElementById("eventCapacity").value=event?.capacity||100;
  document.getElementById("eventStatus").value=event?.status||"Upcoming";
  document.getElementById("eventDescription").value=event?.description||"";
  eventDialog.showModal();
}
document.getElementById("addEventBtn").addEventListener("click",()=>openEventDialog());
document.getElementById("closeDialog").addEventListener("click",()=>eventDialog.close());
document.getElementById("cancelDialog").addEventListener("click",()=>eventDialog.close());
eventForm.addEventListener("submit",e=>{
  e.preventDefault();
  const id=document.getElementById("eventId").value;
  const data={id:id||"ev"+Date.now(),name:document.getElementById("eventName").value.trim(),category:document.getElementById("eventCategory").value,date:document.getElementById("eventDate").value,location:document.getElementById("eventLocation").value.trim(),capacity:Number(document.getElementById("eventCapacity").value),status:document.getElementById("eventStatus").value,description:document.getElementById("eventDescription").value.trim()};
  if(data.date<dateOffset(0) && data.status==="Upcoming"){showToast("Please choose today or a future date for an upcoming event.");return;}
  if(!data.name||!data.category||!data.location||data.capacity<1){showToast("Please complete all required fields.");return;}
  const index=events.findIndex(ev=>ev.id===id);
  if(index>=0){events[index]=data;addNotification("Event updated",data.name+" details were changed.");showToast("Event updated successfully.");}
  else{events.unshift(data);addNotification("New event created",data.name+" has been added.");showToast("Event created successfully.");}
  eventDialog.close();refresh();
});

document.getElementById("eventList").addEventListener("click",e=>{
  const button=e.target.closest("button[data-action]"); if(!button)return;
  const event=events.find(ev=>ev.id===button.dataset.id); if(!event)return;
  if(button.dataset.action==="edit") openEventDialog(event);
  if(button.dataset.action==="delete"){
    if(confirm(`Delete "${event.name}"? Its registration records will also be removed.`)){
      events=events.filter(ev=>ev.id!==event.id); registrations=registrations.filter(r=>r.eventId!==event.id);
      addNotification("Event deleted",event.name+" was removed from the workspace.");refresh();showToast("Event deleted.");
    }
  }
  if(button.dataset.action==="register"){
    if(event.status!=="Upcoming"){showToast("Registration is available for upcoming events only.");return;}
    if(registrations.filter(r=>r.eventId===event.id&&r.status!=="Rejected").length>=event.capacity){showToast("This event has reached its capacity.");return;}
    document.getElementById("registerEventId").value=event.id;
    document.getElementById("registerEventName").textContent=event.name+" · "+formatDate(event.date);
    document.getElementById("registerForm").reset();
    document.getElementById("registerEventId").value=event.id;
    document.getElementById("registerEventName").textContent=event.name+" · "+formatDate(event.date);
    document.getElementById("registerDialog").showModal();
  }
});
const registerDialog=document.getElementById("registerDialog");
document.getElementById("closeRegister").addEventListener("click",()=>registerDialog.close());
document.getElementById("cancelRegister").addEventListener("click",()=>registerDialog.close());
document.getElementById("registerForm").addEventListener("submit",e=>{
  e.preventDefault();
  const eventId=document.getElementById("registerEventId").value;
  const name=document.getElementById("attendeeName").value.trim();
  const email=document.getElementById("attendeeEmail").value.trim();
  if(!name||!email){showToast("Please enter your name and email.");return;}
  if(registrations.some(r=>r.eventId===eventId&&r.email.toLowerCase()===email.toLowerCase()&&r.status!=="Rejected")){showToast("This email is already registered for the event.");return;}
  registrations.unshift({id:"r"+Date.now(),eventId,name,email,status:"Pending",created:dateOffset(0)});
  const event=events.find(ev=>ev.id===eventId);
  addNotification("New registration request",name+" requested to join "+(event?.name||"an event")+".");
  registerDialog.close();refresh();showToast("Registration request submitted.");
});
document.getElementById("registrationRows").addEventListener("click",e=>{
  const button=e.target.closest("button[data-reg-action]");if(!button)return;
  const registration=registrations.find(r=>r.id===button.dataset.id);if(!registration)return;
  registration.status=button.dataset.regAction;
  const event=events.find(ev=>ev.id===registration.eventId);
  addNotification("Registration "+registration.status.toLowerCase(),registration.name+"'s request for "+(event?.name||"an event")+" was "+registration.status.toLowerCase()+".");
  refresh();showToast("Request "+registration.status.toLowerCase()+".");
});
["searchInput","categoryFilter","statusFilter"].forEach(id=>document.getElementById(id).addEventListener(id==="searchInput"?"input":"change",renderEvents));
document.getElementById("clearSearchBtn").addEventListener("click",()=>{
  document.getElementById("searchInput").value="";document.getElementById("categoryFilter").value="";document.getElementById("statusFilter").value="";renderEvents();
});
document.getElementById("roleSelect").addEventListener("change",e=>showToast("Demo role changed to "+e.target.value+"."));
refresh();
