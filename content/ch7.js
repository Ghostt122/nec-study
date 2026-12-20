(window.MODULES ||= []).push({
  id: 'ch7', icon: '🚨', title: 'Chapters 7 & 8: Emergency, Standby, Low-Voltage, Communications',
  blurb: 'Emergency and standby power, solar and battery interconnection, Class 2 and fire alarm cabling, and communications bonding.',
  lessons: [
    {
      id: 'emergency', title: 'Emergency, legally required, and optional standby', html: `
<div class="tablewrap"><table>
<tr><th>System</th><th>What it powers</th><th>Power back within</th></tr>
<tr><td><b>Emergency</b> [[Art 700]]</td><td>Life safety: exit signs, egress lighting, fire alarm, required by law</td><td><b>10 seconds</b> ([[700.12]])</td></tr>
<tr><td><b>Legally required standby</b> [[Art 701]]</td><td>Required by codes but not life safety: smoke control, sewage pumps, some communications</td><td><b>60 seconds</b> ([[701.12]])</td></tr>
<tr><td><b>Optional standby</b> [[Art 702]]</td><td>Whatever the owner wants backed up: data centers, homes, refrigeration</td><td>No time requirement</td></tr>
</table></div>
<h3>Emergency system wiring [[700.10]]</h3>
<ul>
<li>Kept <b>entirely independent</b> of all other wiring and equipment, with limited exceptions (transfer switch enclosures, exit/emergency fixtures fed from two sources, listed relays, and others) ([[700.10(B)]]).</li>
<li><b>Marked</b>: all boxes and enclosures (transfer switches, generators, panels) are permanently marked as emergency. Exposed raceway or cable without boxes is marked at least every <b>25 ft</b>. Emergency receptacles get a distinctive color or marking ([[700.10(A)]]).</li>
<li>Emergency OCPDs must be <b>selectively coordinated</b> with all supply-side and load-side OCPDs, so only the breaker closest to a fault opens ([[700.32]]). Legally required standby OCPDs too ([[701.32]]).</li>
<li>Reconditioned transfer switches are not allowed ([[700.3]]).</li>
<li><b>Duration</b>: the emergency source must carry the load for the designed time, never less than <b>2 hours</b> (except unit equipment and certain emergency illumination), with on-site fuel for at least 2 hours ([[700.12(B)]]). Legally required standby: same 2-hour minimum ([[701.12]]).</li>
<li><b>Testing</b>: the AHJ conducts or witnesses a commissioning test, the system is tested periodically, and written or digital records are kept ([[700.4]]).</li>
<li><b>Signs</b>: a sign at the service-entrance equipment shows the type and location of each on-site emergency source ([[700.8]]).</li>
<li><b>SPD</b>: a listed surge protective device in or right next to every emergency switchboard, switchgear, and panelboard ([[700.9]]).</li>
<li><b>Emergency lighting circuits</b> supply no appliances and no lamps other than those required for emergency use ([[700.15]]).</li>
<li><b>Emergency illumination</b> includes egress lighting and exit signs, designed so one failed lamp can't leave an area in total darkness. Where an emergency system is installed and the service or building disconnect is indoors, emergency illumination is required in the area of that disconnect ([[700.16]]).</li>
<li>Emergency OCPDs are accessible to <b>authorized persons only</b> ([[700.30]]).</li>
</ul>
<h3>Optional standby (generators at homes and businesses)</h3>
<ul>
<li>Requires <b>transfer equipment</b> or an <b>interlock</b> that prevents connecting the generator and utility together ([[702.5(A)]]). Backfeeding a panel through a dryer receptacle with a "suicide cord" is illegal and kills lineworkers.</li>
<li>Exception: qualified-person temporary connections where the normal supply is locked out or physically disconnected.</li>
<li>Transfer switches installed between the utility meter and the meter socket must be listed <b>meter-mounted</b> transfer switches. In other than dwellings, the transfer equipment's short-circuit current rating is field marked on it ([[702.5]]).</li>
</ul>
<h3>Legally required standby (Article 701) specifics</h3>
<ul>
<li><b>Reconditioned ([[701.3]])</b>: reconditioned transfer switches <b>not allowed</b>.</li>
<li><b>Commissioning ([[701.4]])</b>: AHJ conducts or witnesses commissioning; written records kept.</li>
<li><b>Capacity and rating ([[701.5]])</b>: equipment suitable for available fault current at terminals.</li>
<li><b>Transfer equipment ([[701.6]])</b>: automatic, listed, marked for emergency or legally required standby.</li>
<li><b>Wiring ([[701.10]])</b>: legally required standby wiring may share raceways, cables, boxes, and cabinets with other general wiring.</li>
<li><b>60-second transfer ([[701.12]])</b>: power restored within 60 seconds after normal supply fails.</li>
<li><b>Accessibility ([[701.30]])</b>: OCPDs accessible to authorized persons only.</li>
</ul>
<h3>Optional standby (Article 702) specifics</h3>
<ul>
<li><b>Capacity ([[702.4]])</b>: manual systems may supply selected loads; automatic systems have capacity for all loads to be served at one time, or use an automatic load-management system.</li>
<li><b>Signs ([[702.7]])</b>: permanent placards at service and transfer disconnects identify the generator location. For 1- and 2-family dwellings with permanently installed generators, a sign at the service disconnect shows the generator location and type.</li>
<li><b>Wiring ([[702.10]])</b>: optional standby wiring may share raceways/cables with other wiring.</li>
<li><b>Portable generator grounding ([[702.11]])</b>: as a separately derived system, bonded per 250.30. As non-SDS (transfer switch doesn't switch neutral), no new N-G bond at the generator.</li>
<li><b>Outdoor generator sets ([[702.12]])</b>: outdoor housed generators larger than 15 kW follow listing and spacing on manufacturer instructions.</li>
</ul>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[700.1]]: Scope. This article applies to the electrical safety of the installation, operation, and servicing of emergency systems consisting of circuits and equipment intended to supply, distribute, and control electricity for illumination, power, or both, to required facilities when the…</li><li>[[700.5]]: Capacity and Rating. (A) Rating. The emergency system equipment shall be suitable for the available fault current at its terminals. (B) Capacity. An emergency system shall have adequate capacity in accordance with Article 120 Parts I through IV or by another approved method. The…</li><li>[[700.6]]: Transfer equipment Emergency load FIGURE Informational Note 700.4(F) Example of Portable or Temporary Alternate Power Source Connection. 70-696 (©) Selective Load Management. The alternate power source shall be permitted to supply emergency, legally required standby, and…</li><li>[[700.7]]: Signals. Audible, visual, and facility or network remote annunciation devices shall be provided, where applicable, for the purpose described in 700.7(A) through 700.7(D). (A) Malfunction. Malfunction signals indicate a malfunction of the emergency source. (B) Carrying Load. Load…</li><li>[[700.11]]: Wiring, Class 2 and Class 4 Powered Emergency Light- ing Systems. (A) General. Line voltage supply wiring and installation of Class 2 and Class 4 emergency lighting control devices shall comply with 700.10. Class 2 and Class 4 emergency circuits shall comply with 700.11(B)…</li><li>[[700.17]]: Branch Circuits for Emergency Lighting. Branch circuits that supply emergency lighting shall be installed to provide service from a source complying with 700.12 when the normal supply for lighting is interrupted. Such installations shall provide either of the following: (1) An…</li><li>[[700.18]]: Circuits for Emergency Power. For branch circuits that supply equipment classed as emergency, there shall be an emergency system supply source to which the load is intercon- nected or will be transferred automatically upon the failure of the normal supply.</li><li>[[700.19]]: Multiwire Branch Circuits. The branch circuit serving emergency lighting and power circuits shall not be part of a multiwire branch circuit. 70-701.</li><li>[[700.20]]: Switch Requirements. The switch or switches installed in emergency lighting circuits shall be arranged so that only authorized persons have control of emergency lighting. Exception No. 1: Where two or more single-throw switches are connected in parallel to control a single…</li><li>[[700.21]]: Switch Location. All manual switches for controlling emergency circuits shall be in locations convenient to author- ized persons responsible for their actuation. In_ facilities covered by Articles 518 and 520, a switch for controlling emer- gency lighting systems shall be…</li><li>[[700.22]]: Exterior Lights. Those lights on the exterior of a build- ing that are not required for illumination when there is suffi- cient daylight shall be permitted to be controlled by an automatic light-actuated device.</li><li>[[700.23]]: Dimmer and Relay Systems. A dimmer or relay system containing more than one dimmer or relay and listed for use in emergency systems shall be permitted to be used as a control device for energizing emergency lighting circuits. Upon failure of normal power, the dimmer or relay…</li><li>[[700.24]]: Luminaires with Control Inputs That Provide Emer- gency Illumination. Luminaires with control inputs that provide emergency illumination shall comply with 700.24(A) or 700.24(B). (A) Directly Controlled Emergency Luminaire (DCEL). Where emergency illumination is provided by one…</li><li>[[700.25]]: Branch Circuit Emergency Lighting Transfer Switch. Emergency lighting loads supplied by branch circuits rated at not greater than 20 amperes shall be permitted to be trans- ferred from the normal branch circuit to an emergency branch circuit using a listed branch circuit…</li><li>[[700.26]]: Automatic Load Control Relay. If an emergency light- ing load is automatically energized upon loss of the normal supply, a listed automatic load control relay shall be permitted to energize the load. The load control relay shall not be used as transfer equipment.</li><li>[[700.27]]: Class 2 Powered Emergency Lighting Systems. Devices that combine control signals with Class 2 emergency power on a single circuit shall be listed as emergency lighting control devices. Informational Note: An example of a device combining control signals with Class 2 emergency…</li><li>[[700.28]]: Class 4 Powered Emergency Lighting Systems. (A) Glass 4 FaultManaged Power (FMP) Transmitters and Receivers. Class 4 FMP transmitters and Class 4 FMP receivers installed as a component of an emergency lighting system shall be listed as emergency power equipment. (B) Class 4…</li><li>[[700.31]]: Ground-Fault Protection of Equipment. The alternate source for emergency systems shall not be required to provide ground-fault protection of equipment with automatic discon- necting means. Ground-fault indication at the emergency source shall be provided in accordance with…</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'interconnect', title: 'Interconnected power (solar backfeed) (705)', html: `
<p>When solar inverters or batteries backfeed a panel through a breaker, the bus can get current from two directions. [[705.12(B)]] limits it:</p>
<ul>
<li><b>Simple method</b>: 125% of the inverter output current + the main breaker rating ≤ the busbar rating.</li>
<li><b>120% rule</b>: with the main breaker and the backfeed breaker at <b>opposite ends</b> of the bus, 125% of inverter output + main breaker ≤ <b>120%</b> of the bus rating. Label it: "WARNING: POWER SOURCE OUTPUT. DO NOT RELOCATE THIS OVERCURRENT DEVICE."</li>
<li><b>Sum-of-breakers method</b>: total of all breakers (except the main) ≤ bus rating, with a warning label.</li>
</ul>
<div class="tip"><b>Example: 120% rule</b>200 A bus, 200 A main. 120% × 200 = 240 A. 240 − 200 = 40 A left. Inverter output × 1.25 ≤ 40, so up to a 32 A inverter output on a 40 A backfeed breaker at the far end of the bus.</div>
<p>Power source disconnects must be readily accessible and show open/closed ([[705.20]]). Battery energy storage systems are covered in [[Art 706]].</p>
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[705.1]]: Scope. This article covers installation of one or more electric power production sources operating in parallel with a primary source of electricity. Informational Note No. 1: See Article 100 for the definitions of primary source and microgrid. Informational Note No. 2: See…</li><li>[[705.2]]: Listing Requirements. Interconnection and interactive equipment intended to connect to or operate in parallel with power production sources shall be listed for the required inter- active function or be evaluated for the interactive function and have a field label applied, or…</li><li>[[705.5]]: Parallel Operation. (A) Output Compatibility. Power production sources operat- ing in parallel with a primary source of electricity or other power production sources shall have compatible voltage, wave shape, and frequency ratings. (B) Synchronous Generators. Synchronous…</li><li>[[705.8]]: System Installation. Installation of one or more electri- cal power production sources operating in parallel with a primary source(s) of electricity shall be performed only by qualified persons. 70-710 Informational Note: See Article 100 for the definition of Quali- fied Person.</li><li>[[705.11]]: Source Connections to a Service. (A) Service Connections. An electric power production source shall be permitted to be connected to a service at a power source service disconnecting means by one of the following methods: (1) To anew service in accordance with 230.4(A) or…</li><li>[[705.13]]: Power Control Systems (PCSs). Power control systems (PCSs) of the multisource PCS type in accordance with Article 130 Part II shall be permitted to limit current and loading on busbars and conductors supplied by the output of one or more interconnected electric power production…</li><li>[[705.25]]: Wiring Methods. Power source output conductors shall comply with 705.25(A) through 705.25(C). (A) Flexible Cords and Cables. Flexible cords and cables shall comply with all of the following: (1) They shall be listed and identified as DG cables, or other cords and cables suitable…</li><li>[[705.28]]: Circuit Sizing and Current. (A) Power Source Output Maximum Current. The maximum current for power sources shall be calculated in accordance with the following: (1). The sum of the continuous output current ratings of power production sources at the circuit nominal system…</li><li>[[705.30]]: Overcurrent Protection. (A) Circuit and Equipment. Power source output conductors and equipment shall be provided with OCPDs. Circuits connec- ted to more than one electrical source shall have OCPDs loca- ted to provide overcurrent protection from all sources. (B) OCPD Ratings.…</li><li>[[705.32]]: Ground-Fault Protection of Equipment. Where ground-fault protection of equipment is installed in accord- ance with 230.95 or 215.10 and a power source capable of providing ground-fault current is installed on the load side, such ground-fault protection of equipment and any added…</li><li>[[705.40]]: Loss of Primary Source. The output of interactive elec- tric power production Sources shall be automatically disconnec- ted from all ungrounded conductors of the primary source when one or more of the phases of the primary source to which it is connected opens. The interactive…</li><li>[[705.45]]: Unbalanced Interconnections. (A) Single Phase. Single-phase power sources in interactive systems shall be connected to multiphase power systems to limit unbalanced voltages at the point of interconnection to not more than 3 percent. Informational Note: See ANSI/C84.1-2020,…</li><li>[[705.50]]: System Operation. Interconnected microgrid systems shall be capable of operating in interactive mode with a primary source of power, electric utility, or other electric power production and distribution network. Microgrid systems shall be permitted to disconnect from other…</li><li>[[705.60]]: Primary Power Source Connections. Connections to primary power sources that are external to microgrid systems shall comply with the requirements of 705.11 or 705.12. Power source conductors connecting to microgrid systems, including conductors supplying distribution equipment,…</li><li>[[705.65]]: Reconnection to Primary Power Source. Microgrid systems that reconnect to primary power sources shall be provi- ded with the necessary equipment to establish a synchronous transition.</li><li>[[705.80]]: Power Source Capacity. For interconnected power production sources that operate in island mode, capacity shall be calculated using the sum of all power source output maxi- mum currents for the connected power production source.</li><li>[[705.81]]: Voltage and Frequency Control. Power sources operat- ing in island mode shall be controlled so that voltage and ARTICLE 706 — ENERGY STORAGE SYSTEMS, frequency are supplied within limits compatible with the connected loads. ARTICLE 706 Energy Storage Systems PartI. General.</li></ul>
<!--NEC26_RULES_END-->`
    },
    {
      id: 'lowvolt', title: 'Low-voltage cabling (720–726), fire alarm (760)',
      html: `
<p>The 2026 code reorganized limited-energy wiring into several articles, and there is <b>no Article 770</b> in the 2026 book: optical fiber cable rules moved into Article 722 ([[722.160]] and following).</p>
<div class="tablewrap"><table>
<tr><td>[[Art 720]]</td><td>General wiring methods and materials for limited-energy systems</td></tr>
<tr><td>[[Art 721]]</td><td>Power sources for limited-energy circuits (Class 2, 3, 4 power supplies)</td></tr>
<tr><td>[[Art 722]]</td><td>Limited-energy cables (power-limited, fault-managed power, optical fiber, communications): types, separation, substitutions</td></tr>
<tr><td>[[Art 723]]</td><td>Raceways, cable routing assemblies, and cable trays for limited-energy systems</td></tr>
<tr><td>[[Art 724]]</td><td>Class 1 power-limited circuits (these still need Chapter 3 wiring methods)</td></tr>
<tr><td>[[Art 725]]</td><td>Class 2 and Class 3 power-limited circuits (thermostats, doorbells, control wiring, many PoE and LED systems)</td></tr>
<tr><td>[[Art 726]]</td><td>Class 4 fault-managed power systems</td></tr>
<tr><td>[[Art 742]]</td><td>Overvoltage (primary and secondary protector) protection of limited-energy systems</td></tr>
<tr><td>[[Art 750]]</td><td>Grounding and bonding of limited-energy systems</td></tr>
<tr><td>[[Art 760]]</td><td>Fire alarm systems</td></tr>
<tr><td>[[Art 772]]</td><td>Fire-resistive cable systems (cables that keep critical circuits, like fire pump and emergency feeders, working during a fire)</td></tr>
</table></div>
<ul>
<li><b>Support</b>: low-voltage cable on walls and ceilings is supported by the <b>building structure</b> with listed straps, staples, ties, or hangers. Above drop ceilings, <b>not</b> on the ceiling grid or its wires. Independent support wires must be marked and secured at both ends ([[720.30]]).</li>
<li><b>Not on conduit</b>: communications cables can't be strapped, taped, or attached to the outside of a raceway as a means of support ([[722.133]]).</li>
<li><b>Abandoned cables</b>: the accessible portion must be removed. Cables kept for future use get a durable tag ([[720.25]]).</li>
<li><b>Separation</b>: limited-energy cables are kept at least <b>2 in.</b> from power and lighting conductors, and not in the same raceway, box, or enclosure unless specifically permitted (barriers, or the power conductors are only there to connect the same equipment) ([[722.15(A)]]).</li>
<li><b>Raceway as support</b>: a raceway can support Class 2 or Class 3 cables only if it's identified as a means of support, or if it carries the power conductors for the equipment those Class 2 or 3 cables control ([[720.30(C)]]).</li>
<li><b>Fire alarm circuits</b> are identified at terminal and junction locations so nobody accidentally sets off or disables the alarm when working on other systems ([[760.30]]). Red boxes and covers are the common practice.</li>
<li><b>Fire alarm branch circuit</b> (feeding the panel): supplies no other loads, is <b>not</b> on GFCI or AFCI, the breaker location is identified at the fire alarm control unit, and the breaker has <b>red</b> identification, is accessible only to qualified persons, and is marked <b>"FIRE ALARM CIRCUIT."</b> It may be locked in the on position ([[760.41]], [[760.121]]).</li>
<li><b>NPLFA</b> (non-power-limited) fire alarm conductors: 18 AWG protected at no more than <b>7 A</b>, 16 AWG at no more than <b>10 A</b> ([[760.43]]). A PLFA power source is protected at no more than <b>20 A</b> ([[760.127]]).</li>
<li>Abandoned fire alarm cable: remove the accessible portion ([[760.25]]).</li>
<li><b>Access through panels ([[760.21]])</b>: fire alarm equipment access not blocked by cable accumulation above suspended ceilings.</li>
<li><b>Outdoors ([[760.32]])</b>: fire alarm circuits that extend beyond one building and run outdoors comply with Article 800 clearances and surge protection.</li>
<li><b>NPLFA power ([[760.41]])</b>: non-power-limited fire alarm circuits from an OCPD rated no more than 20 A for 15/20 A circuits.</li>
<li><b>NPLFA wiring ([[760.46]])</b>: per Chapter 3 rules (300.9 wet, 300.13 securing, 300.17 fill, 300.19 vertical, 300.21 spread of fire).</li>
<li><b>Conductors in raceway ([[760.51]])</b>: 310.15 adjustment factors apply when NPLFA share raceways.</li>
<li><b>PLFA marking ([[760.124]])</b>: equipment supplying PLFA circuits must be durably marked where visible.</li>
<li><b>PLFA separation ([[760.46]])</b>: PLFA cables not in the same raceway or box with power/light/NPLFA unless separated by barrier or where power is only to control fire alarm equipment.</li>
<li><b>Art 722 scope ([[722.1]])</b>: covers wire and cable for Class 2, 3, 4, PLFA, communications.</li>
<li><b>Access to electrical equipment behind panels ([[300.11(C)]])</b>: Limited-energy cables that are not secured to the building structure shall not prevent the removal of panels that provide access to electrical equipment. (In older codes this appeared as 722.21.)</li>
<li><b>Mechanical execution ([[110.12]])</b>: Electrical equipment, including limited-energy cables, shall be installed in a professional and skillful manner; cables supported by the building structure, neatly bundled, and protected from damage.</li>
<li><b>Abandoned cables ([[720.25]])</b>: In 2026 NEC, the accessible portion of abandoned limited-energy cables shall be removed. (Fire alarm abandoned cables: 760.25. CATV: 820.25. Communications: 800.25.)</li>
</ul>
<h3>Article 721 — Power sources for limited-energy circuits</h3>
<ul>
<li><b>Scope ([[721.1]])</b>: power source requirements for Class 2, Class 3, and Class 4 limited-energy circuits.</li>
<li><b>Power sources ([[721.30(A)]])</b>: Class 2/3 must be (1) listed Class 2 or 3 transformer, (2) listed Class 2 or 3 power supply, (3) other listed equipment marked as Class 2/3 source, (4) listed A/V, IT, communications, or industrial limited-power sources, (5) battery source listed/identified as Class 2.</li>
<li><b>Interconnection ([[721.30(B)]])</b>: Class 2/3 power source outputs cannot be paralleled or interconnected unless specifically listed for interconnection.</li>
<li><b>Marking ([[721.30(C)]])</b>: equipment supplying Class 2/3 circuits must be durably marked where plainly visible to indicate each Class 2 or Class 3 circuit, including max voltage and rated current per conductor for each connection point.</li>
<li><b>Class 4 sources ([[721.50]])</b>: Class 4 power sources are listed fault-managed power transmitters that monitor the circuit and limit current under fault.</li>
</ul>
<h3>Article 725 — Class 2 and Class 3 Power-Limited Circuits</h3>
<ul>
<li><b>Scope ([[725.1]])</b>: power-limited remote-control and signaling — thermostats, doorbells, intercoms, PLC I/O, PoE for lights/cameras, security panels, access-control.</li>
<li><b>Listing of power+data ([[725.2]])</b>: power source for Class 2 cables carrying power + data (PoE etc.) per 721.30. Powered devices listed. Outputs not paralleled unless listed. Equipment output connections marked per 721.30(C).</li>
<li><b>Supply-side wiring ([[725.127]])</b>: conductors and equipment on the supply side of the Class 2 or 3 power source installed per Chapters 1-4. Exception: input leads of the transformer may be smaller than 14 AWG (but not smaller than 18 AWG) if protected by OCPD ≤20 A, ≤12 in. long, with insulation per 724.49(B).</li>
<li><b>Class 2 vs Class 3</b>: Class 2 = inherently safe low-energy (both fire and shock protection) — most common (thermostat wiring, doorbell wiring); Class 3 = voltage limited only (higher voltage, safe from fire but may give a shock if mishandled). See Chapter 9 Table 11(A) and Table 11(B) for the energy limits.</li>
<li><b>Load-side wiring</b>: cables, raceways, separation, support — now in Art 722 (see above). Separation of 2 in. from power wiring per 722.135 unless barriered or shared circuit.</li>
<li><b>PoE ampacity</b>: for PoE, see Table 722.144 for cable bundle temperature rise. Higher bundles need either listed high-power cables or spacing.</li>
</ul>`
    },
    {
      id: 'ess', title: 'Energy Storage Systems (Art 706) — NEW',
      html: `
<p>Article 706 covers stationary installations of energy storage systems (ESS) larger than 1 kWh.</p>
<h3>General (Part I)</h3>
<ul>
<li><b>Scope ([[706.1]])</b>: "This article applies to stationary installations of energy storage systems (ESS) with a capacity greater than 1 kWh." Covers permanently installed ESS.</li>
<li><b>Reconditioned ([[706.3]])</b>: Verbatim 2026 NEC: "Reconditioned energy storage systems shall not be installed."</li>
<li><b>Marking ([[706.4]])</b>: nameplate shows ratings, chemistry, install date, max charge/discharge.</li>
<li><b>Qualified persons ([[706.5]])</b>: install and service by qualified persons only.</li>
<li><b>Commissioning ([[706.7]])</b>: ESS commissioned per manufacturer instructions.</li>
<li><b>Disconnect ([[706.15]])</b>: means to disconnect ESS from all wiring systems within sight or lockable open.</li>
</ul>
<h3>Installation (Part II)</h3>
<ul>
<li><b>Circuit sizing ([[706.30]])</b>: max current based on sum of continuous output ratings; conductors at 125%.</li>
<li><b>Overcurrent protection ([[706.31]])</b>: OCPDs for ESS circuits per 706.31(B)-(E).</li>
</ul>
<h3>Flow batteries (Part IV)</h3>
<ul>
<li><b>General ([[706.40]])</b>: flow batteries meet Parts I, II, and III. See NFPA 855.</li>
</ul>
<h3>Article 480 — Stationary Standby Batteries</h3>
<ul>
<li><b>Terminations ([[480.4]])</b>: battery connections use an approved corrosion inhibitor where acidic or caustic electrolyte. Terminations between cells use rigid connectors or approved flexible cables.</li>
<li><b>Wiring and equipment ([[480.5]])</b>: wiring and equipment supplied from batteries subject to all code provisions applying to equipment at the same voltage, unless modified by Art 480.</li>
<li><b>OCPD for prime movers ([[480.6]])</b>: overcurrent protection NOT required for conductors from a battery of 60 V DC or less used for starting, ignition, or control.</li>
<li><b>DC disconnect ([[480.7]])</b>: disconnecting means required for all ungrounded conductors derived from a stationary battery over <b>60 V DC</b>. Disconnect readily accessible and located within sight of the battery, or lockable open.</li>
<li><b>Support systems ([[480.9]])</b>: for corrosive chemistries, support structure must be electrolyte-resistant. Metallic structures bonded.</li>
<li><b>Battery locations ([[480.10]])</b>: adequate ventilation for the battery chemistry; adequate working space; guarding of live parts; ingress/egress for personnel; illumination of the working space; and signage.</li>
<li><b>Interconnections ([[480.12]])</b>: flexible cables used for battery interconnections must be listed and identified for the use.</li>
<li><b>Overcharge control ([[480.14]])</b>: provisions to prevent batteries from becoming overcharged.</li>
</ul>`
    },
    {
      id: 'comm', title: 'Communications systems (Chapter 8)',
      html: `
<p>In the 2026 NEC, Chapter 8 covers communications wires and cables <b>outside and entering</b> buildings ([[Art 800]]), radio and TV antennas ([[Art 810]]), CATV coax ([[Art 820]]), and network-powered broadband ([[Art 830]]). Inside the building, communications cables follow the Chapter 7 limited-energy articles (720, 722, 750).</p>
<ul>
<li>Communications, CATV, and antenna systems bond to the building's <b>intersystem bonding termination (IBT)</b> at the service (see [[250.94]] and [[750.94]]).</li>
<li><b>Bonding conductor or GEC</b> for primary protectors and cable shields: copper or other corrosion-resistant material, at least <b>14 AWG</b>, not required to be larger than <b>6 AWG</b>. In one- and two-family dwellings, it's as short as practicable and no more than <b>20 ft</b> long ([[750.100]]).</li>
<li>Same support rules: not on ceiling grids, not on the outside of conduit, remove abandoned cable.</li>
</ul>
<div class="job"><b>On the job</b>Low-voltage contractors often run their own cable. As the electrician, you provide the boxes, mud rings, sleeves through firewalls (firestopped!), and the IBT at the service.</div>`
    }
  ],
  questions: [
    { l: 'emergency', q: 'Emergency power must be available within:', c: ['10 seconds', '60 seconds', '30 seconds', '5 seconds'], w: '700.12.', r: '700.12' },
    { l: 'emergency', q: 'Legally required standby power must be available within:', c: ['60 seconds', '10 seconds', '30 seconds', '2 minutes'], w: '701.12.', r: '701.12' },
    { l: 'emergency', q: 'Emergency system wiring must be:', c: ['Kept entirely independent of other wiring (with listed exceptions)', 'Run in the same raceway as normal power', 'GFCI protected', 'Aluminum'], w: '700.10(B).', r: '700.10(B)' },
    { l: 'emergency', q: 'Exposed emergency raceway or cable without boxes must be marked as emergency at intervals not exceeding:', c: ['25 ft', '10 ft', '50 ft', '100 ft'], w: '700.10(A)(2).', r: '700.10(A)' },
    { l: 'emergency', q: 'Emergency system overcurrent devices must be:', c: ['Selectively coordinated', 'GFCI protected', 'Rated 100%', 'Fuses only'], w: '700.32.', r: '700.32' },
    { l: 'emergency', q: 'Reconditioned transfer switches may be installed on emergency systems.', c: ['False', 'True', 'True if tested', 'True if listed'], w: '700.3.', r: '700.3' },
    { l: 'emergency', q: 'Optional standby systems require:', c: ['Transfer equipment or an interlock preventing interconnection of sources', 'A 10-second start', 'Selective coordination', 'Nothing special'], w: '702.5(A).', r: '702.5(A)' },
    { l: 'interconnect', q: 'Under the 120% rule, 125% of inverter output plus the main breaker may not exceed:', c: ['120% of the busbar rating', '100% of the busbar', '125% of the busbar', 'The main breaker'], w: '705.12(B)(2).', r: '705.12(B)' },
    { l: 'interconnect', q: 'For the 120% rule, the backfeed breaker must be located:', c: ['At the opposite end of the busbar from the main', 'Next to the main', 'Anywhere', 'In a separate panel'], w: '705.12(B)(2).', r: '705.12(B)' },
    { l: 'interconnect', q: '200 A bus with a 200 A main: max backfeed breaker under the 120% rule:', c: ['40 A', '50 A', '20 A', '60 A'], w: '200 × 1.2 = 240; 240 − 200 = 40 A of room for 125% of inverter output (a 32 A inverter on a 40 A breaker).', r: '705.12(B)' },
    { l: 'lowvolt', q: 'Low-voltage cables above a suspended ceiling may be supported by the ceiling grid wires.', c: ['False', 'True', 'True for Class 2', 'True for fire alarm'], w: '720.30(B).', r: '720.30' },
    { l: 'lowvolt', q: 'The accessible portion of abandoned low-voltage cables must be:', c: ['Removed', 'Tagged and left', 'Cut flush', 'Taped'], w: '720.25 (cables kept for future use get a tag).', r: '720.25' },
    { l: 'lowvolt', q: 'Limited-energy cables must be separated from power and lighting conductors by at least:', c: ['2 in.', '6 in.', '12 in.', '1 in.'], w: '722.15(A).', r: '722.15' },
    { l: 'lowvolt', q: 'Communications cables may be strapped to the outside of a conduit for support.', c: ['False (except aerial drops on a raceway-type mast)', 'True', 'True if tie-wrapped', 'True in plenums'], w: '722.133.', r: '722.133' },
    { l: 'lowvolt', q: 'Fire alarm circuits must be identified at:', c: ['Terminal and junction locations', 'Every 10 ft', 'The panel only', 'Every device'], w: '760.30.', r: '760.30' },
    { l: 'lowvolt', q: 'In the 2026 NEC, Class 2 and Class 3 circuits are covered in Article:', c: ['725', '724', '722', '760'], w: '724 = Class 1, 725 = Class 2 and 3, 722 = limited-energy cables.', r: 'Art 725' },
    { l: 'comm', q: 'Minimum size of the bonding conductor for communications primary protectors:', c: ['14 AWG', '10 AWG', '6 AWG', '12 AWG'], w: '750.100(A)(3); not required to exceed 6 AWG.', r: '750.100' },
    { l: 'comm', q: 'In one- and two-family dwellings, the communications bonding conductor may be no longer than:', c: ['20 ft', '10 ft', '6 ft', '50 ft'], w: '750.100(A)(4).', r: '750.100' },
    { l: 'comm', q: 'Which article covers radio and TV antenna equipment?', c: ['810', '820', '800', '830'], w: '810.', r: 'Art 810' },
    { l: 'comm', q: 'Which article covers CATV (coax) systems?', c: ['820', '810', '830', '800'], w: '820.', r: 'Art 820' },
    { t: 'find', l: 'comm', q: 'Where are the emergency wiring identification and independence rules?', c: ['700.10', '700.12', '701.10', '760.30'], w: '700.10.', r: '700.10' },
    { t: 'find', l: 'comm', q: 'Where is the "120% rule" for backfed breakers?', c: ['705.12(B)', '690.64', '408.36', '705.20'], w: '705.12(B).', r: '705.12(B)' },
    { t: 'find', l: 'comm', q: 'Where are support rules for low-voltage cable above ceilings?', c: ['720.30', '300.13', '725.24', '800.24'], w: '2026 NEC: 720.30.', r: '720.30' },
    { l: 'emergency', q: 'An emergency power source must be able to carry the load for not less than:', c: ['2 hours', '90 minutes', '30 minutes', '8 hours'], w: '700.12(B), except unit equipment and certain emergency illumination.', r: '700.12(B)' },
    { l: 'emergency', q: 'Legally required standby system OCPDs must be:', c: ['Selectively coordinated', 'GFCI protected', 'Fuses only', 'Rated 125%'], w: '701.32.', r: '701.32' },
    { l: 'emergency', q: 'A sign at the service-entrance equipment must show:', c: ['The type and location of each on-site emergency power source', 'The generator fuel level', 'The installer\'s name', 'The utility phone number'], w: '700.8(A).', r: '700.8' },
    { l: 'emergency', q: 'Emergency system switchboards, switchgear, and panelboards need:', c: ['A listed SPD integral to or immediately adjacent', 'GFCI main breakers', 'Isolated ground bars', 'Arc-flash relays'], w: '700.9.', r: '700.9' },
    { l: 'emergency', q: 'Emergency lighting circuits may also supply appliances.', c: ['False', 'True', 'True if under 10 A', 'True with AHJ approval'], w: '700.15.', r: '700.15' },
    { l: 'emergency', q: 'Who must conduct or witness the commissioning test of an emergency system?', c: ['The authority having jurisdiction', 'The building owner', 'The utility', 'The generator supplier only'], w: '700.4(A).', r: '700.4' },
    { l: 'emergency', q: 'Overcurrent devices in emergency circuits must be accessible to:', c: ['Authorized persons only', 'All occupants', 'The public', 'Anyone with a key'], w: '700.30.', r: '700.30' },
    { l: 'emergency', q: 'A transfer switch installed between the utility meter and the meter enclosure must be:', c: ['A listed meter-mounted transfer switch', 'A manual double-throw switch of any type', 'An interlock kit', 'Not permitted'], w: '702.5(B).', r: '702.5' },
    { l: 'interconnect', q: 'A power source (PV, battery) disconnecting means must be:', c: ['Readily accessible', 'Inside the inverter only', 'Within 6 ft of the meter', 'Fused'], w: '705.20(A).', r: '705.20' },
    { l: 'lowvolt', q: 'In the 2026 NEC, Class 4 fault-managed power systems are covered in Article:', c: ['726', '725', '724', '760'], w: 'Art 726.', r: 'Art 726' },
    { l: 'lowvolt', q: 'In the 2026 NEC, optical fiber cable installation rules are found in Article:', c: ['722', '770', '820', '760'], w: '722.160 and following; there is no Article 770 in the 2026 book.', r: '722.160' },
    { l: 'lowvolt', q: 'In the 2026 NEC, Class 1 power-limited circuits are covered in Article:', c: ['724', '725', '722', '720'], w: 'Art 724.', r: 'Art 724' },
    { l: 'lowvolt', q: 'A raceway may support Class 2 cables when the raceway:', c: ['Contains power conductors for the equipment those Class 2 cables control', 'Is EMT', 'Is larger than 1 in.', 'Is in a plenum'], w: '720.30(C)(2), or if identified as a means of support.', r: '720.30' },
    { l: 'lowvolt', q: 'The branch circuit supplying a fire alarm control unit may be GFCI or AFCI protected.', c: ['False', 'True', 'True in dwellings', 'True if labeled'], w: '760.41(B) and 760.121(B).', r: '760.41' },
    { l: 'lowvolt', q: 'The fire alarm branch-circuit disconnecting means must be marked:', c: ['"FIRE ALARM CIRCUIT" with red identification', '"FACP" in black', '"EMERGENCY"', 'Nothing'], w: '760.41(B) and 760.121(B)(4).', r: '760.121' },
    { l: 'lowvolt', q: 'Overcurrent protection for 18 AWG NPLFA conductors may not exceed:', c: ['7 A', '10 A', '15 A', '5 A'], w: '760.43. 16 AWG: 10 A.', r: '760.43' },
    { l: 'lowvolt', q: 'The accessible portion of abandoned fire alarm cable must be:', c: ['Removed', 'Tagged only', 'Left in place', 'Painted red'], w: '760.25.', r: '760.25' },
    { l: 'comm', q: 'Communications cables outside and entering buildings are covered in Article:', c: ['800', '810', '722', '830'], w: 'Art 800 (2026).', r: 'Art 800' },
    { t: 'find', l: 'comm', q: 'Where are the fire alarm branch-circuit (power supply) rules for PLFA circuits?', c: ['760.121', '760.30', '760.43', '210.8'], w: '760.121.', r: '760.121' },
    { t: 'find', l: 'comm', q: 'Where is selective coordination for emergency systems required?', c: ['700.32', '700.10', '240.12', '701.12'], w: '700.32.', r: '700.32' },
    { t: 'find', l: 'comm', q: 'Where is the emergency source minimum 2-hour duration?', c: ['700.12(B)', '700.4', '700.16', '702.5'], w: '700.12(B).', r: '700.12(B)' }
  ,
    { t: 'find', l: 'emergency', q: 'Find the 2026 NEC rule on Scope: "This article applies to the electrical safety of the installation, operation, and…"', c: ['700.1', '700.4', '700.24', '700.19'], w: 'Auto-generated from the 2026 NEC (700.1).', r: '700.1' },
    { t: 'find', l: 'emergency', q: 'Find the 2026 NEC rule on Capacity and Rating: "The emergency system equipment shall be suitable for the available fault current at its…"', c: ['700.5', '700.24', '700.18', '700.7'], w: 'Auto-generated from the 2026 NEC (700.5).', r: '700.5' },
    { t: 'find', l: 'emergency', q: 'Find the 2026 NEC rule that states: "Transfer equipment Emergency load FIGURE Informational Note 700.4(F) Example of Portable…"', c: ['700.6', '700.31', '700.23', '700.5'], w: 'Auto-generated from the 2026 NEC (700.6).', r: '700.6' },
    { t: 'find', l: 'emergency', q: 'Find the 2026 NEC rule on Signals: "Audible, visual, and facility or network remote annunciation devices shall be provided,…"', c: ['700.7', '700.17', '700.19', '700.28'], w: 'Auto-generated from the 2026 NEC (700.7).', r: '700.7' },
    { t: 'find', l: 'emergency', q: 'Find the 2026 NEC rule that states: "Wiring, Class 2 and Class 4 Powered Emergency Light- ing Systems. (A) General. Line…"', c: ['700.11', '700.28', '700.30', '700.22'], w: 'Auto-generated from the 2026 NEC (700.11).', r: '700.11' },
    { t: 'find', l: 'interconnect', q: 'Find the 2026 NEC rule on Scope: "This article covers installation of one or more electric power production sources…"', c: ['705.1', '705.10', '705.70', '705.25'], w: 'Auto-generated from the 2026 NEC (705.1).', r: '705.1' },
    { t: 'find', l: 'interconnect', q: 'Find the 2026 NEC rule on Listing Requirements: "Interconnection and interactive equipment intended to connect to or operate in parallel…"', c: ['705.2', '705.50', '705.20', '705.11'], w: 'Auto-generated from the 2026 NEC (705.2).', r: '705.2' },
    { t: 'find', l: 'interconnect', q: 'Find the 2026 NEC rule on Parallel Operation: "Power production sources operat- ing in parallel with a primary source of electricity or…"', c: ['705.5', '705.2', '705.30', '705.50'], w: 'Auto-generated from the 2026 NEC (705.5).', r: '705.5' },
    { t: 'find', l: 'interconnect', q: 'Find the 2026 NEC rule on System Installation: "Installation of one or more electri- cal power production sources operating in parallel…"', c: ['705.8', '705.30', '705.12', '705.40'], w: 'Auto-generated from the 2026 NEC (705.8).', r: '705.8' },
    { t: 'find', l: 'interconnect', q: 'Find the 2026 NEC rule on Source Connections to a Service: "An electric power production source shall be permitted to be connected to a service at a…"', c: ['705.11', '705.50', '705.70', '705.45'], w: 'Auto-generated from the 2026 NEC (705.11).', r: '705.11' },

    // ESS questions
    { l: 'ess', q: 'Reconditioned ESS are:', c: ['Not permitted to be installed', 'Permitted if marked', 'Permitted only for residential', 'Required to be labeled'], w: '706.3.', r: '706.3' },
    { l: 'ess', q: 'ESS disconnect means must:', c: ['Disconnect from all wiring systems, within sight or lockable open', 'Be rated 200 A minimum', 'Be sealed', 'Be remotely operated only'], w: '706.15.', r: '706.15' },
    { l: 'ess', q: 'ESS commissioning must be done per:', c: ['Manufacturer instructions', 'The utility only', 'The AHJ alone', 'No specific requirement'], w: '706.7.', r: '706.7' },
    { l: 'ess', q: 'ESS installation and service is restricted to:', c: ['Qualified persons', 'Licensed journeymen only', 'Manufacturer only', 'Utility workers'], w: '706.5.', r: '706.5' },
    { l: 'ess', q: 'ESS circuit conductors are sized at ___ of max continuous current.', c: ['125%', '100%', '80%', '150%'], w: '706.30.', r: '706.30' },
    // 701/702 added
    { l: 'emergency', q: 'Reconditioned transfer switches for legally required standby are:', c: ['Not permitted', 'Permitted if listed', 'Required to be re-labeled', 'Permitted in dwellings only'], w: '701.3.', r: '701.3' },
    { l: 'emergency', q: 'Legally required standby wiring compared to emergency wiring:', c: ['May share raceways and cables with other general wiring', 'Must be in separate raceways', 'Must be red', 'Must be in RMC only'], w: '701.10.', r: '701.10' },
    { l: 'emergency', q: 'For a 1- or 2-family dwelling with a permanently installed generator, the sign at the service disconnect must indicate:', c: ['The location and type of the generator', 'The brand only', 'The rated wattage only', 'Nothing specific'], w: '702.7.', r: '702.7' },
    { l: 'emergency', q: 'A portable generator used as a separately derived system must:', c: ['Be bonded per 250.30 with a system bonding jumper', 'Not be grounded', 'Have no EGC', 'Be isolated from building ground'], w: '702.11.', r: '702.11' },
    // 760 additions
    { l: 'lowvolt', q: 'PLFA cables and power/light/NPLFA cables in the same raceway or box:', c: ['Not permitted unless separated by a barrier or where power is only to control the FA equipment', 'Always permitted', 'Only in dwellings', 'Only if color coded'], w: '760.136.', r: '760.136' },
    { l: 'lowvolt', q: 'Access to fire alarm equipment above a suspended ceiling must not be:', c: ['Denied by accumulation of cable', 'Visible from floor', 'Within 6 ft of the panel', 'Painted red'], w: '760.21.', r: '760.21' },

    { l: 'lowvolt', q: 'Art 721.30(A) Class 2/3 power sources include all EXCEPT:', c: ['A non-listed wall-wart that happens to be low voltage', 'A listed Class 2 or 3 transformer', 'A listed Class 2 or 3 power supply', 'A listed A/V, IT, communications, or industrial limited-power source'], w: '721.30(A). Must be listed.', r: '721.30(A)' },
    { l: 'lowvolt', q: 'Outputs of Class 2/3 power sources may be paralleled:', c: ['Only if specifically listed for interconnection', 'Always', 'Only for PoE', 'In dwellings only'], w: '721.30(B).', r: '721.30(B)' },
    { l: 'lowvolt', q: 'Class 2 vs Class 3 energy limits are found in:', c: ['Chapter 9 Tables 11(A) and 11(B)', 'Table 310.16', 'Table 725.52', 'Art 720'], w: 'Chapter 9 Table 11.', r: 'Ch9 Table 11' },
    { l: 'lowvolt', q: 'Class 2 circuits are limited to prevent:', c: ['Both fire and shock hazards (inherently safe)', 'Only fire', 'Only shock', 'Only harmonic currents'], w: '725.1 informational note; Class 3 limits shock only.', r: '725.1' },
    { l: 'lowvolt', q: 'Supply-side input leads of a Class 2/3 transformer may be smaller than 14 AWG but not smaller than ___ if protected at ≤20 A, ≤12 in. long.', c: ['18 AWG', '16 AWG', '12 AWG', '20 AWG'], w: '725.127 Exception.', r: '725.127' },
  ]
});
