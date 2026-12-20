import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../behinteck/js/vendor/three.module.js';
import {lathe} from '../behinteck/js/assemblies.js';

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6, `${a} != ${b}`);
test('turning keeps the bar on the spindle and the cutting edge on the shoulder',()=>{
  const scene=new T.Group();
  const pose=lathe(scene,new T.MeshStandardMaterial(),new T.MeshStandardMaterial());
  const part=name=>scene.getObjectByName(name);
  const stock=part('stock'), turned=part('turned'), tool=part('tool');
  const point=(mesh,y)=>mesh.localToWorld(new T.Vector3(0,y,0));
  let last=Infinity;
  for(let i=0;i<=1000;i++){
    const progress=i/1000;
    pose(progress);
    scene.updateMatrixWorld(true);
    const left=point(stock,-.5), right=point(stock,.5);
    near(left.x,-2.17);
    near(Math.hypot(left.y,left.z),0);
    near(Math.hypot(right.y,right.z),0);
    assert.ok(right.x<=last);
    last=right.x;
    if(turned.visible){
      near(point(turned,-.5).distanceTo(right),0);
      near(point(turned,.5).distanceTo(new T.Vector3(2.38,0,0)),0);
    }else near(right.x,2.38);
    const cutting=i>230 && i<790;
    assert.equal(part('chip').visible,cutting);
    if(cutting){
      near(tool.position.x,right.x);
      near(tool.position.z,turned.geometry.parameters.radiusTop);
      near(tool.position.y,0);
    }
    if(i<230) assert.ok(tool.position.x>=right.x);
    if(i>=790) near(right.x,-.5);
    if(i>=870) assert.ok(tool.position.z>stock.geometry.parameters.radiusTop);
  }
  // Scrubbing back into the cut restores the workpiece deterministically.
  pose(.5);
  near(point(stock,.5).x,tool.position.x);
  assert.ok(part('chip').visible);
});
