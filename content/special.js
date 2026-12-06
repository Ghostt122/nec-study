(window.MODULES ||= []).push({
  id: 'special', icon: '🏕️', title: 'Mobile Homes, RVs, Marinas, Communications',
  blurb: 'The special occupancies the exam names: mobile home service, RV site equipment, marina shore power and GFPE, their load calculations, and communications cables entering buildings.',
  lessons: [
    {
      id: 'mh', title: 'Mobile and manufactured homes (Article 550)', html: `
<ul>
<li>Power supply: no more than <b>one listed 50 A</b> mobile home feeder assembly, or a permanently installed feeder ([[550.10(A)]]). A home with gas or oil heat and cooking can use a listed <b>40 A</b> power-supply cord (Exception No. 1).</li>
<li>The cord's plug is <b>3-pole, 4-wire, grounding type, 50 A, 125/250 V</b> ([[550.10(C)]]).</li>
<li>Park distribution to the lots is <b>single-phase, 120/240 V</b> ([[550.50]]).</li>
<li><b>Mobile home</b> service equipment is <b>not</b> mounted in or on the mobile home, and it must be <b>within sight</b> of the home it serves ([[550.51(A)]]). A <b>manufactured home</b> can have it on the home if the conditions in [[550.51(B)]] are met (permanent foundation or anchoring, grounding electrode, warning label, and more).</li>
<li>Mobile home service equipment is rated at least <b>100 A at 120/240 V</b> ([[550.51(C)]]).</li>
<li>Outdoor disconnect: bottom of the enclosure at least <b>2 ft</b> above grade, handle grip no higher than <b>6 ft 7 in.</b> ([[550.51(G)]]).</li>
<li>Reconnecting existing service equipment to a replacement home requires a <b>surge protective device</b> ([[550.51(E)]]).</li>
</ul>
<!--NEC26_RULES_START-->
<h3>More rules from the 2026 NEC (verified against the book)</h3>
<p class="dim small">Pulled from the 2026 NEC and not already covered above.</p>
<ul><li><b>550.1</b>: Scope. This article covers electrical conductors and equipment installed within or on mobile and manufactured homes, conductors that connect mobile and manufactured homes to a supply of electricity, and installation of electrical wiring, luminaires, equipment, and appurtenances r [[550.1]]</li><li><b>550.2</b>: Listing Requirements. All electrical materials, devices, appliances, fittings, and other equipment shall be listed and labeled. [[550.2]]</li><li><b>550.4</b>: General Requirements. (A) In Other Than Mobile Home Parks. Mobile homes instal- led in other than mobile home parks shall comply with the requirements of this article. (B) Connection to Wiring System. [[550.4]]</li><li><b>550.11</b>: The manufacturer shall provide written installation instruc- tions stating the proper feeder conductor sizes for the raceway and the size of the junction box to be used. 550.11 Disconnecting Means and Branch-Circuit Protective Equipment. [[550.11]]</li><li><b>550.12</b>: Branch Circuits. The number of branch circuits required shall be determined in accordance with 550.12(A) through 550.12(E). (A) Lighting. [[550.12]]</li><li><b>550.13</b>: Receptacle Outlets. (A) Grounding-Type Receptacle Outlets. All receptacle outlets shall comply with the following: (1) Be of grounding type (2) Be installed according to 406. [[550.13]]</li><li><b>550.14</b>: Appliances. (A) Fasten Appliances in Transit. Means shall be provided to securely fasten appliances when the mobile home is in transit. Informational Note: See 550.18 for requirements on grounding. (B) Accessibility. [[550.14]]</li><li><b>550.15</b>: Luminaires. (A) Pendants. Listed pendanttype luminaires or pendant cords shall be permitted. (B) Bathtub and Shower Luminaires. Where a luminaire is installed over a bathtub or in a shower stall, it shall be of the enclosed and gasketed type listed for wet locations. T=TIA. 550. [[550.15]]</li><li><b>550.16</b>: Equipment. Outdoor electrical equipment shall be listed for wet locations or outdoor use. Outdoor electrical equipment located on the underside of the home, under roof extensions, or in similarly protected locations shall be listed for use in damp locations. [[550.16]]</li><li><b>550.17</b>: Wiring Methods and Materials. Except as specifically limited in this section, the wiring methods and materials inclu- ded in this code shall be used in mobile homes. [[550.17]]</li><li><b>550.18</b>: Grounding. Grounding of both electrical and nonelec- trical metal parts in a mobile home shall be through connec- tion to a grounding bus in the mobile home panelboard and be connected through the green-colored insulated conductor in the feeder assembly or the feeder wiring to th [[550.18]]</li><li><b>550.19</b>: Testing. (A) Dielectric Strength Test. The wiring of each mobile home shall be subjected to a I-minute, 900-volt, dielectric strength test (with all switches closed) between live parts (including neutral conductor) and the mobile home ground. [[550.19]]</li><li><b>550.41</b>: Interconnection of Multiple-Section Mobile or Manu- factured Home Units. (A) Wiring Methods. [[550.41]]</li><li><b>550.52</b>: Feeder. (A) Feeder Equipment. The feeder assembly, including the disconnecting means, shall not be mounted in or on the mobile home. A manufactured home feeder disconnecting means shall be permitted in or on the manufactured home in accordance with the requirements of 550.51(B). [[550.52]]</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'rv', title: 'RV parks (Article 551)', html: `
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
</ul>
<!--NEC26_RULES_START-->
<h3>More rules from the 2026 NEC (verified against the book)</h3>
<p class="dim small">Pulled from the 2026 NEC and not already covered above.</p>
<ul><li><b>551.1</b>: Scope. This article covers the electrical conductors and equipment other than low-voltage and automotive vehicle circuits or extensions thereof, installed within or on recrea- tional vehicles, the conductors that connect recreational vehi- cles to a supply of electricity, and the [[551.1]]</li><li><b>551.2</b>: Listing Requirements. All electrical materials, devices, appliances, fittings, and other equipment shall be listed and labeled. [[551.2]]</li><li><b>551.5</b>: General Requirements. (A) Not Covered. A recreational vehicle not used for the purposes as defined in Article 100 shall not be required to meet the requirements of Part IV pertaining to the number or capacity of circuits required. [[551.5]]</li><li><b>551.20</b>: Combination Electrical Systems. (A) General. [[551.20]]</li><li><b>551.30</b>: Generator Installations. (A) Mounting. Generators shall be mounted in such a manner as to be effectively bonded to the recreational vehicle chassis. [[551.30]]</li><li><b>551.31</b>: Multiple Supply Source. (A) Multiple Supply Sources. Where a multiple supply system consisting of an alternate power source and a powersupply cord is installed, the feeder from the alternate power source shall be protected by an OCPD. [[551.31]]</li><li><b>551.32</b>: Other Sources. (A) General Requirements. Other sources of ac power, such as inverters, motor generators, or engine generators, shall be listed for use in recreational vehicles and be installed in accord- ance with the terms of the listing. [[551.32]]</li><li><b>551.33</b>: Alternate Source Restrictions. Transfer equipment, if not integral with the listed power source, shall be installed to ensure that the current-carrying conductors from other sources of ac power and from an outside source are not connected to the vehicle circuit at the same time. [[551.33]]</li><li><b>551.41</b>: Receptacle Outlets Required. (A) Spacing. Receptacle outlets shall be installed at wall spaces 600 mm (2 ft) wide or more so that no point along the floor line is more than 1.8 m (6 ft), measured horizontally, from an outlet in that space. Exception No. [[551.41]]</li></ul>
<!--NEC26_RULES_END-->`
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
      id: 'loads', title: 'Load calculations for parks and marinas (Article 120)', html: `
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
<p>Inside one mobile home ([[120.140(A)]]): lighting is length × width × <b>3 VA/ft²</b>, plus 1500 VA per small-appliance circuit and 1500 VA for laundry; first 3000 VA at 100%, the rest at 35%.</p>
<!--NEC26_RULES_START-->
<h3>More rules from the 2026 NEC (verified against the book)</h3>
<p class="dim small">Pulled from the 2026 NEC and not already covered above.</p>
<ul><li><b>120.1</b>: Scope. This article provides requirements for calculat- ing branch-circuit, feeder, and service loads. Part I provides general requirements for calculation methods. Part II provides calculation methods for branch-circuit loads. [[120.1]]</li><li><b>120.4</b>: Other Articles for SpecificPurpose Calculations. Table 120.4 shall provide references for specific-purpose calculation requirements not located in Chapters 5, 6, or 7 that amend or supplement the requirements of this article. [[120.4]]</li><li><b>120.5</b>: Calculations. (A) Voltages. Unless other voltages are specified, for purposes of calculating branch-circuit and feeder loads, nominal system voltages of 120, 120/240, 208Y/120, 240, 347, 416Y/240, 480Y/ 277, 480, 600Y/347, and 600 volts shall be used. [[120.5]]</li><li><b>120.6</b>: Noncoincident Loads. For two or more noncoincident loads, it shall be permitted to use the single largest of these loads in the calculation of the total load. [[120.6]]</li><li><b>120.7</b>: Power Control System (PCS). PCSs shall be permitted to be used for branch-circuit, feeder, or service load calculations. When used in load calculations, the installation shall comply with 120.7(A) through 120.7(C). (A) PCS Requirements. [[120.7]]</li><li><b>120.10</b>: General. Branch-circuit loads shall be calculated in accordance with the following sections: (1) 120.14 for other loads — all occupancies 70-79 120.11 ARTICLE 120 — BRANCH-CIRCUIT, FEEDER, AND SERVICE LOAD CALCULATIONS (2) 120.16 for additions to existing installations (3) 120. [[120.10]]</li><li><b>120.11</b>: Maximum Load. The total load on a branch circuit shall not exceed the rating of the branch circuit nor the maxi- mum loads specified in 120.11(A) through 120.11(C) under the conditions specified therein. (A) Motor-Operated and Combination Loads. [[120.11]]</li><li><b>120.13</b>: Dwelling Units — Branch-Circuit Loads. In dwelling units, the minimum unit load shall be not less than 33 volt- amperes/m? (3 voltamperes/ft®) for calculating minimum branch circuits required. [[120.13]]</li><li><b>120.14</b>: Other Loads — All Occupancies. Branch-circuit load calculations shall include calculation of a minimum load on each outlet as calculated in 120.14(A) through 120.14(K) and then summed to establish the load on the branch circuit. [[120.14]]</li><li><b>120.16</b>: Loads for Additions to Existing Installations. (A) Dwelling Units. Loads added to an existing dwelling unit(s) shall be calculated in accordance with 120.14. (B) Other Than Dwelling Units. [[120.16]]</li><li><b>120.40</b>: General. The calculated load of a feeder or service shall not be less than the sum of the loads on the branch circuits supplied, as determined by Article 120 Part II, after any T=TIA. [[120.40]]</li><li><b>120.41</b>: Dwelling Units, Minimum Unit Load. In one-family, two-family, and multifamily dwellings, the minimum unit load shall be not less than 22 volt-amperes/m? (2 voltamperes/ft2).. [[120.41]]</li><li><b>120.42</b>: Lighting Load for Non-Dwelling Occupancies. (A) General. A unit load of not less than that specified in Table 120.42(A) for non-dwelling occupancies and the floor area determined in 120.5(C) shall be used to calculate the minimum lighting load. [[120.42]]</li><li><b>120.43</b>: Office Buildings. In office buildings, the receptacle loads shall be calculated to be the larger of the following: (1) The calculated load from 120.14(1) after Table 120.47 demand factors have been applied (2) 11 voltamperes/m? or | voltampere/ft T=TIA. 120.45 Table 120. [[120.43]]</li><li><b>120.44</b>: Hotel and Motel Occupancies. In guest rooms or guest suites of hotels and motels, the following lighting and recepta- cle outlets are included in the minimum unit load in Table 120. [[120.44]]</li><li><b>120.45</b>: Table 120.42(A) General Lighting Loads by Non-Dwelling Occupancy Unit Load ‘Type of Occupancy _Volt-amperes/m® _Volt-amperes/ft® Automotive facility 16 15 Convention center 15 14 Courthouse 15 14 Dormitory 16 15 Exercise center 15 14 Fire station 4 13 Gymnasium! 18 1, Health care [[120.45]]</li><li><b>120.46</b>: Show-Window and Track Lighting. (A) Show Windows. For show-window lighting, a load of not less than 660 volt-amperes/linear meter or 200 volt-amperes/ linear foot shall be included for a show window, measured hori- zontally along its base. Informational Note: See 120. [[120.46]]</li><li><b>120.47</b>: Receptacle Loads — Other Than Dwelling Units. Receptacle loads calculated in accordance with 120.14(H) and 120.14(I) shall be permitted to be made subject to the demand factors given in Table 120.45 or Table 120.47. [[120.47]]</li><li><b>120.50</b>: Motors and Air-Conditioning Equipment. (A) Motors. The conductor sizing requirements specified in 430.24 and 430.25 and the feeder demand factor calculation method specified in 430.26 shall be used to determine motor loads. [[120.50]]</li><li><b>120.51</b>: Fixed Electric Space Heating. Fixed electric space- heating loads shall be calculated at 100 percent of the total connected load. However, in no case shall a feeder or service load current rating be less than the rating of the largest branch circuit supplied. [[120.51]]</li></ul>
<!--NEC26_RULES_END-->`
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
  ,
    { t: 'find', l: 'mh', q: 'Where in the 2026 NEC: "Scope. This article covers electrical conductors and equipme..."?', c: ['550.1', '550.15', '550.13', '550.17'], w: 'Auto-generated from the 2026 NEC (550.1).', r: '550.1' },
    { t: 'find', l: 'mh', q: 'Where in the 2026 NEC: "Listing Requirements. All electrical materials, devices, app..."?', c: ['550.2', '550.17', '550.14', '550.12'], w: 'Auto-generated from the 2026 NEC (550.2).', r: '550.2' },
    { t: 'find', l: 'mh', q: 'Where in the 2026 NEC: "General Requirements. (A) In Other Than Mobile Home Parks. M..."?', c: ['550.4', '550.11', '550.16', '550.2'], w: 'Auto-generated from the 2026 NEC (550.4).', r: '550.4' },
    { t: 'find', l: 'mh', q: 'Where in the 2026 NEC: "The manufacturer shall provide written installation instruc-..."?', c: ['550.11', '550.14', '550.15', '550.12'], w: 'Auto-generated from the 2026 NEC (550.11).', r: '550.11' },
    { t: 'find', l: 'mh', q: 'Where in the 2026 NEC: "Branch Circuits. The number of branch circuits required shal..."?', c: ['550.12', '550.1', '550.51', '550.50'], w: 'Auto-generated from the 2026 NEC (550.12).', r: '550.12' },
    { t: 'find', l: 'rv', q: 'Where in the 2026 NEC: "Scope. This article covers the electrical conductors and equ..."?', c: ['551.1', '551.48', '551.49', '551.5'], w: 'Auto-generated from the 2026 NEC (551.1).', r: '551.1' },
    { t: 'find', l: 'rv', q: 'Where in the 2026 NEC: "Listing Requirements. All electrical materials, devices, app..."?', c: ['551.2', '551.74', '551.71', '551.4'], w: 'Auto-generated from the 2026 NEC (551.2).', r: '551.2' },
    { t: 'find', l: 'rv', q: 'Where in the 2026 NEC: "General Requirements. (A) Not Covered. A recreational vehicl..."?', c: ['551.5', '551.47', '551.20', '551.53'], w: 'Auto-generated from the 2026 NEC (551.5).', r: '551.5' },
    { t: 'find', l: 'rv', q: 'Where in the 2026 NEC: "Combination Electrical Systems. (A) General. [[551.20]]..."?', c: ['551.20', '551.76', '551.52', '551.79'], w: 'Auto-generated from the 2026 NEC (551.20).', r: '551.20' },
    { t: 'find', l: 'rv', q: 'Where in the 2026 NEC: "Generator Installations. (A) Mounting. Generators shall be m..."?', c: ['551.30', '551.77', '551.79', '551.33'], w: 'Auto-generated from the 2026 NEC (551.30).', r: '551.30' },
    { t: 'find', l: 'loads', q: 'Where in the 2026 NEC: "Scope. This article provides requirements for calculat- ing ..."?', c: ['120.1', '120.55', '120.141', '120.84'], w: 'Auto-generated from the 2026 NEC (120.1).', r: '120.1' },
    { t: 'find', l: 'loads', q: 'Where in the 2026 NEC: "Other Articles for SpecificPurpose Calculations. Table 120.4..."?', c: ['120.4', '120.13', '120.41', '120.82'], w: 'Auto-generated from the 2026 NEC (120.4).', r: '120.4' },
    { t: 'find', l: 'loads', q: 'Where in the 2026 NEC: "Calculations. (A) Voltages. Unless other voltages are specif..."?', c: ['120.5', '120.87', '120.47', '120.130'], w: 'Auto-generated from the 2026 NEC (120.5).', r: '120.5' },
    { t: 'find', l: 'loads', q: 'Where in the 2026 NEC: "Noncoincident Loads. For two or more noncoincident loads, it..."?', c: ['120.6', '120.53', '120.100', '120.5'], w: 'Auto-generated from the 2026 NEC (120.6).', r: '120.6' },
    { t: 'find', l: 'loads', q: 'Where in the 2026 NEC: "Power Control System (PCS). PCSs shall be permitted to be us..."?', c: ['120.7', '120.40', '120.80', '120.14'], w: 'Auto-generated from the 2026 NEC (120.7).', r: '120.7' },
  ]
});
