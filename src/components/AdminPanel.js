"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Home, Briefcase, User, Mail, FileText, Plus, Edit, Trash2, Save, X, Layout } from 'lucide-react';
import { useData } from '@/context/DataContext';

const S = {
  input: {
    width: '100%', padding: '10px 14px',
    background: '#111', border: '1px solid #2a2a2a',
    color: '#f0ede8', fontFamily: 'Space Mono, monospace',
    fontSize: 12, outline: 'none', borderRadius: 0,
    boxSizing: 'border-box',
  },
  label: {
    display: 'block', fontFamily: 'Space Mono, monospace',
    fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '0.1em', color: '#666', marginBottom: 6,
  },
  btn: {
    width: '100%', padding: '12px',
    background: '#8b0000', color: '#f0ede8',
    border: 'none', fontFamily: 'Space Mono, monospace',
    fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '0.1em', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  field: { marginBottom: 16 },
};

export default function AdminPanel() {
  const { data, updateData, addItem, updateItem, deleteItem } = useData();
  const [isOpen, setIsOpen]     = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [editingItem, setEditingItem]     = useState(null);
  const [isAuth, setIsAuth]     = useState(false);
  const [password, setPassword] = useState('');
  const [pwErr, setPwErr]       = useState(false);

  const sections = [
    { id: 'hero',       name: 'Hero',       Icon: Home },
    { id: 'services',   name: 'Services',   Icon: Layout },
    { id: 'experience', name: 'Experience', Icon: Briefcase },
    { id: 'about',      name: 'About',      Icon: User },
    { id: 'blog',       name: 'Blog',       Icon: FileText },
    { id: 'contact',    name: 'Contact',    Icon: Mail },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') { setIsAuth(true); setPwErr(false); }
    else { setPwErr(true); }
  };

  return (
    <>
      {/* Gear trigger */}
      <motion.button
        onClick={() => setIsOpen(v => !v)}
        whileHover={{ scale: 1.08, rotate: 90 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        style={{
          position: 'fixed', top: 20, right: 24, zIndex: 9998,
          width: 42, height: 42, borderRadius: '50%',
          background: isOpen ? '#8b0000' : 'rgba(16,16,16,0.92)',
          border: '1px solid rgba(139,0,0,0.6)',
          color: '#f0ede8', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
          backdropFilter: 'blur(12px)',
        }}
        aria-label="Admin panel"
      >
        <Settings size={18} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 9990 }}
            />

            {/* Slide-in panel */}
            <motion.div
              key="panel"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0,
                width: 440, zIndex: 9995,
                background: '#0d0d0d',
                borderLeft: '1px solid rgba(139,0,0,0.45)',
                overflowY: 'auto', display: 'flex', flexDirection: 'column',
              }}
            >
              {/* Header */}
              <div style={{ padding: '24px 28px', borderBottom: '1px solid #1a1a1a',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontFamily: 'Space Mono', fontSize: 10, color: '#8b0000',
                               textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 4 }}>
                    System Access
                  </p>
                  <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 28,
                                color: '#f0ede8', letterSpacing: '0.05em' }}>
                    Admin Panel
                  </h2>
                </div>
                <button onClick={() => setIsOpen(false)}
                  style={{ background: 'none', border: '1px solid #2a2a2a', color: '#666',
                            cursor: 'pointer', padding: 8, display: 'flex' }}>
                  <X size={16} />
                </button>
              </div>

              {!isAuth ? (
                /* ── LOGIN ── */
                <div style={{ padding: 28, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ borderLeft: '3px solid #8b0000', paddingLeft: 16, marginBottom: 32 }}>
                    <p style={{ fontFamily: 'Space Mono', fontSize: 11, color: '#666' }}>
                      Enter your admin password to continue.
                    </p>
                  </div>
                  <form onSubmit={handleLogin}>
                    <div style={S.field}>
                      <label style={S.label}>Password</label>
                      <input
                        type="password" value={password}
                        onChange={e => { setPassword(e.target.value); setPwErr(false); }}
                        placeholder="••••••••"
                        style={{ ...S.input, borderColor: pwErr ? '#8b0000' : '#2a2a2a' }}
                      />
                      {pwErr && <p style={{ fontFamily:'Space Mono', fontSize:10, color:'#8b0000', marginTop:6 }}>
                        Incorrect password
                      </p>}

                    </div>
                    <button type="submit" style={S.btn}><Settings size={14} /> Authenticate</button>
                  </form>
                </div>
              ) : (
                /* ── CONTENT ── */
                <div style={{ flex: 1 }}>
                  {/* Section tabs */}
                  <div style={{ display: 'flex', overflowX: 'auto', borderBottom: '1px solid #1a1a1a', padding: '0 16px' }}>
                    {sections.map(({ id, name, Icon }) => (
                      <button key={id} onClick={() => { setActiveSection(id); setEditingItem(null); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6,
                          padding: '14px 16px', whiteSpace: 'nowrap',
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontFamily: 'Space Mono, monospace', fontSize: 10, fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: '0.08em',
                          color: activeSection === id ? '#f0ede8' : '#444',
                          borderBottom: activeSection === id ? '2px solid #8b0000' : '2px solid transparent',
                          marginBottom: -1,
                        }}
                      >
                        <Icon size={13} /> {name}
                      </button>
                    ))}
                  </div>

                  <div style={{ padding: 28 }}>
                    {activeSection === 'hero'       && <HeroEditor       data={data.hero}    onSave={fd => { updateData('hero',    fd); }} />}
                    {activeSection === 'about'      && <AboutEditor      data={data.about}   onSave={fd => { updateData('about',   fd); }} />}
                    {activeSection === 'contact'    && <ContactEditor    data={data.contact} onSave={fd => { updateData('contact', fd); }} />}
                    {['services','experience','blog'].includes(activeSection) && (
                      <ListEditor
                        items={data[activeSection]} section={activeSection}
                        onAdd={(s,i)    => addItem(s,i)}
                        onUpdate={(s,id,i) => updateItem(s,id,i)}
                        onDelete={(s,id)   => deleteItem(s,id)}
                        editingItem={editingItem} setEditingItem={setEditingItem}
                      />
                    )}
                  </div>

                  <div style={{ padding: '0 28px 28px' }}>
                    <button onClick={() => { setIsAuth(false); setPassword(''); }}
                      style={{ ...S.btn, background: 'transparent', border: '1px solid #2a2a2a', color: '#555', fontSize:10 }}>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Sub-editors ── */
function Field({ label, children }) {
  return (
    <div style={S.field}>
      <label style={S.label}>{label}</label>
      {children}
    </div>
  );
}

function HeroEditor({ data, onSave }) {
  const [fd, setFd] = useState(data);
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(fd); }} style={{ display:'flex', flexDirection:'column', gap:0 }}>
      <Field label="Name"><input style={S.input} value={fd.name||''} onChange={e=>setFd({...fd,name:e.target.value})} /></Field>
      <Field label="Title"><input style={S.input} value={fd.title||''} onChange={e=>setFd({...fd,title:e.target.value})} /></Field>
      <Field label="Subtitle"><input style={S.input} value={fd.subtitle||''} onChange={e=>setFd({...fd,subtitle:e.target.value})} /></Field>
      <Field label="Description"><textarea style={{...S.input,resize:'vertical'}} rows={3} value={fd.description||''} onChange={e=>setFd({...fd,description:e.target.value})} /></Field>
      <Field label="CTA Button"><input style={S.input} value={fd.cta||''} onChange={e=>setFd({...fd,cta:e.target.value})} /></Field>
      <button type="submit" style={S.btn}><Save size={13}/> Save Hero</button>
    </form>
  );
}

function AboutEditor({ data, onSave }) {
  const [fd, setFd] = useState(data);
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(fd); }}>
      <Field label="Title"><input style={S.input} value={fd.title||''} onChange={e=>setFd({...fd,title:e.target.value})} /></Field>
      <Field label="Description"><textarea style={{...S.input,resize:'vertical'}} rows={4} value={fd.description||''} onChange={e=>setFd({...fd,description:e.target.value})} /></Field>
      <Field label="Skills (comma-separated)">
        <input style={S.input} value={(fd.skills||[]).join(', ')} onChange={e=>setFd({...fd,skills:e.target.value.split(',').map(s=>s.trim())})} />
      </Field>
      <button type="submit" style={S.btn}><Save size={13}/> Save About</button>
    </form>
  );
}

function ContactEditor({ data, onSave }) {
  const [fd, setFd] = useState(data);
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(fd); }}>
      <Field label="Email"><input style={S.input} type="email" value={fd.email||''} onChange={e=>setFd({...fd,email:e.target.value})} /></Field>
      <Field label="Phone"><input style={S.input} value={fd.phone||''} onChange={e=>setFd({...fd,phone:e.target.value})} /></Field>
      <Field label="Location"><input style={S.input} value={fd.location||''} onChange={e=>setFd({...fd,location:e.target.value})} /></Field>
      <Field label="GitHub"><input style={S.input} value={fd.social?.github||''} onChange={e=>setFd({...fd,social:{...fd.social,github:e.target.value}})} /></Field>
      <Field label="LinkedIn"><input style={S.input} value={fd.social?.linkedin||''} onChange={e=>setFd({...fd,social:{...fd.social,linkedin:e.target.value}})} /></Field>
      <Field label="Twitter"><input style={S.input} value={fd.social?.twitter||''} onChange={e=>setFd({...fd,social:{...fd.social,twitter:e.target.value}})} /></Field>
      <button type="submit" style={S.btn}><Save size={13}/> Save Contact</button>
    </form>
  );
}

function ListEditor({ items, section, onAdd, onUpdate, onDelete, editingItem, setEditingItem }) {
  const [fd, setFd] = useState({});
  const isEditing = editingItem && editingItem.id;

  const fields = {
    services:   [['title','Title'],['description','Description']],
    experience: [['company','Company'],['position','Position'],['duration','Duration'],['description','Description']],
    blog:       [['title','Title'],['excerpt','Excerpt'],['category','Category'],['date','Date']],
  }[section] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) onUpdate(section, editingItem.id, fd);
    else onAdd(section, fd);
    setFd({}); setEditingItem(null);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
        <p style={{ ...S.label, color: '#8b0000', marginBottom: 16 }}>
          {isEditing ? '— Editing item' : '+ Add new item'}
        </p>
        {fields.map(([key, lbl]) => (
          <Field key={key} label={lbl}>
            {key === 'description' || key === 'excerpt'
              ? <textarea style={{...S.input,resize:'vertical'}} rows={3} value={fd[key]||''} onChange={e=>setFd({...fd,[key]:e.target.value})} />
              : <input style={S.input} value={fd[key]||''} onChange={e=>setFd({...fd,[key]:e.target.value})} />
            }
          </Field>
        ))}
        <div style={{ display:'flex', gap:8 }}>
          <button type="submit" style={{...S.btn, flex:1}}>
            <Save size={13}/> {isEditing ? 'Update' : 'Add'}
          </button>
          {isEditing && (
            <button type="button" onClick={()=>{setEditingItem(null);setFd({});}}
              style={{...S.btn, flex:'0 0 44px', background:'#1a1a1a'}}>
              <X size={13}/>
            </button>
          )}
        </div>
      </form>

      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        {(items||[]).map(item => (
          <div key={item.id} style={{ display:'flex', alignItems:'flex-start', gap:10,
                                       padding:14, border:'1px solid #1a1a1a', background:'#111' }}>
            <div style={{ flex:1 }}>
              <p style={{ fontFamily:'Space Mono', fontSize:11, fontWeight:700, color:'#ccc', marginBottom:4 }}>
                {item.title||item.position||item.company}
              </p>
              <p style={{ fontFamily:'Space Mono', fontSize:10, color:'#444', lineHeight:1.6 }}>
                {(item.description||item.excerpt||'').slice(0,80)}{(item.description||item.excerpt||'').length>80?'…':''}
              </p>
            </div>
            <div style={{ display:'flex', gap:6, flexShrink:0 }}>
              <button onClick={()=>{setEditingItem(item);setFd(item);}}
                style={{ background:'#1a1a1a', border:'1px solid #2a2a2a', color:'#aaa', padding:8, cursor:'pointer' }}>
                <Edit size={13}/>
              </button>
              <button onClick={()=>{ if(confirm('Delete?')) onDelete(section,item.id); }}
                style={{ background:'rgba(139,0,0,0.15)', border:'1px solid rgba(139,0,0,0.3)', color:'#8b0000', padding:8, cursor:'pointer' }}>
                <Trash2 size={13}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
