(window.MODULES ||= []).push({
  id: 'ground2', icon: '🔩', title: 'Grounding & Bonding: More Rules',
  blurb: 'Which systems must be grounded, the neutral at the service, no neutral-to-ground on the load side, what equipment must be grounded, and replacement receptacles.',
  lessons: [
    {
      id: 'systems', title: 'Which systems are grounded, and which wire', html: `
<h3>AC systems of 50 to 1000 V must be grounded if [[250.20(B)]]:</h3>
<ol>
<li>The system can be grounded so the ungrounded conductors are <b>150 V or less to ground</b> (120/240 V single-phase, 208Y/120 V).</li>
<li>It's <b>3-phase, 4-wire wye</b> with the neutral used as a circuit conductor (480Y/277 V).</li>
<li>It's <b>3-phase, 4-wire delta</b> with the midpoint of one winding used as a circuit conductor (the high-leg delta).</li>
</ol>
<h3>Which conductor gets grounded [[250.26]]</h3>
<ul>
<li>Single-phase, 2-wire: one conductor.</li>
<li>Single-phase, 3-wire: the <b>neutral</b>.</li>
<li>Multiphase with one wire common to all phases: the <b>neutral</b>.</li>
<li>Multiphase with one phase grounded (corner-grounded delta): <b>that phase</b>.</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:250-6]]
[[fig:250-7]]
[[fig:250-8]]
[[fig:250-9]]
[[fig:250-1]]
[[fig:250-2]]
[[fig:250-3]]
[[fig:250-4]]
[[fig:250-5]]
[[fig:250-10]]
[[fig:250-11]]
[[fig:250-12]]
[[fig:250-13]]
[[fig:250-14]]
[[fig:250-15]]
[[fig:250-16]]
[[fig:250-45]]
[[fig:250-46]]
[[fig:250-47]]
[[fig:250-48]]
[[fig:250-49]]
[[fig:250-50]]
[[fig:250-51]]
[[fig:250-52]]
[[fig:250-53]]
[[fig:250-54]]
[[fig:250-55]]
[[fig:250-56]]
[[fig:250-57]]
[[fig:250-58]]
[[fig:250-59]]
[[fig:250-60]]
[[fig:250-61]]
[[fig:250-62]]
[[fig:250-63]]
[[fig:250-64]]
[[fig:250-65]]
[[fig:250-66]]
[[fig:250-67]]
[[fig:250-68]]
[[fig:250-69]]
[[fig:250-70]]
[[fig:250-71]]
[[fig:250-72]]
[[fig:250-73]]
[[fig:250-74]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More rules from Mike Holt Vol. 1 (2026-verified)</h3>
<p class="dim small">Rules not detailed above; each 2026 NEC section button opens the page in the Code Book.</p>
<ul><li><b>Scope</b> [[250.1]]: Article 250 covers the general requirements for the grounding and bonding of electrical installations. ►Figure 250-1 Service Grounding and Bonding 250. 1 Scope Transformer Copyright 2020, www.MikeHolt.com Legend EGG: Equipment Grounding Conductor GEC: Groundin</li>
<li><b>Objectionable Current, Improper Operation of Electronic Equipment</b> [[250.6]]: I,)</li>
<li><b>Connection of Grounding</b> [[250.8]]: and Bonding Connectors (A) Permitted Methods. Equipment grounding conductors, grounding electrode conductors, and bonding jumpers must be connected by one or more of the following methods: (1) Listed pressure connectors (2) Terminal bars (3) Pressure connector</li>
<li><b>Protection of Ground Clamps and Fittings</b> [[250.10]]: Ground clamps and fittings subject to physical damage must be protected. ►Figure 250-42 EGCs, GECs, and bonding conductors can be connected by self-tapping machine screws that engage at least two threads in the enclosure. Legend EGC: Equipment Grounding Conduc</li>
<li><b>Ungrounded Systems</b> [[250.21]]: (B) Ground Detectors. Ungrounded alternating-current systems from 50V to 1,000V or less are not required to be grounded if: (1) The ungrounded systems operating between 120V and 1,000V as permitted in 250.21 (A) have ground detectors installed on the system. (</li>
<li><b>Legeod</b> [[250.21(C)]]: EGC: Equipment Grounding Conductor GEC: Grounding Bectrode Conductor SBJ: System Bonding Jumper SSBJ: Supp!y-Slde Bonding Jumper Transformer Disconnect CAUTION Ungrounded System Operating - Volts Between Conductors Ungrounded systems must be legibly marked "Ca</li>
<li><b>Service Rated</b> [[250.28(A)]]: Transfer Switch Bonding Jumper of the Wire Type The bonding jumper can be a wire. bus. or screw and can be made of copper. copper-clad aluminum or aluminum. Copyright 2020, www.MikeHolt.com Mike Holt Enterprises • www.MikeHolt.com • 888.NEC.CODE (632.2633) I 2</li>
<li><b>Note 1</b> [[250.30]]: Service Rated T/S Generator - (Not SDS) ST j N ƫ Ƭ ƭ Ʈ Ư - ư Ʊ Ʋ -=-- - Ƴ E- GC ƴ Ƶ Panelboard legend EGC: Equipment Grounding Conductor GEC: Grounding Electrode Conductor MBJ: Main Bonding Jumper N: Neutral A generator with a transfer switch that does not ope</li>
<li><b>Panel</b> [[250.30(C)]]: An SBJ must be installed at the transformer's secondary neutral and a GEC must be run from there to one or more grounding electrodes in compliance with 250.50. ►Figure 250-89 Generator with Integral Disconnect, Outdoors System Bonding Jumper at Generator Copyr</li>
<li><b>Ex ̀́</b> [[250.32(A)]]: "7!':;=-.,,.,___ A grounding electrode is not required for a building supplied by a single branch circuit or multiwire branch circuit. ► Figure 250-95 (B) Grounded Systems (Equipment Grounding Conductor). (1 ) To clear a ground fault and remove dangerous volta</li>
<li><b>Generators-Portable and</b> [[250.34]]: Vehicle- or Trailer-Mounted --------- (A) Portable Generators. A portable generator is not required to be connected to a grounding electrode (grounded) where all the following conditions are met: (1) The generator only supplies equipment and/or receptacles mou</li>
<li><b>High-Impedance Grounded Systems</b> [[250.36]]: High-impedance grounded three-phase systems up to 1 ,000V are permitted where all the following conditions are met: ►Figure 250-102 (1 ) Conditions of maintenance and supervision ensure that only qual- ified persons service the installation. (2) Ground detecto</li>
<li><b>Grounding Electrode System</b> [[250.50]]: A grounding electrode system is comprised of bonding together the grounding electrodes described in 250.52(A)(1 ) through (A)(7) that are present at a building or structure. ►Figure 250-104 Grounding Electrodes</li>
<li><b>Grounding Electrode</b> [[250.53]]: Installation Requirements (A) Ground Rods. DISCONNECT DISCONliECT (1) Below Permanent Moisture Level. If practicable, rod, pipe, and plate electrodes must be embedded below the permanent moisture level and must be free from nonconductive coatings such as paint</li>
<li><b>Auxiliary Grounding Electrodes</b> [[250.54]]: Grounding electrodes that are not required by the NEC are called "auxil­ iary electrodes" and can be connected to the equipment grounding conductors. Since they serve no purpose related to the electrical safety addressed by the Code, they have no NEC requireme</li>
<li><b>Common Grounding Electrode</b> [[250.58]]: Where more than one alternating-current system is connected to a grounding electrode at a building, the same grounding electrode must be used for all systems. ►Figure 250-137276 I Mike Holt's Illustrated Guide to Understanding the 2020 National Electrical Code</li>
<li><b>Grounding Electrode Conductor</b> [[250.68]]: and Bonding Jumper Connection to Grounding Electrodes (A) Accessibility. The mechanical elements used to terminate a grounding electrode conductor or bonding jumper to a grounding electrode must be accessible. ►Figure 250-155 Ex 1: The termination is not requi</li>
<li><b>Service Raceways and Enclosures</b> [[250.80]]: Metal enclosures and raceways containing service conductors must be bonded to the service neutral conductor if the electrical system is grounded.</li>
<li><b>General</b> [[250.90]]: Bonding must be provided where necessary to ensure electrical continuity and the capacity to conduct safely any fault current likely to be imposed</li>
<li><b>Bonding Equipment</b> [[250.92]]: Containing Service Conductors (A) Metal Raceways and Enclosures. The metal parts of equip­ ment indicated below must be bonded together in accordance with 250.92(8). ►Figure 250-168 Mike Holt Enterprises • www.MikeHolt.com • 888.NEC.C0DE (632.2633) I 285250.92</li>
<li><b>Metal</b> [[250.92(A)]]: Raceways ,---:=;'T°i'Д:=B.Е Legend mam.=i lmD̩ Metal raceways and enclosures containing service conductors must be bonded in accordance with 250.92(8). Copyright 2020, www.MlkeHolt.com ̦ ---- ----̧̨ --'----------- ► Figure 250-168 (1) Metal raceways containing</li>
<li><b>Bonding Communications Systems</b> [[250.94]]: A bonding termination device must be provided for communications systems in accordance with (A) and (B).</li>
<li><b>Bonding Other Enclosures</b> [[250.96]]: {A) Effective Ground-Fault Current Path. Metal parts intended to serve as equipment grounding conductors including raceways, cables, equipment, and enclosures must be bonded together to ensure they have the capacity to safely conduct any fault current likely t</li>
<li><b>Bonding Loosely Jointed Metal Raceways</b> [[250.98]]: Expansion, expansion-deflection, or deflection fittings and telescoping sections of metal raceways must be made electrically continuous using equipment bonding jumpers. ►Figure 250-186 telescoping sections of metal raceways electrically continuous by the use o</li>
<li><b>Metal Enclosures</b> [[250.109]]: ---------- Metal enclosures can be used to connect bonding jumpers or equipment grounding conductors ( or both) together to become part of an effective ground-fault current path. Metal covers and metal fittings attached to these metal enclosures are considered</li>
<li><b>Types of Equipment</b> [[250.118]]: Grounding Conductors The equipment grounding conductor can be any one of the following types: ►Figure 250-209 Note: The equipment grounding conductor is intended to serve as part of the effective ground-fault current path [Article 100). ►Figure 250-210 Groundi</li>
<li><b>Equipment Grounding</b> [[250.120]]: Conductor Installation An equipment grounding conductor must be installed as follows: (A) Fittings Made Tight. For raceways, cable trays, cable armor, cablebus framework, or cable sheaths, the fittings and terminations must be made tight using suitable tools.</li>
<li><b>Sizing Equipment Grounding Conductors</b> [[250.122]]: equipment grounding conductor is subject to physical damage, it (A) General. Equipment grounding conductors must be sized not must be installed within a raceway or cable. smaller than shown in Table 250.122; however, the equipment grounding conductor is not re</li>
<li><b>Equipment Connected by</b> [[250.134]]: Permanent Wiring Methods Except as permitted for services or separately derived systems [250.142(A)], metal parts of equipment, raceways, and enclosures must be connected to an equipment grounding conductor by any of the following methods: (D_Equipment Groundi</li>
<li><b>Cord-and-Plug-Connected</b> [[250.138]]: (A) Equipment Grounding Conductor. Metal parts of cord-and­ plug-connected equipment must be connected to an equipment grounding conductor that terminates to a grounding-type attachment plug. ►Figure 250-239 Equipment Grounding Conductor 250. 138(A) Metal part</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'service', title: 'The neutral and the bond at the service (250.24)', html: `
<ul>
<li>The <b>grounding electrode conductor</b> connects to the grounded service conductor at <b>any accessible point</b> from the load end of the service drop or lateral to the neutral terminal or bus at the service disconnect ([[250.24(A)]](1)).</li>
<li>Transformer <b>outside</b> the building: at least one <b>more</b> grounding connection from the neutral to an electrode, at the transformer or elsewhere outside ([[250.24(A)]](2)).</li>
<li>If the main bonding jumper is a wire or busbar, the GEC can land on the <b>equipment grounding bar</b> where the jumper connects ([[250.24(A)]](4)).</li>
<li><b>No neutral-to-ground connection on the load side</b> of the service disconnect, except where Article 250 allows it ([[250.24(B)]]). This is why neutrals and grounds are separated in every subpanel.</li>
<li>The main bonding jumper is <b>unspliced</b> and connects the EGCs and the disconnect enclosure to the neutral ([[250.24(C)]]).</li>
<li>The <b>neutral must be brought to every service disconnect</b> even if no line-to-neutral loads are served ([[250.24(D)]]). Minimum size: [[Table 250.102(C)(1)]]. Paralleled in several raceways: a neutral in each raceway, each sized by that table but <b>not smaller than 1/0 AWG</b>.</li>
<li>The GEC is sized from [[Table 250.66]] ([[250.24(E)]]).</li>
<li>GEC material: copper, aluminum, copper-clad aluminum (or items in 250.68(C)); solid or stranded; insulated, covered, or bare ([[250.62]]).</li>
</ul>
<div class="test"><b>For the test</b>"Load-side neutral bonding" questions: the answer is almost always that it's <b>not permitted</b> after the service disconnect ([[250.24(B)]], [[250.142(B)]]). The exceptions are separately derived systems (250.30) and some existing detached buildings (250.32).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:250-30]]
[[fig:250-31]]
[[fig:250-32]]
[[fig:250-33]]
[[fig:250-17]]
[[fig:250-18]]
[[fig:250-19]]
[[fig:250-20]]
[[fig:250-21]]
[[fig:250-22]]
[[fig:250-23]]
[[fig:250-24]]
[[fig:250-25]]
[[fig:250-26]]
[[fig:250-27]]
[[fig:250-28]]
[[fig:250-75]]
[[fig:250-76]]
[[fig:250-77]]
[[fig:250-78]]
[[fig:250-79]]
[[fig:250-80]]
[[fig:250-81]]
[[fig:250-82]]
[[fig:250-83]]
[[fig:250-84]]
[[fig:250-85]]
[[fig:250-86]]
[[fig:250-87]]
[[fig:250-88]]
[[fig:250-89]]
[[fig:250-90]]
[[fig:250-91]]
[[fig:250-92]]
[[fig:250-93]]
[[fig:250-94]]
[[fig:250-95]]
[[fig:250-96]]
[[fig:250-97]]
[[fig:250-98]]
[[fig:250-99]]
[[fig:250-100]]
[[fig:250-101]]
[[fig:250-102]]
[[fig:250-103]]
[[fig:250-104]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'equipment', title: 'What equipment must be grounded', html: `
<h3>Fixed equipment [[250.110]]</h3>
<p>Exposed metal parts of fixed equipment likely to become energized must be connected to an EGC if any of these apply:</p>
<ul>
<li>Within <b>8 ft vertically or 5 ft horizontally</b> of ground or grounded metal and subject to contact by people.</li>
<li>In a <b>wet or damp</b> location and not isolated.</li>
<li>In electrical contact with metal; in a hazardous location; supplied by a metal-clad, metal-sheathed, or metal-raceway wiring method.</li>
</ul>
<h3>Cord-and-plug equipment [[250.114]]</h3>
<p>Grounded when it's in a hazardous location, operates <b>over 150 V to ground</b>, and in the other cases listed. Listed tools and appliances protected by <b>double insulation</b> (and marked that way) don't need an EGC in the listed cases.</p>
<h3>Other enclosures [[250.86]]</h3>
<p>Metal enclosures and raceways for <b>non-service</b> conductors must be connected to the EGC (with narrow exceptions for short additions to old NM or knob-and-tube).</p>
<h3>Never use the neutral as a ground downstream [[250.142(B)]]</h3>
<p>Don't connect the grounded conductor to equipment metal on the load side of the service disconnect (or a separately derived system's disconnect). Exception: existing ranges and dryers wired the old 3-wire way under 250.140.</p>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:250-150]]
[[fig:250-151]]
[[fig:250-152]]
[[fig:250-155]]
[[fig:250-160]]
[[fig:250-29]]
[[fig:250-34]]
[[fig:250-35]]
[[fig:250-36]]
[[fig:250-37]]
[[fig:250-38]]
[[fig:250-39]]
[[fig:250-40]]
[[fig:250-41]]
[[fig:250-42]]
[[fig:250-43]]
[[fig:250-44]]
[[fig:250-105]]
[[fig:250-106]]
[[fig:250-107]]
[[fig:250-108]]
[[fig:250-109]]
[[fig:250-110]]
[[fig:250-111]]
[[fig:250-112]]
[[fig:250-113]]
[[fig:250-114]]
[[fig:250-115]]
[[fig:250-116]]
[[fig:250-117]]
[[fig:250-118]]
[[fig:250-119]]
[[fig:250-120]]
[[fig:250-121]]
[[fig:250-122]]
[[fig:250-123]]
[[fig:250-124]]
[[fig:250-125]]
[[fig:250-126]]
[[fig:250-127]]
[[fig:250-128]]
[[fig:250-129]]
[[fig:250-130]]
[[fig:250-131]]
[[fig:250-132]]
[[fig:250-133]]
[[fig:250-134]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'replace', title: 'Adding a ground to an old outlet (250.130(C))', html: `
<p>Replacing a two-prong receptacle with a grounding-type one, or extending an old circuit, the new EGC can connect to:</p>
<ol>
<li>Any accessible point on the <b>grounding electrode system</b>.</li>
<li>Any accessible point on the <b>grounding electrode conductor</b>.</li>
<li>The <b>equipment grounding bar</b> in the panel where that circuit starts.</li>
<li>An EGC of <b>another branch circuit</b> that starts from the same enclosure.</li>
</ol>
<p>(Or use a GFCI in place of a missing ground, under the replacement rules in [[406.12(D)]].)</p>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:250-180]]
[[fig:250-181]]
[[fig:250-182]]
[[fig:406-1]]
[[fig:406-2]]
[[fig:406-3]]
[[fig:406-4]]
[[fig:406-5]]
[[fig:406-6]]
[[fig:406-7]]
[[fig:406-8]]
[[fig:406-9]]
[[fig:406-10]]
[[fig:406-11]]
[[fig:406-12]]
[[fig:406-13]]
[[fig:406-14]]
[[fig:406-15]]
[[fig:406-16]]
[[fig:406-17]]
[[fig:406-18]]
[[fig:406-19]]
[[fig:406-20]]
[[fig:406-21]]
[[fig:406-22]]
[[fig:406-23]]
[[fig:406-24]]
[[fig:406-25]]
[[fig:406-26]]
[[fig:406-27]]
[[fig:406-28]]
[[fig:406-29]]
[[fig:406-30]]
[[fig:406-31]]
[[fig:406-32]]
[[fig:406-33]]
[[fig:406-34]]
[[fig:406-35]]
[[fig:406-36]]
[[fig:406-37]]
[[fig:406-38]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More rules from Mike Holt Vol. 1 (2026-verified)</h3>
<p class="dim small">Rules not detailed above; each 2026 NEC section button opens the page in the Code Book.</p>
<ul><li><b>Scope</b> [[406.1]]: Article 406 covers the rating, type, and installation of receptacles and attachment plugs. ►Figure 406-1 Receptacles and Attachment Plugs (Caps) 406. 1 Scope Copyright 2020, www.MikeHoll.com Article 406 covers the rating, type, and installation of receptacles</li>
<li><b>Definition</b> [[406.2]]: A housing shield (hood) over a faceplate for flush­ mounted wiring devices, or an integral component of an outlet box or a faceplate for flush-mounted wiring devices, commonly known as a "bubble cover." ►Figure 406-2406.3 Receptacle Rating and Type (A) Recepta</li>
<li><b>Grounding-Type Receptacle</b> 406.4(A): With Bonding Jumper Self-Grounding Type No Bonding Jumper Copyright 2020, www.MikeHolt.com Receptacles installed on 15A and 20A branch circuits must be of the grounding type. ►Figure 406-7 Multiple Receptacle Rating 210.21(8)(3) Comment Copyright 2020, www.Mik</li>
<li><b>Copyright 2020, www.MikeHolt.com</b> 406.4(C): The EGC contacts of receptacles must be connected to the EGC of the circuit supplying the receptacle. Note: For installation requirements for reducing electromagnetic inter­ ference, see 250.146(0). The branch-circuit wiring method must include or provide an e</li>
<li><b>Receptacle Mounting</b> 406.5: Receptacles must be installed in outlet boxes that are securely fastened in place in accordance with 314.23.</li>
<li><b>Copyright 2020, www.MikeHolt.com</b> 406.5(J): Receptacles must not be in enclosures with other devices if the voltage between devices exceeds 300V unless the devices are separated by an identified barrier. ►Figure 406-22406.6 Receptacle Faceplates Faceplates for receptacles must completely cover the outle</li></ul>
<!--MH_RULES_END-->`
    }
  ],
  questions: [
    { l: 'systems', q: 'An ac system must be grounded if it can be grounded so the ungrounded conductors are no more than ___ to ground.', c: ['150 V', '120 V', '277 V', '50 V'], w: '250.20(B)(1).', r: '250.20(B)' },
    { l: 'systems', q: 'A 480Y/277 V, 3-phase, 4-wire system with the neutral used as a circuit conductor:', c: ['Must be grounded', 'May be ungrounded', 'Must be impedance grounded', 'Is never grounded'], w: '250.20(B)(2).', r: '250.20(B)' },
    { l: 'systems', q: 'In a single-phase, 3-wire system, the conductor to be grounded is:', c: ['The neutral', 'Either hot', 'The high leg', 'None'], w: '250.26(2).', r: '250.26' },
    { l: 'systems', q: 'In a corner-grounded delta system, the grounded conductor is:', c: ['One phase conductor', 'The neutral', 'The midpoint tap', 'The EGC'], w: '250.26(4).', r: '250.26' },
    { l: 'service', q: 'Can the neutral be bonded to equipment grounding conductors in a subpanel fed from the service?', c: ['No, not on the load side of the service disconnect', 'Yes, always', 'Only with a green screw', 'Only if the subpanel is over 100 A'], w: '250.24(B); 250.142(B).', r: '250.24(B)' },
    { l: 'service', q: 'When the service transformer is outside the building, the neutral needs:', c: ['At least one additional grounding connection outside the building', 'No grounding connection at all', 'A second main bonding jumper inside', 'A GFPE'], w: '250.24(A)(2).', r: '250.24(A)' },
    { l: 'service', q: 'The main bonding jumper must be:', c: ['Unspliced', 'Spliced at the meter', 'Smaller than 8 AWG', 'Insulated green'], w: '250.24(C).', r: '250.24(C)' },
    { l: 'service', q: 'Must the neutral be brought to the service disconnect if there are no line-to-neutral loads?', c: ['Yes', 'No', 'Only for 3-phase', 'Only over 400 A'], w: '250.24(D): the grounded conductor shall be routed to each service disconnect.', r: '250.24(D)' },
    { l: 'service', q: 'Paralleled service neutrals in separate raceways must each be at least:', c: ['1/0 AWG', '4 AWG', '2 AWG', '6 AWG'], w: '250.24(D)(2).', r: '250.24(D)' },
    { l: 'service', q: 'The minimum size of the service neutral in a single raceway comes from:', c: ['Table 250.102(C)(1)', 'Table 250.122', 'Table 250.66', 'Table 310.16 only'], w: '250.24(D)(1).', r: '250.24(D)', t: 'find' },
    { l: 'service', q: 'Can a grounding electrode conductor be bare stranded copper?', c: ['Yes: solid or stranded, insulated, covered, or bare', 'No, must be insulated', 'No, must be solid', 'Only aluminum'], w: '250.62.', r: '250.62' },
    { l: 'equipment', q: 'Fixed equipment must be grounded if it is within ___ vertically of ground or grounded metal and can be touched.', c: ['8 ft', '5 ft', '6 ft 7 in.', '10 ft'], w: '250.110(1): 8 ft vertically or 5 ft horizontally.', r: '250.110' },
    { l: 'equipment', q: 'Fixed equipment must be grounded if it is within ___ horizontally of ground or grounded metal and can be touched.', c: ['5 ft', '8 ft', '3 ft', '6 ft'], w: '250.110(1).', r: '250.110' },
    { l: 'equipment', q: 'Cord-and-plug equipment operating over ___ to ground must have its metal parts grounded (unless an exception applies).', c: ['150 V', '120 V', '50 V', '300 V'], w: '250.114(2).', r: '250.114' },
    { l: 'equipment', q: 'A listed double-insulated drill doesn\'t need an EGC if it is:', c: ['Distinctively marked as double-insulated', 'Used outdoors', 'Under 10 A', 'Cordless'], w: '250.114 Exception.', r: '250.114' },
    { l: 'equipment', q: 'Metal raceways for feeders and branch circuits (not service) must be:', c: ['Connected to the equipment grounding conductor', 'Connected to the neutral', 'Left floating', 'Painted green'], w: '250.86.', r: '250.86' },
    { l: 'replace', q: 'When adding a grounding-type receptacle to an old ungrounded outlet, the new EGC can connect to:', c: ['The equipment grounding bar in the panel where the circuit starts', 'The neutral in the box', 'A water pipe anywhere in the building', 'The metal box only'], w: '250.130(C)(3).', r: '250.130(C)' },
    { l: 'replace', q: 'Can that new EGC connect to an EGC of another branch circuit from the same panel?', c: ['Yes', 'No', 'Only in dwellings', 'Only with a GFCI'], w: '250.130(C)(4).', r: '250.130(C)' },
  
    { t: 'find', l: 'systems', q: 'Where in the 2026 NEC is "Scope"?', c: ['250.1', '250.148', '250.96', '250.114'], w: 'Auto-generated from Mike Holt Vol. 1 (250.1).', r: '250.1' },
    { t: 'find', l: 'systems', q: 'Where in the 2026 NEC is "Objectionable Current, Improper Operation of Electronic Equipment"?', c: ['250.6', '250.112', '250.25', '250.66'], w: 'Auto-generated from Mike Holt Vol. 1 (250.6).', r: '250.6' },
    { t: 'find', l: 'systems', q: 'Where in the 2026 NEC is "Connection of Grounding"?', c: ['250.8', '250.6', '250.120', '250.167'], w: 'Auto-generated from Mike Holt Vol. 1 (250.8).', r: '250.8' },
    { t: 'find', l: 'systems', q: 'Where in the 2026 NEC is "Protection of Ground Clamps and Fittings"?', c: ['250.10', '250.126', '250.100', '250.109'], w: 'Auto-generated from Mike Holt Vol. 1 (250.10).', r: '250.10' },
    { t: 'find', l: 'systems', q: 'Where in the 2026 NEC is "Ungrounded Systems"?', c: ['250.21', '250.6', '250.100', '250.86'], w: 'Auto-generated from Mike Holt Vol. 1 (250.21).', r: '250.21' },
    { t: 'find', l: 'systems', q: 'Where in the 2026 NEC is "Legeod"?', c: ['250.21(C)', '250.54', '250.4', '250.66'], w: 'Auto-generated from Mike Holt Vol. 1 (250.21(C)).', r: '250.21(C)' },
    { t: 'find', l: 'replace', q: 'Where in the 2026 NEC is "Scope"?', c: ['406.1', '406.3', '406.12', '406.11'], w: 'Auto-generated from Mike Holt Vol. 1 (406.1).', r: '406.1' },
    { t: 'find', l: 'replace', q: 'Where in the 2026 NEC is "Definition"?', c: ['406.2', '406.1', '406.16', '406.40'], w: 'Auto-generated from Mike Holt Vol. 1 (406.2).', r: '406.2' },
  ]
});
