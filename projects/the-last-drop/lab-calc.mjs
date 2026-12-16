const valid = n => typeof n === 'number' && Number.isFinite(n) && n >= 0;
const hasSource = s => typeof s === 'string' && /^https:\/\/\S+\.[^\s]+$/.test(s);
export function calculateWater(input){
  const missing=[];
  const {energyWh,energyBoundary,energySource,onSiteFactor,onSiteDenominator,onSiteSource,electricFactor,electricSource,location,period,pue}=input;
  if(!valid(energyWh)||energyWh===0)missing.push('measured energy per task');
  if(!hasSource(energySource))missing.push('energy source URL');
  if(!['it','facility'].includes(energyBoundary))missing.push('energy boundary');
  if(!valid(onSiteFactor)||!['it','facility'].includes(onSiteDenominator)||!hasSource(onSiteSource))missing.push('sourced on-site water factor and denominator');
  if(!valid(electricFactor)||!hasSource(electricSource)||!location?.trim()||!period?.trim())missing.push('sourced location- and time-specific electricity water factor');
  if(energyBoundary==='it'&&(!valid(pue)||pue<1))missing.push('PUE for IT energy');
  if(missing.length)return {ok:false,missing};
  const itKWh=energyBoundary==='it'?energyWh/1000:energyWh/1000/(valid(pue)&&pue>=1?pue:1);
  if(energyBoundary==='facility'&&onSiteDenominator==='it'&&(!valid(pue)||pue<1))return {ok:false,missing:['PUE to derive IT energy from facility energy']};
  const facilityKWh=energyBoundary==='facility'?energyWh/1000:itKWh*pue;
  const siteL=(onSiteDenominator==='it'?itKWh:facilityKWh)*onSiteFactor;
  const electricityL=facilityKWh*electricFactor;
  return {ok:true,siteL,electricityL,totalL:siteL+electricityL,itKWh,facilityKWh,
    method:'Operational water consumption per task. On-site factor × matching energy denominator + electricity factor × facility energy. Excludes training, hardware manufacture, devices, and network.'};
}
export function compareWater(a,b){
  if(!a?.ok||!b?.ok)return {ok:false,reason:'Water difference unavailable: both scenarios need compatible, sourced operating inputs.'};
  if(a.boundaryKey!==b.boundaryKey)return {ok:false,reason:'Water difference unavailable: measurement scopes differ.'};
  return {ok:true,differenceL:b.totalL-a.totalL};
}
