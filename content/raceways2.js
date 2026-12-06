(window.MODULES ||= []).push({
  id: 'raceways2', icon: '🛤️', title: 'More Raceways: ENT, LFNC, Gutters, Surface',
  blurb: 'Uses, limits, sizes, fill, and support for ENT (smurf tube), liquidtight nonmetallic, auxiliary gutters, and surface metal raceway.',
  lessons: [
    {
      id: 'ent', title: 'ENT, "smurf tube" (Article 362)',
      html: `
<ul>
<li>Allowed in any building <b>not over three floors above grade</b> (exposed where not subject to damage, or concealed), and in taller buildings when concealed behind a 15-minute finish rating, among the uses in [[362.10]]. The "first floor" is the one with 50% or more of its exterior wall at or above grade; one extra parking or storage level is allowed.</li>
<li><b>Not allowed</b> ([[362.12]]): in hazardous locations (unless another article allows it), to <b>support luminaires</b> or other equipment, where the ambient is over <b>50°C (122°F)</b> unless listed otherwise, for <b>direct burial</b>, exposed except where 362.10 allows, and in theaters except per 518.6 and 520.5.</li>
<li>Sizes: <b>½ in. minimum, 2½ in. maximum</b> ([[362.20]]).</li>
<li>Secure every <b>3 ft</b> and within <b>3 ft</b> of each box, cabinet, or fitting ([[362.30(A)]]).</li>
</ul>
<div class="job"><b>On the job</b>You'll see blue ENT in slabs and in block walls. It can't hold up a light, and it can't be buried in dirt.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:362-2]]
[[fig:362-3]]
[[fig:362-4]]
[[fig:362-5]]
[[fig:362-6]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4957]]
<!--HOLT2026_END-->`
    },
    {
      id: 'lfnc', title: 'Liquidtight flexible nonmetallic conduit, LFNC (Article 356)',
      html: `
<ul>
<li>Use it where you need <b>flexibility</b>, or protection from vapors, oils, liquids, or solids; outdoors and direct buried only where <b>listed and marked</b> for it ([[356.10]]).</li>
<li>Not where subject to <b>physical damage</b>, above its listed temperature, or in hazardous locations unless allowed ([[356.12]]).</li>
<li>Length: <b>not longer than 6 ft</b> except as allowed by 356.10(5) or where a longer length is approved as essential for flexibility ([[356.12]]).</li>
<li>Sizes: <b>½ in. minimum</b> (⅜ in. only for motor leads or a listed 6 ft luminaire or equipment tap), <b>4 in. maximum</b> ([[356.20]]).</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:356-1]]
[[fig:356-2]]
[[fig:356-3]]
[[fig:356-4]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4953]]
[[page2026:p2026_4954]]
<!--HOLT2026_END-->`
    },
    {
      id: 'gutter', title: 'Auxiliary gutters (Article 366)',
      html: `
<ul>
<li>A gutter is a trough that adds wiring space next to switchboards, panels, and meter banks. It <b>can't enclose switches, OCPDs, or appliances</b> ([[366.12]]).</li>
<li>Sheet metal gutter fill: conductors and cables can't be over <b>20%</b> of the inside cross-section ([[366.22(A)]]).</li>
<li>Adjustment factors apply only when there are <b>more than 30</b> current-carrying conductors at any cross section ([[366.23(A)]]).</li>
<li>Splices and taps are allowed where reachable through removable covers, and conductors plus splices can't fill more than <b>75%</b> ([[366.56(A)]]).</li>
</ul>
<div class="tip"><b>Same numbers as wireways</b>Metal wireways also use 20% fill, more than 30 conductors before derating, and 75% at splices (see the Chapter 3 lessons).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:376-1]]
[[fig:376-2]]
[[fig:376-3]]
[[fig:376-4]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'surface', title: 'Surface metal raceway ("Wiremold," Article 386)',
      html: `
<ul>
<li>Allowed in <b>dry locations</b>, Class I Division 2 as permitted, under raised floors per 645.6(E)(2), and passing through dry walls and floors if the piece through the wall is unbroken ([[386.10]]).</li>
<li>Not allowed where subject to <b>severe physical damage</b>, at <b>300 V or more between conductors</b> unless the metal is at least 0.040 in. thick, where subject to corrosive vapors, in hoistways, or concealed except as allowed ([[386.12]]).</li>
<li>Number of conductors: no more than the raceway is designed for ([[386.22]]).</li>
<li>Support: per the <b>manufacturer's instructions</b> ([[386.30]]).</li>
</ul>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:386-1]]
[[fig:386-2]]
[[fig:386-3]]
[[fig:386-4]]
<!--HOLT_FIGS_END-->`
    }
  ],
  questions: [
    { l: 'ent', q: 'ENT can be used in buildings up to ___ floors above grade without special finish requirements.', c: ['Three', 'Two', 'Five', 'Ten'], w: '362.10(1).', r: '362.10' },
    { l: 'ent', q: 'Can ENT be used to support a luminaire?', c: ['No', 'Yes', 'Only under 6 lb', 'Only in ceilings'], w: '362.12(2).', r: '362.12' },
    { l: 'ent', q: 'Can ENT be direct buried in the earth?', c: ['No', 'Yes', 'Only 2 ft deep', 'Only with concrete cap'], w: '362.12(4).', r: '362.12' },
    { l: 'ent', q: 'ENT can\'t be used where the ambient temperature exceeds ___ unless listed otherwise.', c: ['50°C (122°F)', '30°C (86°F)', '60°C (140°F)', '90°C (194°F)'], w: '362.12(3).', r: '362.12' },
    { l: 'ent', q: 'ENT must be securely fastened at intervals not exceeding:', c: ['3 ft', '10 ft', '4½ ft', '6 ft'], w: '362.30(A).', r: '362.30(A)' },
    { l: 'ent', q: 'Largest trade size of ENT allowed?', c: ['2½ in.', '2 in.', '4 in.', '6 in.'], w: '362.20(B): metric designator 63.', r: '362.20', v: 1, },
    { l: 'lfnc', q: 'LFNC is generally limited to lengths of no more than:', c: ['6 ft', '3 ft', '10 ft', '25 ft'], w: '356.12(3).', r: '356.12' },
    { l: 'lfnc', q: 'Can LFNC be direct buried?', c: ['Where listed and marked for it', 'Never', 'Always', 'Only under concrete'], w: '356.10(4).', r: '356.10' },
    { l: 'lfnc', q: 'LFNC is NOT permitted:', c: ['Where subject to physical damage', 'Outdoors when listed', 'Where flexibility is needed', 'Exposed'], w: '356.12(1).', r: '356.12' },
    { l: 'lfnc', q: 'Largest trade size of LFNC allowed?', c: ['4 in.', '2 in.', '6 in.', '1¼ in.'], w: '356.20(B): metric designator 103.', r: '356.20', v: 1, },
    { l: 'gutter', q: 'Can an auxiliary gutter enclose a circuit breaker?', c: ['No', 'Yes', 'Only a main breaker', 'Only if fused'], w: '366.12.', r: '366.12' },
    { l: 'gutter', q: 'Conductor fill in a sheet metal auxiliary gutter is limited to:', c: ['20%', '40%', '75%', '60%'], w: '366.22(A).', r: '366.22(A)' },
    { l: 'gutter', q: 'At splices, conductors and splices in an auxiliary gutter can fill up to:', c: ['75%', '20%', '40%', '50%'], w: '366.56(A).', r: '366.56(A)' },
    { l: 'gutter', q: 'Adjustment factors apply in a sheet metal gutter when current-carrying conductors exceed:', c: ['30', '3', '9', '20'], w: '366.23(A)(1)(a).', r: '366.23(A)' },
    { l: 'surface', q: 'Surface metal raceway is permitted in:', c: ['Dry locations', 'Wet locations', 'Hoistways', 'Concealed spaces anywhere'], w: '386.10(1).', r: '386.10' },
    { l: 'surface', q: 'At 300 V or more between conductors, surface metal raceway needs metal at least:', c: ['0.040 in. thick', '0.020 in. thick', '0.10 in. thick', '1/8 in. thick'], w: '386.12(2).', r: '386.12' },
    { l: 'surface', q: 'How is surface metal raceway supported?', c: ['Per the manufacturer\'s installation instructions', 'Every 3 ft', 'Every 10 ft', 'Within 12 in. of boxes only'], w: '386.30.', r: '386.30' }
  ]
});
