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
<h3>More rules from Mike Holt Vol. 1 (2026-verified)</h3>
<p class="dim small">Rules not detailed above; each 2026 NEC section button opens the page in the Code Book.</p>
<ul><li><b>Scope</b> [[410.1]]: Article 410 covers luminaires, lampholders, lamps, decorative lighting products, lighting accessories for temporary seasonal and holiday use, portable flexible lighting products, and the wiring and equipment of such products and lighting installations. ►Figure</li>
<li><b>Listing Required</b> 410.6: Luminaires, lampholders, and retrofit kits must be listed. ►Figure 410-3 ► Figure 410-3410. 7 Reconditioned Equipment Luminaires, lampholders, and retrofit kits are permitted to be recon­ ditioned. If a retrofit kit is installed in a luminaire in accordance wi</li>
<li><b>Luminaires in Clothes Closets</b> [[410.16]]: (A) Luminaire Types Permitted. Only the following types of lumi­ naires are permitted in a clothes closet: (1 ) Surface or recessed incandescent or LED luminaires with an enclosed light source. (2) Surface or recessed fluorescent luminaires. (3) Surface-mounte</li>
<li><b>Means of Support</b> [[410.36]]: (A) Luminaires Supported by Outlet Boxes. Luminaires are permitted to be supported by outlet boxes or fittings installed as required by 314.23 and must comply with: ►Figure 410-23 ►Figure 410-23 (1) The outlet boxes or fittings must comply with 314.27(A). (2)</li>
<li><b>Cord-Connected Luminaires</b> [[410.62]]: (C) Electric-Discharge and LED Luminaires. 552 I Mike Holt's Illustrated Guide to Understanding the 2020 National Electrical Code, Volume 1 (1) Cord-Connected Installation. A luminaire or a listed assembly in compliance with any of the conditions in 410.62(C)(</li>
<li><b>Temperature</b> [[410.115]]: ' (A) Combustible Material. Luminaires must be installed so that adjacent combustible material will not be subjected to temperatures in excess of 90°C (194°F). (B) Recessed Incandescent Luminaires. Incandescent luminaires must have thermal protection and ident</li>
<li><b>Clearance and Installation</b> [[410.116]]: ' (A) Clearances from Combustible Materials. (1) Non-Type IC Luminaires. A recessed luminaire that is not iden­ tified for contact with insulation must have all recessed parts ( except the points of supports) spaced not less than ½ in. from combustible materia</li>
<li><b>Access to Other Boxes</b> [[410.118]]: Luminaires recessed in ceilings, floors, or walls must not be used to access outlet, pull, junction boxes, or conduit bodies unless the box or conduit body is an integral part of the listed luminaire. Part XII. Electric-Discharge Lighting</li>
<li><b>General</b> [[410.130]]: (G) Disconnecting Means. (1) General. In indoor locations, other than dwellings and associated accessory structures, fluorescent luminaires that utilize double-ended lamps must have a disconnect connector located internal to the lumi­ naire. ►Figure 410-29 Flu</li>
<li><b>Installation</b> 410.151: (A) Track Lighting. Track lighting must be permanently installed and permanently connected to the branch-circuit wiring. (B) Circuit Rating. The connected load on a lighting track is not permitted to exceed the rating of the track, and the track must not be su</li>
<li><b>Fastening</b> [[410.154]]: Track lighting must be securely mounted to support the weight of the luminaires. A single track section 4 ft or shorter in length must have two supports and, where installed in a continuous row, each indi­ vidual track section of not more than 4 ft in length m</li>
<li><b>General</b> [[410.170]]: ------ Luminaires complying with Parts I, II, Ill, IV, V, VI, VII, IX, X, XI, and XII of this article are permitted to be used for horticultural lighting. Part XVI additionally applies to lighting equipment specifically identified for horticultural use. Note:</li>
<li><b>Installation and Use</b> 410.174: Lighting equipment identified for horticultural use must be installed and used in accordance with the manufacturer's installation instruc­ tions and installation markings on the equipment.</li>
<li><b>Locations Not Permitted</b> [[410.176]]: (A) General Lighting. Lighting equipment identified tor horticultural use is not permitted for general illumination unless such use is indi­ cated in the manufacturer's instructions. (B) Installed Location. Lighting equipment identified for horticultural use m</li>
<li><b>Flexible Cord</b> [[410.178]]: -------- Flexible cord is only permitted when provided as part of listed lighting equipment identified for horticultural use for any of the following applications: (1) Connecting a horticultural lighting luminaire directly to a branch­ circuit outlet (2) Inter</li>
<li><b>Ground-Fault Circuit-</b> [[410.184]]: - - - -- -- - -- ---- ----- l11Jʭrru_ptʮr_Pr_Ƴ!ʯ-ʰ!!Ƴ_'! Lighting equipment identified for horticultural use using flexible cord( s) must be supplied by GFCl-protected lighting outlets. Special fittings identified for the support of horticultural lighting equi</li></ul>
<!--MH_RULES_END-->
<!--NEC26_RULES_START-->
<h3>More rules from the 2026 NEC (verified against the book)</h3>
<p class="dim small">Pulled from the 2026 NEC and not already covered above.</p>
<ul><li><b>410.2</b>: Listing Requirements. All luminaires, lampholders, lighting systems, and retrofit kits shall be listed. [[410.2]]</li><li><b>410.3</b>: Reconditioned Equipment. (A) Permitted to be Installed. (Reserved) (B) Not Permitted to be Installed. [[410.3]]</li><li><b>410.4</b>: Live Parts. Luminaires, portable luminaires, lamphold- ers, and lamps shall have no live parts normally exposed to contact. [[410.4]]</li><li><b>410.5</b>: Inspection. Luminaires shall be installed such that the connections between the luminaire conductors and the circuit conductors can be inspected without requiring the disconnec- tion of any part of the wiring unless the luminaires are connec- ted by attachment plugs and receptacl [[410.5]]</li><li><b>410.14</b>: Luminaires in Show Windows. Chain-supported lumin- aires used in a show window shall be permitted to be externally wired. No other externally wired luminaires shall be used. [[410.14]]</li><li><b>410.18</b>: Space for Cove Lighting. Coves shall have adequate space and shall be located so that lamps and equipment can be properly installed and maintained. Part III. [[410.18]]</li><li><b>410.20</b>: Space for Conductors. Canopies and outlet boxes taken together shall provide sufficient space so that luminaire conductors and their connecting devices are capable of being installed in accordance with 314.16. [[410.20]]</li><li><b>410.21</b>: Temperature Limit of Conductors in Outlet Boxes. Luminaires shall be of such construction or installed so that the conductors in outlet boxes shall not be subjected to temperatures greater than that for which the conductors are rated. [[410.21]]</li><li><b>410.22</b>: Outlet Boxes to Be Covered. In a completed installa- tion, each outlet box shall be provided with a cover unless covered by means of a luminaire canopy, lampholder, recep! cle that covers the box or is provided with a faceplate, or simi- lar device. [[410.22]]</li><li><b>410.23</b>: Covering of Combustible Material at Outlet Boxes. Any combustible wall or ceiling finish exposed between the edge of a luminaire canopy or pan and an outlet box having a surface area of 1160 mm? (180 in.2) or more shall be covered with noncombustible material. [[410.23]]</li><li><b>410.40</b>: Equipment Grounding Conductor. Luminaires and lighting equipment shall be connected to an equipment grounding conductor as required by Part V of this article. [[410.40]]</li><li><b>410.50</b>: Luminaire Wiring — General. Wiring on or within luminaires shall be neatly arranged and shall not be exposed to physical damage. Excess wiring shall be avoided. Conductors shall be arranged so that they are not subjected to tempera- tures above those for which they are rated. [[410.50]]</li><li><b>410.51</b>: Polarization of Luminaires. Luminaires shall be wired so that the screw shells of lampholders are connected to the same luminaire or circuit conductor or terminal. The groun- ded conductor, where connected to a screw shell lampholder, shall be connected to the screw shell. [[410.51]]</li><li><b>410.52</b>: Conductor Insulation. Luminaires shall be wired with conductors having insulation suitable for the environmental conditions, current, voltage, and temperature to which the conductors will be subjected. Informational Note: See 402.13, 402.5, and 402. [[410.52]]</li><li><b>410.54</b>: Pendant Conductors for Incandescent Filament Lamps. (A) Support. [[410.54]]</li><li><b>410.56</b>: Protection of Conductors and Insulation. (A) Properly Secured. Conductors shall be secured in a manner that does not tend to cut or abrade the insulation. (B) Protection Through Metal. Conductor insulation shall be protected from abrasion where it passes through metal. [[410.56]]</li><li><b>410.59</b>: Cord-Connected — Showeases. Individual _ showcases, other than fixed, shall be permitted to be connected by flexible cord to permanently installed receptacles, and groups of not more than six such showcases shall be permitted to be coupled together by flexible cord and separable  [[410.59]]</li><li><b>410.69</b>: Identification of Control Conductor Insulation. [[410.69]]</li><li><b>410.70</b>: Combustible Shades and Enclosures. Air space shall be provided between lamps and shades or other enclosures of combustible material. [[410.70]]</li><li><b>410.71</b>: Disconnecting Means for Fluorescent or LED Lumin- aires that Utilize Double-Ended Lamps. (A) General. [[410.71]]</li></ul>
<!--NEC26_RULES_END-->`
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
<h3>More rules from Mike Holt Vol. 1 (2026-verified)</h3>
<p class="dim small">Rules not detailed above; each 2026 NEC section button opens the page in the Code Book.</p>
<ul><li><b>Scope</b> [[440.1]]: Branch-Circuit Selection Current. The value in amperes to be used instead of the rated-load current in determining the ratings of motor branch-circuit conductors, disconnecting means, controllers, and branch-circuit short-circuit and ground-fault protective de</li>
<li><b>Other Articles</b> 440.3: (B) Equipment with No Hermetic Motor-Compressors. Air­ conditioning and refrigeration equipment that do not have hermetic refrigerant motor-compressors (such as furnaces with evaporator coils) must comply with Article 422 for appliances, Article 424 for electr</li>
<li><b>Grounding and Bonding</b> [[440.9]]: Scan this QR code for a video of Mike explaining this topic; it's a sample from the videos that accompany this textbook. www.MikeHolt.com/20UN1 videos Where air-conditioning or refrigeration equipment is installed on a roof and connected with a metallic racewa</li>
<li><b>General</b> [[440.21]]: The branch-circuit conductors, control equipment, and circuits supplying hermetic refrigerant motor-compressors must be protected against short circuits and ground faults in accordance with 440.22.</li>
<li><b>Motor-Compressor{s) With or</b> [[440.33]]: Without Additional Motor Loads Conductors supplying one or more motor-compressor(s) with or without an additional motor load(s) must have an ampacity not less than the sum of each of the following: ►Figure 440-12 Air-Conditioning and Refrigeration Equipment I</li></ul>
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
<h3>More rules from Mike Holt Vol. 1 (2026-verified)</h3>
<p class="dim small">Rules not detailed above; each 2026 NEC section button opens the page in the Code Book.</p>
<ul><li><b>Scope</b> [[422.1]]: The scope of Article 422 includes appliances in any occupancy. ►Figure 422-1 Appliances 422. 1 Scope •• c&amp;Qe •• ■ G&gt;OG&gt; ..=. -=--- Waste. D == f.:a':i Water D Heaters Ovens Cooktops Disposals Ranges a:IJlllil •O • tlIIIIIIl eo o Ą Refrigerators Washers ąĆers i</li>
<li><b>GFCI Protection</b> [[422.5]]: (A) General. The following appliances rated 60A or less must be GFCI protected by Class "A" protective devices [422.5(8)]. (1) Automotive vacuum machines. ►Figure 422-2 ►Figure 422-2 (2) Drinking water coolers and bottle fill stations. ►Figure 422-3 (3) Cord-a</li>
<li><b>Overcurrent Protection</b> [[422.11]]: (E) Nonmotor Appliances. The appliance overcurrent protection must: (1) Not exceed the rating marked on the appliance. (2) Not exceed 20A if the overcurrent protection rating is not marked and the appliance is rated 13.30A or less, or (3) Not exceed 150 percen</li>
<li><b>Storage Water Heaters</b> [[422.13]]: The branch-circuit overcurrent device and conductors for fixed storage­ type water heaters that have a capacity of 120 gallons or less must be sized not smaller than 125 percent of the rating of the water heater. ►Figure 422-9 Mike Holt Enterprises • www.MikeH</li>
<li><b>Central Vacuums</b> 422.15: (A) Circuit Loading. Listed central vacuum systems must be on a sepa­ rate circuit if the ampere rating of the equipment exceeds 50 percent of the ampere rating of the circuit [210.23(A)(2)]. ►Figure 422-11 Central Vacuums Circuit Loading 422. 15(A) A separate</li>
<li><b>Space for Conductors</b> [[422.19]]: The combined volume of the canopy of ceiling-suspended (paddle) fans and outlet box must provide sufficient space so conductors and their connecting devices are capable of being installed in accor­ dance with 314.16.</li>
<li><b>Disconnection-General</b> [[422.30]]: Each appliance must have a means to simultaneously disconnect all circuit phase conductors.</li>
<li><b>Permanently Connected</b> [[422.31]]: Appliance Disconnects {A) Appliances Rated Not Over 300 VA. Hard-wired appliances rated at not over 300 VA or ½ hp, the branch-circuit overcurrent device is permitted to serve as the disconnecting means where the switch or circuit breaker is within sight from</li>
<li><b>Disconnection of Cord-and-Plug-Connected</b> [[422.33]]: or Attachment Fitting-Connected Appliances (A) Attachment Plug or Attachment Fitting. A cord-and-plug connection can serve as the appliance disconnect. ►Figure 422-21 Appliance Disconnect Attachment Plug or Attachment Fitting</li>
<li><b>I I I I</b> [[422.33(A)]]: ˻Cl) Cl) CD O CD- Cl) CI), I :,=)*+ l--"""""""'!l!!!J!l""o--r-,1 , [ g l Copyright 2020, www.MlkeHolt.com --\ I An attachment plug and receptacle can serve as the required appliance disconnecting means. ►Figure 422-21566 I Mike Holt's Illustrated Guide to Unde</li></ul>
<!--MH_RULES_END-->
<!--NEC26_RULES_START-->
<h3>More rules from the 2026 NEC (verified against the book)</h3>
<p class="dim small">Pulled from the 2026 NEC and not already covered above.</p>
<ul><li><b>422.2</b>: Listing Required. All appliances supplied by 50 volts or higher shall be listed. 70-363. 422. [[422.2]]</li><li><b>422.10</b>: Branch Circuits. Branch circuits supplying appliances shall comply with 422.10(A) or 422.10(B). (A) Individual Branch Circuits. [[422.10]]</li><li><b>422.16</b>: Flexible Cords. (A) General. Flexible cord shall be permitted as follows: (1) To connect appliances to facilitate their frequent inter- change or to prevent the transmission of noise or vibra- tion. [[422.16]]</li><li><b>422.17</b>: Protection of Combustible Material. Each electrically heated appliance that is intended by size, weight, and service to be located in a fixed position shall be placed so as to provide protection between the appliance and adjacent combustible material. [[422.17]]</li><li><b>422.20</b>: Outlet Boxes to Be Covered. In a completed installa- tion, each outlet box shall be provided with a cover unless covered by means of a ceiling-suspended (paddle) fan canopy. [[422.20]]</li></ul>
<!--NEC26_RULES_END-->`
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
<h3>More rules from Mike Holt Vol. 1 (2026-verified)</h3>
<p class="dim small">Rules not detailed above; each 2026 NEC section button opens the page in the Code Book.</p>
<ul><li><b>Scope</b> [[450.1]]: Article 450 covers the installation requirements of all transformers. ►Figure 450-1 Article 450 covers the installation of transformers. - Copyright 2020, www.MikeHolt.com ► Figure 450-1 Ex 4: Class 2 and 3 transformers that comply with Article 725. Ex 5: Sign</li>
<li><b>Overcurrent Protection</b> [[450.3]]: (B) Overcurrent Protection for Transformers Not Over 1,000V. Transformers having a secondary voltage not exceeding 1,000V, with primary overcurrent protection only, must have the primary over­ current protective device sized in accordance with the percentages</li>
<li><b>Grounding and Bonding</b> [[450.10]]: (A) Dry-Type Transformer Enclosures. A terminal bar for equipment grounding conductors, system bonding jumpers, supply-side bonding jumpers, and grounding electrode conductors must be installed and bonded inside the transformer enclosure. ►Figure 450-4604 I Mi</li></ul>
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
  
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC is "Scope"?', c: ['410.1', '410.71', '410.50', '410.22'], w: 'Auto-generated from Mike Holt Vol. 1 (410.1).', r: '410.1' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC is "Luminaires in Clothes Closets"?', c: ['410.16', '410.100', '410.42', '410.30'], w: 'Auto-generated from Mike Holt Vol. 1 (410.16).', r: '410.16' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC is "Means of Support"?', c: ['410.36', '410.4', '410.143', '410.155'], w: 'Auto-generated from Mike Holt Vol. 1 (410.36).', r: '410.36' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC is "Cord-Connected Luminaires"?', c: ['410.62', '410.10', '410.69', '410.40'], w: 'Auto-generated from Mike Holt Vol. 1 (410.62).', r: '410.62' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC is "Temperature"?', c: ['410.115', '410.52', '410.141', '410.59'], w: 'Auto-generated from Mike Holt Vol. 1 (410.115).', r: '410.115' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC is "Clearance and Installation"?', c: ['410.116', '410.62', '410.90', '410.54'], w: 'Auto-generated from Mike Holt Vol. 1 (410.116).', r: '410.116' },
    { t: 'find', l: 'ac', q: 'Where in the 2026 NEC is "Scope"?', c: ['440.1', '440.34', '440.15', '440.64'], w: 'Auto-generated from Mike Holt Vol. 1 (440.1).', r: '440.1' },
    { t: 'find', l: 'ac', q: 'Where in the 2026 NEC is "Grounding and Bonding"?', c: ['440.9', '440.53', '440.63', '440.15'], w: 'Auto-generated from Mike Holt Vol. 1 (440.9).', r: '440.9' },
    { t: 'find', l: 'ac', q: 'Where in the 2026 NEC is "General"?', c: ['440.21', '440.10', '440.53', '440.4'], w: 'Auto-generated from Mike Holt Vol. 1 (440.21).', r: '440.21' },
    { t: 'find', l: 'ac', q: 'Where in the 2026 NEC is "Motor-Compressor{s) With or"?', c: ['440.33', '440.13', '440.21', '440.2'], w: 'Auto-generated from Mike Holt Vol. 1 (440.33).', r: '440.33' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC is "Scope"?', c: ['422.1', '422.10', '422.30', '422.13'], w: 'Auto-generated from Mike Holt Vol. 1 (422.1).', r: '422.1' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC is "GFCI Protection"?', c: ['422.5', '422.10', '422.35', '422.11'], w: 'Auto-generated from Mike Holt Vol. 1 (422.5).', r: '422.5' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC is "Overcurrent Protection"?', c: ['422.11', '422.2', '422.62', '422.60'], w: 'Auto-generated from Mike Holt Vol. 1 (422.11).', r: '422.11' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC is "Storage Water Heaters"?', c: ['422.13', '422.35', '422.17', '422.60'], w: 'Auto-generated from Mike Holt Vol. 1 (422.13).', r: '422.13' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC is "Space for Conductors"?', c: ['422.19', '422.61', '422.60', '422.1'], w: 'Auto-generated from Mike Holt Vol. 1 (422.19).', r: '422.19' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC is "Disconnection-General"?', c: ['422.30', '422.18', '422.60', '422.11'], w: 'Auto-generated from Mike Holt Vol. 1 (422.30).', r: '422.30' },
    { t: 'find', l: 'xfmr', q: 'Where in the 2026 NEC is "Scope"?', c: ['450.1', '450.4', '450.15', '450.8'], w: 'Auto-generated from Mike Holt Vol. 1 (450.1).', r: '450.1' },
    { t: 'find', l: 'xfmr', q: 'Where in the 2026 NEC is "Overcurrent Protection"?', c: ['450.3', '450.1', '450.23', '450.21'], w: 'Auto-generated from Mike Holt Vol. 1 (450.3).', r: '450.3' },
    { t: 'find', l: 'xfmr', q: 'Where in the 2026 NEC is "Grounding and Bonding"?', c: ['450.10', '450.2', '450.48', '450.27'], w: 'Auto-generated from Mike Holt Vol. 1 (450.10).', r: '450.10' },
  
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC: "Listing Requirements. All luminaires, lampholders, lighting ..."?', c: ['410.2', '410.90', '410.153', '410.1'], w: 'Auto-generated from the 2026 NEC (410.2).', r: '410.2' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC: "Reconditioned Equipment. (A) Permitted to be Installed. (Res..."?', c: ['410.3', '410.191', '410.110', '410.145'], w: 'Auto-generated from the 2026 NEC (410.3).', r: '410.3' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC: "Live Parts. Luminaires, portable luminaires, lamphold- ers, ..."?', c: ['410.4', '410.137', '410.36', '410.68'], w: 'Auto-generated from the 2026 NEC (410.4).', r: '410.4' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC: "Inspection. Luminaires shall be installed such that the conn..."?', c: ['410.5', '410.134', '410.160', '410.117'], w: 'Auto-generated from the 2026 NEC (410.5).', r: '410.5' },
    { t: 'find', l: 'lum', q: 'Where in the 2026 NEC: "Luminaires in Show Windows. Chain-supported lumin- aires use..."?', c: ['410.14', '410.1', '410.193', '410.71'], w: 'Auto-generated from the 2026 NEC (410.14).', r: '410.14' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC: "Listing Required. All appliances supplied by 50 volts or hig..."?', c: ['422.2', '422.33', '422.40', '422.44'], w: 'Auto-generated from the 2026 NEC (422.2).', r: '422.2' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC: "Branch Circuits. Branch circuits supplying appliances shall ..."?', c: ['422.10', '422.45', '422.18', '422.33'], w: 'Auto-generated from the 2026 NEC (422.10).', r: '422.10' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC: "Flexible Cords. (A) General. Flexible cord shall be permitte..."?', c: ['422.16', '422.62', '422.35', '422.47'], w: 'Auto-generated from the 2026 NEC (422.16).', r: '422.16' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC: "Protection of Combustible Material. Each electrically heated..."?', c: ['422.17', '422.11', '422.5', '422.18'], w: 'Auto-generated from the 2026 NEC (422.17).', r: '422.17' },
    { t: 'find', l: 'heat', q: 'Where in the 2026 NEC: "Outlet Boxes to Be Covered. In a completed installa- tion, e..."?', c: ['422.20', '422.31', '422.22', '422.40'], w: 'Auto-generated from the 2026 NEC (422.20).', r: '422.20' },
  ]
});
