
const $=id=>document.getElementById(id);
function show(text){const box=$("result");box.textContent=text;box.classList.add("show")}
function dateVal(id){const v=$(id).value;if(!v)throw new Error("Please select all required dates.");return new Date(v+"T12:00:00")}
function daysCalc(a,b){return Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/86400000)}
function run(){
 try{
 const tool=document.body.dataset.tool;
 if(tool==="add-date"){let d=dateVal("baseDate"),n=Number($("amount").value),unit=$("unit").value;if(!Number.isFinite(n))throw Error("Enter a valid number.");if(unit==="days")d.setDate(d.getDate()+n);if(unit==="weeks")d.setDate(d.getDate()+n*7);if(unit==="months")d.setMonth(d.getMonth()+n);if(unit==="years")d.setFullYear(d.getFullYear()+n);show("Result: "+d.toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}));}
 else if(tool==="days-between"){let a=dateVal("start"),b=dateVal("end"),days=daysCalc(a,b);if(days<0)days=-days;let incl=$("includeEnd").checked?days+1:days;show(`${incl.toLocaleString()} ${incl===1?"day":"days"}${$("includeEnd").checked?" (including the end date)":""}. That is ${Math.floor(incl/7)} weeks and ${incl%7} days.`);}
 else if(tool==="business-days"){let a=dateVal("start"),b=dateVal("end");if(a>b)[a,b]=[b,a];let count=0;for(let d=new Date(a);d<=b;d.setDate(d.getDate()+1)){let day=d.getDay();if(day!==0&&day!==6)count++;}if(!$("includeStart").checked&&count>0&&a.getDay()!==0&&a.getDay()!==6)count--;show(`${count.toLocaleString()} weekdays between the selected dates. Weekends are excluded; public holidays are not included.`);}
 else if(tool==="duration"){let sh=Number($("startHour").value),sm=Number($("startMin").value),eh=Number($("endHour").value),em=Number($("endMin").value);if([sh,sm,eh,em].some(x=>!Number.isFinite(x)||x<0))throw Error("Enter valid times.");let mins=eh*60+em-(sh*60+sm);if(mins<0||$("overnight").checked)mins+=1440;let h=Math.floor(mins/60),m=mins%60;show(`${h} hours and ${m} minutes (${mins} total minutes; ${(mins/60).toFixed(2)} decimal hours).`);}
 else if(tool==="age"){let birth=dateVal("birth"),today=dateVal("asOf");if(birth>today)throw Error("Birth date must not be after the calculation date.");let y=today.getFullYear()-birth.getFullYear(),m=today.getMonth()-birth.getMonth(),d=today.getDate()-birth.getDate();if(d<0){m--;d+=new Date(today.getFullYear(),today.getMonth(),0).getDate()}if(m<0){y--;m+=12}let total=daysCalc(birth,today);show(`Age: ${y} years, ${m} months, and ${d} days. Total elapsed: ${total.toLocaleString()} days.`);}
 else if(tool==="weekday"){let d=dateVal("date");show("The selected date falls on a "+d.toLocaleDateString("en-US",{weekday:"long"})+".");}
 }catch(e){show(e.message||"Please check your inputs.");}
}
document.addEventListener("DOMContentLoaded",()=>{const btn=$("calculate");if(btn)btn.addEventListener("click",run);const today=new Date(),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;document.querySelectorAll('[data-today="true"]').forEach(el=>el.value=iso(today));});
