import { useState, useEffect } from "react";

const INITIAL_APPOINTMENTS = [
  { id: 1, customer: "Priya Sharma", phone: "919876543210", service: "Haircut & Blow Dry", date: "2024-03-15", time: "10:00 AM", status: "confirmed", reminderSent: true, business: "Glamour Studio" },
  { id: 2, customer: "Rahul Mehta", phone: "919812345678", service: "Beard Trim", date: "2024-03-15", time: "11:30 AM", status: "confirmed", reminderSent: true, business: "Glamour Studio" },
  { id: 3, customer: "Sneha Patel", phone: "919898765432", service: "Facial", date: "2024-03-16", time: "2:00 PM", status: "pending", reminderSent: false, business: "Glamour Studio" },
  { id: 4, customer: "Amit Verma", phone: "919756432187", service: "Hair Color", date: "2024-03-16", time: "4:00 PM", status: "pending", reminderSent: false, business: "Glamour Studio" },
  { id: 5, customer: "Kavya Nair", phone: "919845123456", service: "Manicure", date: "2024-03-17", time: "11:00 AM", status: "cancelled", reminderSent: false, business: "Glamour Studio" },
  { id: 6, customer: "Deepak Singh", phone: "919867234567", service: "Haircut", date: "2024-03-18", time: "3:00 PM", status: "confirmed", reminderSent: false, business: "Glamour Studio" },
];
const INITIAL_CLIENTS = [
  { id: 1, name: "Glamour Studio", owner: "Sunita Arora", phone: "919911234567", plan: "Growth", since: "Jan 2024", appointments: 47, noShows: 2, saved: "₹4,200" },
  { id: 2, name: "Style Hub", owner: "Manish Kapoor", phone: "919922345678", plan: "Starter", since: "Feb 2024", appointments: 28, noShows: 1, saved: "₹1,800" },
  { id: 3, name: "Beauty Zone", owner: "Rekha Iyer", phone: "919933456789", plan: "Pro", since: "Jan 2024", appointments: 91, noShows: 3, saved: "₹9,600" },
];
const PLANS = [
  { name: "Starter", price: "₹499", reminders: "100 reminders/mo", color: "#3B82F6" },
  { name: "Growth",  price: "₹999", reminders: "500 reminders/mo", color: "#8B5CF6" },
  { name: "Pro",     price: "₹1,999", reminders: "Unlimited",      color: "#10B981" },
];
const SERVICES = ["Haircut","Beard Trim","Hair Color","Facial","Manicure","Pedicure","Waxing","Blow Dry","Massage","Consultation"];
const TIMES    = ["9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","1:00 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM"];

const C = {
  bg:"#F0F4F8", sidebar:"#FFFFFF", card:"#FFFFFF", border:"#E2E8F0",
  text:"#1E293B", sub:"#64748B", faint:"#94A3B8",
  accent:"#4F6EF7", accentBg:"#EEF2FF", accentBorder:"#C7D2FE",
  green:"#059669",  greenBg:"#ECFDF5",  greenBorder:"#A7F3D0",
  yellow:"#D97706", yellowBg:"#FFFBEB", yellowBorder:"#FDE68A",
  red:"#DC2626",    redBg:"#FEF2F2",    redBorder:"#FECACA",
  purple:"#7C3AED", purpleBg:"#F5F3FF", purpleBorder:"#DDD6FE",
};
const statusColor  = s => s==="confirmed"?C.green :s==="pending"?C.yellow :C.red;
const statusBg     = s => s==="confirmed"?C.greenBg:s==="pending"?C.yellowBg:C.redBg;
const statusBorder = s => s==="confirmed"?C.greenBorder:s==="pending"?C.yellowBorder:C.redBorder;
const today = new Date().toISOString().split("T")[0];

function Toast({ msg, onClose }) {
  useEffect(()=>{ const t=setTimeout(onClose,3000); return ()=>clearTimeout(t); },[]);
  return <div style={{ position:"fixed",bottom:24,right:24,zIndex:9999,padding:"12px 20px",borderRadius:10,background:C.green,color:"#fff",fontWeight:700,fontSize:14,fontFamily:"'Plus Jakarta Sans'",boxShadow:`0 8px 24px ${C.green}50`,animation:"slideUp 0.3s ease" }}>✅ {msg}</div>;
}
const Inp = ({ label, hint, ...p }) => (
  <div>
    {label && <div style={{ fontSize:12,fontWeight:600,color:C.sub,marginBottom:6 }}>{label}</div>}
    <input {...p} style={{ width:"100%",padding:"10px 13px",borderRadius:8,background:"#F8FAFC",border:`1.5px solid ${C.border}`,color:C.text,fontSize:14,fontFamily:"'Plus Jakarta Sans'",outline:"none",...p.style }} />
    {hint && <div style={{ fontSize:11,color:C.faint,marginTop:4 }}>{hint}</div>}
  </div>
);
const Sel = ({ label, children, ...p }) => (
  <div>
    {label && <div style={{ fontSize:12,fontWeight:600,color:C.sub,marginBottom:6 }}>{label}</div>}
    <select {...p} style={{ width:"100%",padding:"10px 13px",borderRadius:8,background:"#F8FAFC",border:`1.5px solid ${C.border}`,color:C.text,fontSize:14,fontFamily:"'Plus Jakarta Sans'",outline:"none" }}>{children}</select>
  </div>
);
const Card = ({ children, style }) => <div style={{ background:C.card,borderRadius:14,border:`1px solid ${C.border}`,padding:"22px 24px",boxShadow:"0 1px 4px rgba(0,0,0,0.04)",...style }}>{children}</div>;
const Badge = ({ status }) => <span style={{ fontSize:11,padding:"3px 10px",borderRadius:99,background:statusBg(status),color:statusColor(status),border:`1px solid ${statusBorder(status)}`,fontWeight:700 }}>{status.toUpperCase()}</span>;

export default function AppointBot() {
  const [screen,setScreen]           = useState("login");
  const [tab,setTab]                 = useState("dashboard");
  const [appts,setAppts]             = useState(INITIAL_APPOINTMENTS);
  const [clients,setClients]         = useState(INITIAL_CLIENTS);
  const [toast,setToast]             = useState(null);
  const [showAppt,setShowAppt]       = useState(false);
  const [showClient,setShowClient]   = useState(false);
  const [filter,setFilter]           = useState("all");
  const [lf,setLf]                   = useState({email:"",pass:""});
  const [na,setNa]                   = useState({customer:"",phone:"",service:SERVICES[0],date:today,time:TIMES[4],business:"Glamour Studio"});
  const [nc,setNc]                   = useState({name:"",owner:"",phone:"",plan:"Starter"});
  const [cfg,setCfg]                 = useState({aisensy:"",razorpay:"",biz:"Glamour Studio",r24:true,r2:true,auto:false});

  const msg  = m  => setToast(m);
  const send = id => { setAppts(p=>p.map(a=>a.id===id?{...a,reminderSent:true}:a)); msg("WhatsApp reminder sent! 💬"); };
  const addA = () => {
    if(!na.customer||!na.phone) return;
    setAppts(p=>[{...na,id:Date.now(),status:"pending",reminderSent:false},...p]);
    setShowAppt(false); setNa({customer:"",phone:"",service:SERVICES[0],date:today,time:TIMES[4],business:"Glamour Studio"});
    msg("Appointment added! Reminder scheduled.");
  };
  const addC = () => {
    if(!nc.name||!nc.phone) return;
    setClients(p=>[{...nc,id:Date.now(),since:"Mar 2024",appointments:0,noShows:0,saved:"₹0"},...p]);
    setShowClient(false); setNc({name:"",owner:"",phone:"",plan:"Starter"});
    msg("Client onboarded!");
  };
  const cancel  = id => { setAppts(p=>p.map(a=>a.id===id?{...a,status:"cancelled"}:a)); msg("Cancelled."); };
  const confirm = id => { setAppts(p=>p.map(a=>a.id===id?{...a,status:"confirmed"}:a)); msg("Confirmed!"); };

  const sent   = appts.filter(a=>a.reminderSent).length;
  const upcoming = appts.filter(a=>a.status!=="cancelled").length;
  const mrr    = clients.reduce((s,c)=>s+(c.plan==="Starter"?499:c.plan==="Growth"?999:1999),0);
  const list   = filter==="all"?appts:appts.filter(a=>a.status===filter);

  const FONT = <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />;
  const STYLE = <style>{`*{box-sizing:border-box}body{margin:0;background:${C.bg}}input,select{color-scheme:light}@keyframes slideUp{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#CBD5E1;border-radius:99px}`}</style>;

  /* LOGIN */
  if(screen==="login") return (
    <div style={{ minHeight:"100vh",background:"linear-gradient(135deg,#EEF2FF,#F0FDF4)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
      {FONT}{STYLE}
      <div style={{ width:400,padding:"44px 40px",borderRadius:20,background:"#fff",boxShadow:"0 20px 60px rgba(0,0,0,0.08)",border:`1px solid ${C.border}` }}>
        <div style={{ textAlign:"center",marginBottom:32 }}>
          <div style={{ width:56,height:56,borderRadius:14,background:`linear-gradient(135deg,${C.accent},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,margin:"0 auto 14px",boxShadow:`0 6px 20px ${C.accent}40` }}>📅</div>
          <div style={{ fontSize:24,fontWeight:800,color:C.text }}>AppointBot</div>
          <div style={{ fontSize:13,color:C.faint,marginTop:4 }}>WhatsApp Reminder Platform</div>
        </div>
        <div style={{ display:"flex",flexDirection:"column",gap:13,marginBottom:20 }}>
          <Inp label="Email" type="email" placeholder="you@business.com" value={lf.email} onChange={e=>setLf(p=>({...p,email:e.target.value}))} />
          <Inp label="Password" type="password" placeholder="••••••••" value={lf.pass} onChange={e=>setLf(p=>({...p,pass:e.target.value}))} />
        </div>
        <button onClick={()=>setScreen("app")} style={{ width:"100%",padding:"13px",borderRadius:10,background:`linear-gradient(135deg,${C.accent},${C.purple})`,border:"none",color:"#fff",fontWeight:800,fontSize:15,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer",boxShadow:`0 4px 14px ${C.accent}40` }}>
          Sign In →
        </button>
        <div style={{ textAlign:"center",marginTop:14,fontSize:12,color:C.faint }}>Any email + password works (demo)</div>
      </div>
    </div>
  );

  /* APP */
  return (
    <div style={{ minHeight:"100vh",background:C.bg,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",display:"flex" }}>
      {FONT}{STYLE}
      {toast && <Toast msg={toast} onClose={()=>setToast(null)} />}

      {/* SIDEBAR */}
      <div style={{ width:224,background:C.sidebar,borderRight:`1px solid ${C.border}`,padding:"18px 12px",display:"flex",flexDirection:"column",flexShrink:0,position:"sticky",top:0,height:"100vh",boxShadow:"2px 0 8px rgba(0,0,0,0.04)" }}>
        <div style={{ display:"flex",alignItems:"center",gap:9,padding:"4px 8px",marginBottom:24 }}>
          <div style={{ width:32,height:32,borderRadius:8,background:`linear-gradient(135deg,${C.accent},${C.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16 }}>📅</div>
          <div>
            <div style={{ fontWeight:800,fontSize:14,color:C.text }}>AppointBot</div>
            <div style={{ fontSize:10,color:C.faint }}>WhatsApp Reminders</div>
          </div>
        </div>
        {[
          {id:"dashboard",    icon:"🏠",label:"Dashboard"    },
          {id:"appointments", icon:"📅",label:"Appointments" },
          {id:"clients",      icon:"🏪",label:"My Clients"   },
          {id:"reminders",    icon:"💬",label:"Reminders"    },
          {id:"revenue",      icon:"💰",label:"Revenue"      },
          {id:"settings",     icon:"⚙️",label:"Settings"     },
        ].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ display:"flex",alignItems:"center",gap:9,padding:"9px 11px",borderRadius:9,marginBottom:2,background:tab===t.id?C.accentBg:"transparent",border:"none",color:tab===t.id?C.accent:C.sub,fontFamily:"'Plus Jakarta Sans'",fontWeight:tab===t.id?700:500,fontSize:13,cursor:"pointer",textAlign:"left",transition:"all 0.12s" }}>
            <span style={{ fontSize:16 }}>{t.icon}</span>{t.label}
          </button>
        ))}
        <div style={{ marginTop:"auto",padding:"13px 14px",borderRadius:11,background:C.accentBg,border:`1px solid ${C.accentBorder}` }}>
          <div style={{ fontSize:10,fontWeight:700,color:C.accent,marginBottom:2,letterSpacing:"0.5px" }}>MONTHLY REVENUE</div>
          <div style={{ fontSize:22,fontWeight:800,color:C.accent }}>₹{mrr.toLocaleString()}</div>
          <div style={{ fontSize:11,color:C.faint }}>{clients.length} active clients</div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex:1,overflowY:"auto",padding:"28px 32px" }}>

        {/* DASHBOARD */}
        {tab==="dashboard" && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <div style={{ marginBottom:22 }}>
              <h1 style={{ fontSize:26,fontWeight:800,margin:0,color:C.text }}>Good morning! 👋</h1>
              <p style={{ fontSize:14,color:C.faint,marginTop:4 }}>Here's your AppointBot overview for today.</p>
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
              {[
                {label:"Upcoming",         value:upcoming, icon:"📅",color:C.accent, bg:C.accentBg },
                {label:"Reminders Sent",   value:sent,     icon:"💬",color:C.green,  bg:C.greenBg  },
                {label:"No-Shows Stopped", value:appts.filter(a=>a.reminderSent&&a.status!=="cancelled").length, icon:"🛡️",color:C.purple,bg:C.purpleBg},
                {label:"Revenue Saved",    value:`₹${sent*800}`, icon:"💸",color:C.yellow,bg:C.yellowBg},
              ].map((s,i)=>(
                <Card key={i} style={{ padding:"16px 18px",background:s.bg,border:`1px solid ${C.border}` }}>
                  <div style={{ fontSize:20,marginBottom:8 }}>{s.icon}</div>
                  <div style={{ fontSize:24,fontWeight:800,color:s.color }}>{s.value}</div>
                  <div style={{ fontSize:12,color:C.sub,marginTop:2 }}>{s.label}</div>
                </Card>
              ))}
            </div>
            <Card style={{ marginBottom:14 }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
                <div style={{ fontWeight:700,fontSize:16,color:C.text }}>Today's Appointments</div>
                <button onClick={()=>setTab("appointments")} style={{ fontSize:13,color:C.accent,background:"none",border:"none",cursor:"pointer",fontWeight:600 }}>View all →</button>
              </div>
              {appts.slice(0,5).map((a,i)=>(
                <div key={a.id} style={{ display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<4?`1px solid ${C.border}`:"none" }}>
                  <div style={{ width:36,height:36,borderRadius:9,background:C.accentBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>
                    {a.service.includes("Hair")?"💇":a.service.includes("Facial")?"✨":a.service.includes("Beard")?"🪒":"💅"}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600,fontSize:14,color:C.text }}>{a.customer}</div>
                    <div style={{ fontSize:12,color:C.faint }}>{a.service} · {a.time}</div>
                  </div>
                  <Badge status={a.status} />
                  {!a.reminderSent&&a.status!=="cancelled"?(
                    <button onClick={()=>send(a.id)} style={{ fontSize:12,padding:"5px 11px",borderRadius:7,background:C.accentBg,border:`1px solid ${C.accentBorder}`,color:C.accent,cursor:"pointer",fontWeight:600 }}>Send 💬</button>
                  ):a.reminderSent?<span style={{ fontSize:12,color:C.green,fontWeight:600 }}>✓ Sent</span>:null}
                </div>
              ))}
            </Card>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12 }}>
              {[
                {icon:"➕",label:"Add Appointment",    color:C.accent, bg:C.accentBg,  action:()=>{setTab("appointments");setShowAppt(true);}},
                {icon:"🏪",label:"Add New Client",     color:C.green,  bg:C.greenBg,   action:()=>{setTab("clients");setShowClient(true);}},
                {icon:"📤",label:"Send All Reminders", color:C.purple, bg:C.purpleBg,  action:()=>{setAppts(p=>p.map(a=>a.status!=="cancelled"?{...a,reminderSent:true}:a));msg("All reminders sent!");}},
              ].map((q,i)=>(
                <button key={i} onClick={q.action} style={{ padding:"16px 18px",borderRadius:12,background:q.bg,border:`1px solid ${C.border}`,cursor:"pointer",textAlign:"left",transition:"all 0.15s" }}>
                  <div style={{ fontSize:22,marginBottom:7 }}>{q.icon}</div>
                  <div style={{ fontWeight:700,fontSize:13,color:q.color }}>{q.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* APPOINTMENTS */}
        {tab==="appointments" && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
              <div>
                <h1 style={{ fontSize:26,fontWeight:800,margin:0,color:C.text }}>Appointments</h1>
                <p style={{ fontSize:13,color:C.faint,margin:"4px 0 0" }}>{appts.length} total · {appts.filter(a=>!a.reminderSent&&a.status!=="cancelled").length} reminders pending</p>
              </div>
              <button onClick={()=>setShowAppt(true)} style={{ padding:"10px 20px",borderRadius:9,background:C.accent,border:"none",color:"#fff",fontWeight:700,fontSize:14,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer",boxShadow:`0 2px 10px ${C.accent}40` }}>
                + Add Appointment
              </button>
            </div>
            <div style={{ display:"flex",gap:7,marginBottom:16 }}>
              {["all","confirmed","pending","cancelled"].map(f=>(
                <button key={f} onClick={()=>setFilter(f)} style={{ padding:"6px 14px",borderRadius:8,background:filter===f?C.accentBg:"#fff",border:`1.5px solid ${filter===f?C.accent:C.border}`,color:filter===f?C.accent:C.sub,fontFamily:"'Plus Jakarta Sans'",fontWeight:600,fontSize:12,cursor:"pointer",textTransform:"capitalize" }}>
                  {f==="all"?`All (${appts.length})`:`${f} (${appts.filter(a=>a.status===f).length})`}
                </button>
              ))}
            </div>
            {showAppt&&(
              <Card style={{ marginBottom:18,border:`1.5px solid ${C.accentBorder}`,animation:"slideUp 0.3s ease" }}>
                <div style={{ fontWeight:700,fontSize:16,marginBottom:16,color:C.accent }}>+ New Appointment</div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:14 }}>
                  <Inp label="Customer Name" placeholder="Priya Sharma" value={na.customer} onChange={e=>setNa(p=>({...p,customer:e.target.value}))} />
                  <Inp label="WhatsApp Number" placeholder="91XXXXXXXXXX" value={na.phone} onChange={e=>setNa(p=>({...p,phone:e.target.value}))} />
                  <Inp label="Business Name" placeholder="Glamour Studio" value={na.business} onChange={e=>setNa(p=>({...p,business:e.target.value}))} />
                  <Sel label="Service" value={na.service} onChange={e=>setNa(p=>({...p,service:e.target.value}))}>{SERVICES.map(s=><option key={s}>{s}</option>)}</Sel>
                  <Inp label="Date" type="date" value={na.date} onChange={e=>setNa(p=>({...p,date:e.target.value}))} />
                  <Sel label="Time" value={na.time} onChange={e=>setNa(p=>({...p,time:e.target.value}))}>{TIMES.map(t=><option key={t}>{t}</option>)}</Sel>
                </div>
                <div style={{ display:"flex",gap:9 }}>
                  <button onClick={addA} style={{ padding:"10px 20px",borderRadius:9,background:C.accent,border:"none",color:"#fff",fontWeight:700,fontSize:14,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer" }}>Add & Schedule Reminder</button>
                  <button onClick={()=>setShowAppt(false)} style={{ padding:"10px 18px",borderRadius:9,background:"#F1F5F9",border:`1px solid ${C.border}`,color:C.sub,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer",fontWeight:600 }}>Cancel</button>
                </div>
              </Card>
            )}
            <Card style={{ padding:0,overflow:"hidden" }}>
              <div style={{ display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr 1fr 1fr 1.5fr",padding:"11px 20px",borderBottom:`1px solid ${C.border}`,background:"#F8FAFC" }}>
                {["Customer","Service","Date","Time","Status","Actions"].map(h=>(
                  <div key={h} style={{ fontSize:11,fontWeight:600,color:C.faint,textTransform:"uppercase",letterSpacing:"0.5px" }}>{h}</div>
                ))}
              </div>
              {list.map((a,i)=>(
                <div key={a.id} style={{ display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr 1fr 1fr 1.5fr",padding:"12px 20px",borderBottom:i<list.length-1?`1px solid ${C.border}`:"none",alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:600,fontSize:14,color:C.text }}>{a.customer}</div>
                    <div style={{ fontSize:11,color:C.faint }}>+{a.phone}</div>
                  </div>
                  <div style={{ fontSize:13,color:C.sub }}>{a.service}</div>
                  <div style={{ fontSize:13,color:C.sub }}>{a.date}</div>
                  <div style={{ fontSize:13,color:C.sub }}>{a.time}</div>
                  <Badge status={a.status} />
                  <div style={{ display:"flex",gap:5 }}>
                    {!a.reminderSent&&a.status!=="cancelled"&&<button onClick={()=>send(a.id)} style={{ fontSize:12,padding:"5px 9px",borderRadius:7,background:C.accentBg,border:`1px solid ${C.accentBorder}`,color:C.accent,cursor:"pointer",fontWeight:600 }}>💬</button>}
                    {a.status==="pending"&&<button onClick={()=>confirm(a.id)} style={{ fontSize:12,padding:"5px 9px",borderRadius:7,background:C.greenBg,border:`1px solid ${C.greenBorder}`,color:C.green,cursor:"pointer",fontWeight:600 }}>✓</button>}
                    {a.status!=="cancelled"&&<button onClick={()=>cancel(a.id)} style={{ fontSize:12,padding:"5px 9px",borderRadius:7,background:C.redBg,border:`1px solid ${C.redBorder}`,color:C.red,cursor:"pointer",fontWeight:600 }}>✕</button>}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* CLIENTS */}
        {tab==="clients" && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
              <div>
                <h1 style={{ fontSize:26,fontWeight:800,margin:0,color:C.text }}>My Clients</h1>
                <p style={{ fontSize:13,color:C.faint,margin:"4px 0 0" }}>Businesses using AppointBot</p>
              </div>
              <button onClick={()=>setShowClient(true)} style={{ padding:"10px 20px",borderRadius:9,background:C.green,border:"none",color:"#fff",fontWeight:700,fontSize:14,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer",boxShadow:`0 2px 10px ${C.green}40` }}>
                + Onboard Client
              </button>
            </div>
            {showClient&&(
              <Card style={{ marginBottom:18,border:`1.5px solid ${C.greenBorder}`,animation:"slideUp 0.3s ease" }}>
                <div style={{ fontWeight:700,fontSize:16,marginBottom:16,color:C.green }}>+ New Client</div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14 }}>
                  <Inp label="Business Name" placeholder="Glamour Studio" value={nc.name} onChange={e=>setNc(p=>({...p,name:e.target.value}))} />
                  <Inp label="Owner Name" placeholder="Sunita Arora" value={nc.owner} onChange={e=>setNc(p=>({...p,owner:e.target.value}))} />
                  <Inp label="WhatsApp Number" placeholder="91XXXXXXXXXX" value={nc.phone} onChange={e=>setNc(p=>({...p,phone:e.target.value}))} />
                  <Sel label="Plan" value={nc.plan} onChange={e=>setNc(p=>({...p,plan:e.target.value}))}>{PLANS.map(p=><option key={p.name}>{p.name} — {p.price}/mo</option>)}</Sel>
                </div>
                <div style={{ display:"flex",gap:9 }}>
                  <button onClick={addC} style={{ padding:"10px 20px",borderRadius:9,background:C.green,border:"none",color:"#fff",fontWeight:700,fontSize:14,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer" }}>Onboard Client</button>
                  <button onClick={()=>setShowClient(false)} style={{ padding:"10px 18px",borderRadius:9,background:"#F1F5F9",border:`1px solid ${C.border}`,color:C.sub,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer",fontWeight:600 }}>Cancel</button>
                </div>
              </Card>
            )}
            <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
              {clients.map(c=>(
                <Card key={c.id} style={{ display:"flex",alignItems:"center",gap:16,padding:"16px 20px" }}>
                  <div style={{ width:44,height:44,borderRadius:11,background:C.accentBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0 }}>🏪</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700,fontSize:15,color:C.text }}>{c.name}</div>
                    <div style={{ fontSize:12,color:C.faint,marginTop:1 }}>{c.owner} · +{c.phone}</div>
                  </div>
                  {[{v:c.appointments,l:"appts",col:C.accent},{v:c.saved,l:"saved",col:C.green},{v:c.noShows,l:"no-shows",col:C.red}].map((s,i)=>(
                    <div key={i} style={{ textAlign:"center",minWidth:70 }}>
                      <div style={{ fontSize:18,fontWeight:800,color:s.col }}>{s.v}</div>
                      <div style={{ fontSize:11,color:C.faint }}>{s.l}</div>
                    </div>
                  ))}
                  <span style={{ fontSize:12,padding:"4px 12px",borderRadius:99,background:c.plan==="Pro"?C.accentBg:c.plan==="Growth"?C.purpleBg:C.yellowBg,color:c.plan==="Pro"?C.accent:c.plan==="Growth"?C.purple:C.yellow,fontWeight:700,border:`1px solid ${c.plan==="Pro"?C.accentBorder:c.plan==="Growth"?C.purpleBorder:C.yellowBorder}` }}>
                    {c.plan}
                  </span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* REMINDERS */}
        {tab==="reminders" && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <h1 style={{ fontSize:26,fontWeight:800,margin:"0 0 4px",color:C.text }}>Reminder Center 💬</h1>
            <p style={{ fontSize:13,color:C.faint,marginBottom:22 }}>Send WhatsApp reminders to customers</p>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:24 }}>
              {[
                {label:"Send All 24hr Reminders",sub:`${appts.filter(a=>!a.reminderSent&&a.status!=="cancelled").length} pending`,color:C.accent,bg:C.accentBg,action:()=>{setAppts(p=>p.map(a=>a.status!=="cancelled"?{...a,reminderSent:true}:a));msg("All 24hr reminders sent!");}},
                {label:"Send All 2hr Reminders",sub:"For today",color:C.yellow,bg:C.yellowBg,action:()=>msg("2hr reminders sent!")},
                {label:"Send Confirmations",sub:"For new bookings",color:C.green,bg:C.greenBg,action:()=>msg("Confirmations sent!")},
              ].map((b,i)=>(
                <button key={i} onClick={b.action} style={{ padding:"18px",borderRadius:12,background:b.bg,border:`1px solid ${C.border}`,cursor:"pointer",textAlign:"left",boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div style={{ fontWeight:700,fontSize:14,color:b.color,marginBottom:4 }}>{b.label}</div>
                  <div style={{ fontSize:12,color:C.faint }}>{b.sub}</div>
                </button>
              ))}
            </div>
            <h2 style={{ fontSize:17,fontWeight:700,marginBottom:13,color:C.text }}>Message Templates</h2>
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              {[
                {title:"📅 24-Hour Reminder",badge:"AUTO-SEND",color:C.accent,bg:C.accentBg,msg:"Hi {Customer}! 👋\n\nReminder from {Business} — your appointment is TOMORROW!\n📅 {Date} at ⏰ {Time}\n💼 {Service}\n\nReply YES to confirm or NO to cancel. 😊"},
                {title:"⏰ 2-Hour Reminder",badge:"AUTO-SEND",color:C.yellow,bg:C.yellowBg,msg:"Hi {Customer}! ⏰\n\nYour appointment at {Business} is in 2 HOURS!\n⏰ {Time} | 💼 {Service}\n\nSee you soon! 🙌"},
                {title:"✅ Booking Confirmation",badge:"ON BOOKING",color:C.green,bg:C.greenBg,msg:"Hi {Customer}! ✅\n\nYour appointment at {Business} is confirmed!\n📅 {Date} at {Time} | 💼 {Service}\n\nWe'll remind you before! 😊"},
              ].map((t,i)=>(
                <Card key={i}>
                  <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:12 }}>
                    <span style={{ fontWeight:700,fontSize:15,color:C.text }}>{t.title}</span>
                    <span style={{ fontSize:11,padding:"2px 9px",borderRadius:99,background:t.bg,color:t.color,fontWeight:700 }}>{t.badge}</span>
                  </div>
                  <div style={{ padding:"14px",borderRadius:9,background:"#F8FAFC",border:`1px solid ${C.border}`,fontFamily:"monospace",fontSize:13,color:C.sub,lineHeight:1.8,whiteSpace:"pre-wrap" }}>{t.msg}</div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* REVENUE */}
        {tab==="revenue" && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <h1 style={{ fontSize:26,fontWeight:800,margin:"0 0 4px",color:C.text }}>Revenue 💰</h1>
            <p style={{ fontSize:13,color:C.faint,marginBottom:22 }}>Your AppointBot business earnings</p>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
              {[
                {label:"Monthly Recurring",value:`₹${mrr.toLocaleString()}`,color:C.accent,bg:C.accentBg},
                {label:"Annual Run Rate",value:`₹${(mrr*12).toLocaleString()}`,color:C.purple,bg:C.purpleBg},
                {label:"Active Clients",value:clients.length,color:C.green,bg:C.greenBg},
              ].map((s,i)=>(
                <Card key={i} style={{ background:s.bg,border:`1px solid ${C.border}` }}>
                  <div style={{ fontSize:11,fontWeight:700,color:s.color,marginBottom:7,letterSpacing:"0.5px" }}>{s.label.toUpperCase()}</div>
                  <div style={{ fontSize:32,fontWeight:800,color:s.color }}>{s.value}</div>
                </Card>
              ))}
            </div>
            <Card style={{ marginBottom:14 }}>
              <div style={{ fontWeight:700,fontSize:16,marginBottom:14,color:C.text }}>Plans Breakdown</div>
              {PLANS.map((plan,i)=>{ const count=clients.filter(c=>c.plan===plan.name).length; const rev=count*parseInt(plan.price.replace("₹",""));
                return (
                  <div key={i} style={{ display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:i<PLANS.length-1?`1px solid ${C.border}`:"none" }}>
                    <div style={{ width:9,height:9,borderRadius:"50%",background:plan.color,flexShrink:0 }} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600,fontSize:14,color:C.text }}>{plan.name} — {plan.price}/mo</div>
                      <div style={{ fontSize:12,color:C.faint }}>{plan.reminders}</div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontWeight:700,color:plan.color }}>₹{rev.toLocaleString()}/mo</div>
                      <div style={{ fontSize:12,color:C.faint }}>{count} client{count!==1?"s":""}</div>
                    </div>
                  </div>
                );
              })}
            </Card>
            <Card>
              <div style={{ fontWeight:700,fontSize:16,marginBottom:14,color:C.text }}>Growth Path to ₹50,000/month</div>
              {[
                {c:5,r:"₹4,995",l:"Cover costs",done:true},
                {c:10,r:"₹9,990",l:"First income",done:true},
                {c:clients.length,r:`₹${mrr.toLocaleString()}`,l:"You are here",done:true,cur:true},
                {c:25,r:"₹24,975",l:"Part-time income",done:false},
                {c:50,r:"₹49,950",l:"Full-time income 🎉",done:false},
              ].map((row,i)=>(
                <div key={i} style={{ display:"flex",alignItems:"center",gap:11,padding:"10px 0",borderBottom:i<4?`1px solid ${C.border}`:"none" }}>
                  <div style={{ width:24,height:24,borderRadius:"50%",flexShrink:0,background:row.cur?C.accentBg:row.done?C.greenBg:"#F1F5F9",border:`1.5px solid ${row.cur?C.accent:row.done?C.green:C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:row.cur?C.accent:row.done?C.green:C.faint,fontWeight:700 }}>
                    {row.cur?"●":row.done?"✓":"○"}
                  </div>
                  <div style={{ flex:1,fontSize:14,color:row.done?C.text:C.faint }}>{row.c} clients → {row.r}/month</div>
                  <span style={{ fontSize:12,color:row.cur?C.accent:row.done?C.green:C.faint,fontWeight:600 }}>{row.l}</span>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* SETTINGS */}
        {tab==="settings" && (
          <div style={{ animation:"fadeIn 0.3s ease" }}>
            <h1 style={{ fontSize:26,fontWeight:800,margin:"0 0 4px",color:C.text }}>Settings ⚙️</h1>
            <p style={{ fontSize:13,color:C.faint,marginBottom:22 }}>Connect your APIs to go live</p>
            <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
              <Card>
                <div style={{ fontWeight:700,fontSize:16,marginBottom:16,color:C.accent }}>🔑 API Keys</div>
                <div style={{ display:"flex",flexDirection:"column",gap:13 }}>
                  <Inp label="AiSensy API Key" placeholder="aisensy_live_xxxxxxxxxxxx" hint="Get from AiSensy Dashboard → Settings → API" value={cfg.aisensy} onChange={e=>setCfg(p=>({...p,aisensy:e.target.value}))} />
                  <Inp label="Razorpay Key ID" placeholder="rzp_live_xxxxxxxxxxxx" hint="Get from Razorpay Dashboard → Settings → API Keys" value={cfg.razorpay} onChange={e=>setCfg(p=>({...p,razorpay:e.target.value}))} />
                  <Inp label="Your Business Name" placeholder="Glamour Studio" hint="Appears in all reminder messages" value={cfg.biz} onChange={e=>setCfg(p=>({...p,biz:e.target.value}))} />
                </div>
              </Card>
              <Card>
                <div style={{ fontWeight:700,fontSize:16,marginBottom:14 }}>⏰ Reminder Settings</div>
                {[
                  {label:"Send 24-hour reminder",key:"r24",desc:"WhatsApp sent 24 hours before appointment"},
                  {label:"Send 2-hour reminder",key:"r2",desc:"WhatsApp sent 2 hours before appointment"},
                  {label:"Auto-confirm on YES reply",key:"auto",desc:"Mark confirmed when customer replies YES"},
                ].map(s=>(
                  <div key={s.key} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",borderBottom:`1px solid ${C.border}` }}>
                    <div>
                      <div style={{ fontWeight:600,fontSize:14,color:C.text }}>{s.label}</div>
                      <div style={{ fontSize:12,color:C.faint,marginTop:1 }}>{s.desc}</div>
                    </div>
                    <button onClick={()=>setCfg(p=>({...p,[s.key]:!p[s.key]}))} style={{ width:42,height:23,borderRadius:99,background:cfg[s.key]?C.accent:"#CBD5E1",border:"none",cursor:"pointer",position:"relative",transition:"background 0.2s",flexShrink:0 }}>
                      <div style={{ width:17,height:17,borderRadius:"50%",background:"#fff",position:"absolute",top:3,left:cfg[s.key]?22:3,transition:"left 0.2s",boxShadow:"0 1px 3px rgba(0,0,0,0.2)" }} />
                    </button>
                  </div>
                ))}
              </Card>
              <button onClick={()=>msg("Settings saved! Your app is now live! 🚀")} style={{ padding:"13px",borderRadius:10,background:`linear-gradient(135deg,${C.accent},${C.purple})`,border:"none",color:"#fff",fontWeight:800,fontSize:15,fontFamily:"'Plus Jakarta Sans'",cursor:"pointer",boxShadow:`0 4px 14px ${C.accent}40` }}>
                Save & Go Live 🚀
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
