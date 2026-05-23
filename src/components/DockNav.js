"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Briefcase, Home, FileText, Mail } from 'lucide-react';

const LINKS = [
  { href: '/about',    label: 'About',    Icon: User },
  { href: '/projects', label: 'Projects', Icon: Briefcase },
  { href: '/',         label: 'Home',     Icon: Home },
  { href: '/blog',     label: 'Articles', Icon: FileText },
  { href: '/contact',  label: 'Contact',  Icon: Mail },
];

const ITEM_W  = 72;
const PAD     = 8;
const BLOB    = 52;
const BAR_H   = 58;

export default function DockNav() {
  const pathname = usePathname();
  const activeIdx = LINKS.findIndex(l => l.href === pathname) ?? 2;

  // Exact pixel X of bubble left edge relative to bar (including padding)
  const bubbleLeft = PAD + activeIdx * ITEM_W + (ITEM_W / 2) - (BLOB / 2);
  // Bubble top: centre at bar's top edge → top = -(BLOB/2)
  const bubbleTop  = -(BLOB / 2);

  return (
    <>
      <style>{`
        @keyframes dp { 0%,100%{box-shadow:0 6px 20px rgba(139,0,0,.55),0 0 0 0 rgba(139,0,0,.3)}
                        55%     {box-shadow:0 6px 20px rgba(139,0,0,.55),0 0 0 9px rgba(139,0,0,0)} }
        .db { animation: dp 2.6s ease-in-out infinite; }
      `}</style>

      {/* Extra top padding = BLOB/2 so bubble is never clipped */}
      <div style={{ position:'fixed', bottom:28, left:'50%', transform:'translateX(-50%)',
                    zIndex:9999, paddingTop: BLOB / 2 }}>

        {/* PILL BAR */}
        <div style={{ position:'relative', display:'flex', alignItems:'center',
                      height:BAR_H, padding:`0 ${PAD}px`, borderRadius:999,
                      background:'rgba(8,8,8,0.96)', backdropFilter:'blur(24px)',
                      border:'1px solid rgba(139,0,0,0.45)', overflow:'visible',
                      boxShadow:'0 16px 40px rgba(0,0,0,0.8)' }}>

          {/* SINGLE BUBBLE — positioned relative to bar, moves by X */}
          <motion.div
            className="db"
            animate={{ x: bubbleLeft, y: bubbleTop }}
            initial={false}
            transition={{ type:'spring', stiffness:480, damping:32, mass:0.8 }}
            style={{ position:'absolute', top:0, left:0,
                     width:BLOB, height:BLOB, borderRadius:'50%',
                     background:'linear-gradient(145deg,#9a0000,#4a0000)',
                     border:'4px solid #080808',
                     display:'flex', alignItems:'center', justifyContent:'center',
                     zIndex:10, pointerEvents:'none' }}
          >
            {(() => { const { Icon } = LINKS[activeIdx] ?? LINKS[2];
              return <Icon size={20} color="#f0ede8" strokeWidth={1.8} />; })()}
          </motion.div>

          {/* ITEMS */}
          {LINKS.map(({ href, label, Icon }, i) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{ textDecoration:'none' }}>
                <div style={{ width:ITEM_W, height:BAR_H,
                              display:'flex', flexDirection:'column',
                              alignItems:'center', justifyContent:'center',
                              gap:5, cursor:'pointer' }}>

                  {/* Icon — shown for inactive only; active icon is in bubble */}
                  <Icon size={17} strokeWidth={1.5}
                    style={{ color: active ? 'transparent' : 'rgba(240,237,232,0.4)',
                             transition:'color 0.2s' }} />

                  <span style={{ fontFamily:'Space Mono,monospace', fontSize:9,
                                 textTransform:'uppercase', letterSpacing:'0.07em',
                                 fontWeight: active ? 700 : 400,
                                 color: active ? '#9a0000' : 'rgba(240,237,232,0.35)',
                                 userSelect:'none' }}>
                    {label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
