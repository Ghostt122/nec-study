(window.MODULES ||= []).push({
  id: 'ch6', icon: '🏊', title: 'Chapter 6: Special Equipment (600–695)',
  blurb: 'Pools and spas, solar PV, EV chargers, signs, welders, cranes, IT rooms, elevators, and fire pumps.',
  lessons: [
    {
      id: 'pools1', title: 'Pools: receptacles, lights, switches',
      html: `
<p>Water plus electricity is deadly, so [[Art 680]] is strict and heavily tested. Distances are measured from the <b>inside wall</b> of the pool.</p>
<h3>Receptacles [[680.22(A)]]</h3>
<ul>
<li>A permanently installed pool needs at least one 125 V, 15 or 20 A <b>general-purpose</b> receptacle between <b>6 ft and 20 ft</b> from the inside wall, no more than <b>6½ ft</b> above grade.</li>
<li>Pump and sanitation receptacles: at least <b>6 ft</b> away, GFCI, grounding type.</li>
<li>Other receptacles: at least <b>6 ft</b> away.</li>
<li><b>All receptacles within 20 ft</b> of the inside wall need GFCI (or SPGFCI where allowed).</li>
<li>Distances are measured the way a cord would run, without passing through walls, doors, or windows.</li>
</ul>
<h3>Lights and fans overhead [[680.22(B)]]</h3>
<ul>
<li><b>Outdoors</b>: luminaires, lighting outlets, and paddle fans over the pool or within <b>5 ft</b> horizontally must be at least <b>12 ft</b> above the max water level.</li>
<li><b>Indoors</b>: same, but with GFCI protection, totally enclosed luminaires and identified fans may be at <b>7½ ft</b>.</li>
<li>Luminaires and fans <b>5 to 10 ft</b> from the pool need GFCI unless they're at least 5 ft above the water and rigidly attached.</li>
</ul>
<h3>Switches, other outlets, disconnects</h3>
<ul>
<li>Switches at least <b>5 ft</b> from the inside wall, unless behind a permanent barrier or listed for closer use ([[680.22(C)]]).</li>
<li>Other outlets at least <b>10 ft</b> away ([[680.22(E)]]): "Switches, timers, clocks and other similar equipment switching loads other than pool equipment shall be located at least 1.5 m (5 ft) horizontally from the inside walls of a pool, unless separated by a solid fence, wall, or other permanent barrier." Branch-circuit panelboards for pools are at least 1.5 m horizontally from the inside walls, minimum 5 ft from the wall. (The 10 ft figure applies to general-purpose outlets unrelated to the pool per other subsections.)</li>
<li><b>Maintenance disconnect</b> for pool equipment (not lighting): readily accessible, within sight, and at least <b>5 ft</b> from the water's edge ([[680.13]]).</li>
</ul>`
    },
    {
      id: 'pools2', title: 'Pools: wiring and equipotential bonding',
      html: `
<ul>
<li><b>Underground wiring</b> within 5 ft of the pool must be RMC, IMC, PVC, RTRC, jacketed MC listed for burial, or LFNC or LFMC listed for direct burial ([[680.11(A)]]).</li>
<li><b>Overhead conductors</b> must keep the clearances in [[Table 680.9(A)]].</li>
<li>Pool pump motors: wiring per [[680.21]] with GFCI where required.</li>
<li><b>Underwater luminaires</b>: designed so there's no shock hazard without a GFCI; transformers and power supplies must be listed for pool use ([[680.23(A)]]).</li>
</ul>
<h3>Equipotential bonding [[680.26]]</h3>
<p>The goal is to keep everything a swimmer can touch at the <b>same voltage</b>, so no current flows through a person. This is not a ground and doesn't go back to the panel.</p>
<ul>
<li>Bond with <b>solid</b> copper (or 40% copper-clad steel) not smaller than <b>8 AWG</b>, bare or insulated. It does <b>not</b> need to extend to the panel, service, or an electrode ([[680.26(B)]]).</li>
<li>Bonded: the conductive pool shell (concrete rebar tied together, or an 8 AWG copper grid on 12 in. × 12 in. spacing), perimeter surfaces, metal fittings, pump motors, underwater lights, metal fences and railings nearby, and other metal parts.</li>
<li><b>Perimeter surface</b> (deck): bonded for <b>3 ft</b> beyond the inside wall, attached to the pool steel or grid at least at four points evenly spaced.</li>
<li><b>Pool water</b>: if nothing bonded touches the water, install a corrosion-resistant conductive surface of at least <b>9 in²</b> in contact with the water ([[680.26(C)]]).</li>
</ul>
<h3>Other pool rules</h3>
<ul>
<li><b>Overhead conductor clearances ([[680.9]])</b>: see [[Table 680.9(A)]] — open service drops at least <b>22.5 ft</b> above the max water level if run over the pool. Supply conductors to the pool equipment cannot be run directly over a pool.</li>
<li><b>Grounding and bonding ([[680.7]])</b>: in a corrosive environment or wet location, feeders and branch circuits for pool equipment are run with an insulated EGC. Metallic fittings and parts in contact with water are listed and identified for the use.</li>
<li><b>Cord-and-plug equipment ([[680.8]])</b>: fixed or stationary equipment for a permanently installed pool (other than underwater luminaires) may be cord-and-plug connected if the cord is no longer than 3 ft, has an EGC, and ends in a grounding-type attachment plug.</li>
<li><b>Pool pump motors ([[680.21]])</b>: wiring is RMC, IMC, PVC, or jacketed MC listed for pool use; flexible connections allowed within the last 6 ft to the motor. All 125 V and 250 V single-phase pool pump motors need GFCI, or higher-voltage pool motors use SPGFCI.</li>
<li><b>Underwater luminaires ([[680.23]])</b>: supplied through a GFCI, max 15 V across to ground without a GFCI. Transformers for underwater luminaires must be listed specifically for pool use.</li>
<li><b>Junction boxes ([[680.24]])</b>: deck boxes for underwater luminaires are listed for the use, mounted at least 4 in. above ground, 8 in. above water level, and 4 ft horizontally from the inside wall. Threaded entries for rigid conduit.</li>
<li><b>Corrosive environments ([[680.14]])</b>: indoor pool rooms, pump rooms with pool chemicals — use RMC, PVC, RTRC, or jacketed MC listed for the environment.</li>
<li><b>Pool heaters ([[680.10]])</b>: electric resistance heaters must be subdivided so no circuit draws more than 48 A and protected at not more than 60 A.</li>
</ul>
<h3>Spas, hot tubs, and hydromassage bathtubs (Parts IV & VII)</h3>
<ul>
<li><b>Spas/hot tubs outdoors ([[680.42]])</b>: comply with Parts I and II (pool rules) with exceptions. Bonding per 680.26 still applies.</li>
<li><b>Spas/hot tubs indoors ([[680.43]])</b>: comply with Parts I and II with modifications: at least one receptacle on a general-purpose branch circuit 6–10 ft from the spa; GFCI required for all 125 V receptacles within 20 ft.</li>
<li><b>GFCI for spas ([[680.44]])</b>: outlets supplying self-contained or packaged spas and hot tubs need GFCI except where the equipment includes an integral GFCI and is marked as such.</li>
<li><b>Hydromassage bathtubs ([[680.70]], [[680.71]], [[680.72]])</b>: branch circuit serves no other load and has GFCI protection. All 125 V single-phase receptacles within 6 ft need GFCI. Metal piping systems and all grounded metal parts in contact with the water get bonded with a solid 8 AWG copper bonding conductor.</li>
</ul>
<h3>Storable pools and fountains (Parts III & V)</h3>
<ul>
<li><b>Storable pools ([[680.30]])</b>: generally portable pools ≤ 42 in. deep, or inflatable pools ≤ 42 in. deep.</li>
<li><b>Storable pool pump ([[680.31]])</b>: cord-connected filter pumps have double insulation or equivalent, with an EGC inside the cord to ground non-current-carrying parts.</li>
<li><b>Storable pool GFCI ([[680.32]])</b>: all electrical equipment (including power supply cord) used with storable pools needs GFCI.</li>
<li><b>Storable pool receptacles ([[680.34]])</b>: receptacles cannot be less than <b>6 ft</b> from the inside wall of a storable pool.</li>
<li><b>Fountains ([[680.50]], [[680.51]], [[680.52]])</b>: comply with Parts I and V. Fountain luminaires, submersible pumps, and submersible equipment are GFCI-protected. Junction boxes use the same deck-box rules as for underwater luminaires.</li>
</ul>`
    },
    {
      id: 'pv', title: 'Solar PV (690)',
      html: `
<ul>
<li>PV systems can supply a building in addition to other supply systems, and must be installed by <b>qualified persons</b> ([[690.4]]).</li>
<li><b>Max voltage</b>: module open-circuit voltage goes <b>up</b> in cold weather, so it's corrected with factors like [[Table 690.7(A)]] (colder means a higher multiplier).</li>
<li><b>Max current</b> for PV source circuits: the sum of parallel module short-circuit currents × <b>125%</b> ([[690.8(A)]]).</li>
<li><b>Conductor ampacity</b>: at least that max current × another <b>125%</b> ([[690.8(B)]]). Combined, that's Isc × 1.25 × 1.25 = <b>156%</b>.</li>
<li><b>Rapid shutdown</b> ([[690.12(B)]]): the array boundary is <b>1 ft</b> from the array in all directions. Outside it (or more than 3 ft inside the building), controlled conductors drop to <b>30 V within 30 seconds</b>. Inside the boundary: a listed hazard control system, or 80 V within 30 seconds. This protects firefighters on the roof.</li>
<li><b>Rapid shutdown initiation</b>: readily accessible; the service disconnect, the PV system disconnect, or a listed switch. At one- and two-family dwellings it's outdoors ([[690.12(C)]]). A permanent label at the service shows where it is and says "SOLAR PV SYSTEM EQUIPPED WITH RAPID SHUTDOWN" ([[690.12(D)]]).</li>
<li><b>PV disconnect</b>: lockable open, marked <b>"PV SYSTEM DISCONNECT"</b> ([[690.13]]). No more than <b>six</b> switches or sets of breakers per system ([[690.13(D)]]).</li>
<li>PV equipment and disconnects can't be installed in <b>bathrooms</b> ([[690.4(D)]]).</li>
<li>Readily accessible PV DC circuits over <b>30 V</b> that aren't guarded go in MC cable, multiconductor jacketed cable, or raceway ([[690.31]]).</li>
</ul>
<div class="tip"><b>Example</b>Three strings in parallel, module Isc 10 A: max current = 3 × 10 × 1.25 = 37.5 A. Conductor ampacity ≥ 37.5 × 1.25 = 46.9 A.</div>
<h3>PV overcurrent, grounding, and wiring</h3>
<ul>
<li><b>Overcurrent protection ([[690.9]])</b>: PV source and output circuits need OCPDs sized at 125% of max current. OCPDs rated for PV use are listed for DC.</li>
<li><b>DC arc-fault ([[690.11]])</b>: PV systems with DC circuits operating at <b>80 V DC or more</b> between any two conductors need listed PV arc-fault protection.</li>
<li><b>Isolation disconnects ([[690.15]])</b>: equipment-isolating disconnects for PV modules, inverters, and charge controllers must be installed so each piece of equipment can be isolated.</li>
<li><b>Grounding configurations ([[690.41]])</b>: PV DC circuits may be ungrounded, functionally grounded (through the inverter), solidly grounded, or reference grounded. Each needs ground-fault protection.</li>
<li><b>Equipment grounding ([[690.43]])</b>: all exposed non-current-carrying metal parts of modules, racking, and equipment are bonded to an EGC.</li>
<li><b>EGC size ([[690.45]])</b>: sized per 250.122 based on the OCPD. For PV source circuits with no OCPD, size per 250.122 based on the short-circuit current multiplied by 125% (rounded to standard size).</li>
<li><b>Grounding electrode system ([[690.47]])</b>: buildings or structures supporting PV systems use the premises’ existing grounding electrode system. Additional electrodes aren’t required for listed PV equipment.</li>
<li><b>Wiring methods ([[690.31]])</b>: PV circuits must use wiring methods listed for the location and voltage. PV circuits inside a building, where not in metallic raceway or MC cable, must be in a metal enclosure from the point of penetration to the first readily accessible disconnect.</li>
<li><b>Component interconnections ([[690.32]])</b>: fittings intended to be concealed at assembly and listed PV mating connectors are the two acceptable methods for junctions inside arrays.</li>
<li><b>Mating connectors ([[690.33]])</b>: PV mating connectors must be polarized, no touchable live parts, listed as a set. You can’t mix one brand’s male with another’s female.</li>
<li><b>Power source identification ([[690.56]])</b>: a permanent plaque at the service equipment identifies all PV sources and their disconnect locations.</li>
</ul>`
    },
    {
      id: 'other', title: 'EV chargers, signs, welders, fire pumps',
      html: `
<h3>EV charging [[Art 625]]</h3>
<ul>
<li>Outlets for EVSE over 16 A or over 120 V need an <b>individual branch circuit</b> ([[625.40]]).</li>
<li>EV chargers are <b>continuous loads</b> ([[625.41]]): size circuits at 125%. A 48 A charger needs a 60 A circuit.</li>
<li>Permanently connected EVSE needs a disconnect in a readily accessible location, lockable open; if remote, post a plaque on the charger showing where ([[625.43]]).</li>
<li><b>Emergency shutoff</b> (other than one- and two-family dwellings): permanently connected EVSE needs a clearly identified emergency disconnect, readily accessible, at least <b>20 ft</b> and no more than <b>100 ft</b> from the equipment and in sight of it, marked "EVSE EMERGENCY DISCONNECT," manual reset ([[625.43(D)]]).</li>
<li>All receptacles installed for EV charging need <b>GFCI</b> ([[625.54]]).</li>
<li><b>Rating ([[625.42]])</b>: service, feeder, and branch-circuit supplying EVSE must be sized to supply the load. EVSE is a continuous load — size at 125%.</li>
<li><b>Equipment connection ([[625.44]])</b>: fastened-in-place EVSE over 40 A or over 150 V to ground must be hardwired. Lower-rated EVSE may be cord-and-plug connected to a receptacle.</li>
<li><b>Loss of primary source ([[625.46]])</b>: EVSE must stop charging if primary voltage is lost. Prevents back-feeding the utility during an outage.</li>
<li><b>Indoor ventilation ([[625.52]])</b>: if EVs must be charged in enclosed indoor spaces and the EVSE is marked "Ventilation Required," a mechanical ventilation system is required sized per [[Table 625.52(B)]]. Most modern EVSE is marked ventilation NOT required.</li>
<li><b>Cord sets ([[625.17]])</b>: EV cords are listed for EV use, with the correct voltage/current rating; max 25 ft overall unless listed for longer.</li>
<li><b>Energized vehicle protection ([[625.60]])</b>: AC receptacles installed in EVs for wireless power or vehicle-to-X use are listed for the application.</li>
</ul>
<h3>Signs [[Art 600]]</h3>
<ul>
<li>Each commercial building and occupancy accessible to pedestrians needs at least one <b>sign outlet</b> at each entrance to each tenant space, on a <b>20 A</b> (minimum) branch circuit that supplies no other load ([[600.5(A)]]).</li>
<li>Sign circuits are <b>continuous loads</b>. Circuits for <b>neon</b> tubing are rated no more than <b>30 A</b>; circuits for all other signs no more than <b>20 A</b> ([[600.5(C)]]).</li>
<li>Each sign needs an externally operable switch or breaker that opens all ungrounded conductors and controls no other load. It goes at the point the circuit enters the sign, or within sight of the sign, or within sight of the controller. If it's out of the line of sight, it must be lockable open, with a marking on the sign showing where ([[600.6]]).</li>
</ul>
<h3>Welders [[Art 630]]</h3>
<p>Supply conductor ampacity is the I<sub>1eff</sub> on the nameplate, or the rated primary current × the duty-cycle multiplier from [[Table 630.11(A)]] ([[630.11(A)]]). Welders that don't run continuously can use smaller wire.</p>
<h3>Fire pumps [[Art 695]]</h3>
<ul>
<li>Fire pump power must be reliable. It can come from a separate service or a tap ahead of the service disconnect, and the source must carry the pump's <b>locked-rotor current</b> indefinitely ([[695.4]]).</li>
<li>Voltage at the controller can't drop more than <b>15%</b> during motor starting ([[695.8]]).</li>
<li>Overloads aren't required where power loss would be the bigger hazard ([[430.31]]): you'd rather burn up the motor than lose the fire pump. Fire pump power circuits <b>shall not</b> have automatic overload protection; they're protected against short circuit only ([[695.7(C)]]).</li>
<li><b>Conductors</b>: at least <b>125%</b> of the fire pump and pressure maintenance motor FLCs plus 100% of accessory equipment ([[695.7(B)]]).</li>
<li><b>No GFPE ([[695.7(G)]])</b>: verbatim 2026 NEC — "Ground-fault protection of equipment (GFPE) shall not be installed in any fire pump power circuit." You'd rather burn up the pump motor than lose fire protection, so the branch is protected against short circuits only ([[695.7(C)]]: "Power circuits shall not have automatic protection against overloads").</li>
<li>Wiring from the controller to the pump motor: RMC, IMC, EMT, LFMC, LFNC-B, listed MC with an impervious covering, or MI, with fittings listed for wet locations. No twist-on or insulation-piercing connectors at the motor ([[695.7(D)]]).</li>
<li>A listed <b>SPD</b> goes in or on the fire pump controller (not required for diesel fire pumps) ([[695.15]]). Reconditioned fire pump controllers and transfer switches aren't allowed ([[695.3]]).</li>
<li><b>No phase converters ([[695.5(C)]])</b>: phase converters shall not be used to supply power to a fire pump.</li>
<li><b>Transformers ([[695.6]])</b>: where service voltage differs from the fire pump utilization voltage, dedicated fire pump transformers are required. Primary OCPD sized to carry locked-rotor current indefinitely.</li>
<li><b>Equipment location ([[695.12]])</b>: fire pump controllers and transfer switches located as close as practicable to the fire pump motors. Protected from damage by splashing, flood, elevated as needed.</li>
<li><b>Control wiring ([[695.14]])</b>: external control circuits (outside the fire pump room) arranged so failure (open, short, or ground fault) will not prevent the pump from running. Pressure-sensing lines use dual sensing lines or supervised circuits.</li>
<li><b>Grounding and bonding ([[695.6(G)]])</b>: fire pump controller and motor equipment grounding conductor sized per 250.122 or per NFPA 20.</li>
</ul>
<h3>More Art 625 EV</h3>
<ul>
<li><b>Rating ([[625.42]])</b>: EVSE is a continuous load; branch circuit sized at 125%.</li>
<li><b>Equipment connection ([[625.44]])</b>: EVSE >40 A or >150 V to ground must be hardwired.</li>
<li><b>Loss of primary ([[625.46]])</b>: EVSE must stop charging if primary source voltage is lost.</li>
<li><b>Ventilation ([[625.52]])</b>: if EVSE marked "Ventilation Required," mechanical ventilation per Table 625.52(B).</li>
</ul>`
    },
    {
      id: 'elev', title: 'Elevators (620)', html: `
<p>[[Art 620]] covers elevators, dumbwaiters, escalators, moving walks, platform lifts, and stairway chairlifts. On commercial jobs you'll pipe the machine room and pit.</p>
<ul>
<li><b>Main disconnect</b>: a single means to disconnect all ungrounded main power conductors for each elevator, with no pole operating independently. It's an enclosed, externally operable, listed <b>fused motor-circuit switch or circuit breaker</b>, lockable <b>only in the open</b> position ([[620.51]]).</li>
<li>It must be <b>readily accessible to qualified persons</b> and, on elevators without generator field control, <b>within sight of the motor controller</b> ([[620.51(C)]]). It can't be opened or closed from anywhere else in the building.</li>
<li>The main disconnect must <b>not</b> disconnect the car lighting, machine room, or pit lighting and receptacle circuits.</li>
<li>The disconnect is field marked with the <b>available fault current</b> and the date it was calculated, and an <b>SPD</b> is installed with the system or next to the disconnect ([[620.51(D)]]).</li>
<li><b>Car lights</b>: a separate branch circuit for each car ([[620.22]]).</li>
<li><b>Machine room / control room</b>: lighting and receptacles on separate circuits that supply no other loads. Light switch at the point of entry. At least one 125 V, 15 or 20 A duplex receptacle ([[620.23]]).</li>
<li><b>Pit</b>: separate circuits for pit lighting and receptacles. Light switch readily accessible from the pit access door. At least one duplex receptacle in the pit ([[620.24]]).</li>
<li>Required lighting can't be on the load side of a GFCI.</li>
<li><b>GFCI</b>: 125 V, 15 and 20 A receptacles in pits, hoistways, on cars, and in machine rooms and control spaces need listed <b>Class A</b> GFCI protection ([[620.7]]).</li>
<li>Where more than one driving machine is on the same source, their OCPDs must be <b>selectively coordinated</b> ([[620.62]]).</li>
</ul>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[620.1]]: Scope. This article covers the installation of electrical equipment and wiring used in connection with elevators, dumbwaiters, escalators, moving walks, platform lifis, and stair- way chairlifts. Informational Note No. 1: See ASME A17.1/CSA B44, Safety Code for Elevators and…</li><li>[[620.4]]: Voltage Limitations. The supply voltage shall not exceed 300 volts between conductors unless otherwise permitted in 620.4(A) and 620.4(B). (A) Power Circuits. Branch circuits to door operator control lers and door motors and branch circuits and feeders to motor controllers,…</li><li>[[620.5]]: Live Parts Enclosed. All live parts of electrical apparatus in the hoistways, at the landings, in or on the cars of elevators and dumbwaiters, in the wellways or the landings of escalators or moving walks, or in the runways and machinery spaces of platform lifts and stairway…</li><li>[[620.6]]: Working Clearances. Working space shall be provided about controllers, disconnecting means, and other electrical equipment in accordance with 110.26(A). 70-614 Motion control ' devices por-------- 1 _Motor controller | | H i I 1 | Power converter | | ' Dictation 1 L &gt;} 7 ae…</li><li>[[620.11]]: Insulation of Conductors. The insulation of conduc- tors shall comply with 620.11(A) through 620.11 (D). Informational Note: See UL 2556, Wire and Cable Test Methods, for one method of determining that the insulation of conduc- tors is flame retardant by testing the conductors…</li><li>[[620.12]]: Minimum Size of Conductors. The minimum size of conductors, other than conductors that form an integral part of control equipment, shall be in accordance with 620.12(A) and 620.12(B). (A) Traveling Cables. (1) Lighting Circuits. For lighting circuits, 14 AWG copper, 20 AWG…</li><li>[[620.13]]: Feeder and Branch-Circuit Conductors. Conductors shall have an ampacity in accordance with 620.13(A) through 620.13(D). With generator field control, the conductor ampac- ity shall be based on the nameplate current rating of the driv- ing motor of the motorgenerator set that…</li><li>[[620.14]]: Motor feeder short- circuit and ground- 620.61(C) fault protection / Disconnecting means x.</li><li>[[620.15]]: Motor Controller Rating. The motor controller rating shall comply with 430.83. The rating shall be permitted to be less than the nominal rating of the elevator motor, when the controller inherently limits the available power to the motor and is marked as power limited.…</li><li>[[620.16]]: Short-Circuit Current Rating. (A) Marking. Where an elevator control panel is installed, it shall be marked with its short-circuit current rating, based on one of the following: (1) Short-circuit current rating of a listed assembly (2) Shortcircuit current rating established…</li><li>[[620.21]]: Wiring Methods. Conductors, cables, and optical fiber cables located in hoistways, escalator and moving walk wellways, platform lifts, stairway chairlift runways, machinery spaces, control spaces, in or on cars, machine rooms, and control rooms, not including the traveling…</li><li>[[620.25]]: Branch Circuits for Other Utilization Equipment. (A) Additional Branch Circuits. Additional branch circuit(s) shall supply utilization equipment not identified in 620.22, 620.23, and 620.24. Other utilization equipment shall be restricted to that equipment identified in 620.1.…</li><li>[[620.34]]: Supports. Supports for cables or raceways in a hoistway or in an escalator or moving walk wellway or platform lift and stairway chairlift runway shall be securely fastened to the guide rail; escalator or moving walk truss; or to the hoistway, wellway, or runway construction.</li><li>[[620.35]]: Auxiliary Gutters. Auxiliary gutters shall not be subject to the restrictions of 366.10(C) covering length or of 366.22 covering number of conductors.</li><li>[[620.36]]: Different Systems in One Raceway or Traveling Cable. Optical fiber cables and conductors for operating devices, operation and motion control, power, signaling, fire alarm, lighting, heating, and air-conditioning circuits of 1000 volts or less shall be permitted to be run in the…</li><li>[[620.37]]: Wiring in Hoistways, Machine Rooms, Control Rooms, Machinery Spaces, and Control Spaces. (A) Uses Permitted. Electrical wiring, raceways, and cables used directly in connection with the elevator or dumbwaiter shall be permitted inside the hoistway, machine rooms, control rooms,…</li><li>[[620.38]]: Electrical Equipment in Garages and Similar Occupan- cies. Electrical equipment and wiring used for elevators, dumbwaiters, escalators, moving walks, and platform lifts and stairway chairlifts in garages shall comply with the require- ments of 511.5(A). Informational Note:…</li><li>[[620.41]]: Suspension of Traveling Cables. Traveling cables shall be suspended at the car and hoistways’ ends, or counterweight end where applicable, so as to reduce the strain on the individ- ual copper conductors to a minimum. Traveling cables shall be supported, utilizing listed compo-…</li><li>[[620.42]]: Hazardous (Classified) Locations. In hazardous (classi- fied) locations, traveling cables shall be of a type approved for hazardous (classified) locations as_ permitted in Table 1.10(B) (2), Table 502.10(A) (2), Table 503.10(A) (3), Table 5.15(C) (2), and Table 506.15(A) (2).</li><li>[[620.43]]: Location of and Protection for Cables. Traveling cable supports shall be located so as to reduce to a minimum the possibility of damage due to the cables coming in contact with the hoistway construction or equipment in the hoistway. Where necessary, suitable guards shall be…</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'crane', title: 'Cranes and hoists (610), IT rooms (645)', html: `
<h3>Cranes, monorail hoists, and runways [[Art 610]]</h3>
<ul>
<li><b>Wiring</b>: conductors in raceway, or Type AC cable with an insulated EGC, Type MC, or Type MI. Contact (runway) conductors and short exposed lengths at resistors and collectors don't need raceway. Flexible connections to motors use stranded conductors in FMC, LFMC, LFNC, multiconductor cable, or an approved flexible raceway ([[610.11]]).</li>
<li><b>Runway conductor disconnect</b> (between the power supply and the runway contact conductors): readily accessible and operable from the <b>ground or floor level</b>, <b>lockable open</b>, opens all ungrounded conductors at once, and placed <b>within view of the runway contact conductors</b> ([[610.31]]).</li>
<li><b>Crane disconnect</b>: a disconnect per 430.109 in the leads from the runway conductors on every crane and monorail hoist, lockable open. It can be omitted on a floor-controlled monorail hoist or hand-propelled bridge that's within view of the supply disconnect and has no fixed work platform ([[610.32]]).</li>
<li>That crane disconnect is rated at least <b>50%</b> of the combined short-time ampere rating of the motors, and at least <b>75%</b> of the short-time ratings of the motors for any single motion ([[610.33]]).</li>
<li><b>Working space</b> at energized parts likely to need service: at least <b>2½ ft</b> in the direction of access. Control cabinet doors must open at least 90 degrees or be removable ([[610.57]]).</li>
<li><b>Bonding</b>: the whole crane is bonded as an effective ground-fault path. The trolley and bridge frames are <b>not</b> considered bonded through their wheels and tracks, so a separate bonding conductor is required ([[610.61]]).</li>
</ul>
<h3>Information technology (IT) equipment rooms [[Art 645]]</h3>
<p>Article 645 is an <b>optional</b> set of rules: its relaxed wiring methods apply only when the room meets all the conditions in [[645.5]] (a 645.10 disconnect, a dedicated HVAC system or one with fire/smoke dampers, listed equipment, access limited to IT staff, fire-rated separation, and only IT-related wiring in the room).</p>
<ul>
<li>IT equipment is a <b>continuous load</b> for branch circuits ([[645.6]]).</li>
<li><b>Power-supply cords</b> for IT equipment: no longer than <b>15 ft</b>, listed. Interconnecting cables between IT units aren't limited to 15 ft.</li>
<li><b>Under raised floors</b>: cords, cables, and receptacles for the IT equipment are allowed where the floor space is accessible. Branch-circuit wiring under the floor may be RMC, IMC, EMT, ENT, PVC, FMC, LFMC, LFNC, MC, AC, MI, wireway, and others listed in [[645.6(E)]].</li>
<li><b>Disconnecting means</b> ([[645.10]]): an approved means to cut power to all electronic equipment in the room (or zone), and a similar means to shut down the dedicated HVAC and close the fire/smoke dampers. Remote controls are at approved, readily accessible locations for authorized people and firefighters, grouped and marked.</li>
<li><b>UPS</b> in the room must follow 645.10 too, and the disconnect must also disconnect the battery from its load (with small exceptions, like 750 VA or less) ([[645.11]]).</li>
</ul>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[610.1]]: Scope. This article covers the installation of electrical equipment and wiring used in connection with cranes, mono- rail hoists, hoists, and all runways. Informational Note: See ASME B30, Safety Standards for Cable- ways, Cranes, Derricks, Hoists, Hooks, Jacks, and Slings, for…</li><li>[[610.4]]: Special Requirements for Particular Locations. (A) Combustible Materials. Where a crane, hoist, or monorail hoist operates over readily combustible material, the resistors shall be located as permitted in the following: (1) A well ventilated cabinet composed of noncombustible…</li><li>[[610.22]]: Collectors. Collectors shall be designed so as to reduce to a minimum sparking between them and the contact conduc- tor; and, where operated in rooms used for the storage of easily ignitible combustible fibers and materials, they shall comply with.</li><li>[[610.41]]: Feeders, Runway Conductors. (A) Single Feeder. The runway supply conductors and main contact conductors of a crane or monorail shall be protected by an OCPD that shall not be greater than the largest rating or setting of any branch-circuit OCPD plus the sum of the name- plate…</li><li>[[610.42]]: Branch-Circuit Short-Circuit and Ground-Fault Protec- tion. Branch circuits shall be protected in accordance with 610.42(A). Branch-circuit taps, where made, shall comply with 610.42(B). (A) Fuse or Circuit Breaker Rating. Crane, hoist, and mono- rail hoist motor branch circuits…</li><li>[[610.43]]: Overload Protection. (A) Motor and Branch-Circuit Overload Protection. Each motor, motor controller, and branch-circuit conductor shall be protected from overload by one of the following means: (1) A single motor shall be considered as protected where the branch-circuit OCPD…</li><li>[[610.51]]: Separate Controllers. Each motor shall be provided with an individual controller unless otherwise permitted in 610.51(A) or 610.51(B). (A) Motions with More Than One Motor. Where two or more motors drive a single hoist, carriage, truck, or bridge, they shall be permitted to be…</li><li>[[610.53]]: Overcurrent Protection. Conductors of control circuits shall be provided with overcurrent protection. Control circuits shall be considered as protected by OCPDs that are rated or set at not more than 300 percent of the ampacity of the control conductors, unless otherwise…</li></ul>
<!--NEC26_RULES_END-->`
    }
  ],
  questions: [
    { v: 1, l: 'pools1', q: 'The required general-purpose receptacle for a permanent pool must be located between ___ from the inside wall.', c: ['6 ft and 20 ft', '5 ft and 10 ft', '10 ft and 20 ft', '3 ft and 15 ft'], w: '680.22(A)(1).', r: '680.22(A)' },
    { l: 'pools1', q: 'All receptacles within ___ of the inside walls of a pool need GFCI protection.', c: ['20 ft', '10 ft', '6 ft', '15 ft'], w: '680.22(A)(4).', r: '680.22(A)' },
    { v: 1, l: 'pools1', q: 'Receptacles for pool pump motors must be at least ___ from the inside wall.', c: ['6 ft', '5 ft', '10 ft', '3 ft'], w: '680.22(A)(2).', r: '680.22(A)' },
    { l: 'pools1', q: 'Outdoor luminaires over a pool or within 5 ft horizontally must be at least ___ above the max water level.', c: ['12 ft', '10 ft', '7½ ft', '8 ft'], w: '680.22(B)(1).', r: '680.22(B)' },
    { l: 'pools1', q: 'Indoors, GFCI-protected totally enclosed luminaires over a pool may be as low as:', c: ['7½ ft', '12 ft', '5 ft', '10 ft'], w: '680.22(B)(2).', r: '680.22(B)' },
    { l: 'pools1', q: 'Luminaires between 5 ft and 10 ft horizontally from a pool need GFCI unless they are at least ___ above the water and rigidly attached.', c: ['5 ft', '7½ ft', '12 ft', '3 ft'], w: '680.22(B)(4).', r: '680.22(B)' },
    { l: 'pools1', q: 'Switching devices must be at least ___ horizontally from the inside walls of a pool (without a barrier).', c: ['5 ft', '10 ft', '6 ft', '3 ft'], w: '680.22(C).', r: '680.22(C)' },
    { l: 'pools1', q: 'Other outlets must be at least ___ from the inside walls of a pool.', c: ['10 ft', '5 ft', '6 ft', '20 ft'], w: '680.22(E).', r: '680.22(E)' },
    { l: 'pools1', q: 'The maintenance disconnect for pool equipment must be at least ___ from the inside walls (without a barrier).', c: ['5 ft', '10 ft', '3 ft', '20 ft'], w: '680.13.', r: '680.13' },
    { l: 'pools2', q: 'Minimum size of a solid copper equipotential bonding conductor for a pool:', c: ['8 AWG', '6 AWG', '10 AWG', '4 AWG'], w: '680.26(B).', r: '680.26(B)' },
    { l: 'pools2', q: 'The pool equipotential bonding conductor must be extended to the service panel.', c: ['False', 'True', 'True if over 20 ft', 'True for commercial pools'], w: 'Not required to be extended to panelboards, service equipment, or electrodes.', r: '680.26(B)' },
    { l: 'pools2', q: 'A copper bonding grid for a pool shell is laid out on a ___ grid pattern.', c: ['12 in. × 12 in.', '6 in. × 6 in.', '24 in. × 24 in.', '18 in. × 18 in.'], w: '680.26(B)(1)(b).', r: '680.26(B)' },
    { l: 'pools2', q: 'Perimeter surfaces must be bonded for ___ beyond the inside walls of the pool.', c: ['3 ft', '5 ft', '10 ft', '18 in.'], w: '680.26(B)(2).', r: '680.26(B)' },
    { l: 'pools2', q: 'If no bonded parts touch the pool water, a conductive surface of at least ___ must contact the water.', c: ['9 in²', '4 in²', '16 in²', '1 in²'], w: '680.26(C).', r: '680.26(C)' },
    { l: 'pools2', q: 'Which wiring method is NOT listed for underground wiring within 5 ft of a pool?', c: ['Type UF cable', 'Rigid PVC conduit', 'RMC', 'IMC'], w: '680.11(A) list.', r: '680.11(A)' },
    { l: 'pv', q: 'PV source circuit max current is the sum of parallel short-circuit currents multiplied by:', c: ['125%', '100%', '156%', '80%'], w: '690.8(A)(1).', r: '690.8(A)' },
    { l: 'pv', q: 'PV circuit conductors must have ampacity of at least the max circuit current times:', c: ['125%', '100%', '150%', '80%'], w: '690.8(B)(1).', r: '690.8(B)' },
    { l: 'pv', q: 'For rapid shutdown, the array boundary is ___ from the array in all directions.', c: ['1 ft', '3 ft', '10 ft', '6 in.'], w: '690.12(B).', r: '690.12(B)' },
    { l: 'pv', q: 'Outside the array boundary, controlled conductors must drop to not more than ___ within 30 seconds.', c: ['30 V', '80 V', '50 V', '12 V'], w: '690.12(B)(1).', r: '690.12(B)' },
    { l: 'pv', q: 'A PV disconnect must be marked:', c: ['PV SYSTEM DISCONNECT', 'SOLAR', 'DC DISCONNECT ONLY', 'EMERGENCY'], w: '690.13(C).', r: '690.13' },
    { l: 'pv', q: 'In cold weather, PV module open-circuit voltage:', c: ['Increases', 'Decreases', 'Stays the same', 'Drops to zero'], w: 'That\'s why Table 690.7(A) correction factors are above 1.0 for cold temperatures.', r: 'Table 690.7(A)' },
    { l: 'other', q: 'EV charging equipment is considered:', c: ['A continuous load', 'A noncontinuous load', 'A motor load', 'An optional load'], w: '625.41.', r: '625.41' },
    { l: 'other', q: 'An outlet for EVSE rated over 16 A or over 120 V requires:', c: ['An individual branch circuit', 'A GFCI receptacle only', 'A 50 A circuit', 'A dedicated feeder'], w: '625.40.', r: '625.40' },
    { l: 'other', q: 'A commercial occupancy\'s required sign outlet must be on a branch circuit rated at least:', c: ['20 A', '15 A', '30 A', '50 A'], w: '600.5(A)(2), supplying no other load.', r: '600.5(A)' },
    { l: 'other', q: 'Welder supply conductors may be sized using the nameplate primary current times a multiplier based on:', c: ['Duty cycle', 'Voltage drop', 'Ambient temperature', 'Length of run'], w: '630.11(A) and Table 630.11(A).', r: '630.11(A)' },
    { l: 'other', q: 'Voltage at a fire pump controller may not drop more than ___ during motor starting.', c: ['15%', '5%', '10%', '20%'], w: '695.8(A).', r: '695.8' },
    { t: 'find', l: 'other', q: 'Where is pool equipotential bonding covered?', c: ['680.26', '680.22', '250.104', '680.7'], w: '680.26.', r: '680.26' },
    { t: 'find', l: 'other', q: 'Where are PV rapid shutdown requirements?', c: ['690.12', '690.8', '705.12', '690.13'], w: '690.12.', r: '690.12' },
    { t: 'find', l: 'other', q: 'Which article covers EV charging equipment?', c: ['Article 625', 'Article 626', 'Article 620', 'Article 690'], w: '625 Electric Vehicle Power Transfer System.', r: 'Art 625' },
    { t: 'find', l: 'other', q: 'Where are pool receptacle distance rules?', c: ['680.22(A)', '680.13', '210.8', '680.11'], w: '680.22(A).', r: '680.22(A)' },
    { v: 1, l: 'pools1', q: 'The required general-purpose pool receptacle may be no more than ___ above the floor, platform, or grade.', c: ['6 ft 6 in.', '5 ft', '8 ft', '4 ft'], w: '680.22(A)(1).', r: '680.22(A)' },
    { l: 'pools2', q: 'Fixed metal parts such as fences must be bonded where within ___ horizontally of the inside walls of the pool.', c: ['5 ft', '3 ft', '10 ft', '20 ft'], w: '680.26(B)(7), unless separated by a permanent barrier.', r: '680.26(B)' },
    { l: 'pools2', q: 'Wiring may be run under a pool:', c: ['Only if necessary to supply pool equipment permitted by Article 680', 'Anywhere in PVC', 'If buried 24 in.', 'Never'], w: '680.11(B).', r: '680.11' },
    { l: 'pv', q: 'Inside the array boundary (without a listed hazard control system), rapid shutdown must limit voltage to not more than ___ within 30 seconds.', c: ['80 V', '30 V', '50 V', '120 V'], w: '690.12(B)(2)(2).', r: '690.12(B)' },
    { l: 'pv', q: 'For one- and two-family dwellings, the rapid shutdown initiation device must be located:', c: ['Outdoors', 'In the garage', 'At the inverter', 'In the attic'], w: '690.12(C)(1)(b).', r: '690.12(C)' },
    { l: 'pv', q: 'PV system equipment and disconnecting means may not be installed in:', c: ['Bathrooms', 'Garages', 'Attics', 'Basements'], w: '690.4(D).', r: '690.4(D)' },
    { l: 'pv', q: 'A PV system disconnecting means may consist of no more than ___ switches or sets of breakers.', c: ['Six', 'Two', 'Four', 'Ten'], w: '690.13(D).', r: '690.13(D)' },
    { l: 'other', q: 'Outside one- and two-family dwellings, permanently connected EVSE needs an emergency disconnect located:', c: ['20 ft to 100 ft from the equipment and in sight', 'Within 10 ft', 'At the service only', 'Inside the EVSE'], w: '625.43(D)(1).', r: '625.43(D)' },
    { l: 'other', q: 'Receptacles installed for EV charging require:', c: ['GFCI protection', 'AFCI protection only', 'Isolated grounds', 'No special protection'], w: '625.54.', r: '625.54' },
    { l: 'other', q: 'Branch circuits supplying neon sign tubing may be rated no more than:', c: ['30 A', '20 A', '40 A', '50 A'], w: '600.5(C)(1). Other signs: 20 A max.', r: '600.5(C)' },
    { l: 'other', q: 'Fire pump power circuits may have automatic overload protection.', c: ['False', 'True', 'True if 125%', 'True with GFPE'], w: '695.7(C): short-circuit protection only.', r: '695.7(C)' },
    { l: 'other', q: 'Ground-fault protection of equipment (GFPE) on a fire pump power circuit is:', c: ['Not permitted', 'Required', 'Required over 1000 A', 'Optional'], w: '695.7(G).', r: '695.7(G)' },
    { l: 'other', q: 'Fire pump motor conductors must be at least ___ of the fire pump and pressure maintenance motor FLCs (plus accessory loads).', c: ['125%', '100%', '115%', '250%'], w: '695.7(B)(1).', r: '695.7(B)' },
    { l: 'other', q: 'A listed surge protective device is required in or on:', c: ['The fire pump controller (electric)', 'Every receptacle', 'The jockey pump', 'Nothing'], w: '695.15; not required for diesel fire pumps.', r: '695.15' },
    { l: 'elev', q: 'The elevator main disconnecting means must be lockable:', c: ['Only in the open position', 'Only in the closed position', 'In either position', 'It may not be lockable'], w: '620.51(A).', r: '620.51' },
    { l: 'elev', q: 'The elevator main power disconnect may also disconnect the car lighting circuit.', c: ['False', 'True', 'True if labeled', 'True with an SPD'], w: '620.51: shall not disconnect the circuits required in 620.22, 620.23, 620.24.', r: '620.51' },
    { l: 'elev', q: 'On elevators without generator field control, the main disconnect must be located:', c: ['Within sight of the motor controller', 'In the lobby', 'At the service', 'On the car'], w: '620.51(C)(1).', r: '620.51(C)' },
    { l: 'elev', q: 'The elevator main disconnect must be field marked with:', c: ['The available fault current and the date it was calculated', 'The installer\'s license number', 'The car capacity', 'The floor numbers served'], w: '620.51(D)(1).', r: '620.51(D)' },
    { l: 'elev', q: '125 V, 15 and 20 A receptacles in elevator pits and machine rooms need:', c: ['Listed Class A GFCI protection', 'AFCI protection', 'Hospital-grade receptacles', 'Nothing special'], w: '620.7.', r: '620.7' },
    { l: 'elev', q: 'The elevator machine room lighting switch must be located:', c: ['At the point of entry', 'In the pit', 'On the controller', 'Anywhere in the building'], w: '620.23(B).', r: '620.23' },
    { l: 'elev', q: 'Required elevator pit, machine room, and car lighting may be on the load side of a GFCI.', c: ['False', 'True', 'True if Class A', 'True in the pit only'], w: '620.22, 620.23, 620.24.', r: '620.24' },
    { t: 'find', l: 'elev', q: 'Where is the elevator main disconnecting means rule?', c: ['620.51', '620.22', '430.102', '620.62'], w: '620.51.', r: '620.51' },
    { t: 'find', l: 'elev', q: 'Where are fire pump power wiring rules (no overloads, no GFPE)?', c: ['695.7', '695.4', '430.31', '695.6'], w: '695.7.', r: '695.7' },
    { t: 'find', l: 'elev', q: 'Where are EV charging disconnect and emergency shutoff rules?', c: ['625.43', '625.40', '625.54', '625.42'], w: '625.43.', r: '625.43' },
    { l: 'crane', q: 'The runway conductor disconnecting means for a crane must be:', c: ['Operable from the ground or floor level, lockable open, and within view of the runway conductors', 'On the crane bridge', 'In the electrical room only', 'Fused at 125%'], w: '610.31.', r: '610.31' },
    { l: 'crane', q: 'Crane runway contact conductors must be enclosed in raceway.', c: ['False', 'True', 'True indoors', 'True over 600 V'], w: '610.11(A).', r: '610.11' },
    { l: 'crane', q: 'The crane disconnect (610.32) must be rated at least ___ of the combined short-time ampere rating of the motors.', c: ['50%', '75%', '100%', '125%'], w: '610.33; also at least 75% for any single motion.', r: '610.33' },
    { v: 1, l: 'crane', q: 'Minimum working space in front of crane control live parts likely to need servicing while energized:', c: ['2½ ft', '3 ft', '4 ft', '1½ ft'], w: '610.57.', r: '610.57' },
    { l: 'crane', q: 'A crane\'s trolley frame and bridge frame are considered bonded through the wheels and tracks.', c: ['False; a separate bonding conductor is required', 'True', 'True if steel wheels', 'True under 600 V'], w: '610.61.', r: '610.61' },
    { v: 1, l: 'crane', q: 'Power-supply cords for IT equipment in a 645 IT room may not exceed:', c: ['15 ft', '6 ft', '10 ft', '25 ft'], w: '645.6(B)(1).', r: '645.6' },
    { v: 1, l: 'crane', q: 'IT equipment is considered ___ for branch circuits.', c: ['A continuous load', 'A noncontinuous load', 'A motor load', 'An optional load'], w: '645.6(A).', r: '645.6' },
    { l: 'crane', q: 'An IT room under Article 645 needs a disconnecting means that removes power from the electronic equipment and also:', c: ['Shuts down the dedicated HVAC and closes fire/smoke dampers', 'Trips the building main', 'Shuts off the lights', 'Activates sprinklers'], w: '645.10.', r: '645.10' },
    { l: 'crane', q: 'The alternate wiring methods of Article 645 may be used:', c: ['Only when all the conditions of 645.5 are met', 'In any office', 'In any room with computers', 'Only in hospitals'], w: '645.5.', r: '645.5' },
    { t: 'find', l: 'crane', q: 'Where are the crane runway conductor disconnect rules?', c: ['610.31', '610.32', '430.102', '610.11'], w: '610.31.', r: '610.31' },
    { t: 'find', l: 'crane', q: 'Where is the IT room disconnecting means requirement?', c: ['645.10', '645.5', '645.11', '700.12'], w: '645.10.', r: '645.10' }
  ,
    { t: 'find', l: 'elev', q: 'Find the 2026 NEC rule on Scope: "This article covers the installation of electrical equipment and wiring used in…"', c: ['620.1', '620.65', '620.91', '620.43'], w: 'Auto-generated from the 2026 NEC (620.1).', r: '620.1' },
    { t: 'find', l: 'elev', q: 'Find the 2026 NEC rule on Voltage Limitations: "The supply voltage shall not exceed 300 volts between conductors unless otherwise…"', c: ['620.4', '620.38', '620.37', '620.5'], w: 'Auto-generated from the 2026 NEC (620.4).', r: '620.4' },
    { t: 'find', l: 'elev', q: 'Find the 2026 NEC rule on Live Parts Enclosed: "All live parts of electrical apparatus in the hoistways, at the landings, in or on the…"', c: ['620.5', '620.61', '620.12', '620.62'], w: 'Auto-generated from the 2026 NEC (620.5).', r: '620.5' },
    { t: 'find', l: 'elev', q: 'Find the 2026 NEC rule on Working Clearances: "Working space shall be provided about controllers, disconnecting means, and other…"', c: ['620.6', '620.52', '620.54', '620.43'], w: 'Auto-generated from the 2026 NEC (620.6).', r: '620.6' },
    { t: 'find', l: 'elev', q: 'Find the 2026 NEC rule on Insulation of Conductors: "The insulation of conduc- tors shall comply with 620.11(A) through 620.11 (D).…"', c: ['620.11', '620.35', '620.83', '620.23'], w: 'Auto-generated from the 2026 NEC (620.11).', r: '620.11' },
    { t: 'find', l: 'crane', q: 'Find the 2026 NEC rule on Scope: "This article covers the installation of electrical equipment and wiring used in…"', c: ['610.1', '610.11', '610.57', '610.22'], w: 'Auto-generated from the 2026 NEC (610.1).', r: '610.1' },
    { t: 'find', l: 'crane', q: 'Find the 2026 NEC rule on Special Requirements for Particular Locations: "Where a crane, hoist, or monorail hoist operates over readily combustible material, the…"', c: ['610.4', '610.31', '610.53', '610.11'], w: 'Auto-generated from the 2026 NEC (610.4).', r: '610.4' },
    { t: 'find', l: 'crane', q: 'Find the 2026 NEC rule on Collectors: "Collectors shall be designed so as to reduce to a minimum sparking between them and the…"', c: ['610.22', '610.31', '610.42', '610.43'], w: 'Auto-generated from the 2026 NEC (610.22).', r: '610.22' },
    { t: 'find', l: 'crane', q: 'Find the 2026 NEC rule on Feeders, Runway Conductors: "The runway supply conductors and main contact conductors of a crane or monorail shall be…"', c: ['610.41', '610.57', '610.32', '610.51'], w: 'Auto-generated from the 2026 NEC (610.41).', r: '610.41' },
    { t: 'find', l: 'crane', q: 'Find the 2026 NEC rule on Branch-Circuit Short-Circuit and Ground-Fault Protec- tion: "Branch circuits shall be protected in accordance with 610.42(A). Branch-circuit taps,…"', c: ['610.42', '610.51', '610.61', '610.33'], w: 'Auto-generated from the 2026 NEC (610.42).', r: '610.42' },

    // Pools additions
    { l: 'pools2', q: 'Overhead service drops over a pool must have a minimum clearance above the max water level of at least:', c: ['22.5 ft', '15 ft', '10 ft', '25 ft'], w: 'Table 680.9(A).', r: '680.9' },
    { l: 'pools2', q: 'Pool pump motors must be wired with:', c: ['RMC, IMC, PVC, or jacketed MC listed for pool use (with 6 ft flex at the motor OK)', 'NM cable only', 'LFMC only', 'Any raceway'], w: '680.21.', r: '680.21' },
    { l: 'pools2', q: 'A deck box (junction box) for an underwater pool luminaire must be at least:', c: ['4 ft horizontally from the inside wall, 4 in. above ground, 8 in. above water', 'At grade', '8 ft away', '2 ft from the wall'], w: '680.24.', r: '680.24' },
    { l: 'pools2', q: 'In a hydromassage bathtub, the branch circuit must:', c: ['Serve no other load and have GFCI protection', 'Be 15 A minimum', 'Be shared with lighting', 'Have no overcurrent protection'], w: '680.71.', r: '680.71' },
    { l: 'pools2', q: 'Receptacles cannot be located less than ___ from the inside wall of a storable pool.', c: ['6 ft', '10 ft', '3 ft', '20 ft'], w: '680.34.', r: '680.34' },
    { l: 'pools2', q: 'A storable pool\'s cord-connected filter pump must have:', c: ['An approved system of double insulation or equivalent', 'An external GFCI only', 'A cord no longer than 3 ft', 'A grounding electrode'], w: '680.31.', r: '680.31' },
    { l: 'pools2', q: 'Fountain submersible luminaires and pumps must be:', c: ['GFCI protected', 'SPGFCI protected only', 'Hardwired only', 'Fused only'], w: '680.51.', r: '680.51' },
    { l: 'pools2', q: 'Fixed cord-and-plug equipment for a permanently installed pool (other than underwater lights) may use a cord no longer than:', c: ['3 ft', '6 ft', '10 ft', '25 ft'], w: '680.8.', r: '680.8' },

    // PV additions
    { l: 'pv', q: 'PV DC circuits operating at ___ or more between any two conductors need listed PV arc-fault protection.', c: ['80 V DC', '150 V DC', '120 V DC', '600 V DC'], w: '690.11.', r: '690.11' },
    { l: 'pv', q: 'PV source and output circuits need OCPDs sized at:', c: ['125% of maximum current', '100% of nominal current', '156% of Isc', '80% of Imp'], w: '690.9.', r: '690.9' },
    { l: 'pv', q: 'PV equipment grounding conductors are sized based on:', c: ['250.122 and the OCPD rating; for source circuits without OCPD, based on Isc × 125%', 'Always 10 AWG', 'Always 6 AWG', 'The utility connection'], w: '690.45.', r: '690.45' },
    { l: 'pv', q: 'A permanent plaque at the service equipment for a PV system must identify:', c: ['All PV sources and their disconnect locations', 'The inverter brand only', 'The installer', 'Only the largest circuit'], w: '690.56 (refers to 705.10).', r: '690.56' },
    { l: 'pv', q: 'PV mating connectors must be:', c: ['Listed as a set, polarized, with no touchable live parts', 'Universal brand interchangeable', 'Soldered', 'Mechanically identical only'], w: '690.33.', r: '690.33' },

    // EV additions
    { l: 'other', q: 'Permanently connected EVSE over 40 A or over 150 V to ground must be:', c: ['Hardwired (not cord-and-plug)', 'Cord-and-plug connected', 'On a GFPE breaker', 'Isolated from building ground'], w: '625.44.', r: '625.44' },
    { l: 'other', q: 'EVSE must stop charging when:', c: ['Primary source voltage is lost', 'The EV battery is 50% charged', 'A GFCI trip resets', 'Nameplate current is reached'], w: '625.46.', r: '625.46' },
    { l: 'other', q: 'Where a receptacle is installed for EV charging (other than cord sets on the EV):', c: ['It requires GFCI protection', 'It must be 20 A minimum', 'It must be on an isolated circuit', 'It needs SPGFCI only'], w: '625.54.', r: '625.54' },
    { l: 'other', q: 'EVSE cord sets are limited to a max length of:', c: ['25 ft, unless listed for longer', '15 ft', '50 ft', '10 ft'], w: '625.17.', r: '625.17' },

    { l: 'other', q: 'Phase converters may be used to supply power to a fire pump.', c: ['False', 'True', 'True in dwellings', 'True if listed'], w: '695.5(C) — not permitted.', r: '695.5' },
    { l: 'other', q: 'Where the fire pump service voltage differs from utilization voltage:', c: ['Dedicated fire pump transformers are required, with primary OCPD sized for locked-rotor indefinitely', 'Standard distribution transformers may be used', 'No special transformer required', 'A buck-boost is sufficient'], w: '695.6.', r: '695.6' },
    { l: 'other', q: 'Fire pump controllers and transfer switches must be located:', c: ['As close as practicable to the fire pump motors, protected from damage', 'In the main electrical room', 'Outdoors only', 'Any convenient location'], w: '695.12.', r: '695.12' },
    { l: 'other', q: 'External control circuits for fire pumps extending outside the fire pump room must be arranged so that failure:', c: ['Will not prevent the pump from running (dual sensing lines or supervised circuits)', 'Alarms only', 'Shuts down the pump', 'Is ignored'], w: '695.14.', r: '695.14' },
    { l: 'other', q: 'Reconditioned fire pump controllers or transfer switches are:', c: ['Not permitted to be installed', 'Permitted if marked', 'Permitted in commercial only', 'Permitted after retest'], w: '695.3.', r: '695.3' },
  ]
});
