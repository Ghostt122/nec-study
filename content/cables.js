(window.MODULES ||= []).push({
  id: 'cables', icon: '🧵', title: 'Cables: Every Type, Rule by Rule',
  blurb: 'Bend radius, where each cable is allowed and not allowed, support, ampacity, and grounding for MC, AC, NM, TC, SE/USE, UF, and MI.',
  lessons: [
    {
      id: 'radius', title: 'Bending radius of every cable',
      html: `
<p>Every cable article has a <b>.24 Bending Radius</b> section. The radius is measured to the <b>inner edge</b> of the bend, as a multiple of the cable's diameter. Bend tighter than this and you can crack the armor or damage the insulation.</p>
<div class="tablewrap"><table>
<tr><th>Cable</th><th>Minimum bending radius</th><th>Section</th></tr>
<tr><td><b>AC</b> (armored, "BX")</td><td>5 × cable diameter</td><td>[[320.24]]</td></tr>
<tr><td><b>MC</b>, interlocked armor or corrugated sheath (the common kind)</td><td>7 × external diameter of the metal sheath</td><td>[[330.24(B)]]</td></tr>
<tr><td><b>MC</b>, smooth sheath</td><td>10 × up to ¾ in. diameter<br>12 × over ¾ in. up to 1½ in.<br>15 × over 1½ in.</td><td>[[330.24(A)]]</td></tr>
<tr><td><b>MC</b> with shielded conductors</td><td>12 × one conductor's diameter or 7 × the whole cable, whichever is greater</td><td>[[330.24(C)]]</td></tr>
<tr><td><b>NM / NMC</b> (Romex)</td><td>5 × cable diameter</td><td>[[334.24]]</td></tr>
<tr><td><b>SE / USE</b></td><td>5 × cable diameter</td><td>[[338.24]]</td></tr>
<tr><td><b>UF</b></td><td>5 × cable diameter</td><td>[[340.24]]</td></tr>
<tr><td><b>MI</b></td><td>5 × up to ¾ in. diameter<br>10 × over ¾ in. up to 1 in.</td><td>[[332.24]]</td></tr>
<tr><td><b>TC</b>, no metal shielding</td><td>4 × up to 1 in.<br>5 × over 1 in. up to 2 in.<br>6 × over 2 in.</td><td>[[336.24]]</td></tr>
<tr><td><b>TC</b> with metallic shielding</td><td>12 × overall diameter</td><td>[[336.24]]</td></tr>
</table></div>
<div class="tip"><b>Flat cables</b>For flat NM, SE, and UF: bending on the flat side, use the <b>small (minor) dimension</b>; any other bend, use the <b>large (major) dimension</b> ([[334.24]], [[338.24]], [[340.24]]).</div>
<div class="job"><b>On the job</b>Example: ½ in. diameter MC (interlocked): 7 × ½ = 3½ in. minimum radius to the inside of the bend. Make a nice sweep instead of a sharp kink where it comes out of a box.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:330-3]]
[[fig:334-3]]
[[fig:336-1]]
<!--HOLT_FIGS_END-->`
    },
    {
      id: 'mc', title: 'MC cable (Article 330)',
      html: `
<h3>Where MC is allowed [[330.10]]</h3>
<ul>
<li>Services, feeders, and branch circuits; power, lighting, control, and signal circuits.</li>
<li>Indoors or outdoors, exposed or concealed.</li>
<li>Direct buried, or in cable tray, only where <b>identified</b> for that use.</li>
<li>In any raceway, and as aerial cable on a messenger.</li>
<li>In hazardous locations only where another article specifically allows it.</li>
<li>In damp or wet locations only with a <b>jacket over the metal covering</b>, plus one of the conditions in [[330.10(A)]](11) (for example, the metal covering is impervious to moisture).</li>
</ul>
<h3>Where it isn't [[330.12]]</h3>
<ul>
<li>Where subject to <b>physical damage</b>.</li>
<li>Where exposed to the corrosive conditions listed (direct buried or in concrete unless identified for it; cinder fill, strong chlorides, caustic alkalis, chlorine or hydrochloric acid vapors) unless the sheath resists them or is protected.</li>
</ul>
<h3>Securing [[330.30]]</h3>
<ul>
<li>Use listed cable ties identified for securement and support, listed staples, straps, hangers, or similar, or another approved means that won't damage it. MC fittings and connectors count as support.</li>
<li>Secure at least every <b>6 ft</b>. Cables with <b>four or fewer conductors, 10 AWG or smaller</b>: also within <b>12 in.</b> of every box, cabinet, fitting, or termination ([[330.30(B)]]).</li>
<li>Vertical runs of listed cable with ungrounded conductors <b>250 kcmil and larger</b>: secured at intervals up to <b>10 ft</b>.</li>
</ul>
<h3>Grounding</h3>
<p>When MC is used as the equipment grounding conductor, it must meet [[250.118(A)]](10) and [[Table 250.122]] ([[330.108]]). The common interlocked MC has an insulated green EGC inside; don't count on the armor unless the cable is the type listed for it.</p>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:330-4]]
[[fig:330-5]]
[[fig:330-6]]
[[fig:330-7]]
[[fig:330-8]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4939]]
<!--HOLT2026_END-->`
    },
    {
      id: 'ac', title: 'AC cable (Article 320)',
      html: `
<h3>Allowed [[320.10]]</h3>
<ul>
<li>Feeders and branch circuits, <b>exposed or concealed</b>.</li>
<li>In cable trays, and in <b>dry locations</b>.</li>
<li>Embedded in plaster on brick or masonry (not in damp or wet locations), and fished in the air voids of masonry block walls that aren't exposed to excessive moisture.</li>
</ul>
<h3>Not allowed [[320.12]]</h3>
<ul>
<li>Where subject to physical damage.</li>
<li>In <b>damp or wet locations</b>.</li>
<li>In masonry voids exposed to excessive moisture, where exposed to corrosive conditions, or in plaster in damp or wet locations.</li>
</ul>
<h3>The anti-short bushing [[320.40]]</h3>
<p>Wherever the armor ends you need a fitting to protect the wires, <b>plus an insulating bushing</b> (the red "anti-short") between the conductors and the armor. The connector must let the bushing be <b>visible for inspection</b>.</p>
<h3>In thermal insulation [[320.80]]</h3>
<p>AC in thermal insulation must have <b>90°C</b> conductors, but its ampacity can't go over the <b>60°C</b> value. You can start from the 90°C value for correction and adjustment.</p>
<h3>Grounding [[320.108]]</h3>
<p>AC cable's armor (with its bonding strip) must give an adequate fault current path to act as the equipment grounding conductor.</p>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:320-3]]
[[fig:320-4]]
[[fig:320-5]]
[[fig:320-6]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4936]]
[[page2026:p2026_4938]]
<!--HOLT2026_END-->`
    },
    {
      id: 'nm', title: 'NM cable (Romex, Article 334)',
      html: `
<h3>Where NM is allowed [[334.10]]</h3>
<ul>
<li>One- and two-family dwellings and their attached or detached garages and storage buildings.</li>
<li>Multifamily dwellings (and their detached garages) permitted to be <b>Type III, IV, or V construction</b>.</li>
<li>Other structures permitted to be Type III, IV, or V construction, with the cable inside walls, floors, or ceilings that give a thermal barrier with at least a <b>15-minute finish rating</b>.</li>
</ul>
<p>Commercial jobs are often Type I or II construction, which is a big reason you run pipe and MC there instead of NM.</p>
<h3>Where it isn't [[334.12]]</h3>
<ul>
<li>Any building not allowed by 334.10.</li>
<li><b>Exposed in a dropped ceiling</b> in anything other than dwellings.</li>
<li>As service-entrance cable.</li>
<li>Commercial garages with hazardous locations, theaters (except as allowed in 518.6(C)), motion picture studios, storage battery rooms, hoistways, elevators or escalators.</li>
<li><b>Embedded in poured concrete</b>, cement, or aggregate, and in hazardous locations except where specifically permitted.</li>
</ul>
<h3>Exposed work [[334.15]]</h3>
<ul>
<li>Follow the surface of the building finish or running boards.</li>
<li>Protect it from damage where needed with RMC, IMC, EMT, <b>Schedule 80 PVC</b>, RTRC marked -XW, or other approved means.</li>
<li>Passing through a floor: enclose it in one of those, extending at least <b>6 in. above the floor</b>, with a bushing or adapter where the cable enters and leaves.</li>
<li>Unfinished basements and crawl spaces, run at angles to the joists: cables at least <b>two 6 AWG or three 8 AWG</b> conductors can be secured directly to the joists' lower edges ([[334.15(C)]]).</li>
</ul>
<h3>Ampacity [[334.80]]</h3>
<p>NM ampacity can't exceed the <b>60°C</b> value, even though the conductors are 90°C. Use the 90°C value only as a starting point for correction and adjustment.</p>
<div class="tip"><b>Support</b>NM: every 4½ ft and within 12 in. of boxes ([[334.30]]); see the Securing &amp; Supporting section.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:334-4]]
[[fig:334-5]]
[[fig:334-6]]
[[fig:334-7]]
[[fig:334-8]]
[[fig:334-9]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4940]]
[[page2026:p2026_4941]]
<!--HOLT2026_END-->`
    },
    {
      id: 'others', title: 'TC, SE/USE, UF, and MI cable',
      html: `
<h3>TC: tray cable [[336.10]]</h3>
<ul>
<li>Power, lighting, control, and signal circuits; <b>in cable trays</b> and in raceways; outdoors on a messenger.</li>
<li><b>TC-ER</b> ("exposed run") can leave the tray and run to equipment in <b>industrial establishments</b> where only qualified persons service it, if it's continuously supported and protected ([[336.10]](7)).</li>
<li>Not allowed where exposed to physical damage, outside a raceway or tray except as permitted, or in direct sun unless identified as sunlight resistant ([[336.12]]).</li>
</ul>
<h3>SE and USE: service-entrance cable</h3>
<ul>
<li>SE can be used as service-entrance conductors ([[338.10(A)]]), and for feeders and branch circuits under [[338.10(B)]].</li>
<li>SE can't be used where subject to physical damage unless protected per 230.50(B), or <b>underground</b> with or without a raceway ([[338.12(A)]]).</li>
<li><b>USE</b> is the underground version: <b>not for interior wiring</b> ([[338.12(B)]]).</li>
</ul>
<h3>UF: underground feeder [[340.10]]</h3>
<ul>
<li>Underground, including <b>direct burial</b>; wet, dry, or corrosive locations; and as NM-style interior wiring (multiconductor, following Article 334).</li>
<li>Not as service-entrance cable, not in commercial garages, theaters, studios, battery rooms, or hoistways, not <b>embedded in concrete</b>, and not in direct sun unless identified as sunlight resistant ([[340.12]]).</li>
<li>Ampacity: <b>60°C</b> conductors ([[340.80]]).</li>
</ul>
<h3>MI: mineral-insulated</h3>
<p>Copper sheath packed with magnesium oxide. Bend radius 5 × or 10 × its diameter ([[332.24]]).</p>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:336-2]]
[[fig:336-3]]
[[fig:338-1]]
[[fig:338-2]]
[[fig:340-1]]
[[fig:340-2]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4942]]
<!--HOLT2026_END-->`
    }
  ],
  questions: [
    { l: 'radius', q: 'Minimum bending radius of Type NM cable?', c: ['5 times the cable diameter', '7 times the cable diameter', '10 times the cable diameter', '12 times the cable diameter'], w: 'Measured to the inner edge of the bend.', r: '334.24', v: 1, },
    { l: 'radius', q: 'Minimum bending radius of Type AC cable?', c: ['5 times the cable diameter', '7 times the cable diameter', '3 times the cable diameter', '10 times the cable diameter'], w: '320.24.', r: '320.24', v: 1, },
    { l: 'radius', q: 'Minimum bending radius of interlocked-armor Type MC cable?', c: ['7 times the external diameter of the metallic sheath', '5 times the cable diameter', '12 times the cable diameter', '15 times the cable diameter'], w: '330.24(B): interlocked-type armor or corrugated sheath.', r: '330.24(B)', v: 1, },
    { l: 'radius', q: 'Smooth-sheath MC cable ¾ in. or less in diameter: minimum bending radius?', c: ['10 times the external diameter', '7 times the external diameter', '12 times the external diameter', '15 times the external diameter'], w: '330.24(A)(1).', r: '330.24(A)', v: 1, },
    { l: 'radius', q: 'Smooth-sheath MC cable over 1½ in. in diameter: minimum bending radius?', c: ['15 times the external diameter', '12 times the external diameter', '10 times the external diameter', '7 times the external diameter'], w: '330.24(A)(3).', r: '330.24(A)', v: 1, },
    { l: 'radius', q: 'Type TC cable with metallic shielding: minimum bending radius?', c: ['12 times the overall diameter', '4 times the overall diameter', '6 times the overall diameter', '5 times the overall diameter'], w: '336.24.', r: '336.24' },
    { l: 'radius', q: 'Type TC cable without shielding, 1 in. or less in diameter: minimum bending radius?', c: ['4 times the overall diameter', '5 times the overall diameter', '6 times the overall diameter', '12 times the overall diameter'], w: '336.24(1).', r: '336.24', v: 1, },
    { l: 'radius', q: 'Type UF cable: minimum bending radius?', c: ['5 times the cable diameter', '7 times the cable diameter', '10 times the cable diameter', '4 times the cable diameter'], w: '340.24.', r: '340.24', v: 1, },
    { l: 'radius', q: 'Bending a flat NM cable on its flat side, the bending radius is based on:', c: ['The minor (smaller) diameter', 'The major (larger) diameter', 'The diameter of one conductor', 'The box size'], w: '334.24.', r: '334.24' },
    { l: 'radius', q: 'The bending radius of a cable is measured to:', c: ['The inner edge of the bend', 'The outer edge of the bend', 'The center of the cable', 'The nearest box'], w: '"The radius of the curve of the inner edge of any bend."', r: '334.24' },
    { l: 'radius', q: 'Where do you find the bending radius for Type MC cable?', c: ['330.24', '330.30', '334.24', '300.34'], w: 'Each cable article puts bending radius in its .24 section.', r: '330.24', t: 'find' },
    { l: 'radius', q: 'Where do you find the bending radius for Type TC cable?', c: ['336.24', '336.10', '392.24', '330.24'], w: 'Article 336, .24.', r: '336.24', t: 'find' },
    { l: 'mc', q: 'MC cable with four or fewer conductors, 10 AWG or smaller, must be secured within ___ of every box.', c: ['12 in.', '6 ft', '18 in.', '3 ft'], w: '330.30(B).', r: '330.30(B)' },
    { l: 'mc', q: 'MC cable must be secured at intervals not exceeding:', c: ['6 ft', '4½ ft', '10 ft', '3 ft'], w: '330.30(B).', r: '330.30(B)' },
    { l: 'mc', q: 'Vertical runs of listed MC with ungrounded conductors 250 kcmil and larger may be secured at intervals up to:', c: ['10 ft', '6 ft', '4½ ft', '15 ft'], w: '330.30(B).', r: '330.30(B)' },
    { l: 'mc', q: 'MC cable in a wet location needs:', c: ['A jacket over the metallic covering (and one of the listed conditions)', 'Nothing extra', 'To be in EMT', 'A 90°C rating only'], w: '330.10(A)(11).', r: '330.10(A)' },
    { l: 'mc', q: 'MC cable is NOT permitted:', c: ['Where subject to physical damage', 'Exposed', 'In a raceway', 'For feeders'], w: '330.12(1).', r: '330.12' },
    { l: 'mc', q: 'Can MC cable fittings and connectors be counted as support?', c: ['Yes', 'No', 'Only outdoors', 'Only for 250 kcmil and larger'], w: '330.30(A).', r: '330.30(A)' },
    { l: 'ac', q: 'Type AC cable is NOT permitted in:', c: ['Damp or wet locations', 'Dry locations', 'Cable trays', 'Concealed work'], w: '320.12(2).', r: '320.12' },
    { l: 'ac', q: 'Where the armor of AC cable ends, you need a fitting AND:', c: ['An insulating bushing that is visible for inspection', 'A grounding bushing', 'Tape over the armor', 'A conduit body'], w: '320.40: the anti-short bushing.', r: '320.40' },
    { l: 'ac', q: 'AC cable in thermal insulation: conductors must be rated ___ but ampacity can\'t exceed the ___ value.', c: ['90°C; 60°C', '75°C; 60°C', '90°C; 75°C', '60°C; 90°C'], w: '320.80(A)(1).', r: '320.80(A)' },
    { l: 'ac', q: 'Can AC cable be used for feeders and branch circuits in concealed work?', c: ['Yes, exposed or concealed', 'Only exposed', 'Only in dwellings', 'No'], w: '320.10(1).', r: '320.10' },
    { l: 'nm', q: 'NM cable passing through a floor must be enclosed in conduit or tubing extending at least ___ above the floor.', c: ['6 in.', '12 in.', '18 in.', '3 in.'], w: '334.15(B)(1)(b).', r: '334.15(B)' },
    { l: 'nm', q: 'The ampacity of NM cable can\'t exceed the value for a conductor rated:', c: ['60°C', '75°C', '90°C', '105°C'], w: '334.80(A).', r: '334.80' },
    { l: 'nm', q: 'In a commercial office, can NM be run exposed above a dropped ceiling?', c: ['No', 'Yes', 'Yes, if stapled to the grid', 'Only for lighting'], w: '334.12(2): not exposed in dropped ceilings other than dwellings.', r: '334.12' },
    { l: 'nm', q: 'Can NM cable be embedded in poured concrete?', c: ['No', 'Yes', 'Only in a slab-on-grade', 'Only 10 AWG and larger'], w: '334.12(9).', r: '334.12' },
    { l: 'nm', q: 'NM protection from damage may be Schedule ___ PVC.', c: ['80', '40', 'Either 40 or 80', 'A'], w: '334.15(B)(1)(a).', r: '334.15(B)' },
    { l: 'nm', q: 'In an unfinished basement, NM run across joists can be secured directly to the joists\' lower edges if it is at least:', c: ['Two 6 AWG or three 8 AWG conductors', 'Two 12 AWG conductors', 'Three 10 AWG conductors', 'Any size'], w: '334.15(C).', r: '334.15(C)' },
    { l: 'nm', q: 'NM in other Type III, IV, or V structures must be inside walls, floors, or ceilings with a thermal barrier of at least a ___ finish rating.', c: ['15-minute', '30-minute', '1-hour', '2-hour'], w: '334.10(3).', r: '334.10' },
    { l: 'others', q: 'TC-ER cable can leave the tray and run exposed to equipment in:', c: ['Industrial establishments where only qualified persons service it', 'Any dwelling', 'Retail stores', 'Schools'], w: '336.10(7).', r: '336.10' },
    { l: 'others', q: 'Type SE cable can be installed underground:', c: ['No, not with or without a raceway', 'Yes, in a raceway', 'Yes, direct buried', 'Only for services'], w: '338.12(A)(2).', r: '338.12(A)' },
    { l: 'others', q: 'Type USE cable can be used for:', c: ['Underground service, not interior wiring', 'Interior branch circuits', 'Wiring in a dropped ceiling', 'Wiring in a hoistway'], w: '338.12(B)(1): not for interior wiring.', r: '338.12(B)' },
    { l: 'others', q: 'The ampacity of Type UF cable is that of:', c: ['60°C conductors', '75°C conductors', '90°C conductors', 'Table 310.17'], w: '340.80.', r: '340.80' },
    { l: 'others', q: 'Can UF cable be direct buried?', c: ['Yes', 'No', 'Only in conduit', 'Only under 50 V'], w: '340.10(1).', r: '340.10' },
    { l: 'others', q: 'Can UF be used as service-entrance cable?', c: ['No', 'Yes', 'Only overhead', 'Only underground'], w: '340.12(1).', r: '340.12' },
    { l: 'others', q: 'UF in direct sunlight must be:', c: ['Identified as sunlight resistant', 'Painted', 'In EMT', 'Never allowed'], w: '340.12(9).', r: '340.12' }
  ]
});
