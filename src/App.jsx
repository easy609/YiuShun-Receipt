import React, { useState, useEffect } from 'react';
import { 
  Plus, Trash2, Printer, Settings, User, Wrench, 
  Calendar, FileText, Phone, MapPin, Save, History, 
  Globe, Lock, LogOut, X 
} from 'lucide-react';

const App = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [pwd, setPwd] = useState(() => localStorage.getItem('app_pwd') || '8888');
  const [loginInput, setLoginInput] = useState('');
  const [lang, setLang] = useState('zh_hk');
  const [view, setView] = useState('edit');
  const [isSettings, setIsSettings] = useState(false);
  const [newPwd, setNewPwd] = useState('');

  const translations = {
    en: { 
      title: "Repair Pro", login: "Password", unlock: "Unlock", cust: "Customer", item: "Item", qty: "Qty", price: "Price", total: "Total", save: "Save", history: "History", print: "PDF", reset: "Reset", biz: "Business Settings", lang: "Language", changePwd: "Change Pwd",
      notice: "This is a computer-generated document, no signature is required."
    },
    zh_hk: { 
      title: "維修收據助手", login: "輸入密碼", unlock: "解鎖", cust: "客戶資料", item: "項目描述", qty: "數量", price: "單價", total: "總計", save: "儲存記錄", history: "歷史記錄", print: "列印 PDF", reset: "重設", biz: "公司設定", lang: "語言", changePwd: "更改密碼",
      notice: "此文件由電腦生成，無需簽署。"
    },
    pt: { 
      title: "Recibo Reparo", login: "Senha", unlock: "Entrar", cust: "Cliente", item: "Item", qty: "Qtd", price: "Preço", total: "Total", save: "Salvar", history: "Histórico", print: "PDF", reset: "Limpar", biz: "Empresa", lang: "Idioma", changePwd: "Mudar Senha",
      notice: "Este é um documento gerado por computador, não é necessária assinatura."
    }
  };
  const t = translations[lang];

  const [biz, setBiz] = useState(() => JSON.parse(localStorage.getItem('biz')) || { name: '維修師傅', addr: '地址', tel: '9000 0000', lic: 'BR #123' });
  const [cust, setCust] = useState({ name: '', addr: '', tel: '', date: new Date().toISOString().split('T')[0], no: `REC-${Date.now().toString().slice(-4)}` });
  const [items, setItems] = useState([{ id: 1, desc: '', qty: 1, prc: 0 }]);
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem('logs')) || []);

  useEffect(() => localStorage.setItem('biz', JSON.stringify(biz)), [biz]);
  useEffect(() => localStorage.setItem('logs', JSON.stringify(logs)), [logs]);

  const subtotal = items.reduce((a, b) => a + (b.qty * b.prc), 0);

  const onSave = () => {
    setLogs([{ id: cust.no, cust, items, total: subtotal, date: cust.date }, ...logs]);
    alert("Saved / 已儲存");
  };

  if (!isAuth) return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-sm">
        <Lock className="mx-auto mb-4 text-blue-600" size={48} />
        <h2 className="text-center font-bold mb-6 text-xl">{t.title}</h2>
        <input type="password" placeholder={t.login} className="w-full p-4 border rounded-xl mb-4 text-center text-2xl" value={loginInput} onChange={e => setLoginInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (loginInput === pwd ? setIsAuth(true) : alert('Error'))} />
        <button onClick={() => loginInput === pwd ? setIsAuth(true) : alert('Error')} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">{t.unlock}</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-10 font-sans">
      <nav className="bg-slate-900 text-white p-4 sticky top-0 z-10 print:hidden flex justify-between items-center">
        <div className="font-bold flex items-center gap-2"><Wrench size={20}/> {t.title}</div>
        <div className="flex gap-2">
          <button onClick={() => setView('edit')} className={`p-2 rounded ${view === 'edit' ? 'bg-blue-600' : ''}`}><FileText size={20}/></button>
          <button onClick={() => setView('list')} className={`p-2 rounded ${view === 'list' ? 'bg-blue-600' : ''}`}><History size={20}/></button>
          <button onClick={() => setIsSettings(true)} className="p-2"><Settings size={20}/></button>
          <button onClick={() => setIsAuth(false)} className="p-2"><LogOut size={20}/></button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4">
        {view === 'list' ? (
          <div className="space-y-3">
            {logs.length === 0 ? (
              <div className="text-center p-10 text-gray-400">No history found.</div>
            ) : (
              logs.map(l => (
                <div key={l.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                  <div><p className="font-bold">{l.cust.name || 'No Name'}</p><p className="text-xs text-gray-400">{l.id} | {l.date}</p></div>
                  <div className="flex items-center gap-4"><p className="font-bold text-blue-600">${l.total}</p>
                  <button onClick={() => {setCust(l.cust); setItems(l.items); setView('edit')}} className="bg-blue-50 text-blue-600 p-2 rounded"><ChevronRight size={16}/></button></div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4 print:hidden">
              <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">
                <input className="w-full p-2 border rounded" placeholder={t.cust} value={cust.name} onChange={e => setCust({...cust, name: e.target.value})} />
                <input className="w-full p-2 border rounded" placeholder={t.phone} value={cust.tel} onChange={e => setCust({...cust, tel: e.target.value})} />
                <textarea className="w-full p-2 border rounded" placeholder={t.address} value={cust.addr} onChange={e => setCust({...cust, addr: e.target.value})} />
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex justify-between mb-2 font-bold text-sm text-gray-500"><span>{t.item}</span><button onClick={() => setItems([...items, {id: Date.now(), desc: '', qty: 1, prc: 0}])}><Plus size={16}/></button></div>
                {items.map(i => (
                  <div key={i.id} className="flex gap-1 mb-2">
                    <input className="flex-1 p-1 border rounded text-sm" value={i.desc} onChange={e => setItems(items.map(x => x.id === i.id ? {...x, desc: e.target.value} : x))} />
                    <input type="number" className="w-12 p-1 border rounded text-center text-sm" value={i.qty} onChange={e => setItems(items.map(x => x.id === i.id ? {...x, qty: parseInt(e.target.value)||0} : x))} />
                    <input type="number" className="w-16 p-1 border rounded text-right text-sm" value={i.prc} onChange={e => setItems(items.map(x => x.id === i.id ? {...x, prc: parseFloat(e.target.value)||0} : x))} />
                    <button onClick={() => items.length > 1 && setItems(items.filter(x => x.id !== i.id))} className="text-red-300 px-1"><X size={14}/></button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={onSave} className="flex-1 bg-green-600 text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2"><Save size={18}/> {t.save}</button>
                <button onClick={() => window.print()} className="flex-1 bg-blue-600 text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2"><Printer size={18}/> {t.print}</button>
              </div>
            </div>

            <div id="receipt" className="bg-white p-8 border shadow-sm print:shadow-none print:border-none print:fixed print:inset-0 print:m-0 print:w-full min-h-[600px] flex flex-col">
              <div className="border-b-4 border-black pb-4 mb-6 flex justify-between items-start">
                <div><h1 className="text-2xl font-black">{biz.name}</h1><p className="text-xs font-bold">{biz.lic}</p><p className="text-xs mt-2">{biz.addr}<br/>{biz.tel}</p></div>
                <div className="text-right"><p className="bg-black text-white px-2 py-1 text-[10px] mb-1 font-bold">RECEIPT</p><p className="font-mono text-sm font-bold">{cust.no}</p><p className="text-[10px] mt-2">{cust.date}</p></div>
              </div>
              <div className="mb-6"><p className="text-[10px] font-bold text-gray-400 uppercase">{t.cust}</p><p className="font-bold">{cust.name || '---'}</p><p className="text-xs">{cust.addr}</p></div>
              <div className="flex-grow">
                <table className="w-full text-xs mb-10">
                  <thead className="border-b font-bold"><tr><th className="text-left py-2">{t.item}</th><th className="text-center">{t.qty}</th><th className="text-right">{t.total}</th></tr></thead>
                  <tbody>{items.map(i => <tr key={i.id} className="border-b border-gray-50"><td className="py-2">{i.desc || '-'}</td><td className="text-center">{i.qty}</td><td className="text-right">${(i.qty*i.prc).toFixed(1)}</td></tr>)}</tbody>
                </table>
              </div>
              <div className="flex justify-end text-right font-black mb-10"><div className="w-40 pt-2 border-t-2 border-black"><span>TOTAL: </span><span>${subtotal.toFixed(1)}</span></div></div>
              <div className="mt-auto border-t pt-4 text-center">
                <p className="text-[10px] font-bold text-gray-500">{t.notice}</p>
                <p className="text-[10px] font-bold mt-2 uppercase tracking-widest">{biz.name}</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {isSettings && (
        <div className="fixed inset-0 bg-black/50 z-50 p-4 flex items-center justify-center">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 relative">
            <button onClick={() => setIsSettings(false)} className="absolute right-4 top-4 hover:bg-gray-100 p-1 rounded-full"><X/></button>
            <h2 className="font-bold mb-4">{t.biz}</h2>
            <div className="space-y-2 mb-6">
              {['en','zh_hk','pt'].map(l => <button key={l} onClick={() => setLang(l)} className={`w-full p-2 border rounded ${lang === l ? 'bg-blue-50 border-blue-600 font-bold' : ''}`}>{l.toUpperCase()}</button>)}
            </div>
            <div className="space-y-2">
              <input className="w-full p-2 border rounded" placeholder="Name" value={biz.name} onChange={e => setBiz({...biz, name: e.target.value})} />
              <input className="w-full p-2 border rounded" placeholder="Tel" value={biz.tel} onChange={e => setBiz({...biz, tel: e.target.value})} />
              <input className="w-full p-2 border rounded" placeholder="Addr" value={biz.addr} onChange={e => setBiz({...biz, addr: e.target.value})} />
              <div className="pt-4 border-t"><button onClick={() => {const p = prompt('New Pwd:'); if(p) {setPwd(p); localStorage.setItem('app_pwd', p)}}} className="text-blue-600 text-sm font-bold underline">{t.changePwd}</button></div>
            </div>
          </div>
        </div>
      )}
      <style dangerouslySetInnerHTML={{ __html: `@media print { body * { visibility: hidden; } #receipt, #receipt * { visibility: visible; } #receipt { position: fixed; left: 0; top: 0; width: 100%; border: none; height: 100%; } }` }} />
    </div>
  );
};

const ChevronRight = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>;

export default App;