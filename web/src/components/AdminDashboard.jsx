import React, { useMemo, useState } from 'react';
import { useBartender } from '../context/BartenderContext';
import {
  LayoutDashboard, ShoppingBag, BarChart2, Activity, Wrench, Settings,
  TrendingUp, DollarSign, Thermometer, Droplet, OctagonX, Bot, FlaskConical,
  Gauge, Wifi, WifiOff, Power, RefreshCw, Bell, ShieldCheck, Clock3,
  Database, Download, RotateCcw, Save, CheckCircle2, AlertTriangle
} from 'lucide-react';
import { DrinkCustomizerModal } from './DrinkCustomizerModal';
import { BartenderQueue } from './BartenderQueue';

const Bar = ({ value, max = 100 }) => <div className="h-2 rounded-full bg-black/10 overflow-hidden"><div className="h-full bg-[#f5c400] rounded-full transition-all" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></div>;

export const AdminDashboard = () => {
  const ctx = useBartender();
  const { totalOrdersToday, drinksSoldToday, machineTemp, waterLevel, totalRevenueLkr, tanks, pumpRuntimes, recentOrders, emergencyStop } = ctx;
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCustomizerModal, setShowCustomizerModal] = useState(false);
  const [machineOnline, setMachineOnline] = useState(true);
  const [autoMode, setAutoMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [saved, setSaved] = useState(false);
  const [selectedRange, setSelectedRange] = useState('7D');

  const lowTanks = tanks.filter(t => t.pct < 25);
  const systemScore = Math.max(72, 100 - lowTanks.length * 8 - (machineTemp > 45 ? 8 : 0));
  const sales = useMemo(() => selectedRange === '24H' ? [28, 34, 30, 42, 38, 51, 47, 61] : selectedRange === '7D' ? [42, 55, 48, 67, 61, 78, 72] : [48, 52, 63, 58, 74, 68, 82, 79, 91, 87, 96, 88], [selectedRange]);

  const sidebarNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'queue', label: 'Orders', icon: ShoppingBag },
    { id: 'custom', label: 'Custom Mix', icon: FlaskConical },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'status', label: 'Machine', icon: Activity },
    { id: 'maintain', label: 'Maintenance', icon: Wrench },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const saveSettings = () => { setSaved(true); setTimeout(() => setSaved(false), 1800); };

  return (
    <div className="space-y-4 animate-fade-in pb-8 relative">
      {showCustomizerModal && <DrinkCustomizerModal onClose={() => setShowCustomizerModal(false)} />}
      <div className="flex items-center justify-between gap-2">
        <span className="badge-black">04 / SYSTEM ADMIN</span>
        <div className="flex items-center gap-2 text-[9px] font-black uppercase">
          <span className={`px-2 py-1 rounded-full ${machineOnline ? 'bg-[#dff7e8] text-[#159447]' : 'bg-red-100 text-red-600'}`}>{machineOnline ? '● Machine Online' : '● Offline'}</span>
          <span className="px-2 py-1 rounded-full bg-black text-[#f5c400]">Health {systemScore}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-2 modern-card p-4 space-y-4 bg-white border border-black/10 lg:sticky lg:top-4 lg:self-start">
          <div className="flex items-center gap-2 border-b border-black/10 pb-3"><div className="w-7 h-7 rounded-lg bg-black text-[#f5c400] flex items-center justify-center"><Bot size={16} /></div><span className="text-[10px] font-black text-[#111] uppercase tracking-wider">BEVERA 360</span></div>
          <nav className="space-y-1">{sidebarNav.map(item => { const Icon=item.icon; return <button key={item.id} onClick={()=>setActiveTab(item.id)} className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab===item.id?'bg-black text-[#f5c400] shadow-sm':'text-[#77756e] hover:text-[#111] hover:bg-black/5'}`}><Icon size={14}/><span>{item.label}</span></button> })}</nav>
          <div className="pt-2 border-t border-black/10 space-y-2">
            <button onClick={()=>setShowCustomizerModal(true)} className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold bg-[#f5c400] text-black hover:bg-black hover:text-[#f5c400] transition-all"><FlaskConical size={14}/>Open Mix Lab</button>
            <button onClick={emergencyStop} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black bg-red-600 text-white hover:bg-red-700"><OctagonX size={13}/>EMERGENCY STOP</button>
          </div>
        </div>

        <div className="lg:col-span-10 space-y-4">
          {activeTab === 'dashboard' && <>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[["TOTAL ORDERS",totalOrdersToday,'+12% today'],["DRINKS SOLD",drinksSoldToday,'+18% today'],["MACHINE TEMP.",`${machineTemp}°C`,'Normal'],["WATER LEVEL",`${waterLevel}%`,'Good'],["TOTAL REVENUE",`LKR ${totalRevenueLkr.toLocaleString()}`,'+15% vs target']].map(([a,b,c])=><div key={a} className="modern-card p-3 bg-white space-y-1"><span className="text-[9px] font-bold text-[#77756e] uppercase">{a}</span><p className="text-xl font-black text-[#111] font-mono">{b}</p><span className="text-[9px] font-bold text-[#159447]">{c}</span></div>)}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-4 modern-card p-3 bg-white space-y-3"><div className="flex justify-between"><span className="section-label">TANK LEVELS</span><span className="text-[9px] font-bold text-[#77756e]">{lowTanks.length} LOW</span></div><div className="space-y-2">{tanks.map(t=><div key={t.id}><div className="flex justify-between text-[9px] font-bold mb-1"><span>{t.name}</span><span>{t.pct}%</span></div><Bar value={t.pct}/></div>)}</div></div>
              <div className="md:col-span-4 modern-card p-3 bg-white space-y-2"><span className="section-label">PUMP RUNTIME / TODAY</span>{pumpRuntimes.map(p=><div key={p.id} className="flex justify-between items-center bg-[#f4f1e8] p-2 rounded-lg text-[10px] font-mono"><span className="font-bold">{p.name}</span><span className="text-[#8d7000] font-black">{p.time}</span></div>)}</div>
              <div className="md:col-span-4 modern-card p-3 bg-white space-y-2"><div className="flex justify-between"><span className="section-label">RECENT ORDERS</span><button onClick={()=>setActiveTab('queue')} className="text-[9px] font-bold underline">View All</button></div>{recentOrders.slice(0,6).map((o,i)=><div key={o.id+i} className="flex justify-between bg-[#f4f1e8] p-2 rounded-lg text-[10px]"><span className="font-bold text-[#8d7000]">{o.id}</span><span className="font-bold">{o.drink}</span><span className="text-[#159447] font-bold">Done</span></div>)}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="modern-card p-4 bg-white"><div className="flex items-center gap-2 mb-3"><Gauge size={16}/><b className="text-xs">LIVE CONTROL</b></div><div className="flex gap-2"><button onClick={()=>setAutoMode(!autoMode)} className={`flex-1 p-2 rounded-lg text-[10px] font-black ${autoMode?'bg-black text-[#f5c400]':'bg-[#f4f1e8]'}`}>{autoMode?'AUTO MODE ON':'AUTO MODE OFF'}</button><button onClick={()=>setMachineOnline(!machineOnline)} className="p-2 rounded-lg bg-[#f4f1e8]">{machineOnline?<Wifi size={15}/>:<WifiOff size={15}/>}</button></div></div>
              <div className="modern-card p-4 bg-white"><div className="flex items-center gap-2 mb-3"><Bell size={16}/><b className="text-xs">ALERT CENTER</b></div><p className="text-[10px] text-[#77756e]">{lowTanks.length ? `${lowTanks.length} ingredient tank(s) need refill.` : 'No active alerts. System is ready.'}</p></div>
              <div className="modern-card p-4 bg-white"><div className="flex items-center gap-2 mb-3"><ShieldCheck size={16}/><b className="text-xs">SAFETY</b></div><p className="text-[10px] text-[#77756e]">Cup detection, pump interlock and emergency stop are monitored.</p></div>
            </div>
          </>}

          {activeTab === 'queue' && <BartenderQueue />}
          {activeTab === 'custom' && <DrinkCustomizerModal inline={true} />}

          {activeTab === 'analytics' && <div className="space-y-3">
            <div className="modern-card p-4 bg-white flex flex-wrap justify-between gap-3"><div><span className="section-label">BUSINESS ANALYTICS</span><h2 className="text-lg font-black mt-1">Sales & machine performance</h2></div><div className="flex gap-1">{['24H','7D','30D'].map(r=><button key={r} onClick={()=>setSelectedRange(r)} className={`px-3 py-2 rounded-lg text-[10px] font-black ${selectedRange===r?'bg-black text-[#f5c400]':'bg-[#f4f1e8]'}`}>{r}</button>)}</div></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{[['Revenue','LKR '+totalRevenueLkr.toLocaleString(),TrendingUp],['Avg. Order','LKR 2,850',DollarSign],['Uptime','98.7%',Activity],['Avg. Dispense','42 sec',Clock3]].map(([a,b,I])=><div className="modern-card bg-white p-4" key={a}><I size={16}/><span className="text-[9px] text-[#77756e] uppercase block mt-2">{a}</span><b className="text-lg font-black">{b}</b></div>)}</div>
            <div className="modern-card bg-white p-5"><div className="flex justify-between mb-5"><b className="text-xs">ORDER VOLUME — {selectedRange}</b><span className="text-[9px] text-[#77756e]">Peak: 18:00–21:00</span></div><div className="h-44 flex items-end gap-2">{sales.map((v,i)=><div key={i} className="flex-1 flex flex-col justify-end items-center gap-1"><span className="text-[8px] font-bold">{v}</span><div className="w-full bg-[#f5c400] rounded-t-md" style={{height:`${v*1.5}px`}}/></div>)}</div></div>
          </div>}

          {activeTab === 'status' && <div className="space-y-3"><div className="modern-card bg-white p-5"><div className="flex justify-between items-center"><div><span className="section-label">MACHINE CONTROL CENTER</span><h2 className="text-lg font-black mt-1">ESP32 / Pump System</h2></div><span className={`px-3 py-1 rounded-full text-[9px] font-black ${machineOnline?'bg-[#dff7e8] text-[#159447]':'bg-red-100 text-red-600'}`}>{machineOnline?'CONNECTED':'DISCONNECTED'}</span></div></div><div className="grid md:grid-cols-2 gap-3">{[['ESP32 Controller',machineOnline?'Online':'Offline',Wifi],['IR Cup Sensor','Armed / Active',Activity],['Pump Interlock',autoMode?'Enabled':'Manual',Power],['Machine Temperature',machineTemp+'°C',Thermometer],['Water Supply',waterLevel+'%',Droplet],['Firmware','BEVERA-360 v2.4.1',Database]].map(([a,b,I])=><div className="modern-card bg-white p-4 flex items-center justify-between" key={a}><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-xl bg-black text-[#f5c400] flex items-center justify-center"><I size={16}/></div><div><b className="text-xs block">{a}</b><span className="text-[10px] text-[#77756e]">{b}</span></div></div><CheckCircle2 size={16} className="text-[#159447]"/></div>)}</div><div className="modern-card bg-white p-4"><b className="text-xs">PUMP CHANNELS</b><div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-3">{pumpRuntimes.map((p,i)=><div key={p.id} className="p-3 rounded-xl bg-[#f4f1e8] text-center"><div className="w-3 h-3 rounded-full bg-[#159447] mx-auto mb-2"/><b className="text-[10px]">P{i+1} · {p.name}</b><span className="text-[9px] block text-[#77756e] mt-1">Ready</span></div>)}</div></div></div>}

          {activeTab === 'maintain' && <div className="space-y-3"><div className="modern-card bg-white p-5 flex flex-wrap justify-between gap-3"><div><span className="section-label">MAINTENANCE HUB</span><h2 className="text-lg font-black mt-1">Preventive maintenance</h2></div><button onClick={()=>setMaintenanceMode(!maintenanceMode)} className={`px-4 py-2 rounded-xl text-[10px] font-black ${maintenanceMode?'bg-red-600 text-white':'bg-black text-[#f5c400]'}`}>{maintenanceMode?'EXIT MAINTENANCE':'ENTER MAINTENANCE'}</button></div><div className="grid md:grid-cols-3 gap-3">{[['Pump calibration','Due in 18 days','Good'],['Liquid line flush','Due in 6 days','Soon'],['IR sensor check','Due in 2 days','Priority']].map(([a,b,c])=><div className="modern-card bg-white p-4" key={a}><div className="flex justify-between"><Wrench size={16}/><span className="text-[9px] font-black">{c}</span></div><b className="block text-xs mt-4">{a}</b><span className="text-[10px] text-[#77756e]">{b}</span><button className="w-full mt-4 py-2 rounded-lg bg-[#f4f1e8] text-[9px] font-black">LOG SERVICE</button></div>)}</div><div className="modern-card bg-white p-4"><b className="text-xs">SERVICE CHECKLIST</b><div className="grid md:grid-cols-2 gap-2 mt-3">{['Clean dispense nozzles','Check tubing leaks','Verify pump flow rates','Test cup detection','Inspect relay outputs','Back up configuration'].map(x=><label key={x} className="flex gap-2 items-center p-2 rounded-lg bg-[#f4f1e8] text-[10px]"><input type="checkbox"/> {x}</label>)}</div></div></div>}

          {activeTab === 'settings' && <div className="space-y-3"><div className="modern-card bg-white p-5"><span className="section-label">SYSTEM SETTINGS</span><h2 className="text-lg font-black mt-1">BEVERA 360 configuration</h2></div><div className="grid md:grid-cols-2 gap-3"><div className="modern-card bg-white p-4 space-y-4"><b className="text-xs">OPERATION</b><label className="flex justify-between text-[10px] font-bold items-center">Automatic dispensing <input type="checkbox" checked={autoMode} onChange={e=>setAutoMode(e.target.checked)}/></label><label className="flex justify-between text-[10px] font-bold items-center">Safety notifications <input type="checkbox" checked={notifications} onChange={e=>setNotifications(e.target.checked)}/></label><label className="flex justify-between text-[10px] font-bold items-center">Require cup detection <input type="checkbox" defaultChecked/></label></div><div className="modern-card bg-white p-4 space-y-4"><b className="text-xs">ADMIN TOOLS</b><button className="w-full flex gap-2 items-center p-2 rounded-lg bg-[#f4f1e8] text-[10px] font-black"><Download size={14}/> Export order report</button><button className="w-full flex gap-2 items-center p-2 rounded-lg bg-[#f4f1e8] text-[10px] font-black"><Database size={14}/> Backup machine settings</button><button className="w-full flex gap-2 items-center p-2 rounded-lg bg-[#f4f1e8] text-[10px] font-black"><RefreshCw size={14}/> Check for firmware</button></div></div><div className="modern-card bg-white p-4 flex justify-between items-center"><div><b className="text-xs">Save configuration</b><p className="text-[9px] text-[#77756e] mt-1">Changes apply to this admin session.</p></div><button onClick={saveSettings} className="px-4 py-2 rounded-xl bg-black text-[#f5c400] text-[10px] font-black flex items-center gap-2">{saved?<CheckCircle2 size={14}/>:<Save size={14}/>} {saved?'SAVED':'SAVE SETTINGS'}</button></div></div>}
        </div>
      </div>
    </div>
  );
};
