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
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[250.1]]: Scope. This article covers general requirements for grounding and bonding of electrical installations not over 1000 volts ac, 1500 volts de, nominal, and the following specific requirements: (1) Systems, circuits, and equipment required, permitted, or not permitted to be…</li><li><b>Objectionable Current, Improper Operation of Electronic Equipment</b> [[250.6]]: Objectionable Current. (A) Arrangement to Prevent Objectionable Current. The grounding and bonding of electrical systems, circuit conduc- tors, surge arresters, surge-protective devices, and conductive normally non-current-carrying metal parts of equipment shall be installed and…</li><li><b>Connection of Grounding</b> [[250.8]]: Connection of Grounding and Bonding Equipment. (A) Permitted Methods. Equipment grounding conductors, grounding electrode conductors, bonding jumpers, and grounding and bonding terminations shall be connected by one or more of the following means: (1) _ Listed pressure…</li><li><b>Protection of Ground Clamps and Fittings</b> [[250.10]]: Protection of Ground Clamps and Fittings. Ground clamps or other fittings exposed to physical damage shall be enclosed in metal, wood, or equivalent protective covering.</li><li><b>Ungrounded Systems</b> [[250.21]]: Alternating-Current (ac) Systems of 50 Volts to 1000 Volts Not Required to Be Grounded. (A) General. The following ac systems of 50 volts to 1000 volts shall be permitted to be grounded but shall not be required to be grounded: (1) Electrical systems used exclusively to supply…</li><li><b>Legeod</b> [[250.21(C)]]: 250.21 (C) Marking. Ungrounded systems shall be legibly marked “Caution: Ungrounded System Operating — Volts Between Conductors” at the source or first disconnecting means of the system.</li><li><b>Service Rated</b> [[250.28(A)]]: 250.28 (A) Material. Main bonding jumpers and system bonding jumpers shall be of copper, aluminum, copper-clad aluminum, or other corrosion-resistant material. A main bonding jumper and a system bonding jumper shall be a wire, bus, screw, or similar suitable conductor. (B)…</li><li><b>Note 1</b> [[250.30]]: Grounding Separately Derived ac Systems. In addition to complying with 250.30(A) for grounded systems, or as provi- ded in 250.30(B) for ungrounded systems, separately derived systems shall comply with 250.20, 250.21, or 250.26, as applica- ble. Multiple power sources of the…</li><li><b>Panel</b> [[250.30(C)]]: 250.30 (C) Outdoor Source. If the source of the separately derived system is located outside the building or structure supplied, a grounding electrode connection shall be made at the source location to one or more grounding electrodes in accordance with 250.50. In addition, the…</li><li><b>Ex ̀́</b> [[250.32(A)]]: 250.32 (A) Grounding Electrode Systems and Grounding Electrode Conductors. Buildings or structures supplied by feeders or branch circuits shall have grounding electrode systems and grounding electrode conductors installed in accordance with Article 250 Part III. Exception: A…</li><li><b>Generators-Portable and</b> [[250.34]]: Portable, Vehicle-Mounted, and _ Trailer-Mounted Generators. (A) Portable Generators. The frame of a portable generator shall not be required to be connected to a grounding electrode as defined in 250.52 for a system supplied by the generator under both of the following…</li><li><b>High-Impedance Grounded Systems</b> [[250.36]]: Impedance Grounded Systems — 480 Volts to 1000 Volts. Impedance grounded systems in which a ground- ing impedance device, typically a resistor, limits the ground- fault current shall be permitted for 3-phase ac systems of 480 volts to 1000 volts if all the following conditions…</li><li><b>Grounding Electrode System</b> [[250.50]]: Grounding Electrode System. All grounding electrodes as described in 250.52(A)(1) through 250.52(A)(7) that are present at each building or structure served shall be bonded together to form the grounding electrode system. If none of these grounding electrodes exist, one or more…</li><li><b>Grounding Electrode</b> [[250.53]]: Metal components shall be encased by at least 50 mm (2 in.) of concrete and be located horizontally within that portion of a concrete foundation or footing that is in direct contact with the earth or within vertical foundations or structural components or members that are in…</li><li><b>Auxiliary Grounding Electrodes</b> [[250.54]]: Auxiliary Grounding Electrodes. One or more ground- ing electrodes shall be permitted to be connected to the equip- ment grounding conductors specified in 250.118 and shall not be required to comply with the electrode bonding require- ments of 250.50 or 250.53(C) or the…</li><li><b>Common Grounding Electrode</b> [[250.58]]: Common Grounding Electrode. If an ac system is connected to a grounding electrode in or at a building or struc- ture, the same electrode shall be used to ground conductor enclosures and equipment in or on that building or structure. If separate services, feeders, or branch…</li><li><b>Grounding Electrode Conductor</b> [[250.68]]: Grounding Electrode Conductor and Bonding Jumper Connection to Grounding Electrodes. The connection of a grounding electrode conductor at the service, at each building or structure where supplied by a feeder(s) or branch circuit(s), or at a separately derived system and…</li><li><b>Service Raceways and Enclosures</b> [[250.80]]: Service Raceways and Enclosures. Metal enclosures and raceways for service conductors and equipment shall be connected to the grounded conductor if the electrical system is grounded or to the grounding electrode conductor for electri- cal systems that are not grounded.…</li><li><b>General</b> [[250.90]]: General. Bonding shall be provided if necessary to ensure electrical continuity and the capacity to conduct safely any fault current likely to be imposed.</li><li><b>Bonding Equipment</b> [[250.92]]: Services. (A) Bonding of Equipment for Services. The normally non- current-carrying metal parts of equipment indicated in the following shall be bonded together: (1) All raceways, cable trays, cablebus framework, auxiliary gutters, or service cable armor or sheath that enclose,…</li><li><b>Metal</b> [[250.92(A)]]: 250.92 (A) Bonding of Equipment for Services. The normally non- current-carrying metal parts of equipment indicated in the following shall be bonded together: (1) All raceways, cable trays, cablebus framework, auxiliary gutters, or service cable armor or sheath that enclose,…</li><li><b>Bonding Communications Systems</b> [[250.94]]: Bonding for Communications Systems. Communica- tions system bonding conductor terminations shall be connec- ted in accordance with 250.94(A) or 250.94(B). (A) Intersystem Bonding Termination (IBT) Devices. Intersys- tem bonding termination (IBT) devices for connecting inter-…</li><li><b>Bonding Other Enclosures</b> [[250.96]]: Bonding Other Enclosures. (A) General. Metal raceways, cable trays, cable armor, cable sheath, enclosures, frames, fittings, and other metal non- current-carrying parts that are to serve as equipment ground- ing conductors, with or without the use of wire-type supplementary…</li><li><b>Bonding Loosely Jointed Metal Raceways</b> [[250.98]]: Bonding Loosely Jointed Metal Raceways. Expansion, expansion-deflection, or deflection fittings and_ telescoping sections of metal raceways shall be made electrically continuous by equipment bonding jumpers or other means.</li><li><b>Metal Enclosures</b> [[250.109]]: Metal and Nonmetallic Enclosures. Metal enclosures shall be permitted as part of the effective ground-fault current path in accordance with 250.109(A). Metal wiring methods used in nonmetallic boxes or enclosures shall be installed in accordance with 250.109(B). (A) Metal…</li><li><b>Types of Equipment</b> [[250.118]]: Types of Equipment Grounding Conductors. (A) Permitted. Each equipment grounding conductor run with or enclosing circuit conductors shall be one or more, or a combination, of the following as part of an effective ground- fault current path: (1) A copper, aluminum, or copper-clad…</li><li><b>Equipment Grounding</b> [[250.120]]: Equipment Grounding Conductor Installation. An equipment grounding conductor shall be installed in accord- ance with 250.120(A), 250.120(B), and 250.120(C). (A) Raceways, Cable Trays, Cable Armor, Cablebus, or Cable Sheaths. Equipment grounding conductors consisting of race-…</li><li><b>Sizing Equipment Grounding Conductors</b> [[250.122]]: Size of Equipment Grounding Conductors (EGCs). Copper, aluminum, or copper-clad aluminum equipment 250.122 grounding conductors (EGCs) of the wire type shall not be smaller than shown in Table 250.122 unless otherwise permit- ted by 250.122(A) through 250.122(I). (A) Not Larger…</li><li><b>Equipment Connected by</b> [[250.134]]: Equipment Fastened in Place or Connected by Perma- nent Wiring Methods (Fixed). Unless connected to the groun- ded circuit conductor as permitted by 250.32, 250.140, and 250.142, non-current-carrying metal parts of equipment, race- ways, and other enclosures, if grounded, shall…</li><li><b>Cord-and-Plug-Connected</b> [[250.138]]: Cord- and Plug-Connected Equipment. Non-current- carrying metal parts of cord- and plug-connected equipment, if required to be connected to an equipment grounding conduc- tor, shall be connected by one of the methods in 250.138(A) or 250.138(B). (A) By Means of an Equipment…</li></ul>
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
<li>The GEC is sized from [[Table 250.66]] per [[250.24(E)]]: verbatim 2026 NEC — "A grounding electrode conductor shall be used to connect the equipment grounding conductors, the service-equipment enclosures, and, if the system is grounded, the grounded service conductor to the grounding electrode(s) required by Article 250 Part III. This conductor shall be sized in accordance with 250.66."</li>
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
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[406.1]]: Scope. This article covers the rating, type, and installa- tion of wiring devices. <span class="dim small">2026 NEC: &quot;This article covers the rating, type, and installa-&quot;</span></li><li><b>Definition</b> [[406.2]]: Listing Requirements. Wiring devices shall be listed. <span class="dim small">2026 NEC: &quot;Wiring devices shall be listed.&quot;</span></li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'more2', title: 'More Art 250 — bonding piping, hazardous, over 250V, HC',
      html: `
<h3>Bonding piping & structural metal ([[250.104]])</h3>
<ul>
<li><b>Metal water piping system</b>: bonded to service equipment enclosure, grounded conductor at the service, grounding electrode conductor, or the one or more grounding electrodes. Bonding jumper sized per Table 250.102(C)(1) based on the largest ungrounded service conductor.</li>
<li><b>Other metal piping (gas, etc.)</b>: bonded where likely to become energized. Bonding jumper sized per [[Table 250.122]] based on the circuit that might energize the piping.</li>
<li><b>Exposed structural metal</b>: metal building framing that is interconnected, exposed, and likely to become energized shall be bonded.</li>
</ul>
<h3>Bonding at hazardous locations ([[250.100]])</h3>
<p>Regardless of voltage, electrical continuity of normally non-current-carrying metal parts of equipment, raceways, and other enclosures in <b>any hazardous (classified) location</b> is ensured by bonding methods of 250.92(B) — <b>not just locknuts</b>.</p>

<h3>Over 250 V to ground ([[250.97]])</h3>
<p>For circuits >250 V to ground, electrical continuity of metal raceways and cables with metal sheaths that contain any conductor other than service conductors: assured by one or more of: bonding jumpers around standard locknut connections; bonding bushings; wedge connectors; or other listed devices. (A standard locknut by itself at a KO is not adequate.)</p>

<h3>Grounded replacement of 2-wire receptacle ([[250.130(C)]])</h3>
<p>Where replacing a receptacle at an existing ungrounded-outlet location where no EGC exists:</p>
<ul>
<li>Option 1: replace with non-grounding-type (2-wire).</li>
<li>Option 2: replace with a GFCI and mark "No Equipment Ground."</li>
<li>Option 3: replace with grounding-type (3-wire) but connect its EGC terminal to an EGC run to any accessible point on the grounding electrode system per 250.50, the equipment grounding terminal bar in the enclosure where the branch circuit originates, or the grounded service conductor within the service equipment.</li>
</ul>

<h3>Equipment bonded if cord-and-plug ([[250.114]])</h3>
<p>Cord-and-plug connected equipment must have an EGC in the cord for: refrigerators, freezers, A/C; clothes washers, dryers, dishwashers; kitchen waste disposer; information technology equipment; aquarium equipment; hand-held motor-operated tools; portable hand lamps; equipment in wet/damp locations.</p>

<h3>Health care bonding ([[517.13]] cross-ref)</h3>
<p>In patient care spaces, branch circuits serving patient care rooms are installed in a metallic raceway or Type MC/AC cable with an outer metallic armor identified as an acceptable EGC. An insulated copper EGC is also run. Both provide redundant grounding paths.</p>

<div class="test"><b>For the test</b>Metal water pipe Table 250.102(C)(1) ([[250.104(A)]]). Other piping Table 250.122 ([[250.104(B)]]). Haz loc per 250.92(B) ([[250.100]]).</div>`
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
  
    { t: 'find', l: 'systems', q: 'Find the 2026 NEC rule on Scope: "This article covers general requirements for grounding and bonding of electrical…"', c: ['250.1', '250.148', '250.96', '250.114'], w: 'Auto-generated from Mike Holt Vol. 1 (250.1).', r: '250.1' },
    { t: 'find', l: 'systems', q: 'Find the 2026 NEC rule on Objectionable Current: "(A) Arrangement to Prevent Objectionable Current. The grounding and bonding of electrical…"', c: ['250.6', '250.112', '250.25', '250.66'], w: 'Auto-generated from Mike Holt Vol. 1 (250.6).', r: '250.6' },
    { t: 'find', l: 'systems', q: 'Find the 2026 NEC rule on Connection of Grounding and Bonding Equipment: "Equipment grounding conductors, grounding electrode conductors, bonding jumpers, and…"', c: ['250.8', '250.6', '250.120', '250.167'], w: 'Auto-generated from Mike Holt Vol. 1 (250.8).', r: '250.8' },
    { t: 'find', l: 'systems', q: 'Find the 2026 NEC rule on Protection of Ground Clamps and Fittings: "Ground clamps or other fittings exposed to physical damage shall be enclosed in metal,…"', c: ['250.10', '250.126', '250.100', '250.109'], w: 'Auto-generated from Mike Holt Vol. 1 (250.10).', r: '250.10' },
    { t: 'find', l: 'systems', q: 'Find the 2026 NEC rule that states: "Alternating-Current (ac) Systems of 50 Volts to 1000 Volts Not Required to Be Grounded.…"', c: ['250.21', '250.6', '250.100', '250.86'], w: 'Auto-generated from Mike Holt Vol. 1 (250.21).', r: '250.21' },
    { t: 'find', l: 'systems', q: 'Find the 2026 NEC rule that states: "250.21 (C) Marking. Ungrounded systems shall be legibly marked “Caution: Ungrounded…"', c: ['250.21(C)', '250.54', '250.4', '250.66'], w: 'Auto-generated from Mike Holt Vol. 1 (250.21(C)).', r: '250.21(C)' },
    { t: 'find', l: 'replace', q: 'Find the 2026 NEC rule on Scope: "This article covers the rating, type, and installa- tion of wiring devices"', c: ['406.1', '406.3', '406.12', '406.11'], w: 'Auto-generated from Mike Holt Vol. 1 (406.1).', r: '406.1' },
    { t: 'find', l: 'replace', q: 'Find the 2026 NEC rule on Listing Requirements: "Wiring devices shall be listed"', c: ['406.2', '406.1', '406.16', '406.40'], w: 'Auto-generated from Mike Holt Vol. 1 (406.2).', r: '406.2' },

    { l: 'more2', q: 'A metal water piping system is bonded with a jumper sized per:', c: ['Table 250.102(C)(1), based on largest ungrounded service conductor', 'Table 250.122, based on OCPD', 'Table 310.16', 'Always 6 AWG'], w: '250.104(A).', r: '250.104' },
    { l: 'more2', q: 'Other metal piping (e.g., gas) that might become energized is bonded with a jumper sized per:', c: ['Table 250.122, based on the circuit that might energize it', 'Table 250.102(C)(1)', 'Always 6 AWG', 'Table 310.16'], w: '250.104(B).', r: '250.104' },
    { l: 'more2', q: 'In hazardous (classified) locations, bonding of metal parts must be assured by:', c: ['Methods of 250.92(B) — not relying on locknuts', 'Standard locknuts and bushings', 'Paint-type coatings', 'Nothing special'], w: '250.100.', r: '250.100' },
    { l: 'more2', q: 'Replacing a 2-wire receptacle where no EGC exists may use a GFCI if:', c: ['Marked "No Equipment Ground"', 'It is labeled "GFCI"', 'It is red', 'It is a USB combo'], w: '250.130(C) via 406.4(D).', r: '250.130' },
    { l: 'more2', q: 'A cord-connected refrigerator in a dwelling must have:', c: ['An equipment grounding conductor in the cord', 'A GFCI only', 'A double-insulated housing only', 'No grounding required'], w: '250.114(3).', r: '250.114' },
  ]
});
