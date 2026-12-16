import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateWater,compareWater} from './lab-calc.mjs';

const data={energyWh:500,energyBoundary:'it',energySource:'https://example.org/energy',onSiteFactor:1,onSiteDenominator:'it',onSiteSource:'https://example.org/site',electricFactor:2,electricSource:'https://example.org/electric',location:'Sample region',period:'May 2025',pue:1.2};
test('IT energy uses matching denominator and applies PUE only to facility energy',()=>{
  const r=calculateWater(data);assert.equal(r.ok,true);assert.equal(r.siteL,.5);assert.equal(r.electricityL,1.2);assert.equal(r.totalL,1.7);
});
test('facility energy is not multiplied by PUE again',()=>{
  const r=calculateWater({...data,energyBoundary:'facility',onSiteDenominator:'facility'});
  assert.equal(r.totalL,1.5);assert.equal(r.facilityKWh,.5);
});
test('facility energy needs PUE if on-site factor uses IT denominator',()=>{
  assert.equal(calculateWater({...data,energyBoundary:'facility',pue:undefined}).ok,false);
});
test('no figure without sourced inputs and location',()=>{
  assert.equal(calculateWater({...data,electricSource:'',location:''}).ok,false);
  assert.equal(calculateWater({...data,energySource:''}).ok,false);
  assert.equal(calculateWater({...data,electricFactor:-1}).ok,false);
});
test('incompatible boundaries cannot produce a difference',()=>{
  const a={...calculateWater(data),boundaryKey:'IT|May'};
  const b={...calculateWater({...data,energyWh:1000}),boundaryKey:'facility|June'};
  assert.equal(compareWater(a,b).ok,false);
  b.boundaryKey=a.boundaryKey;assert.equal(compareWater(a,b).differenceL,1.7);
});
