(window.MODULES ||= []).push({
  id: 'equip2', icon: '💡', title: 'Equipment: Lights, A/C, Heat, Transformers',
  blurb: 'Luminaire wet/damp ratings, support and grounding; A/C disconnects and sizing; heating controls; dry-type transformer clearances.',
  lessons: [
    {
      id: 'lum', title: 'Luminaires (Article 410)', html: `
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
[[fig:410-1]]
[[fig:410-2]]
[[fig:410-3]]
[[fig:410-4]]
[[fig:410-5]]
[[fig:410-11]]
[[fig:410-12]]
[[fig:410-13]]
[[fig:410-14]]
[[fig:410-15]]
[[fig:410-16]]
[[fig:410-17]]
[[fig:410-18]]
[[fig:410-19]]
[[fig:410-20]]
[[fig:410-21]]
[[fig:410-22]]
[[fig:410-23]]
[[fig:410-24]]
[[fig:410-25]]
[[fig:410-26]]
[[fig:410-27]]
[[fig:410-28]]
[[fig:410-29]]
[[fig:410-30]]
[[fig:410-31]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[410.1]]: Scope. This article covers luminaires, portable lumin- aires, lampholders, pendants, incandescent filament lamps, arc lamps, electric-discharge lamps, decorative lighting products, lighting accessories for temporary seasonal and holiday use, portable flexible lighting products,…</li><li><b>Luminaires in Clothes Closets</b> [[410.16]]: Luminaires in Clothes Closets. (A) Clothes Closet Storage Space. The clothes closet storage space shall be the volume bounded by the sides and back closet walls and planes extending from the closet floor vertically to a height of 1.8 m (6 ft) or to the highest clothes-hanging…</li><li><b>Means of Support</b> [[410.36]]: Means of Support. (A) Luminaires Supported By Outlet Boxes. Luminaires shall be permitted to be supported by outlet boxes or fittings installed as required by 314.23. The installation shall comply with the following requirements: (1) The outlet boxes or fittings shall comply…</li><li><b>Cord-Connected Luminaires</b> [[410.62]]: The installation shall comply with 410.59(A) through 410.59(E). (A) Cord Requirements. Flexible cord shall be of the hard- service type, having conductors not smaller than the branch- circuit conductors, having ampacity at least equal to the branch-circuit OCPD, and having an…</li><li><b>Temperature</b> [[410.115]]: Temperature. (A) Combustible Material. Luminaires shall be installed so that adjacent combustible material will not be subjected to temperatures in excess of 90°C (194°F). (B) Recessed Incandescent Luminaires. Incandescent lumin- aires shall have thermal protection and shall be…</li><li><b>Clearance and Installation</b> [[410.116]]: Clearance and Installation. (A) Clearance from Combustible Material. (1) Non-Type IC. A recessed luminaire that is not identified for contact with insulation shall have all recessed parts spaced not less than 13 mm ('% in.) from combustible materials. The points of support and…</li><li><b>Access to Other Boxes</b> [[410.118]]: Access to Other Boxes. Luminaires recessed in ceil- ings, floors, or walls shall not be used to access outlet, pull, or junction boxes or conduit bodies, unless the box or conduit body is an integral part of the listed luminaire. Part XI. Special Provisions for…</li><li><b>General</b> [[410.130]]: General. (A) Open-Circuit Voltage of 1000 Volts or Less. Equipment for use with electric-discharge lighting systems and designed for an open-circuit voltage of 1000 volts or less shall be of a type iden- tified for such service. (B) Considered as Energized. The terminals of an…</li><li><b>Fastening</b> [[410.154]]: Fastening. Lighting track shall be securely mounted so that each fastening is suitable for supporting the maximum weight of luminaires that can be installed. Unless identified for supports at greater intervals, a single section 1.2 m (4 ft) or shorter in length shall have two…</li><li><b>General</b> [[410.170]]: General. Luminaires complying with Parts I, II, III, IV, V, VI, VII, IX, X, XI, and XII of this article shall be permitted to be used for horticultural lighting. Part XVI shall additionally apply to lighting equipment specifically identified for horticul- tural use.…</li><li><b>Locations Not Permitted</b> [[410.176]]: Locations Not Permitted. (A) General Lighting. Lighting equipment identified for horti- cultural use shall not be installed as lighting for general illumi- nation unless such use is indicated in the manufacturer's instructions. (B) Installed Location. Lighting equipment…</li><li><b>Flexible Cord</b> [[410.178]]: Flexible Cord. Flexible cord shall only be permitted when provided as part of listed lighting equipment identified for horticultural use for any of the following uses: (1) Connecting a horticultural lighting luminaire directly toa branch circuit outlet (2) Interconnecting…</li><li><b>Ground-Fault Circuit-</b> [[410.184]]: Ground-Fault CircuitInterrupter (GFCI) Protection and Special Purpose Ground-Fault — Circuit-Interrupter (SPGFCI) Protection. Lighting equipment identified for horti- cultural use and employing flexible cords with one or more separable connectors or attachment plugs shall be…</li><li>[[410.10]]: Luminaires in Specific Locations. (A) Wet and Damp Locations. Luminaires installed in wet or damp locations shall be installed such that water cannot enter or accumulate in wiring compartments, lampholders, or other electrical parts. All luminaires installed in wet locations…</li><li><b>Installation</b> [[410.150]]: Installation. .. Grounding and Bonding Integrated Electrical Systems General Orderly Shutdown Solar Photovoltaic (PV) Systems General Circuit Requirements .. Disconnecting Mean: Wiring Methods and Materials Grounding and Bonding Source Connections Large-Scale Photovoltaic (PV) Electric Supply…. <span class="dim small">(verified by title)</span></li><li><b>Installation and Use</b> [[410.170]]: Lighting equipment identified for horticultural use must be installed and used in accordance with the manufacturer's installation instruc­ tions and installation markings on the equipment. <span class="dim small" title="This section exists in Mike Holt 2020 but does not appear in the 2026 NEC under this number. Content shown is from Mike Holt 2020 — rule may have been consolidated, renumbered, or removed in 2026.">[2020 only]</span></li><li><b>Central Vacuums</b> [[422.18]]: (A) Circuit Loading. Listed central vacuum systems must be on a sepa­ rate circuit if the ampere rating of the equipment exceeds 50 percent of the ampere rating of the circuit [210.23(A)(2)]. ►Figure 422-11 Central Vacuums Circuit Loading 422. 15(A) A separate circuit isn't… <span class="dim small" title="This section exists in Mike Holt 2020 but does not appear in the 2026 NEC under this number. Content shown is from Mike Holt 2020 — rule may have been consolidated, renumbered, or removed in 2026.">[2020 only]</span></li></ul>
<!--MH_RULES_END-->
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[410.2]]: Listing Requirements. All luminaires, lampholders, lighting systems, and retrofit kits shall be listed.</li><li>[[410.3]]: Reconditioned Equipment. (A) Permitted to be Installed. (Reserved) (B) Not Permitted to be Installed. The installation of the following reconditioned equipment shall not be permitted: (1) Luminaires Lampholders (2) (3) Ballasts (4) LED drivers (5) Lamps (6) Retrofit kits…</li><li>[[410.4]]: Live Parts. Luminaires, portable luminaires, lamphold- ers, and lamps shall have no live parts normally exposed to contact. Exposed accessible terminals in lampholders and switches shall not be installed in metal luminaire canopies or in open bases of portable table or floor…</li><li>[[410.5]]: Inspection. Luminaires shall be installed such that the connections between the luminaire conductors and the circuit conductors can be inspected without requiring the disconnec- tion of any part of the wiring unless the luminaires are connec- ted by attachment plugs and…</li><li>[[410.14]]: Luminaires in Show Windows. Chain-supported lumin- aires used in a show window shall be permitted to be externally wired. No other externally wired luminaires shall be used.</li><li>[[410.18]]: Space for Cove Lighting. Coves shall have adequate space and shall be located so that lamps and equipment can be properly installed and maintained. Part III. Luminaire Outlet Boxes, Canopies, and Pans.</li><li>[[410.20]]: Space for Conductors. Canopies and outlet boxes taken together shall provide sufficient space so that luminaire conductors and their connecting devices are capable of being installed in accordance with 314.16.</li><li>[[410.21]]: Temperature Limit of Conductors in Outlet Boxes. Luminaires shall be of such construction or installed so that the conductors in outlet boxes shall not be subjected to temperatures greater than that for which the conductors are rated. Branch-circuit wiring, other than 2-wire or…</li><li>[[410.22]]: Outlet Boxes to Be Covered. In a completed installa- tion, each outlet box shall be provided with a cover unless covered by means of a luminaire canopy, lampholder, recep! cle that covers the box or is provided with a faceplate, or simi- lar device.</li><li>[[410.23]]: Covering of Combustible Material at Outlet Boxes. Any combustible wall or ceiling finish exposed between the edge of a luminaire canopy or pan and an outlet box having a surface area of 1160 mm? (180 in.2) or more shall be covered with noncombustible material.</li><li>[[410.40]]: Equipment Grounding Conductor. Luminaires and lighting equipment shall be connected to an equipment grounding conductor as required by Part V of this article.</li><li>[[410.50]]: Luminaire Wiring — General. Wiring on or within luminaires shall be neatly arranged and shall not be exposed to physical damage. Excess wiring shall be avoided. Conductors shall be arranged so that they are not subjected to tempera- tures above those for which they are rated.</li><li>[[410.51]]: Polarization of Luminaires. Luminaires shall be wired so that the screw shells of lampholders are connected to the same luminaire or circuit conductor or terminal. The groun- ded conductor, where connected to a screw shell lampholder, shall be connected to the screw shell.</li><li>[[410.52]]: Conductor Insulation. Luminaires shall be wired with conductors having insulation suitable for the environmental conditions, current, voltage, and temperature to which the conductors will be subjected. Informational Note: See 402.13, 402.5, and 402.6 for ampacity of fixture…</li><li>[[410.54]]: Pendant Conductors for Incandescent Filament Lamps. (A) Support. Pendant lampholders with permanently attached leads, where used for other than festoon wiring, shall be hung from separate stranded rubbercovered conductors that are soldered directly to the circuit conductors but…</li><li>[[410.56]]: Protection of Conductors and Insulation. (A) Properly Secured. Conductors shall be secured in a manner that does not tend to cut or abrade the insulation. (B) Protection Through Metal. Conductor insulation shall be protected from abrasion where it passes through metal. (C)…</li><li>[[410.59]]: Cord-Connected — Showeases. Individual _ showcases, other than fixed, shall be permitted to be connected by flexible cord to permanently installed receptacles, and groups of not more than six such showcases shall be permitted to be coupled together by flexible cord and separable…</li><li>[[410.69]]: Identification of Control Conductor Insulation. Where control conductors are spliced, terminated, or connected in the same luminaire or enclosure as the branch-circuit conduc- tors, the field-connected control conductor shall not be of a color reserved for the grounded…</li><li>[[410.70]]: Combustible Shades and Enclosures. Air space shall be provided between lamps and shades or other enclosures of combustible material.</li><li>[[410.71]]: Disconnecting Means for Fluorescent or LED Lumin- aires that Utilize Double-Ended Lamps. (A) General. In indoor locations other than dwellings and associated accessory structures, fluorescent or LED luminaires that utilize double-ended lamps and contain ballasts or LED drivers…</li></ul>
<!--NEC26_RULES_END-->
<h3>More Article 410 — recessed, suspended, discharge/LED, special</h3>
<ul>
<li><b>Specific locations ([[410.10]])</b>: luminaires in wet or damp locations installed so water cannot enter or accumulate in wireways, lampholders, or other electrical parts. Marked suitable for wet locations.</li>
<li><b>Clothes closets ([[410.16]])</b>: luminaires permitted include surface- or recessed-mounted incandescent or LED with completely enclosed light source, and surface- or recessed-mounted fluorescent. Pendant luminaires and incandescent luminaires with open or partially enclosed lamps not permitted. Surface incandescent and LED: 12 in. clearance from closet storage; surface fluorescent and recessed incandescent/LED with completely enclosed lamps: 6 in. clearance; recessed fluorescent: 6 in. clearance.</li>
<li><b>Cove lighting ([[410.18]])</b>: coves have adequate space and are located so lamps and equipment can be properly installed and maintained.</li>
<li><b>Electric-discharge and LED supports ([[410.24]])</b>: electric-discharge and LED luminaires supported independently of the outlet box must be connected through metal raceway, nonmetallic raceway, Type MC/AC cable, mineral-insulated cable, or flexible cord as permitted in 410.62.</li>
<li><b>Supports ([[410.30]])</b>: luminaires and lampholders must be securely supported. A luminaire >6 lb or exceeding 16 in. in any dimension must not be supported by the screw shell of a lampholder.</li>
<li><b>Means of support ([[410.36]])</b>: luminaires may be supported by outlet boxes installed per 314.23, by framing members, or by suspended-ceiling grids if the grid is fastened securely with the ceiling's listed support system.</li>
<li><b>Exposed conductive parts ([[410.42]])</b>: exposed metal parts of a luminaire must be grounded or insulated from ground and other conductive surfaces.</li>
<li><b>Incandescent base limits ([[410.100]])</b>: incandescent lamps for general use on lighting branch circuits shall not use a medium base if rated over 300 W.</li>
<li><b>Discharge lamp aux ([[410.104]])</b>: auxiliary equipment (ballasts, transformers) for electric-discharge luminaires must be enclosed in noncombustible cases and treated as light sources.</li>
<li><b>Recessed luminaires ([[410.110]], [[410.116]], [[410.118]])</b>: must comply with 410.115-410.118. Non-Type IC luminaire — spaced at least 1/2 in. from combustible materials except at point of support, and not in contact with insulation. Type IC — may contact insulation. Recessed luminaires not used as access to boxes or conduit bodies behind them.</li>
<li><b>Fluorescent luminaire mounting ([[410.136]])</b>: luminaires with exposed ballasts or transformers kept at least 1-1/2 in. from combustible low-density cellulose fiberboard.</li>
<li><b>LED retrofit assemblies ([[410.140]], [[410.145]])</b>: for dwelling occupancies, luminaires with retrofit kits that replace lamps and ballasts with LED light sources must be listed. The retrofit assembly markings must be visible after installation.</li>
</ul>
`
    },
    {
      id: 'ac', title: 'A/C and refrigeration (Article 440)', html: `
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
[[fig:440-1]]
[[fig:440-2]]
[[fig:440-3]]
[[fig:440-4]]
[[fig:440-5]]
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
<ul><li><b>Scope</b> [[440.1]]: Scope. This article applies to electric motor-driven air conditioning and refrigerating equipment and to the branch circuits and controllers for such equipment. It provides for the special considerations necessary for circuits supplying hermetic refrigerant motor-compressors and…</li><li><b>Grounding and Bonding</b> [[440.9]]: Grounding and Bonding. Where equipment is installed outdoors on a roof, an equipment grounding conductor of the wire type shall be installed in outdoor portions of metallic race- way systems that use compression-type fittings.</li><li><b>General</b> [[440.21]]: General. Article 440 Part III specifies devices intended to protect the branch-circuit conductors, control apparatus, and motors in circuits supplying hermetic refrigerant motor- compressors against overcurrent due to short circuits and ground faults. They are in addition to or…</li><li><b>Motor-Compressor{s) With or</b> [[440.33]]: Motor-Compressor(s) With or Without Additional Motor Loads. Conductors supplying one or more motor compressor(s) with or without an additional motor load(s) shall have an ampacity not less than the sum of each of the following: (1) The sum of the ratedload or branch-circuit…</li><li>[[440.22]]: Application and Selection. (A) Rating or Setting for Individual Motor-Compressor. The motor-compressor branch-circuit short-circuit and ground-fault protective device shall be capable of carrying the starting EQUIPMENT.</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'heat', title: 'Heating equipment (Articles 422 and 424)', html: `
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
[[fig:422-1]]
[[fig:422-2]]
[[fig:422-3]]
[[fig:422-4]]
[[fig:422-5]]
[[fig:422-6]]
[[fig:422-7]]
[[fig:422-8]]
[[fig:422-9]]
[[fig:422-10]]
[[fig:422-11]]
[[fig:422-12]]
[[fig:422-13]]
[[fig:422-14]]
[[fig:422-15]]
[[fig:422-16]]
[[fig:422-17]]
[[fig:422-18]]
[[fig:422-19]]
[[fig:422-20]]
[[fig:422-21]]
[[fig:424-6]]
[[fig:424-7]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[422.1]]: Scope. This article covers electrical appliances used in any occupancy.</li><li><b>GFCI Protection</b> [[422.5]]: GFCI Protection. (A) General. Appliances identified in 422.5(A)(1) through (A)(7) 150 volts or less to ground and 60 amperes or less, single- or 3-phase, shall be provided with Class A protection for personnel. Multiple Class A protective devices shall be permit- ted but shall…</li><li><b>Overcurrent Protection</b> [[422.11]]: Overcurrent Protection. Appliances shall be protected against overcurrent in accordance with 422.11(A) through 422.11 (G) and 422.10. (A) Branch-Circuit Overcurrent Protection. Branch circuits shall be protected in accordance with 240.4. 70-364 If an appliance is marked with an…</li><li><b>Storage Water Heaters</b> [[422.13]]: Storage-Type Water Heaters. Fixed storage-type water heaters that have a capacity of 450 L (120 gal) or less shall be considered continuous loads. Informational Note: See 422.10 for branch-circuit rating and 422.11 (E) for overcurrent protection.</li><li><b>Space for Conductors</b> [[422.19]]: Space for Conductors. The combined volume of the canopy of ceiling-suspended (paddle) fans and outlet box shall provide sufficient space so that conductors and their connect- ing devices are capable of being installed in accordance with 314.16.</li><li><b>Disconnection-General</b> [[422.30]]: General. A means shall be provided to simultaneously disconnect each appliance from all ungrounded conductors in accordance with the following sections of Part II. If an appli- ance is supplied by more than one branch circuit or feeder, these disconnecting means shall be grouped…</li><li><b>Permanently Connected</b> [[422.31]]: Disconnection of Permanently Connected Appliances. For appliances that do not have a disconnecting means in accordance with 422.33 or 422.34, a disconnecting means shall be provided in accordance with 422.31 (A) or 422.31(B). (A) Appliances of any Volt-Ampere Rating or Not Over…</li><li><b>Disconnection of Cord-and-Plug-Connected</b> [[422.33]]: Disconnection of Cord- and Plug-Connected or Attach- ment Fitting~Connected Appliances. (A) Separable Connector or an Attachment Plug (or Attach- ment Fitting) and Receptacle. For cord- and plug- (or attach- ment fitting-) connected appliances, an accessible separable connector…</li><li><b>I I I I</b> [[422.33(A)]]: 422.33 (A) Separable Connector or an Attachment Plug (or Attach- ment Fitting) and Receptacle. For cord- and plug- (or attach- ment fitting-) connected appliances, an accessible separable connector or an accessible plug (or attachment fitting) and receptacle combination shall be…</li></ul>
<!--MH_RULES_END-->
<!--NEC26_RULES_START-->
<h3>More 2026 NEC rules (verified from the book)</h3>
<p class="dim small">Pulled from the 2026 NEC book file. Section numbers resolve to the real pages.</p>
<ul><li>[[422.2]]: Listing Required. All appliances supplied by 50 volts or higher shall be listed. 70-363.</li><li>[[422.10]]: Branch Circuits. Branch circuits supplying appliances shall comply with 422.10(A) or 422.10(B). (A) Individual Branch Circuits. Individual branch circuits supplying appliances shall comply with the following as applica- ble: (1) The ampacities of branch-circuit conductors shall…</li><li>[[422.16]]: Flexible Cords. (A) General. Flexible cord shall be permitted as follows: (1) To connect appliances to facilitate their frequent inter- change or to prevent the transmission of noise or vibra- tion. (2) To facilitate the removal or disconnection of appliances that are fastened…</li><li>[[422.17]]: Protection of Combustible Material. Each electrically heated appliance that is intended by size, weight, and service to be located in a fixed position shall be placed so as to provide protection between the appliance and adjacent combustible material.</li><li>[[422.20]]: Outlet Boxes to Be Covered. In a completed installa- tion, each outlet box shall be provided with a cover unless covered by means of a ceiling-suspended (paddle) fan canopy.</li></ul>
<!--NEC26_RULES_END-->
<h3>More Article 424 — fixed electric space heating</h3>
<ul>
<li><b>Reconditioned ([[424.3]])</b>: baseboard heaters, radiant heating panels, cables, and duct heaters are <b>not permitted</b> to be reconditioned.</li>
<li><b>Disconnecting means ([[424.19]])</b>: all ungrounded conductors disconnected within sight of the motor controller for heaters with motors >1/8 HP, or lockable disconnect.</li>
<li><b>Branch-circuit OCPD ([[424.22(B)]])</b>: verbatim 2026 NEC — "Resistance-type heating elements in electric space-heating equipment shall be protected at not more than 60 amperes. Equipment rated more than 48 amperes and employing such elements shall have the heating elements subdivided, and each subdivided load shall not exceed 48 amperes." Supplementary OCPDs for subdivided loads must be factory-installed within/on the heater enclosure, accessible, and suitable for branch-circuit protection ([[424.22(C)]]).</li>
<li><b>Heating cable construction ([[424.34]])</b>: factory nonheating leads at least <b>7 ft</b> long.</li>
<li><b>Marking ([[424.35]])</b>: each unit marked with name/symbol, catalog number, ratings in volts and watts/amperes.</li>
<li><b>Ceiling wiring clearance ([[424.36]])</b>: wiring located above heated ceilings spaced at least <b>2 in.</b> above the heated ceiling. Ampacity adjusted per 310.15(B)(2)(a) where above the insulation.</li>
<li><b>Splices ([[424.40]])</b>: heating cable length is altered only using splices identified in manufacturer instructions.</li>
<li><b>Cables in concrete ([[424.44]])</b>: adjacent runs installed per manufacturer instructions; spacing not less than 1 in. on centers; GFCI required for electrically heated floors in bathrooms and all kitchens.</li>
<li><b>Duct heaters ([[424.57]]–[[424.66]])</b>: Part VI covers heaters in forced-air systems. Uniform airflow required ([[424.59]]). Fan circuit interlock required ([[424.63]]) so the fan runs any time the heater is energized. Disconnecting means within sight of controller ([[424.65]]). Installed per manufacturer instructions ([[424.66]]).</li>
</ul>
`
    },
    {
      id: 'xfmr', title: 'Transformers (Article 450)', html: `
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
[[fig:450-1]]
[[fig:450-2]]
[[fig:450-3]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[450.1]]: Scope. This article covers the installation of all trans- formers other than the following: (1) Current transformers (2) Dry-type transformers that constitute a component part of other apparatus and comply with the requirements for such apparatus 70-422 (3) Transformers that are…</li><li><b>Overcurrent Protection</b> [[450.3]]: Reconditioned Equipment. (A) Permitted to be Installed. (Reserved) (B) Not Permitted to be Installed. (Reserved).</li><li><b>Grounding and Bonding</b> [[450.10]]: Guarding. Transformers shall be guarded as specified in 450.10(A) through 450.10(D).</li></ul>
<!--MH_RULES_END-->`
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
    { l: 'xfmr', q: 'Where are the indoor dry-type transformer clearance rules?', c: ['450.21', '450.22', '450.9', '110.26'], w: '450.21 indoors; 450.22 outdoors.', r: '450.21', t: 'find' },
  
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Scope: "This article covers luminaires, portable lumin- aires, lampholders, pendants,…"', c: ['410.1', '410.71', '410.50', '410.22'], w: 'Auto-generated from Mike Holt Vol. 1 (410.1).', r: '410.1' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Luminaires in Clothes Closets: "The clothes closet storage space shall be the volume bounded by the sides and back closet…"', c: ['410.16', '410.100', '410.42', '410.30'], w: 'Auto-generated from Mike Holt Vol. 1 (410.16).', r: '410.16' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Means of Support: "(A) Luminaires Supported By Outlet Boxes. Luminaires shall be permitted to be supported…"', c: ['410.36', '410.4', '410.143', '410.155'], w: 'Auto-generated from Mike Holt Vol. 1 (410.36).', r: '410.36' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on The installation shall comply with 410: "59(A) through 410.59(E). (A) Cord Requirements. Flexible cord shall be of the hard-…"', c: ['410.62', '410.10', '410.69', '410.40'], w: 'Auto-generated from Mike Holt Vol. 1 (410.62).', r: '410.62' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Temperature: "Luminaires shall be installed so that adjacent combustible material will not be subjected…"', c: ['410.115', '410.52', '410.141', '410.59'], w: 'Auto-generated from Mike Holt Vol. 1 (410.115).', r: '410.115' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Clearance and Installation: "(A) Clearance from Combustible Material. (1) Non-Type IC. A recessed luminaire that is…"', c: ['410.116', '410.62', '410.90', '410.54'], w: 'Auto-generated from Mike Holt Vol. 1 (410.116).', r: '410.116' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on Scope: "This article applies to electric motor-driven air conditioning and refrigerating…"', c: ['440.1', '440.34', '440.15', '440.64'], w: 'Auto-generated from Mike Holt Vol. 1 (440.1).', r: '440.1' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on Grounding and Bonding: "Where equipment is installed outdoors on a roof, an equipment grounding conductor of the…"', c: ['440.9', '440.53', '440.63', '440.15'], w: 'Auto-generated from Mike Holt Vol. 1 (440.9).', r: '440.9' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on General: "Article 440 Part III specifies devices intended to protect the branch-circuit conductors,…"', c: ['440.21', '440.10', '440.53', '440.4'], w: 'Auto-generated from Mike Holt Vol. 1 (440.21).', r: '440.21' },
    { t: 'find', l: 'ac', q: 'Find the 2026 NEC rule on Motor-Compressor(s) With or Without Additional Motor Loads: "Conductors supplying one or more motor compressor(s) with or without an additional motor…"', c: ['440.33', '440.13', '440.21', '440.2'], w: 'Auto-generated from Mike Holt Vol. 1 (440.33).', r: '440.33' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Scope: "This article covers electrical appliances used in any occupancy"', c: ['422.1', '422.10', '422.30', '422.13'], w: 'Auto-generated from Mike Holt Vol. 1 (422.1).', r: '422.1' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on GFCI Protection: "Appliances identified in 422.5(A)(1) through (A)(7) 150 volts or less to ground and 60…"', c: ['422.5', '422.10', '422.35', '422.11'], w: 'Auto-generated from Mike Holt Vol. 1 (422.5).', r: '422.5' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Overcurrent Protection: "Appliances shall be protected against overcurrent in accordance with 422.11(A) through…"', c: ['422.11', '422.2', '422.62', '422.60'], w: 'Auto-generated from Mike Holt Vol. 1 (422.11).', r: '422.11' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Storage-Type Water Heaters: "Fixed storage-type water heaters that have a capacity of 450 L (120 gal) or less shall be…"', c: ['422.13', '422.35', '422.17', '422.60'], w: 'Auto-generated from Mike Holt Vol. 1 (422.13).', r: '422.13' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Space for Conductors: "The combined volume of the canopy of ceiling-suspended (paddle) fans and outlet box shall…"', c: ['422.19', '422.61', '422.60', '422.1'], w: 'Auto-generated from Mike Holt Vol. 1 (422.19).', r: '422.19' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on General: "A means shall be provided to simultaneously disconnect each appliance from all ungrounded…"', c: ['422.30', '422.18', '422.60', '422.11'], w: 'Auto-generated from Mike Holt Vol. 1 (422.30).', r: '422.30' },
    { t: 'find', l: 'xfmr', q: 'Find the 2026 NEC rule on Scope: "This article covers the installation of all trans- formers other than the following: (1)…"', c: ['450.1', '450.4', '450.15', '450.8'], w: 'Auto-generated from Mike Holt Vol. 1 (450.1).', r: '450.1' },
    { t: 'find', l: 'xfmr', q: 'Find the 2026 NEC rule on Reconditioned Equipment: "(Reserved) (B) Not Permitted to be Installed. (Reserved)"', c: ['450.3', '450.1', '450.23', '450.21'], w: 'Auto-generated from Mike Holt Vol. 1 (450.3).', r: '450.3' },
    { t: 'find', l: 'xfmr', q: 'Find the 2026 NEC rule on Guarding: "Transformers shall be guarded as specified in 450.10(A) through 450.10(D). 450.12…"', c: ['450.10', '450.2', '450.48', '450.27'], w: 'Auto-generated from Mike Holt Vol. 1 (450.10).', r: '450.10' },
  
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Listing Requirements: "All luminaires, lampholders, lighting systems, and retrofit kits shall be listed"', c: ['410.2', '410.90', '410.153', '410.1'], w: 'Auto-generated from the 2026 NEC (410.2).', r: '410.2' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Reconditioned Equipment: "(Reserved) (B) Not Permitted to be Installed. The installation of the following…"', c: ['410.3', '410.191', '410.110', '410.145'], w: 'Auto-generated from the 2026 NEC (410.3).', r: '410.3' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Live Parts: "Luminaires, portable luminaires, lamphold- ers, and lamps shall have no live parts…"', c: ['410.4', '410.137', '410.36', '410.68'], w: 'Auto-generated from the 2026 NEC (410.4).', r: '410.4' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Inspection: "Luminaires shall be installed such that the connections between the luminaire conductors…"', c: ['410.5', '410.134', '410.160', '410.117'], w: 'Auto-generated from the 2026 NEC (410.5).', r: '410.5' },
    { t: 'find', l: 'lum', q: 'Find the 2026 NEC rule on Luminaires in Show Windows: "Chain-supported lumin- aires used in a show window shall be permitted to be externally…"', c: ['410.14', '410.1', '410.193', '410.71'], w: 'Auto-generated from the 2026 NEC (410.14).', r: '410.14' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Listing Required: "All appliances supplied by 50 volts or higher shall be listed. 70-363. 422.5 ARTICLE 422…"', c: ['422.2', '422.33', '422.40', '422.44'], w: 'Auto-generated from the 2026 NEC (422.2).', r: '422.2' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Branch Circuits: "Branch circuits supplying appliances shall comply with 422.10(A) or 422.10(B). (A)…"', c: ['422.10', '422.45', '422.18', '422.33'], w: 'Auto-generated from the 2026 NEC (422.10).', r: '422.10' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Flexible Cords: "Flexible cord shall be permitted as follows: (1) To connect appliances to facilitate…"', c: ['422.16', '422.62', '422.35', '422.47'], w: 'Auto-generated from the 2026 NEC (422.16).', r: '422.16' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Protection of Combustible Material: "Each electrically heated appliance that is intended by size, weight, and service to be…"', c: ['422.17', '422.11', '422.5', '422.18'], w: 'Auto-generated from the 2026 NEC (422.17).', r: '422.17' },
    { t: 'find', l: 'heat', q: 'Find the 2026 NEC rule on Outlet Boxes to Be Covered: "In a completed installa- tion, each outlet box shall be provided with a cover unless…"', c: ['422.20', '422.31', '422.22', '422.40'], w: 'Auto-generated from the 2026 NEC (422.20).', r: '422.20' },

    { l: 'lum', q: 'In a clothes closet, which luminaire type is NOT permitted?', c: ['Pendant luminaire or incandescent with open/partially enclosed lamps', 'Surface LED with fully enclosed source', 'Recessed fluorescent', 'Surface fluorescent'], w: '410.16(B).', r: '410.16' },
    { l: 'lum', q: 'Minimum clearance from a surface-mounted incandescent closet luminaire to the storage space:', c: ['12 in.', '6 in.', '18 in.', '3 in.'], w: '410.16(C)(1).', r: '410.16' },
    { l: 'lum', q: 'Luminaires in wet locations must be:', c: ['Marked suitable for wet locations', 'Suitable for dry locations only', 'Rated 100W max', 'Grounded only'], w: '410.10(A).', r: '410.10' },
    { l: 'lum', q: 'A luminaire >6 lb or exceeding 16 in. must NOT be supported by:', c: ['The screw shell of a lampholder', 'An outlet box', 'A listed support system', 'A ceiling grid'], w: '410.30(A).', r: '410.30' },
    { l: 'lum', q: 'A Non-Type IC recessed luminaire must be spaced at least ___ from combustible material.', c: ['1/2 in.', '1 in.', '6 in.', 'In contact OK'], w: '410.116(A)(1).', r: '410.116' },
    { l: 'lum', q: 'Incandescent lamps >300 W on general lighting branch circuits:', c: ['Must not use a medium base', 'Must be LED', 'Must be 277 V', 'Need surge protection'], w: '410.100.', r: '410.100' },
    { l: 'heat', q: 'Reconditioned baseboard heaters and heating cables are:', c: ['Not permitted', 'Permitted if listed', 'Permitted in dwellings only', 'Permitted with GFCI'], w: '424.3(B).', r: '424.3' },
    { l: 'heat', q: 'Electric space-heating resistance >48 A must be:', c: ['Subdivided so no circuit >48 A, protected at ≤60 A', 'On a single 100 A breaker', 'Not permitted', 'Protected at 80% only'], w: '424.22(B).', r: '424.22' },
    { l: 'heat', q: 'Minimum length of factory-assembled nonheating leads of a heating cable:', c: ['7 ft', '3 ft', '2 ft', '10 ft'], w: '424.34.', r: '424.34' },
    { l: 'heat', q: 'Wiring above a heated ceiling must be spaced at least:', c: ['2 in. above the ceiling', '6 in.', '1 in.', '12 in.'], w: '424.36.', r: '424.36' },
    { l: 'heat', q: 'A duct heater requires a fan interlock that:', c: ['Ensures the fan is energized when the heater is energized', 'Allows the fan to run after heater shutoff only', 'Runs the fan for 30 seconds', 'No such requirement'], w: '424.63.', r: '424.63' },
    { l: 'heat', q: 'Duct heater disconnect must be installed:', c: ['Within sight from the controller', 'Within sight from the heater', 'Lockable at the panel', 'At the thermostat'], w: '424.65.', r: '424.65' },
    { l: 'heat', q: 'Electrically heated floors in bathrooms and all kitchens require:', c: ['GFCI protection', 'AFCI protection', 'SPGFCI protection', 'Nothing special'], w: '424.44(E).', r: '424.44' },
  ]
});
