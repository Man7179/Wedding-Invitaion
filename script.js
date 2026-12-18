"use strict";
const cfg = window.INVITATION;
const $ = id => document.getElementById(id);
const applyText = (id, value) => { $(id).textContent = value || ""; };
document.title = cfg.bride + " & " + cfg.groom + " | Wedding Invitation";
document.querySelectorAll("[data-bride]").forEach(el => el.textContent = cfg.bride);
document.querySelectorAll("[data-groom]").forEach(el => el.textContent = cfg.groom);
applyText("blessing", cfg.blessing);
applyText("family", cfg.family);
applyText("invitation-message", cfg.invitation);
applyText("venue-name", cfg.venue);
applyText("venue-address", cfg.address);
applyText("closing-message", cfg.closing);
const wedding = new Date(cfg.weddingStart), weddingEnd = new Date(cfg.weddingEnd);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const format = (date, opts) => new Intl.DateTimeFormat("en-IN", { timeZone: cfg.timezone, ...opts }).format(date);
const dateLabel = date => format(date, { day: "numeric", month: "long", year: "numeric" });
const timeLabel = date => format(date, { hour: "numeric", minute: "2-digit", hour12: true });
if (Number.isFinite(wedding.getTime())) {
  applyText("day-number", format(wedding,{day:"numeric"}));
  applyText("month-year", format(wedding,{month:"long",year:"numeric"}));
  applyText("day-time", format(wedding,{weekday:"long"}) + " · " + timeLabel(wedding) + " IST");
}
function updateCountdown(){
  if (!Number.isFinite(wedding.getTime())) {
    applyText("countdown-title","Wedding date to be announced");
    $("countdown").hidden = true;
    return;
  }
  let left = Math.max(0, Math.floor((wedding.getTime()-Date.now())/1000));
  if (!left) applyText("countdown-title","The special day is here!");
  const values = [Math.floor(left/86400), Math.floor(left/3600)%24, Math.floor(left/60)%60, left%60];
  ["days","hours","minutes","seconds"].forEach((key,i)=>applyText(key,String(values[i]).padStart(2,"0")));
}
updateCountdown();
setInterval(updateCountdown,1000);
function utc(date){return date.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");}
function calendarText(s){return String(s||"").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");}
const calendarTitle=cfg.bride+" & "+cfg.groom+" — Wedding";
function calendarReady(){ return Number.isFinite(wedding.getTime()) && Number.isFinite(weddingEnd.getTime()) && weddingEnd > wedding; }
if(calendarReady()){
  $("google-calendar").href="https://calendar.google.com/calendar/render?"+new URLSearchParams({
    action:"TEMPLATE",text:calendarTitle,dates:utc(wedding)+"/"+utc(weddingEnd),
    location:[cfg.venue,cfg.address].filter(Boolean).join(", "),details:cfg.invitation,ctz:cfg.timezone
  });
  $("save-calendar").addEventListener("click",()=>{
    const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Divine Wedding Invitation//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
      "UID:"+utc(wedding)+"-wedding@invitation.local","DTSTAMP:"+utc(new Date()),"DTSTART:"+utc(wedding),"DTEND:"+utc(weddingEnd),
      "SUMMARY:"+calendarText(calendarTitle),"LOCATION:"+calendarText([cfg.venue,cfg.address].filter(Boolean).join(", ")),
      "DESCRIPTION:"+calendarText(cfg.invitation),"END:VEVENT","END:VCALENDAR",""];
    const url=URL.createObjectURL(new Blob([lines.join("\r\n")],{type:"text/calendar;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="wedding-invitation.ics";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
}else{ $("save-calendar").hidden=true;$("google-calendar").hidden=true; }
function validMap(url){ try{const parsed=new URL(url);return ["https:","http:"].includes(parsed.protocol)?parsed.href:null;}catch{return null;} }
function appendText(parent,tag,text,className){const el=document.createElement(tag);if(className)el.className=className;el.textContent=text;parent.append(el);return el}
const venueMap=validMap(cfg.mapsUrl);
if(venueMap){$("venue-map").href=venueMap;$("venue-map").hidden=false}
for(const event of cfg.events||[]){
  const article=document.createElement("article");article.className="event";
  const symbol=appendText(article,"div",event.symbol||"✦","event-symbol");symbol.setAttribute("aria-hidden","true");
  const content=document.createElement("div");article.append(content);
  appendText(content,"h3",event.name);
  const start=new Date(event.start),end=new Date(event.end);
  if(Number.isFinite(start.getTime()))appendText(content,"p",dateLabel(start)+" · "+timeLabel(start)+(Number.isFinite(end.getTime())?" – "+timeLabel(end):"")+" IST","event-time");
  if(event.venue)appendText(content,"p",event.venue);
  if(event.address)appendText(content,"p",event.address);
  const url=validMap(event.mapsUrl);
  if(url){const a=appendText(content,"a","Get directions ↗","button outline");a.href=url;a.target="_blank";a.rel="noopener noreferrer"}
  $("event-list").append(article);
}
const cover=$("cover"), video=$("intro-video"), main=$("invitation"), audio=$("music");
video.src=cfg.media.intro;video.poster=cfg.media.start;audio.src=cfg.media.music;
let opened=false,playing=false,timeout=null;
document.body.style.overflow="hidden";
function reveal(){
  if(opened)return;
  opened=true;playing=false;clearTimeout(timeout);video.pause();
  main.hidden=false;cover.classList.add("leaving");cover.inert=true;
  document.body.style.overflow="";$("music-toggle").hidden=false;
  window.scrollTo({top:0,behavior:"instant"});
  setTimeout(()=>{if(opened){cover.hidden=true;cover.classList.remove("leaving");main.querySelector("h1").setAttribute("tabindex","-1");main.querySelector("h1").focus({preventScroll:true})}},reduced?0:600);
}
async function openInvitation(){
  if(playing||opened)return;
  if(reduced){reveal();return;}
  playing=true;cover.classList.add("running");$("skip-intro").hidden=false;$("intro-status").textContent="Playing the opening animation";
  timeout=setTimeout(reveal,10000);
  try{video.currentTime=0;await video.play();}catch{reveal()}
}
$("open-invite").addEventListener("click",openInvitation);$("skip-intro").addEventListener("click",reveal);
video.addEventListener("ended",reveal);
video.addEventListener("error",()=>{if(playing)reveal()});
$("replay").addEventListener("click",()=>{
  opened=false;playing=false;main.hidden=true;cover.hidden=false;cover.inert=false;cover.classList.remove("running","leaving");$("skip-intro").hidden=true;
  $("music-toggle").hidden=true;document.body.style.overflow="hidden";
  video.pause();try{video.currentTime=0}catch{}window.scrollTo({top:0,behavior:"instant"});
  $("open-invite").focus();
});
function musicState(){
  const on=!audio.paused;
  $("music-toggle").setAttribute("aria-pressed",String(on));
  $("music-toggle").setAttribute("aria-label",on?"Pause background music":"Play background music");
  applyText("music-label",on?"On":"Off");
}
$("music-toggle").addEventListener("click",async()=>{
  if(audio.paused){try{await audio.play()}catch{applyText("music-label","Off")}}else audio.pause();musicState()
});
audio.addEventListener("play",musicState);audio.addEventListener("pause",musicState);
$("share").addEventListener("click",async()=>{
  const message={title:calendarTitle,text:"You're invited to our wedding!",url:location.href};
  try{
    if(navigator.share){await navigator.share(message);return}
    if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(message.url);applyText("share-status","Invitation link copied.");return}
    const text=document.createElement("textarea");text.value=message.url;text.setAttribute("readonly","");text.style.position="fixed";text.style.opacity="0";document.body.append(text);text.select();
    const copied=document.execCommand("copy");text.remove();if(!copied)throw Error("Clipboard unavailable");applyText("share-status","Invitation link copied.");
  }catch(err){if(err.name!=="AbortError")applyText("share-status","Copy the invitation URL from your browser to share it.")}
});
if(!reduced && "IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.14});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el))}
