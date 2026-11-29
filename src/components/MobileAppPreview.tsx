import React, { useState } from 'react';
import {
  MessageSquare,
  Home,
  CalendarDays,
  Brain,
  Send,
  Check,
  Shield,
  Key,
  X,
  Menu,
  Sparkles,
  Smartphone,
  ExternalLink,
  Lock,
  AlertTriangle,
  Play
} from 'lucide-react';
import { IntegrationBrandIcon } from './IntegrationBrandIcon';

type Tab = 'chat' | 'home' | 'schedule' | 'vault';

interface ChatMsg {
  id: string;
  sender: 'minutes' | 'user';
  text: string;
  time: string;
}

export function MobileAppPreview() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showApproval, setShowApproval] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    {
      id: '1',
      sender: 'minutes',
      text: 'Howdy! I am Miss Minutes, your personal companion. Ready to assist with your timeline, credentials, and automations.',
      time: '10:42 AM'
    },
    {
      id: '2',
      sender: 'user',
      text: 'Check if there are any urgent events on my calendar today.',
      time: '10:43 AM'
    },
    {
      id: '3',
      sender: 'minutes',
      text: 'You have a Project Review at 3:00 PM and an automated sync pipeline scheduled for 6:00 PM. All systems are green.',
      time: '10:43 AM'
    }
  ]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;
    const userMsg: ChatMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputVal.trim(),
      time: 'Now'
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setInputVal('');

    setTimeout(() => {
      const replyMsg: ChatMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'minutes',
        text: 'Action dispatched! Synced securely across your Desktop Workspace and Cloud Brain.',
        time: 'Now'
      };
      setChatMessages((prev) => [...prev, replyMsg]);
    }, 600);
  };

  return (
    <div className="flex flex-col items-center justify-center py-6 px-4 min-h-[85vh] bg-[#0d0f14]/80">
      <div className="flex items-center gap-3 mb-4 text-xs text-[#c4b89f] font-mono">
        <span className="flex h-2 w-2 rounded-full bg-[#3dd68c] animate-pulse" />
        <span>AUTHENTIC 390px MOBILE CLIENT SIMULATION</span>
        <span className="text-[#8b949e]">·</span>
        <span>EXPO / REACT NATIVE SPEC</span>
      </div>

      {/* Phone Hardware Mockup Frame */}
      <div className="relative w-full max-w-[390px] h-[800px] bg-[#111314] rounded-[50px] shadow-[0_25px_70px_rgba(0,0,0,0.8),0_0_0_12px_#1f242e,0_0_0_14px_#343b48] overflow-hidden flex flex-col border border-white/10 select-none">
        
        {/* Dynamic Island / Speaker notch */}
        <div className="absolute top-0 inset-x-0 h-10 flex items-center justify-between px-7 z-50 pointer-events-none">
          <span className="text-xs font-semibold text-white/90">9:41</span>
          <div className="w-24 h-5 bg-black rounded-full flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#141822] mr-2" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#1b212f]" />
          </div>
          <div className="flex items-center gap-1.5 text-white/80 text-[10px]">
            <span>5G</span>
            <div className="w-5 h-2.5 border border-white/60 rounded-[3px] p-[1px] flex">
              <div className="w-full h-full bg-[#3dd68c] rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Mobile Header Bar */}
        <div className="pt-11 pb-2 px-4 bg-[#141822]/95 border-b border-white/5 flex items-center justify-between">
          <button
            onClick={() => setDrawerOpen(true)}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#f8c51f] transition active:scale-95"
            aria-label="Open Navigation Drawer"
          >
            <Menu size={18} />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-[#f78701]/60">
              <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-[#f9fce8]">Miss Minutes</span>
          </div>

          <button
            onClick={() => setShowApproval(true)}
            className="px-2 py-1 rounded bg-[#d94f0c]/20 border border-[#d94f0c]/40 text-[#f8c51f] text-[11px] font-mono flex items-center gap-1 active:scale-95"
          >
            <Shield size={12} />
            <span>Gate</span>
          </button>
        </div>

        {/* Tab View Container */}
        <div className="flex-1 overflow-y-auto relative bg-[#0d0f14] text-[#f9fce8] text-sm">
          
          {/* TAB 1: CHAT */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-full justify-between p-4">
              <div className="space-y-3 overflow-y-auto pr-1">
                <div className="text-center py-2">
                  <span className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] font-mono text-[#8b949e]">
                    Encrypted Cloud Session Active
                  </span>
                </div>

                {chatMessages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${
                      m.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-[#12354e] text-[#f9fce8] rounded-br-none border border-[#0093a5]/30'
                          : 'bg-[#1b212f] text-[#f9fce8] rounded-bl-none border border-[#f78701]/20 shadow-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-[#8b949e] mt-1 px-1">{m.time}</span>
                  </div>
                ))}
              </div>

              {/* Chat Input & Suggested Prompts */}
              <div className="pt-2">
                <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                  {['Today\'s schedule', 'Review Memory', 'Sync GitHub'].map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setInputVal(s);
                      }}
                      className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#c4b89f] whitespace-nowrap active:scale-95"
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSend} className="flex items-center gap-2 bg-[#141822] border border-white/10 rounded-full px-3 py-1.5 focus-within:border-[#f78701]/60">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Speak or type to Minutes..."
                    className="flex-1 bg-transparent px-2 py-1 text-xs text-white placeholder-[#8b949e] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-8 h-8 rounded-full bg-[#f78701] hover:bg-[#d94f0c] text-white flex items-center justify-center transition active:scale-95 shrink-0"
                  >
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 2: HOME */}
          {activeTab === 'home' && (
            <div className="p-4 space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-b from-[#1b212f] to-[#141822] border border-[#f78701]/30 text-center relative overflow-hidden">
                <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] text-[#3dd68c] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3dd68c] animate-ping" />
                  <span>LIVE</span>
                </div>
                
                <div className="w-24 h-24 mx-auto mb-3 rounded-full border-2 border-[#f78701] p-1 bg-[#0d0f14] shadow-[0_0_20px_rgba(247,135,1,0.25)] flex items-center justify-center">
                  <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="Miss Minutes" className="w-full h-full object-contain" />
                </div>

                <h4 className="font-bold text-base text-[#f9fce8]">Ready to assist.</h4>
                <p className="text-xs text-[#c4b89f] mt-1 font-mono">TVA PROTOCOL · REVISION 1.5.1</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-[#141822] border border-white/5">
                  <div className="text-[10px] uppercase font-mono text-[#8b949e]">Active Tasks</div>
                  <div className="text-xl font-bold text-[#f8c51f] mt-1">4 Running</div>
                  <div className="text-[10px] text-[#3dd68c] mt-0.5">Green health</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141822] border border-white/5">
                  <div className="text-[10px] uppercase font-mono text-[#8b949e]">Vault Entries</div>
                  <div className="text-xl font-bold text-[#0093a5] mt-1">12 Locked</div>
                  <div className="text-[10px] text-[#8b949e] mt-0.5">AES-256 Cloud</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#8b949e]">Quick Automations</div>
                {[
                  { name: 'Google Calendar Briefing', tag: 'OAuth PKCE' },
                  { name: 'Slack Operator Notification', tag: 'Bot Token' },
                  { name: 'GitHub Issue Triage Run', tag: 'Workflow' }
                ].map((q) => (
                  <div key={q.name} className="p-2.5 rounded-xl bg-[#141822] border border-white/5 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#f9fce8]">{q.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#f8c51f]">{q.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SCHEDULE */}
          {activeTab === 'schedule' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-mono uppercase text-[#8b949e]">Time Stream Agenda</span>
                <span className="text-[11px] text-[#f78701] font-mono">3 Scheduled</span>
              </div>

              {[
                { time: '09:00 AM', title: 'Daily System Heartbeat Check', status: 'Completed', color: '#3dd68c' },
                { time: '03:00 PM', title: 'Executive Project Design Review', status: 'Upcoming', color: '#f8c51f' },
                { time: '06:00 PM', title: 'Automated Cloud Vault Backup', status: 'Recurring', color: '#0093a5' }
              ].map((ev) => (
                <div key={ev.title} className="p-3 rounded-xl bg-[#141822] border border-white/5 flex items-start gap-3">
                  <div className="mt-0.5 w-2 h-2 rounded-full" style={{ backgroundColor: ev.color }} />
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-[#f9fce8]">{ev.title}</div>
                    <div className="flex items-center justify-between mt-1 text-[11px] text-[#8b949e] font-mono">
                      <span>{ev.time}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5" style={{ color: ev.color }}>{ev.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: VAULT */}
          {activeTab === 'vault' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-mono uppercase text-[#8b949e]">Zero-Leak Memory Vault</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#3dd68c]/10 text-[#3dd68c] font-mono">Encrypted</span>
              </div>

              {[
                { name: 'Google Cloud Credentials', id: 'google', secret: '••••••••••••••••' },
                { name: 'GitHub Operator Token', id: 'github', secret: 'ghp_••••••••••••' },
                { name: 'Slack Bot Authorization', id: 'slack', secret: 'xoxb-••••••••••' },
                { name: 'n8n Webhook Secret Key', id: 'n8n', secret: 'sec_••••••••••••' }
              ].map((v) => (
                <div key={v.name} className="p-3 rounded-xl bg-[#141822] border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <IntegrationBrandIcon id={v.id} size={18} />
                    <div>
                      <div className="text-xs font-medium text-[#f9fce8]">{v.name}</div>
                      <div className="text-[10px] font-mono text-[#8b949e]">{v.secret}</div>
                    </div>
                  </div>
                  <Lock size={14} className="text-[#8b949e]" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Navigation Pill Bar (52x32 oval active pills) */}
        <div className="h-16 bg-[#141822] border-t border-white/5 px-6 flex items-center justify-around">
          {[
            { id: 'chat', label: 'Chat', icon: MessageSquare },
            { id: 'home', label: 'Home', icon: Home },
            { id: 'schedule', label: 'Schedule', icon: CalendarDays },
            { id: 'vault', label: 'Vault', icon: Brain }
          ].map((item) => {
            const IconComponent = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`flex flex-col items-center justify-center transition active:scale-95 ${
                  active ? 'text-[#f78701]' : 'text-[#8b949e] hover:text-[#c4b89f]'
                }`}
              >
                <div
                  className={`w-[52px] h-8 rounded-full flex items-center justify-center transition-all ${
                    active ? 'bg-[#f78701]/20 border border-[#f78701]/40 shadow-sm' : ''
                  }`}
                >
                  <IconComponent size={18} />
                </div>
                <span className="text-[9px] font-medium mt-0.5 tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Slide-out Left Drawer */}
        {drawerOpen && (
          <div className="absolute inset-0 bg-black/60 z-50 flex animate-in fade-in duration-200">
            <div className="w-[82%] h-full bg-[#141822] border-r border-white/10 p-5 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="Miss Minutes" className="w-8 h-8 rounded-full border border-[#f78701]" />
                    <div>
                      <div className="font-bold text-sm text-[#f9fce8]">Miss Minutes</div>
                      <div className="text-[10px] font-mono text-[#8b949e]">Cloud Brain Node</div>
                    </div>
                  </div>
                  <button onClick={() => setDrawerOpen(false)} className="text-[#8b949e] hover:text-white p-1">
                    <X size={18} />
                  </button>
                </div>

                {/* Operator Profile Card */}
                <div className="mt-4 p-3 rounded-xl bg-[#1b212f] border border-white/5">
                  <div className="text-[10px] font-mono uppercase text-[#f8c51f]">Operator Account</div>
                  <div className="text-xs font-semibold text-[#f9fce8] mt-1">atharvgit2005</div>
                  <div className="text-[10px] text-[#3dd68c] mt-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3dd68c]" />
                    <span>Canonical Cloud Synchronized</span>
                  </div>
                </div>

                {/* Cloud Apps Integrations Deck */}
                <div className="mt-4">
                  <div className="text-[11px] font-mono uppercase text-[#8b949e] mb-2 tracking-wider">Universal Integrations</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'google', name: 'Google' },
                      { id: 'gmail', name: 'Gmail' },
                      { id: 'calendar', name: 'Calendar' },
                      { id: 'slack', name: 'Slack' },
                      { id: 'github', name: 'GitHub' },
                      { id: 'linear', name: 'Linear' },
                      { id: 'notion', name: 'Notion' },
                      { id: 'n8n', name: 'n8n' }
                    ].map((app) => (
                      <div key={app.id} className="p-2 rounded-xl bg-white/5 flex flex-col items-center justify-center gap-1 hover:bg-white/10 transition">
                        <IntegrationBrandIcon id={app.id} size={20} />
                        <span className="text-[9px] text-[#c4b89f] truncate w-full text-center">{app.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-center font-mono text-[#8b949e] border-t border-white/5 pt-3">
                Wada Sanzo Palette · TVA Standard
              </div>
            </div>
            <div className="flex-1" onClick={() => setDrawerOpen(false)} />
          </div>
        )}

        {/* Remote Trust Gate Approval Modal Simulation */}
        {showApproval && (
          <div className="absolute inset-0 bg-black/75 z-50 flex items-center justify-center p-5">
            <div className="w-full bg-[#1b212f] border-2 border-[#d94f0c] rounded-2xl p-4 shadow-2xl text-[#f9fce8]">
              <div className="flex items-center gap-2 text-[#d94f0c] font-bold text-xs uppercase font-mono">
                <AlertTriangle size={16} />
                <span>Remote Trust Gate Authorization</span>
              </div>

              <div className="mt-3 text-xs font-semibold">Tool Signature: <code className="text-[#f8c51f]">calendar_create_event</code></div>
              <div className="mt-2 p-2 rounded bg-black/40 font-mono text-[10px] text-[#c4b89f] overflow-x-auto">
                {JSON.stringify({ title: "Architecture Sync", time: "2026-11-29T10:00:00Z" }, null, 2)}
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setShowApproval(false)}
                  className="flex-1 py-2 rounded-xl bg-[#ab2439] hover:bg-red-700 text-white font-semibold text-xs active:scale-95"
                >
                  Decline
                </button>
                <button
                  onClick={() => setShowApproval(false)}
                  className="flex-1 py-2 rounded-xl bg-[#437742] hover:bg-emerald-600 text-white font-semibold text-xs active:scale-95"
                >
                  Approve (1-Tap)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Home Indicator bar */}
        <div className="absolute bottom-1 inset-x-0 flex justify-center pointer-events-none">
          <div className="w-32 h-1 bg-white/30 rounded-full" />
        </div>
      </div>
    </div>
  );
}
