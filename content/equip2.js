(window.MODULES ||= []).push({
  id: 'equip2', icon: '💡', title: 'Equipment: Lights, A/C, Heat, Transformers',
  blurb: 'Luminaire wet/damp ratings, support and grounding; A/C disconnects and sizing; heating controls; dry-type transformer clearances.',
  lessons: [
    {
      id: 'lum', title: 'Luminaires (Article 410)',
      html: `
<ul>
<li><b>Wet and damp locations</b> ([[410.10(A)]]): water can't get into wiring compartments or lampholders. In a <b>wet</b> location the luminaire must be marked <b>suitable for wet locations</b>. In a <b>damp</b> location it can be marked for <b>wet or damp</b>.</li>
<li>Corrosive locations need luminaires suitable for them ([[410.10(B)]]).</li>
<li>Near combustibles: combustible material can't be heated over <b>90°C (194°F)</b> ([[410.11]]).</li>
<li>Over highly combustible material: unswitched lampholders, and unless each has its own switch, at least <b>8 ft above the floor</b> or guarded ([[410.12]]).</li>
<li>Support ([[410.30(A)]]): a luminaire over <b>6 lb</b> or over <b>16 in.</b> in any dimension can't hang from a lampholder's screw shell.</li>
<li>Poles used as raceways ([[410.30(B)]]): need a handhole at least <b>2 in. × 4 in.</b> with a wet-location cover.</li>
<li>LED and discharge luminaires supported independently of the box connect through a raceway, MC, AC, MI, NM, or cord as allowed ([[410.24(A)]]).</li>
<li>Exposed metal parts must be connected to an <b>equipment grounding conductor</b> ([[410.42]]), mechanically ([[410.44]]).</li>
<li>Luminaires aren't raceways unless listed for it, identified for through-wiring, or designed to connect end to end ([[410.64]]).</li>
<li>Branch-circuit conductors within <b>3 in.</b> of a ballast, LED driver, power supply, or transformer need <b>90°C</b> insulation unless the luminaire is marked otherwise ([[410.68]]).</li>
</ul>
<div class="job"><b>On the job</b>Fixture whips into troffers on a commercial job are usually MC or flex: that's 410.24(A) at work. Use 90°C wire (THHN) inside the fixture near the driver (410.68).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:410-6]]
[[fig:410-7]]
[[fig:410-8]]
[[fig:410-9]]
[[fig:410-10]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'ac', title: 'A/C and refrigeration (Article 440)',
      html: `
<ul>
<li><b>Disconnect rating</b> ([[440.12(A)]]): at least <b>115%</b> of the nameplate rated-load current or branch-circuit selection current, whichever is greater.</li>
<li><b>Location</b> ([[440.14]]): <b>within sight</b> from and <b>readily accessible</b> from the unit. It may be on or in the unit, must have 110.26(A) working space, and can't be on a panel that's removed for access to the unit or where it hides the nameplate.</li>
<li>Cord-and-plug equipment (window units, refrigerators, drinking water coolers): the plug and receptacle can be the disconnect ([[440.13]]).</li>
<li><b>Conductors</b>: at least <b>125%</b> of the rated-load current or branch-circuit selection current, whichever is greater ([[440.32]]).</li>
<li><b>Breaker or fuse</b>: not over <b>175%</b> of RLA or BCSC, whichever is greater ([[440.22(A)]]).</li>
<li>Room A/C supply cord: max <b>10 ft</b> at 120 V, <b>6 ft</b> at 208 or 240 V ([[440.64]]).</li>
<li>Single-phase cord-and-plug room A/C needs a factory-installed <b>LCDI, AFCI, or HDCI</b> in the plug or within 12 in. of it ([[440.65]]).</li>
</ul>
<div class="tip"><b>Nameplate words</b>MCA = minimum circuit ampacity (size the wire to it). MOCP or "max fuse/breaker" = the largest OCPD allowed. On the job, the nameplate numbers already include the 125% and 175% math.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:440-6]]
[[fig:440-7]]
[[fig:440-8]]
[[fig:440-9]]
[[fig:440-10]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'heat', title: 'Heating equipment (Articles 422 and 424)',
      html: `
<ul>
<li><b>Central heating equipment</b> (furnace, not electric space heating) gets an <b>individual branch circuit</b> ([[422.12]]). Directly associated pumps, valves, humidifiers, and similar can share it, and so can permanently connected A/C and the required service receptacle and light.</li>
<li>Fixed electric space-heating equipment keeps the required spacing from combustibles unless listed for direct contact ([[424.13]]).</li>
<li>A <b>thermostat</b> can also be the disconnect if it has a marked <b>"off"</b> position, opens <b>all ungrounded conductors</b> when manually turned off, and can't turn itself back on automatically from off ([[424.20(A)]]).</li>
<li>Ceiling paddle fans: supported independently of the box, or by a box or system listed and identified for fan support ([[422.18(A)]]).</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:424-1]]
[[fig:424-2]]
[[fig:424-3]]
[[fig:424-4]]
[[fig:424-5]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'xfmr', title: 'Transformers (Article 450)',
      html: `
<ul>
<li>Dry-type indoors, <b>112½ kVA or less</b>: at least <b>12 in.</b> from combustible material unless there's a fire-resistant, heat-insulated barrier ([[450.21(A)]]). This doesn't apply to completely enclosed units of 1000 V or less (except for vent openings).</li>
<li>Dry-type indoors, <b>over 112½ kVA</b>: in a transformer room with at least a <b>1-hour</b> fire rating, with exceptions such as Class 155 insulation with a barrier or <b>6 ft horizontal / 12 ft vertical</b> separation ([[450.21(B)]]).</li>
<li>Dry-type outdoors: weatherproof enclosure; over 112½ kVA, not within <b>12 in.</b> of combustible building materials unless Class 155 or higher and completely enclosed ([[450.22]]).</li>
<li>Nameplate must show manufacturer, kVA, frequency, voltages, <b>impedance for 25 kVA and larger</b>, clearances for ventilated units, liquid type, and the insulation temperature class for dry-types ([[450.13(A)]]).</li>
<li>Terminal wire-bending space follows [[312.9]] ([[450.14]]).</li>
<li>Paralleled transformers switched as a unit need overcurrent protection per [[450.5(B)]] for 1000 V and less ([[450.9]]).</li>
</ul>
<div class="tip"><b>Overcurrent protection</b>For 1000 V and less, the primary/secondary OCPD percentages are in [[Table 450.5(B)]] (it was 450.3(B) in older codes).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:450-4]]
[[fig:450-5]]
[[fig:450-6]]
[[fig:450-7]]
[[fig:450-8]]
<!--HOLT_FIGS_END-->`
    }
  ],
  questions: [
    { l: 'lum', q: 'A luminaire installed in a wet location must be marked:', c: ['Suitable for wet locations', 'Suitable for damp locations', 'Rainproof', 'Nothing special'], w: '410.10(A).', r: '410.10(A)' },
    { l: 'lum', q: 'A luminaire in a damp location may be marked:', c: ['Suitable for wet or damp locations', 'Only suitable for wet locations', 'Only suitable for dry locations', 'Not marked'], w: '410.10(A).', r: '410.10(A)' },
    { l: 'lum', q: 'Luminaires must keep combustible material from getting hotter than:', c: ['90°C (194°F)', '60°C (140°F)', '75°C (167°F)', '105°C (221°F)'], w: '410.11.', r: '410.11' },
    { l: 'lum', q: 'Lampholders over highly combustible material without individual switches must be at least ___ above the floor (or guarded).', c: ['8 ft', '6 ft 7 in.', '7 ft', '10 ft'], w: '410.12.', r: '410.12' },
    { l: 'lum', q: 'A luminaire can\'t be supported by a lampholder screw shell if it weighs more than:', c: ['6 lb', '50 lb', '35 lb', '16 lb'], w: '410.30(A): over 6 lb or over 16 in. in any dimension.', r: '410.30(A)' },
    { l: 'lum', q: 'A light pole used as a raceway needs a handhole at least:', c: ['2 in. × 4 in.', '4 in. × 4 in.', '6 in. × 6 in.', '1 in. × 2 in.'], w: '410.30(B)(1).', r: '410.30(B)' },
    { l: 'lum', q: 'Branch-circuit conductors within 3 in. of an LED driver or ballast must be rated at least:', c: ['90°C', '60°C', '75°C', '105°C'], w: '410.68.', r: '410.68' },
    { l: 'lum', q: 'Can a luminaire be used as a raceway for circuit conductors?', c: ['Only if listed for it, identified for through-wiring, or designed for end-to-end connection', 'Always', 'Never', 'Only in dwellings'], w: '410.64.', r: '410.64' },
    { l: 'lum', q: 'Exposed conductive surfaces of luminaires must be:', c: ['Connected to an equipment grounding conductor', 'Painted', 'Insulated with tape', 'Connected to the neutral'], w: '410.42.', r: '410.42' },
    { l: 'ac', q: 'An A/C disconnect must be rated at least ___ of the nameplate RLA or BCSC, whichever is greater.', c: ['115%', '125%', '175%', '100%'], w: '440.12(A)(1).', r: '440.12(A)' },
    { l: 'ac', q: 'An A/C disconnecting means must be located:', c: ['Within sight from and readily accessible from the unit', 'In the panel', 'Anywhere in the building', 'Within 50 ft'], w: '440.14.', r: '440.14' },
    { l: 'ac', q: 'Can an A/C disconnect be mounted on the access panel of the unit?', c: ['No, not on panels designed for access to the equipment', 'Yes, always', 'Only on rooftop units', 'Only if fused'], w: '440.14.', r: '440.14' },
    { l: 'ac', q: 'For a window A/C unit, what can serve as the disconnecting means?', c: ['The attachment plug and receptacle', 'Only a separate switch', 'The thermostat', 'The panel breaker only'], w: '440.13.', r: '440.13' },
    { l: 'ac', q: 'Maximum cord length for a 240 V room air conditioner?', c: ['6 ft', '10 ft', '3 ft', '15 ft'], w: '440.64: 10 ft at 120 V, 6 ft at 208/240 V.', r: '440.64' },
    { l: 'ac', q: 'Maximum cord length for a 120 V room air conditioner?', c: ['10 ft', '6 ft', '8 ft', '12 ft'], w: '440.64.', r: '440.64' },
    { l: 'ac', q: 'A single-phase cord-connected room A/C must have a factory-installed:', c: ['LCDI, AFCI, or HDCI', 'GFCI only', 'Surge protector', 'Fuse in the plug'], w: '440.65.', r: '440.65' },
    { l: 'ac', q: 'A/C branch-circuit conductors are sized at least ___ of RLA or BCSC, whichever is greater.', c: ['125%', '115%', '175%', '100%'], w: '440.32.', r: '440.32' },
    { l: 'heat', q: 'Central heating equipment (a furnace) must be supplied by:', c: ['An individual branch circuit', 'Any general-purpose circuit', 'The lighting circuit', 'A shared receptacle circuit'], w: '422.12.', r: '422.12' },
    { l: 'heat', q: 'Can a furnace\'s individual branch circuit also supply its humidifier and pumps?', c: ['Yes, directly associated auxiliary equipment', 'No, never', 'Only if 30 A', 'Only with a GFCI'], w: '422.12 Exception No. 1.', r: '422.12' },
    { l: 'heat', q: 'A thermostat can serve as the heater disconnect if it:', c: ['Has a marked "off" position and opens all ungrounded conductors when manually off', 'Is programmable', 'Is within 50 ft', 'Has a lock'], w: '424.20(A).', r: '424.20(A)' },
    { l: 'heat', q: 'A ceiling paddle fan may be supported by:', c: ['A box or system listed and identified for fan support (or independently of the box)', 'Any ceiling box', 'Drywall anchors', 'The fixture wires'], w: '422.18(A).', r: '422.18(A)' },
    { l: 'xfmr', q: 'An indoor dry-type transformer rated 112½ kVA or less must be at least ___ from combustible material (unless separated by a barrier).', c: ['12 in.', '6 in.', '3 ft', '6 ft'], w: '450.21(A).', r: '450.21(A)' },
    { l: 'xfmr', q: 'An individual indoor dry-type transformer over 112½ kVA generally goes in a transformer room with a fire rating of at least:', c: ['1 hour', '2 hours', '3 hours', '30 minutes'], w: '450.21(B).', r: '450.21(B)' },
    { l: 'xfmr', q: 'A dry-type transformer installed outdoors must have:', c: ['A weatherproof enclosure', 'A vault', 'A fence only', 'Oil insulation'], w: '450.22.', r: '450.22' },
    { l: 'xfmr', q: 'A transformer nameplate must show impedance for transformers rated:', c: ['25 kVA and larger', 'Any size', '112½ kVA and larger', 'Over 1000 V only'], w: '450.13(A)(5).', r: '450.13(A)' },
    { l: 'xfmr', q: 'Transformer overcurrent protection for 1000 V and less is in:', c: ['Table 450.5(B)', 'Table 450.3(B)', 'Table 240.6(A)', 'Table 430.52(C)(1)'], w: 'Renumbered in 2026.', r: 'Table 450.5(B)', t: 'find' },
    { l: 'xfmr', q: 'Where are the indoor dry-type transformer clearance rules?', c: ['450.21', '450.22', '450.9', '110.26'], w: '450.21 indoors; 450.22 outdoors.', r: '450.21', t: 'find' }
  ]
});
