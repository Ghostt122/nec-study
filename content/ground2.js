(window.MODULES ||= []).push({
  id: 'ground2', icon: '🔩', title: 'Grounding & Bonding: More Rules',
  blurb: 'Which systems must be grounded, the neutral at the service, no neutral-to-ground on the load side, what equipment must be grounded, and replacement receptacles.',
  lessons: [
    {
      id: 'systems', title: 'Which systems are grounded, and which wire',
      html: `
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
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'service', title: 'The neutral and the bond at the service (250.24)',
      html: `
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
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'equipment', title: 'What equipment must be grounded',
      html: `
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
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'replace', title: 'Adding a ground to an old outlet (250.130(C))',
      html: `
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
<!--HOLT_FIGS_END-->`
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
    { l: 'replace', q: 'Can that new EGC connect to an EGC of another branch circuit from the same panel?', c: ['Yes', 'No', 'Only in dwellings', 'Only with a GFCI'], w: '250.130(C)(4).', r: '250.130(C)' }
  ]
});
