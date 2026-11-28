(window.MODULES ||= []).push({
  id: 'evpv', icon: '🔋', title: 'EV Chargers and Solar: More Rules',
  blurb: 'EV charger circuits, plugs, mounting height, and ventilation; PV maximum voltage and isolating disconnects; connecting a power source to a service or feeder.',
  lessons: [
    {
      id: 'ev', title: 'EV chargers (Article 625)',
      html: `
<ul>
<li>An outlet for EVSE <b>over 16 A or over 120 V</b> gets an <b>individual branch circuit</b> ([[625.40]]), except where a power control system or EV energy management system lets several share it ([[625.42]]).</li>
<li>EVSE is a <b>continuous load</b> ([[625.41]]), so the branch circuit is sized at 125% of its rating.</li>
<li>Cord-and-plug EVSE: the attachment plug is rated at least <b>125%</b> of the equipment's maximum rating. A <b>50 A receptacle can't go on a 40 A branch circuit</b> for EVSE, even though 210.24 would normally allow it ([[625.44]]).</li>
<li>The connector is stored at least <b>18 in.</b> above the floor indoors or <b>24 in.</b> above grade outdoors, unless listed for another location ([[625.50]]).</li>
<li>Indoor charging: no mechanical ventilation needed if the batteries or equipment are listed for indoor charging without it; otherwise provide ventilation such as a fan ([[625.52]]).</li>
</ul>
<div class="tip"><b>Common sizes</b>48 A charger: 48 × 1.25 = 60 A circuit. 40 A charger: 50 A circuit. 32 A charger: 40 A circuit.</div>`
    },
    {
      id: 'pv', title: 'Solar PV voltage, current, and disconnects',
      html: `
<ul>
<li><b>Maximum dc voltage</b> of a PV source circuit = the <b>sum of the modules' open-circuit voltages</b> in series, corrected for the <b>lowest expected ambient temperature</b> ([[690.7(A)]]). Cold makes PV voltage go up, so the coldest day sets the max.</li>
<li><b>Maximum current</b> = Isc × 125%, and the conductors are sized at 125% of that (156% of Isc) before correction and adjustment ([[690.8(A)]], [[690.8(B)]]).</li>
<li>Disconnects that <b>isolate</b> PV equipment (inverters, fuses, charge controllers, dc-to-dc converters, ac modules) from all conductors that aren't solidly grounded are required ([[690.15]]).</li>
<li>Rapid shutdown on buildings is in [[690.12]] (see the Chapter 6 lesson).</li>
</ul>`
    },
    {
      id: 'interconnect', title: 'Hooking a power source to a service or feeder (Article 705)',
      html: `
<h3>To the service [[705.11]]</h3>
<p>A power production source (solar, battery, generator in parallel) can connect at a power source service disconnect by one of these:</p>
<ol>
<li>A <b>new service</b> (230.4(A)).</li>
<li>The <b>supply side</b> of the service disconnect (230.82).</li>
<li>An <b>additional set of service-entrance conductors</b> (230.40 Exception No. 5).</li>
</ol>
<h3>To a feeder [[705.12(A)]]</h3>
<ul>
<li>The feeder ampacity must be at least <b>125% of the power source output circuit current</b>.</li>
<li>If the connection isn't at the opposite end of the feeder from its main OCPD, the downstream part of the feeder needs extra protection by one of the listed methods.</li>
</ul>
<h3>Disconnect [[705.20]]</h3>
<p>There must be a way to disconnect the power source output conductors from other systems. One disconnect can handle several sources.</p>
<p>The 120% busbar rule for backfeeding a panel is in [[705.12(B)]] (see the Chapter 7 lesson).</p>`
    }
  ],
  questions: [
    { l: 'ev', q: 'An outlet for EVSE rated over ___ must be on an individual branch circuit.', c: ['16 A', '20 A', '30 A', '12 A'], w: '625.40: over 16 A or over 120 V.', r: '625.40' },
    { l: 'ev', q: 'A plug-in EV charger\'s attachment plug must be rated at least:', c: ['125% of the equipment\'s maximum rating', '100% of the rating', '150% of the rating', '80% of the circuit'], w: '625.44.', r: '625.44' },
    { l: 'ev', q: 'Can a 50 A receptacle for EVSE be installed on a 40 A branch circuit?', c: ['No', 'Yes, 210.24 allows it', 'Only outdoors', 'Only with a GFCI'], w: '625.44.', r: '625.44' },
    { l: 'ev', q: 'Indoors, the EV connector must be stored at least ___ above the floor (unless listed otherwise).', c: ['18 in.', '24 in.', '12 in.', '36 in.'], w: '625.50.', r: '625.50' },
    { l: 'ev', q: 'Outdoors, the EV connector must be stored at least ___ above grade (unless listed otherwise).', c: ['24 in.', '18 in.', '12 in.', '48 in.'], w: '625.50.', r: '625.50' },
    { l: 'ev', q: 'EVSE is considered a ___ load.', c: ['Continuous', 'Noncontinuous', 'Intermittent', 'Motor'], w: '625.41.', r: '625.41' },
    { l: 'ev', q: 'Minimum branch-circuit breaker for a 48 A EV charger?', c: ['60 A', '50 A', '48 A', '70 A'], w: '48 × 1.25 = 60 A (625.41, 210.20(A)).', r: '625.41', v: 1, },
    { l: 'pv', q: 'The maximum dc voltage of a PV source circuit is based on the modules\' open-circuit voltage corrected for:', c: ['The lowest expected ambient temperature', 'The highest expected temperature', '25°C always', 'Noon sun'], w: '690.7(A).', r: '690.7(A)' },
    { l: 'pv', q: 'PV conductors are sized at what percent of module Isc (before correction and adjustment)?', c: ['156% (125% × 125%)', '125%', '100%', '200%'], w: '690.8(A) and (B).', r: '690.8(B)', v: 1, },
    { l: 'pv', q: 'Where are the rules for disconnects that isolate PV equipment like inverters?', c: ['690.15', '690.12', '690.7', '705.20'], w: '690.15.', r: '690.15', t: 'find' },
    { l: 'interconnect', q: 'A solar system can connect to a service on the ___ of the service disconnect.', c: ['Supply side', 'Load side only', 'Neutral bar', 'Grounding electrode'], w: '705.11(A)(2).', r: '705.11' },
    { l: 'interconnect', q: 'When a power source connects to a feeder, the feeder ampacity must be at least ___ of the power source output current.', c: ['125%', '100%', '120%', '150%'], w: '705.12(A)(1).', r: '705.12(A)' },
    { l: 'interconnect', q: 'Can one disconnecting means disconnect several power sources?', c: ['Yes', 'No', 'Only two', 'Only batteries'], w: '705.20.', r: '705.20' }
  ]
});
