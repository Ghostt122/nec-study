(window.MODULES ||= []).push({
  id: 'support', icon: '📏', title: 'Securing & Supporting',
  blurb: 'Every strap-spacing rule you need running pipe and cable, with the section to find it in.',
  lessons: [
    {
      id: 'words', title: '"Secured" vs. "supported" and the 3 big numbers', html: `
<p>Two different ideas show up in every .30 section:</p>
<ul>
<li><b>Securely fastened (secured)</b>: strapped or clamped so it can't move. Usually measured from a <b>box, fitting, or termination</b>: "within 3 ft of each box."</li>
<li><b>Supported</b>: held up along the run so it doesn't sag. Measured as an <b>interval</b>: "at least every 10 ft."</li>
</ul>
<p>Most of what you do comes down to three numbers:</p>
<div class="tablewrap"><table>
<tr><th>Wiring method</th><th>Within ___ of box</th><th>Every ___ along the run</th></tr>
<tr><td><b>EMT, Rigid, IMC</b></td><td>3 ft</td><td>10 ft</td></tr>
<tr><td><b>Flex (FMC), Sealtite (LFMC), AC cable, NM cable</b></td><td>12 in.</td><td>4½ ft</td></tr>
<tr><td><b>MC cable</b></td><td>12 in. (small cables)</td><td>6 ft</td></tr>
</table></div>
<div class="job"><b>On the job</b>"Strap within three of the box and every ten" is the EMT rule everyone repeats. Your journeyman might strap closer. That's fine, because the code is a minimum. Never strap farther apart than the code allows.</div>
<div class="test"><b>For the test</b>Watch the units: 3 <b>ft</b> vs. 12 <b>in.</b> Also watch the 2026 MC rule: the 12 in. from a box applies to cables with <b>four or fewer conductors, 10 AWG or smaller</b> ([[330.30(B)]]).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:330-3]]
[[fig:330-4]]
[[fig:330-7]]
[[fig:330-8]]
[[fig:330-9]]
[[fig:330-10]]
[[fig:330-11]]
[[fig:330-12]]
[[fig:330-13]]
[[fig:330-14]]
[[fig:330-15]]
[[fig:330-16]]
[[fig:330-17]]
[[fig:330-18]]
[[fig:330-19]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[330.1]]: Scope. This article covers the use, installation, and construction specifications of metal-clad cable, Type MC.</li><li><b>Definition</b> [[330.2]]: Listing Requirements. The following items shall be listed and identified: (1) Type MC cable (2) Cable ties, staples, straps, and hangers (3) Type MC cable fittings used for connecting cable to boxes, cabinets, or other equipment 70-264 Part II. Installation.</li><li><b>Uses Permitted</b> [[330.10]]: Uses Permitted. (A) General Uses. Type MC cable shall be permitted as follows: (1) For services, feeders, and branch circuits. (2) For power, lighting, control, and signal circuits. (3) Indoors or outdoors. (4) Exposed or concealed. (5) To be direct buried where identified for…</li><li><b>Uses Not Permitted</b> [[330.12]]: Uses Not Permitted. Type MC cable shall not be used under either of the following conditions: (1) Where subject to physical damage (2) Where exposed to any of the destructive corrosive condi- tions in (a) or (b), unless the metallic sheath or armor is resistant to the conditions…</li><li><b>Exposed Work</b> [[330.15]]: Exposed Work. Exposed runs of cable, except as provi- ded in 300.13(B), shall closely follow the surface of the build- ing finish or of running boards. Exposed runs shall also be permitted on the underside of joists where supported at each joist and located so as not to be…</li><li><b>In Accessible Attics or Roof Spaces</b> [[330.23]]: In Accessible Attics. The installation of Type MC cable in accessible attics or roof spaces shall also comply with 320.23.</li><li><b>Bending Radius</b> [[330.24]]: Bending Radius. Bends in Type MC cable shall be so made that the cable will not be damaged. The radius of the curve of the inner edge of any bend shall not be less than required in 330.24(A) through 330.24(C). (A) Smooth Sheath. (1) Ten times the external diameter of the…</li><li><b>Conductor Ampacities</b> [[330.80]]: Ampacity. The ampacity of Type MC cable shall be determined in accordance with 310.14 or 315.60 for 14 AWG and larger conductors and in accordance with Table 402.5 for 18 AWG and 16 AWG conductors. The installation shall not exceed the temperature ratings of terminations and…</li><li><b>Equipment Grounding Conductor</b> [[330.108]]: Equipment Grounding Conductor. Where Type MC cable is used to provide an equipment grounding conductor, it shall comply with 250.118(A) (10) and 250.122.</li><li><b>Number of Bends (360°)</b> [[352.24]]: Bends. (A) How Made. Bends shall be so made that the conduit will not be damaged and the internal diameter of the conduit will not be effectively reduced. Field bends shall be made only with identified bending equipment. The radius of the curve to the centerline of such bends shall not…. <span class="dim small">(2020 &sect;352.26 consolidated into 2026 &sect;352.24)</span></li><li><b>Number of Bends (360°)</b> [[348.24]]: Bends. (A) How Made. Bends in conduit shall be made so that the conduit is not damaged and the internal diameter of the conduit is not effectively reduced. Bends shall be permitted to be made manually without auxiliary equipment. The radius of the curve to the centerline of any bend…. <span class="dim small">(2020 &sect;348.26 consolidated into 2026 &sect;348.24)</span></li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'general', title: 'General rules for everything (300.13)', html: `
<p>[[300.13]] is the general "securing and supporting" section for all wiring methods. In the 2026 code it's 300.13; older books had this at 300.11.</p>
<ul>
<li><b>Everything gets fastened</b>: raceways, cables, boxes, cabinets, and fittings shall be securely fastened in place ([[300.13(A)]]).</li>
<li><b>Not from the ceiling grid</b>: wiring above a drop ceiling can't be supported by the ceiling grid or the ceiling's support wires. You can add <b>independent support wires</b> if they're in addition to the ceiling wires, distinguishable by color, tagging, or other means, secured at both ends, and give secure support ([[300.13(B)]]). Two exceptions: wiring tested as part of a fire-rated ceiling assembly, and branch-circuit wiring and equipment installed per the ceiling system manufacturer's instructions.</li>
<li><b>Don't hang stuff on pipe</b>: a raceway can't be used to support other raceways, cables, or non-electrical stuff, except: it's identified as a means of support, it carries Class 2/3 control cables for the same equipment, it supports boxes per 314.23 or luminaires per 410.36(E), or it carries a bonding jumper for its own circuit ([[300.13(C)]]).</li>
<li><b>Don't hang stuff on cable</b>: cables can't support other cables, raceways, or anything else ([[300.13(D)]]).</li>
<li><b>Cable ties</b> used for support must be <b>listed and identified for securement and support</b> ([[300.13(E)]]). The cheap ties in your pouch might not be.</li>
</ul>
<h3>Related rules in Article 300</h3>
<ul>
<li><b>Complete runs first</b>: install the raceway complete between boxes <b>before</b> pulling wire ([[300.20(A)]]).</li>
<li><b>No welding</b>: metal raceways can't be supported, terminated, or connected by welding to the raceway ([[300.20(B)]]).</li>
<li><b>Mechanically continuous</b>: raceways and cable armor must be continuous between boxes and secured to boxes and fittings ([[300.14]]).</li>
<li><b>Electrically continuous</b>: metal raceways must be bonded together into a continuous ground-fault path ([[300.12]]). Loose fittings break this.</li>
<li><b>Wire in tall vertical raceways</b> needs at least one support at the top (or as close to the top as practical), plus intermediate supports so no length exceeds [[Table 300.21(A)]] ([[300.21]]). Common methods: insulating wedge clamps in the end of the raceway, or boxes with insulating supports at the required intervals.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Copper conductor size</th><th>Max vertical distance between supports</th></tr>
<tr><td>18 AWG through 8 AWG</td><td>100 ft</td></tr>
<tr><td>6 AWG through 1/0 AWG</td><td>100 ft</td></tr>
<tr><td>2/0 through 4/0 AWG</td><td>80 ft</td></tr>
<tr><td>Over 4/0 through 350 kcmil</td><td>60 ft</td></tr>
<tr><td>Over 350 through 500 kcmil</td><td>50 ft</td></tr>
<tr><td>Over 500 through 750 kcmil</td><td>40 ft</td></tr>
<tr><td>Over 750 kcmil</td><td>35 ft</td></tr>
</table></div>
<div class="warn"><b>Common inspection fail</b>Pipe or MC zip-tied to the sprinkler pipe, ductwork, or ceiling wires. Get your own support: all-thread, a beam clamp, or an independent wire.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:300-50]]
[[fig:300-51]]
[[fig:300-52]]
[[fig:300-53]]
[[fig:300-1]]
[[fig:300-2]]
[[fig:300-3]]
[[fig:300-4]]
[[fig:300-5]]
[[fig:300-6]]
[[fig:300-7]]
[[fig:300-8]]
[[fig:300-9]]
[[fig:300-10]]
[[fig:300-11]]
[[fig:300-12]]
[[fig:300-61]]
[[fig:300-62]]
[[fig:300-63]]
[[fig:300-64]]
[[fig:300-65]]
[[fig:300-66]]
[[fig:300-67]]
[[fig:300-68]]
[[fig:300-69]]
[[fig:300-70]]
[[fig:300-71]]
[[fig:300-72]]
[[fig:300-73]]
[[fig:300-74]]
[[fig:300-75]]
[[fig:300-76]]
[[fig:300-77]]
[[fig:300-78]]
[[fig:300-79]]
[[fig:300-80]]
[[fig:300-81]]
[[fig:300-82]]
[[fig:300-83]]
[[fig:300-84]]
[[fig:300-85]]
[[fig:300-86]]
[[fig:300-87]]
[[fig:300-88]]
[[fig:300-89]]
[[fig:300-90]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4932]]
<!--HOLT2026_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[300.1]]: Scope. (A) Covered. This article covers general requirements for wiring methods and materials for all wiring installations not over 1000 volts ac, 1500 volts dc, nominal, unless modified by other articles in Chapter 3. (B) Not Covered. This article does not cover the following:…</li><li><b>Underground Installations</b> [[300.5]]: Conductors. (A) Single Conductors. Single conductors specified in Table 310.4(1) shall only be permitted where installed as part of a recognized wiring method specified in Chapter 3. Exception: Individual conductors shall be permitted where installed as separate overhead…</li><li><b>Ex 20000</b> [[300.5(C)]]: 300.5 (C) Conductors of Different Systems. (1) 1000 Volts ac, 1500 volts de, Nominal, or Less. (a) Insulation Voltage Rating. Conductors of ac and de circuits rated 1000 volts ac, 1500 volts de, nominal, or less shall be permitted to occupy the same equipment wiring enclosure,…</li><li><b>Copyright 2020, www.MikeHolt.com</b> [[300.9]]: Raceways Exposed to Different Temperatures. (A) Condensation. Where portions of a raceway or sleeve are known to be subjected to different temperatures, and where condensation is known to be a problem, as in cold storage areas of buildings or where passing from the interior to…</li><li><b>Securing and Supporting</b> [[300.11]]: Raceways in Wet Locations Above Grade. (A) General. Where raceways are installed in wet locations above grade, the interior of these raceways shall be considered to be a wet location. Insulated conductors and cables installed in raceways in wet locations above grade shall comply…</li><li><b>Note 1</b> [[300.22(C)]]: 300.22 Induced Currents in Ferrous Metal Enclosures or Ferrous Metal Raceways. (A) Conductors Grouped Together. Where conductors carry- ing alternating current are installed in ferrous metal enclosures or ferrous metal raceways, they shall be arranged so as to avoid heating the…</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'emt', title: 'EMT, Rigid, and IMC', html: `
<h3>EMT [[358.30]]</h3>
<ul>
<li>Installed as a complete system per 300.20.</li>
<li>Fastened within <b>3 ft</b> of each outlet box, junction box, device box, cabinet, conduit body, or other termination ([[358.30(A)]]).</li>
<li>Fastened at intervals of <b>10 ft</b> or less.</li>
<li>Exception 1: where structural members don't allow fastening within 3 ft, an <b>unbroken length</b> can be fastened within <b>5 ft</b>.</li>
<li>Exception 2: in finished buildings where securing is impracticable, unbroken lengths (no coupling) can be <b>fished</b>.</li>
<li>Horizontal runs through holes in framing (studs) at no more than 10 ft count as supported, if secured within 3 ft of terminations ([[358.30(B)]]).</li>
</ul>
<h3>Rigid (RMC) [[344.30]] and IMC [[342.30]]</h3>
<ul>
<li>Fastened within <b>3 ft</b> of each box, cabinet, conduit body, or termination. Can be increased to <b>5 ft</b> where structural members don't permit 3 ft.</li>
<li>Where approved, a service <b>mast</b> doesn't need fastening within 3 ft of the service head.</li>
<li>Supported at least every <b>10 ft</b>, or, for straight runs <b>made up with threaded couplings</b>, at the longer spacings in [[Table 344.30(B)]]:</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Trade size</th><th>Max between supports</th></tr>
<tr><td>½ – ¾</td><td>10 ft</td></tr><tr><td>1</td><td>12 ft</td></tr>
<tr><td>1¼ – 1½</td><td>14 ft</td></tr><tr><td>2 – 2½</td><td>16 ft</td></tr>
<tr><td>3 and larger</td><td>20 ft</td></tr></table></div>
<ul>
<li><b>Exposed vertical risers</b> from industrial machinery or fixed equipment: up to <b>20 ft</b> between supports, if threaded couplings are used, it's fastened at the top and bottom, and no other intermediate support is readily available.</li>
<li>Horizontal runs through openings in framing members at no more than <b>10 ft</b> count as supported, if fastened within 3 ft of terminations ([[344.30(B)]], [[342.30(B)]]).</li>
<li>Exception for RMC/IMC/EMT: unbroken lengths (no coupling) can be <b>fished</b> in finished buildings where securing is impracticable.</li>
</ul>
<div class="tip"><b>EMT vs. rigid</b>Both are "3 and 10." Only rigid/IMC gets the longer table spacing and the 20 ft riser rule, because threaded joints are stronger. EMT never gets the table.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:358-5]]
[[fig:358-6]]
[[fig:358-7]]
[[fig:358-8]]
[[fig:358-1]]
[[fig:358-2]]
[[fig:358-3]]
[[fig:358-4]]
[[fig:358-9]]
[[fig:358-10]]
[[fig:358-11]]
[[fig:358-12]]
[[fig:358-13]]
[[fig:358-14]]
[[fig:342-1]]
[[fig:342-2]]
[[fig:342-3]]
[[fig:342-4]]
[[fig:342-5]]
[[fig:342-6]]
[[fig:342-7]]
[[fig:342-8]]
[[fig:342-9]]
[[fig:342-10]]
[[fig:342-11]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4943]]
[[page2026:p2026_4944]]
[[page2026:p2026_4945]]
[[page2026:p2026_4946]]
[[page2026:p2026_4955]]
[[page2026:p2026_4956]]
<!--HOLT2026_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[358.1]]: Scope. This article covers the use, installation, and construction specifications for electrical metallic tubing (EMT) and associated fittings.</li><li><b>Uses Not Permitted</b> [[358.12]]: Uses Not Permitted. EMT shall not be used under the following conditions: (1) Where subject to severe physical damage (2) For the support of luminaires or other equipment except conduit bodies no larger than the largest trade size of the tubing.</li><li><b>Number of Conductors</b> [[358.22]]: Number of Conductors. The number of conductors shall not exceed that permitted by the percentage fill specified in Chapter 9 Table 1. Cables shall be permitted where such use is not prohibited by the respective cable articles. The number of cables shall not exceed the allowable…</li><li><b>Reaming</b> [[358.28]]: Reaming and Threading. (A) Reaming. All cut ends of EMT shall be reamed or other- wise finished to remove rough edges. (B) Threading. EMT shall not be threaded. Exception: EMT with factory threaded integral couplings complying with 358.100 shall be permitted. 360.2.</li><li><b>Copyright 2020, www.MlkeHolt.com</b> [[358.28(A)]]: 358.28 (A) Reaming. All cut ends of EMT shall be reamed or other- wise finished to remove rough edges. (B) Threading. EMT shall not be threaded. Exception: EMT with factory threaded integral couplings complying with 358.100 shall be permitted. 360.2.</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'pvc', title: 'PVC and ENT', html: `
<h3>PVC [[352.30]]</h3>
<ul>
<li>Fastened within <b>3 ft</b> of each box, conduit body, or termination.</li>
<li>Supported per [[Table 352.30(B)]]. Spacing depends on size because plastic sags:</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Trade size</th><th>Max between supports</th></tr>
<tr><td>½ – 1</td><td>3 ft</td></tr><tr><td>1¼ – 2</td><td>5 ft</td></tr>
<tr><td>2½ – 3</td><td>6 ft</td></tr><tr><td>3½ – 5</td><td>7 ft</td></tr><tr><td>6</td><td>8 ft</td></tr></table></div>
<ul>
<li>PVC listed for other securing or support spacing may be installed per its listing ([[352.30]]).</li>
<li>Horizontal runs through holes in framing count as supported if the holes are no farther apart than the table spacing and the pipe is fastened within 3 ft of terminations ([[352.30(B)]]).</li>
<li>PVC must be fastened so it <b>can move</b> with thermal expansion and contraction. Straps hold it in line but let it slide.</li>
<li><b>Expansion fittings</b> are required where the length change in a straight run between fixed points is expected to be <b>¼ in. or more</b>, using [[Table 352.44]] ([[352.44]]). Long outdoor runs in Texas sun grow a lot.</li>
<li>Joints: made by an approved method (PVC cement) ([[352.48]]). Cut ends trimmed inside and out ([[352.28]]).</li>
</ul>
<h3>ENT ("smurf tube") [[362.30]]</h3>
<ul>
<li>Fastened at intervals of <b>3 ft</b> or less, and within <b>3 ft</b> of each box or fitting where it terminates.</li>
<li>Exceptions: up to 6 ft unsecured from a luminaire connection, or within an accessible ceiling from the last support to a luminaire or equipment, and fished in finished buildings.</li>
</ul>
<div class="job"><b>On the job</b>PVC underground: glue every joint, and protect where it comes out of the ground. Outdoors above ground: plan expansion fittings and use straps that let the pipe slide.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:352-1]]
[[fig:352-2]]
[[fig:352-3]]
[[fig:352-5]]
[[fig:352-6]]
[[fig:352-4]]
[[fig:352-7]]
[[fig:352-8]]
[[fig:352-9]]
[[fig:352-10]]
[[fig:352-11]]
[[fig:352-12]]
[[fig:352-13]]
[[fig:352-14]]
[[fig:352-15]]
[[fig:352-16]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4951]]
[[page2026:p2026_4952]]
[[page2026:p2026_4957]]
<!--HOLT2026_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[352.1]]: Scope. This article covers the use, installation, and construction specifications for rigid polyvinyl chloride conduit (PVG) and associated fittings.</li><li><b>Definition</b> [[352.2]]: Listing Requirements. PVC conduit, factory elbows, and associated fittings shall be listed.</li><li><b>Uses Not Permitted</b> [[352.12]]: Uses Not Permitted. PVC conduit shall not be used under the conditions specified in 352.12(A) through 352.12(E). (A) Hazardous (Classified) Locations. In any hazardous (clas- sified) location, except as permitted by other articles of this code. (B) Support of Luminaires. For the…</li><li><b>Trade Size</b> [[352.20]]: Size. (A) Minimum. PVG conduit smaller than metric designator 16 (trade size %) shall not be used. (B) Maximum. PVC conduit larger than metric designator 155 (trade size 6) shall not be used. Exception: Listed PVC conduit exceeding metric designator 155 (trade size 6) shall be…</li><li><b>Number of Conductors</b> [[352.22]]: Number of Conductors. The number of conductors shall not exceed that permitted by the percentage fill specified in Chapter 9 Table 1. Cables shall be permitted where such use is not prohibited by the respective cable articles. The number of cables shall not exceed the allowable…</li><li><b>Bends</b> [[352.24]]: Bends. (A) How Made. Bends shall be so made that the conduit will not be damaged and the internal diameter of the conduit will not be effectively reduced. Field bends shall be made only with identified bending equipment. The radius of the curve to the centerline of such bends…</li><li><b>Bushings</b> [[352.46]]: Bushings. Where a conduit enters a box, fitting, or other enclosure, a bushing or adapter shall be provided to protect the wire from abrasion unless the box, fitting, or enclo- sure design provides equivalent protection. Informational Note: See 300.6(G) for the protection of…</li><li><b>Equipment Grounding Conductor</b> [[352.60]]: Equipment Grounding Conductor. to which the branch-circuit equipment grounding conductors are connected. 215.7 Ungrounded Conductors Tapped from Grounded Systems. Two-wire de circuits and ac circuits of two or more ungrounded conductors shall be permitted to be tapped from the ungrounded conductors of…. <span class="dim small">(verified by title)</span></li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'flex', title: 'Flex (FMC), Sealtite (LFMC), and LFNC', html: `
<h3>FMC [[348.30]] and LFMC [[350.30]] (same rules)</h3>
<ul>
<li>Fastened within <b>12 in.</b> of each box, cabinet, conduit body, or termination.</li>
<li>Supported and secured at intervals of no more than <b>4½ ft</b>.</li>
<li>Cable ties, if used, must be listed and identified for securement and support.</li>
<li>Exceptions:
  <ul>
  <li>Fished in finished buildings where support is impracticable.</li>
  <li>Where <b>flexibility is needed</b> (motors, vibration), the length from the last fastening can be up to: <b>3 ft</b> for trade size ½–1¼, <b>4 ft</b> for 1½–2, <b>5 ft</b> for 2½ and up.</li>
  <li>Up to <b>6 ft</b> from a luminaire terminal connection for tap conductors to luminaires (fixture whips).</li>
  <li>Up to <b>6 ft</b> from the last fastening within an <b>accessible ceiling</b> to a luminaire or equipment.</li>
  </ul></li>
<li>For these exceptions, listed flex fittings count as a means of securement and support.</li>
</ul>
<h3>LFNC (liquidtight nonmetallic) [[356.30]]</h3>
<ul><li>Over 6 ft long: secured at least every <b>3 ft</b> and within <b>12 in.</b> on each side of every box or fitting. Up to 3 ft unsecured at terminals where flexibility is needed, and up to 6 ft to luminaires.</li></ul>
<div class="job"><b>On the job</b>A <b>fixture whip</b> (pre-made flex or MC to a lay-in light) can be up to 6 ft and doesn't need to be strapped to the grid, which you can't do anyway. Over 6 ft, it needs support.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:348-1]]
[[fig:348-2]]
[[fig:348-3]]
[[fig:350-1]]
[[fig:350-2]]
[[fig:348-4]]
[[fig:348-5]]
[[fig:348-6]]
[[fig:348-7]]
[[fig:348-8]]
[[fig:348-9]]
[[fig:348-10]]
[[fig:350-3]]
[[fig:350-4]]
[[fig:350-5]]
[[fig:350-6]]
[[fig:350-7]]
[[fig:350-8]]
[[fig:350-9]]
[[fig:350-11]]
[[fig:350-12]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4947]]
[[page2026:p2026_4948]]
[[page2026:p2026_4949]]
[[page2026:p2026_4950]]
[[page2026:p2026_4953]]
[[page2026:p2026_4954]]
<!--HOLT2026_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[348.1]]: Scope. This article covers the use, installation, and construction specifications for flexible metal conduit (FMC) and associated fittings.</li><li><b>Definition</b> [[348.2]]: Listing Requirements. FMC and associated fittings shall be listed.</li><li><b>Uses Not Permitted</b> [[348.12]]: Uses Not Permitted. FMC shall not be used in the following: (1) Inwet locations (2) In hoistways, other than as permitted in 620.21 (A) (1) (3) Instorage battery rooms (4) Inany hazardous (classified) location except as permitted by other articles in this code Where exposed to…</li><li><b>Trade Size</b> [[348.20]]: Size. (A) Minimum. FMC less than metric designator 16 (trade size %) shall not be used unless permitted in 348.20(A) (1) through 348.20(A) (5) for metric designator 12 (trade size %). For enclosing the leads of motors as permitted in qd) 430.245(B) (2) In lengths not in excess…</li><li><b>Number of Conductors</b> [[348.22]]: Maximum Number of Insulated Conductors in Metric Designator 12 (Trade Size %) Flexible Metal Conduit (FMC)” ‘Types RFH-2, SF-2 ‘Types TF, XHHW,TW Fittings Fittings Fittings Fittings Inside Outside Inside Outside Size (AWG) Conduit Conduit Conduit Conduit 18 2 3 3 5 16 1 2 3 4 14…</li><li><b>Bends</b> [[348.24]]: Bends. (A) How Made. Bends in conduit shall be made so that the conduit is not damaged and the internal diameter of the conduit is not effectively reduced. Bends shall be permitted to be made manually without auxiliary equipment. The radius of the curve to the centerline of any…</li><li><b>Trimming</b> [[348.28]]: Trimming. All cut ends shall be trimmed or otherwise finished to remove rough edges, except where fittings that thread into the convolutions are used.</li><li><b>Copyright 2020, www.MikeHolt.com</b> [[348.60]]: Grounding and Bonding. (A) Fixed Installation. FMC shall be permitted to be used as an equipment grounding conductor when installed in accord- ance with 250.118(A) (5) where flexibility is not required after installation. (B) Flexible Installation. An equipment grounding…</li><li>[[348.30(A)]]: 348.30 (A) Securely Fastened. FMC shall be securely fastened in place within 300 mm (12 in.) of each box, cabinet, conduit body, or other conduit termination and shall be supported and secured at intervals not to exceed 1.4 m (4% ft). Where used, cable ties shall be listed and…</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'framing', title: 'Through framing & protection from damage (300.6)', html: `
<p>Whenever you run through wood or steel, the code protects the <b>cable or raceway from screws and drywall nails</b>. These rules are in <b>300.6</b> in the 2026 NEC (they were 300.4 in older editions).</p>
<h3>Through wood members ([[300.6(A)]])</h3>
<ul>
<li><b>Bored holes</b>: the <b>edge of the hole</b> must be at least <b>1¼ in.</b> from the edge of the stud, joist, or rafter.</li>
<li>If you can't keep 1¼ in., install a <b>steel plate or bushing at least 1/16 in. (0.0625 in.) thick</b> that covers the wiring area.</li>
<li><b>Notches in wood</b>: allowed if they don't weaken the building, but the cable/raceway <b>must be covered by a steel plate at least 1/16 in. thick</b> installed before the finish.</li>
<li><b>Exception for pipe</b>: steel plates aren't required for RMC, IMC, rigid PVC, RTRC, or EMT. Those are stiff enough on their own.</li>
<li>A <b>listed thinner plate</b> that gives equal or better protection is permitted.</li>
</ul>
<h3>Through metal framing ([[300.6(B)]])</h3>
<ul>
<li><b>NM cable or ENT</b> passing through holes or slots in metal studs: must be protected by <b>listed bushings or grommets</b> that cover all the metal edges. Grommets stay in place per 334.17.</li>
<li>Where nails or screws could penetrate: steel sleeve, plate, or clip <b>at least 1/16 in. thick</b>.</li>
</ul>
<h3>Parallel to framing or furring strips ([[300.6(D)]])</h3>
<ul>
<li>The nearest outside surface of the cable or raceway must be at least <b>1¼ in.</b> from the nearest edge of the framing member. (Same 1¼ in. as bored holes.)</li>
<li>If less than 1¼ in., install a steel plate, sleeve, or equivalent at least <b>1/16 in. thick</b>, OR fish the cable where support is impracticable.</li>
<li><b>Exception for pipe</b>: RMC, IMC, rigid PVC, EMT don't need the plate.</li>
</ul>
<h3>Under roof decking ([[300.6(E)]])</h3>
<ul>
<li>Cables and raceways installed under a metal-corrugated sheet roof decking must be installed and supported so the nearest outside surface is at least <b>1½ in.</b> from the nearest surface of the roof decking.</li>
<li>Does NOT apply to RMC or IMC.</li>
</ul>
<h3>NM 334.17, AC 320.17, MC 330.17</h3>
<p>Each cable article has its own one-line "<b>Through or Parallel to Framing Members</b>" section that just points back to 300.6. The rules are the same for all three: <b>1¼ in. edge, 1/16 in. plate backup</b>.</p>
<div class="job"><b>On the job</b>Drilling 2×4 walls? Center the hole (3½-inch stud, hole centered at 1¾ = plenty of edge room). Drilling 2×4 joists with a 1-inch hole near the face? You need a <b>nail plate</b>.</div>
<div class="test"><b>Easy mix-ups</b><br>• 1¼ in. is the <b>edge distance</b>. 1/16 in. is the <b>steel plate thickness</b>.<br>• 1½ in. is the <b>roof decking</b> number. Don't confuse it with the 1¼ in. edge.<br>• The rule is <b>300.6</b> in 2026, not 300.4.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:300-15]]
[[fig:300-16]]
[[fig:300-17]]
[[fig:300-18]]
[[fig:300-19]]
[[fig:300-20]]
[[fig:300-21]]
[[fig:300-22]]
[[fig:300-13]]
[[fig:300-14]]
[[fig:300-23]]
[[fig:300-24]]
[[fig:300-25]]
[[fig:300-26]]
[[fig:300-27]]
[[fig:300-28]]
[[fig:300-29]]
[[fig:300-30]]
[[fig:300-31]]
[[fig:300-32]]
[[fig:300-91]]
[[fig:300-92]]
[[fig:300-93]]
[[fig:300-94]]
[[fig:300-95]]
[[fig:300-96]]
[[fig:300-97]]
[[fig:300-98]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4932]]
<!--HOLT2026_END-->`
    },
    {
      id: 'attics', title: 'Accessible attics ([[320.23]] applies to AC, MC, NM)',
      html: `
<p>Articles 320 (AC), 330 (MC), and 334 (NM) all point to <b>320.23</b> for attic rules. Same three cables, one rule.</p>
<h3>Across the top of framing members</h3>
<ul>
<li>Where cable runs <b>across the top of joists</b>, or across the face of rafters or studs within <b>7 ft of the floor</b>, protect it with <b>guard strips at least as tall as the cable</b>.</li>
<li>If the attic is <b>not accessible</b> by permanent stairs or ladders, guard strips are only required within <b>6 ft of the scuttle hole</b> or attic entrance.</li>
</ul>
<h3>Parallel to framing members</h3>
<ul>
<li>Run alongside the side of rafters, studs, or joists: <b>no guard strips or running boards needed</b>.</li>
<li>Must still comply with [[300.6(D)]] — keep 1¼ in. from the nearest edge or add a steel plate.</li>
</ul>
<div class="job"><b>On the job</b>Pulled-down ladder, dropped NM across the joists? You either need boards guarding the cable or you need to run it along the <b>sides</b> of the joists with the 1¼ in. clearance.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:320-5]]
[[fig:320-6]]
[[fig:320-7]]
[[fig:330-5]]
[[fig:330-6]]
[[fig:334-14]]
[[fig:334-15]]
[[fig:334-16]]
[[fig:300-33]]
[[fig:300-34]]
[[fig:300-35]]
[[fig:300-36]]
[[fig:300-37]]
[[fig:300-38]]
[[fig:300-39]]
[[fig:300-40]]
[[fig:300-41]]
[[fig:300-42]]
[[fig:300-43]]
[[fig:300-44]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4939]]
[[page2026:p2026_4940]]
<!--HOLT2026_END-->`
    },
    {
      id: 'nmexposed', title: 'NM exposed, floor, basement ([[334.15]])', html: `
<p>Exposed NM has its own rules in <b>334.15</b>.</p>
<h3>Follow the surface</h3>
<ul>
<li><b>Closely follow</b> the surface of the building finish or running boards.</li>
</ul>
<h3>Protection from physical damage ([[334.15(B)]])</h3>
<ul>
<li>Where subject to damage, protect with <b>RMC, IMC, EMT, Schedule 80 PVC</b>, RTRC marked <b>-XW</b>, or other approved means.</li>
<li><b>Passing through a floor</b>: the cable must be enclosed in one of those raceways, extending at least <b>6 in. above the floor</b>.</li>
<li><b>Abrasion</b>: a bushing or adapter at the point the cable enters and leaves the raceway.</li>
</ul>
<h3>Unfinished basements and crawl spaces ([[334.15(C)]])</h3>
<ul>
<li>Cable at angles with joists (perpendicular): secured to the lower edges of the joists directly, <b>only if it's at least two 6 AWG or three 8 AWG conductors</b>. Smaller cables must go through bored holes in joists or on running boards.</li>
<li>NM on the wall of an unfinished basement: install in a listed conduit or tubing, or protect per 300.6.</li>
<li>The <b>cable sheath</b> must extend <b>at least ¼ in. into the outlet, device, or junction box</b> through the conduit.</li>
<li>The cable must be secured within <b>12 in.</b> of where it enters the conduit.</li>
<li>Metal conduit, tubing, and metal outlet boxes used this way must be connected to an EGC per [[250.86]] and [[250.148]].</li>
</ul>
<div class="warn"><b>Watch out</b>12-2 NM on the bottom of an unfinished basement joist, perpendicular to the joists, is <b>not allowed</b>. 12-2 isn't "two 6 or three 8." Drill the joists or add a running board.</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:334-8]]
[[fig:334-9]]
[[fig:334-11]]
[[fig:334-12]]
[[fig:334-13]]
[[fig:334-17]]
[[fig:334-3]]
[[fig:334-4]]
[[fig:334-5]]
[[fig:334-6]]
[[fig:334-7]]
[[fig:334-18]]
[[fig:334-19]]
[[fig:334-20]]
[[fig:334-21]]
[[fig:334-22]]
[[fig:334-23]]
[[fig:334-24]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4940]]
[[page2026:p2026_4941]]
<!--HOLT2026_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>O Uses Permitted</b> [[334.1]]: Scope. This article covers the use, installation, and construction specifications of nonmetallic-sheathed cable.</li><li><b>Definition</b> [[334.2]]: Listing Requirements. The following items shall be listed and identified: (1) Type NM and Type NMC cables (2) Cable ties, staples, straps, and hangers 334.12 (3) Type NM and Type NMC cable fittings used for connect- ing cables to boxes, cabinets, or other equipment Part II.…</li><li><b>Uses Not Permitted</b> [[334.12]]: Uses Not Permitted. Types NM and NMC cables shall not be permitted as follows: (1) In any dwelling or structure not specifically permitted in 334.10(1), 334.10(2), 334.10(3), and 334.10(5) (2) Exposed within a dropped or suspended ceiling cavity in other than one- and two-family…</li><li><b>Inner Edge</b> [[334.24]]: Bending Radius. Bends in Types NM and NMC cable shall be so made that the cable will not be damaged. The radius of the curve of the inner edge of any bend during or after installation shall not be less than five times the diameter of the cable. For flat cables, the minor…</li><li><b>Conductor Ampacity</b> [[334.80]]: Ampacity. (A) General. The ampacity of Types NM and NMC cable shall be determined in accordance with 310.14. The ampacity shall not exceed that of a 60°C (140°F) rated conductor. The 90°C (194°F) rating shall be permitted to be used for ampacity adjustment and correction…</li><li><b>Equipment Grounding Conductor</b> [[334.108]]: Equipment Grounding Conductor. In addition to the insulated conductors, the cable shall have an_ insulated, covered, or bare equipment grounding conductor.</li><li>[[334.30(A)]]: 334.30 (A) Horizontal Runs Through Holes and Notches. In other than vertical runs, cables installed in accordance with 300.6 shall be considered to be supported and secured where such support does not exceed 1.4 m (4% ft) intervals and the nonmetallic-sheathed cable is securely…</li><li><b>Listing Requirements</b> [[334.6]]: Listing Requirements. for both information technology equip- ment and communications equipment contained within a modular data center. Informational Note No. 4: Modular data centers are sometimes referred to as containerized data centers. Informational Note No. 5: Equipment enclosures housing only…. <span class="dim small">(verified by title)</span></li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'cable', title: 'MC, AC, NM, and tray cable', html: `
<h3>MC cable [[330.30]]</h3>
<ul>
<li>Supported and secured by listed cable ties identified for securement, listed staples/straps/hangers/cable cleats, or other approved means. MC connectors count as support.</li>
<li><b>Secured at least every 6 ft</b>, and <b>supported at least every 6 ft</b>.</li>
<li>Cables with <b>four or fewer conductors, 10 AWG or smaller</b> must be secured within <b>12 in.</b> of every box, cabinet, fitting, or termination.</li>
<li>Vertical runs of listed cables with conductors 250 kcmil and larger: secured at intervals up to 10 ft.</li>
<li>Horizontal runs through framing members at 6 ft or less count as supported and secured.</li>
<li>Unsupported/unsecured is allowed when: fished in finished buildings; <b>up to 6 ft</b> from the last support to a luminaire or equipment within an accessible ceiling; or interlocked-armor MC <b>up to 3 ft</b> where flexibility is needed (vibration, movement).</li>
</ul>
<h3>AC cable (BX) [[320.30]]</h3>
<ul>
<li>Secured within <b>12 in.</b> of every box or fitting and at intervals of <b>4½ ft</b> or less, and supported every 4½ ft.</li>
<li>Unsupported allowed: fished; <b>2 ft</b> or less at terminals where flexibility is needed; up to <b>6 ft</b> to a luminaire or equipment in an accessible ceiling.</li>
</ul>
<h3>NM cable (Romex) [[334.30]]</h3>
<ul>
<li>Secured every <b>4½ ft</b> and within <b>12 in.</b> of every cable entry into a box.</li>
<li>The cable length between the box entry and the closest support can't exceed <b>18 in.</b></li>
<li>Flat cables are not stapled on edge.</li>
<li>Where NM is protected from damage by a raceway, it doesn't have to be secured inside the raceway.</li>
<li>Unsupported allowed: fished; or up to <b>4½ ft</b> from the last support to a luminaire or equipment in an accessible ceiling, but only in one-, two-, or multifamily dwellings.</li>
</ul>
<h3>Tray cable (TC) [[336.30]]</h3>
<ul><li>Supported and secured by listed cable ties, listed staples, cable cleats, straps, hangers, or similar fittings. TC fittings and connectors count as support. <b>No fixed distance interval</b> in 336.30 — it relies on the design and the cable tray rules in [[392.30]] or [[392.30(A)]].</li></ul>
<h3>MI cable [[332.30]]</h3>
<ul><li>Supported and secured at intervals not exceeding <b>6 ft</b>.</li></ul>
<h3>Wireways, gutters, and cable tray</h3>
<ul>
<li><b>Metal wireway</b>: horizontal at each end and every <b>5 ft</b> (or each end/joint for sections longer than 5 ft, never more than <b>10 ft</b> apart). Vertical every <b>15 ft</b>, with no more than one joint between supports ([[376.30]]).</li>
<li><b>Sheet metal auxiliary gutters</b>: supported and secured every <b>5 ft</b> along the whole length ([[366.30(A)]]).</li>
<li><b>Nonmetallic auxiliary gutters</b>: every <b>3 ft</b> AND at each end or joint. Between supports can never exceed <b>10 ft</b> ([[366.30(B)]]).</li>
<li><b>Cable tray</b>: supported at intervals per the <b>installation instructions</b>. Cables in other than horizontal runs are fastened to the tray's cross members ([[392.30]]).</li>
<li>In industrial facilities with qualified maintenance, a cable tray system designed for the load may support raceways, cables, boxes, and conduit bodies. A raceway ending at the tray is fastened with a listed tray clamp or adapter ([[392.18]]).</li>
</ul>
<div class="test"><b>Easy mix-up</b>MC = 6 ft. AC and NM = 4½ ft. All three: 12 in. from boxes (for MC, only small cables).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:320-1]]
[[fig:320-2]]
[[fig:330-1]]
[[fig:330-2]]
[[fig:334-1]]
[[fig:334-2]]
[[fig:392-1]]
[[fig:392-2]]
[[fig:392-3]]
[[fig:392-4]]
[[fig:392-5]]
[[fig:392-6]]
[[fig:392-7]]
[[fig:392-8]]
[[fig:392-9]]
[[fig:392-10]]
[[fig:392-11]]
[[fig:392-12]]
<!--HOLT_FIGS_END-->
<!--HOLT2026_START-->
<h3>2026 Edition Reference</h3>
<p class="dim small">Pages photographed from Mike Holt's Understanding the 2026 NEC Vol. 1. Current section numbering.</p>
[[page2026:p2026_4939]]
[[page2026:p2026_4940]]
[[page2026:p2026_4941]]
[[page2026:p2026_4958]]
<!--HOLT2026_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>O Uses Permitted</b> [[392.1]]: Scope. This article covers cable tray systems, including ladder, ventilated trough, ventilated channel, solid bottom, and other similar structures. Informational Note: See ANSI/NEMA. BI-50015-2024 (NEMA. VE-1), Metal Cable Tray Systems, NECA/NEMA 105-2015, Standard for…</li><li><b>Cable and Conductor Installation</b> [[392.20]]: Cable and Conductor Installation. (A) Multiconductor Cables Operating at 1000 Volts ac, 1500 Volts dc, Nominal, or Less. Multiconductor cables operat- ing at 1000 volts ac, 1500 volts de, nominal, or less shall be permitted in the same tr: (B) Cables Operating at Over 1000 Volts…</li><li><b>Copyright 2020, www.MikeHolt.com</b> [[392.56]]: Cable Splices and Type MV Cable Joints. Cable splices and Type MV cable joints made and insulated by approved methods shall be permitted to be located within a cable tray, provided they are accessible. Splices and Type MV cable joints shall be permitted to project above the side…</li><li>[[334.30(A)]]: 334.30 (A) Horizontal Runs Through Holes and Notches. In other than vertical runs, cables installed in accordance with 300.6 shall be considered to be supported and secured where such support does not exceed 1.4 m (4% ft) intervals and the nonmetallic-sheathed cable is securely…</li><li><b>Listing Requirements</b> [[334.6]]: Listing Requirements. for both information technology equip- ment and communications equipment contained within a modular data center. Informational Note No. 4: Modular data centers are sometimes referred to as containerized data centers. Informational Note No. 5: Equipment enclosures housing only…. <span class="dim small">(verified by title)</span></li><li><b>Expansion Splice Plates</b> [[392.44]]: Expansion Splice Plates. Expansion splice plates for cable trays shall be provided where necessary to compensate for thermal expansion and contraction.</li><li><b>Bushed Conduit and Tubing</b> [[392.46]]: Table 392.22(B)(1) Allowable Cable Fill Area for Single-Conductor Cables in Ladder, Ventilated Trough, or Wire Mesh Cable Trays for Cables Rated 2000 Volts or Less Maximum Allowable Fill Area for Single-Conductor Cables in Ladder, Ventilated Trough, or Wire Mesh Cable Trays….</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'boxes', title: 'Supporting boxes (314.23)', html: `
<ul>
<li><b>Surface mounting</b>: rigidly and securely fastened. If the surface isn't solid enough, add support ([[314.23(A)]]).</li>
<li><b>Structural mounting</b>: to a stud, joist, or from grade, either directly or with a metal, polymeric, or wood brace ([[314.23(B)]]). Nails and screws through the inside of a box must be within ¼ in. of the back or ends. Metal braces must be at least 0.020 in. thick; wood braces at least 1 × 2 in.</li>
<li><b>Finished surfaces</b>: old-work boxes use clamps, anchors, or fittings identified for the job ([[314.23(C)]]).</li>
<li><b>Suspended ceilings</b>: boxes 100 in³ or less can be fastened to the ceiling <b>framing members</b> (with clips identified for it) or to <b>support wires</b> per 300.13(B) that are taut and fastened at both ends ([[314.23(D)]]).</li>
<li><b>Raceway-supported boxes, no devices</b> (junction boxes only): 100 in³ or less, threaded entries or hubs, and <b>two or more conduits</b> threaded wrenchtight. Each conduit secured within <b>3 ft</b>, or within <b>18 in.</b> if all entries are on the same side ([[314.23(E)]]).</li>
<li><b>Raceway-supported boxes with devices or luminaires</b>: same, but each conduit secured within <b>18 in.</b> ([[314.23(F)]]).</li>
<li>A <b>single</b> raceway (IMC, RMC, PVC, RTRC, or EMT) can support only the small items in the 314.23(E) exception: a conduit body no bigger than the largest conduit, an FS or FD single-gang box, or an explosionproof box.</li>
<li><b>Luminaire on a pipe</b>: an unbroken length of RMC or IMC can support a luminaire box only if it's fastened within 3 ft of the box, the luminaire is at least 8 ft above grade or standing area (where unqualified people can reach), it's threaded wrenchtight, and the weight on any single conduit is no more than 20 lb, plus the other conditions in [[314.23(F)]] Exception No. 2.</li>
<li><b>Pendant boxes on conduit stems</b>: RMC or IMC stems. Stems longer than <b>18 in.</b> connect to the wiring system with listed swivel hangers ([[314.23(H)]]).</li>
<li>Boxes embedded in concrete or masonry must be identified as suitably protected from corrosion and securely embedded ([[314.23(G)]]).</li>
</ul>
<div class="job"><b>On the job</b>A 4" square box hung in the middle of a pipe run with nothing holding the box is not OK. Support the box itself (a box hanger, strut, or rod) unless it meets 314.23(E) or (F).</div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:314-30]]
[[fig:314-31]]
[[fig:314-32]]
[[fig:314-33]]
[[fig:314-34]]
[[fig:314-1]]
[[fig:314-2]]
[[fig:314-3]]
[[fig:314-4]]
[[fig:314-5]]
[[fig:314-6]]
[[fig:314-7]]
[[fig:314-8]]
[[fig:314-9]]
[[fig:314-10]]
[[fig:314-11]]
[[fig:314-12]]
[[fig:314-13]]
[[fig:314-14]]
[[fig:314-15]]
[[fig:314-16]]
[[fig:314-17]]
[[fig:314-18]]
[[fig:314-19]]
[[fig:314-20]]
[[fig:314-21]]
[[fig:314-22]]
[[fig:314-23]]
[[fig:314-24]]
[[fig:314-25]]
[[fig:314-26]]
[[fig:314-27]]
[[fig:314-28]]
[[fig:314-29]]
[[fig:314-35]]
[[fig:314-36]]
[[fig:314-37]]
[[fig:314-38]]
[[fig:314-39]]
[[fig:314-40]]
[[fig:314-41]]
[[fig:314-42]]
[[fig:314-43]]
[[fig:314-44]]
[[fig:314-45]]
[[fig:314-46]]
[[fig:314-47]]
<!--HOLT_FIGS_END-->
<!--MH_RULES_START-->
<h3>More 2026 NEC rules (verified from the book, with Mike Holt labels)</h3>
<p class="dim small">Every rule below is the actual 2026 NEC text (verified against the book file). The code section button opens that page of your 2026 NEC.</p>
<ul><li><b>Scope</b> [[314.1]]: Scope. This article covers the installation and use of all boxes and conduit bodies used as outlet, device, junction, or pull boxes, depending on their use, and handhole enclosures. Cast metal, sheet metal, nonmetallic, and other boxes such as FS, FD, and larger boxes are not…</li><li><b>Ex 1</b> [[314.3]]: Reconditioned Equipment. (A) Permitted to be Installed. (Reserved) (B) Not Permitted to be Installed. The installation of the following reconditioned equipment shall not be permitted: (1) Outlet boxes (2) Device boxes (3) Pull boxes (4) Junction boxes (5) ‘Conduit bodies (6)…</li><li><b>Metal Boxes</b> [[314.4]]: Round Boxes. Round boxes shall not be used where conduits or connectors requiring the use of locknuts or bush- ings are to be connected to the side of the box.</li><li><b>Damp or Wet Locations</b> [[314.15]]: Damp or Wet Locations. (A) Prevent Moisture. In damp or wet locations, boxes, conduit bodies, outlet box hoods, and fittings shall be placed or equipped to prevent moisture from entering or accumulat- ing within the boxes, conduit bodies, or fittings. (B) Listed. Boxes, conduit…</li><li><b>Sizing Outlet Boxes</b> [[314.16]]: Number of Conductors in Outlet, Device, and Junction Boxes, and Conduit Bodies. Boxes and conduit bodies shall be of an approved size to provide free space for all enclosed conductors. In no case shall the volume of the box, as calcula- ted in 314.16(A), be less than the fill…</li><li><b>Covers and Canopies</b> [[314.25]]: Covers and Canopies. In completed installations, each box shall have a cover, faceplate, lampholder, or luminaire canopy, except where the installation complies with 410.24(B). Conduit body enclosures shall be installed with a cover, amp- holder, or device. Screws used for the…</li><li><b>Outlet Box Requirements</b> [[314.27]]: Outlet Boxes. (A) Boxes at Luminaire or Lampholder Outlets. Outlet boxes or fittings designed for the support of luminaires and lamp- holders, and installed as required by 314.23, shall be permitted to support a luminaire or lampholder. (1) Vertical Surface Outlets. Boxes used…</li><li><b>Copyright 2020, www.MikeHolt.com</b> [[314.27(C)]]: 314.27 Outlet Boxes. (A) Boxes at Luminaire or Lampholder Outlets. Outlet boxes or fittings designed for the support of luminaires and lamp- holders, and installed as required by 314.23, shall be permitted to support a luminaire or lampholder. (1) Vertical Surface Outlets. Boxes…</li><li><b>Sizing Pull and Junction Boxes</b> [[314.28]]: Pull and Junction Boxes and Conduit Bodies. Boxes and conduit bodies used as pull or junction boxes shall comply with 314.28(A) through 314.28(E). Exception: Terminal housings supplied with motors shall comply with the provisions of 430.12. (A) Minimum Size. For raceways…</li><li><b>Handhole Enclosures</b> [[314.30]]: Handhole Enclosures. Handhole enclosures shall be designed and installed to withstand all loads likely to be imposed on them and be identified for use in underground systems. Informational Note: See ANSI/SCTE 77-2017, Specification for Underground Enclosure Integrity, for…</li></ul>
<!--MH_RULES_END-->`
    },
    {
      id: 'cheat', title: 'Cheat sheet: all the numbers',
      html: `
<div class="tablewrap"><table>
<tr><th>Method</th><th>From box</th><th>Interval</th><th>Section</th></tr>
<tr><td>EMT</td><td>3 ft (5 ft exc.)</td><td>10 ft</td><td>[[358.30]]</td></tr>
<tr><td>RMC</td><td>3 ft (5 ft)</td><td>10 ft / Table</td><td>[[344.30]]</td></tr>
<tr><td>IMC</td><td>3 ft (5 ft)</td><td>10 ft / Table</td><td>[[342.30]]</td></tr>
<tr><td>PVC</td><td>3 ft</td><td>3–8 ft by size</td><td>[[352.30]]</td></tr>
<tr><td>ENT</td><td>3 ft</td><td>3 ft</td><td>[[362.30]]</td></tr>
<tr><td>FMC</td><td>12 in.</td><td>4½ ft</td><td>[[348.30]]</td></tr>
<tr><td>LFMC</td><td>12 in.</td><td>4½ ft</td><td>[[350.30]]</td></tr>
<tr><td>LFNC</td><td>12 in.</td><td>3 ft</td><td>[[356.30]]</td></tr>
<tr><td>AC</td><td>12 in.</td><td>4½ ft</td><td>[[320.30]]</td></tr>
<tr><td>MC</td><td>12 in. (≤4 cond., ≤10 AWG)</td><td>6 ft</td><td>[[330.30]]</td></tr>
<tr><td>NM</td><td>12 in.</td><td>4½ ft</td><td>[[334.30]]</td></tr>
<tr><td>MI</td><td>-</td><td>6 ft</td><td>[[332.30]]</td></tr>
<tr><td>Metal wireway (horiz.)</td><td>each end</td><td>5 ft (10 ft max)</td><td>[[376.30(A)]]</td></tr>
<tr><td>Metal wireway (vert.)</td><td>-</td><td>15 ft, max 1 joint between</td><td>[[376.30(B)]]</td></tr>
<tr><td>Sheet metal auxiliary gutter</td><td>-</td><td>5 ft</td><td>[[366.30(A)]]</td></tr>
<tr><td>Nonmetallic auxiliary gutter</td><td>each end/joint</td><td>3 ft (10 ft max)</td><td>[[366.30(B)]]</td></tr>
<tr><td>Cable tray</td><td>-</td><td>per installation instructions</td><td>[[392.30(A)]]</td></tr>
<tr><td>Cables in cable tray, non-horizontal</td><td>fastened to transverse members</td><td>-</td><td>[[392.30(B)]]</td></tr>
<tr><td>Cable tray to raceway/equipment transition</td><td>-</td><td>6 ft max unsecured</td><td>[[392.30(B)]]</td></tr>
</table></div>
<div class="tablewrap"><table>
<tr><th>Unsupported lengths allowed</th><th></th></tr>
<tr><td>Flex/LFMC for flexibility</td><td>3 ft (½–1¼), 4 ft (1½–2), 5 ft (2½+)</td></tr>
<tr><td>Flex/LFMC/LFNC/ENT/MC/AC to a luminaire or equipment (accessible ceiling)</td><td>6 ft</td></tr>
<tr><td>AC at terminals for flexibility</td><td>2 ft</td></tr>
<tr><td>Interlocked MC for flexibility/vibration</td><td>3 ft</td></tr>
</table></div>
<h3>Through-framing & attic cheat sheet</h3>
<div class="tablewrap"><table>
<tr><th>Rule</th><th>Number</th><th>Section</th></tr>
<tr><td>Edge distance (bored hole / parallel to framing)</td><td><b>1¼ in.</b></td><td>[[300.6(A)]], [[300.6(D)]]</td></tr>
<tr><td>Steel plate thickness</td><td><b>1/16 in.</b></td><td>[[300.6(A)]]</td></tr>
<tr><td>Spacing under corrugated roof decking</td><td><b>1½ in.</b></td><td>[[300.6(E)]]</td></tr>
<tr><td>Attic guard strips within ___ of floor (permanent stairs)</td><td><b>7 ft</b></td><td>[[320.23(A)]]</td></tr>
<tr><td>Attic guard strips within ___ of scuttle hole (no stairs)</td><td><b>6 ft</b></td><td>[[320.23(A)]]</td></tr>
<tr><td>NM through floor — raceway above floor at least</td><td><b>6 in.</b></td><td>[[334.15(B)]]</td></tr>
<tr><td>NM in basement, directly on joist bottoms OK if at least</td><td><b>two 6 AWG or three 8 AWG</b></td><td>[[334.15(C)]]</td></tr>
</table></div>
<!--HOLT_FIGS_START-->
<h3>Illustrations (Mike Holt Vol. 1)</h3>
<p class="dim small">Diagrams from the 2020 edition. Where the 2026 NEC renumbered a section, each figure shows its 2026 section button plus a note.</p>
[[fig:300-45]]
[[fig:300-46]]
[[fig:300-47]]
[[fig:300-48]]
[[fig:300-49]]
[[fig:300-54]]
[[fig:300-55]]
[[fig:300-56]]
[[fig:300-57]]
[[fig:300-58]]
[[fig:300-59]]
[[fig:300-60]]
<!--HOLT_FIGS_END-->`
    }
  ],
  questions: [
    { l: 'emt', q: 'EMT must be securely fastened within ___ of each outlet box, junction box, or conduit body.', c: ['3 ft', '12 in.', '18 in.', '5 ft'], w: 'Within 900 mm (3 ft) of each box or termination.', r: '358.30(A)' },
    { l: 'emt', q: 'EMT must be fastened at intervals not exceeding:', c: ['10 ft', '8 ft', '6 ft', '4½ ft'], w: '3 m (10 ft).', r: '358.30(A)' },
    { l: 'emt', q: 'Where structural members don\'t readily permit fastening EMT within 3 ft, an unbroken length may be fastened within:', c: ['5 ft', '4 ft', '6 ft', '10 ft'], w: 'Exception No. 1 allows 1.5 m (5 ft) for unbroken lengths.', r: '358.30(A)' },
    { l: 'emt', q: 'Horizontal EMT run through holes in metal studs at 10 ft or less is considered supported if:', c: ['It is secured within 3 ft of terminations', 'It has a strap at every stud', 'It is ½ in. trade size only', 'It is never allowed'], w: 'Supported by openings through framing at 10 ft or less, and secured within 3 ft of termination points.', r: '358.30(B)' },
    { l: 'emt', q: 'Rigid metal conduit must be supported at intervals not exceeding ___ unless Table 344.30(B) applies.', c: ['10 ft', '8 ft', '12 ft', '20 ft'], w: 'General rule 3 m (10 ft); longer spacings for straight runs with threaded couplings.', r: '344.30(B)' },
    { l: 'emt', q: 'Per Table 344.30(B), 1-inch RMC with threaded couplings in a straight run can be supported every:', c: ['12 ft', '10 ft', '14 ft', '16 ft'], w: '½–¾: 10 ft, 1: 12 ft, 1¼–1½: 14 ft, 2–2½: 16 ft, 3+: 20 ft.', r: 'Table 344.30(B)' },
    { l: 'emt', q: 'Per Table 344.30(B), 3-inch RMC with threaded couplings in a straight run can be supported every:', c: ['20 ft', '16 ft', '10 ft', '14 ft'], w: '3 and larger: 20 ft.', r: 'Table 344.30(B)' },
    { l: 'emt', q: 'Exposed vertical RMC risers from industrial machinery can be supported every 20 ft if:', c: ['Threaded couplings are used, it is fastened top and bottom, and no other intermediate support is readily available', 'It is painted', 'It is 2 in. or larger', 'The inspector is notified'], w: 'All three conditions must be met.', r: '344.30(B)' },
    { l: 'emt', q: 'Can EMT use the longer support spacings of Table 344.30(B)?', c: ['No, EMT is 10 ft max', 'Yes, same as rigid', 'Only for 2 in. and larger', 'Only outdoors'], w: 'Table 344.30(B) is for RMC and IMC with threaded couplings. EMT is 10 ft.', r: '358.30' },
    { l: 'emt', q: 'IMC must be fastened within ___ of each box or termination.', c: ['3 ft', '12 in.', '18 in.', '6 ft'], w: 'Same as RMC: 3 ft, or 5 ft where structure doesn\'t permit.', r: '342.30(A)' },
    { l: 'pvc', q: 'Per Table 352.30(B), ¾-inch PVC must be supported at least every:', c: ['3 ft', '5 ft', '6 ft', '10 ft'], w: '½–1 inch: 3 ft.', r: 'Table 352.30(B)' },
    { l: 'pvc', q: 'Per Table 352.30(B), 2-inch PVC must be supported at least every:', c: ['5 ft', '3 ft', '6 ft', '7 ft'], w: '1¼–2 inch: 5 ft.', r: 'Table 352.30(B)' },
    { l: 'pvc', q: 'Per Table 352.30(B), 4-inch PVC must be supported at least every:', c: ['7 ft', '6 ft', '8 ft', '10 ft'], w: '3½–5 inch: 7 ft. 6 inch: 8 ft.', r: 'Table 352.30(B)' },
    { l: 'pvc', q: 'PVC must be fastened within ___ of each box or termination.', c: ['3 ft', '12 in.', '5 ft', '18 in.'], w: '900 mm (3 ft), unless listed for other spacing.', r: '352.30(A)' },
    { l: 'pvc', q: 'PVC expansion fittings are required where the expected length change is at least:', c: ['¼ in.', '½ in.', '1 in.', '⅛ in.'], w: '6 mm (¼ in.) or greater in a straight run between securely mounted items.', r: '352.44' },
    { l: 'pvc', q: 'PVC must be fastened so that:', c: ['Movement from thermal expansion and contraction is permitted', 'It cannot move at all', 'Straps are glued to it', 'It is supported every 10 ft regardless of size'], w: 'The straps must allow expansion and contraction.', r: '352.30' },
    { l: 'pvc', q: 'ENT must be securely fastened at intervals not exceeding:', c: ['3 ft', '4½ ft', '6 ft', '10 ft'], w: 'ENT: every 3 ft and within 3 ft of each box.', r: '362.30(A)' },
    { l: 'flex', q: 'FMC must be secured within ___ of each box and at intervals not exceeding ___.', c: ['12 in.; 4½ ft', '3 ft; 10 ft', '18 in.; 6 ft', '12 in.; 6 ft'], w: '300 mm (12 in.) and 1.4 m (4½ ft).', r: '348.30(A)' },
    { l: 'flex', q: 'LFMC (Sealtite) where flexibility is necessary, trade size ¾, may be unsupported for up to:', c: ['3 ft', '4 ft', '5 ft', '6 ft'], w: '3 ft for ½–1¼, 4 ft for 1½–2, 5 ft for 2½ and larger.', r: '350.30(A)' },
    { l: 'flex', q: 'FMC where flexibility is necessary, trade size 2, may be unsupported for up to:', c: ['4 ft', '3 ft', '5 ft', '6 ft'], w: '1½–2 inch: 4 ft.', r: '348.30(A)' },
    { l: 'flex', q: 'A flex whip from the last fastening to a luminaire within an accessible ceiling may be up to ___ without support.', c: ['6 ft', '3 ft', '4½ ft', '10 ft'], w: 'Exception No. 4: up to 6 ft within an accessible ceiling.', r: '348.30(A)' },
    { l: 'flex', q: 'LFNC over 6 ft long must be secured at intervals not exceeding:', c: ['3 ft', '4½ ft', '6 ft', '10 ft'], w: 'Every 3 ft and within 12 in. on each side of every box.', r: '356.30' },
    { l: 'cable', q: 'MC cable must be secured at intervals not exceeding:', c: ['6 ft', '4½ ft', '10 ft', '3 ft'], w: '1.8 m (6 ft).', r: '330.30(B)' },
    { l: 'cable', q: 'In the 2026 NEC, MC cable must be secured within 12 in. of every box when it has:', c: ['Four or fewer conductors, 10 AWG or smaller', 'Any number of conductors', 'Conductors 8 AWG and larger', 'Steel armor only'], w: '330.30(B): cables with four or fewer conductors sized no larger than 10 AWG.', r: '330.30(B)' },
    { l: 'cable', q: 'Interlocked-armor MC used where flexibility is needed may be unsupported for up to:', c: ['3 ft', '2 ft', '6 ft', '4½ ft'], w: '900 mm (3 ft) from the last point where it is securely fastened.', r: '330.30(D)' },
    { l: 'cable', q: 'AC cable must be secured within ___ of every box and every ___.', c: ['12 in.; 4½ ft', '12 in.; 6 ft', '18 in.; 4½ ft', '3 ft; 10 ft'], w: '300 mm (12 in.) and 1.4 m (4½ ft).', r: '320.30(B)' },
    { l: 'cable', q: 'AC cable at terminals where flexibility is necessary may be unsupported for up to:', c: ['2 ft', '3 ft', '6 ft', '12 in.'], w: '600 mm (2 ft).', r: '320.30(D)' },
    { l: 'cable', q: 'NM cable: the cable length between the box entry and the nearest support may not exceed:', c: ['18 in.', '12 in.', '8 in.', '24 in.'], w: 'Secured within 12 in. of the entry, and the cable between entry and closest support can\'t exceed 18 in.', r: '334.30' },
    { l: 'general', q: 'Raceways must be installed complete between boxes:', c: ['Before conductors are installed', 'After conductors are pulled', 'Only for underground runs', 'Only if over 100 ft'], w: 'Complete runs before conductors, with some exceptions like busways and raceways with removable covers.', r: '300.20(A)' },
    { l: 'general', q: 'Metal raceways may be supported by welding to the raceway.', c: ['False', 'True', 'True for rigid only', 'True if approved'], w: 'Metal raceways shall not be supported, terminated, or connected by welding.', r: '300.20(B)' },
    { l: 'general', q: 'Cable ties used to secure and support cable or flex must be:', c: ['Listed and identified for securement and support', 'Black UV-rated', 'Any nylon tie', 'Metal'], w: 'Listed and identified for securement and support.', r: '300.13(E)' },
    { l: 'general', q: 'A raceway may support Class 2 control cables when:', c: ['It contains power conductors for the controlled equipment and the Class 2 cables are only for that equipment\'s controls', 'Never', 'Always', 'Only if it is PVC'], w: 'One of the allowed conditions in 300.13(C).', r: '300.13(C)' },
    { l: 'general', q: 'Cables may be used to support other cables.', c: ['False', 'True', 'True for MC only', 'True in accessible ceilings'], w: 'Cable wiring methods shall not be used as a means of support for other cables, raceways, or equipment.', r: '300.13(D)' },
    { l: 'general', q: 'Metal raceways and cable armor must be joined to provide:', c: ['An effective ground-fault current path', 'A neutral path', 'Lightning protection', 'Better appearance'], w: 'Electrical continuity of metal raceways.', r: '300.12' },
    { l: 'boxes', q: 'A junction box with no devices supported only by entering conduits: each conduit must be secured within ___ (entries on different sides).', c: ['3 ft', '18 in.', '12 in.', '5 ft'], w: 'Two or more conduits threaded wrenchtight, each secured within 3 ft, or 18 in. if all entries are on the same side.', r: '314.23(E)' },
    { l: 'boxes', q: 'A box containing a device, supported only by entering conduits: each conduit must be secured within:', c: ['18 in.', '3 ft', '12 in.', '24 in.'], w: '450 mm (18 in.).', r: '314.23(F)' },
    { l: 'boxes', q: 'Raceway-supported enclosures (314.23(E) and (F)) may not exceed:', c: ['100 in³', '50 in³', '150 in³', '200 in³'], w: '1650 cm³ (100 in³).', r: '314.23(E)' },
    { l: 'boxes', q: 'Nails or screws passing through the interior of a box must be within ___ of the back or ends.', c: ['¼ in.', '½ in.', '1 in.', '⅛ in.'], w: '6 mm (¼ in.).', r: '314.23(B)' },
    { l: 'boxes', q: 'Wood braces used to support boxes must have a cross section of at least:', c: ['1 × 2 in. nominal', '2 × 4 in. nominal', '1 × 1 in.', '2 × 2 in.'], w: 'Nominal 25 mm × 50 mm (1 × 2 in.).', r: '314.23(B)' },
    { t: 'find', l: 'cheat', q: 'Where are the securing and supporting rules for EMT?', c: ['358.30', '358.24', '344.30', '300.13'], w: 'EMT = 358, and .30 = securing & supporting.', r: '358.30' },
    { t: 'find', l: 'cheat', q: 'Where is the PVC support spacing table?', c: ['Table 352.30(B)', 'Table 344.30(B)', 'Table 300.19(B)', 'Table 352.44'], w: 'PVC = 352 → 352.30 → Table 352.30(B). Table 352.44 is expansion.', r: 'Table 352.30(B)' },
    { t: 'find', l: 'cheat', q: 'Where are the support rules for MC cable?', c: ['330.30', '320.30', '334.30', '336.30'], w: '320 AC, 330 MC, 334 NM, 336 TC.', r: '330.30' },
    { t: 'find', l: 'cheat', q: 'Where is the rule that you can\'t support wiring from the ceiling grid?', c: ['300.13(B)', '300.11', '314.23(D)', '410.36'], w: 'In the 2026 NEC it\'s 300.13(B). (Older editions: 300.11.)', r: '300.13(B)' },
    { t: 'find', l: 'cheat', q: 'Where are the rules for supporting boxes?', c: ['314.23', '314.16', '314.28', '312.5'], w: '314.23 Supports.', r: '314.23' },
    { t: 'find', l: 'cheat', q: 'Where is the support spacing for conductors in vertical raceways?', c: ['Table 300.21(A)', 'Table 310.16', 'Table 300.7(A)', 'Table 344.30(B)'], w: '300.21 Supporting conductors in vertical raceways.', r: 'Table 300.21(A)' },
    { t: 'find', l: 'cheat', q: 'Where are the support rules for liquidtight flexible metal conduit?', c: ['350.30', '348.30', '356.30', '360.30'], w: '348 FMC, 350 LFMC, 356 LFNC.', r: '350.30' },
    { v: 1, l: 'general', q: 'Per Table 300.21(A), 2/0 through 4/0 AWG copper conductors in a vertical raceway must be supported at intervals not greater than:', c: ['80 ft', '100 ft', '60 ft', '50 ft'], w: 'Copper: 18–8 and 6–1/0: 100 ft, 2/0–4/0: 80 ft, over 4/0–350: 60 ft, over 350–500: 50 ft, over 500–750: 40 ft, over 750: 35 ft.', r: 'Table 300.21(A)' },
    { l: 'general', q: 'Conductors in a vertical raceway must have at least one support:', c: ['At the top of the raceway or as close to the top as practical', 'At the bottom only', 'At every coupling', 'Only at pull boxes'], w: '300.21(A).', r: '300.21' },
    { l: 'general', q: 'Branch-circuit wiring may be supported by a suspended ceiling system when:', c: ['Installed in accordance with the ceiling system manufacturer\'s instructions', 'Never', 'The wiring is MC cable', 'The circuit is 20 A or less'], w: '300.13(B) Exception No. 2.', r: '300.13(B)' },
    { l: 'emt', q: 'Horizontal RMC through openings in framing members counts as supported if the openings are no more than ___ apart and the conduit is fastened within 3 ft of terminations.', c: ['10 ft', '6 ft', '4½ ft', '3 ft'], w: '344.30(B)(4): 3 m (10 ft).', r: '344.30(B)' },
    { v: 1, l: 'pvc', q: 'Per Table 352.30(B), 3-inch PVC must be supported at least every:', c: ['6 ft', '5 ft', '7 ft', '8 ft'], w: '2½–3 inch: 1.8 m (6 ft).', r: 'Table 352.30(B)' },
    { v: 1, l: 'pvc', q: 'Per Table 352.30(B), 6-inch PVC must be supported at least every:', c: ['8 ft', '7 ft', '6 ft', '10 ft'], w: '6 inch: 2.5 m (8 ft).', r: 'Table 352.30(B)' },
    { l: 'pvc', q: 'Horizontal PVC through holes in framing counts as supported when:', c: ['The holes are no farther apart than Table 352.30(B) allows and the pipe is fastened within 3 ft of terminations', 'There is a strap at every stud', 'It is Schedule 80', 'Never'], w: '352.30(B).', r: '352.30(B)' },
    { l: 'cable', q: 'MI cable must be supported and secured at intervals not exceeding:', c: ['6 ft', '4½ ft', '10 ft', '3 ft'], w: '332.30: 1.8 m (6 ft).', r: '332.30' },
    { l: 'cable', q: 'In vertical runs, listed MC cable with ungrounded conductors 250 kcmil and larger may be secured at intervals up to:', c: ['10 ft', '6 ft', '15 ft', '20 ft'], w: '330.30(B): 3 m (10 ft).', r: '330.30(B)' },
    { l: 'cable', q: 'NM cable run inside a raceway for protection must also be secured inside the raceway.', c: ['False', 'True', 'True if over 6 ft', 'True in metal raceway'], w: '334.30: sections protected by raceway need not be secured within the raceway.', r: '334.30' },
    { l: 'cable', q: 'Vertical runs of metal wireway must be supported at intervals not exceeding:', c: ['15 ft', '10 ft', '5 ft', '20 ft'], w: '376.30(B): 4.5 m (15 ft), with no more than one joint between supports.', r: '376.30' },
    { l: 'cable', q: 'Cable tray must be supported at intervals:', c: ['In accordance with the installation instructions', 'Of 10 ft', 'Of 5 ft', 'Of 20 ft'], w: '392.30(A).', r: '392.30' },
    { l: 'boxes', q: 'A conduit stem longer than 18 in. supporting a pendant luminaire box must connect to the wiring system with:', c: ['Listed swivel hangers suitable for the location', 'A plain coupling', 'Chain', 'A set-screw connector'], w: '314.23(H)(2).', r: '314.23(H)' },
    { l: 'boxes', q: 'An enclosure fastened to the framing or support wires of a suspended ceiling may not be larger than:', c: ['100 in³', '50 in³', '150 in³', '200 in³'], w: '314.23(D): 1650 cm³ (100 in³).', r: '314.23(D)' },
    { l: 'boxes', q: 'With no devices or luminaires in it, which enclosure may be supported by a single EMT alone?', c: ['An FS or FD single-gang box', 'A 4 in. square junction box', 'A 100 in³ pull box', 'A luminaire box'], w: '314.23(E) Exception: a conduit body no larger than the conduit, an FS/FD single-gang box, or an explosionproof box.', r: '314.23(E)' },
    { t: 'find', l: 'cheat', q: 'Where are the support rules for AC cable?', c: ['320.30', '330.30', '334.30', '336.30'], w: '320 AC, 330 MC, 334 NM, 336 TC.', r: '320.30' },
    { t: 'find', l: 'cheat', q: 'Where are the support rules for rigid metal conduit?', c: ['344.30', '342.30', '358.30', '352.30'], w: '342 IMC, 344 RMC, 352 PVC, 358 EMT.', r: '344.30' },
    { t: 'find', l: 'cheat', q: 'Where are the support rules for metal wireways?', c: ['376.30', '392.30', '366.30', '300.13'], w: '376 metal wireways. 366 is auxiliary gutters, 392 is cable tray.', r: '376.30' },

    /* --- Through-framing & protection from damage (300.6) --- */
    { l: 'framing', q: 'In 2026, the through-framing protection rule for cables and raceways is in:', c: ['300.6', '300.4', '334.17', '358.6'], w: '300.4 in older editions; renumbered to 300.6 in 2026.', r: '300.6' },
    { l: 'framing', q: 'A cable or raceway through a bored hole in a wood stud must have the edge of the hole at least ___ from the edge of the stud.', c: ['1¼ in.', '1½ in.', '1 in.', '¾ in.'], w: '32 mm (1¼ in.) from the edges of the wood member.', r: '300.6(A)' },
    { l: 'framing', q: 'Where you can\'t keep 1¼ in. of wood between the hole and the edge of the stud, you must install:', c: ['A steel plate or bushing at least 1/16 in. thick', 'Red tape around the stud', 'Nothing — the cable is fine', 'A 2x4 nail plate'], w: '1.6 mm (1/16 in.) steel plate.', r: '300.6(A)' },
    { l: 'framing', q: 'A notch in a wood joist carrying NM cable requires:', c: ['A steel plate at least 1/16 in. thick installed before the finish', 'Nothing — notches are prohibited', 'Red electrical tape', 'A 1/4 in. aluminum plate'], w: '300.6(A)(2).', r: '300.6(A)' },
    { l: 'framing', q: 'Which does NOT require a steel plate when through-framing protection is needed?', c: ['Rigid metal conduit (RMC)', 'NM cable', 'AC cable', 'MC cable'], w: 'Exception No. 1: RMC, IMC, rigid PVC, RTRC, and EMT don\'t need plates.', r: '300.6(A)' },
    { l: 'framing', q: 'NM cable passing through metal studs must be protected by:', c: ['Listed bushings or grommets covering all metal edges', 'Nothing — the studs are smooth', 'Electrical tape', 'A 2x4 nail plate'], w: '300.6(B)(1).', r: '300.6(B)' },
    { l: 'framing', q: 'A cable installed PARALLEL to a stud must be at least ___ from the nearest edge of the framing member.', c: ['1¼ in.', '1½ in.', '2 in.', '1 in.'], w: '300.6(D): 32 mm (1¼ in.).', r: '300.6(D)' },
    { l: 'framing', q: 'A cable under corrugated roof decking must be installed and supported so the nearest outside surface is at least ___ from the roof decking.', c: ['1½ in.', '1¼ in.', '3 in.', '6 in.'], w: '300.6(E): 1½ in. Does not apply to RMC or IMC.', r: '300.6(E)' },

    /* --- Attics --- */
    { l: 'attics', q: 'NM cable run across the top of joists in an attic accessible by permanent stairs must be protected by:', c: ['Guard strips at least as tall as the cable', 'Running boards only', 'Nothing', 'Schedule 80 PVC'], w: '320.23(A)(1), applied to NM through 334.23.', r: '320.23' },
    { l: 'attics', q: 'In an attic with ONLY a scuttle hole (no permanent stairs), guard strips for cables across the top of joists are required only within ___ of the attic entrance.', c: ['6 ft', '7 ft', '3 ft', '10 ft'], w: '320.23(A)(2).', r: '320.23' },
    { l: 'attics', q: 'Guard strips over cable across the top of joists are required within 7 ft of:', c: ['The floor', 'The scuttle hole', 'Any wall', 'The roof peak'], w: '320.23(A)(1).', r: '320.23' },
    { l: 'attics', q: 'MC cable installed in an accessible attic follows which attic rule?', c: ['320.23', '330.23', '334.23', 'There is none'], w: '330.23 just points to 320.23. Same rule applies to AC, MC, NM.', r: '320.23' },
    { l: 'attics', q: 'NM cable installed parallel to the side of a rafter in an attic:', c: ['Needs no guard strips or running boards but must meet 300.6(D)', 'Must have guard strips', 'Must be in conduit', 'Is not allowed'], w: '320.23(B).', r: '320.23' },

    /* --- NM exposed work --- */
    { l: 'nmexposed', q: 'NM cable passing through a floor must be enclosed in a raceway extending at least ___ above the floor.', c: ['6 in.', '12 in.', '3 in.', '18 in.'], w: '334.15(B)(1)(b).', r: '334.15(B)' },
    { l: 'nmexposed', v: 1, q: 'Which raceway is NOT listed as acceptable physical-damage protection for NM in 334.15(B)?', c: ['Schedule 40 PVC', 'RMC', 'IMC', 'EMT'], w: 'Schedule 80 PVC is listed; Schedule 40 is not.', r: '334.15(B)' },
    { l: 'nmexposed', q: 'NM run at angles with the joists in an unfinished basement can be secured directly to the lower edges of joists only when it is at least:', c: ['Two 6 AWG or three 8 AWG conductors', 'Two 10 AWG', 'Any size', '12/2'], w: '334.15(C).', r: '334.15(C)' },
    { l: 'nmexposed', q: 'In an unfinished basement, 12/2 NM run perpendicular to the joists must be:', c: ['Pulled through bored holes in the joists or installed on a running board', 'Stapled to the bottom of the joists', 'Protected only with guard strips', 'Not allowed at all'], w: '334.15(C): smaller than two 6 AWG or three 8 AWG must go through bored holes or on running boards.', r: '334.15(C)' },
    { l: 'nmexposed', q: 'Where NM enters a conduit at a basement wall, the cable sheath must extend into the outlet, device, or junction box at least:', c: ['¼ in.', '6 in.', '12 in.', '1 in.'], w: '334.15(C).', r: '334.15(C)' },
    { l: 'nmexposed', q: 'NM entering a conduit at a basement wall must be secured within ___ of the point where it enters the conduit.', c: ['12 in.', '18 in.', '6 in.', '3 ft'], w: '334.15(C).', r: '334.15(C)' },

    /* find-it drills tying each cable article to its through-framing/attic pointer */
    { t: 'find', l: 'cheat', q: 'Where is the through-framing rule for AC cable?', c: ['320.17', '300.6', '330.17', '334.17'], w: 'Each cable article has its own .17 that points back to 300.6.', r: '320.17' },
    { t: 'find', l: 'cheat', q: 'Where is the through-framing rule for MC cable?', c: ['330.17', '300.6', '320.17', '334.17'], w: '330.17 points back to 300.6.', r: '330.17' },
    { t: 'find', l: 'cheat', q: 'Where is the through-framing rule for NM cable?', c: ['334.17', '300.6', '320.17', '330.17'], w: '334.17 points back to 300.6.', r: '334.17' },
    { t: 'find', l: 'cheat', q: 'Where is the accessible-attic rule for AC, MC, and NM cables?', c: ['320.23', '334.23', '330.23', '300.6'], w: '330.23 and 334.23 both point to 320.23.', r: '320.23' },
    { t: 'find', l: 'cheat', q: 'Where is the NM-cable physical-damage protection rule?', c: ['334.15(B)', '300.6', '334.30', '300.13'], w: '334.15 Exposed Work, (B) Protection from Physical Damage.', r: '334.15(B)' },

    /* --- Nonmetallic gutter (newly verified against the 2026 page image) --- */
    { l: 'cable', q: 'Nonmetallic auxiliary gutters must be supported at intervals not exceeding:', c: ['3 ft', '5 ft', '6 ft', '10 ft'], w: '366.30(B): 900 mm (3 ft) and at each end or joint.', r: '366.30(B)' },
    { l: 'cable', q: 'Between supports, a nonmetallic auxiliary gutter can never exceed:', c: ['10 ft', '5 ft', '15 ft', '20 ft'], w: '366.30(B).', r: '366.30(B)' },
    { l: 'cable', q: 'Sheet metal auxiliary gutters must be supported throughout their length at intervals not exceeding:', c: ['5 ft', '3 ft', '6 ft', '10 ft'], w: '366.30(A): 1.5 m (5 ft).', r: '366.30(A)' },
    { l: 'cable', q: 'Horizontal metal wireways must be supported at each end and at intervals not exceeding:', c: ['5 ft', '6 ft', '10 ft', '15 ft'], w: '376.30(A): 1.5 m (5 ft), with distance between supports never exceeding 3 m (10 ft).', r: '376.30(A)' },
    { l: 'cable', q: 'Distance between supports for horizontal metal wireway can never exceed:', c: ['10 ft', '5 ft', '15 ft', '20 ft'], w: '376.30(A).', r: '376.30(A)' },
    { l: 'cable', q: 'Vertical runs of metal wireway can have no more than ___ between supports.', c: ['one joint', 'two joints', 'three joints', 'any number of joints'], w: '376.30(B).', r: '376.30(B)' },

    /* --- Cable tray transitions (392.30(B) specifics) --- */
    { l: 'cable', q: 'In a cable tray system, where cables pass from one tray to another, or from a tray to raceway or equipment, the distance between them cannot exceed:', c: ['6 ft', '3 ft', '10 ft', '12 in.'], w: '392.30(B)(3): 1.8 m (6 ft) maximum.', r: '392.30(B)' },
    { l: 'cable', q: 'Cables in a cable tray in other than horizontal runs must be:', c: ['Fastened securely to transverse members of the tray', 'Zip-tied to the side rails', 'Taped together', 'Left loose'], w: '392.30(B)(1).', r: '392.30(B)' },
    { l: 'cable', q: 'Cable ties used in cable tray systems must be:', c: ['Listed and identified for the application and for securement and support', 'Black nylon', 'Any size', 'Metal only'], w: '392.30(B)(4).', r: '392.30(B)' },

    /* --- TC cable interval clarification --- */
    { l: 'cable', q: 'Type TC cable has what fixed support interval under 336.30?', c: ['No fixed interval — just approved means', '6 ft', '4½ ft', '3 ft'], w: '336.30 lists methods (ties, staples, straps, hangers) but no fixed distance — it relies on cable tray or raceway rules.', r: '336.30' },

    /* --- MI cable through framing --- */
    { l: 'cable', q: 'In horizontal runs through framing members (not vertical), MI cable is considered supported and secured if the support does not exceed:', c: ['6 ft', '4½ ft', '3 ft', '10 ft'], w: '332.30(A): 1.8 m (6 ft).', r: '332.30(A)' },
  
    { t: 'find', l: 'words', q: 'Find the 2026 NEC rule on Scope: "This article covers the use, installation, and construction specifications of metal-clad…"', c: ['330.1', '330.12', '330.116', '330.112'], w: 'Auto-generated from Mike Holt Vol. 1 (330.1).', r: '330.1' },
    { t: 'find', l: 'words', q: 'Find the 2026 NEC rule on Listing Requirements: "The following items shall be listed and identified: (1) Type MC cable (2) Cable ties,…"', c: ['330.2', '330.126', '330.10', '330.17'], w: 'Auto-generated from Mike Holt Vol. 1 (330.2).', r: '330.2' },
    { t: 'find', l: 'words', q: 'Find the 2026 NEC rule on Uses Permitted: "Type MC cable shall be permitted as follows: (1) For services, feeders, and branch…"', c: ['330.10', '330.116', '330.112', '330.1'], w: 'Auto-generated from Mike Holt Vol. 1 (330.10).', r: '330.10' },
    { t: 'find', l: 'words', q: 'Find the 2026 NEC rule on Uses Not Permitted: "Type MC cable shall not be used under either of the following conditions: (1) Where…"', c: ['330.12', '330.104', '330.30', '330.23'], w: 'Auto-generated from Mike Holt Vol. 1 (330.12).', r: '330.12' },
    { t: 'find', l: 'words', q: 'Find the 2026 NEC rule on Exposed Work: "Exposed runs of cable, except as provi- ded in 300.13(B), shall closely follow the…"', c: ['330.15', '330.31', '330.2', '330.112'], w: 'Auto-generated from Mike Holt Vol. 1 (330.15).', r: '330.15' },
    { t: 'find', l: 'words', q: 'Find the 2026 NEC rule on In Accessible Attics: "The installation of Type MC cable in accessible attics or roof spaces shall also comply…"', c: ['330.23', '330.112', '330.30', '330.31'], w: 'Auto-generated from Mike Holt Vol. 1 (330.23).', r: '330.23' },
    { t: 'find', l: 'general', q: 'Find the 2026 NEC rule on Scope: "This article covers general requirements for wiring methods and materials for all wiring…"', c: ['300.1', '300.12', '300.7', '300.5'], w: 'Auto-generated from Mike Holt Vol. 1 (300.1).', r: '300.1' },
    { t: 'find', l: 'general', q: 'Find the 2026 NEC rule on Conductors: "Single conductors specified in Table 310.4(1) shall only be permitted where installed as…"', c: ['300.5', '300.14', '300.7', '300.21'], w: 'Auto-generated from Mike Holt Vol. 1 (300.5).', r: '300.5' },
    { t: 'find', l: 'general', q: 'Find the 2026 NEC rule that states: "300.5 (C) Conductors of Different Systems. (1) 1000 Volts ac, 1500 volts de, Nominal, or…"', c: ['300.5(C)', '300.23', '300.15', '300.11'], w: 'Auto-generated from Mike Holt Vol. 1 (300.5(C)).', r: '300.5(C)' },
    { t: 'find', l: 'general', q: 'Find the 2026 NEC rule on Raceways Exposed to Different Temperatures: "Where portions of a raceway or sleeve are known to be subjected to different…"', c: ['300.9', '300.19', '300.14', '300.17'], w: 'Auto-generated from Mike Holt Vol. 1 (300.9).', r: '300.9' },
    { t: 'find', l: 'general', q: 'Find the 2026 NEC rule on Raceways in Wet Locations Above Grade: "Where raceways are installed in wet locations above grade, the interior of these raceways…"', c: ['300.11', '300.22', '300.15', '300.24'], w: 'Auto-generated from Mike Holt Vol. 1 (300.11).', r: '300.11' },
    { t: 'find', l: 'general', q: 'Find the 2026 NEC rule that states: "300.22 Induced Currents in Ferrous Metal Enclosures or Ferrous Metal Raceways. (A)…"', c: ['300.22(C)', '300.5', '300.15', '300.13'], w: 'Auto-generated from Mike Holt Vol. 1 (300.22(C)).', r: '300.22(C)' },
    { t: 'find', l: 'emt', q: 'Find the 2026 NEC rule on Scope: "This article covers the use, installation, and construction specifications for electrical…"', c: ['358.1', '358.42', '358.2', '358.100'], w: 'Auto-generated from Mike Holt Vol. 1 (358.1).', r: '358.1' },
    { t: 'find', l: 'emt', q: 'Find the 2026 NEC rule on Uses Not Permitted: "EMT shall not be used under the following conditions: (1) Where subject to severe…"', c: ['358.12', '358.3', '358.42', '358.10'], w: 'Auto-generated from Mike Holt Vol. 1 (358.12).', r: '358.12' },
    { t: 'find', l: 'emt', q: 'Find the 2026 NEC rule on Number of Conductors: "The number of conductors shall not exceed that permitted by the percentage fill specified…"', c: ['358.22', '358.28', '358.30', '358.10'], w: 'Auto-generated from Mike Holt Vol. 1 (358.22).', r: '358.22' },
    { t: 'find', l: 'emt', q: 'Find the 2026 NEC rule on Reaming and Threading: "All cut ends of EMT shall be reamed or other- wise finished to remove rough edges. (B)…"', c: ['358.28', '358.30', '358.22', '358.60'], w: 'Auto-generated from Mike Holt Vol. 1 (358.28).', r: '358.28' },
    { t: 'find', l: 'emt', q: 'Find the 2026 NEC rule that states: "358.28 (A) Reaming. All cut ends of EMT shall be reamed or other- wise finished to remove…"', c: ['358.28(A)', '358.42', '358.22', '358.30'], w: 'Auto-generated from Mike Holt Vol. 1 (358.28(A)).', r: '358.28(A)' },
    { t: 'find', l: 'pvc', q: 'Find the 2026 NEC rule on Scope: "This article covers the use, installation, and construction specifications for rigid…"', c: ['352.1', '352.48', '352.2', '352.12'], w: 'Auto-generated from Mike Holt Vol. 1 (352.1).', r: '352.1' },
    { t: 'find', l: 'pvc', q: 'Find the 2026 NEC rule on Listing Requirements: "PVC conduit, factory elbows, and associated fittings shall be listed"', c: ['352.2', '352.10', '352.3', '352.100'], w: 'Auto-generated from Mike Holt Vol. 1 (352.2).', r: '352.2' },
    { t: 'find', l: 'pvc', q: 'Find the 2026 NEC rule on Uses Not Permitted: "PVC conduit shall not be used under the conditions specified in 352.12(A) through…"', c: ['352.12', '352.10', '352.3', '352.46'], w: 'Auto-generated from Mike Holt Vol. 1 (352.12).', r: '352.12' },
    { t: 'find', l: 'pvc', q: 'Find the 2026 NEC rule on Size: "PVG conduit smaller than metric designator 16 (trade size %) shall not be used. (B)…"', c: ['352.20', '352.1', '352.46', '352.22'], w: 'Auto-generated from Mike Holt Vol. 1 (352.20).', r: '352.20' },
    { t: 'find', l: 'pvc', q: 'Find the 2026 NEC rule on Number of Conductors: "The number of conductors shall not exceed that permitted by the percentage fill specified…"', c: ['352.22', '352.100', '352.10', '352.44'], w: 'Auto-generated from Mike Holt Vol. 1 (352.22).', r: '352.22' },
    { t: 'find', l: 'pvc', q: 'Find the 2026 NEC rule on Bends: "Bends shall be so made that the conduit will not be damaged and the internal diameter of…"', c: ['352.24', '352.22', '352.10', '352.46'], w: 'Auto-generated from Mike Holt Vol. 1 (352.24).', r: '352.24' },
    { t: 'find', l: 'flex', q: 'Find the 2026 NEC rule on Scope: "This article covers the use, installation, and construction specifications for flexible…"', c: ['348.1', '348.20', '348.22', '348.2'], w: 'Auto-generated from Mike Holt Vol. 1 (348.1).', r: '348.1' },
    { t: 'find', l: 'flex', q: 'Find the 2026 NEC rule on Listing Requirements: "FMC and associated fittings shall be listed"', c: ['348.2', '348.3', '348.60', '348.30'], w: 'Auto-generated from Mike Holt Vol. 1 (348.2).', r: '348.2' },
    { t: 'find', l: 'flex', q: 'Find the 2026 NEC rule on Uses Not Permitted: "FMC shall not be used in the following: (1) Inwet locations (2) In hoistways, other than…"', c: ['348.12', '348.60', '348.20', '348.30'], w: 'Auto-generated from Mike Holt Vol. 1 (348.12).', r: '348.12' },
    { t: 'find', l: 'flex', q: 'Find the 2026 NEC rule on Size: "FMC less than metric designator 16 (trade size %) shall not be used unless permitted in…"', c: ['348.20', '348.22', '348.2', '348.3'], w: 'Auto-generated from Mike Holt Vol. 1 (348.20).', r: '348.20' },
    { t: 'find', l: 'flex', q: 'Find the 2026 NEC rule that states: "Maximum Number of Insulated Conductors in Metric Designator 12 (Trade Size %) Flexible…"', c: ['348.22', '348.28', '348.2', '348.3'], w: 'Auto-generated from Mike Holt Vol. 1 (348.22).', r: '348.22' },
    { t: 'find', l: 'flex', q: 'Find the 2026 NEC rule on Bends: "Bends in conduit shall be made so that the conduit is not damaged and the internal…"', c: ['348.24', '348.60', '348.20', '348.1'], w: 'Auto-generated from Mike Holt Vol. 1 (348.24).', r: '348.24' },
    { t: 'find', l: 'nmexposed', q: 'Find the 2026 NEC rule on Scope: "This article covers the use, installation, and construction specifications of…"', c: ['334.1', '334.23', '334.40', '334.100'], w: 'Auto-generated from Mike Holt Vol. 1 (334.1).', r: '334.1' },
    { t: 'find', l: 'nmexposed', q: 'Find the 2026 NEC rule on Listing Requirements: "The following items shall be listed and identified: (1) Type NM and Type NMC cables (2)…"', c: ['334.2', '334.40', '334.104', '334.23'], w: 'Auto-generated from Mike Holt Vol. 1 (334.2).', r: '334.2' },
    { t: 'find', l: 'nmexposed', q: 'Find the 2026 NEC rule on Uses Not Permitted: "Types NM and NMC cables shall not be permitted as follows: (1) In any dwelling or…"', c: ['334.12', '334.80', '334.17', '334.15'], w: 'Auto-generated from Mike Holt Vol. 1 (334.12).', r: '334.12' },
    { t: 'find', l: 'nmexposed', q: 'Find the 2026 NEC rule on Bending Radius: "Bends in Types NM and NMC cable shall be so made that the cable will not be damaged. The…"', c: ['334.24', '334.12', '334.15', '334.100'], w: 'Auto-generated from Mike Holt Vol. 1 (334.24).', r: '334.24' },
    { t: 'find', l: 'nmexposed', q: 'Find the 2026 NEC rule on Ampacity: "The ampacity of Types NM and NMC cable shall be determined in accordance with 310.14. The…"', c: ['334.80', '334.2', '334.24', '334.10'], w: 'Auto-generated from Mike Holt Vol. 1 (334.80).', r: '334.80' },
    { t: 'find', l: 'nmexposed', q: 'Find the 2026 NEC rule on Equipment Grounding Conductor: "In addition to the insulated conductors, the cable shall have an_ insulated, covered, or…"', c: ['334.108', '334.23', '334.15', '334.112'], w: 'Auto-generated from Mike Holt Vol. 1 (334.108).', r: '334.108' },
    { t: 'find', l: 'cable', q: 'Find the 2026 NEC rule on Scope: "This article covers cable tray systems, including ladder, ventilated trough, ventilated…"', c: ['392.1', '392.22', '392.10', '392.20'], w: 'Auto-generated from Mike Holt Vol. 1 (392.1).', r: '392.1' },
    { t: 'find', l: 'cable', q: 'Find the 2026 NEC rule on Cable and Conductor Installation: "(A) Multiconductor Cables Operating at 1000 Volts ac, 1500 Volts dc, Nominal, or Less.…"', c: ['392.20', '392.12', '392.80', '392.30'], w: 'Auto-generated from Mike Holt Vol. 1 (392.20).', r: '392.20' },
    { t: 'find', l: 'cable', q: 'Find the 2026 NEC rule on Cable Splices and Type MV Cable Joints: "Cable splices and Type MV cable joints made and insulated by approved methods shall be…"', c: ['392.56', '392.3', '392.18', '392.100'], w: 'Auto-generated from Mike Holt Vol. 1 (392.56).', r: '392.56' },
    { t: 'find', l: 'boxes', q: 'Find the 2026 NEC rule on Scope: "This article covers the installation and use of all boxes and conduit bodies used as…"', c: ['314.1', '314.23', '314.6', '314.71'], w: 'Auto-generated from Mike Holt Vol. 1 (314.1).', r: '314.1' },
    { t: 'find', l: 'boxes', q: 'Find the 2026 NEC rule on Reconditioned Equipment: "(Reserved) (B) Not Permitted to be Installed. The installation of the following…"', c: ['314.3', '314.71', '314.16', '314.5'], w: 'Auto-generated from Mike Holt Vol. 1 (314.3).', r: '314.3' },
    { t: 'find', l: 'boxes', q: 'Find the 2026 NEC rule on Round Boxes: "Round boxes shall not be used where conduits or connectors requiring the use of locknuts…"', c: ['314.4', '314.20', '314.22', '314.6'], w: 'Auto-generated from Mike Holt Vol. 1 (314.4).', r: '314.4' },
    { t: 'find', l: 'boxes', q: 'Find the 2026 NEC rule on Damp or Wet Locations: "In damp or wet locations, boxes, conduit bodies, outlet box hoods, and fittings shall be…"', c: ['314.15', '314.7', '314.72', '314.1'], w: 'Auto-generated from Mike Holt Vol. 1 (314.15).', r: '314.15' },
    { t: 'find', l: 'boxes', q: 'Find the 2026 NEC rule that states: "Number of Conductors in Outlet, Device, and Junction Boxes, and Conduit Bodies. Boxes and…"', c: ['314.16', '314.21', '314.28', '314.7'], w: 'Auto-generated from Mike Holt Vol. 1 (314.16).', r: '314.16' },
    { t: 'find', l: 'boxes', q: 'Find the 2026 NEC rule on Covers and Canopies: "In completed installations, each box shall have a cover, faceplate, lampholder, or…"', c: ['314.25', '314.22', '314.23', '314.16'], w: 'Auto-generated from Mike Holt Vol. 1 (314.25).', r: '314.25' },
  ]
});
