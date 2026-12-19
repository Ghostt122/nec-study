(window.MODULES ||= []).push({
  id: 'extra', icon: '🏭', title: 'More Code You Need: Industrial Equipment',
  blurb: 'Plant-floor rules the other modules don\'t cover: industrial control panels (409), industrial machinery (670), capacitors (460), and busway (368).',
  lessons: [
    {
      id: 'icp', title: 'Industrial control panels (409)', html: `
<p>An <b>industrial control panel</b> is the box full of contactors, starters, PLCs, and terminal blocks that runs a process or machine. [[Art 409]] covers them at 1000 V ac / 1500 V dc or less ([[409.1]]). It is a different article from panelboards (408).</p>
<h3>Supply conductors [[409.20]]</h3>
<p>Ampacity of the supply conductors must be at least:</p>
<ul>
<li><b>125%</b> of the full-load current of all <b>heating</b> loads, plus</li>
<li><b>125%</b> of the full-load current of the <b>highest rated motor</b>, plus</li>
<li>the <b>sum</b> of the full-load currents of all other motors and apparatus that may run at the same time (based on duty cycle).</li>
</ul>
<h3>Overcurrent protection [[409.21]]</h3>
<ul>
<li>Each incoming supply circuit is protected by an OCPD <b>ahead of</b> the panel or a <b>single main OCPD inside</b> it. With the main inside, the supply conductors are treated as feeders or taps under 240.21.</li>
<li>Maximum rating: the largest branch-circuit short-circuit and ground-fault device in the panel, <b>plus 125%</b> of the resistance heating loads, <b>plus</b> the full-load currents of everything else that can run at the same time ([[409.21]](C)).</li>
</ul>
<h3>Short-circuit current rating (SCCR) [[409.22]]</h3>
<p>A panel <b>can't be installed where the available fault current is higher than its marked SCCR</b>. Where the SCCR marking is required, the available fault current at the panel and the <b>date</b> it was calculated must be documented and made available to those who inspect, install, or maintain it.</p>
<h3>Nameplate [[409.110]]</h3>
<p>Required markings include the manufacturer; supply voltage, phases, frequency, and full-load current for each incoming supply circuit; the <b>SCCR</b>; "suitable for use as service equipment" if it is; a wiring diagram or its number; and an enclosure type number. Voltage/phase/FLA and the SCCR go on the <b>outside</b> of the enclosure. Panels with only control-circuit components don't need an SCCR marking.</p>
<div class="job"><b>On the job</b>Before you land a new feeder on a control panel, find the SCCR on the nameplate. If the switchgear label says 42 kA available and the panel says 5 kA SCCR, stop and tell your foreman.</div>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[409.23]]: Source(s) of Supply. (A) Identification. Identification of the location to disconnect all sources of supply 50 volts or more shall be required by one of the following: (1) Marked on industrial control panels in accordance with 110.21(B) (2) Documented in a manner that is…</li><li>[[409.30]]: Disconnecting Means. Disconnecting means that supply motor loads shall comply with Article 430 Part IX.</li><li>[[409.60]]: Bonding. Industrial control panels shall be grounded and bonded in accordance with 409.60(A) and 409.60(B). (A) Grounding. An equipment grounding conductor sized in accordance with 250.122 shall be connected to an equipment grounding bus or to an equipment grounding termination…</li><li>[[409.70]]: Surge Protection. Safety circuits for personnel protec- tion that are subject to damage from surge events shall have surge protection installed within or immediately adjacent to the control panel. Part III. Construction Specifications.</li><li>[[409.100]]: Enclosures. Table 110.28 shall be used as the basis for selecting industrial control panel enclosures for use in specific locations other than hazardous (classified) locations. The enclosures are not intended to protect against conditions such as condensation, icing, corrosion,…</li><li>[[409.102]]: Busbars. Industrial control panels utilizing busbars shall comply with 409.102(A) and 409.102(B). (A) Support and Arrangement. Busbars shall be protected from physical damage and be held firmly in place. (B) Phase Arrangement. The phase arrangement on 3-phase horizontal common…</li><li>[[409.104]]: Wiring Space. (A) General. Industrial control panel enclosures shall not be used as junction boxes, auxiliary gutters, or raceways for conductors feeding through or tapping off to other switches or OCPDs or other equipment, unless the conductors fill less than 40 percent of the…</li><li>[[409.106]]: Spacings. Spacings in feeder circuits between uninsu- lated live parts of adjacent components, between uninsulated live parts of components and grounded or accessible non- current-carrying metal parts, between uninsulated live parts of components and the enclosure, and at field…</li><li>[[409.108]]: Service Equipment. Where used as service equip- ment, each industrial control panel shall be of the type that is suitable for use as service equipment. Where a grounded conductor is provided, the industrial control panel shall be provided with a main bonding jumper, sized in…</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'machinery', title: 'Industrial machinery (670)',
      html: `
<p>[[Art 670]] covers the nameplate, surge protection, and the size and overcurrent protection of the <b>supply conductors</b> to industrial machinery (machine tools, packaging lines). For the electrical equipment <b>on</b> the machine itself, the [[670.1]] Informational Note points you to NFPA 79, Electrical Standard for Industrial Machinery.</p>
<h3>Machine nameplate [[670.4]]</h3>
<p>Permanent, visible, on or next to the main control enclosure. It shows: supply voltage, phases, frequency, and full-load current; the <b>maximum OCPD rating</b>; the largest motor's current; the machine control panel's <b>SCCR</b>; and the electrical diagram number. The full-load current on the plate can't be less than everything that runs at the same time.</p>
<h3>Supply conductors [[670.5]]</h3>
<ul>
<li><b>Size</b> (A): <b>125%</b> of resistance heating loads + <b>125%</b> of the highest rated motor + the sum of all other motors and apparatus that may run at the same time. Same formula as 409.20.</li>
<li><b>Disconnect</b> (B): each machine is an individual unit and gets its own disconnecting means. The disconnect doesn't have to include overcurrent protection.</li>
<li><b>OCPD on the machine</b> (C): a single breaker or set of fuses per supply circuit, and the supply conductors are feeders or taps under 240.21.</li>
</ul>
<h3>SCCR and surge [[670.6]], [[670.7]]</h3>
<p>Machinery can't be installed where the available fault current exceeds its marked SCCR, and the machine must be <b>field-marked with the available fault current</b> (marking per 110.21(B)). Machinery with <b>safety circuits</b> must have <b>surge protection</b>.</p>
<div class="tip"><b>Example</b>Nameplate currents: heater 10 A, largest motor 20 A, two other motors 8 A and 6 A, all able to run together.<br>
Supply conductor ampacity ≥ (10 × 1.25) + (20 × 1.25) + 8 + 6 = 12.5 + 25 + 14 = <b>51.5 A</b>.</div>`
    },
    {
      id: 'caps', title: 'Capacitors (460)', html: `
<p>Power-factor correction capacitors show up on big motors and in plant switchgear. [[Art 460]] covers installing them; capacitors built into other equipment (like a motor-run cap in an A/C unit) are excluded ([[460.1]]).</p>
<ul>
<li><b>Stored energy</b> [[460.6]]: a capacitor stays charged after you open the switch. It must have a discharge means that brings it down to <b>50 V or less within 1 minute</b>. The discharge circuit is permanently connected or connects automatically; manual discharge switching isn't allowed.</li>
<li><b>Conductors</b> [[460.8]]: at least <b>135%</b> of the capacitor's rated current. Conductors from a motor's terminals or motor circuit to a capacitor: at least <b>one-third</b> the ampacity of the motor circuit conductors, and never less than 135% of the capacitor current.</li>
<li><b>Overcurrent</b> [[460.9]]: an OCPD in each ungrounded conductor for each capacitor bank, rated as low as practicable. Not needed for a capacitor on the load side of the motor overload device.</li>
<li><b>Disconnect</b> [[460.10]]: opens all ungrounded conductors at once and is rated at least <b>135%</b> of the capacitor current. Not needed for a capacitor on the load side of a motor controller.</li>
</ul>
<div class="warn"><b>Safety</b>Wait at least the discharge time and <b>test</b> before touching capacitor terminals, even with the disconnect open and locked.</div>
<div class="tip"><b>Example</b>Capacitor rated 30 A: conductors ≥ 30 × 1.35 = <b>40.5 A</b>; the disconnect must also be rated at least 40.5 A.</div>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[460.3]]: Reconditioned Equipment. Reconditioned capacitors shall not be installed.</li><li>[[460.4]]: Enclosing and Guarding. (A) Containing More Than 11 L (3 gal) of Flammable Liquid. Capacitors containing more than 11 L (3 gal) of flammable liquid shall be enclosed in vaults or outdoor fenced enclosures 70-429.</li><li>[[460.11]]: Rating or Setting of Motor Overload Device. Where a motor installation includes a capacitor connected on the load side of the motor overload device, the rating or setting of the motor overload device shall be based on the improved power factor of the motor circuit. The effect of…</li><li>[[460.12]]: Grounding. Capacitor cases shall be connected to the equipment grounding conductor. Exception: Capacitor cases shall not be connected to the equipment grounding conductor where the capacitor units are supported on struc- tures designed to operate at other than ground potential.</li><li>[[460.13]]: Marking. Each capacitor shall be provided with a nameplate giving the name of the manufacturer, rated voltage, frequency, kilovar or amperes, number of phases, and, if filled with a combustible liquid, the volume of liquid. Where filled with a nonflammable liquid, the nameplate…</li><li>[[460.24]]: Switching. (A) Load Current. Switches shall be rated for switching of capacitive loads. Capacitor switch operation shall open all ungrounded conductors and the switch shall be capable of the following: (1) Carrying continuously not less than 135 percent of the rated current of…</li><li>[[460.25]]: Overcurrent Protection. (A) Provided to Detect and Interrupt Fault Current. A means shall be provided to detect and interrupt fault current likely to cause dangerous pressure within an individual capacitor. (B) Single Pole or Multipole Devices. Single-pole or multipole devices…</li><li>[[460.26]]: Identification. Each capacitor shall be provided with a permanent nameplate giving the manufacturer's name, rated voltage, frequency, kilovar or amperes, number of phases, and the volume of liquid identified as flammable, if such is the case.</li><li>[[460.27]]: Grounding. Capacitor cases shall be connected to the equipment grounding conductor. If the capacitor neutral point is connected to a grounding electrode conductor, the connec- tion shall be made in accordance with Article 250 Part III. Exception: Capacitor cases shall not be…</li><li>[[460.28]]: Means for Discharge. (A) Means to Reduce the Residual Voltage. A means shall be provided to reduce the residual voltage of a capacitor to 50 volts or less within 5 minutes after the capacitor is discon- nected from the source of supply. (B) Connection to Terminals. A discharge…</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'busway', title: 'Busway (368)', html: `
<p>Busway (bus duct) is a factory-built metal enclosure with bus bars inside, often run overhead in plants with plug-in units that drop down to machines. [[Art 368]].</p>
<ul>
<li><b>Uses permitted</b> [[368.10]]: exposed where visible, or behind access panels if totally enclosed, nonventilating, with joints accessible.</li>
<li><b>Not permitted</b> [[368.12]]: where subject to severe physical damage or corrosive vapors; in hoistways; in hazardous locations unless specifically approved; outdoors or in wet or damp locations unless identified for it. Lighting and trolley busway: not less than <b>8 ft</b> above the floor or working platform unless it has an identified cover.</li>
<li><b>Support</b> [[368.30]]: at intervals not over <b>5 ft</b> unless designed and marked otherwise.</li>
<li><b>Overcurrent</b> [[368.17]]: protect busway at its current rating (240.4 is allowed). Where the busway is <b>reduced in ampacity</b>, you need overcurrent protection, except in <b>industrial establishments only</b>: the smaller busway may be up to <b>50 ft</b> long if its ampacity is at least <b>one-third</b> of the OCPD rating back on the line and it's free from contact with combustibles.</li>
<li><b>Plug-in devices</b> [[368.17]](C): taps off a feeder busway must contain the OCPD for the circuit, as an externally operable breaker or fusible switch. Where they're out of reach, ropes, chains, or sticks must be provided to operate the disconnect from the floor.</li>
</ul>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[368.1]]: Scope. This article covers service-entrance, feeder, and branch-circuit busways and associated fittings.</li><li>[[368.3]]: Reconditioned Equipment. (A) Permitted to be Installed. (Reserved) (B) Not Permitted to be Installed. The installation of the following reconditioned equipment shall not be permitted: (1) Mylarwrapped busways (2) Powder-coated busways Part II. Installation.</li><li>[[368.56]]: Branches from Busways. Branches from busways shall be permitted to be made in accordance with 368.56(A), 368.56(B), and 368.56(C). (A) General. Branches from busways shall be permitted to use any of the following wiring methods: (1) Type AC armored cable (2) Type MC metal-clad…</li><li>[[368.58]]: Dead Ends. A dead end of a busway shall be closed.</li><li>[[368.60]]: Grounding. Busway shall be connected to an equip- ment grounding conductor(s), to an equipment bonding jumper, or to the grounded conductor where permitted or required by 250.92(B) (1) or 250.142. Part III. Construction.</li><li>[[368.120]]: Marking. Busways shall be marked with the voltage and current rating for which they are designed, and with the manufacturer's name or trademark in such a manner as to be visible after installation. Part IV. Requirements for Over 1000 Volts ac, 1500 Volts de, Nominal.</li><li>[[368.214]]: Adjacent and Supporting Structures. Metal-enclosed busways shall be installed so that temperature rise from induced circulating currents in adjacent ferrous metal parts will not be hazardous to personnel or constitute a fire hazard.</li><li>[[368.234]]: Barriers and Seals. (A) Vapor Seals. Busway runs that have sections located both inside and outside of buildings shall have a vapor seal at the building wall to prevent interchange of air between indoor and outdoor sections. Exception: Vapor seals shall not be required in…</li><li>[[368.236]]: Drain Facilities. Drain plugs, filter drains, or similar methods shall be provided to remove condensed moisture from low points in busway run.</li><li>[[368.237]]: Ventilated Bus Enclosures. Ventilated busway enclo- sures shall be installed in accordance with Article 110 Part IIT and 495.24. 368.238. Terminations and Connections. Where bus enclosures terminate at machines cooled by flammable gas, seal-off bush- ings, baffles, or other…</li><li>[[368.239]]: Switches. Switching devices or disconnecting links provided in the busway run shall have the same momentary rating as the busway. Disconnecting links shall be plainly marked to be removable only when bus is de-energized. Switch- ing devices that are not load-break shall be…</li><li>[[368.240]]: Wiring 1000 Volts ac, 1500 Volts dc, Nominal, or Less. Secondary control devices and wiring that are provided as part of metal-enclosed bus runs shall be insulated by fire-retardant barriers from all primary circuit elements with the exception of short lengths of wire, such as…</li><li>[[368.244]]: Expansion Fittings. Flexible or expansion connec- tions shall be provided in long, straight runs of bus to allow for temperature expansion or contraction, or where the busway run crosses building vibration insulation joints.</li><li>[[368.258]]: Neutral Conductor. Neutral bus, where required, shall be sized to carry all neutral load current, including harmonic currents, and shall have adequate momentary and short-circuit current rating consistent with system require- ments.</li><li>[[368.260]]: Grounding. Metal-enclosed busway shall be groun- ded.</li><li>[[368.320]]: Marking. Each busway run shall be provided with a permanent nameplate on which the following information shall be provided: Rated voltage. qd) Rated continuous current; if bus is forced-cooled, both (2) the normal forced-cooled rating and the self-cooled (not forced-cooled)…</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'raceways_misc', title: 'Wireway, auxiliary gutters, cable tray (376, 366, 392)',
      html: `
<h3>Metal wireways (Article 376)</h3>
<ul>
<li><b>Uses permitted ([[376.10]])</b>: exposed work, concealed where access through removable panels, in hazardous (classified) locations if listed, and for outdoor work when of raintight construction.</li>
<li><b>Size of conductors ([[376.21]])</b>: no conductor larger than that for which the wireway is designed.</li>
<li><b>Number of conductors ([[376.22]])</b>: sum of cross-sectional areas of all conductors at any cross section not more than <b>20%</b> of interior cross-sectional area of the wireway. Where >30 current-carrying conductors are installed, ampacity adjustment per 310.15(C)(1) applies.</li>
<li><b>Insulated conductors ([[376.23]])</b>: deflected insulated conductors require a distance not less than [[Table 312.6(A)]]. A wireway used as a pull box must have the same dimensions as 314.28.</li>
<li><b>Securing and supporting ([[376.30]])</b>: horizontal — supported at each end and at intervals not exceeding 5 ft (or 10 ft if listed for the longer interval); vertical — at intervals not to exceed 15 ft and at each end.</li>
<li><b>Splices and taps ([[376.56]])</b>: permitted within a wireway if accessible, and provided total contained conductors + splices + taps don't fill more than 75% of the wireway cross-section at that point.</li>
<li><b>Construction ([[376.100]])</b>: electrical and mechanical continuity throughout.</li>
<li><b>Marking ([[376.120]])</b>: manufacturer's name/trademark visible after installation.</li>
</ul>
<h3>Auxiliary gutters (Article 366)</h3>
<ul>
<li><b>Uses permitted ([[366.10]])</b>: sheet-metal auxiliary gutters indoor or outdoor; nonmetallic indoor dry locations unless listed for wet/outdoor.</li>
<li><b>Uses not permitted ([[366.12]])</b>: NOT used to enclose switches, OCPDs, appliances, or similar equipment.</li>
<li><b>Number of conductors ([[366.22]])</b>: sum of cross-sectional areas of all conductors ≤ <b>20%</b> of interior cross-section. Where >30 current-carrying conductors, ampacity adjustment per 310.15(C)(1).</li>
<li><b>Securing ([[366.30]])</b>: sheet-metal auxiliary gutters supported at intervals not exceeding 5 ft.</li>
<li><b>Splices and taps ([[366.56]])</b>: permitted within the gutter; tap conductors with OCPD at the tap or protected by the feeder OCPD per 240.21(B).</li>
</ul>
<h3>Cable tray (Article 392)</h3>
<ul>
<li><b>Uses permitted ([[392.10]])</b>: support system for service conductors, feeders, branch circuits, communications, control, signaling. Also for Class 1/2/3, Type MI, MC, AC, IGS, PLTC, ITC, TC, communications, PV, power-limited tray cable.</li>
<li><b>Installation ([[392.18]])</b>: as a complete system; sections, fittings, splices accessible after installation.</li>
<li><b>Cable installation ([[392.20]])</b>: cables rated 2000 V or less and >2000 V not installed in same tray unless separated by fixed barrier.</li>
<li><b>Number of cables ([[392.22]])</b>: specified by cable type and tray dimensions. Use Table 392.22 for multiconductor cables.</li>
<li><b>Securing ([[392.30]])</b>: cable trays supported at intervals per installation instructions. Cables secured in vertical trays at intervals not exceeding 5 ft.</li>
<li><b>Splices ([[392.56]])</b>: cable splices made and insulated by approved methods permitted in cable tray, if accessible.</li>
<li><b>Grounding and bonding ([[392.60]])</b>: metal cable tray may serve as EGC where continuous maintained, cross-sectional area per Table 392.60(A), and the tray is identified for the purpose.</li>
<li><b>Ampacity ([[392.80]])</b>: multiconductor cables ≤2000 V in cable tray per Table 310.16 or 310.17 as applicable, with adjustment per 392.80(A).</li>
</ul>`
    },
    {
      id: 'hv1000', title: 'Over 1000 V equipment (Art 495)',
      html: `
<h3>General (Part I)</h3>
<ul>
<li><b>Scope ([[495.1]])</b>: covers general requirements for equipment operating at more than 1000 V AC / 1500 V DC nominal.</li>
<li><b>Isolating means ([[495.22]])</b>: a means to completely isolate equipment required for maintenance, separate from any disconnecting means.</li>
<li><b>Voltage regulators ([[495.23]])</b>: proper switching sequence ensured by mechanical interlocks, series arrangement, or key interlocks.</li>
<li><b>Minimum space separation ([[495.24]])</b>: minimum air separation between bare live conductors and between conductors and grounded parts per Table 495.24.</li>
<li><b>Guarding over 1000 V ([[495.33]])</b>: energized bare parts mounted on doors must be guarded against inadvertent contact.</li>
</ul>
<h3>Electrode-type boilers (Part V)</h3>
<ul>
<li><b>General ([[495.70]])</b>: Part V covers boilers in which heat is generated by passage of current between electrodes immersed in liquid.</li>
</ul>
<div class="test"><b>For the test</b>HV rule focuses: isolating means separate from disconnect ([[495.22]]), Table 495.24 spacings, and that <b>reconditioned</b> HV cutouts/switches/fuses get special attention (see Art 110 Part III too).</div>`
    }
  ],
  questions: [
    { v: 1, l: 'icp', q: 'Which article covers industrial control panels?', c: ['Article 409', 'Article 408', 'Article 430', 'Article 670'], w: '408 = switchboards and panelboards, 409 = industrial control panels, 670 = industrial machinery.', r: 'Art 409', t: 'find' },
    { v: 1, l: 'icp', q: 'Industrial control panel supply conductors must be at least 125% of heating loads plus 125% of the highest rated motor plus:', c: ['The sum of all other motors and apparatus that may run at the same time', '125% of all other motors', '100% of the OCPD rating', 'Nothing else'], w: '409.20.', r: '409.20' },
    { v: 1, l: 'icp', q: 'An industrial control panel may not be installed where the available fault current exceeds its:', c: ['Short-circuit current rating (SCCR)', 'Full-load current', 'Enclosure type number', 'Interrupting rating of the largest contactor'], w: '409.22(A).', r: '409.22' },
    { v: 1, l: 'icp', q: 'When an industrial control panel must be marked with an SCCR, what must be documented?', c: ['The available fault current at the panel and the date it was calculated', 'Only the installer\'s license number', 'The panel weight', 'Nothing'], w: '409.22(B).', r: '409.22' },
    { v: 1, l: 'icp', q: 'Which industrial control panel markings must be on the OUTSIDE of the enclosure?', c: ['Supply voltage/phase/frequency/full-load current, and the SCCR', 'The wiring diagram number', 'The enclosure type number', 'The manufacturer\'s name only'], w: '409.110: items (2) and (3) go on the outside.', r: '409.110' },
    { v: 1, l: 'machinery', q: 'The wiring on an industrial machine itself is covered mainly by:', c: ['NFPA 79', 'NEC Article 409', 'NEC Article 430', 'NFPA 70E'], w: '670.1 Informational Note refers to NFPA 79, Electrical Standard for Industrial Machinery. Article 670 covers the nameplate and supply conductors.', r: '670.1' },
    { l: 'machinery', q: 'Machine nameplate: heater 10 A, largest motor 20 A, other motors 8 A and 6 A. Minimum supply conductor ampacity:', c: ['51.5 A', '44 A', '55 A', '47.5 A'], w: '(10 × 1.25) + (20 × 1.25) + 8 + 6 = 51.5 A.', r: '670.5' },
    { v: 1, l: 'machinery', q: 'Does the disconnecting means for an industrial machine have to include overcurrent protection?', c: ['No', 'Yes, always fuses', 'Yes, always a breaker', 'Only over 600 V'], w: '670.5(B).', r: '670.5' },
    { v: 1, l: 'machinery', q: 'Industrial machinery must be field-marked with:', c: ['The available fault current', 'The installer\'s name', 'The date of the last inspection', 'The conductor size'], w: '670.6(B).', r: '670.6' },
    { v: 1, l: 'machinery', q: 'Industrial machinery with safety circuits must have:', c: ['Surge protection', 'A GFCI main', 'An AFCI', 'A second disconnect'], w: '670.7.', r: '670.7' },
    { v: 1, l: 'caps', q: 'After a capacitor is disconnected, its residual voltage must drop to 50 V or less within:', c: ['1 minute', '5 minutes', '10 seconds', '15 minutes'], w: '460.6(A) (1000 V or less).', r: '460.6' },
    { v: 1, l: 'caps', q: 'Capacitor circuit conductors must have an ampacity of at least ___ of the capacitor\'s rated current.', c: ['135%', '125%', '150%', '100%'], w: '460.8.', r: '460.8' },
    { l: 'caps', q: 'A capacitor is rated 30 A. Minimum conductor ampacity:', c: ['40.5 A', '37.5 A', '30 A', '45 A'], w: '30 × 1.35 = 40.5 A.', r: '460.8' },
    { v: 1, l: 'caps', q: 'A capacitor connected on the load side of a motor overload device needs a separate OCPD:', c: ['No, it\'s not required', 'Yes, always', 'Only if over 50 kVAR', 'Only outdoors'], w: '460.9 Exception.', r: '460.9' },
    { v: 1, l: 'caps', q: 'The disconnecting means for a capacitor bank must be rated at least:', c: ['135% of the capacitor\'s rated current', '125% of the capacitor\'s rated current', '100% of the capacitor\'s rated current', '115% of the motor FLC'], w: '460.10.', r: '460.10' },
    { v: 1, l: 'busway', q: 'Busway must be supported at intervals not over ___ unless designed and marked otherwise.', c: ['5 ft', '10 ft', '3 ft', '8 ft'], w: '368.30.', r: '368.30' },
    { v: 1, l: 'busway', q: 'Busway may NOT be installed:', c: ['In hoistways', 'Exposed where visible', 'Behind access panels with accessible joints', 'In a dry industrial building'], w: '368.12(B).', r: '368.12' },
    { v: 1, l: 'busway', q: 'In industrial establishments only, a reduced-ampacity busway may skip overcurrent protection if it is not over ___ long and at least 1/3 the upstream OCPD rating.', c: ['50 ft', '25 ft', '10 ft', '100 ft'], w: '368.17(B) Exception (also free from contact with combustibles).', r: '368.17' },
    { v: 1, l: 'busway', q: 'Lighting and trolley busway without an identified cover must be at least ___ above the floor or working platform.', c: ['8 ft', '7 ft', '10 ft', '6 ft 7 in.'], w: '368.12(E).', r: '368.12' }
  ,
    { t: 'find', l: 'icp', q: 'Find the 2026 NEC rule on Source(s) of Supply: "Identification of the location to disconnect all sources of supply 50 volts or more shall…"', c: ['409.23', '409.108', '409.22', '409.104'], w: 'Auto-generated from the 2026 NEC (409.23).', r: '409.23' },
    { t: 'find', l: 'icp', q: 'Find the 2026 NEC rule on Disconnecting Means: "Disconnecting means that supply motor loads shall comply with Article 430 Part IX"', c: ['409.30', '409.60', '409.20', '409.22'], w: 'Auto-generated from the 2026 NEC (409.30).', r: '409.30' },
    { t: 'find', l: 'icp', q: 'Find the 2026 NEC rule on Bonding: "Industrial control panels shall be grounded and bonded in accordance with 409.60(A) and…"', c: ['409.60', '409.102', '409.21', '409.110'], w: 'Auto-generated from the 2026 NEC (409.60).', r: '409.60' },
    { t: 'find', l: 'icp', q: 'Find the 2026 NEC rule on Surge Protection: "Safety circuits for personnel protec- tion that are subject to damage from surge events…"', c: ['409.70', '409.22', '409.108', '409.104'], w: 'Auto-generated from the 2026 NEC (409.70).', r: '409.70' },
    { t: 'find', l: 'icp', q: 'Find the 2026 NEC rule on Enclosures: "Table 110.28 shall be used as the basis for selecting industrial control panel enclosures…"', c: ['409.100', '409.21', '409.22', '409.20'], w: 'Auto-generated from the 2026 NEC (409.100).', r: '409.100' },
    { t: 'find', l: 'caps', q: 'Find the 2026 NEC rule on Reconditioned Equipment: "Reconditioned capacitors shall not be installed"', c: ['460.3', '460.26', '460.10', '460.8'], w: 'Auto-generated from the 2026 NEC (460.3).', r: '460.3' },
    { t: 'find', l: 'caps', q: 'Find the 2026 NEC rule on Enclosing and Guarding: "(A) Containing More Than 11 L (3 gal) of Flammable Liquid. Capacitors containing more…"', c: ['460.4', '460.11', '460.8', '460.27'], w: 'Auto-generated from the 2026 NEC (460.4).', r: '460.4' },
    { t: 'find', l: 'caps', q: 'Find the 2026 NEC rule on Rating or Setting of Motor Overload Device: "Where a motor installation includes a capacitor connected on the load side of the motor…"', c: ['460.11', '460.4', '460.1', '460.12'], w: 'Auto-generated from the 2026 NEC (460.11).', r: '460.11' },
    { t: 'find', l: 'caps', q: 'Find the 2026 NEC rule on Grounding: "Capacitor cases shall be connected to the equipment grounding conductor. Exception:…"', c: ['460.12', '460.24', '460.3', '460.1'], w: 'Auto-generated from the 2026 NEC (460.12).', r: '460.12' },
    { t: 'find', l: 'caps', q: 'Find the 2026 NEC rule on Marking: "Each capacitor shall be provided with a nameplate giving the name of the manufacturer,…"', c: ['460.13', '460.27', '460.3', '460.8'], w: 'Auto-generated from the 2026 NEC (460.13).', r: '460.13' },
    { t: 'find', l: 'busway', q: 'Find the 2026 NEC rule on Scope: "This article covers service-entrance, feeder, and branch-circuit busways and associated…"', c: ['368.1', '368.3', '368.236', '368.58'], w: 'Auto-generated from the 2026 NEC (368.1).', r: '368.1' },
    { t: 'find', l: 'busway', q: 'Find the 2026 NEC rule on Reconditioned Equipment: "(Reserved) (B) Not Permitted to be Installed. The installation of the following…"', c: ['368.3', '368.120', '368.239', '368.320'], w: 'Auto-generated from the 2026 NEC (368.3).', r: '368.3' },
    { t: 'find', l: 'busway', q: 'Find the 2026 NEC rule on Branches from Busways: "Branches from busways shall be permitted to be made in accordance with 368.56(A),…"', c: ['368.56', '368.58', '368.234', '368.1'], w: 'Auto-generated from the 2026 NEC (368.56).', r: '368.56' },
    { t: 'find', l: 'busway', q: 'Find the 2026 NEC rule on Dead Ends: "A dead end of a busway shall be closed"', c: ['368.58', '368.260', '368.30', '368.17'], w: 'Auto-generated from the 2026 NEC (368.58).', r: '368.58' },
    { t: 'find', l: 'busway', q: 'Find the 2026 NEC rule on Grounding: "Busway shall be connected to an equip- ment grounding conductor(s), to an equipment…"', c: ['368.60', '368.30', '368.239', '368.258'], w: 'Auto-generated from the 2026 NEC (368.60).', r: '368.60' },

    { l: 'raceways_misc', q: 'A metal wireway may be filled to no more than ___ of its cross-sectional area.', c: ['20%', '40%', '53%', '60%'], w: '376.22(A).', r: '376.22' },
    { l: 'raceways_misc', q: 'A horizontal metal wireway must be supported at least every:', c: ['5 ft (10 ft if listed)', '3 ft', '10 ft always', '15 ft'], w: '376.30(A).', r: '376.30' },
    { l: 'raceways_misc', q: 'Auxiliary gutters may NOT enclose:', c: ['Switches, OCPDs, appliances, or similar equipment', 'Conductors', 'Taps', 'Splices'], w: '366.12.', r: '366.12' },
    { l: 'raceways_misc', q: 'Cable tray splices must be:', c: ['Accessible after installation', 'Inside junction boxes only', 'Soldered', 'Taped with vinyl tape'], w: '392.56.', r: '392.56' },
    { l: 'raceways_misc', q: 'A metal cable tray may serve as the EGC when:', c: ['It is continuous, cross-section per Table 392.60(A), identified for the purpose', 'Always', 'Only in DC systems', 'Never'], w: '392.60(A).', r: '392.60' },
    { l: 'raceways_misc', q: 'Sheet-metal auxiliary gutters must be supported at least every:', c: ['5 ft', '3 ft', '10 ft', '12 ft'], w: '366.30(A).', r: '366.30' },
    { l: 'hv1000', q: 'Article 495 covers equipment operating at more than:', c: ['1000 V AC / 1500 V DC nominal', '600 V', '480 V', '2300 V only'], w: '495.1.', r: '495.1' },
    { l: 'hv1000', q: 'HV equipment requires an isolating means that is:', c: ['Separate from and in addition to any disconnecting means', 'The same as the disconnect', 'Not required', 'Required only for motors'], w: '495.22.', r: '495.22' },
    { l: 'hv1000', q: 'Minimum air separation between bare live HV conductors and ground is given by:', c: ['Table 495.24', 'Table 310.16', 'Table 250.66', 'Table 430.52'], w: '495.24.', r: '495.24' },
    { l: 'hv1000', q: 'Part V of Article 495 covers:', c: ['Electrode-type boilers', 'Transformers only', 'Switchgear only', 'Capacitors'], w: '495.70.', r: '495.70' },
  ]
});
