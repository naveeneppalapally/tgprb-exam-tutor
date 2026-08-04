"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Reveal, StaggerList } from "@/components/Reveal";
import { Quiz } from "@/components/Quiz";

/* ─────────────────────────── helpers ─────────────────────────── */
function SectionHeader({
  num, title, sub,
}: { num: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-8 border-b pb-4" style={{ borderColor: "var(--border)" } as React.CSSProperties}>
      <p className="mono mb-1.5 text-[0.68rem] font-600 uppercase tracking-widest" style={{ color: "var(--amber)" }}>{num}</p>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>{title}</h2>
      {sub && <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: 6, maxWidth: "58ch" }}>{sub}</p>}
    </Reveal>
  );
}

function TheoryBlock({ icon, iconCls, title, children }: { icon: string; iconCls: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="dbl-bezel mb-5">
        <div className="dbl-bezel-inner p-5">
          <h3 className="mb-4 flex items-center gap-2.5" style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
            <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-sm ${iconCls}`}>{icon}</span>
            {title}
          </h3>
          {children}
        </div>
      </div>
    </Reveal>
  );
}

function Hl({ color, label, children }: { color: "amber" | "green" | "blue"; label?: string; children: React.ReactNode }) {
  return (
    <div className={`hl-block hl-${color} my-3`}>
      {label && <p className="mono mb-1.5 text-[0.67rem] font-600 uppercase tracking-wider" style={{ color: color === "amber" ? "var(--amber-dk)" : color === "green" ? "var(--green-dk)" : "var(--blue)" }}>{label}</p>}
      <div style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}

function Ul({ items, bullet = "amber" }: { items: React.ReactNode[]; bullet?: "amber" | "green" | "blue" }) {
  const colors = { amber: "var(--amber)", green: "var(--green)", blue: "var(--blue)" };
  return (
    <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
      {items.map((item, i) => (
        <li key={i} style={{ paddingLeft: "1.25rem", position: "relative", fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
          <span style={{ position: "absolute", left: 0, top: 8, width: 6, height: 6, background: colors[bullet], borderRadius: "50%", display: "inline-block" }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Split({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>;
}

function MnemonicCard({ title, phrase, children }: { title: string; phrase: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="dbl-bezel mb-4">
        <div className="dbl-bezel-inner p-5">
          <p className="mb-2" style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>{title}</p>
          <p className="mono my-2 inline-block rounded-lg px-4 py-2 text-lg font-500 tracking-wide" style={{ background: "var(--amber-bg)", border: "1px solid #fde68a", color: "var(--amber-dk)" }}>{phrase}</p>
          <div style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{children}</div>
        </div>
      </div>
    </Reveal>
  );
}

/* ─────────────────────────── parts ─────────────────────────── */

function PartIntro() {
  return (
    <div>
      <SectionHeader num="Part 01" title="What is a Drainage System?" sub="Foundation concepts, exam significance, and 6 drainage patterns you must recognize." />

      <Reveal>
        <Split>
          <div className="dbl-bezel">
            <div className="dbl-bezel-inner p-5">
              <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)" }}>💧 Core Definition</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>A <strong>drainage system</strong> is a network of streams and rivers that collects and channels surface water from a land area (called a <strong>drainage basin</strong> or <strong>watershed</strong>) and drains it into a sea, lake, or larger river.</p>
              <Hl color="amber" label="Exam Trigger Words">
                "River flowing into"... "tributaries of"... "longest river in"... "dam on which river"... these are TGPRB question starters. Know the answers cold.
              </Hl>
            </div>
          </div>
          <div className="dbl-bezel">
            <div className="dbl-bezel-inner p-5">
              <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)" }}>🗺 Two Major Systems</h3>
              <Ul items={[
                <><strong>Himalayan Rivers:</strong> Perennial — fed by snow + rain. Ganges, Indus, Brahmaputra. Long, meander, large deltas.</>,
                <><strong>Peninsular Rivers:</strong> Seasonal — fed by rain. Godavari, Krishna, Mahanadi, Kaveri. Shorter, hard rock channels, estuaries or deltas.</>,
              ]} bullet="green" />
              <Hl color="green" label="TGPRB Direct Link">Telangana sits entirely in the Peninsular drainage. Both Godavari and Krishna originate outside TS and pass through it. TGPRB asks dam names, tributaries, and projects on these rivers heavily.</Hl>
            </div>
          </div>
        </Split>
      </Reveal>

      <SectionHeader num="6 Drainage Patterns" title="Recognize them in exam diagrams" />

      <StaggerList
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        staggerDelay={0.06}
        items={[
          { icon: "🌿", title: "Dendritic", body: "Tree-like random branching. Most common in India. Uniform slope. Gangetic plain, Mahanadi.", border: "var(--amber)" },
          { icon: "📐", title: "Trellis", body: "Tributaries join at right angles. Folded mountain terrain. Himalayan rivers.", border: "var(--blue)" },
          { icon: "🔄", title: "Radial", body: "Rivers radiate outward from a dome/hill. Amarkantak plateau — source of Narmada, Son, Mahanadi.", border: "var(--green)" },
          { icon: "⊞", title: "Rectangular", body: "Right-angle bends controlled by joints and faults in hard rocks. Vindhyan and Satpura ranges.", border: "var(--amber)" },
          { icon: "⊙", title: "Centripetal", body: "Rivers converge inward to a central depression. Manipur lake, Loktak lake basin.", border: "var(--blue)" },
          { icon: "⫽", title: "Parallel", body: "Rivers flow parallel on steep slopes. Western Ghats rivers flowing west to Arabian Sea.", border: "var(--green)" },
        ].map((c) => (
          <div className="dbl-bezel h-full" key={c.title}>
            <div className="dbl-bezel-inner h-full p-4" style={{ borderLeft: `3px solid ${c.border}` }}>
              <div style={{ fontSize: "1.4rem", marginBottom: 6 }}>{c.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.92rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>{c.title}</h3>
              <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>{c.body}</p>
            </div>
          </div>
        ))}
      />
    </div>
  );
}

function PartTheory() {
  return (
    <div>
      <SectionHeader num="Part 02" title="Deep Dive — Complete Theory" sub="Himalayan rivers, Peninsular rivers, Telangana basins, dams, water missions, lakes, and disputes." />

      <TheoryBlock icon="🏔" iconCls="bg-blue-50 border border-blue-100" title="Himalayan Rivers — Indus, Ganges, Brahmaputra">
        <Split>
          <div>
            <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 10 }}><strong>Indus System:</strong> Origin — Tibetan plateau near Mansarovar. 3180 km total (709 km in India). Indus Waters Treaty 1960: Indus, Jhelum, Chenab to Pakistan; Ravi, Beas, Sutlej to India.</p>
            <Ul items={[<span key="1"><strong>Baglihar Dam</strong> — Chenab, J&K (India&apos;s largest hydro on Indus system)</span>, <span key="2">Jhelum, Chenab, Ravi, Beas, Sutlej — major tributaries</span>]} bullet="blue" />
          </div>
          <div>
            <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 10 }}><strong>Ganga System:</strong> Gangotri glacier → Sangam (Prayagraj) → Bay of Bengal. 2525 km. National River since 2008. Largest basin in India (~8.6 lakh sq km).</p>
            <Ul items={[<span key="1">Left bank: Gomti, Ghaghra, Gandak, Kosi</span>, <span key="2" style={{ color: "var(--blue)", fontWeight: 600 }}>Right bank: Yamuna, Son, Damodar</span>]} bullet="blue" />
          </div>
        </Split>
        <Hl color="blue" label="Brahmaputra — Special Note">Originates as Tsangpo in Tibet. Enters India at Arunachal Pradesh as Siang, becomes Brahmaputra in Assam. World's largest river island: <strong>Majuli</strong>. Joins Ganga to form world's largest delta: <strong>Sundarbans</strong>.</Hl>
      </TheoryBlock>

      <TheoryBlock icon="🌊" iconCls="bg-amber-50 border border-amber-100" title="Peninsular Rivers — Key Facts for TGPRB">
        <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 10 }}>All east-flowing (except Narmada and Tapi which flow westward through rift valleys into Arabian Sea).</p>
        <Split>
          <Ul items={[
            <><strong>Godavari (1465 km):</strong> Nasik → Bay of Bengal. Largest Peninsular river. "South Ganga." 7 states. TGPRB — heavily asked.</>,
            <><strong style={{ color: "var(--green-dk)" }}>Krishna (1400 km):</strong> Mahabaleshwar → Bay of Bengal. 2nd longest. Nagarjuna Sagar, Srisailam here.</>,
            <><strong>Kaveri (800 km):</strong> Talakaveri, Karnataka → Bay of Bengal. Karnataka vs TN dispute.</>,
          ]} />
          <Ul items={[
            <><strong>Mahanadi:</strong> Chhattisgarh → Bay of Bengal. Hirakud Dam — longest earthen dam (26 km).</>,
            <><strong>Narmada (1312 km):</strong> Amarkantak → Arabian Sea. Westward rift valley. Sardar Sarovar Dam.</>,
            <><strong>Tapi (724 km):</strong> Betul, MP → Arabian Sea. Parallel to Narmada.</>,
          ]} bullet="green" />
        </Split>
      </TheoryBlock>

      <TheoryBlock icon="🔶" iconCls="bg-amber-50 border border-amber-200" title="Telangana River Systems — TGPRB Priority Zone">
        <Split>
          <Hl color="amber" label="Godavari Basin in Telangana">
            <Ul items={[
              <><strong>Pranhita:</strong> Largest Godavari tributary. Forms TS-Maharashtra boundary.</>,
              <><strong>Manjeera:</strong> Singur Dam (Hyderabad drinking water). Tributary of Godavari.</>,
              <><strong>Manair:</strong> SRSP (Sri Ram Sagar) on Manair. Joins Godavari at Ramagundam.</>,
              <><strong>Musi:</strong> Osman Sagar, Himayat Sagar. Passes through Hyderabad.</>,
              <><strong>Kinnerasani:</strong> Kinnerasani Wildlife Sanctuary. Joins Godavari.</>,
            ]} bullet="amber" />
          </Hl>
          <Hl color="green" label="Krishna Basin in Telangana">
            <Ul items={[
              <><strong>Srisailam Dam:</strong> Largest reservoir in Deccan — 616 TMC. Krishna river.</>,
              <><strong>Nagarjuna Sagar:</strong> 312 TMC. One of world's largest masonry dams. Nalgonda.</>,
              <><strong>Jurala Dam:</strong> Mahabubnagar. Irrigation for Mahabubnagar and Nalgonda.</>,
              <><strong>Bhima:</strong> Joins Krishna near Raichur border area.</>,
            ]} bullet="green" />
          </Hl>
        </Split>
      </TheoryBlock>

      <TheoryBlock icon="🏗" iconCls="bg-green-50 border border-green-100" title="Major Telangana Irrigation Projects">
        <Split>
          <Ul items={[
            <><strong>Kaleshwaram (KLIS):</strong> Godavari. World's largest multi-stage LIS. Medigadda barrage. 45 lakh acres.</>,
            <><strong>Palamuru-Ranga Reddy LIS:</strong> Krishna. Covers Mahabubnagar, Ranga Reddy, Nalgonda.</>,
          ]} />
          <Ul items={[
            <><strong>SRSP (Sri Ram Sagar):</strong> Godavari, Nizamabad. Largest Godavari project in TS. 90 TMC.</>,
            <><strong>Dindi LIS:</strong> Nalgonda. On Krishna river at Dindi reservoir.</>,
          ]} bullet="green" />
        </Split>
        <Hl color="amber" label="Mission Bhagiratha">Telangana scheme: safe drinking water to every household via tap from Godavari and Krishna. One of the world's largest drinking water projects.</Hl>
      </TheoryBlock>

      <TheoryBlock icon="🏞" iconCls="bg-blue-50 border border-blue-100" title="Important Lakes in Telangana">
        <Split>
          <Ul items={[
            <><strong>Hussain Sagar:</strong> 1562, Hyderabad. On Musi. Rock of Gibraltar Buddha (tallest monolithic). Connected Hyderabad–Secunderabad.</>,
            <><strong>Osman Sagar (Gandipet):</strong> 1920. Musi river. Drinking water for Hyderabad.</>,
            <><strong>Himayat Sagar:</strong> 1927. Musi river. Drinking water for Hyderabad.</>,
          ]} />
          <Ul items={[
            <><strong>Singur Dam:</strong> Manjeera river. Water supply for Hyderabad. Medak.</>,
            <><strong>Pakhal Lake:</strong> 1213 AD. Warangal. Kakatiya era. One of oldest irrigation tanks.</>,
            <><strong>Ramappa Lake (Ramappa Cheruvu):</strong> Near Warangal. Kakatiyas. UNESCO World Heritage Ramappa Temple on banks.</>,
          ]} bullet="blue" />
        </Split>
      </TheoryBlock>

      <TheoryBlock icon="⚖" iconCls="bg-amber-50 border border-amber-100" title="River Water Disputes — Exam-Critical">
        <Ul items={[
          <><strong>Krishna Disputes:</strong> Bachawat Tribunal 1969 (Maharashtra, Karnataka, AP). Brijesh Kumar Tribunal 2010 — post-Telangana. TS and AP are now separate parties.</>,
          <><strong>Godavari Disputes:</strong> Bachawat Tribunal 1980. Maharashtra, AP, Karnataka, MP, Odisha. TS inherited AP's allocated share after June 2, 2014.</>,
          <><strong>AP-TS Post-Bifurcation:</strong> Polavaram Project share also under dispute. Both states contest Bachawat award shares.</>,
          <><strong>Interstate River Water Disputes Act, 1956:</strong> Basis for all tribunal formations. Tribunals appointed by Central Government under the President.</>,
        ]} />
      </TheoryBlock>
    </div>
  );
}

function PartVisual() {
  return (
    <div>
      <SectionHeader num="Part 03" title="Visual Maps & Hierarchy Trees" sub="River hierarchy, Telangana-specific tree, and editorial cartographic map." />
      <Reveal>
        <div className="dbl-bezel mb-6">
          <div className="dbl-bezel-inner p-5">
            <h3 className="mb-4" style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>India Drainage Hierarchy</h3>
            <pre className="mono overflow-x-auto text-[0.78rem] leading-relaxed" style={{ color: "var(--text-secondary)", whiteSpace: "pre" }}>{`HIMALAYAN DRAINAGE
├── Indus System
│   ├── Jhelum → Chenab → Ravi → Beas → Sutlej
│   └── [Indus Waters Treaty 1960: Jhelum+Chenab+Indus → PAK]
├── Ganga System
│   ├── Left bank: Gomti → Ghaghra → Gandak → Kosi
│   ├── Right bank: Yamuna → Son → Damodar
│   └── Sundarbans delta (with Brahmaputra)
└── Brahmaputra System
    ├── Tsangpo (Tibet) → Siang → Brahmaputra (Assam)
    └── Majuli island — Sundarbans delta

PENINSULAR — EAST FLOWING
├── Godavari (1465 km) — Nasik → Bay of Bengal
│   └── Pranhita, Indravati, Manjeera, Manair, Wardha, Wainganga
├── Krishna (1400 km) — Mahabaleshwar → Bay of Bengal
│   └── Tungabhadra, Bhima, Musi, Ghataprabha, Malaprabha
├── Mahanadi — Chhattisgarh → Bay of Bengal (Hirakud Dam)
└── Kaveri (800 km) — Karnataka → Bay of Bengal

PENINSULAR — WEST FLOWING (rift valley)
├── Narmada (1312 km) — Amarkantak → Arabian Sea
└── Tapi (724 km) — Betul, MP → Arabian Sea

TELANGANA — GODAVARI BASIN
├── Pranhita (largest tributary of Godavari)
├── Manjeera → Singur Dam → Godavari
├── Manair → SRSP (Sri Ram Sagar) → Godavari at Ramagundam
├── Musi → Osman Sagar / Himayat Sagar → Nalgonda → Godavari
└── Kinnerasani → Godavari

TELANGANA — KRISHNA BASIN
├── Srisailam Dam (616 TMC — largest in Deccan)
├── Nagarjuna Sagar (312 TMC — masonry dam, Nalgonda)
├── Jurala Dam (Mahabubnagar)
└── Bhima → Krishna near Raichur border`}</pre>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className="dbl-bezel">
          <div className="dbl-bezel-inner">
            <div className="p-4 pb-2">
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>Telangana: Rivers &amp; Waterways</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 4 }}>Editorial cartographic map — Godavari (amber), Krishna (green), major dams labeled</p>
            </div>
            <Image src="/telangana_map_editorial.jpg" alt="Illustrated cartographic map of Telangana rivers showing Godavari, Krishna, Pranhita, Manjeera, Nagarjuna Sagar, Srisailam, and Jurala dams" width={1400} height={1050} className="w-full object-contain" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function PartData() {
  return (
    <div>
      <SectionHeader num="Part 04" title="Data Tables" sub="All rivers, Telangana dams, and key superlatives." />

      <Reveal>
        <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)" }}>Major Rivers of India</h3>
        <div className="dbl-bezel mb-6">
          <div className="dbl-bezel-inner overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>River</th><th>Type</th><th>Origin</th><th>Drains Into</th><th>Length (km)</th><th>Key Fact</th></tr></thead>
              <tbody>
                {[
                  ["Indus","H","Tibet (Mansarovar)","Arabian Sea","3180","Indus Waters Treaty 1960"],
                  ["Ganga","H","Gangotri Glacier","Bay of Bengal","2525","National River; largest basin in India"],
                  ["Brahmaputra","H","Tibet (Tsangpo)","Bay of Bengal","2900","Majuli Island; Sundarbans delta"],
                  ["Yamuna","H","Yamunotri Glacier","Ganga (Prayagraj)","1376","Largest tributary of Ganga"],
                  ["Godavari","P","Nasik, Maharashtra","Bay of Bengal","1465","Largest Peninsular; 'South Ganga'"],
                  ["Krishna","P","Mahabaleshwar, MH","Bay of Bengal","1400","Srisailam, Nagarjuna Sagar; Bachawat Tribunal"],
                  ["Narmada","P","Amarkantak, MP","Arabian Sea","1312","Westward rift valley; Sardar Sarovar"],
                  ["Mahanadi","P","Chhattisgarh","Bay of Bengal","858","Hirakud Dam — 26 km longest earthen dam"],
                  ["Kaveri","P","Talakaveri, Karnataka","Bay of Bengal","800","Karnataka-TN dispute"],
                  ["Tapi","P","Betul, MP","Arabian Sea","724","Rift valley; parallel to Narmada"],
                ].map(([r,t,o,d,l,f]) => (
                  <tr key={r}>
                    <td className="cell-em">{r}</td>
                    <td><span className={`tag ${t==="H"?"tag-blue":"tag-amber"}`}>{t}</span></td>
                    <td>{o}</td><td>{d}</td>
                    <td className="mono cell-amber">{l}</td>
                    <td>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)" }}>Telangana Major Dams &amp; Projects</h3>
        <div className="dbl-bezel mb-6">
          <div className="dbl-bezel-inner overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Dam / Project</th><th>River</th><th>District</th><th>Capacity</th><th>Key Use</th></tr></thead>
              <tbody>
                {[
                  ["Srisailam","Krishna","Nandikotkur","616 TMC","Power + irrigation. Largest reservoir in Deccan."],
                  ["Nagarjuna Sagar","Krishna","Nalgonda","312 TMC","World's largest masonry dams (1967)."],
                  ["SRSP (Sri Ram Sagar)","Godavari","Nizamabad","90 TMC","Largest Godavari basin project in TS."],
                  ["Jurala","Krishna","Jogulamba Gadwal","8.5 TMC","Irrigation — Mahabubnagar and Nalgonda."],
                  ["Singur","Manjeera","Sangareddy","30 TMC","Drinking water for Hyderabad city."],
                  ["Osman Sagar","Musi","Ranga Reddy","3.9 TMC","Historical drinking water (1920)."],
                  ["Himayat Sagar","Musi","Ranga Reddy","2.97 TMC","Drinking water for Hyderabad (1927)."],
                  ["Kaleshwaram (KLIS)","Godavari","Multiple","Lift irrigation","World's largest multi-stage LIS."],
                ].map(([d,r,dist,c,u]) => (
                  <tr key={d}>
                    <td className="cell-em">{d}</td>
                    <td className={r==="Krishna"?"cell-green":"cell-amber"}>{r}</td>
                    <td>{dist}</td><td className="mono">{c}</td><td>{u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <h3 className="mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)" }}>Superlatives — High-Frequency TGPRB/SSC</h3>
        <div className="dbl-bezel">
          <div className="dbl-bezel-inner overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Superlative</th><th>Answer</th><th>Detail</th></tr></thead>
              <tbody>
                {[
                  ["Longest river in India","Ganga","2525 km"],
                  ["Longest Peninsular river","Godavari","1465 km — 'South Ganga'"],
                  ["Largest basin in India","Ganga basin","~8.6 lakh sq km"],
                  ["Longest earthen dam","Hirakud Dam","26 km, Mahanadi, Odisha, 1956"],
                  ["Largest reservoir in Deccan","Srisailam","616 TMC, Krishna, TS-AP joint"],
                  ["Largest river island (world)","Majuli","Brahmaputra, Assam, ~880 sq km"],
                  ["Largest delta (world)","Sundarbans","Ganga + Brahmaputra, India-Bangladesh"],
                  ["World's largest LIS","Kaleshwaram","Godavari, Telangana"],
                  ["River — Hyderabad water supply","Musi + Manjeera","Osman Sagar/Himayat Sagar + Singur Dam"],
                ].map(([s,a,d]) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td className="cell-amber">{a}</td>
                    <td style={{ color: "var(--text-muted)" }}>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function PartMemory() {
  return (
    <div>
      <SectionHeader num="Part 05" title="Memory Hacks & Mnemonics" sub="Lock in the data with mnemonics, analogies and mental anchors built for TGPRB." />

      <MnemonicCard title="Mnemonic 01 — Godavari Tributaries in Telangana" phrase="P·I·M·M·K·M">
        <strong>P</strong>ranhita → <strong>I</strong>ndravati → <strong>M</strong>anjeera → <strong>M</strong>anair → <strong>K</strong>innerasani → <strong>M</strong>usi<br />
        <em style={{ color: "var(--text-muted)" }}>"Pretty Indian Men Make Kinetic Music"</em>
      </MnemonicCard>

      <MnemonicCard title="Mnemonic 02 — West-Flowing Peninsular Rivers (Rift Valley)" phrase="Na-Ta go West">
        <strong>Na</strong>rmada + <strong>Ta</strong>pi — both flow WEST into Arabian Sea through rift valleys.<br />
        All other major Peninsular rivers flow EAST into Bay of Bengal.<br />
        <em style={{ color: "var(--text-muted)" }}>"Na-Ta: the rebels who went West."</em>
      </MnemonicCard>

      <MnemonicCard title="Mnemonic 03 — Radial Drainage from Amarkantak" phrase="SNaM from Amarkantak">
        <strong>S</strong>on → <strong>N</strong>armada → <strong>M</strong>ahanadi — all three originate from Amarkantak Plateau and radiate outward.<br />
        <em style={{ color: "var(--text-muted)" }}>"Three rivers born from the same hilltop."</em>
      </MnemonicCard>

      <MnemonicCard title="Mnemonic 04 — Telangana's Big Three Dams (all on Krishna)" phrase="SaNaJu">
        <strong>S</strong>risailam (616 TMC) → <strong>Na</strong>garjuna Sagar (312 TMC) → <strong>Ju</strong>rala (8.5 TMC)<br />
        All three on the <strong>Krishna</strong> river. Descending capacity.<br />
        <em style={{ color: "var(--text-muted)" }}>"Three brothers on Krishna river."</em>
      </MnemonicCard>

      <Reveal>
        <div className="dbl-bezel">
          <div className="dbl-bezel-inner p-5">
            <h3 className="mb-4" style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)" }}>📌 Quick-Recall Anchors</h3>
            <Ul items={[
              <><strong>Godavari</strong> = "South Ganga" | Largest Peninsular | Origin: Nasik | TS tributaries: Pranhita, Manjeera, Manair</>,
              <><strong>Krishna</strong> = 2nd longest Peninsular | Bachawat Tribunal | Big 3 dams: Srisailam, Nagarjuna Sagar, Jurala</>,
              <><strong>Musi</strong> = Passes through Hyderabad | Hussain Sagar / Osman Sagar / Himayat Sagar</>,
              <><strong>Manjeera</strong> = Tributary of Godavari | Singur Dam (drinking water Hyderabad)</>,
              <><strong>Kaleshwaram</strong> = Godavari | World's largest LIS | Medigadda barrage | 45 lakh acres</>,
              <><strong>Hussain Sagar</strong> = Built 1562 | Rock of Gibraltar Buddha | Hyderabad-Secunderabad connector</>,
            ]} />
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ─────────────────────────── main page ─────────────────────────── */
const parts: Record<string, React.ReactNode> = {
  intro:  <PartIntro />,
  theory: <PartTheory />,
  visual: <PartVisual />,
  data:   <PartData />,
  memory: <PartMemory />,
  quiz:   <Quiz />,
};

export default function Home() {
  const [active, setActive] = useState("intro");

  const handleNav = (part: string) => {
    setActive(part);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-dvh" style={{ background: "var(--bg)" }}>
      {/* Floating glass nav */}
      <div className="pt-5">
        <Nav active={active} onNav={handleNav} />
      </div>

      {/* Hero — always visible */}
      <div className="mt-6">
        <Hero />
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-5"><hr className="section-rule" /></div>

      {/* Part content with AnimatePresence */}
      <div className="mx-auto max-w-6xl px-5 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {parts[active]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer
        className="mono border-t py-5 text-center text-[0.72rem] tracking-widest"
        style={{ background: "var(--bg-alt)", borderColor: "var(--border)", color: "var(--text-muted)" }}
      >
        TGPRB Exam Tutor &nbsp;·&nbsp; Drainage System &amp; Water Bodies &nbsp;·&nbsp; Module v3.0
      </footer>
    </main>
  );
}
