(window.MODULES ||= []).push({
  id: 'special', icon: '🏕️', title: 'Mobile Homes, RVs, Marinas, Communications',
  blurb: 'The special occupancies the exam names: mobile home service, RV site equipment, marina shore power and GFPE, their load calculations, and communications cables entering buildings.',
  lessons: [
    {
      id: 'mh', title: 'Mobile and manufactured homes (Article 550)',
      html: `
<ul>
<li>Power supply: no more than <b>one listed 50 A</b> mobile home feeder assembly, or a permanently installed feeder ([[550.10(A)]]). A home with gas or oil heat and cooking can use a listed <b>40 A</b> power-supply cord (Exception No. 1).</li>
<li>The cord's plug is <b>3-pole, 4-wire, grounding type, 50 A, 125/250 V</b> ([[550.10(C)]]).</li>
<li>Park distribution to the lots is <b>single-phase, 120/240 V</b> ([[550.50]]).</li>
<li><b>Mobile home</b> service equipment is <b>not</b> mounted in or on the mobile home, and it must be <b>within sight</b> of the home it serves ([[550.51(A)]]). A <b>manufactured home</b> can have it on the home if the conditions in [[550.51(B)]] are met (permanent foundation or anchoring, grounding electrode, warning label, and more).</li>
<li>Mobile home service equipment is rated at least <b>100 A at 120/240 V</b> ([[550.51(C)]]).</li>
<li>Outdoor disconnect: bottom of the enclosure at least <b>2 ft</b> above grade, handle grip no higher than <b>6 ft 7 in.</b> ([[550.51(G)]]).</li>
<li>Reconnecting existing service equipment to a replacement home requires a <b>surge protective device</b> ([[550.51(E)]]).</li>
</ul>`
    },
    {
      id: 'rv', title: 'RV parks (Article 551)',
      html: `
<h3>Site receptacles [[551.71(A)]]</h3>
<ul>
<li>Every site with power gets site supply equipment with <b>weather-resistant</b> receptacles (they don't have to be tamper-resistant).</li>
<li><b>20 A, 125 V</b> receptacle at <b>all</b> sites.</li>
<li><b>30 A, 125 V</b> at a minimum of <b>70%</b> of the sites.</li>
<li><b>50 A, 125/250 V</b> at a minimum of <b>40% of new sites</b> and 20% of existing sites. Every site with a 50 A receptacle also gets a 30 A, 125 V receptacle.</li>
<li>Dedicated tent sites with 15 or 20 A can be left out of the percentages ([[551.71(B)]]).</li>
<li>In site equipment, GFCI is required only for the 125 V, single-phase, 15 and 20 A receptacles ([[551.71(D)]]).</li>
</ul>
<h3>Site supply equipment [[551.77]]</h3>
<ul>
<li>Back-in sites: on the <b>left (road) side</b> of the parked RV, on a line <b>5 to 7 ft</b> from the left edge of the stand, from the rear of the stand up to 15 ft forward ([[551.77(A)]]).</li>
<li>A disconnecting switch or circuit breaker for the RV's supply ([[551.77(B)]]).</li>
<li>Unobstructed access at least <b>2 ft wide and 6 ft 6 in. high</b> ([[551.77(C)]]).</li>
<li>Mounted at least <b>2 ft</b> above the electrical datum plane and no more than <b>6 ft 6 in.</b> ([[551.77(D)]]).</li>
</ul>`
    },
    {
      id: 'marina', title: 'Marinas and docks (Article 555)',
      html: `
<ul>
<li>Electrical components (not wiring methods) at least <b>12 in. above the deck</b> and not below the <b>electrical datum plane</b> ([[555.30(A)]]).</li>
<li>Receptacles on a fixed pier: at least <b>12 in.</b> above the deck and not below the datum plane (555.33, right after [[555.32]]).</li>
<li>Wiring methods must be identified for wet locations and include a <b>wire-type insulated EGC</b> ([[555.34(A)]]).</li>
<li><b>GFPE on feeders and branch circuits: not more than 100 mA</b> ([[555.35(A)]]).</li>
<li><b>Shore power receptacles: listed GFPE not more than 30 mA</b> ([[555.35]](C)(1)).</li>
<li>Other outlets: <b>GFCI</b> for single-phase up to 150 V to ground and 60 A, or three-phase up to 150 V to ground and 100 A ([[555.35]](C)(2)).</li>
<li>Each boat gets a disconnect: breaker or switch, labeled, <b>readily accessible</b>, within <b>30 in.</b> of the receptacle it controls, on the supply side ([[555.36(B)]]). Each shore power outlet also gets an <b>emergency shutoff</b>.</li>
<li>Gasketed enclosures need a <b>weep hole</b> for condensation ([[555.32]]).</li>
</ul>
<div class="tip"><b>Why so strict</b>Current leaking into fresh water can paralyze and drown swimmers near a dock. That's why marinas have low ground-fault trip settings.</div>`
    },
    {
      id: 'loads', title: 'Load calculations for parks and marinas (Article 120)',
      html: `
<p>In 2026 these moved into Article 120. The calculation trainer has practice problems for each.</p>
<h3>RV parks [[120.130]]</h3>
<ul>
<li>Per site: <b>12,000 VA</b> with 50 A; <b>3600 VA</b> with both 20 and 30 A; <b>2400 VA</b> with only 20 A; <b>600 VA</b> for 20 A tent sites.</li>
<li>Then apply [[Table 120.130(A)]] by number of sites: 1 = 100%, 2 = 90%, 3 = 80%, 4 = 75%, 5 = 65%, 6 = 60%, 7–9 = 55%, 10–12 = 50%, 13–15 = 48%, 16–18 = 47%, 19–21 = 45%, 22–24 = 43%, 25–35 = 42%, 36+ = 41%.</li>
</ul>
<div class="tip"><b>Book example</b>20 sites with 20 and 30 A: 20 × 3600 = 72,000 VA × 45% = <b>32,400 VA</b> (Informational Note No. 1).</div>
<h3>Marina shore power [[Table 120.120]]</h3>
<p>Add up the <b>ratings</b> of the receptacles, then apply: 1–4 = 100%, 5–8 = 90%, 9–14 = 80%, 15–30 = 70%, 31–40 = 60%, 41–50 = 50%, 51–70 = 40%, 71+ = 30%. If a slip has two receptacles of different voltages, count only the one with the larger kW demand.</p>
<h3>Mobile home parks [[120.141]]</h3>
<p>Each lot is the larger of <b>16,000 VA</b> or the calculated load of the largest typical home, then [[Table 120.141]]: 1 = 100%, 2 = 55%, 3 = 44%, 4 = 39%, 5 = 33%, 6 = 29%, 7–9 = 28%, 10–12 = 27%, 13–15 = 26%, 16–21 = 25%, 22–40 = 24%, 41–60 = 23%, 61+ = 22%.</p>
<p>Inside one mobile home ([[120.140(A)]]): lighting is length × width × <b>3 VA/ft²</b>, plus 1500 VA per small-appliance circuit and 1500 VA for laundry; first 3000 VA at 100%, the rest at 35%.</p>`
    },
    {
      id: 'comm', title: 'Communications cables entering buildings (Chapter 8)',
      html: `
<p>Phone, data, fiber, and CATV cables coming into a building follow Article 800, with bonding rules in 750.100.</p>
<h3>Overhead [[800.44]]</h3>
<ul>
<li>On shared poles, comm cables go <b>below</b> the power conductors where practicable, and never on a cross-arm that carries power.</li>
<li>Power (0–750 V) running above comm drops: at least <b>12 in.</b> apart anywhere in the span, with <b>40 in.</b> between the two services at the pole.</li>
<li>At least <b>8 ft</b> above roofs they pass over ([[800.44(B)]]). Exceptions: garages and similar auxiliary buildings, and <b>18 in.</b> over just the overhang if no more than <b>4 ft</b> passes over it and it ends at a through-the-roof or above-the-roof raceway or support.</li>
</ul>
<h3>Other rules</h3>
<ul>
<li>Keep at least <b>6 ft</b> from <b>lightning protection conductors</b> where practicable ([[800.53]]).</li>
<li>Metal entrance conduit must be bonded to the building grounding electrode system ([[800.49]]).</li>
</ul>
<h3>Bonding conductor [[750.100]]</h3>
<ul>
<li>Copper or other corrosion-resistant conductor; insulated, covered, or bare; solid or stranded.</li>
<li>Not smaller than <b>14 AWG</b>, and it doesn't have to be larger than <b>6 AWG</b>.</li>
<li>As short as practicable; in one- and two-family dwellings, not over <b>20 ft</b>.</li>
</ul>`
    }
  ],
  questions: [
    { l: 'comm', q: 'Communications cables passing over a roof need a vertical clearance of at least:', c: ['8 ft', '3 ft', '10 ft', '18 in.'], w: '800.44(B).', r: '800.44(B)' },
    { l: 'comm', q: 'Communications cables should be kept at least ___ from lightning protection conductors where practicable.', c: ['6 ft', '2 ft', '10 ft', '12 in.'], w: '800.53.', r: '800.53' },
    { l: 'comm', q: 'The communications bonding conductor must not be smaller than:', c: ['14 AWG', '10 AWG', '6 AWG', '12 AWG'], w: '750.100(A)(3): min 14 AWG, need not exceed 6 AWG.', r: '750.100' },
    { l: 'comm', q: 'In a one- or two-family dwelling, the communications bonding conductor can be no longer than:', c: ['20 ft', '10 ft', '50 ft', '6 ft'], w: '750.100(A)(4).', r: '750.100' },
    { l: 'comm', q: 'On a shared pole, communications cables go:', c: ['Below the power conductors where practicable', 'Above the power conductors', 'On the power cross-arm', 'Anywhere'], w: '800.44(A)(1)-(2).', r: '800.44' },
    { l: 'comm', q: 'Power conductors running above a communications drop need at least ___ separation in the span.', c: ['12 in.', '40 in.', '6 in.', '8 ft'], w: '800.44(A)(4): 12 in. in the span, 40 in. at the pole.', r: '800.44' },
    { l: 'mh', q: 'A mobile home\'s power supply is no more than one listed mobile home feeder assembly rated:', c: ['50 A', '30 A', '100 A', '60 A'], w: '550.10(A).', r: '550.10(A)' },
    { l: 'mh', q: 'A mobile home with gas heat and gas cooking may use a listed power-supply cord rated:', c: ['40 A', '30 A', '50 A', '60 A'], w: '550.10(A) Exception No. 1.', r: '550.10(A)' },
    { l: 'mh', q: 'The mobile home cord plug is:', c: ['3-pole, 4-wire, grounding, 50 A, 125/250 V', '2-pole, 3-wire, 30 A, 125 V', '4-pole, 5-wire, 50 A, 208 V', '2-pole, 30 A, 250 V'], w: '550.10(C).', r: '550.10(C)' },
    { l: 'mh', q: 'Mobile home service equipment may be mounted:', c: ['Not in or on the mobile home, but within sight of it', 'On the mobile home', 'Inside the mobile home', 'Anywhere in the park'], w: '550.51(A).', r: '550.51(A)' },
    { l: 'mh', q: 'Mobile home service equipment must be rated at least:', c: ['100 A at 120/240 V', '50 A at 120/240 V', '200 A at 120/240 V', '60 A at 240 V'], w: '550.51(C).', r: '550.51(C)' },
    { l: 'mh', q: 'The mobile home park distribution system to the lots is:', c: ['Single-phase, 120/240 V', 'Three-phase, 208Y/120 V', 'Three-phase, 480 V', 'Single-phase, 277 V'], w: '550.50.', r: '550.50' },
    { l: 'mh', q: 'An outdoor mobile home disconnect enclosure\'s bottom must be at least ___ above finished grade.', c: ['2 ft', '1 ft', '3 ft', '6 ft 7 in.'], w: '550.51(G).', r: '550.51(G)' },
    { l: 'rv', q: 'In an RV park, a 20 A, 125 V receptacle is required at:', c: ['All sites', '70% of sites', '40% of sites', 'Tent sites only'], w: '551.71(A)(1).', r: '551.71(A)' },
    { l: 'rv', q: 'A 30 A, 125 V receptacle is required at a minimum of ___ of RV sites.', c: ['70%', '40%', '20%', '100%'], w: '551.71(A)(2).', r: '551.71(A)' },
    { l: 'rv', q: 'A 50 A, 125/250 V receptacle is required at a minimum of ___ of new RV sites.', c: ['40%', '70%', '20%', '100%'], w: '551.71(A)(3): 40% of new, 20% of existing.', r: '551.71(A)' },
    { l: 'rv', q: 'RV site receptacles must be listed as:', c: ['Weather-resistant', 'Tamper-resistant', 'Hospital grade', 'Isolated ground'], w: '551.71(A): weather-resistant; tamper-resistant not required.', r: '551.71(A)' },
    { l: 'rv', q: 'On a back-in RV site, the site supply equipment goes on:', c: ['The left (road) side of the parked RV', 'The right side', 'Behind the RV', 'Anywhere on the site'], w: '551.77(A).', r: '551.77(A)' },
    { l: 'rv', q: 'RV site supply equipment must have unobstructed access at least:', c: ['2 ft wide and 6 ft 6 in. high', '3 ft wide and 6 ft 6 in. high', '30 in. wide and 7 ft high', '2 ft wide and 8 ft high'], w: '551.77(C).', r: '551.77(C)' },
    { l: 'rv', q: 'RV site supply equipment is mounted at least ___ above the electrical datum plane.', c: ['2 ft', '1 ft', '3 ft', '4 ft'], w: '551.77(D): 2 ft min, 6 ft 6 in. max.', r: '551.77(D)' },
    { l: 'marina', q: 'Electrical components on a dock must be at least ___ above the deck.', c: ['12 in.', '6 in.', '18 in.', '24 in.'], w: '555.30(A)(1).', r: '555.30(A)' },
    { l: 'marina', q: 'Feeders and branch circuits serving docks must have GFPE rated not more than:', c: ['100 mA', '30 mA', '5 mA', '1 A'], w: '555.35(A).', r: '555.35(A)' },
    { l: 'marina', q: 'Shore power receptacles must have listed GFPE rated not more than:', c: ['30 mA', '100 mA', '5 mA', '6 mA'], w: '555.35(C)(1).', r: '555.35' },
    { l: 'marina', q: 'The disconnect for a boat\'s shore power must be within ___ of the receptacle it controls.', c: ['30 in.', '6 ft', '50 ft', '12 in.'], w: '555.36(B).', r: '555.36(B)' },
    { l: 'marina', q: 'Wiring methods at a marina must include:', c: ['A wire-type insulated equipment grounding conductor', 'Only the raceway as the ground', 'A bare neutral', 'No grounding'], w: '555.34(A)(1).', r: '555.34(A)' },
    { l: 'marina', q: 'Gasketed breaker and switch enclosures at a marina need:', c: ['A weep hole to drain condensation', 'A padlock', 'A window', 'Heaters'], w: '555.32.', r: '555.32' },
    { l: 'loads', q: 'For an RV park load calc, a site with a 50 A supply is counted at:', c: ['12,000 VA', '3600 VA', '2400 VA', '9600 VA'], w: '120.130(A)(1).', r: '120.130(A)' },
    { l: 'loads', q: 'For an RV park load calc, a site with both 20 A and 30 A supplies is counted at:', c: ['3600 VA', '2400 VA', '12,000 VA', '600 VA'], w: '120.130(A)(2).', r: '120.130(A)' },
    { l: 'loads', q: 'Demand factor for 20 RV sites?', c: ['45%', '41%', '50%', '55%'], w: 'Table 120.130(A): 19–21 sites = 45%.', r: 'Table 120.130(A)' },
    { l: 'loads', q: 'Demand factor for 12 shore power receptacles at a marina?', c: ['80%', '70%', '90%', '60%'], w: 'Table 120.120: 9–14 = 80%.', r: 'Table 120.120' },
    { l: 'loads', q: 'Each lot in a mobile home park is calculated at no less than:', c: ['16,000 VA', '12,000 VA', '20,000 VA', '10,000 VA'], w: '120.141.', r: '120.141' },
    { l: 'loads', q: 'Demand factor for 8 mobile homes?', c: ['28%', '29%', '27%', '33%'], w: 'Table 120.141: 7–9 = 28%.', r: 'Table 120.141' },
    { l: 'loads', q: 'Inside one mobile home, the lighting load is figured at:', c: ['3 VA per ft² (length × width × 3)', '2 VA per ft²', '1500 VA per room', '5 VA per ft²'], w: '120.140(A)(1).', r: '120.140(A)' },
    { l: 'loads', q: 'Where is the RV park demand factor table?', c: ['Table 120.130(A)', 'Table 551.73(A)', 'Table 120.45', 'Table 120.141'], w: 'Moved to Article 120 in 2026.', r: 'Table 120.130(A)', t: 'find' }
  ]
});
