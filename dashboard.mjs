const Cesium = window.Cesium;
// 1. 새 읽기 전용 토큰을 아래 따옴표 안에 입력하세요.
Cesium.Ion.defaultAccessToken = window.KB_TOKEN;
const scenarios = [
  {
    "ft": 0,
    "area_km2": 0.0,
    "mean_depth_m": null,
    "exposed_records": 0,
    "estimated_records": 0,
    "partial_loss_usd": 0.0,
    "exposed_grids": 0,
    "priority_grids": 0,
    "priority_area_km2": 0.0,
    "priority_loss_usd": 0.0,
    "flood": null,
    "loss": null,
    "priority": null,
    "floor": 0
  },
  {
    "ft": 1,
    "area_km2": 0.003206,
    "mean_depth_m": 0.140254,
    "exposed_records": 0,
    "estimated_records": 0,
    "partial_loss_usd": 0.0,
    "exposed_grids": 0,
    "priority_grids": 0,
    "priority_area_km2": 0.0,
    "priority_loss_usd": 0.0,
    "flood": 6210253,
    "loss": null,
    "priority": null,
    "floor": 0
  },
  {
    "ft": 2,
    "area_km2": 0.012469,
    "mean_depth_m": 0.214039,
    "exposed_records": 0,
    "estimated_records": 0,
    "partial_loss_usd": 0.0,
    "exposed_grids": 0,
    "priority_grids": 0,
    "priority_area_km2": 0.0,
    "priority_loss_usd": 0.0,
    "flood": 6210257,
    "loss": null,
    "priority": null,
    "floor": 0
  },
  {
    "ft": 3,
    "area_km2": 0.332401,
    "mean_depth_m": 0.175047,
    "exposed_records": 17,
    "estimated_records": 10,
    "partial_loss_usd": 400597.45,
    "exposed_grids": 15,
    "priority_grids": 1,
    "priority_area_km2": 0.01,
    "priority_loss_usd": 67599.34,
    "flood": 6210259,
    "loss": 6210282,
    "priority": 6210288,
    "floor": 0
  },
  {
    "ft": 4,
    "area_km2": 1.421775,
    "mean_depth_m": 0.285393,
    "exposed_records": 329,
    "estimated_records": 189,
    "partial_loss_usd": 11618282.86,
    "exposed_grids": 102,
    "priority_grids": 8,
    "priority_area_km2": 0.08,
    "priority_loss_usd": 2610411.16,
    "flood": 6210263,
    "loss": 6210283,
    "priority": 6210291,
    "floor": 16
  },
  {
    "ft": 5,
    "area_km2": 2.263871,
    "mean_depth_m": 0.439142,
    "exposed_records": 841,
    "estimated_records": 544,
    "partial_loss_usd": 36667843.41,
    "exposed_grids": 174,
    "priority_grids": 16,
    "priority_area_km2": 0.159956,
    "priority_loss_usd": 8912979.03,
    "flood": 6210265,
    "loss": 6210284,
    "priority": 6210292,
    "floor": 146
  },
  {
    "ft": 6,
    "area_km2": 2.646297,
    "mean_depth_m": 0.663427,
    "exposed_records": 1157,
    "estimated_records": 903,
    "partial_loss_usd": 68711669.04,
    "exposed_grids": 200,
    "priority_grids": 19,
    "priority_area_km2": 0.19,
    "priority_loss_usd": 15449956.21,
    "flood": 6210269,
    "loss": 6210285,
    "priority": 6210293,
    "floor": 367
  }
];
const viewer = new Cesium.Viewer("cesiumContainer", {
 terrain: Cesium.Terrain.fromWorldTerrain(), animation:false, timeline:false,
 infoBox:false, selectionIndicator:true, geocoder:false, homeButton:false,
 sceneModePicker:false, navigationHelpButton:false, baseLayerPicker:false
});
viewer.scene.globe.depthTestAgainstTerrain = true;
const host=viewer.container;
const style=document.createElement('style');
style.textContent=`
#kbUI{position:absolute;inset:0;pointer-events:none;color:#edf3fa;font:13px Arial,sans-serif;z-index:5;--panel:rgba(15,25,42,.96);--muted:#b4c5d7}
#kbUI *{box-sizing:border-box} #kbUI .panel{pointer-events:auto;background:var(--panel);border:1px solid #405269;border-radius:10px;padding:14px;overflow:auto;box-shadow:0 3px 12px #0005}
#kbUI header{position:absolute;top:10px;left:10px;right:10px;height:62px;display:flex;align-items:center;justify-content:space-between;gap:12px}
#kbUI h1{font-size:19px;margin:0 0 4px;letter-spacing:.5px} #kbUI h2{font-size:13px;margin:0 0 10px;color:#dbe8f4} #kbUI small{color:var(--muted);line-height:1.4}
#kbUI .left{position:absolute;top:82px;left:10px;width:220px;bottom:150px} #kbUI .right{position:absolute;top:82px;right:10px;width:270px;bottom:150px}
#kbUI .bottom{position:absolute;bottom:28px;left:10px;right:10px;height:112px;display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 14px}
#kbUI .level{font-size:27px;font-weight:bold;color:#8bd4ff;margin:8px 0} #kbUI input[type=range]{width:100%;accent-color:#8bd4ff} #kbUI label{display:block;margin:8px 0;cursor:pointer} #kbUI input[type=checkbox]{accent-color:#8bd4ff}
#kbUI button{background:#30445d;color:white;border:1px solid #526981;border-radius:5px;padding:8px;cursor:pointer} #kbUI button:hover{background:#47627d} #kbUI hr{border:0;border-top:1px solid #405269;margin:12px 0}
#kbUI .metrics{display:grid;grid-template-columns:1fr 1fr;gap:7px} #kbUI .metric{background:#23354b;border-radius:6px;padding:8px;min-width:0} #kbUI .metric b{display:block;font-size:17px;margin-top:4px;overflow-wrap:anywhere} #kbUI .wide{grid-column:span 2} #kbUI .wide b{font-size:22px;color:#fbc65e}
#kbUI .legend{display:flex;align-items:center;gap:7px;margin:5px 0;font-size:11px} #kbUI .swatch{width:12px;height:12px;border-radius:2px;flex:none} #kbUI .chart{display:flex;align-items:flex-end;gap:5px;height:63px} #kbUI .barcol{flex:1;text-align:center;min-width:0;cursor:pointer} #kbUI .bar{margin:auto;width:70%;border-radius:2px 2px 0 0;background:#6c9fbe} #kbUI .barcol small{font-size:10px} #kbUI .chartval{font-size:9px;white-space:nowrap}
#kbUI .details{font-size:11px;line-height:1.5} #kbUI .details div{display:flex;justify-content:space-between;gap:5px;border-bottom:1px solid #ffffff12;padding:3px 0} #kbUI .details b{text-align:right;overflow-wrap:anywhere} #kbUI .status{font-size:11px;color:#9bd2f8;max-width:45%;text-align:right}
@media(max-width:900px){#kbUI .left{width:175px} #kbUI .right{width:225px} #kbUI .chartval{font-size:8px}} @media(max-width:650px){#kbUI .left{width:145px;padding:8px} #kbUI .right{width:160px;padding:8px} #kbUI .metrics{grid-template-columns:1fr} #kbUI .wide{grid-column:span 1} #kbUI h1{font-size:14px}}
`;
style.textContent += `
#kbUI header{overflow:hidden}
#kbUI .left,#kbUI .right{padding:10px}
#kbUI .metric{padding:6px}
#kbUI .metric b{font-size:16px}
#kbUI .wide b{font-size:21px}
#kbUI h2{margin-bottom:6px}
#kbUI hr{margin:8px 0}
#kbUI .level{font-size:23px}
#kbUI .chartval{color:#dce8f4;font-variant-numeric:tabular-nums}
`;
document.head.appendChild(style);
const ui=document.createElement('div');ui.id='kbUI';host.appendChild(ui);
ui.innerHTML=`<header class="panel"><div><h1>KEY BISCAYNE | RESILIENCE ATLAS</h1><small>해수면 상승에 따른 침수 피해 예측 및 대응 우선지역 선정 · 예비 분석</small></div><div id="status" class="status">지도 준비 중</div></header>
<section class="panel left"><h2>해수면 상승 시나리오</h2><div id="level" class="level"></div><input id="slider" type="range" min="0" max="6" step="1" value="0"><div style="display:flex;justify-content:space-between"><small>0ft</small><small>3ft</small><small>6ft</small></div><hr><h2>지도 표시 설정</h2><label><input id="floodToggle" type="checkbox" checked> 침수 영역</label><label><input id="lossToggle" type="checkbox" checked> 피해 주택</label><label><input id="priorityToggle" type="checkbox"> 우선 대응지역</label><label><input id="boundaryToggle" type="checkbox" checked> 행정구역 경계</label><button id="topView">수직 시점</button> <button id="sideView">3D 시점</button><hr><h2>범례</h2><div class="legend"><span class="swatch" style="background:linear-gradient(#bfe5ff,#102a68)"></span>침수심: 얕음 → 깊음</div><div class="legend"><span class="swatch" style="background:#e7b64d"></span>피해액 $5만 미만</div><div class="legend"><span class="swatch" style="background:#e67e22"></span>$5만~10만 미만</div><div class="legend"><span class="swatch" style="background:#c83232"></span>$10만 이상</div><div class="legend"><span class="swatch" style="background:#888"></span>산출 보류</div><div class="legend"><span class="swatch" style="background:#a71930"></span>우선 대응 후보 격자</div><div class="legend"><span class="swatch" style="background:#edaa55"></span>일반 피해 격자</div><div class="legend"><span class="swatch" style="background:#ffff00"></span>행정구역 경계</div><hr><small>기준 수위 MHHW · 0ft 대비 신규 침수<br>NOAA / USACE NSI / HAZUS 6.1 평균 피해율 / Miami-Dade GIS</small></section>
<section class="panel right"><h2>침수 피해 분석</h2><div class="metrics" id="metrics"></div><hr><h2>우선 대응 후보지역</h2><div class="metrics" id="priorityMetrics"></div><small>피해액 산출 가능 격자 중 상위 10% 후보</small><hr><h2>선택한 지도 객체</h2><div id="details" class="details">주택 또는 격자를 클릭하세요.</div></section>
<section class="panel bottom"><div><h2>시나리오별 예비 피해액 ($M)</h2><div class="chart" id="lossChart"></div></div><div><h2>시나리오별 신규 침수 면적 (km²)</h2><div class="chart" id="areaChart"></div></div></section>`;
const $=id=>ui.querySelector('#'+id);
const num=(v,d=0)=>v==null||!Number.isFinite(Number(v))?'—':Number(v).toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const money=v=>v==null?'산출 보류':'$'+num(v);
const metric=(label,value,wide=false)=>`<div class="metric ${wide?'wide':''}"><small>${label}</small><b>${value}</b></div>`;
function chart(id,key,ft,scale,d){const max=Math.max(...scenarios.map(s=>s[key]));$(id).innerHTML=scenarios.map(s=>`<div class="barcol" data-ft="${s.ft}" title="${s.ft}ft: ${num(s[key]/scale,d)}"><div class="chartval">${num(s[key]/scale,d)}</div><div class="bar" style="height:${max?Math.max(s[key]?2:0,36*s[key]/max):0}px;background:${s.ft===ft?'#fbc65e':'#6c9fbe'}"></div><small>${s.ft}ft</small></div>`).join('');}
function update(ft){const s=scenarios[ft];$('level').textContent=`+${(ft*.3048).toFixed(2)}m (${ft}ft)`;
$('metrics').innerHTML=metric('신규 침수 면적',num(s.area_km2,3)+' km²')+metric('평균 침수심',s.mean_depth_m==null?'—':num(s.mean_depth_m,3)+' m')+metric('지표면 침수 노출',num(s.exposed_records)+'건')+metric('1층 바닥 수위 도달',num(s.floor)+'건')+metric('피해액 산출',num(s.estimated_records)+'건')+metric('산출 보류',num(s.exposed_records-s.estimated_records)+'건')+metric('예비 직접 피해액',money(s.partial_loss_usd),true);
$('priorityMetrics').innerHTML=metric('노출 격자',num(s.exposed_grids)+'개')+metric('우선 후보 격자',num(s.priority_grids)+'개')+metric('후보 격자 면적',num(s.priority_area_km2,3)+' km²')+metric('피해액 집중 비율',s.partial_loss_usd?num(100*s.priority_loss_usd/s.partial_loss_usd,1)+'%':'—')+metric('후보지역 피해액',money(s.priority_loss_usd),true);chart('lossChart','partial_loss_usd',ft,1e6,2);chart('areaChart','area_km2',ft,1,3);}
function setView(pitch){viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(Cesium.Cartesian3.fromDegrees(-80.1645,25.6885),1800),{offset:new Cesium.HeadingPitchRange(0,Cesium.Math.toRadians(pitch),pitch===-90?6500:5500),duration:1.2});}
$('topView').onclick=()=>setView(-90);$('sideView').onclick=()=>setView(-45);setView(-90);
// 연구지역 경계 GeoJSON의 실제 경위도 범위 (WGS84).
const studyRect=Cesium.Rectangle.fromDegrees(-80.17873379132737,25.681688921931876,-80.15525719004778,25.702330812130967);
let active=0, busy=false, flood=null,loss=null,priority=null,boundary=null;
let tileReport=null;
function reportTiles(){
  if(busy || !tileReport || tileReport.ft!==active)return;
  const r=tileReport;
  const a=r.inside.size,b=r.outside.size,c=r.unknown.size;
  status(`${active}ft · 타일 오류: 연구범위 교차 ${a} / 외부 ${b} / 미분류 ${c}`);
  $('status').title='교차는 행정구역의 경계 사각형 기준이며 실제 침수 픽셀 누락을 확정하지 않습니다. 자세한 내용은 Console을 확인하세요.';
}
const kinds=new WeakMap();
function visibility(){if(flood)flood.show=$('floodToggle').checked;if(loss)loss.show=$('lossToggle').checked;if(priority)priority.show=$('priorityToggle').checked;if(boundary)boundary.show=$('boundaryToggle').checked;viewer.scene.requestRender();}
for(const id of ['floodToggle','lossToggle','priorityToggle','boundaryToggle'])$(id).onchange=visibility;
async function geo(id,opts={}){if(!id)return null;return Cesium.GeoJsonDataSource.load(await Cesium.IonResource.fromAssetId(id),{clampToGround:true,...opts});}
function status(t){$('status').textContent=t;}
async function show(ft){if(busy||!scenarios[ft])return;busy=true;$('slider').disabled=true;const s=scenarios[ft];let nl=null,ng=null,nf=null;let committed=false;status(`${ft}ft 연결 중…`);try{
const [provider,l,g]=await Promise.all([s.flood?Cesium.IonImageryProvider.fromAssetId(s.flood):null,geo(s.loss,{markerSize:12}),geo(s.priority)]);nl=l;ng=g;
const report={ft,inside:new Set(),outside:new Set(),unknown:new Set()};
if(provider){
  provider.errorEvent.addEventListener(e=>{
    let category='unknown', bounds=null;
    try {
      if([e.x,e.y,e.level].every(Number.isInteger)){
        const r=provider.tilingScheme.tileXYToRectangle(e.x,e.y,e.level);
        bounds=[r.west,r.south,r.east,r.north].map(Cesium.Math.toDegrees);
        category=Cesium.Rectangle.intersection(r,studyRect)?'inside':'outside';
      }
    }catch(err){console.warn('Tile bounds unavailable',err);}
    const key=`${e.level}/${e.x}/${e.y}`;
    if(!report[category].has(key)){
      report[category].add(key);
      console.warn('Flood tile diagnostic',{asset:s.flood,ft,key,category,bounds,httpStatus:e.error?.statusCode,message:e.message});
    }
    if(tileReport===report)reportTiles();
  });
  // 요청 범위를 연구지역 경계 사각형으로 제한 (빈 주변 영역 요청 감소 목적).
  nf=new Cesium.ImageryLayer(provider,{rectangle:studyRect});
  viewer.imageryLayers.add(nf);
  nf.alpha=.85;nf.show=false;
}
for(const [source,kind] of [[ng,'grid'],[nl,'house']])if(source){source.show=false;for(const entity of source.entities.values){kinds.set(entity,kind);if(entity.billboard){entity.billboard.scale=.7;entity.billboard.disableDepthTestDistance=Number.POSITIVE_INFINITY;}}await viewer.dataSources.add(source);}
if(flood)viewer.imageryLayers.remove(flood,true);if(loss)viewer.dataSources.remove(loss,true);if(priority)viewer.dataSources.remove(priority,true);
flood=nf;loss=nl;priority=ng;active=ft;tileReport=report;committed=true;viewer.selectedEntity=undefined;$('details').textContent='주택 또는 격자를 클릭하세요.';update(ft);visibility();status(`${ft}ft · 시나리오 연결 완료`);
}catch(e){console.error(e);if(!committed){if(nf)viewer.imageryLayers.remove(nf,true);for(const x of [nl,ng])if(x&&viewer.dataSources.contains(x))viewer.dataSources.remove(x,true);}status('연결 오류 · 토큰/Asset 권한 및 Console 확인');}finally{$('slider').value=active;$('slider').disabled=false;busy=false;if(committed && tileReport && (tileReport.inside.size+tileReport.outside.size+tileReport.unknown.size))reportTiles();}}
$('slider').onchange=()=>show(Number($('slider').value));for(const id of ['lossChart','areaChart'])$(id).onclick=e=>{const col=e.target.closest('[data-ft]');if(col)show(Number(col.dataset.ft));};
async function initBoundary(){try{boundary=await geo(6210207,{stroke:Cesium.Color.YELLOW,strokeWidth:3,fill:Cesium.Color.TRANSPARENT});function ring(h){if(!h)return;const p=h.positions;if(p?.length>1)boundary.entities.add({polyline:{positions:[...p,p[0]],width:3,material:Cesium.Color.YELLOW,clampToGround:true}});h.holes?.forEach(ring);}for(const e of [...boundary.entities.values])if(e.polygon){ring(e.polygon.hierarchy.getValue(viewer.clock.currentTime));e.polygon=undefined;}await viewer.dataSources.add(boundary);visibility();}catch(e){console.error('Boundary error',e);status('행정구역 경계 연결 오류');}}
function detailRow(label,value){const row=document.createElement('div'),a=document.createElement('span'),b=document.createElement('b');a.textContent=label;b.textContent=value;row.append(a,b);$('details').append(row);}
const handler=new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);handler.setInputAction(m=>{const picked=viewer.scene.drillPick(m.position).find(x=>x.id&&kinds.has(x.id));if(!picked)return;const e=picked.id,p=e.properties?.getValue(viewer.clock.currentTime)||{};$('details').replaceChildren();viewer.selectedEntity=e;
if(kinds.get(e)==='house'){detailRow('주택 ID',String(p.fd_id??'—'));detailRow('지표면 침수심',num(p.ground_flood_depth_m,3)+' m');detailRow('기초 높이',num(p.foundation_height_ft,2)+' ft');detailRow('유효 침수심',num(p.effective_depth_ft,2)+' ft');detailRow('건축물 가치',money(p.val_struct_usd));detailRow('피해율',p.damage_rate_pct==null?'—':num(p.damage_rate_pct,2)+'%');detailRow('예비 피해액',money(p.estimated_loss_usd));}else{detailRow('격자 ID',String(p.grid_id??'—'));detailRow('노출 주택',num(p.exposed_records)+'건');detailRow('산출 주택',num(p.estimated_records)+'건');detailRow('산출 보류',num(p.unestimated_records)+'건');detailRow('격자 내 피해액',money(p.partial_loss_usd));detailRow('우선 대응 후보',p.priority_candidate===true||p.priority_candidate==='true'?'해당':'미해당');detailRow('경계 내 면적',num(p.clipped_area_m2)+' m²');}},Cesium.ScreenSpaceEventType.LEFT_CLICK);
update(0);await show(0);await initBoundary();
try{viewer.scene.primitives.add(await Cesium.createOsmBuildingsAsync());}catch(e){console.warn('OSM buildings unavailable',e);}


// NWS active alerts: independent of the precomputed sea-level scenarios.
// Representative point lookup, not an exhaustive municipal-boundary search.
const nwsPoint = '25.6917,-80.1628';
const nwsUrl = `https://api.weather.gov/alerts/active?point=${nwsPoint}`;
const nwsBox = document.createElement('div');
nwsBox.id = 'nwsBox';
nwsBox.innerHTML = `<h2>실시간 기상특보 · NWS</h2>
<div id="nwsState" role="status" aria-live="polite">조회 준비 중</div>
<small id="nwsTime">아직 조회하지 않음</small>
<div style="display:flex;gap:6px;margin-top:7px"><button id="nwsRefresh">새로고침</button><a href="https://www.weather.gov/mfl/" target="_blank" rel="noopener noreferrer" style="color:#9bd2f8;align-self:center">공식 특보</a></div>
<label><input type="checkbox" id="nwsToggle" checked> 특보 구역 표시</label>
<div id="nwsItems"></div><small>대표 지점 기준 · 60초마다 조회 · 공식 대피 지침 우선. 특보 구역은 실제 침수 범위가 아닙니다.</small><hr>`;
ui.querySelector('.left').prepend(nwsBox);
style.textContent += `#kbUI #nwsState{font-weight:bold;line-height:1.5;margin:5px 0;overflow-wrap:anywhere} #kbUI #nwsItems{max-height:190px;overflow:auto} #kbUI #nwsItems details{background:#23354b;border-radius:5px;margin:6px 0;padding:6px;font-size:11px} #kbUI #nwsItems summary{cursor:pointer;font-weight:bold} #kbUI #nwsItems p{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0} #kbUI #nwsBox button{padding:5px 8px}`;
let nwsLayer = null, nwsBusy = false;
const nwsNames = {'Tornado Warning':'토네이도 경보','Tornado Watch':'토네이도 주의보','Hurricane Warning':'허리케인 경보','Hurricane Watch':'허리케인 주의보','Flash Flood Warning':'돌발홍수 경보','Flood Watch':'홍수 주의보','Flood Warning':'홍수 경보','Coastal Flood Warning':'해안 침수 경보','Storm Surge Warning':'폭풍해일 경보','Storm Surge Watch':'폭풍해일 주의보','Severe Thunderstorm Warning':'강한 뇌우 경보','Severe Thunderstorm Watch':'강한 뇌우 주의보','Tropical Storm Warning':'열대폭풍 경보'};
const nwsSeverity = {Extreme:4,Severe:3,Moderate:2,Minor:1,Unknown:0};
function nwsDate(v){const d=new Date(v);return v&&!Number.isNaN(d.getTime())?d.toLocaleString('ko-KR',{timeZone:'America/New_York',timeZoneName:'short'}):'미제공';}
function nwsClearLayer(){if(nwsLayer){viewer.dataSources.remove(nwsLayer,true);nwsLayer=null;}}
function nwsText(parent,tag,value){const n=document.createElement(tag);n.textContent=value;parent.appendChild(n);return n;}
async function refreshNws(){
 if(nwsBusy)return; nwsBusy=true; $('nwsRefresh').disabled=true;
 $('nwsState').textContent='NWS 조회 중…'; $('nwsState').style.color='#9bd2f8';
 const ctrl=new AbortController(); const timeout=setTimeout(()=>ctrl.abort(),15000);
 try{
  const res=await fetch(nwsUrl,{headers:{Accept:'application/geo+json'},signal:ctrl.signal,cache:'no-cache'});
  if(!res.ok)throw new Error(`HTTP ${res.status}`);
  const data=await res.json(); if(!Array.isArray(data.features))throw new Error('Invalid alert response');
  const features=data.features.filter(f=>f&&f.properties).sort((a,b)=>(nwsSeverity[b.properties.severity]??0)-(nwsSeverity[a.properties.severity]??0));
  const list=$('nwsItems'); list.replaceChildren(); nwsClearLayer();
  $('nwsTime').textContent='마지막 조회: '+nwsDate(new Date().toISOString());
  $('nwsState').textContent=features.length?`대표 지점 발효 특보 ${features.length}건`:'대표 지점 발효 특보 없음';
  $('nwsState').style.color=features.length?'#fbc65e':'#89d4ac';
  for(const f of features){const p=f.properties; const d=document.createElement('details');list.append(d);
   nwsText(d,'summary',`${nwsNames[p.event]||p.event||'기상특보'} · ${p.severity||'Unknown'}`);
   nwsText(d,'p',`원문 유형: ${p.event||'—'}\n발효: ${nwsDate(p.onset||p.effective)}\n종료: ${nwsDate(p.ends||p.expires)}\n대상: ${p.areaDesc||'미제공'}`);
   if(p.headline)nwsText(d,'p',p.headline);
   if(p.description)nwsText(d,'p',p.description);
   if(p.instruction)nwsText(d,'p','NWS 공식 행동 지침:\n'+p.instruction);
   if(!f.geometry)nwsText(d,'p','공간 경계 미제공: 목록에만 표시');
  }
  const polygons=features.filter(f=>['Polygon','MultiPolygon'].includes(f.geometry?.type)).map(f=>({type:'Feature',geometry:f.geometry,properties:{}}));
  if(polygons.length){try{const layer=await Cesium.GeoJsonDataSource.load({type:'FeatureCollection',features:polygons},{clampToGround:true,stroke:Cesium.Color.MAGENTA,strokeWidth:3,fill:Cesium.Color.MAGENTA.withAlpha(.23)});await viewer.dataSources.add(layer);nwsLayer=layer;nwsLayer.show=$('nwsToggle').checked;}catch(e){console.warn('NWS geometry unavailable',e);nwsText(list,'p','특보 목록은 정상 · 지도 경계 표시 실패');}}
 }catch(e){nwsClearLayer();$('nwsItems').replaceChildren();$('nwsState').textContent='특보 확인 불가 · 공식 사이트 확인';$('nwsState').style.color='#ff9b91';$('nwsTime').textContent='조회 실패: '+nwsDate(new Date().toISOString());console.warn('NWS request failed',e);}
 finally{clearTimeout(timeout);nwsBusy=false;$('nwsRefresh').disabled=false;viewer.scene.requestRender();}
}
$('nwsToggle').onchange=()=>{if(nwsLayer)nwsLayer.show=$('nwsToggle').checked;viewer.scene.requestRender();};
$('nwsRefresh').onclick=refreshNws;
void refreshNws();
const nwsTimer=setInterval(refreshNws,60000);
window.addEventListener('pagehide',()=>clearInterval(nwsTimer),{once:true});
// =====================================
// 방재시설 설치 후보지 추가
// =====================================

const defenseSource = new Cesium.CustomDataSource(
  "Defense Facilities"
);

await viewer.dataSources.add(defenseSource);

const defenseBox = document.createElement("div");

defenseBox.innerHTML = `
<hr>
<h2>방재시설 설치 검토</h2>

<label>
<input type="checkbox" id="defenseToggle" checked>
방재시설 후보지 표시
</label>

<button id="wallDraw">해안 방벽 그리기</button>
<button id="wallFinish">완료</button>

<button id="pumpCreate" style="margin-top:6px">
배수시설 후보 자동 생성
</button>

<button id="defenseClear" style="margin-top:6px">
후보지 초기화
</button>

<div id="defenseStatus"
style="margin-top:8px;color:#8bd4ff;font-size:11px">
방재시설 유형을 선택하세요.
</div>

<hr>

<div class="legend">
<span class="swatch" style="background:#ff9933"></span>
해안 방벽 후보
</div>

<div class="legend">
<span class="swatch" style="background:#32cd32"></span>
배수시설 검토 지점
</div>
`;

ui.querySelector(".left").appendChild(defenseBox);

let wallDrawing = false;
let wallPositions = [];
let wallPreview = null;

const defenseHandler =
  new Cesium.ScreenSpaceEventHandler(
    viewer.scene.canvas
  );

$("defenseToggle").onchange = () => {
  defenseSource.show = $("defenseToggle").checked;
};

$("wallDraw").onclick = () => {
  wallDrawing = true;
  wallPositions = [];

  wallPreview = defenseSource.entities.add({
    name: "해안 방벽 설치 후보",
    polyline: {
      positions: new Cesium.CallbackProperty(
        () => wallPositions, false
      ),
      width: 7,
      material: Cesium.Color.ORANGE,
      clampToGround: true
    }
  });

  $("defenseStatus").textContent =
    "서쪽 해안선을 따라 지도에서 클릭하세요.";
};

defenseHandler.setInputAction(event => {
  if (!wallDrawing) return;

  const ray = viewer.camera.getPickRay(
    event.position
  );

  if (!ray) return;

  const position = viewer.scene.globe.pick(
    ray, viewer.scene
  );

  if (!Cesium.defined(position)) return;

  wallPositions.push(position);

  $("defenseStatus").textContent =
    "선택한 방벽 지점: " + wallPositions.length;

}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

$("wallFinish").onclick = () => {
  if (!wallDrawing) return;

  if (wallPositions.length < 2) {
    defenseSource.entities.remove(wallPreview);
  } else {
    wallPreview.polyline.positions =
      wallPositions.slice();
  }

  wallDrawing = false;

  $("defenseStatus").textContent =
    "방벽 후보 구간 지정 완료";
};

// 6ft 우선 대응 격자 기반 배수시설 검토

$("pumpCreate").onclick = async () => {

  $("pumpCreate").disabled = true;

  $("defenseStatus").textContent =
    "6ft 우선 대응 격자 분석 중...";

  try {

    const grids = await geo(6210293);

    for (const entity of [
      ...defenseSource.entities.values
    ]) {
      if (entity.name === "배수시설 검토 지점") {
        defenseSource.entities.remove(entity);
      }
    }

    let count = 0;

    for (const entity of grids.entities.values) {

      if (!entity.polygon) continue;

      const props =
        entity.properties?.getValue(
          viewer.clock.currentTime
        ) || {};

      if (
        props.priority_candidate !== true &&
        props.priority_candidate !== "true"
      ) continue;

      const hierarchy =
        entity.polygon.hierarchy.getValue(
          viewer.clock.currentTime
        );

      const positions = hierarchy.positions;

      if (!positions || positions.length < 3) {
        continue;
      }

      const center =
        Cesium.BoundingSphere.fromPoints(
          positions
        ).center;

      const location =
        Cesium.Cartographic.fromCartesian(center);

      defenseSource.entities.add({
        name: "배수시설 검토 지점",

        position: Cesium.Cartesian3.fromRadians(
          location.longitude,
          location.latitude
        ),

        point: {
          pixelSize: 12,
          color: Cesium.Color.LIME,
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2,
          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,
          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        }
      });

      count++;
    }

    $("defenseStatus").textContent =
      `배수시설 검토 지점 ${count}개 생성 완료`;

  } catch (error) {

    console.error(error);

    $("defenseStatus").textContent =
      "격자 연결 오류: Asset 권한 확인";

  } finally {

    $("pumpCreate").disabled = false;

  }
};

$("defenseClear").onclick = () => {

  defenseSource.entities.removeAll();

  wallDrawing = false;
  wallPositions = [];
  wallPreview = null;

  $("defenseStatus").textContent =
    "방재시설 후보지 초기화 완료";
};

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-9";
  // =====================================
// REV-10 방재 투자 우선순위 분석
// =====================================

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-10";

ui.querySelector("header small").textContent =
  "해수면 상승에 따른 침수 피해 예측 및 방재 투자 우선순위 분석";

const revisionLabels = {
  "방재시설 설치 검토": "방재 투자 우선순위",
  "방재시설 후보지 표시": "방재 보강 후보지역 표시",
  "해안 방벽 그리기": "해안 보강 구간 지정",
  "해안 방벽 후보": "해안 방재 보강 검토 구간",
  "배수시설 후보 자동 생성": "배수 개선 우선지역 분석",
  "배수시설 검토 지점": "배수 개선 우선지역"
};

const revisionWalker = document.createTreeWalker(
  ui, NodeFilter.SHOW_TEXT
);

let revisionNode;

while (revisionNode = revisionWalker.nextNode()) {
  for (const [oldText, newText] of
    Object.entries(revisionLabels)) {
    revisionNode.nodeValue =
      revisionNode.nodeValue.replaceAll(oldText, newText);
  }
}

const revisionNote = document.createElement("div");

revisionNote.innerHTML = `
<hr>
<h2>방재 보강 검토 기준</h2>

<small>
<b>해안지역</b><br>
해안 인접성 및 침수 피해 분포를 고려한
방벽 점검·보강 검토 구간<br><br>

<b>내륙지역</b><br>
6ft 시나리오의 피해액 산출 가능 격자 중
상위 10% 지역을 개선 우선지역으로 선정
<br><br>

<b>6ft 분석 결과</b><br>
우선 검토지역: 19개 격자<br>
후보지역 면적: 0.190 km²<br>
후보지역 피해액: $15,449,956<br>
피해액 집중 비율: 22.5%
<br><br>

<b>분석의 한계</b><br>
기존 방재시설의 정확한 위치, 높이,
배수 용량 및 보강 효과는 미검증.
실제 시공 위치가 아닌 투자 검토 후보지역임.
</small>
`;

ui.querySelector(".left").appendChild(revisionNote);

$("pumpCreate").addEventListener("click", () => {
  $("defenseToggle").checked = true;
  defenseSource.show = true;
});
// =====================================
// REV-11 기존 방재시설 GIS 연동
// =====================================

const stormwaterURL =
  "https://services2.arcgis.com/YEffcnRB1mRYUPKT/ArcGIS/rest/services/VKB_Stormwater_WFL1/FeatureServer";

const existingFacilities = [
  {id: 0, name: "역류 방지시설", color: "#FFFF00"},
  {id: 2, name: "배수정", color: "#00FFFF"},
  {id: 4, name: "우수 배출구", color: "#00BFFF"},
  {id: 5, name: "배수 펌프장", color: "#DA70D6"},
  {id: 7, name: "우수 배수관", color: "#4169E1"}
];

const facilityBox = document.createElement("div");

facilityBox.innerHTML = `
<hr>
<h2>기존 방재시설 GIS</h2>
<small>Village of Key Biscayne · 공식 GIS</small>
<div id="facilityStatus">데이터 조회 준비 중</div>
${existingFacilities.map(f => `
<label>
<input type="checkbox" id="facility${f.id}" checked>
<span style="color:${f.color}">●</span>
${f.name}
</label>
`).join("")}
<hr>
<small>
기존 시설과 미래 침수 피해 집중지역의
공간적 분포 비교
</small>
`;

ui.querySelector(".left").appendChild(facilityBox);

async function loadExistingFacility(f) {

  const url = stormwaterURL + "/" + f.id +
    "/query?where=1%3D1" +
    "&outFields=*" +
    "&returnGeometry=true" +
    "&outSR=4326&f=json";

  const response = await fetch(url, {signal: AbortSignal.timeout(20000)});

  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message);
  }

  if (data.exceededTransferLimit) {
    throw new Error("조회 한도 초과");
  }

  if (!Array.isArray(data.features)) {
    throw new Error("시설 데이터 없음");
  }

  const source = new Cesium.CustomDataSource(f.name);

  const color = Cesium.Color.fromCssColorString(
    f.color
  );

  for (const feature of data.features) {

    const g = feature.geometry;

    if (!g) continue;

    // 점 형태의 시설
    if (Number.isFinite(g.x) &&
        Number.isFinite(g.y)) {

      source.entities.add({
        name: "기존 " + f.name,

        position: Cesium.Cartesian3.fromDegrees(
          g.x, g.y
        ),

        point: {
          pixelSize: f.id === 5 ? 15 : 9,
          color: color,
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 1.5,
          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,
          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        }
      });
    }

    // 선 형태의 배수관
    if (g.paths) {

      for (const path of g.paths) {

        if (path.length < 2) continue;

        const coords = path.flatMap(
          p => [p[0], p[1]]
        );

        source.entities.add({
          name: "기존 " + f.name,

          polyline: {
            positions:
              Cesium.Cartesian3.fromDegreesArray(
                coords
              ),
            width: 3,
            material: color,
            clampToGround: true
          }
        });
      }
    }
  }

  await viewer.dataSources.add(source);

  $("facility" + f.id).onchange = () => {
    source.show = $("facility" + f.id).checked;
    viewer.scene.requestRender();
  };

  source.show = $("facility" + f.id).checked;

  return {
    name: f.name,
    count: data.features.length
  };
}

$("facilityStatus").textContent =
  "공식 GIS 데이터 불러오는 중...";

const facilityResults = await Promise.allSettled(
  existingFacilities.map(loadExistingFacility)
);

$("facilityStatus").textContent = "";

facilityResults.forEach((result, i) => {

  const line = document.createElement("div");

  line.style.fontSize = "11px";
  line.style.marginTop = "4px";

  if (result.status === "fulfilled") {

    line.style.color = "#89d4ac";

    line.textContent =
      result.value.name + ": " +
      result.value.count + "건 조회";

  } else {

    line.style.color = "#ff9b91";

    line.textContent =
      existingFacilities[i].name + ": 연결 실패";

    console.error(result.reason);
  }

  $("facilityStatus").appendChild(line);
});

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-11";

viewer.scene.requestRender();
// =====================================
// REV-12 방재시설 최단거리 공간분석
// =====================================

const distanceSource = new Cesium.CustomDataSource(
  "Facility Distance Analysis"
);

await viewer.dataSources.add(distanceSource);

const distanceBox = document.createElement("div");

distanceBox.innerHTML = `
<hr>
<h2>방재시설 공간분석</h2>

<small>
6ft 피해 집중지역과 기존 방재시설 간
최단거리 분석
</small>

<button id="runDistance" style="margin-top:8px">
최단거리 분석 실행
</button>

<button id="exportDistance" style="margin-top:6px">
분석 결과 CSV 저장
</button>

<label>
<input type="checkbox" id="distanceToggle" checked>
최단거리 연결선 표시
</label>

<div id="distanceStatus"
style="margin-top:8px;font-size:11px;color:#8bd4ff">
분석 실행 전
</div>

<div id="distanceResults"
style="max-height:350px;overflow:auto">
</div>

<small>
직선거리 기반 공간분석이며 실제 배수관망의
연결성이나 시설의 처리 용량을 의미하지 않음.
</small>
`;

ui.querySelector(".left").appendChild(distanceBox);

let distanceRows = [];

// 기존 GIS 시설 데이터 가져오기

function getFacilityEntities(name) {

  const sources = viewer.dataSources.getByName(name);

  return sources.flatMap(
    source => source.entities.values
  );
}

// 격자 중심 기준 지역 좌표계

function localTransform(center) {

  return Cesium.Matrix4.inverseTransformation(
    Cesium.Transforms.eastNorthUpToFixedFrame(center),
    new Cesium.Matrix4()
  );
}

function localXY(matrix, position) {

  return Cesium.Matrix4.multiplyByPoint(
    matrix,
    position,
    new Cesium.Cartesian3()
  );
}

// 가장 가까운 점 형태 시설 계산

function nearestPoint(center, entities) {

  const matrix = localTransform(center);

  let best = {
    distance: Infinity,
    position: null
  };

  for (const entity of entities) {

    const position = entity.position?.getValue(
      viewer.clock.currentTime
    );

    if (!position) continue;

    const p = localXY(matrix, position);

    const distance = Math.hypot(p.x, p.y);

    if (distance < best.distance) {

      best = {
        distance: distance,
        position: position
      };
    }
  }

  return best;
}

// 가장 가까운 배수관 선분 계산

function nearestPipe(center, entities) {

  const matrix = localTransform(center);

  let best = {
    distance: Infinity,
    position: null
  };

  for (const entity of entities) {

    const positions =
      entity.polyline?.positions.getValue(
        viewer.clock.currentTime
      );

    if (!positions || positions.length < 2) continue;

    for (let i = 0; i < positions.length - 1; i++) {

      const a = localXY(matrix, positions[i]);

      const b = localXY(matrix, positions[i + 1]);

      const dx = b.x - a.x;
      const dy = b.y - a.y;

      const length2 = dx * dx + dy * dy;

      const t = length2 === 0 ? 0 :
        Math.max(0, Math.min(1,
          -(a.x * dx + a.y * dy) / length2
        ));

      const x = a.x + t * dx;
      const y = a.y + t * dy;

      const distance = Math.hypot(x, y);

      if (distance < best.distance) {

        best = {
          distance: distance,

          position: Cesium.Cartesian3.lerp(
            positions[i],
            positions[i + 1],
            t,
            new Cesium.Cartesian3()
          )
        };
      }
    }
  }

  return best;
}

function distanceValue(result) {

  return Number.isFinite(result.distance)
    ? Math.round(result.distance)
    : null;
}

function distanceLabel(value) {

  return value === null
    ? "자료 없음"
    : value.toLocaleString() + " m";
}

// 공간분석 실행

$("runDistance").onclick = async () => {

  $("runDistance").disabled = true;

  $("distanceStatus").textContent =
    "6ft 우선 대응지역 분석 중...";

  try {

    distanceSource.entities.removeAll();

    distanceRows = [];

    const grids = await geo(6210293);

    const pumps =
      getFacilityEntities("배수 펌프장");

    const wells =
      getFacilityEntities("배수정");

    const pipes =
      getFacilityEntities("우수 배수관");

    const outfalls =
      getFacilityEntities("우수 배출구");

    const backflows =
      getFacilityEntities("역류 방지시설");

    for (const entity of grids.entities.values) {

      const props = entity.properties?.getValue(
        viewer.clock.currentTime
      ) || {};

      if (
        props.priority_candidate !== true &&
        props.priority_candidate !== "true"
      ) continue;

      if (!entity.polygon) continue;

      const hierarchy =
        entity.polygon.hierarchy.getValue(
          viewer.clock.currentTime
        );

      const positions = hierarchy?.positions;

      if (!positions || positions.length < 3) continue;

      const rawCenter =
        Cesium.BoundingSphere.fromPoints(
          positions
        ).center;

      const location =
        Cesium.Cartographic.fromCartesian(rawCenter);

      const center =
        Cesium.Cartesian3.fromRadians(
          location.longitude,
          location.latitude
        );

      const pump = nearestPoint(center, pumps);
      const well = nearestPoint(center, wells);
      const pipe = nearestPipe(center, pipes);
      const outfall = nearestPoint(center, outfalls);
      const backflow = nearestPoint(center, backflows);

      const row = {
        grid: props.grid_id ?? distanceRows.length + 1,

        longitude: Cesium.Math.toDegrees(
          location.longitude
        ),

        latitude: Cesium.Math.toDegrees(
          location.latitude
        ),

        loss: props.partial_loss_usd == null ||
          props.partial_loss_usd === ""
          ? null : Number(props.partial_loss_usd),

        pump: distanceValue(pump),

        well: distanceValue(well),

        pipe: distanceValue(pipe),

        outfall: distanceValue(outfall),

        backflow: distanceValue(backflow)
      };

      distanceRows.push(row);

      // 가장 가까운 배수 펌프장 연결선

      if (pump.position) {

        distanceSource.entities.add({

          name: "최근접 배수 펌프장 거리",

          polyline: {
            positions: [center, pump.position],
            width: 2,

            material:
              new Cesium.PolylineDashMaterialProperty({
                color: Cesium.Color.MAGENTA
              }),

            clampToGround: true
          }
        });
      }

      // 가장 가까운 배수관 연결선

      if (pipe.position) {

        distanceSource.entities.add({

          name: "최근접 배수관 거리",

          polyline: {
            positions: [center, pipe.position],
            width: 3,
            material: Cesium.Color.CYAN,
            clampToGround: true
          }
        });
      }

      // 격자 중심점 표시

      distanceSource.entities.add({

        name: "방재 투자 우선 검토지역",

        position: center,

        point: {
          pixelSize: 12,
          color: Cesium.Color.LIME,
          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2,

          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,

          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        }
      });
    }

    distanceRows.sort(
      (a, b) => (b.loss ?? -1) - (a.loss ?? -1)
    );

    const resultPanel = $("distanceResults");

    resultPanel.replaceChildren();

    function average(key) {

      const values = distanceRows
        .map(r => r[key])
        .filter(v => v !== null);

      if (!values.length) return null;

      return Math.round(
        values.reduce((a, b) => a + b, 0) /
        values.length
      );
    }

    const summary = document.createElement("div");

    summary.style.fontSize = "11px";
    summary.style.lineHeight = "1.8";

    summary.innerHTML = `
      <hr>
      <b>평균 최단거리</b><br>
      펌프장: ${distanceLabel(average("pump"))}<br>
      배수정: ${distanceLabel(average("well"))}<br>
      배수관: ${distanceLabel(average("pipe"))}<br>
      배출구: ${distanceLabel(average("outfall"))}<br>
      역류 방지시설:
      ${distanceLabel(average("backflow"))}<hr>
    `;

    resultPanel.appendChild(summary);

    distanceRows.forEach((row, index) => {

      const card = document.createElement("div");

      card.style.cssText =
        "background:#23354b;padding:8px;" +
        "margin:6px 0;border-radius:5px;" +
        "font-size:11px;line-height:1.7;";

      card.innerHTML = `
        <b>피해액 순위 ${index + 1}위</b><br>
        예상 피해액:
        ${row.loss === null
          ? "산출 보류"
          : "$" + row.loss.toLocaleString()}<br>

        펌프장: ${distanceLabel(row.pump)}<br>
        배수정: ${distanceLabel(row.well)}<br>
        배수관: ${distanceLabel(row.pipe)}<br>
        배출구: ${distanceLabel(row.outfall)}<br>
        역류 방지시설:
        ${distanceLabel(row.backflow)}
      `;

      const button = document.createElement("button");

      button.textContent = "위치 확인";

      button.onclick = () => {

        viewer.camera.flyTo({

          destination:
            Cesium.Cartesian3.fromDegrees(
              row.longitude,
              row.latitude,
              650
            ),

          orientation: {
            heading: 0,
            pitch: Cesium.Math.toRadians(-90),
            roll: 0
          }
        });
      };

      card.appendChild(button);

      resultPanel.appendChild(card);
    });

    $("distanceStatus").textContent =
      `우선 대응지역 ${distanceRows.length}개 분석 완료`;

    distanceSource.show =
      $("distanceToggle").checked;

  } catch (error) {

    console.error(error);

    $("distanceStatus").textContent =
      "분석 실패: Console 확인";

  } finally {

    $("runDistance").disabled = false;

    viewer.scene.requestRender();
  }
};

$("distanceToggle").onchange = () => {

  distanceSource.show =
    $("distanceToggle").checked;

  viewer.scene.requestRender();
};

// CSV 분석 결과 다운로드

$("exportDistance").onclick = () => {

  if (!distanceRows.length) {

    $("distanceStatus").textContent =
      "먼저 최단거리 분석을 실행하세요.";

    return;
  }

  const header = [
    "Rank",
    "Grid_ID",
    "Longitude",
    "Latitude",
    "Loss_USD",
    "Pump_Distance_m",
    "Well_Distance_m",
    "Pipe_Distance_m",
    "Outfall_Distance_m",
    "Backflow_Distance_m"
  ];

  const rows = distanceRows.map((r, i) => [
    i + 1,
    r.grid,
    r.longitude,
    r.latitude,
    r.loss,
    r.pump,
    r.well,
    r.pipe,
    r.outfall,
    r.backflow
  ]);

  const csv = [header, ...rows]
    .map(row => row.map(v =>
      '"' + String(v ?? "").replaceAll('"', '""') + '"'
    ).join(","))
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csv],
    {type: "text/csv;charset=utf-8"}
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download =
    "Key_Biscayne_Facility_Distance_6ft.csv";

  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-12";
  // ========================================
// REV-13 침수 위험도 및 복합 위험 분석
// ========================================

// 연구용 분석 기준
const riskDepthThreshold = 0.5;
const riskLossThreshold = 100000;

// 위험도 분석 레이어 생성
const physicalRiskSource =
  new Cesium.CustomDataSource("침수 위험도");

const compoundRiskSource =
  new Cesium.CustomDataSource("복합 위험지역");

await viewer.dataSources.add(physicalRiskSource);
await viewer.dataSources.add(compoundRiskSource);

// 기존 분석의 한계 문구 삭제
if (typeof revisionNote !== "undefined") {

  revisionNote.innerHTML =
    revisionNote.innerHTML.replace(
      /<b>분석의 한계<\/b>[\s\S]*?(?=<\/small>)/,
      ""
    );

}

// 화면 제목 변경
ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-13";

ui.querySelector("header small").textContent =
  "해수면 상승에 따른 복합 침수 위험 및 방재 투자 우선순위 분석";

// ========================================
// 침수 위험도 메뉴
// ========================================

const riskBox = document.createElement("div");

riskBox.innerHTML = `
<hr>

<h2>침수 위험도 분석</h2>

<small>지표면 침수심 기준 · 연구용 분류</small>

<label>
<input type="checkbox" id="physicalRiskToggle">
주택별 침수 위험도 표시
</label>

<label>
<input type="checkbox" id="highRiskOnly">
고위험 침수 주택만 표시
</label>

<label>
<input type="checkbox" id="compoundRiskToggle">
복합 위험 주택 표시
</label>

<hr>

<h2>침수 위험도 범례</h2>

<div class="legend">
<span class="swatch" style="background:#bfe5ff"></span>
낮음: 0~0.3m 미만
</div>

<div class="legend">
<span class="swatch" style="background:#60a5fa"></span>
보통: 0.3~0.5m 미만
</div>

<div class="legend">
<span class="swatch" style="background:#2563eb"></span>
높음: 0.5~1.0m 미만
</div>

<div class="legend">
<span class="swatch" style="background:#102a68"></span>
매우 높음: 1.0m 이상
</div>

<div class="legend">
<span class="swatch" style="background:#c084fc"></span>
복합 위험 주택
</div>

<small>
복합 위험 기준:<br>
침수심 0.5m 이상 및 피해액 $100,000 이상
</small>

<hr>

<h2>침수 위험도 분석 결과</h2>

<div id="riskMetrics" class="metrics"></div>

<div id="riskStatus"
style="margin-top:8px;font-size:11px;color:#8bd4ff">
시나리오 분석 준비 중
</div>
`;

ui.querySelector(".left").appendChild(riskBox);

// ========================================
// 침수 위험도 분류
// ========================================

function classifyFloodRisk(depth) {

  if (depth < 0.3) {
    return {
      level: "낮음",
      color: "#bfe5ff",
      rank: 1
    };
  }

  if (depth < 0.5) {
    return {
      level: "보통",
      color: "#60a5fa",
      rank: 2
    };
  }

  if (depth < 1.0) {
    return {
      level: "높음",
      color: "#2563eb",
      rank: 3
    };
  }

  return {
    level: "매우 높음",
    color: "#102a68",
    rank: 4
  };
}

// ========================================
// 숫자 데이터 처리
// ========================================

function riskNumber(value) {

  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return null;
  }

  const n = Number(value);

  return Number.isFinite(n) ? n : null;
}

// ========================================
// 침수 및 복합 위험 분석 실행
// ========================================

function updateFloodRiskAnalysis() {

  physicalRiskSource.entities.removeAll();
  compoundRiskSource.entities.removeAll();

  const counts = {
    low: 0,
    medium: 0,
    high: 0,
    veryHigh: 0,
    compound: 0,
    missingDepth: 0,
    missingLoss: 0
  };

  let compoundLoss = 0;

  const highOnly = $("highRiskOnly").checked;

  const houses = loss
    ? loss.entities.values
    : [];

  for (const entity of houses) {

    const properties =
      entity.properties?.getValue(
        viewer.clock.currentTime
      ) || {};

    const position =
      entity.position?.getValue(
        viewer.clock.currentTime
      );

    const depth = riskNumber(
      properties.ground_flood_depth_m
    );

    const damage = riskNumber(
      properties.estimated_loss_usd
    );

    if (depth === null || depth < 0) {
      counts.missingDepth++;
      continue;
    }

    if (depth === 0) continue;

    const risk = classifyFloodRisk(depth);

    if (risk.rank === 1) counts.low++;
    if (risk.rank === 2) counts.medium++;
    if (risk.rank === 3) counts.high++;
    if (risk.rank === 4) counts.veryHigh++;

    if (damage === null) counts.missingLoss++;

    const isCompound =
      depth >= riskDepthThreshold &&
      damage !== null &&
      damage >= riskLossThreshold;

    if (isCompound) {
      counts.compound++;
      compoundLoss += damage;
    }

    if (!position) continue;

    // 침수 위험도별 색상 표시

    if (!highOnly || risk.rank >= 3) {

      const riskEntity =
        physicalRiskSource.entities.add({

        name: "침수 위험도: " + risk.level,

        position: position,

        properties: properties,

        point: {
          pixelSize: risk.rank >= 3 ? 11 : 8,

          color:
            Cesium.Color.fromCssColorString(
              risk.color
            ),

          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 1,

          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,

          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        }
      });

      // 기존 주택 클릭 상세정보 연동
      kinds.set(riskEntity, "house");
    }

    // 침수심과 경제적 피해가 모두 높은 주택

    if (isCompound) {

      const compoundEntity =
        compoundRiskSource.entities.add({

        name: "복합 위험 우선 검토 주택",

        position: position,

        properties: properties,

        point: {

          pixelSize: 16,

          color:
            Cesium.Color.fromCssColorString(
              "#c084fc"
            ),

          outlineColor: Cesium.Color.WHITE,
          outlineWidth: 2,

          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,

          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        }
      });

      kinds.set(compoundEntity, "house");
    }
  }

  // ======================================
  // 분석 결과 출력
  // ======================================

  $("riskMetrics").innerHTML =

    metric(
      "낮은 위험",
      num(counts.low) + "건"
    ) +

    metric(
      "보통 위험",
      num(counts.medium) + "건"
    ) +

    metric(
      "높은 위험",
      num(counts.high) + "건"
    ) +

    metric(
      "매우 높은 위험",
      num(counts.veryHigh) + "건"
    ) +

    metric(
      "고위험 침수 주택",
      num(counts.high + counts.veryHigh) + "건"
    ) +

    metric(
      "복합 위험 주택",
      num(counts.compound) + "건"
    ) +

    metric(
      "복합 위험 주택 피해액",
      money(compoundLoss),
      true
    );

  $("riskStatus").textContent =
    `${active}ft 분석 완료 · ` +
    `침수심 자료 없음 ${counts.missingDepth}건 · ` +
    `피해액 미산출 ${counts.missingLoss}건`;

  physicalRiskSource.show =
    $("physicalRiskToggle").checked;

  compoundRiskSource.show =
    $("compoundRiskToggle").checked;

  viewer.scene.requestRender();
}

// ========================================
// 체크박스 설정
// ========================================

$("physicalRiskToggle").onchange = () => {

  // 경제적 피해색과 침수 위험색의 혼동 방지

  if ($("physicalRiskToggle").checked) {

    $("lossToggle").checked = false;

    visibility();
  }

  updateFloodRiskAnalysis();
};

$("highRiskOnly").onchange = () => {

  if ($("highRiskOnly").checked) {

    $("physicalRiskToggle").checked = true;
    $("lossToggle").checked = false;

    visibility();
  }

  updateFloodRiskAnalysis();
};

$("compoundRiskToggle").onchange = () => {

  compoundRiskSource.show =
    $("compoundRiskToggle").checked;

  viewer.scene.requestRender();
};

// 경제적 피해 주택 선택 시
// 침수 위험도 색상은 자동 해제

$("lossToggle").addEventListener("change", () => {

  if ($("lossToggle").checked) {

    $("physicalRiskToggle").checked = false;
    $("highRiskOnly").checked = false;

    physicalRiskSource.show = false;
  }

  viewer.scene.requestRender();
});

// ========================================
// 시나리오 변경 자동 감지
// ========================================

let previousRiskScenario = active;

const riskObserver = new MutationObserver(() => {

  if (previousRiskScenario !== active) {

    previousRiskScenario = active;

    updateFloodRiskAnalysis();
  }
});

riskObserver.observe($("metrics"), {
  childList: true,
  subtree: true
});

// 초기 분석 실행

updateFloodRiskAnalysis();

// 페이지 종료 시 정리

window.addEventListener("pagehide", () => {

  riskObserver.disconnect();

}, {once: true});
// ========================================
// REV-14 최종 UI 정리
// ========================================

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-14";

ui.querySelector("header small").textContent =
  "해수면 상승에 따른 복합 침수 위험 및 방재 투자 우선순위 분석";

// ========================================
// UI 디자인 개선
// ========================================

style.textContent += `

#kbUI .left {
  width: 265px;
  padding: 10px;
}

#kbUI .right {
  width: 275px;
}

#kbUI .panel {
  scrollbar-width: thin;
  scrollbar-color: #526981 transparent;
}

#kbUI .finalSection {
  border: 1px solid #405269;
  border-radius: 7px;
  background: #19283b;
  margin-bottom: 8px;
  overflow: hidden;
}

#kbUI .finalSection > summary {
  cursor: pointer;
  list-style: none;
  padding: 11px 9px;
  font-weight: bold;
  font-size: 12px;
  color: #dbe8f4;
  background: #23354b;
}

#kbUI .finalSection > summary::-webkit-details-marker {
  display: none;
}

#kbUI .finalSection > summary::after {
  content: "＋";
  float: right;
  color: #8bd4ff;
}

#kbUI .finalSection[open] > summary::after {
  content: "－";
}

#kbUI .finalSection .sectionBody {
  padding: 10px;
}

#kbUI .finalSection h2 {
  font-size: 12px;
}

#kbUI .finalSection button {
  margin-top: 4px;
}

#kbUI .finalSection label {
  font-size: 12px;
  line-height: 1.5;
}

#kbUI .finalSection small {
  font-size: 11px;
}

#kbUI .finalSection .metric b {
  font-size: 15px;
}

#kbUI .finalSection .wide b {
  font-size: 18px;
}

#kbUI .left > hr {
  display: none;
}

@media(max-width:900px) {
  #kbUI .left { width: 210px; }
  #kbUI .right { width: 225px; }
}

`;

// ========================================
// 분석의 한계 문구 제거
// ========================================

if (typeof revisionNote !== "undefined") {
  revisionNote.innerHTML =
    revisionNote.innerHTML.replace(
      /<b>분석의 한계<\/b>[\s\S]*?(?=<\/small>)/,
      ""
    );
}

// ========================================
// 기존 UI 요소 확보
// ========================================

const finalLeftPanel = ui.querySelector(".left");

const finalOriginalNodes =
  Array.from(finalLeftPanel.childNodes);

const finalNws = $("nwsBox");

const finalDefense =
  $("defenseToggle")?.closest("label")?.parentElement;

const finalFacility =
  $("facilityStatus")?.parentElement;

const finalDistance =
  $("distanceStatus")?.parentElement;

const finalRisk =
  $("riskMetrics")?.parentElement;

const finalScenarioHeading =
  Array.from(finalLeftPanel.children).find(
    e => e.tagName === "H2" &&
    e.textContent.includes("해수면 상승 시나리오")
  );

const finalMapHeading =
  Array.from(finalLeftPanel.children).find(
    e => e.tagName === "H2" &&
    e.textContent.includes("지도 표시 설정")
  );

const finalLegendHeading =
  Array.from(finalLeftPanel.children).find(
    e => e.tagName === "H2" &&
    e.textContent.trim() === "범례"
  );

// 기존 요소를 복제하지 않고 이동하여
// 기존 이벤트 기능 유지

function finalRange(start, end) {

  if (!start) return [];

  const a = finalOriginalNodes.indexOf(start);

  const b = end
    ? finalOriginalNodes.indexOf(end)
    : finalOriginalNodes.length;

  if (a < 0 || b < a) return [];

  return finalOriginalNodes.slice(a, b);
}

const finalScenarioNodes =
  finalRange(
    finalScenarioHeading,
    finalMapHeading
  );

const finalMapNodes =
  finalRange(
    finalMapHeading,
    finalLegendHeading
  );

const finalLegendNodes =
  finalRange(
    finalLegendHeading,
    finalDefense || finalFacility
  );

// ========================================
// 접이식 메뉴 생성
// ========================================

function createFinalSection(
  title, nodes, isOpen = false
) {

  const section =
    document.createElement("details");

  section.className = "finalSection";
  section.open = isOpen;

  const heading =
    document.createElement("summary");

  heading.textContent = title;

  const body =
    document.createElement("div");

  body.className = "sectionBody";

  for (const node of nodes) {

    if (node) body.appendChild(node);

  }

  section.append(heading, body);

  finalLeftPanel.appendChild(section);

  return body;
}

// 1. 실시간 기상특보

createFinalSection(
  "01. 실시간 기상특보 · NWS",
  [finalNws],
  true
);

// 2. 해수면 상승 시나리오

createFinalSection(
  "02. 해수면 상승 시나리오",
  finalScenarioNodes,
  true
);

// 3. 지도 표시 설정

createFinalSection(
  "03. 기본 지도 및 경제적 피해",
  [...finalMapNodes, ...finalLegendNodes],
  true
);

// 4. 침수 위험도

createFinalSection(
  "04. 침수 및 복합 위험도",
  [finalRisk]
);

// 5. 기존 방재시설

createFinalSection(
  "05. 기존 방재시설 GIS",
  [finalFacility]
);

// 6. 방재 투자 우선순위

createFinalSection(
  "06. 방재 투자 우선순위",
  [
    finalDefense,
    typeof revisionNote !== "undefined"
      ? revisionNote
      : null
  ]
);

// 7. 최단거리 공간분석

createFinalSection(
  "07. 방재시설 최단거리 분석",
  [finalDistance]
);

// ========================================
// 기존 범례 명칭 개선
// ========================================

if (finalLegendHeading) {
  finalLegendHeading.textContent =
    "침수심 및 경제적 피해 범례";
}

const finalTextWalker =
  document.createTreeWalker(
    finalLeftPanel,
    NodeFilter.SHOW_TEXT
  );

let finalTextNode;

while (
  finalTextNode = finalTextWalker.nextNode()
) {

  finalTextNode.nodeValue =
    finalTextNode.nodeValue

    .replaceAll(
      "피해 주택",
      "주택별 예상 경제적 피해액"
    )

    .replaceAll(
      "우선 대응 후보 격자",
      "경제적 피해 집중 격자"
    )

    .replaceAll(
      "낮은 위험",
      "낮은 침수심"
    )

    .replaceAll(
      "보통 위험",
      "보통 침수심"
    )

    .replaceAll(
      "매우 높은 위험",
      "매우 높은 침수심"
    )

    .replaceAll(
      "높은 위험",
      "높은 침수심"
    );
}

// ========================================
// 주요 분석 기준 안내
// ========================================

const finalGuide =
  document.createElement("div");

finalGuide.style.cssText =
  "font-size:11px;line-height:1.7;" +
  "color:#b4c5d7;padding:6px;";

finalGuide.innerHTML = `
<b>분석 기준</b><br>
침수 위험: 지표면 침수심<br>
경제적 피해: 건축물별 예비 직접 피해액<br>
복합 위험: 침수심 0.5m 이상 및 피해액 $10만 이상<br>
방재 투자: 피해 집중지역과 기존 시설의 공간적 비교<br><br>

<b>데이터 출처</b><br>
NOAA Sea Level Rise<br>
USACE National Structure Inventory<br>
FEMA HAZUS 6.1<br>
Village of Key Biscayne GIS<br>
National Weather Service
`;

createFinalSection(
  "08. 분석 기준 및 데이터 출처",
  [finalGuide]
);

// 초기 스크롤 위치 정리

finalLeftPanel.scrollTop = 0;

// 전체 지도 시점 복귀

setView(-90);

viewer.scene.requestRender();
// ========================================
// CSV 저장 및 복사 기능 보완
// ========================================

$("exportDistance").onclick = () => {

  if (!distanceRows.length) {
    alert("먼저 최단거리 분석을 실행하세요.");
    return;
  }

  const headers = [
    "피해액 순위",
    "격자 ID",
    "경도",
    "위도",
    "예상 피해액(USD)",
    "펌프장 거리(m)",
    "배수정 거리(m)",
    "배수관 거리(m)",
    "배출구 거리(m)",
    "역류 방지시설 거리(m)"
  ];

  const rows = distanceRows.map((r, i) => [
    i + 1,
    r.grid,
    r.longitude,
    r.latitude,
    r.loss,
    r.pump,
    r.well,
    r.pipe,
    r.outfall,
    r.backflow
  ]);

  const resultText = [headers, ...rows]
    .map(row => row.join("\t"))
    .join("\n");

  const oldPanel =
    document.getElementById("csvResultPanel");

  if (oldPanel) oldPanel.remove();

  const panel = document.createElement("div");

  panel.id = "csvResultPanel";

  panel.style.cssText = `
    position:absolute;
    top:15%;
    left:20%;
    width:60%;
    z-index:9999;
    background:#19283b;
    color:white;
    padding:20px;
    border:1px solid #526981;
    border-radius:10px;
    pointer-events:auto;
  `;

  const heading = document.createElement("h2");

  heading.textContent =
    "방재시설 최단거리 분석 결과";

  const textarea = document.createElement("textarea");

  textarea.value = resultText;
  textarea.readOnly = true;

  textarea.style.cssText = `
    width:100%;
    height:300px;
    background:#ffffff;
    color:#222222;
    font-size:12px;
    white-space:pre;
  `;

  const selectButton = document.createElement("button");

  selectButton.textContent = "전체 선택";

  selectButton.onclick = () => {
    textarea.focus();
    textarea.select();
  };

  const closeButton = document.createElement("button");

  closeButton.textContent = "닫기";

  closeButton.onclick = () => panel.remove();

  panel.append(
    heading,
    textarea,
    selectButton,
    closeButton
  );

  ui.appendChild(panel);

  textarea.focus();
  textarea.select();
};

$("exportDistance").textContent =
  "분석 결과 복사";
  // ========================================
// REV-15 방재 보강 우선 검토지역 선정
// ========================================

const finalPrioritySource =
  new Cesium.CustomDataSource(
    "최종 방재 보강 우선지역"
  );

await viewer.dataSources.add(finalPrioritySource);

const finalPriorityBox =
  document.createElement("div");

finalPriorityBox.innerHTML = `
<h2>방재 보강 2차 우선지역</h2>

<small>
6ft 피해 집중 격자 19개를 대상으로
경제적 피해액과 펌프장 거리를 종합 비교
</small>

<hr>

<label>최소 예상 피해액 (USD)</label>

<input type="number"
id="finalLossLimit"
value="850000"
min="0"
step="50000"
style="width:100%;padding:7px">

<label>최소 펌프장 거리 (m)</label>

<input type="number"
id="finalDistanceLimit"
value="1000"
min="0"
step="100"
style="width:100%;padding:7px">

<button id="finalPriorityRun"
style="width:100%;margin-top:10px">
최종 우선지역 선정
</button>

<label>
<input type="checkbox"
id="finalPriorityToggle" checked>
최종 우선지역 표시
</label>

<div class="legend">
<span class="swatch"
style="background:#ff3333;border-radius:50%">
</span>
2차 방재 보강 우선 검토지역
</div>

<hr>

<div id="finalPriorityMetrics"
class="metrics"></div>

<div id="finalPriorityStatus"
style="font-size:11px;color:#8bd4ff;margin-top:8px">
최단거리 분석 후 실행하세요.
</div>

<div id="finalPriorityResults"></div>

<hr>

<small>
피해 규모와 시설의 공간적 분포를
기준으로 설정한 연구용 우선 검토지역
</small>
`;

createFinalSection(
  "09. 최종 방재 보강 우선지역",
  [finalPriorityBox],
  true
);

// ========================================
// 최종 후보지역 선정 함수
// ========================================

function selectFinalPriority() {

  if (!distanceRows.length) {

    $("finalPriorityStatus").textContent =
      "07번 메뉴에서 최단거리 분석을 먼저 실행하세요.";

    return;
  }

  const minLoss = Number(
    $("finalLossLimit").value
  );

  const minDistance = Number(
    $("finalDistanceLimit").value
  );

  if (
    !Number.isFinite(minLoss) ||
    !Number.isFinite(minDistance) ||
    minLoss < 0 ||
    minDistance < 0
  ) {

    $("finalPriorityStatus").textContent =
      "선정 기준을 확인하세요.";

    return;
  }

  finalPrioritySource.entities.removeAll();

  const selected = distanceRows.filter(row =>

    row.loss !== null &&
    row.pump !== null &&
    row.loss >= minLoss &&
    row.pump >= minDistance

  );

  const totalLoss = selected.reduce(
    (sum, row) => sum + row.loss,
    0
  );

  const totalPriorityLoss = distanceRows.reduce(
    (sum, row) => sum + (row.loss ?? 0),
    0
  );

  $("finalPriorityMetrics").innerHTML =

    metric(
      "최종 후보지역",
      selected.length + "개"
    ) +

    metric(
      "1차 후보 대비 비율",
      (selected.length /
       distanceRows.length * 100).toFixed(1) + "%"
    ) +

    metric(
      "후보지역 예비 피해액",
      money(totalLoss),
      true
    ) +

    metric(
      "1차 후보 피해액 대비",
      totalPriorityLoss > 0
        ? (totalLoss /
           totalPriorityLoss * 100).toFixed(1) + "%"
        : "—",
      true
    );

  $("finalPriorityResults").replaceChildren();

  selected.forEach((row, index) => {

    const labelName =
      String.fromCharCode(65 + index);

    const center =
      Cesium.Cartesian3.fromDegrees(
        row.longitude,
        row.latitude
      );

    // 후보지 강조 원

    finalPrioritySource.entities.add({

      name: "방재 보강 후보 " + labelName,

      position: center,

      ellipse: {

        semiMinorAxis: 55,
  height: 0,

  material:
    Cesium.Color.RED.withAlpha(0.22),

        heightReference:
          Cesium.HeightReference.CLAMP_TO_GROUND,

        classificationType:
          Cesium.ClassificationType.TERRAIN
      }
    });

    // 후보지 중심점 및 이름

    const marker =
      finalPrioritySource.entities.add({

        name: "방재 보강 후보 " + labelName,

        position: center,

        point: {

          pixelSize: 19,

          color: Cesium.Color.RED,

          outlineColor: Cesium.Color.WHITE,

          outlineWidth: 3,

          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,

          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        },

        label: {

          text: "후보 " + labelName,

          font: "bold 15px sans-serif",

          fillColor: Cesium.Color.WHITE,

          showBackground: true,

          backgroundColor:
            Cesium.Color.BLACK.withAlpha(0.8),

          pixelOffset:
            new Cesium.Cartesian2(0, -25),

          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,

          disableDepthTestDistance:
            Number.POSITIVE_INFINITY
        }
      });

    // 후보지 클릭 시 상세정보 표시

    marker.finalPriorityData = row;
    marker.finalPriorityName = labelName;

    const card = document.createElement("div");

    card.style.cssText = `
      background:#23354b;
      border-left:3px solid #ff3333;
      padding:9px;
      margin-top:8px;
      border-radius:5px;
      font-size:11px;
      line-height:1.8;
    `;

    card.innerHTML = `
      <b style="color:#ff9b91">
      방재 보강 후보 ${labelName}
      </b><br>

      격자 ID: ${row.grid}<br>

      예상 피해액:
      ${money(row.loss)}<br>

      펌프장 거리:
      ${row.pump.toLocaleString()} m<br>

      배수관 거리:
      ${row.pipe ?? "자료 없음"} m<br>

      배수정 거리:
      ${row.well ?? "자료 없음"} m<br>

      <b>선정 이유</b><br>
      경제적 피해 집중 및
      펌프장과의 상대적 거리
    `;

    const moveButton =
      document.createElement("button");

    moveButton.textContent = "후보지 위치 확인";

    moveButton.onclick = () => {

      viewer.camera.flyTo({

        destination:
          Cesium.Cartesian3.fromDegrees(
            row.longitude,
            row.latitude,
            600
          ),

        orientation: {

          heading: 0,

          pitch: Cesium.Math.toRadians(-90),

          roll: 0
        }
      });
    };

    card.appendChild(moveButton);

    $("finalPriorityResults").appendChild(card);

  });

  finalPrioritySource.show =
    $("finalPriorityToggle").checked;

  $("finalPriorityStatus").textContent =
    `최종 우선 검토지역 ${selected.length}개 선정 완료`;

  viewer.scene.requestRender();
}

// ========================================
// 버튼 및 체크박스 연결
// ========================================

$("finalPriorityRun").onclick =
  selectFinalPriority;

$("finalPriorityToggle").onchange = () => {

  finalPrioritySource.show =
    $("finalPriorityToggle").checked;

  viewer.scene.requestRender();
};

// ========================================
// 후보지 클릭 상세정보
// ========================================

const finalPriorityHandler =
  new Cesium.ScreenSpaceEventHandler(
    viewer.scene.canvas
  );

finalPriorityHandler.setInputAction(event => {

  if (!finalPrioritySource.show) return;

  const picked =
    viewer.scene.drillPick(event.position).find(
      item => item.id?.finalPriorityData
    );

  if (!picked) return;

  const entity = picked.id;

  const row = entity.finalPriorityData;

  $("details").replaceChildren();

  detailRow(
    "후보지",
    entity.finalPriorityName
  );

  detailRow(
    "격자 ID",
    String(row.grid)
  );

  detailRow(
    "예비 피해액",
    money(row.loss)
  );

  detailRow(
    "펌프장 거리",
    row.pump + " m"
  );

  detailRow(
    "배수관 거리",
    row.pipe == null
      ? "자료 없음"
      : row.pipe + " m"
  );

  detailRow(
    "배수정 거리",
    row.well == null
      ? "자료 없음"
      : row.well + " m"
  );

  detailRow(
    "선정 이유",
    "고액 피해 및 펌프장 거리"
  );

  viewer.selectedEntity = entity;

}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

// ========================================
// 최종 버전 제목
// ========================================

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · REV-15";
  // ========================================
// REV-16 FINAL
// 최종 시나리오 연동 및 발표 모드
// ========================================

ui.querySelector("h1").textContent =
  "KEY BISCAYNE | FLOOD RISK · FINAL";

ui.querySelector("header small").textContent =
  "해수면 상승에 따른 침수 위험 분석 및 방재 투자 우선순위 선정";

// ========================================
// 발표용 지도 설정
// ========================================

const presentationBox =
  document.createElement("div");

presentationBox.innerHTML = `
<small>발표 목적에 따라 지도 표시 설정을 변경합니다.</small>

<button id="presentFlood"
style="width:100%;margin-top:6px">
01. 침수 위험 분석
</button>

<button id="presentLoss"
style="width:100%;margin-top:6px">
02. 경제적 피해 분석
</button>

<button id="presentFacilities"
style="width:100%;margin-top:6px">
03. 기존 방재시설 분포
</button>

<button id="presentDistance"
style="width:100%;margin-top:6px">
04. 방재시설 최단거리 분석
</button>

<button id="presentFinal"
style="width:100%;margin-top:6px">
05. 최종 방재 보강 우선지역
</button>

<button id="presentNws"
style="width:100%;margin-top:6px">
06. 실시간 기상특보
</button>

<button id="presentReset"
style="width:100%;margin-top:6px">
전체 지도 보기
</button>

<div id="presentStatus"
style="font-size:11px;color:#8bd4ff;margin-top:8px">
발표 모드를 선택하세요.
</div>
`;

createFinalSection(
  "발표용 지도 모드",
  [presentationBox],
  true
);

const presentationSection =
  presentationBox.closest("details");

finalLeftPanel.prepend(presentationSection);

// ========================================
// 시나리오별 방재 레이어 표시 제어
// ========================================

function syncFinalScenario() {

  const isSix = active === 6;

  distanceSource.show =
    isSix && $("distanceToggle").checked;

  finalPrioritySource.show =
    isSix && $("finalPriorityToggle").checked;

  defenseSource.show =
    isSix && $("defenseToggle").checked;

  viewer.scene.requestRender();
}

const finalScenarioObserver =
  new MutationObserver(syncFinalScenario);

finalScenarioObserver.observe($("metrics"), {
  childList: true,
  subtree: true
});

for (const id of [
  "distanceToggle",
  "finalPriorityToggle",
  "defenseToggle",
  "runDistance",
  "finalPriorityRun",
  "pumpCreate"
]) {

  $(id)?.addEventListener("change",
    syncFinalScenario);

  $(id)?.addEventListener("click",
    syncFinalScenario);
}

for (const id of ["distanceStatus", "defenseStatus"]) {
  if ($(id)) {
    finalScenarioObserver.observe($(id), {
      childList: true,
      subtree: true
    });
  }
}

syncFinalScenario();

// ========================================
// 레이어 체크박스 제어
// ========================================

function presentationCheck(id, checked) {

  const input = $(id);

  if (!input) return;

  input.checked = checked;

  input.dispatchEvent(
    new Event("change", {bubbles:true})
  );
}

function presentationResetLayers() {

  const ids = [
    "lossToggle",
    "priorityToggle",
    "physicalRiskToggle",
    "highRiskOnly",
    "compoundRiskToggle",
    "defenseToggle",
    "distanceToggle",
    "finalPriorityToggle",
    "facility0",
    "facility2",
    "facility4",
    "facility5",
    "facility7",
    "nwsToggle"
  ];

  for (const id of ids) {
    presentationCheck(id, false);
  }

  presentationCheck("boundaryToggle", true);
  presentationCheck("floodToggle", true);
}

// ========================================
// 발표 모드 실행
// ========================================

async function runPresentation(mode) {

  if (busy) return;

  if (active !== 6) {
    await show(6);
  }

  if (active !== 6) {
    $("presentStatus").textContent =
      "6ft 시나리오 연결 실패";
    return;
  }

  presentationResetLayers();

  const facilityIds = [
    "facility0",
    "facility2",
    "facility4",
    "facility5",
    "facility7"
  ];

  if (mode === "flood") {

    presentationCheck("physicalRiskToggle", true);

    $("presentStatus").textContent =
      "침수심 기반 위험도 분석";
  }

  if (mode === "loss") {

    presentationCheck("lossToggle", true);
    presentationCheck("priorityToggle", true);

    $("presentStatus").textContent =
      "경제적 피해액 및 피해 집중지역";
  }

  if (mode === "facilities") {

    facilityIds.forEach(id =>
      presentationCheck(id, true)
    );

    $("presentStatus").textContent =
      "기존 공식 방재시설 분포";
  }

  if (mode === "distance") {

    facilityIds.forEach(id =>
      presentationCheck(id, true)
    );

    if (!distanceRows.length) {
      await $("runDistance").onclick();
    }

    presentationCheck("distanceToggle", true);

    $("presentStatus").textContent =
      "기존 방재시설 최단거리 분석";
  }

  if (mode === "final") {

    facilityIds.forEach(id =>
      presentationCheck(id, true)
    );

    if (!distanceRows.length) {
      await $("runDistance").onclick();
    }

    if (distanceRows.length) {
      selectFinalPriority();
      presentationCheck("finalPriorityToggle", true);

      $("presentStatus").textContent =
        "최종 방재 보강 우선 검토지역";
    } else {
      $("presentStatus").textContent =
        "최단거리 분석 결과 확인 필요";
    }
  }

  if (mode === "nws") {

    presentationCheck("nwsToggle", true);

    $("nwsBox").closest("details").open = true;

    $("presentStatus").textContent =
      "NWS 실시간 기상특보";
  }

  if (mode === "reset") {

    presentationCheck("lossToggle", true);

    facilityIds.forEach(id =>
      presentationCheck(id, true)
    );

    presentationCheck("finalPriorityToggle", true);

    $("presentStatus").textContent =
      "종합 분석 지도";
  }

  syncFinalScenario();

  setView(-90);

  viewer.scene.requestRender();
}

$("presentFlood").onclick =
  () => runPresentation("flood");

$("presentLoss").onclick =
  () => runPresentation("loss");

$("presentFacilities").onclick =
  () => runPresentation("facilities");

$("presentDistance").onclick =
  () => runPresentation("distance");

$("presentFinal").onclick =
  () => runPresentation("final");

$("presentNws").onclick =
  () => runPresentation("nws");

$("presentReset").onclick =
  () => runPresentation("reset");

// ========================================
// 최종 UI 디자인 정리
// ========================================

style.textContent += `

#kbUI .left {
  width:270px;
}

#kbUI .finalSection > summary {
  font-size:13px;
  padding:12px 10px;
}


#kbUI #presentStatus {
  padding:7px 0;
  line-height:1.5;
}

`;

// 기본 메뉴 접기

finalLeftPanel
  .querySelectorAll(".finalSection")
  .forEach(section => {
    section.open =
      section === presentationSection;
  });

finalLeftPanel.scrollTop = 0;

window.addEventListener("pagehide", () => {
  finalScenarioObserver.disconnect();
}, {once:true});

viewer.scene.requestRender();
// 발표 모드 선택 버튼 강조

style.textContent += `
#kbUI #presentFinal {
  background: #30445d;
  border-color: #526981;
}

#kbUI .presentationActive,
#kbUI #presentFinal.presentationActive {
  background: #28594b !important;
  border-color: #65a890 !important;
  color: #ffffff;
}
`;

const presentationButtons = [
  "presentFlood",
  "presentLoss",
  "presentFacilities",
  "presentDistance",
  "presentFinal",
  "presentNws",
  "presentReset"
];

presentationButtons.forEach(id => {

  $(id).addEventListener("click", () => {

    presentationButtons.forEach(otherId => {
      $(otherId).classList.remove(
        "presentationActive"
      );
    });

    $(id).classList.add(
      "presentationActive"
    );

  });

});
// ========================================
// FINAL 지도 기호 및 상시 범례 개선
// ========================================

// 1. 시설별 기호 정의

const facilitySymbols = [
  {
    name: "배수 펌프장",
    id: 5,
    color: "#a855f7",
    shape: "square",
    size: 25
  },
  {
    name: "역류 방지시설",
    id: 0,
    color: "#facc15",
    shape: "triangle",
    size: 17
  },
  {
    name: "배수정",
    id: 2,
    color: "#06b6d4",
    shape: "diamond",
    size: 16
  },
  {
    name: "우수 배출구",
    id: 4,
    color: "#f97316",
    shape: "outfall",
    size: 18
  }
];

// ========================================
// 2. 시설별 SVG 아이콘 생성
// ========================================

function makeFacilitySymbol(shape, color) {

  let graphic = "";

  if (shape === "square") {
    graphic = `
      <rect x="5" y="5"
      width="22" height="22"
      rx="2"
      fill="${color}"
      stroke="white"
      stroke-width="2"/>
    `;
  }

  if (shape === "triangle") {
    graphic = `
      <polygon points="16,3 29,28 3,28"
      fill="${color}"
      stroke="white"
      stroke-width="2"/>
    `;
  }

  if (shape === "diamond") {
    graphic = `
      <polygon points="16,2 30,16 16,30 2,16"
      fill="${color}"
      stroke="white"
      stroke-width="2"/>
    `;
  }

  if (shape === "outfall") {
    graphic = `
      <circle cx="16" cy="16" r="13"
      fill="${color}"
      stroke="white"
      stroke-width="2"/>

      <path d="M16 7 V24 M9 17 L16 24 L23 17"
      fill="none"
      stroke="white"
      stroke-width="2.5"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
    width="32" height="32"
    viewBox="0 0 32 32">
    ${graphic}
    </svg>
  `;

  return "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svg);
}

// ========================================
// 3. 기존 방재시설 기호 변경
// ========================================

for (const facility of facilitySymbols) {

  const sources =
    viewer.dataSources.getByName(
      facility.name
    );

  for (const source of sources) {

    for (const entity of source.entities.values) {

      if (!entity.position) continue;

      // 기존 동그라미 제거

      entity.point = undefined;

      // 새로운 시설별 기호 적용

      entity.billboard =
        new Cesium.BillboardGraphics({

          image: makeFacilitySymbol(
            facility.shape,
            facility.color
          ),

          width: facility.size,

          height: facility.size,

          verticalOrigin:
            Cesium.VerticalOrigin.CENTER,

          heightReference:
            Cesium.HeightReference.CLAMP_TO_GROUND,

          disableDepthTestDistance:
            Number.POSITIVE_INFINITY

        });
    }
  }

  // 기존 시설 메뉴의 범례 색상 변경

  const checkbox = $("facility" + facility.id);

  const label = checkbox?.closest("label");

  const span = label?.querySelector("span");

  if (span) {

    span.style.color = facility.color;

    const shapes = {
      square: "■",
      triangle: "▲",
      diamond: "◆",
      outfall: "▼"
    };

    span.textContent = shapes[facility.shape];
  }
}

// ========================================
// 4. 상시 지도 범례 추가
// ========================================

const permanentLegend =
  document.createElement("div");

permanentLegend.id = "permanentLegend";

permanentLegend.innerHTML = `

<div class="permanentLegendTitle">

<b>지도 범례</b>

<button id="legendCollapse">접기</button>

</div>

<div id="permanentLegendBody">

<div class="legendGroupTitle">
기존 방재시설
</div>

${facilitySymbols.map(f => `

<div class="permanentLegendRow">

<img src="${makeFacilitySymbol(f.shape, f.color)}">

<span>${f.name}</span>

</div>

`).join("")}

<div class="permanentLegendRow">
<span class="legendLine"
style="background:#4169e1"></span>
우수 배수관
</div>

<hr>

<div class="legendGroupTitle">
공간분석 결과
</div>

<div class="permanentLegendRow">
<span class="legendDot"
style="background:#32cd32"></span>
1차 방재 검토지역
</div>

<div class="permanentLegendRow">
<span class="legendDot"
style="background:#ef4444"></span>
최종 방재 우선 검토지역
</div>

<div class="permanentLegendRow">
<span class="legendDash"></span>
펌프장 최단거리
</div>

<hr>

<div class="legendGroupTitle">
침수 및 경제적 피해
</div>

<div class="permanentLegendRow">
<span class="legendFlood"></span>
침수심: 얕음 → 깊음
</div>

<div class="permanentLegendRow">
<span class="legendSquare"
style="background:#e7b64d"></span>
피해액 $5만 미만
</div>

<div class="permanentLegendRow">
<span class="legendSquare"
style="background:#e67e22"></span>
$5만~10만 미만
</div>

<div class="permanentLegendRow">
<span class="legendSquare"
style="background:#c83232"></span>
$10만 이상
</div>

<div class="permanentLegendRow">
<span class="legendSquare"
style="background:#888888"></span>
피해액 산출 보류
</div>

<div class="permanentLegendRow">
<span class="legendSquare"
style="background:#c084fc"></span>
복합 위험 주택
</div>

</div>
`;

ui.appendChild(permanentLegend);

// ========================================
// 5. 범례 디자인
// ========================================

style.textContent += `

#kbUI #permanentLegend {

  position:absolute;

  bottom:155px;

  left:290px;

  width:190px;

  max-height:calc(100% - 250px);

  overflow:auto;

  padding:10px;

  border-radius:8px;

  background:rgba(15,25,42,.94);

  border:1px solid #526981;

  font-size:11px;

  pointer-events:auto;

  box-shadow:0 3px 12px #0005;

}

#kbUI .permanentLegendTitle {

  display:flex;

  align-items:center;

  justify-content:space-between;

  margin-bottom:7px;

  font-size:13px;

}

#kbUI #legendCollapse {

  padding:3px 6px;

  font-size:10px;

}

#kbUI .permanentLegendRow {

  display:flex;

  align-items:center;

  gap:8px;

  min-height:21px;

  margin:3px 0;

}

#kbUI .permanentLegendRow img {

  width:18px;

  height:18px;

  object-fit:contain;

}

#kbUI .legendGroupTitle {

  color:#8bd4ff;

  font-weight:bold;

  margin:7px 0;

}

#kbUI .legendDot {

  width:13px;

  height:13px;

  border-radius:50%;

  border:1px solid white;

  margin:0 2px;

  flex:none;

}

#kbUI .legendLine {

  width:18px;

  height:3px;

  flex:none;

}

#kbUI .legendDash {

  width:18px;

  border-top:2px dashed #ff00ff;

  flex:none;

}

#kbUI .legendSquare {

  width:14px;

  height:14px;

  border-radius:2px;

  margin:0 2px;

  flex:none;

}

#kbUI .legendFlood {

  width:18px;

  height:14px;

  background:linear-gradient(
    90deg,#bfe5ff,#102a68
  );

  flex:none;

}

#kbUI #permanentLegend hr {

  margin:7px 0;

}

@media(max-width:900px) {

  #kbUI #permanentLegend {

    left:225px;

    width:165px;

    font-size:10px;

  }

}

`;

// ========================================
// 6. 범례 접기 및 펼치기
// ========================================

$("legendCollapse").onclick = () => {

  const body = $("permanentLegendBody");

  const collapsed = body.style.display === "none";

  body.style.display =
    collapsed ? "block" : "none";

  $("legendCollapse").textContent =
    collapsed ? "접기" : "펼치기";
};

viewer.scene.requestRender();
// ========================================
// FINAL 해안 방재 보강 검토 구간
// ========================================

const coastalSource =
  new Cesium.CustomDataSource(
    "해안 방재 보강 검토"
  );

await viewer.dataSources.add(coastalSource);

let coastalSegments = [];
let coastalDraft = [];
let coastalDrawing = false;
let coastalPreview = null;

const coastalBox = document.createElement("div");

coastalBox.innerHTML = `
<h2>해안 방재 보강 검토</h2>

<small>
6ft 침수 시나리오와 해안 인접 주거지역의
피해 분포를 고려한 보강 검토 구간
</small>

<label>
<input type="checkbox" id="coastalToggle" checked>
해안 보강 검토 구간 표시
</label>

<button id="coastalStart">
구간 지정 시작
</button>

<button id="coastalFinish">
구간 완료
</button>

<button id="coastalUndo">
최근 지점 취소
</button>

<button id="coastalClear">
전체 초기화
</button>

<button id="coastalExport"
style="width:100%;margin-top:6px">
구간 좌표 백업
</button>

<div id="coastalStatus"
style="color:#8bd4ff;font-size:11px;margin:8px 0">
서쪽 해안선을 따라 구간을 지정하세요.
</div>

<div id="coastalResults"></div>

<div class="legend">
<span class="swatch"
style="background:#ff9933"></span>
해안 방재 보강 검토 구간
</div>

<small>
기존 방벽 점검·보강 및 해수 역류 방지
대책의 우선 검토 구간
</small>
`;

createFinalSection(
  "10. 해안 방재 보강 검토",
  [coastalBox],
  false
);

// ========================================
// 해안 구간 그리기
// ========================================

const coastalHandler =
  new Cesium.ScreenSpaceEventHandler(
    viewer.scene.canvas
  );

$("coastalStart").onclick = async () => {

  if (busy || coastalDrawing) return;

  if (active !== 6) await show(6);

  if (active !== 6) return;

  coastalDrawing = true;
  coastalDraft = [];

  $("coastalToggle").checked = true;
  coastalSource.show = true;

  coastalPreview = coastalSource.entities.add({

    polyline: {

      positions: new Cesium.CallbackProperty(
        () => coastalDraft, false
      ),

      width: 7,

      material: Cesium.Color.ORANGE,

      clampToGround: true

    }
  });

  $("coastalStatus").textContent =
    "해안선을 따라 지도에서 클릭하세요.";
};

coastalHandler.setInputAction(event => {

  if (!coastalDrawing || active !== 6) return;

  const ray = viewer.camera.getPickRay(
    event.position
  );

  if (!ray) return;

  const position = viewer.scene.globe.pick(
    ray, viewer.scene
  );

  if (!Cesium.defined(position)) return;

  coastalDraft.push(position);

  $("coastalStatus").textContent =
    `선택한 지점: ${coastalDraft.length}개`;

}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

$("coastalUndo").onclick = () => {

  if (!coastalDrawing) return;

  coastalDraft.pop();

  $("coastalStatus").textContent =
    `선택한 지점: ${coastalDraft.length}개`;

  viewer.scene.requestRender();
};

// ========================================
// 구간 길이 계산
// ========================================

function coastalLength(positions) {

  let length = 0;

  for (let i = 1; i < positions.length; i++) {

    const a = Cesium.Cartographic.fromCartesian(
      positions[i - 1]
    );

    const b = Cesium.Cartographic.fromCartesian(
      positions[i]
    );

    const geodesic =
      new Cesium.EllipsoidGeodesic(a, b);

    length += geodesic.surfaceDistance;
  }

  return length;
}

// ========================================
// 구간 생성
// ========================================

function addCoastalSegment(positions) {

  const name =
    "W" + (coastalSegments.length + 1);

  const length = coastalLength(positions);

  coastalSource.entities.add({

    name: name + " 해안 보강 검토 구간",

    polyline: {

      positions: positions,

      width: 7,

      material: Cesium.Color.ORANGE,

      clampToGround: true

    }
  });

  const center = positions[
    Math.floor(positions.length / 2)
  ];

  coastalSource.entities.add({

    name: name,

    position: center,

    label: {

      text: name,

      font: "bold 16px sans-serif",

      fillColor: Cesium.Color.WHITE,

      showBackground: true,

      backgroundColor:
        Cesium.Color.BLACK.withAlpha(0.85),

      pixelOffset:
        new Cesium.Cartesian2(0, -20),

      heightReference:
        Cesium.HeightReference.CLAMP_TO_GROUND,

      disableDepthTestDistance:
        Number.POSITIVE_INFINITY
    }
  });

  coastalSegments.push({
    name,
    positions,
    length
  });

  updateCoastalResults();
}

// ========================================
// 구간 분석 결과
// ========================================

function updateCoastalResults() {

  const total = coastalSegments.reduce(
    (sum, s) => sum + s.length, 0
  );

  $("coastalResults").innerHTML = `

  <hr>

  <div class="metrics">

  ${metric(
    "해안 검토 구간",
    coastalSegments.length + "개"
  )}

  ${metric(
    "총 검토 길이",
    Math.round(total).toLocaleString() + " m"
  )}

  </div>

  ${coastalSegments.map(s => `

  <div style="
    background:#23354b;
    border-left:3px solid #ff9933;
    padding:8px;
    margin:6px 0;
    border-radius:5px;
    font-size:11px;
  ">

  <b>${s.name} 해안 보강 검토</b><br>

  구간 길이:
  ${Math.round(s.length).toLocaleString()} m

  </div>

  `).join("")}

  `;

  viewer.scene.requestRender();
}

$("coastalFinish").onclick = () => {

  if (!coastalDrawing) return;

  if (coastalDraft.length < 2) {

    $("coastalStatus").textContent =
      "최소 두 지점을 선택하세요.";

    return;
  }

  coastalSource.entities.remove(
    coastalPreview
  );

  addCoastalSegment(
    coastalDraft.slice()
  );

  coastalDrawing = false;
  coastalDraft = [];
  coastalPreview = null;

  $("coastalStatus").textContent =
    "해안 보강 검토 구간 지정 완료";
};

$("coastalClear").onclick = () => {

  coastalSource.entities.removeAll();

  coastalSegments = [];
  coastalDraft = [];
  coastalDrawing = false;
  coastalPreview = null;

  updateCoastalResults();

  $("coastalStatus").textContent =
    "전체 구간 초기화 완료";
};

// ========================================
// 6ft 시나리오 표시 연동
// ========================================

function syncCoastalVisibility() {

  coastalSource.show =
    active === 6 &&
    $("coastalToggle").checked;

  viewer.scene.requestRender();
}

$("coastalToggle").onchange =
  syncCoastalVisibility;

const coastalObserver =
  new MutationObserver(() => {

    if (active !== 6 && coastalDrawing) {

      coastalSource.entities.remove(
        coastalPreview
      );

      coastalDrawing = false;
      coastalDraft = [];
      coastalPreview = null;
    }

    syncCoastalVisibility();
  });

coastalObserver.observe($("metrics"), {

  childList: true,
  subtree: true

});

// ========================================
// 구간 좌표 백업
// ========================================

$("coastalExport").onclick = () => {

  if (!coastalSegments.length) {

    $("coastalStatus").textContent =
      "먼저 해안 구간을 지정하세요.";

    return;
  }

  const coordinates = coastalSegments.map(
    segment => segment.positions.map(position => {

      const p =
        Cesium.Cartographic.fromCartesian(
          position
        );

      return [

        Cesium.Math.toDegrees(
          p.longitude
        ),

        Cesium.Math.toDegrees(
          p.latitude
        )

      ];
    })
  );

  const old =
    document.getElementById("coastalBackup");

  if (old) old.remove();

  const panel = document.createElement("div");

  panel.id = "coastalBackup";

  panel.style.cssText = `
    position:absolute;
    top:15%;
    left:25%;
    width:50%;
    background:#19283b;
    padding:20px;
    border:1px solid #526981;
    border-radius:8px;
    pointer-events:auto;
    z-index:9999;
  `;

  const heading = document.createElement("h2");

  heading.textContent = "해안 구간 복구 코드";

  const textarea =
    document.createElement("textarea");

  textarea.style.cssText =
    "width:100%;height:230px;";

  textarea.value =

    "coastalSource.entities.removeAll();\n" +

    "coastalSegments = [];\n" +

    JSON.stringify(coordinates, null, 2) +

    `.forEach(segment => {

      addCoastalSegment(
        Cesium.Cartesian3.fromDegreesArray(
          segment.flat()
        )
      );

    });

    syncCoastalVisibility();`;

  const close = document.createElement("button");

  close.textContent = "닫기";

  close.onclick = () => panel.remove();

  panel.append(heading, textarea, close);

  ui.appendChild(panel);

  textarea.focus();
  textarea.select();
};

// ========================================
// 상시 범례 추가
// ========================================

const coastalLegend = document.createElement("div");

coastalLegend.className = "permanentLegendRow";

coastalLegend.innerHTML = `
<span class="legendLine"
style="background:#ff9933;height:5px">
</span>
해안 방재 보강 검토 구간
`;

$("permanentLegendBody").appendChild(
  coastalLegend
);

// ========================================
// 최종 방재 발표 모드에 해안 구간 포함
// ========================================

$("presentFinal").onclick = async () => {

  await runPresentation("final");

  $("coastalToggle").checked = true;

  syncCoastalVisibility();
};

for (const id of [
  "presentFlood",
  "presentLoss",
  "presentFacilities",
  "presentDistance",
  "presentNws",
  "presentReset"
]) {

  $(id).addEventListener("click", () => {

    $("coastalToggle").checked = false;

    syncCoastalVisibility();
  });
}

window.addEventListener("pagehide", () => {

  coastalObserver.disconnect();
  coastalHandler.destroy();

}, {once:true});

syncCoastalVisibility();
updateCoastalResults();
// ========================================
// FINAL 기존 해안 구조물 GIS 연동
// Florida FWC / NOAA ESI
// ========================================

const existingCoastSource =
  new Cesium.CustomDataSource(
    "기존 인공 해안 구조물"
  );

await viewer.dataSources.add(existingCoastSource);

const existingCoastBox =
  document.createElement("div");

existingCoastBox.innerHTML = `
<h2>기존 해안 구조물 GIS</h2>

<small>Florida FWC / NOAA ESI</small>

<label>
<input type="checkbox"
id="existingCoastToggle" checked>
인공 해안 구조물 표시
</label>

<button id="existingCoastLoad"
style="width:100%">
해안 구조물 조회
</button>

<div id="existingCoastStatus"
style="font-size:11px;color:#8bd4ff;margin:8px 0">
데이터 조회 준비 중
</div>

<div class="legend">
<span class="swatch"
style="background:#ffffff"></span>
인공 고형 해안 구조물
</div>

<div class="legend">
<span class="swatch"
style="background:#b08968"></span>
사석 해안 구조물
</div>

<small>
ESI 해안선 유형 분류 자료
</small>
`;

createFinalSection(
  "11. 기존 해안 구조물 GIS",
  [existingCoastBox],
  false
);

// ========================================
// 공식 해안선 데이터 조회
// ========================================

async function loadExistingCoast() {

  $("existingCoastLoad").disabled = true;

  $("existingCoastStatus").textContent =
    "공식 해안선 GIS 조회 중...";

  try {

    const baseURL =
      "https://gis.myfwc.com/hosting/rest/services/Oil_Spill/ESI_GRS/MapServer/26/query";

    const params = new URLSearchParams({

      where: "1=1",

      geometry:
        "-80.178734,25.681689,-80.155257,25.702331",

      geometryType:
        "esriGeometryEnvelope",

      inSR: "4326",

      outSR: "4326",

      spatialRel:
        "esriSpatialRelIntersects",

      outFields:
        "OBJECTID,ESI,MOST_SENSITIVE,LANDWARD_SHORETYPE,SEAWARD_SHORETYPE1,SEAWARD_SHORETYPE2,ESI_DATE,LINE_DATE",

      returnGeometry: "true",

      f: "json"

    });

    const response = await fetch(
      baseURL + "?" + params.toString(), {signal: AbortSignal.timeout(20000)}
    );

    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    if (data.exceededTransferLimit) {
      throw new Error("조회 한도 초과");
    }

    if (!Array.isArray(data.features)) {
      throw new Error("해안선 데이터 없음");
    }

    existingCoastSource.entities.removeAll();

    let solidCount = 0;
    let riprapCount = 0;

    for (const feature of data.features) {

      const attr = feature.attributes || {};

      const codes = String(
        attr.ESI ?? attr.MOST_SENSITIVE ?? ""
      ).toUpperCase().match(/\d+[A-Z]?/g) || [];

      const solid = codes.some(
        code => ["1B", "8B"].includes(code)
      );

      const riprap = codes.some(
        code => ["6B", "8C"].includes(code)
      );

      if (!solid && !riprap) continue;

      const paths = feature.geometry?.paths || [];

      if (!paths.length) continue;

      const mixed = solid && riprap;

      const color = mixed
        ? Cesium.Color.LIGHTGRAY
        : solid
          ? Cesium.Color.WHITE
          : Cesium.Color.fromCssColorString(
              "#b08968"
            );

      const type = mixed
        ? "복합 인공 해안 구조물"
        : solid
          ? "인공 고형 해안 구조물"
          : "사석 해안 구조물";

      let added = false;

      for (const path of paths) {

        if (path.length < 2) continue;

        existingCoastSource.entities.add({

          name: type,

          properties: attr,

          polyline: {

            positions:
              Cesium.Cartesian3.fromDegreesArray(
                path.flatMap(p => [p[0], p[1]])
              ),

            width: 5,

            material: color,

            clampToGround: true

          }
        });

        added = true;
      }

      if (added && solid) solidCount++;
      if (added && riprap) riprapCount++;
    }

    $("existingCoastStatus").innerHTML = `
      인공 고형 구조물: ${solidCount}건<br>
      사석 구조물: ${riprapCount}건<br>
      해안선 원본 조회: ${data.features.length}건
    `;

    existingCoastSource.show =
      $("existingCoastToggle").checked;

  } catch (error) {

    console.error(error);

    $("existingCoastStatus").textContent =
      "해안 구조물 조회 실패: " + error.message;

  } finally {

    $("existingCoastLoad").disabled = false;

    viewer.scene.requestRender();

  }
}

// ========================================
// 표시 버튼 연동
// ========================================

$("existingCoastLoad").onclick =
  loadExistingCoast;

$("existingCoastToggle").onchange = () => {

  existingCoastSource.show =
    $("existingCoastToggle").checked;

  viewer.scene.requestRender();
};

// ========================================
// 상시 범례 추가
// ========================================

const coastGISLegend =
  document.createElement("div");

coastGISLegend.innerHTML = `

<hr>

<div class="legendGroupTitle">
기존 해안 구조물
</div>

<div class="permanentLegendRow">
<span class="legendLine"
style="background:#ffffff;height:4px">
</span>
인공 고형 구조물
</div>

<div class="permanentLegendRow">
<span class="legendLine"
style="background:#b08968;height:4px">
</span>
사석 구조물
</div>

<div class="permanentLegendRow">
<span class="legendLine"
style="background:#d3d3d3;height:4px">
</span>
복합 구조물
</div>
`;

$("permanentLegendBody").appendChild(
  coastGISLegend
);

// ========================================
// 발표용 지도 모드 연동
// ========================================

for (const id of [

  "presentFlood",
  "presentLoss",
  "presentDistance",
  "presentNws"

]) {

  $(id).addEventListener("click", () => {

    $("existingCoastToggle").checked = false;

    existingCoastSource.show = false;

  });
}

for (const id of [

  "presentFacilities",
  "presentFinal",
  "presentReset"

]) {

  $(id).addEventListener("click", () => {

    $("existingCoastToggle").checked = true;

    existingCoastSource.show = true;

  });
}

// 최초 자동 조회

await loadExistingCoast();
// ========================================
// FINAL 해안 방재 보강 구간 자동 선정
// ========================================

(() => {

  const bufferDistance = 100;
  const segmentLength = 100;
  const minimumDepth = 0.5;
  const maximumCandidates = 3;

  const autoBox = document.createElement("div");

  autoBox.innerHTML = `
    <hr>
    <h2>해안 보강 우선지역 자동 분석</h2>

    <small>
    분석 구간: 최대 약 100m<br>
    해안 인접 범위: 100m 이내<br>
    최소 침수심: 0.5m<br>
    피해액 상위 3개 구간 선정
    </small>

    <button id="autoCoastalRun"
    style="width:100%;margin-top:10px;
    background:#8b5128">
    해안 보강 우선지역 자동 선정
    </button>

    <div id="autoCoastalStatus"
    style="font-size:11px;color:#8bd4ff;
    margin:8px 0">
    분석 실행 전
    </div>

    <div id="autoCoastalResults"></div>
  `;

  coastalBox.prepend(autoBox);

  // 기존 수동 그리기 버튼 숨기기

  for (const id of [
    "coastalStart",
    "coastalFinish",
    "coastalUndo"
  ]) {
    if ($(id)) $(id).style.display = "none";
  }

  // 지역 평면좌표계 생성

  const origin = Cesium.Cartesian3.fromDegrees(
    -80.167, 25.691
  );

  const frame =
    Cesium.Transforms.eastNorthUpToFixedFrame(
      origin
    );

  const inverse =
    Cesium.Matrix4.inverseTransformation(
      frame,
      new Cesium.Matrix4()
    );

  function toLocal(position) {

    return Cesium.Matrix4.multiplyByPoint(
      inverse,
      position,
      new Cesium.Cartesian3()
    );
  }

  // 서쪽 및 남쪽 해안 분석 범위

  function inCoastalStudyArea(position) {

    const p =
      Cesium.Cartographic.fromCartesian(
        position
      );

    const lon =
      Cesium.Math.toDegrees(p.longitude);

    const lat =
      Cesium.Math.toDegrees(p.latitude);

    const inside =
      lon >= -80.178734 &&
      lon <= -80.155257 &&
      lat >= 25.681689 &&
      lat <= 25.702331;

    const westOrSouth =
      lon <= -80.166 ||
      lat <= 25.686;

    return inside && westOrSouth;
  }

  // ======================================
  // 해안 구조물 약 100m 단위 분할
  // ======================================

  function splitCoastalLine(positions) {

    const result = [];

    if (positions.length < 2) {
      return result;
    }

    let current = [positions[0]];
    let accumulated = 0;

    for (let i = 1; i < positions.length; i++) {

      let a = positions[i - 1];

      const b = positions[i];

      let length =
        Cesium.Cartesian3.distance(a, b);

      while (
        length > 0.001 &&
        accumulated + length >= segmentLength
      ) {

        const required =
          segmentLength - accumulated;

        const t = required / length;

        const cut =
          Cesium.Cartesian3.lerp(
            a, b, t,
            new Cesium.Cartesian3()
          );

        current.push(cut);

        result.push(current);

        current = [cut];
        accumulated = 0;

        a = cut;

        length =
          Cesium.Cartesian3.distance(a, b);
      }

      if (length > 0.001) {

        current.push(b);

        accumulated += length;
      }
    }

    if (current.length >= 2) {
      result.push(current);
    }

    return result;
  }

  // ======================================
  // 주택과 해안 구조물 사이 최단거리
  // ======================================

  function distanceToSection(point, line) {

    let best = Infinity;

    for (let i = 1; i < line.length; i++) {

      const a = line[i - 1];
      const b = line[i];

      const dx = b.x - a.x;
      const dy = b.y - a.y;

      const length2 = dx * dx + dy * dy;

      const t = length2 === 0 ? 0 :
        Math.max(0, Math.min(1,

          ((point.x - a.x) * dx +
           (point.y - a.y) * dy) / length2

        ));

      const x = a.x + t * dx;
      const y = a.y + t * dy;

      const distance = Math.hypot(
        point.x - x,
        point.y - y
      );

      best = Math.min(best, distance);
    }

    return best;
  }

  function readNumber(value) {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) return null;

    const n = Number(value);

    return Number.isFinite(n) ? n : null;
  }

  // ======================================
  // 해안 보강 자동 분석 실행
  // ======================================

  async function runAutoCoastal() {

    if (busy) return;

    $("autoCoastalRun").disabled = true;

    $("autoCoastalStatus").textContent =
      "해안 구조물 및 침수 피해 분석 중...";

    try {

      if (active !== 6) {
        await show(6);
      }

      if (active !== 6 || !loss) {
        throw new Error(
          "6ft 피해 데이터 연결 실패"
        );
      }

      if (!existingCoastSource.entities.values.length) {

        await loadExistingCoast();
      }

      const sections = [];

      // 기존 인공 해안 구조물 분할

      for (
        const entity of
        existingCoastSource.entities.values
      ) {

        const positions =
          entity.polyline?.positions.getValue(
            viewer.clock.currentTime
          );

        if (!positions || positions.length < 2) {
          continue;
        }

        const pieces =
          splitCoastalLine(positions);

        for (const piece of pieces) {

          // 구간의 모든 정점이 설정 범위 안에
          // 있는 경우만 분석 대상으로 사용

          if (!piece.every(
            inCoastalStudyArea
          )) continue;

          sections.push({

            positions: piece,

            localLine: piece.map(toLocal),

            type: entity.name,

            houses: 0,

            totalDepth: 0,

            loss: 0,

            missingLoss: 0

          });
        }
      }

      if (!sections.length) {

        throw new Error(
          "분석 가능한 해안 구간 없음"
        );
      }

      // ==================================
      // 침수 노출 주택 중첩 분석
      // ==================================

      const processed = new Set();

      for (const house of loss.entities.values) {

        const p =
          house.properties?.getValue(
            viewer.clock.currentTime
          ) || {};

        const position =
          house.position?.getValue(
            viewer.clock.currentTime
          );

        if (!position) continue;

        const depth =
          readNumber(p.ground_flood_depth_m);

        const damage =
          readNumber(p.estimated_loss_usd);

        if (
          depth === null ||
          depth < minimumDepth
        ) continue;

        const houseID =
          String(p.fd_id ?? house.id);

        if (processed.has(houseID)) continue;

        processed.add(houseID);

        const localHouse = toLocal(position);

        let nearest = null;
        let bestDistance = Infinity;

        for (const section of sections) {

          const d = distanceToSection(
            localHouse,
            section.localLine
          );

          if (d < bestDistance) {

            bestDistance = d;

            nearest = section;
          }
        }

        // 가장 가까운 해안 구간에만 배정

        if (
          nearest &&
          bestDistance <= bufferDistance
        ) {

          nearest.houses++;

          nearest.totalDepth += depth;

          if (damage !== null && damage >= 0) {

            nearest.loss += damage;

          } else {

            nearest.missingLoss++;
          }
        }
      }

      // ==================================
      // 피해액 상위 3개 구간 추출
      // ==================================

      const ranked = sections

        .filter(section =>
          section.houses > 0 &&
          section.loss > 0
        )

        .sort((a, b) =>
          b.loss - a.loss
        );

      const selected = ranked.slice(
        0, maximumCandidates
      );

      // 기존 수동 후보 구간 초기화

      coastalSource.entities.removeAll();

      coastalSegments = [];
      coastalDraft = [];
      coastalDrawing = false;
      coastalPreview = null;

      const resultPanel =
        $("autoCoastalResults");

      resultPanel.replaceChildren();

      let totalLoss = 0;
      let totalHouses = 0;
      let totalLength = 0;

      // ==================================
      // 주황색 해안 보강 구간 표시
      // ==================================

      selected.forEach((section, index) => {

        const name = "W" + (index + 1);

        addCoastalSegment(
          section.positions
        );

        const length =
          coastalLength(section.positions);

        totalLoss += section.loss;
        totalHouses += section.houses;
        totalLength += length;

        const card =
          document.createElement("div");

        card.style.cssText = `
          background:#23354b;
          border-left:4px solid #ff9933;
          padding:10px;
          margin:8px 0;
          border-radius:5px;
          font-size:11px;
          line-height:1.8;
        `;

        card.innerHTML = `
          <b style="color:#ffb366">
          ${name} 해안 보강 우선지역
          </b><br>

          검토 길이:
          ${Math.round(length)}m<br>

          인접 고위험 주택:
          ${section.houses}건<br>

          평균 침수심:
          ${(section.totalDepth /
             section.houses).toFixed(2)}m<br>

          예비 직접 피해액:
          ${money(section.loss)}<br>

          피해액 미산출:
          ${section.missingLoss}건<br>

          <b>선정 이유</b><br>
          기존 해안 구조물 주변
          침수 및 경제적 피해 집중
        `;

        const button =
          document.createElement("button");

        button.textContent = "위치 확인";

        button.onclick = () => {

          const center =
            section.positions[
              Math.floor(
                section.positions.length / 2
              )
            ];

          const c =
            Cesium.Cartographic.fromCartesian(
              center
            );

          viewer.camera.flyTo({

            destination:
              Cesium.Cartesian3.fromRadians(
                c.longitude,
                c.latitude,
                500
              ),

            orientation: {
              heading: 0,
              pitch: Cesium.Math.toRadians(-90),
              roll: 0
            }
          });
        };

        card.appendChild(button);

        resultPanel.appendChild(card);

      });

      // ==================================
      // 최종 통계 표시
      // ==================================

      const summary =
        document.createElement("div");

      summary.className = "metrics";

      summary.innerHTML =

        metric(
          "최종 후보 구간",
          selected.length + "개"
        ) +

        metric(
          "총 검토 길이",
          Math.round(totalLength) + "m"
        ) +

        metric(
          "인접 고위험 주택",
          totalHouses + "건",
          true
        ) +

        metric(
          "인접 주택 예비 피해액",
          money(totalLoss),
          true
        );

      resultPanel.prepend(summary);

      $("coastalToggle").checked = true;

      $("existingCoastToggle").checked = true;

      existingCoastSource.show = true;

      syncCoastalVisibility();

      updateCoastalResults();

      $("autoCoastalStatus").textContent =
        `전체 ${sections.length}개 구간 분석 · ` +
        `최종 ${selected.length}개 선정`;

      $("coastalStatus").textContent =
        "해안 보강 자동 분석 완료";

      viewer.scene.requestRender();

      setView(-90);

    } catch (error) {

      console.error(error);

      $("autoCoastalStatus").textContent =
        "분석 실패: " + error.message;

    } finally {

      $("autoCoastalRun").disabled = false;
    }
  }

  $("autoCoastalRun").onclick =
    runAutoCoastal;

  $("coastalClear").addEventListener(
    "click", () => {

      $("autoCoastalResults").replaceChildren();

      $("autoCoastalStatus").textContent =
        "분석 초기화 완료";
    }
  );

})();
// 해안 보강 구간 가시성 개선

function improveCoastalStyle() {

  // 기존 해안 구조물은 얇은 흰색

  for (const entity of
    existingCoastSource.entities.values) {

    if (entity.polyline) {
      entity.polyline.width = 3;
    }
  }

  // 보강 우선지역은 굵은 주황색

  for (const entity of
    coastalSource.entities.values) {

    if (entity.polyline) {

      entity.polyline.width = 12;

      entity.polyline.material =
        Cesium.Color.fromCssColorString("#FF6600");

      entity.polyline.zIndex = 100;

    }

    if (entity.label) {

      entity.label.font =
        "bold 18px sans-serif";

      entity.label.backgroundColor =
        Cesium.Color.fromCssColorString("#B34A00");

    }
  }

  viewer.scene.requestRender();
}

// 자동 분석 실행 후 디자인 적용

const originalAutoCoastalRun =
  $("autoCoastalRun").onclick;

$("autoCoastalRun").onclick = async () => {

  await originalAutoCoastalRun();

  improveCoastalStyle();
};

improveCoastalStyle();