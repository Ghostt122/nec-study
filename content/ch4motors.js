(window.MODULES ||= []).push({
  id: 'motors', icon: '⚙️', title: 'Chapter 4: Motors, A/C, Generators, Transformers, Batteries (430–480)',
  blurb: 'Motor wire, breakers, overloads and disconnects; A/C equipment; generators; transformers; stationary batteries. Big for industrial work and the exam.',
  lessons: [
    {
      id: 'flc', title: 'Motor current: table vs. nameplate', html: `
<p>The first rule of motor math: use the right current for the right job ([[430.6(A)]]).</p>
<div class="tablewrap"><table>
<tr><th>To size…</th><th>Use…</th></tr>
<tr><td>Conductors, disconnect switch ratings, branch-circuit short-circuit and ground-fault protection (breaker or fuse)</td><td><b>Table FLC</b>: [[Table 430.248]] single-phase, [[Table 430.250]] three-phase (and [[Table 430.247]] DC)</td></tr>
<tr><td><b>Overload</b> protection (heaters)</td><td><b>Nameplate</b> full-load current</td></tr>
</table></div>
<p><b>Exception</b>: for motors built for low speeds (less than 1200 RPM), high torques, canned pumps, and multispeed motors, use the <b>nameplate</b> current for the wire, switches, and breaker too ([[430.6(A)]]).</p>
<h3>Some three-phase FLCs from [[Table 430.250]]</h3>
<div class="tablewrap"><table>
<tr><th>HP</th><th>208 V</th><th>230 V</th><th>460 V</th></tr>
<tr><td>5</td><td>16.7</td><td>15.2</td><td>7.6</td></tr>
<tr><td>10</td><td>30.8</td><td>28</td><td>14</td></tr>
<tr><td>25</td><td>74.8</td><td>68</td><td>34</td></tr>
<tr><td>50</td><td>143</td><td>130</td><td>65</td></tr>
<tr><td>100</td><td>273</td><td>248</td><td>124</td></tr>
</table></div>
<div class="test"><b>Exam habit</b>Every motor question: open Table 430.250 (or 430.248), find the HP and voltage, and write down the FLC before doing anything else. The nameplate amps only matter for overloads.</div>
<h3>Motor nameplate marking ([[430.7]])</h3>
<p>Every motor must be marked with the manufacturer's name, rated volts and FLC, rated frequency and phases, full-load speed, temperature rise or insulation class with max ambient, time rating (5/15/30/60 min or continuous), rated HP (if ½ hp or more), <b>code letter</b> (locked-rotor kVA/HP), <b>design letter</b> (B, C, D, or E), and a serial number or identifier. Multispeed motors list FLC at each speed. The design and code letters matter because they drive how big the SCGF protection can be ([[Table 430.52(C)(1)]]).</p>
<h3>Where motors go ([[430.14]], [[430.16]])</h3>
<ul>
<li><b>Ventilation and maintenance ([[430.14(A)]])</b>: adequate room to cool the motor and reach it for greasing bearings or changing brushes.</li>
<li><b>Open motors ([[430.14(B)]])</b> with commutators or collector rings go where dust, flyings, and water will not foul them.</li>
<li><b>Dust accumulations ([[430.16]])</b>: use totally enclosed motors that will not overheat where dust piles up.</li>
<li><b>Protection against liquids ([[430.11]])</b>: guard or enclose windings and leads where oil or water can drip on them.</li>
<li><b>Terminal housings ([[430.12]])</b>: metal and substantial; nonmetallic/noncombustible allowed in ordinary locations if there is an internal grounding means from frame to EGC.</li>
</ul>
<h3>Controller markings and wiring ([[430.8]], [[430.9]], [[430.10]])</h3>
<ul>
<li>A motor controller is marked with maker's name, voltage, current or HP rating, <b>short-circuit current rating (SCCR)</b>, and anything else needed to apply it ([[430.8]]). Exception: a general-use switch used as a controller doesn't need SCCR marking.</li>
<li>Motor and controller terminals are marked or color-coded for proper connections ([[430.9(A)]]). Controller and control-device terminals connect with <b>copper</b> conductors unless marked otherwise ([[430.9(B)]]). Screw-type pressure terminals are torqued to the manufacturer's spec ([[430.9(C)]]).</li>
<li>Controller enclosures aren't junction boxes or auxiliary gutters — feed-through or tap conductors need designs that provide room ([[430.10(A)]]). Wire-bending space at motor-controller terminals follows [[Table 430.10(B)]].</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:430-1]]
[[fig:430-2]]
[[fig:430-3]]
[[fig:430-4]]
[[fig:430-5]]
[[fig:430-6]]
[[fig:430-7]]
[[fig:430-8]]
[[fig:430-9]]
[[fig:430-14]]
[[fig:430-15]]
[[fig:430-16]]
[[fig:430-17]]
[[fig:430-18]]
[[fig:430-19]]
[[fig:430-25]]
[[fig:430-26]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[430.1]]: Scope. This article covers motors, motor branch-circuit and feeder conductors and their protection, motor overload protection, motor control circuits, motor controllers, and motor control centers. Informational Note No. 1: See Figure Informational Note 430.1 for the arrangement…</li><li><b>Location of Motors</b> [[430.14]]: Location of Motors. (A) Ventilation and Maintenance. Motors shall be located so that adequate ventilation is provided and so that maintenance, such as lubrication of bearings and replacing of brushes, can be readily accomplished. Exception: Ventilation shall not be required for…</li><li><b>Highest Rated Motor</b> [[430.17]]: Highest Rated or Smallest Rated Motor. In determin- ing compliance with 430.24, 430.53(B), and 430.53(C), the highest rated or smallest rated motor shall be based on the rated fullload current as selected from Table 430.247, Table 430.248, Table 430.249, and Table 430.250.</li><li><b>Note 2</b> [[430.31]]: General. Article 430 Part III specifies overload devices intended to protect motors, motorcontrol apparatus, and motor branch-circuit conductors against excessive heating due to motor overloads and failure to start. Informational Note No. 1: See Informative Annex D Example Ds.…</li><li><b>General</b> [[430.51]]: General. Article 430 Part IV specifies devices intended to protect the motor branch-circuit conductors, the motor control apparatus, and the motors against overcurrent due to short circuits or ground faults. The devices specified in Article 430 Part IV do not include the types…</li><li><b>Combined Overcurrent Protective Device</b> [[430.55]]: Combined Overcurrent Protection. Motor _branch- circuit short-circuit and ground-fault protection and motor overload protection shall be permitted to be combined in a single protective device where the rating or setting of the device provides the overload protection specified in…</li><li><b>General</b> [[430.120]]: General. The installation requirements for Article 430 Part I through Part IX are applicable unless modified or supplemented by Article 430 Part X. Power conversion equipment used in adjustable-speed drive systems shall comply with Article 430 Part X for an input or output rated…</li><li><b>Conductor Sizing</b> [[430.122]]: Conductors — Minimum Size and Ampacity. (A) Branch/Feeder Circuit Conductors. Circuit conductors supplying power conversion equipment included as part of an adjustable-speed drive system shall have an ampacity not less than 125 percent of the rated input current to the power…</li><li><b>Overload Protection</b> [[430.124]]: Overload Protection. Overload protection of the motor shall be provided. (A) Included in Power Conversion Equipment. Where the power conversion equipment is marked to indicate that motor overload protection is included, additional overload protection shall not be required. (B)…</li><li><b>Disconnecting Means</b> [[430.128]]: Disconnecting Means. The disconnecting means shall be permitted to be in the incoming line to the conversion equipment and shall have a rating not less than 115 percent of the rated input current of the conversion unit.</li><li><b>Branch-Circuit Short-Circuit</b> [[430.130]]: Branch-Circuit Short-Circuit and Ground-Fault Protec- tion for Single Motor Circuits Containing Power Conversion Equipment. (A) Circuits Containing Power Conversion Equipment. Circuits containing power conversion equipment shall be protected by a branch-circuit short-circuit and…</li><li>[[430.102]]: Location. (A) Motor Controller. An individual disconnecting means shall be provided for each motor controller and shall discon- nect the motor controller. The disconnecting means shall be located in sight from the motor controller location. Exception No. 1: For motor circuits…</li><li>[[430.52]]: Rating or Setting for Individual Motor Circuit. (A) General. The motor branch-circuit short-circuit and ground-fault protective device shall comply with 430.52(B) and either 430.52(C) or 430.52(D), as applicable. (B) All Motors. The motor branch-circuit short-circuit and…</li><li>[[430.6]]: Conductor Ampacity and Motor Rating Determination. The size of conductors supplying equipment covered by this article shall be selected from the ampacity tables in 310.15 or shall be calculated in accordance with 310.14(B). Where flexi- ble cord is used, the size of the…</li><li>[[430.62]]: Rating or Setting — Motor Load. (A) Specific Load. A feeder supplying a specific fixed motor load(s) and consisting of conductor sizes in accordance with 430.24 shall be provided with a protective device having a rating or setting not greater than the largest rating or setting…</li><li>[[430.83]]: Ratings. The motor controller shall have a rating in accordance with 430.83(A), unless otherwise permitted in 430.83(B) or 430.83(C), or in accordance with 430.83(D), under the conditions specified. (A) General. (1) Horsepower Ratings. Motor controllers, other than inverse time…</li><li><b>Other Articles</b> [[440.3]]: Other Articles. in Chapter 3. (B) Not Covered. This article does not cover the following: (1) Class 2 circuits, Class 3 circuits, Class 4 circuits, optical fiber systems, communications systems, antenna systems, community antenna systems, network-powered broad- band communications systems,…. <span class="dim small">(verified by title)</span></li><li><b>Definition</b> [[430.2]]: Drum Switch Faceless GFCI lg! ̲ Horsepower­ Rated Switch Cord and Plug (Limited Use) Any switch or device used to start and stop a motor by making and breaking the motor circuit current. ► Figure 430-3 <span class="dim small" title="This section exists in Mike Holt 2020 but does not appear in the 2026 NEC under this number. Content shown is from Mike Holt 2020 — rule may have been consolidated, renumbered, or removed in 2026.">[2020 only]</span></li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'conductors', title: 'Motor conductors and overloads',
      html: `
<h3>Conductors</h3>
<ul>
<li><b>Single motor</b>: at least <b>125% of the table FLC</b> ([[430.22]]).</li>
<li><b>Several motors on a feeder</b>: 125% of the largest motor's FLC + the sum of the other motors' FLCs + 100% of noncontinuous other loads + 125% of continuous other loads ([[430.24]]).</li>
</ul>
<div class="tip"><b>Example</b>25 hp, 460 V, 3-phase: FLC 34 A. Conductors ≥ 34 × 1.25 = <b>42.5 A</b>, so use 8 AWG Cu (50 A in the 75°C column, with 75°C-rated terminals).</div>
<h3>Overload protection [[430.32(A)]]</h3>
<p>For continuous-duty motors over 1 hp, a separate overload device is sized from the <b>nameplate</b> current, at no more than:</p>
<div class="tablewrap"><table>
<tr><td>Service factor 1.15 or more</td><td>125%</td></tr>
<tr><td>Temperature rise 40°C or less</td><td>125%</td></tr>
<tr><td>All other motors</td><td>115%</td></tr>
</table></div>
<p>If that won't let the motor start, you may go up to <b>140%</b> (SF 1.15+ or 40°C rise) or <b>130%</b> (all others) ([[430.32(C)]]).</p>
<div class="tip"><b>Example</b>Nameplate 32 A, SF 1.15: overload ≤ 32 × 1.25 = <b>40 A</b> (max 32 × 1.40 = 44.8 A if it won't start).</div>
<h3>Duty-cycle motors ([[430.33]])</h3>
<p>Motors used for intermittent, periodic, varying, or short-time duty may use smaller conductors and overloads than continuous-duty if the duty keeps them cool. Sized per [[Table 430.22(E)]] (percent of nameplate current for duty class). Common on cranes, elevators, and some pumps.</p>
<h3>Feeder demand factor ([[430.26]])</h3>
<p>Where motors run on a duty cycle or not all at once, the AHJ may allow a feeder sized less than 430.24 — but the feeder conductors must still carry the max load actually present at one time. This is not automatic; it needs AHJ sign-off.</p>
<h3>Wound-rotor secondary ([[430.23]])</h3>
<p>Secondary conductors between a wound-rotor motor and its controller: at least <b>125%</b> of secondary FLC for continuous duty, or the Table 430.22(E) percent for other duties. Controller-to-resistor conductors follow Table 430.23(C).</p>
<h3>PFC capacitors on motor circuit ([[430.27]])</h3>
<p>If power-factor correction capacitors are connected on the load side of the overloads, you have to adjust the overload setting to compensate. See [[460.9]] for capacitor conductor sizing when motor-mounted.</p>
<h3>Other overload details</h3>
<ul>
<li><b>Overload relays ([[430.40]])</b> protecting a motor from overload also need separate SCGF protection — the relay is not a breaker.</li>
<li><b>Number of overload units ([[430.37]])</b>: a 3-phase motor needs <b>3 overloads, one in each phase</b>. A 1-phase motor on a 2-wire grounded circuit needs 1 in the ungrounded conductor.</li>
<li><b>Motor on a general-purpose branch circuit ([[430.42]])</b>: a motor of 1 HP or less, not permanently installed, that is cord-and-plug connected to a 15/20/30 A general-purpose branch circuit may share the circuit if the plug and cord provide the controller and overload.</li>
<li><b>Automatic restart ([[430.43]])</b>: motors that would restart automatically after an overload trip aren't allowed where a sudden start could injure someone.</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:430-10]]
[[fig:430-11]]
[[fig:430-12]]
[[fig:430-13]]
[[fig:430-27]]
[[fig:430-28]]
[[fig:430-29]]
[[fig:430-34]]
[[fig:430-41]]
[[fig:430-42]]
[[fig:430-43]]
[[fig:430-44]]
[[fig:430-45]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'ocpd', title: 'Motor breakers and fuses (430.52)',
      html: `
<p>The motor branch-circuit breaker or fuse protects against <b>short circuits and ground faults</b>, not overload. It has to be big enough to let the motor start (inrush can be 6× running current). Max size is a percentage of <b>table FLC</b> from [[Table 430.52(C)(1)]] (it was Table 430.52 in older books):</p>
<div class="tablewrap"><table>
<tr><th>Device</th><th>Most AC motors (single-phase, squirrel cage)</th></tr>
<tr><td>Nontime-delay fuse</td><td>300%</td></tr>
<tr><td>Dual-element (time-delay) fuse</td><td>175%</td></tr>
<tr><td>Instantaneous-trip breaker</td><td>800% (1100% for Design B energy-efficient, Design B premium efficiency, Design BE, and Design CE)</td></tr>
<tr><td><b>Inverse time breaker</b> (normal breaker)</td><td><b>250%</b></td></tr>
</table></div>
<ul>
<li>If the result isn't a standard size, you may go to the <b>next higher standard size</b> ([[430.52(C)]]).</li>
<li>If it still won't start the motor, you may go higher: inverse time breaker up to <b>400%</b> (FLC 100 A or less) or 300% (over 100 A), time-delay fuse up to <b>225%</b>, nontime-delay fuse (600 A or less) up to 400% ([[430.52(C)]]).</li>
<li>Wound-rotor motors and DC motors have lower percentages (150% for fuses and inverse time breakers). Check the table row for the motor type.</li>
<li>If the manufacturer's overload relay table or the equipment marks a lower max breaker or fuse, that lower value can't be exceeded.</li>
</ul>
<div class="tip"><b>Example</b>25 hp, 460 V: FLC 34 A. Inverse time breaker: 34 × 2.5 = 85 A, next standard size up = <b>90 A</b>. (The 8 AWG wire on a 90 A breaker is fine here, because the overloads protect the wire from overload.)</div>
<h3>Motor feeders [[430.62(A)]]</h3>
<p>Feeder breaker ≤ the largest motor's branch-circuit breaker rating + the sum of the other motors' FLCs. Here you <b>round down</b>; don't go to the next size up.</p>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:430-20]]
[[fig:430-21]]
[[fig:430-22]]
[[fig:430-23]]
[[fig:430-24]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'disconnect', title: 'Motor disconnects and controllers',
      html: `
<ul>
<li><b>Controller disconnect</b>: each motor controller (starter) needs a disconnect located <b>in sight from</b> the controller ([[430.102(A)]]).</li>
<li><b>Motor disconnect</b>: a disconnect must also be <b>in sight from the motor and the driven machinery</b>. The controller disconnect can serve if it's in sight of the motor too ([[430.102(B)]]).</li>
<li><b>Exception — "not in sight" is OK</b> where locating it in sight is impracticable or hazardous AND the controller disconnect is capable of being locked open, with the lock provision staying in place with or without the lock installed (per [[110.25]]) ([[430.102(B)]] Exception).</li>
<li><b>Readily accessible ([[430.107]])</b>: at least one disconnecting means in the motor circuit must be readily accessible.</li>
<li><b>Every disconnect</b> in the motor circuit (between feeder/branch-circuit origin and the motor) meets [[430.109]] (acceptable types) and [[430.110]] (current rating and interrupting capacity).</li>
<li><b>Current rating ([[430.110(A)]])</b>: for 1000 V AC or 1500 V DC or less, the disconnect ampere rating is at least <b>115%</b> of motor FLC. Exception: a listed unfused motor-circuit switch with a HP rating at least the motor HP can be sized by HP only.</li>
<li><b>Combination controller + disconnect ([[430.111]])</b>: a single switch or breaker can do both jobs if it opens all ungrounded conductors manually, is protected by an OCPD (a CB meets this itself), and is one of the listed types.</li>
<li><b>Multiple power sources ([[430.113]])</b>: motors fed from more than one source (control + power, or VFD with bypass) need a disconnect from <b>each source</b>, immediately next to the equipment, with a permanent sign on each disconnect listing the other sources.</li>
<li><b>Acceptable types ([[430.109]])</b>: listed motor-circuit switch rated in HP, molded-case circuit breaker, molded-case switch, instantaneous-trip CB, self-protected combination controller, manual motor controller marked "Suitable as Motor Disconnect," listed snap switch (for 2 HP or less, 300 V or less), or listed unit switch (stationary motors ⅛ HP or less).</li>
<li><b>Cord-and-plug ([[430.109(F)]])</b>: for a plug-connected portable motor up to 2 HP (or stationary up to ⅛ HP), the plug and receptacle are an acceptable disconnect.</li>
</ul>
<h3>Speed limitation ([[430.89]])</h3>
<p>Separately excited DC motors, series motors, and motor-generators that could overspeed if the load fails need a <b>speed-limiting device</b> (overspeed trip, mechanical governor, or equivalent).</p>
<div class="job"><b>Field tips</b>• HP-rated safety switches (DU/HU series) are the usual way to meet "in sight from motor." Mount within 50 ft and visible.<br>• For a VFD with a bypass contactor, 430.113 means you need a disconnect for the VFD power AND the bypass source — both labeled on each other.<br>• "Lockable" means the lock provision itself stays attached with or without a padlock (110.25).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:430-20]]
[[fig:430-21]]
[[fig:430-22]]
[[fig:430-23]]
[[fig:430-24]]
[[fig:430-30]]
[[fig:430-31]]
[[fig:430-32]]
[[fig:430-33]]
[[fig:430-35]]
[[fig:430-36]]
[[fig:430-37]]
[[fig:430-38]]
[[fig:430-39]]
[[fig:430-40]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'ac', title: 'Air conditioning and refrigeration (440)', html: `
<p>Hermetic refrigerant motor-compressors (A/C units, condensers, coolers) use <b>nameplate</b> values: rated-load current (RLA) or branch-circuit selection current, whichever is greater.</p>
<ul>
<li><b>Conductors</b>: at least <b>125%</b> of the RLA or branch-circuit selection current, whichever is greater ([[440.32]]). In practice, use the <b>MCA</b> (minimum circuit ampacity) on the unit's nameplate.</li>
<li><b>Breaker/fuse</b>: not over <b>175%</b> of the RLA or branch-circuit selection current (whichever is greater); next standard size up allowed; up to <b>225%</b> if needed to start; and never required to be under 15 A ([[440.22(A)]]). In practice, use the <b>MOCP</b> (max overcurrent protection) on the nameplate. Never exceed it.</li>
<li><b>Disconnect</b>: <b>within sight</b> of and <b>readily accessible</b> from the unit. It may be on or in the unit, but <b>not on the access panels</b> or covering the nameplate ([[440.14]]).</li>
<li>Don't forget the service receptacle within 25 ft, GFCI protected ([[210.63]], [[210.8(E)]]).</li>
</ul>
<div class="test"><b>Why 12 AWG on a 30 A breaker can be legal</b>A/C nameplate MCA 18 A, MOCP 30 A: 12 AWG (rated for 20 A or more) is fine with a 30 A breaker, because 240.4(G) lets Article 440 override the small conductor rule.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:440-1]]
[[fig:440-2]]
[[fig:440-3]]
[[fig:440-4]]
[[fig:440-5]]
[[fig:440-6]]
[[fig:440-7]]
[[fig:440-8]]
[[fig:440-9]]
[[fig:440-10]]
[[fig:440-11]]
[[fig:440-12]]
[[fig:440-13]]
[[fig:440-14]]
[[fig:440-15]]
[[fig:440-16]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[440.1]]: Scope. This article applies to electric motor-driven air conditioning and refrigerating equipment and to the branch circuits and controllers for such equipment. It provides for the special considerations necessary for circuits supplying hermetic refrigerant motor-compressors and…</li><li><b>Grounding and Bonding</b> [[440.9]]: Grounding and Bonding. Where equipment is installed outdoors on a roof, an equipment grounding conductor of the wire type shall be installed in outdoor portions of metallic race- way systems that use compression-type fittings.</li><li><b>General</b> [[440.21]]: General. Article 440 Part III specifies devices intended to protect the branch-circuit conductors, control apparatus, and motors in circuits supplying hermetic refrigerant motor- compressors against overcurrent due to short circuits and ground faults. They are in addition to or…</li><li><b>Motor-Compressor{s) With or</b> [[440.33]]: Motor-Compressor(s) With or Without Additional Motor Loads. Conductors supplying one or more motor compressor(s) with or without an additional motor load(s) shall have an ampacity not less than the sum of each of the following: (1) The sum of the ratedload or branch-circuit…</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'gen', title: 'Generators and transformers (445, 450)', html: `
<h3>Generators ([[Art 445]])</h3>
<ul>
<li><b>Scope ([[445.1]])</b>: covers generator installation, including portable, vehicle-mounted, and standby.</li>
<li><b>Markings ([[445.11]])</b>: each generator gets a nameplate: name, rated frequency, phases, voltage, insulation class, time rating, rated RPM, rated power factor, rated kVA or kW, rated amps, ambient temp, rated temperature rise.</li>
<li><b>Overcurrent ([[445.13]])</b>: generator conductors sized at least <b>115% of nameplate FLC</b>. Overcurrent protection at the generator or load side. For a generator used only on standby or with a transfer switch, the OCPD may be at the transfer switch instead.</li>
<li><b>Disconnecting means ([[445.18]])</b>: a disconnect that opens all ungrounded conductors, in sight from the generator or lockable per 110.25.</li>
<li><b>Emergency shutdown ([>1000 V generators] [[445.19]])</b>: push-button that shuts the engine down, outside the equipment room (prime mover emergency stop).</li>
<li><b>Grounding ([[445.20]])</b>: a portable or vehicle-mounted generator supplying only cord-and-plug equipment mounted on it doesn't need its frame bonded to a grounding electrode. A separately derived system generator is grounded per 250.30.</li>
</ul>
<h3>Transformers ([[Art 450]])</h3>
<ul>
<li><b>Scope ([[450.1]])</b>: transformers 600 V and under come in dry, oil, less-flammable liquid, and non-flammable fluid types. Signaling transformers and small current transformers are covered elsewhere.</li>
<li><b>Overcurrent protection ([[450.5]]) — 2026 renumber</b>: the 2026 NEC moved the transformer OCPD table from 450.3 to <b>450.5</b>. [[Table 450.5(A)]] covers transformers <b>over 1000 V</b>, [[Table 450.5(B)]] covers transformers <b>1000 V or less</b>. Primary-only protection or primary + secondary protection, with different max percentages. Common 1000 V-and-less numbers (primary only, currents 9 A and more): <b>125%</b> of primary current, next standard size up if 125% doesn't match. With primary and secondary protection: primary up to <b>250%</b> of primary current, secondary at <b>125%</b> of secondary current.</li>
<li><b>Reconditioned ([[450.3]])</b>: in the 2026 NEC, 450.3 is now "Reconditioned Equipment" (reserved).</li>
<li><b>Interconnection ([[450.4]])</b>: each transformer complies individually unless designed to operate together as one unit.</li>
<li><b>Parallel operation ([[450.9]])</b>: allowed if OCPD on each meets 450.5(A) or (B).</li>
<li><b>Guarding ([[450.10]])</b>: mechanical protection; cases/enclosures; live parts over 50 V guarded; marking.</li>
<li><b>Ventilation ([[450.11]])</b>: must dispose of full-load heat losses; openings may not be blocked.</li>
<li><b>Marking ([[450.13]])</b>: nameplate with maker, kVA, frequency, voltage, current, impedance (for 25 kVA and up), insulation system/temperature rise.</li>
<li><b>Terminal wiring space ([[450.14]])</b>: wire-bending space per [[312.9]].</li>
<li><b>Accessibility ([[450.15]])</b>: all transformers and vaults readily accessible to qualified persons for inspection and maintenance. Dry-type up to 1000 V may be in the open on walls/columns/structures.</li>
<li><b>Dry-type indoors ([[450.21]])</b>: 112½ kVA or less needs 12 in. separation from combustibles unless barriered. Over 112½ kVA needs a 1-hour fire-rated vault or be listed for installation in the open.</li>
<li><b>Dry-type outdoors ([[450.22]])</b>: enclosed in weatherproof enclosures.</li>
<li><b>Oil-insulated transformers ([[450.26]], [[450.27]])</b>: indoors generally need a vault; outdoor installations need safeguards against fire spread to buildings.</li>
</ul>
<h3>Transformer vault rules (Part III)</h3>
<ul>
<li><b>Location ([[450.41]])</b>: ventilated to the outside air.</li>
<li><b>Walls, roofs, floors ([[450.42]])</b>: <b>3-hour fire resistance</b>; floors in contact with earth at least <b>4 in.</b> concrete.</li>
<li><b>Doorways ([[450.43]])</b>: tight-fitting door with <b>3-hour fire rating</b>, personnel door sill at least 4 in. above floor, panic hardware.</li>
<li><b>Ventilation ([[450.45]])</b>: far from doors/windows/combustibles; natural ventilation needs openings in opposite walls.</li>
<li><b>Drainage ([[450.46]])</b>: vaults with more than 100 kVA get a drain for oil or water.</li>
<li><b>Water pipes ([[450.47]])</b>: no foreign piping through the vault (except for fire protection or transformer cooling).</li>
</ul>
<h3>Capacitors ([[Art 460]])</h3>
<ul>
<li><b>Discharge ([[460.6]])</b>: capacitors have a means to discharge residual voltage to <b>50 V or less within 1 minute</b> after disconnection. The discharge circuit is permanently connected or auto-switched on at disconnect.</li>
<li><b>Conductor ampacity ([[460.8]])</b>: at least <b>135% of capacitor rated current</b>. If the capacitor connects to motor terminals or motor-circuit conductors, the conductors are at least ⅓ the motor circuit conductor ampacity and never less than 135% of capacitor current.</li>
<li><b>Overcurrent ([[460.8(B)]])</b>: a separate OCPD in each ungrounded conductor; rating as low as practical with capacitor inrush.</li>
<li><b>Disconnecting means ([[460.10]])</b>: in each ungrounded conductor, opens all simultaneously; rated at least 135% of capacitor current. May be used as a regular operating disconnect.</li>
<li><b>Grounding ([[460.12]])</b>: capacitor cases bonded to the EGC. Exception: insulated capacitor banks mounted on structures operating above ground potential.</li>
<li><b>Marking ([[460.13]])</b>: maker, voltage, frequency, kvar/VA, insulation class.</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition.</p>
[[fig:445-1]]
[[fig:445-2]]
[[fig:450-1]]
[[fig:450-2]]
[[fig:450-3]]
[[fig:450-4]]
[[fig:450-5]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'batt', title: 'Stationary batteries (480)', html: `
<p>[[Art 480]] covers stationary batteries over <b>1 kWh</b> (3.6 MJ): UPS battery racks, switchgear trip batteries, telecom DC plants ([[480.1]]). Listed energy storage systems (ESS) are in [[Art 706]].</p>
<ul>
<li><b>Disconnect</b>: required for all ungrounded conductors from a battery over <b>60 V DC</b>. It must be <b>readily accessible</b> and <b>within sight</b> of the battery ([[480.7(A)]]).</li>
<li>One- and two-family dwellings: an outdoor, readily accessible disconnect or remote control labeled <b>EMERGENCY DISCONNECT</b>.</li>
<li>Series strings over <b>240 V DC</b> that get field serviced must be able to be split into segments of 240 V DC or less.</li>
<li>If the disconnect is operated by remote controls that are not within sight of the battery, the disconnect must be lockable open and the control location marked on it.</li>
<li><b>Ventilation</b>: enough to keep battery gases (hydrogen) from building up to an explosive mixture ([[480.10]]).</li>
<li><b>Working space</b> per 110.26, measured from the edge of the cabinet, rack, or tray. Keep at least <b>1 in.</b> between a cell container and a wall on the side not needing service.</li>
<li><b>Vents</b>: each vented cell has a <b>flame arrester</b>; sealed cells that can build pressure have a pressure-release vent ([[480.11]]).</li>
</ul>
<div class="job"><b>On the job</b>Battery rooms: no open flames or sparks, eye wash nearby, and insulated tools. Lead-acid batteries vent hydrogen while charging.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:480-1]]
[[fig:480-2]]
[[fig:480-3]]
[[fig:480-4]]
[[fig:480-5]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Battery and Cell Terminations</b> [[480.4]]: Battery and Cell Terminations. (A) Corrosion Prevention for Batteries with Acidic or Caustic Electrolyte. Connections to and within a battery shall be assem- bled using an approved corrosion inhibitor in accordance with the battery manufacturer's instructions as outlined in the…</li><li><b>Insulation of Batteries</b> [[480.8]]: Grounding of Battery Stands and Conductive Cases. Conductive battery stands, racks, cabinets, or cases shall be grounded.</li><li><b>Battery Support Systems</b> [[480.9]]: Battery Support Systems. For battery chemistries with corrosive electrolyte, the structure that supports the battery shall be resistant to deteriorating action by the electrolyte. Metallic structures shall be provided with nonconducting support members for the cells, or shall be…</li><li><b>Battery Interconnections</b> [[480.12]]: Battery Interconnections. Flexible cables shall be permitted within the battery enclosure from battery terminals to a nearby junction box where they shall be connected to an approved wiring method. Flexible battery cables shall also be permitted between batteries and cells. Such…</li><li><b>Ground-Fault Detection</b> [[480.13]]: Ground-Fault Detection. Battery circuits exceeding 100 volts between the conductors or to ground shall be permit ted to operate with ungrounded or impedance grounded systems, provided a ground-fault detector and indicator is installed to monitor for ground faults.</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'controllers', title: 'Controllers, control circuits, overload units, motor feeders',
      html: `
<h3>Overload units [[Table 430.37]]</h3>
<p>Overloads that aren't fuses: a <b>three-phase</b> motor needs <b>3 overload units, one in each phase</b> (unless other approved protection is provided). A single-phase motor on a 2-wire circuit with one conductor grounded needs 1, in the ungrounded conductor.</p>
<h3>Controllers</h3>
<ul>
<li>A controller (other than an inverse time breaker or molded case switch) needs a <b>horsepower rating</b> at the application voltage <b>not lower than the motor's hp</b> ([[430.83(A)]]).</li>
<li>An inverse time breaker rated in amperes can be the controller for any motor.</li>
<li>A controller doesn't have to open all conductors, unless it's also the disconnect: then it opens all ungrounded conductors ([[430.84]]).</li>
<li>Each motor gets its own controller, except the group cases in [[430.87]] (several motors on one machine, like a crane or woodworking machine, and others listed).</li>
</ul>
<h3>Control circuits</h3>
<ul>
<li>When the disconnect is open, the control circuit must be disconnected from <b>all</b> sources too. If the control circuit has its own disconnect, it goes <b>immediately adjacent</b> to the motor disconnect ([[430.75(A)]]).</li>
<li>Control circuit conductors are protected per [[430.72(B)]]. If opening the circuit would create a hazard (like a fire pump), short-circuit and ground-fault protection only is allowed.</li>
</ul>
<h3>Disconnects</h3>
<p>At least one of the disconnecting means must be <b>readily accessible</b> ([[430.107]]). Rating: at least <b>115%</b> of FLC ([[430.110(A)]]).</p>
<h3>Motor feeder protection [[430.62(A)]]</h3>
<p>Feeder breaker or fuse: not greater than the <b>largest branch-circuit device</b> (the maximum allowed by 430.52) <b>plus the FLC of all the other motors</b>. Then pick the standard size that does <b>not exceed</b> that total.</p>
<div class="tip"><b>Annex D Example D8</b>Largest motor: 25 hp, 34 A × 250% = 85 A → next standard 90 A. Other motors 40 A + 40 A. 90 + 40 + 40 = 170 A → feeder breaker <b>150 A</b> (the standard size that doesn't exceed 170 A).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:430-35]]
[[fig:430-36]]
[[fig:430-37]]
[[fig:430-38]]
[[fig:430-39]]
[[fig:430-40]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'vfd', title: 'Adjustable-speed drives / VFDs (Art 430 Part X)',
      html: `
<p>Article 430 Part X ([[430.120]] through [[430.130]]) handles VFDs (variable frequency drives) and other power-conversion equipment driving motors. Part I–IX rules still apply unless Part X modifies them.</p>
<h3>General ([[430.120]])</h3>
<p>The install rules of Article 430 Part I through Part IX apply unless modified by Part X. Power conversion equipment used in adjustable-speed drive systems must comply with Part X for any input or output rated as specified in 430.120.</p>
<h3>Conductor sizing ([[430.122]])</h3>
<ul>
<li><b>Branch/feeder conductors to the drive</b>: at least <b>125% of the drive’s rated input current</b> (not motor FLC). Harmonics push input current up, so you size to the drive’s input rating.</li>
<li><b>Output conductors from drive to motor</b>: at least 125% of motor FLC per 430.22, unless the drive’s listing says otherwise.</li>
<li><b>Bypass circuit conductors</b>: sized per 430.22 (125% of FLC) because the motor runs across the line in bypass.</li>
</ul>
<h3>Overload protection ([[430.124]])</h3>
<p>Motor overload protection is still required. If the drive is marked that overload protection is included, no separate overload. If not, overload per 430.32. A bypass circuit gets its own overload on the bypass leg.</p>
<h3>Disconnecting means ([[430.128]])</h3>
<p>Disconnect allowed on the drive’s incoming line, rated at least <b>115%</b> of the drive’s rated input current.</p>
<h3>Branch-circuit SCGF protection ([[430.130]])</h3>
<p>SCGF device protects the circuit. Follow the drive’s listing for maximum acceptable protective device rating.</p>
<div class="test"><b>Exam traps</b>• VFD input conductors use <b>125% of drive input current</b>, not motor FLC ([[430.122]]).<br>• VFD disconnect is <b>115% of drive input current</b> ([[430.128]]).<br>• For a bypass circuit, treat conductors like a regular across-the-line motor circuit.</div>
<h3>Reconditioned motors/controllers ([[430.3]])</h3>
<p>Reconditioning is allowed unless prohibited elsewhere. Reconditioned equipment is listed or field-labeled as reconditioned.</p>`
    }
  ],
  questions: [
    { l: 'controllers', q: 'How many overload units does a three-phase motor need (devices other than fuses)?', c: ['3, one in each phase', '1, in any phase', '2', '6'], w: 'Table 430.37.', r: 'Table 430.37' },
    { l: 'controllers', q: 'A motor controller (not a breaker or molded case switch) must have a horsepower rating:', c: ['Not lower than the motor’s hp at the application voltage', 'At least 125% of FLC', 'At least 2 hp', 'Equal to the overload setting'], w: '430.83(A)(1).', r: '430.83(A)' },
    { l: 'controllers', q: 'Can an inverse time circuit breaker serve as a motor controller?', c: ['Yes, for all motors', 'No', 'Only under 2 hp', 'Only for dc motors'], w: '430.83(A)(2).', r: '430.83(A)' },
    { l: 'controllers', q: 'Must a motor controller open all conductors to the motor?', c: ['No, unless it is also the disconnecting means', 'Yes, always', 'Only the neutral', 'Only for 3-phase'], w: '430.84.', r: '430.84' },

    // Motor nameplate + location + control circuit additions
    { l: 'flc', q: 'A motor nameplate must include all of the following EXCEPT:', c: ['The maximum conduit fill', 'Rated volts and FLC', 'Design letter and code letter', 'Time rating'], w: '430.7 lists maker, volts/FLC, speed, HP, time rating, code/design letter, etc. Conduit fill is not a motor marking.', r: '430.7' },
    { l: 'flc', q: 'The motor code letter on the nameplate tells you about:', c: ['Locked-rotor kVA per horsepower', 'Horsepower of the motor', 'Service factor', 'Insulation class'], w: '430.7(B). Code letter drives 430.52(C) SCGF sizing.', r: '430.7' },
    { l: 'flc', q: 'A motor controller marking must include which of the following:', c: ['Short-circuit current rating', 'HP of the overload', 'Date of manufacture', 'Max ambient temp only'], w: '430.8: includes maker, voltage, current/HP, SCCR.', r: '430.8' },
    { l: 'flc', q: 'Motor controller terminals are connected with ___ conductors unless identified for other materials.', c: ['Copper', 'Aluminum', 'Any approved metal', 'Copper-clad only'], w: '430.9(B).', r: '430.9' },
    { l: 'flc', q: 'May a motor controller enclosure be used as a junction box for feed-through conductors?', c: ['Only if specifically designed with adequate space', 'Always', 'Never', 'Only in dwellings'], w: '430.10(A).', r: '430.10' },
    { l: 'flc', q: 'Motor terminal housings must be:', c: ['Metal and substantial, with an exception for ordinary nonmetallic noncombustible with internal grounding', 'Plastic only', 'Insulated', 'Fire rated'], w: '430.12(A).', r: '430.12' },
    { l: 'flc', q: 'Open motors with commutators or collector rings must be located:', c: ['Away from exposure to dust, flyings, or water', 'Within 25 ft of the disconnect', 'In a vault', 'In an ESS'], w: '430.14(B).', r: '430.14' },
    { l: 'flc', q: 'In locations where dust collects on motors enough to cause overheating, you must use:', c: ['Totally enclosed motors that do not overheat', 'Open drip proof motors', 'Nema 3R enclosures', 'Variable frequency drives'], w: '430.16.', r: '430.16' },

    // Duty cycle / overload additions
    { l: 'conductors', q: 'A three-phase motor using overload relays (not fuses) requires overload units:', c: ['One in each phase (3 total)', 'One total', 'Two in series', 'Six, two per phase'], w: '430.37.', r: '430.37' },
    { l: 'conductors', q: 'Wound-rotor secondary conductors between the motor and controller are sized at:', c: ['At least 125% of secondary FLC for continuous duty', 'At least 100% of primary FLC', 'At least 50% of secondary FLC', 'Whatever the controller specifies'], w: '430.23.', r: '430.23' },
    { l: 'conductors', q: 'Power-factor correction capacitors on the load side of overloads require:', c: ['Adjusting the overload setting', 'Doubling the overload setting', 'Removing the overload', 'Grounding the neutral twice'], w: '430.27.', r: '430.27' },
    { l: 'conductors', q: 'Automatic restarting of motors is not allowed where:', c: ['A sudden start could cause injury', 'Over 480 V', 'Above 100 HP', 'In commercial buildings'], w: '430.43.', r: '430.43' },

    // Disconnect additions
    { l: 'disconnect', q: 'At least one of the motor disconnecting means must be:', c: ['Readily accessible', 'At eye level', 'Lockable only', 'Fused'], w: '430.107.', r: '430.107' },
    { l: 'disconnect', q: 'A motor circuit disconnect rated 1000 V or less needs a current rating of at least ___ of motor FLC.', c: ['115%', '100%', '125%', '80%'], w: '430.110(A).', r: '430.110' },
    { l: 'disconnect', q: 'Motor equipment fed from more than one source requires:', c: ['A disconnect from each source, adjacent to the equipment, with signs pointing to the others', 'A single master disconnect', 'A GFCI', 'A ground-fault protection device'], w: '430.113.', r: '430.113' },
    { l: 'disconnect', q: 'For a cord-and-plug connected motor up to 2 HP:', c: ['The plug and receptacle may serve as the disconnect', 'A separate switch is required', 'A breaker is required', 'A fused disconnect is required'], w: '430.109(F).', r: '430.109' },
    { l: 'disconnect', q: 'Separately excited DC motors, series motors, and motor-generators that could overspeed need:', c: ['A speed-limiting device', 'A current limiter', 'A GFCI', 'An arc-flash label'], w: '430.89.', r: '430.89' },
    { l: 'disconnect', q: 'When may the motor disconnect be located out of sight of the motor?', c: ['When locating it in sight is impracticable and the controller disconnect is lockable open', 'Any time the controller is less than 10 ft away', 'Any time for 3-phase motors', 'Only in dwellings'], w: '430.102(B) Exception.', r: '430.102(B)' },

    // Controllers additions
    { l: 'controllers', q: 'A motor controller must be able to:', c: ['Start and stop the motor and interrupt locked-rotor current', 'Carry 300% of FLC continuously', 'Trip on short circuit', 'Reset automatically'], w: '430.82(A).', r: '430.82' },
    { l: 'controllers', q: 'A ground fault in a grounded control circuit must not:', c: ['Start the motor or bypass safety shutdowns', 'Open the motor overloads', 'De-energize the lighting', 'Affect the main breaker'], w: '430.74.', r: '430.74' },
    { l: 'controllers', q: 'An MCC main bus overcurrent device must be rated:', c: ['Not more than the MCC rating', 'Exactly 125% of the largest motor', 'The full feeder capacity', '2000 A'], w: '430.94.', r: '430.94' },
    { l: 'controllers', q: 'MCCs carry an SCCR marking that:', c: ['Must not be exceeded by the available fault current', 'Is a suggestion only', 'Equals the main breaker trip', 'Applies to individual starters only'], w: '430.99 and 110.9.', r: '430.99' },

    // VFD questions
    { l: 'vfd', q: 'Branch-circuit conductors to the input of a VFD are sized at least:', c: ['125% of the drive input current', '125% of the motor FLC', '100% of the drive output', '80% of the drive input'], w: '430.122(A).', r: '430.122' },
    { l: 'vfd', q: 'A VFD disconnect in the incoming line is sized at least:', c: ['115% of the drive input current', '125% of motor FLC', '100% of output', '150% of input'], w: '430.128.', r: '430.128' },
    { l: 'vfd', q: 'If a VFD is marked that motor overload protection is included:', c: ['No additional overload is required', 'A separate overload is still required', 'Only short-circuit protection is removed', 'The motor must still be sized at 125%'], w: '430.124(A).', r: '430.124' },
    { l: 'vfd', q: 'For a VFD with a bypass contactor, bypass-circuit conductors are sized:', c: ['Per 430.22 (125% of motor FLC), like an across-the-line motor', 'Per 430.122 (125% of drive input)', '100% of FLC', 'Per manufacturer only'], w: '430.122(A) excludes bypass circuits.', r: '430.122' },

    // Generators / transformers / vaults
    { l: 'gen', q: 'Generator conductors must have an ampacity of at least:', c: ['115% of the nameplate current', '125% of the nameplate current', '100%', '150%'], w: '445.13.', r: '445.13' },
    { l: 'gen', q: 'In the 2026 NEC, the transformer overcurrent protection tables moved from 450.3 to:', c: ['450.5', '450.4', '450.6', '450.7'], w: '2026 renumber: 450.5(A) over 1000 V; 450.5(B) 1000 V and less.', r: '450.5' },
    { l: 'gen', q: 'Dry-type transformers over 112½ kVA installed indoors generally require:', c: ['A fire-rated vault or be listed for installation in the open', 'A metal enclosure only', 'Outdoor location', 'Being placed above a drop ceiling'], w: '450.21(B).', r: '450.21' },
    { l: 'gen', q: 'Transformer vault walls and roof must have a minimum fire resistance of:', c: ['3 hours', '1 hour', '2 hours', '4 hours'], w: '450.42.', r: '450.42' },
    { l: 'gen', q: 'Transformer vaults containing more than 100 kVA must have:', c: ['A drain, where practicable', 'A steam pipe', 'An HVAC duct', 'A floor-mounted camera'], w: '450.46.', r: '450.46' },
    { l: 'gen', q: 'Foreign piping (water/HVAC) may enter a transformer vault:', c: ['No, except piping for vault fire protection or transformer cooling', 'Yes if insulated', 'Yes if over 10 ft', 'Yes in commercial buildings'], w: '450.47.', r: '450.47' },
    { l: 'gen', q: 'Capacitors must discharge residual voltage to:', c: ['50 V or less within 1 minute of disconnect', '30 V or less in 5 minutes', '0 V immediately', '120 V in 1 hour'], w: '460.6(A).', r: '460.6' },
    { l: 'gen', q: 'Capacitor circuit conductors must have an ampacity of at least:', c: ['135% of capacitor rated current', '125%', '100%', '200%'], w: '460.8.', r: '460.8' },
    { l: 'gen', q: 'Capacitor disconnects must be rated at least:', c: ['135% of capacitor current, opening all ungrounded conductors', '100% of capacitor current', '80% of nameplate', '2x the rated voltage'], w: '460.10.', r: '460.10' },

    { l: 'controllers', q: 'If a motor control circuit has its own separate disconnect, it must be:', c: ['Immediately adjacent to the motor disconnect', 'Within 50 ft', 'In the control room', 'Anywhere in sight'], w: '430.75(A).', r: '430.75(A)' },
    { l: 'controllers', q: 'How many of a motor’s disconnecting means must be readily accessible?', c: ['At least one', 'All of them', 'None', 'Only the one at the motor'], w: '430.107.', r: '430.107' },
    { l: 'controllers', q: 'Motor feeder OCPD: not greater than the largest motor branch device plus:', c: ['The sum of the FLCs of the other motors', '125% of the other motors', 'The sum of the other motor breakers', '250% of the largest FLC'], w: '430.62(A).', r: '430.62(A)' },
    { l: 'controllers', q: 'Each motor generally needs its own controller. Where is the exception for several motors on one machine?', c: ['430.87', '430.83', '430.109', '430.24'], w: '430.87 Exception.', r: '430.87', t: 'find' },
    { l: 'flc', q: 'To size motor branch-circuit conductors, use:', c: ['The FLC from Tables 430.247–430.250', 'The motor nameplate current', 'The locked-rotor current', 'The breaker size'], w: '430.6(A)(1).', r: '430.6(A)' },
    { v: 1, l: 'flc', q: 'Motor overload protection is sized from:', c: ['The nameplate full-load current', 'Table 430.250', 'Table 430.52(C)(1)', 'The conductor ampacity'], w: '430.32 uses nameplate current.', r: '430.32(A)' },
    { v: 1, l: 'flc', q: 'FLC of a 10 hp, 460 V, three-phase motor:', c: ['14 A', '28 A', '30.8 A', '11 A'], w: 'Table 430.250.', r: 'Table 430.250' },
    { v: 1, l: 'flc', q: 'FLC of a 25 hp, 460 V, three-phase motor:', c: ['34 A', '68 A', '27 A', '40 A'], w: 'Table 430.250.', r: 'Table 430.250' },
    { v: 1, l: 'flc', q: 'FLC of a 10 hp, 208 V, three-phase motor:', c: ['30.8 A', '32.2 A', '28 A', '14 A'], w: 'Table 430.250 (200 V column is 32.2).', r: 'Table 430.250' },
    { v: 1, l: 'flc', q: 'FLC of a 50 hp, 460 V, three-phase motor:', c: ['65 A', '130 A', '52 A', '77 A'], w: 'Table 430.250.', r: 'Table 430.250' },
    { l: 'flc', q: 'Single-phase motor FLCs are found in:', c: ['Table 430.248', 'Table 430.250', 'Table 430.247', 'Table 430.249'], w: '430.247 DC, 430.248 single-phase, 430.249 two-phase, 430.250 three-phase.', r: 'Table 430.248' },
    { l: 'conductors', q: 'Conductors for a single continuous-duty motor must be at least ___ of the table FLC.', c: ['125%', '100%', '115%', '150%'], w: '430.22.', r: '430.22' },
    { l: 'conductors', q: '25 hp, 460 V motor (FLC 34 A). Minimum conductor ampacity:', c: ['42.5 A', '34 A', '39.1 A', '85 A'], w: '34 × 1.25 = 42.5 A.', r: '430.22' },
    { l: 'conductors', q: 'Feeder for several motors: 125% of the largest motor FLC plus:', c: ['The sum of the other motors\' FLCs (plus other loads)', '125% of all other motors', '250% of the others', 'Nothing else'], w: '430.24.', r: '430.24' },
    { v: 1, l: 'conductors', q: 'Max overload setting for a motor with service factor 1.15:', c: ['125% of nameplate', '115% of nameplate', '140% of nameplate', '100% of nameplate'], w: '430.32(A)(1).', r: '430.32(A)' },
    { v: 1, l: 'conductors', q: 'Max overload setting for a motor with no service factor or temperature rise marking:', c: ['115% of nameplate', '125%', '130%', '100%'], w: 'All other motors: 115%.', r: '430.32(A)' },
    { v: 1, l: 'conductors', q: 'If the standard overload won\'t let a SF 1.15 motor start, it may be increased to:', c: ['140%', '130%', '150%', '175%'], w: '430.32(C).', r: '430.32(C)' },
    { v: 1, l: 'ocpd', q: 'Max inverse time breaker for a squirrel-cage motor (before next-size-up):', c: ['250% of FLC', '175%', '300%', '800%'], w: 'Table 430.52(C)(1).', r: 'Table 430.52(C)(1)' },
    { v: 1, l: 'ocpd', q: 'Max dual-element (time-delay) fuse for a squirrel-cage motor:', c: ['175% of FLC', '250%', '300%', '125%'], w: 'Table 430.52(C)(1).', r: 'Table 430.52(C)(1)' },
    { v: 1, l: 'ocpd', q: 'Max nontime-delay fuse for a single-phase motor:', c: ['300% of FLC', '175%', '250%', '400%'], w: 'Table 430.52(C)(1).', r: 'Table 430.52(C)(1)' },
    { v: 1, l: 'ocpd', q: 'Max instantaneous-trip breaker for a Design B energy-efficient motor:', c: ['1100%', '800%', '250%', '1700%'], w: 'Table 430.52(C)(1).', r: 'Table 430.52(C)(1)' },
    { v: 1, l: 'ocpd', q: '25 hp, 460 V motor (FLC 34 A), inverse time breaker. Max standard size using the next-size-up rule:', c: ['90 A', '85 A', '80 A', '100 A'], w: '34 × 2.5 = 85 → next standard size 90 A.', r: '430.52(C)' },
    { v: 1, l: 'ocpd', q: 'If an inverse time breaker won\'t start a motor with FLC under 100 A, it may be increased up to:', c: ['400% of FLC', '300%', '250%', '225%'], w: '430.52(C)(1)(b)(3).', r: '430.52(C)' },
    { v: 1, l: 'ocpd', q: 'If a time-delay fuse won\'t start the motor, it may be increased up to:', c: ['225% of FLC', '175%', '300%', '400%'], w: '430.52(C)(1)(b)(2).', r: '430.52(C)' },
    { l: 'disconnect', q: 'A motor controller disconnect must be located:', c: ['In sight from the controller', 'Within 100 ft', 'In the electrical room', 'Anywhere lockable'], w: '430.102(A).', r: '430.102(A)' },
    { l: 'disconnect', q: 'A motor disconnect must be in sight from:', c: ['The motor location and the driven machinery', 'The panel', 'The controller only', 'The building entrance'], w: '430.102(B).', r: '430.102(B)' },
    { l: 'disconnect', q: 'Motor disconnects must be rated at least ___ of the motor FLC.', c: ['115%', '125%', '100%', '150%'], w: '430.110(A).', r: '430.110(A)' },
    { l: 'disconnect', q: 'The motor-location disconnect can be omitted (with a lockable controller disconnect) when:', c: ['A disconnect at the motor is impracticable or increases hazards', 'The motor is under 1 hp', 'The panel is in the same building', 'Never'], w: '430.102(B) exception.', r: '430.102(B)' },
    { l: 'disconnect', q: 'At least one motor disconnect must be:', c: ['Readily accessible', 'Fused', 'Outdoors', 'In a locked room'], w: '430.107.', r: '430.107' },
    { l: 'ac', q: 'A/C disconnects must be:', c: ['Within sight from and readily accessible from the equipment', 'In the electrical room', 'On the access panel', 'Within 100 ft'], w: '440.14.', r: '440.14' },
    { l: 'ac', q: 'An A/C disconnect may be mounted on the unit\'s service access panel.', c: ['False', 'True', 'True if fused', 'True on rooftops'], w: 'Not on panels designed to allow access, and not covering the nameplate.', r: '440.14' },
    { l: 'ac', q: 'Conductors for a single motor-compressor must be at least ___ of the RLA or branch-circuit selection current, whichever is greater.', c: ['125%', '100%', '175%', '115%'], w: '440.32.', r: '440.32' },
    { l: 'ac', q: 'Motor-compressor branch protection generally may not exceed ___ of RLA.', c: ['175%', '125%', '250%', '300%'], w: '440.22(A); up to 225% if needed to start.', r: '440.22(A)' },
    { l: 'ac', q: 'If needed to start, motor-compressor branch protection may be increased up to:', c: ['225%', '175%', '250%', '400%'], w: '440.22(A) Exception No. 2.', r: '440.22(A)' },
    { l: 'gen', q: 'Generator conductors to the first OCPD must be at least ___ of nameplate current.', c: ['115%', '125%', '100%', '150%'], w: '445.13(A).', r: '445.13' },
    { v: 1, l: 'gen', q: 'Transformer, primary-only protection, primary current 9 A or more: max primary OCPD is:', c: ['125%', '250%', '167%', '300%'], w: 'Table 450.5(B).', r: 'Table 450.5(B)' },
    { v: 1, l: 'gen', q: 'Transformer with primary and secondary protection: max primary OCPD is:', c: ['250%', '125%', '300%', '167%'], w: 'Table 450.5(B).', r: 'Table 450.5(B)' },
    { v: 1, l: 'gen', q: 'Transformer with primary and secondary protection: max secondary OCPD (9 A or more):', c: ['125%', '250%', '167%', '100%'], w: 'Table 450.5(B).', r: 'Table 450.5(B)' },
    { l: 'gen', q: 'A transformer disconnect located remotely must be:', c: ['Lockable open with its location marked on the transformer', 'Within 25 ft', 'Fused', 'Not allowed'], w: '450.16.', r: '450.16' },
    { l: 'gen', q: 'Dry-type transformers 1000 V or less mounted on walls or columns must be readily accessible.', c: ['False', 'True', 'True over 50 kVA', 'True indoors'], w: '450.15(A).', r: '450.15' },
    { l: 'gen', q: 'Transformers with ventilation openings must be installed so that:', c: ['The openings aren\'t blocked', 'They touch the wall', 'They are enclosed in drywall', 'They face the ceiling'], w: '450.11(B).', r: '450.11' },
    { t: 'find', l: 'gen', q: 'Where is the three-phase motor full-load current table?', c: ['Table 430.250', 'Table 430.248', 'Table 430.52(C)(1)', 'Table 310.16'], w: 'Table 430.250.', r: 'Table 430.250' },
    { t: 'find', l: 'gen', q: 'Where are the max motor branch-circuit breaker and fuse percentages?', c: ['Table 430.52(C)(1)', 'Table 430.250', '430.32', 'Table 240.6(A)'], w: 'Table 430.52(C)(1).', r: 'Table 430.52(C)(1)' },
    { t: 'find', l: 'gen', q: 'Where are motor overload sizing rules?', c: ['430.32', '430.22', '430.52', '430.110'], w: '430.32.', r: '430.32' },
    { t: 'find', l: 'gen', q: 'Where is the A/C disconnect location rule?', c: ['440.14', '430.102', '210.63', '440.32'], w: '440.14.', r: '440.14' },
    { t: 'find', l: 'gen', q: 'Where is the transformer overcurrent protection table (1000 V or less)?', c: ['Table 450.5(B)', 'Table 450.5(A)', 'Table 240.4(G)', 'Table 430.72(B)'], w: 'In the 2026 NEC: Table 450.5(B).', r: 'Table 450.5(B)' },
    { v: 1, l: 'flc', q: 'FLC of a 5 hp, 208 V, three-phase motor:', c: ['16.7 A', '17.5 A', '15.2 A', '7.6 A'], w: 'Table 430.250 (200 V column is 17.5).', r: 'Table 430.250' },
    { v: 1, l: 'flc', q: 'FLC of a 100 hp, 460 V, three-phase motor:', c: ['124 A', '248 A', '99 A', '156 A'], w: 'Table 430.250.', r: 'Table 430.250' },
    { v: 1, l: 'flc', q: 'FLC of a 2 hp, 230 V, single-phase motor:', c: ['12 A', '24 A', '6.8 A', '13.2 A'], w: 'Table 430.248.', r: 'Table 430.248' },
    { v: 1, l: 'flc', q: 'FLC of a 1 hp, 115 V, single-phase motor:', c: ['16 A', '8 A', '9.8 A', '13.8 A'], w: 'Table 430.248.', r: 'Table 430.248' },
    { l: 'flc', q: 'For a low-speed motor (less than 1200 RPM), conductors and branch-circuit protection are sized from:', c: ['The nameplate current', 'Table 430.250', 'Table 430.52(C)(1)', 'Locked-rotor current'], w: '430.6(A)(2).', r: '430.6(A)' },
    { v: 1, l: 'ocpd', q: 'Max dual-element (time-delay) fuse for a wound-rotor motor:', c: ['150% of FLC', '175%', '250%', '300%'], w: 'Table 430.52(C)(1), wound-rotor row.', r: 'Table 430.52(C)(1)' },
    { v: 1, l: 'ocpd', q: 'If an inverse time breaker won\'t start a motor with FLC over 100 A, it may be increased up to:', c: ['300% of FLC', '400%', '250%', '225%'], w: '430.52(C)(1)(b)(3).', r: '430.52(C)' },
    { l: 'ocpd', q: 'Feeder protection for several motors: largest motor\'s branch breaker rating plus:', c: ['The sum of the other motors\' FLCs', '125% of the other FLCs', 'The other breakers\' ratings', 'Nothing'], w: '430.62(A). Don\'t round up to the next size.', r: '430.62(A)' },
    { l: 'disconnect', q: 'For a stationary motor of ⅛ hp or less, the disconnecting means may be:', c: ['The branch-circuit overcurrent device', 'A plug only', 'A snap switch rated 80%', 'None required'], w: '430.109(B).', r: '430.109(B)' },
    { l: 'disconnect', q: 'For a 2 hp, 230 V motor, a general-use switch may be the disconnect if its ampere rating is at least:', c: ['Twice the motor FLC', '115% of FLC', '125% of FLC', 'Equal to FLC'], w: '430.109(C)(1).', r: '430.109' },
    { l: 'disconnect', q: 'A motor disconnecting means must:', c: ['Plainly indicate whether it is open (off) or closed (on)', 'Be fused', 'Close automatically', 'Open only one pole'], w: '430.104.', r: '430.104' },
    { l: 'disconnect', q: '"In sight from" means visible and not more than ___ away.', c: ['50 ft', '25 ft', '100 ft', '10 ft'], w: '110.29.', r: '110.29' },
    { l: 'ac', q: 'The motor-compressor branch-circuit protective device is not required to be rated less than:', c: ['15 A', '20 A', '10 A', '30 A'], w: '440.22(A) Exception No. 3.', r: '440.22(A)' },
    { l: 'gen', q: 'Generators (other than cord-and-plug portable ones) need a disconnecting means that is:', c: ['Lockable open', 'Fused', 'Outdoors', 'GFCI protected'], w: '445.18(A).', r: '445.18' },
    { l: 'gen', q: 'Outside dwellings, generators rated over ___ need a remote emergency shutdown device.', c: ['15 kW', '10 kW', '25 kW', '50 kW'], w: '445.19(B).', r: '445.19' },
    { l: 'gen', q: '125 V, 15 and 20 A receptacles on a 15 kW or smaller portable generator need:', c: ['GFCI protection', 'AFCI protection', 'Tamper-resistant covers', 'Nothing special'], w: '445.20.', r: '445.20' },
    { l: 'gen', q: 'Indoor dry-type transformers over 112½ kVA (without the listed exceptions) must be installed in:', c: ['A 1-hour fire-rated transformer room', 'A vault', 'Any room', 'Outdoors only'], w: '450.21(B).', r: '450.21' },
    { l: 'gen', q: 'Indoor dry-type transformers 112½ kVA or less must be at least ___ from combustibles (unless barriered or completely enclosed, 1000 V or less).', c: ['12 in.', '6 in.', '3 ft', '6 ft'], w: '450.21(A).', r: '450.21' },
    { l: 'gen', q: 'Horizontal, readily accessible transformer tops must be:', c: ['Marked to prohibit storage', 'Painted red', 'Covered with plywood', 'Grounded separately'], w: '450.11(C).', r: '450.11' },
    { l: 'batt', q: 'Article 480 applies to stationary batteries with a capacity greater than:', c: ['1 kWh', '10 kWh', '100 Ah', '50 V'], w: '480.1: greater than 3.6 MJ (1 kWh).', r: '480.1' },
    { l: 'batt', q: 'A disconnecting means is required for ungrounded conductors from a stationary battery over:', c: ['60 V DC', '30 V DC', '120 V DC', '240 V DC'], w: '480.7(A).', r: '480.7' },
    { l: 'batt', q: 'The stationary battery disconnect must be readily accessible and located:', c: ['Within sight of the battery', 'At the service', 'Outdoors', 'Within 100 ft'], w: '480.7(A).', r: '480.7' },
    { l: 'batt', q: 'Field-serviced battery strings over ___ must be able to be split into segments not over that voltage.', c: ['240 V DC', '120 V DC', '60 V DC', '600 V DC'], w: '480.7(C).', r: '480.7' },
    { l: 'batt', q: 'Each vented battery cell must have:', c: ['A flame arrester', 'A GFCI', 'A fuse', 'A pressure gauge'], w: '480.11(A).', r: '480.11' },
    { l: 'batt', q: 'Minimum clearance between a battery cell container and a wall on the side not requiring service:', c: ['1 in.', '6 in.', '3 ft', '½ in.'], w: '480.10(C).', r: '480.10' },
    { t: 'find', l: 'batt', q: 'Where are motor disconnect location (in sight) rules?', c: ['430.102', '430.109', '440.14', '430.32'], w: '430.102.', r: '430.102' },
    { t: 'find', l: 'batt', q: 'Where are the conductor sizing rules for a single motor-compressor?', c: ['440.32', '440.22', '430.22', '440.14'], w: '440.32.', r: '440.32' },
    { t: 'find', l: 'batt', q: 'Where are generator conductor sizing rules (115%)?', c: ['445.13', '445.18', '250.34', '700.12'], w: '445.13.', r: '445.13' },
    { t: 'find', l: 'batt', q: 'Where is the stationary battery disconnect requirement?', c: ['480.7', '706.15', '480.10', '240.21'], w: '480.7.', r: '480.7' },
  
    { t: 'find', l: 'flc', q: 'Find the 2026 NEC rule on Scope: "This article covers motors, motor branch-circuit and feeder conductors and their…"', c: ['430.1', '430.11', '430.32', '430.54'], w: 'Auto-generated from Mike Holt Vol. 1 (430.1).', r: '430.1' },
    { t: 'find', l: 'flc', q: 'Find the 2026 NEC rule on Location of Motors: "Motors shall be located so that adequate ventilation is provided and so that maintenance,…"', c: ['430.14', '430.108', '430.96', '430.16'], w: 'Auto-generated from Mike Holt Vol. 1 (430.14).', r: '430.14' },
    { t: 'find', l: 'flc', q: 'Find the 2026 NEC rule on Highest Rated or Smallest Rated Motor: "In determin- ing compliance with 430.24, 430.53(B), and 430.53(C), the highest rated or…"', c: ['430.17', '430.23', '430.94', '430.85'], w: 'Auto-generated from Mike Holt Vol. 1 (430.17).', r: '430.17' },
    { t: 'find', l: 'flc', q: 'Find the 2026 NEC rule on General: "Article 430 Part III specifies overload devices intended to protect motors, motorcontrol…"', c: ['430.31', '430.75', '430.11', '430.101'], w: 'Auto-generated from Mike Holt Vol. 1 (430.31).', r: '430.31' },
    { t: 'find', l: 'flc', q: 'Find the 2026 NEC rule on General: "Article 430 Part IV specifies devices intended to protect the motor branch-circuit…"', c: ['430.51', '430.36', '430.31', '430.17'], w: 'Auto-generated from Mike Holt Vol. 1 (430.51).', r: '430.51' },
    { t: 'find', l: 'flc', q: 'Find the 2026 NEC rule on Combined Overcurrent Protection: "Motor _branch- circuit short-circuit and ground-fault protection and motor overload…"', c: ['430.55', '430.122', '430.44', '430.132'], w: 'Auto-generated from Mike Holt Vol. 1 (430.55).', r: '430.55' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on Scope: "This article applies to electric motor-driven air conditioning and refrigerating…"', c: ['440.1', '440.34', '440.15', '440.64'], w: 'Auto-generated from Mike Holt Vol. 1 (440.1).', r: '440.1' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on Grounding and Bonding: "Where equipment is installed outdoors on a roof, an equipment grounding conductor of the…"', c: ['440.9', '440.53', '440.63', '440.15'], w: 'Auto-generated from Mike Holt Vol. 1 (440.9).', r: '440.9' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on General: "Article 440 Part III specifies devices intended to protect the branch-circuit conductors,…"', c: ['440.21', '440.10', '440.53', '440.4'], w: 'Auto-generated from Mike Holt Vol. 1 (440.21).', r: '440.21' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on Motor-Compressor(s) With or Without Additional Motor Loads: "Conductors supplying one or more motor compressor(s) with or without an additional motor…"', c: ['440.33', '440.13', '440.21', '440.2'], w: 'Auto-generated from Mike Holt Vol. 1 (440.33).', r: '440.33' },
    { t: 'find', l: 'gen', q: 'Find the 2026 NEC rule on Scope: "This article contains installation and other requirements for generators"', c: ['445.1', '445.16', '445.12', '445.14'], w: 'Auto-generated from Mike Holt Vol. 1 (445.1).', r: '445.1' },
    { t: 'find', l: 'gen', q: 'Find the 2026 NEC rule on Marking: "(1) Nameplate. Each generator shall be provided with an accessible nameplate providing…"', c: ['445.11', '445.2', '445.12', '445.14'], w: 'Auto-generated from Mike Holt Vol. 1 (445.11).', r: '445.11' },
    { t: 'find', l: 'batt', q: 'Find the 2026 NEC rule on Battery and Cell Terminations: "(A) Corrosion Prevention for Batteries with Acidic or Caustic Electrolyte. Connections to…"', c: ['480.4', '480.14', '480.1', '480.9'], w: 'Auto-generated from Mike Holt Vol. 1 (480.4).', r: '480.4' },
    { t: 'find', l: 'batt', q: 'Find the 2026 NEC rule on Grounding of Battery Stands and Conductive Cases: "Conductive battery stands, racks, cabinets, or cases shall be grounded"', c: ['480.8', '480.14', '480.5', '480.6'], w: 'Auto-generated from Mike Holt Vol. 1 (480.8).', r: '480.8' },
    { t: 'find', l: 'batt', q: 'Find the 2026 NEC rule on Battery Support Systems: "For battery chemistries with corrosive electrolyte, the structure that supports the…"', c: ['480.9', '480.7', '480.4', '480.12'], w: 'Auto-generated from Mike Holt Vol. 1 (480.9).', r: '480.9' },
    { t: 'find', l: 'batt', q: 'Find the 2026 NEC rule on Battery Interconnections: "Flexible cables shall be permitted within the battery enclosure from battery terminals to…"', c: ['480.12', '480.2', '480.4', '480.8'], w: 'Auto-generated from Mike Holt Vol. 1 (480.12).', r: '480.12' },
    { t: 'find', l: 'batt', q: 'Find the 2026 NEC rule on Ground-Fault Detection: "Battery circuits exceeding 100 volts between the conductors or to ground shall be permit…"', c: ['480.13', '480.9', '480.8', '480.5'], w: 'Auto-generated from Mike Holt Vol. 1 (480.13).', r: '480.13' },
  ]
});
