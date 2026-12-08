// Seedling world map: country dots and regions (shared by index.html and log.html)
window.COUNTRIES = "NL,Netherlands,5.3,52.2;ES,Spain,-3.7,40.2;BE,Belgium,4.5,50.6;DE,Germany,10.4,51.2;FR,France,2.4,46.6;GB,United Kingdom,-2.0,53.5;IE,Ireland,-8.0,53.2;PT,Portugal,-8.2,39.6;IT,Italy,12.6,42.8;CH,Switzerland,8.2,46.8;AT,Austria,14.5,47.6;DK,Denmark,9.5,56.0;SE,Sweden,15.0,62.0;NO,Norway,9.0,61.5;FI,Finland,26.0,64.0;PL,Poland,19.4,52.0;CZ,Czechia,15.5,49.8;GR,Greece,22.0,39.5;RS,Serbia,20.9,44.0;RO,Romania,25.0,45.9;UA,Ukraine,31.2,49.0;TR,Türkiye,35.2,39.0;RU,Russia,90.0,61.0;MA,Morocco,-6.5,31.8;DZ,Algeria,2.6,28.0;EG,Egypt,30.8,26.8;NG,Nigeria,8.7,9.1;GH,Ghana,-1.0,7.9;SN,Senegal,-14.5,14.5;KE,Kenya,37.9,0.0;TZ,Tanzania,34.9,-6.4;ET,Ethiopia,40.5,9.1;UG,Uganda,32.3,1.4;CD,DR Congo,23.7,-2.9;ZA,South Africa,24.0,-29.0;NA,Namibia,17.1,-22.0;MG,Madagascar,46.9,-19.0;SA,Saudi Arabia,45.0,24.0;AE,UAE,54.0,24.0;IL,Israel,34.9,31.4;IR,Iran,53.7,32.4;PK,Pakistan,69.3,30.4;IN,India,78.9,22.0;NP,Nepal,84.1,28.4;BD,Bangladesh,90.4,23.7;LK,Sri Lanka,80.7,7.9;CN,China,104.2,35.9;MN,Mongolia,103.8,46.9;JP,Japan,138.3,36.2;KR,South Korea,127.8,36.0;TW,Taiwan,121.0,23.7;PH,Philippines,122.0,12.9;VN,Vietnam,106.3,15.5;TH,Thailand,101.0,15.9;MY,Malaysia,102.0,4.2;SG,Singapore,103.8,1.35;ID,Indonesia,113.9,-0.8;AU,Australia,134.0,-25.3;NZ,New Zealand,172.5,-41.3;US,United States,-98.6,39.8;CA,Canada,-106.3,56.1;MX,Mexico,-102.5,23.6;GT,Guatemala,-90.2,15.8;CR,Costa Rica,-84.0,9.7;CU,Cuba,-79.5,21.5;CO,Colombia,-74.3,4.6;VE,Venezuela,-66.6,6.4;EC,Ecuador,-78.2,-1.8;PE,Peru,-75.0,-9.2;BR,Brazil,-51.9,-10.0;BO,Bolivia,-64.7,-16.3;CL,Chile,-71.5,-33.0;AR,Argentina,-63.6,-38.4;UY,Uruguay,-55.8,-32.5;IS,Iceland,-19.0,64.9;SR,Suriname,-56.0,4.0;CW,Curaçao,-69.0,12.2;JM,Jamaica,-77.3,18.1;HU,Hungary,19.5,47.2;HR,Croatia,15.2,45.1;BG,Bulgaria,25.5,42.7;LT,Lithuania,23.9,55.2;EE,Estonia,25.0,58.6;TN,Tunisia,9.5,34.0;JO,Jordan,36.2,31.0;KZ,Kazakhstan,66.9,48.0;ZW,Zimbabwe,29.2,-19.0;RW,Rwanda,29.9,-1.9;CM,Cameroon,12.4,7.4;CI,Côte d'Ivoire,-5.5,7.5;MZ,Mozambique,35.5,-18.7;PG,Papua New Guinea,145.0,-6.3;FJ,Fiji,178.0,-17.7".split(";").map(r=>{const [c,n,lo,la]=r.split(",");return {c,n,x:(+lo+180)*2,y:(84-(+la))*1.9}});
window.REGION = {};
"NL ES BE DE FR GB IE PT IT CH AT DK SE NO FI PL CZ GR RS RO UA RU IS HU HR BG LT EE".split(" ").forEach(c=>REGION[c]="Europe");
"MA DZ EG NG GH SN KE TZ ET UG CD ZA NA MG TN ZW RW CM CI MZ".split(" ").forEach(c=>REGION[c]="Africa");
"TR SA AE IL IR JO".split(" ").forEach(c=>REGION[c]="Middle East");
"PK IN NP BD LK CN MN JP KR TW PH VN TH MY SG ID KZ".split(" ").forEach(c=>REGION[c]="Asia");
"US CA".split(" ").forEach(c=>REGION[c]="North America");
"MX GT CR CU CO VE EC PE BR BO CL AR UY SR CW JM".split(" ").forEach(c=>REGION[c]="Latin America & Caribbean");
"AU NZ PG FJ".split(" ").forEach(c=>REGION[c]="Oceania");
// Draws the dots into an <svg> and returns the countries with seeds, most first.
window.drawSeedMap = function (svg, byCountry) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const n = c => (byCountry[c] || [0])[0];
  const r = c => n(c) ? Math.min(16, 5 + Math.sqrt(n(c)) * 2) : 3.5;
  let h = '';
  for (const k of [...COUNTRIES].sort((a, b) => n(a.c) - n(b.c)))
    h += `<circle class="c${n(k.c) ? ' on' : ''}" cx="${k.x.toFixed(1)}" cy="${k.y.toFixed(1)}" r="${r(k.c).toFixed(1)}"><title>${esc(k.n)}${n(k.c) ? `: ${n(k.c)} seed${n(k.c) > 1 ? 's' : ''}, first on ${esc(byCountry[k.c][1])}` : ''}</title></circle>`;
  for (const k of COUNTRIES) if (n(k.c)) h += `<text x="${(k.x + r(k.c) + 3).toFixed(1)}" y="${(k.y + 3).toFixed(1)}">${esc(k.n)} ${n(k.c)}</text>`;
  svg.innerHTML = h;
  return COUNTRIES.filter(k => n(k.c)).map(k => ({...k, seeds: n(k.c), region: REGION[k.c] || 'Other'})).sort((a, b) => b.seeds - a.seeds);
};
