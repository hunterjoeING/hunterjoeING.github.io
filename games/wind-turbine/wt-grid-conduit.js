// Both conduits are built in the transformer's local frame.
import * as T from 'three';
import { terrainHeight } from './wt-terrain.js?v=0.2.0';

export function addGridConduits(transformer, mats, foundation) {
  const ground = terrainHeight(transformer.position.x + 1.48, transformer.position.z) - transformer.position.y;
  const top = new T.Vector3(0, foundation.geometry.parameters.height / 2, 0);
  const concrete = transformer.worldToLocal(foundation.localToWorld(top)).y;
  const glandGeometry = new T.CylinderGeometry(.14, .14, .10, 8);
  const clampGeometry = new T.CylinderGeometry(.106, .106, .060, 16);

  function conduit(name, side, outletY, run, radius, surface) {
    const wall = new T.Vector3(side * .875, outletY, 0);
    const bend = new T.Vector3(side * run, outletY, 0);
    const riser = new T.Vector3(bend.x + side * radius, outletY - radius, 0);
    const path = new T.CurvePath();
    path.add(new T.LineCurve3(wall, bend));
    // Quarter-circle with matching horizontal and vertical tangents.
    const handle = .552285 * radius;
    path.add(new T.CubicBezierCurve3(bend, new T.Vector3(bend.x + side * handle, bend.y, 0),
      new T.Vector3(riser.x, riser.y + handle, 0), riser));
    path.add(new T.LineCurve3(riser, new T.Vector3(riser.x, surface - .18, 0)));

    const pipe = new T.Mesh(new T.TubeGeometry(path, 28, .092, 12, false), mats.steelDark);
    pipe.name = name;
    transformer.add(pipe);
    const gland = new T.Mesh(glandGeometry, mats.gearSteel);
    gland.name = 'Dichtmanschette';
    gland.rotation.z = Math.PI / 2;
    gland.position.set(wall.x + side * .05, wall.y, 0);
    pipe.add(gland);
    const clamp = new T.Mesh(clampGeometry, mats.steelBright);
    clamp.name = 'Rohrschelle';
    clamp.position.set(riser.x, Math.min(surface + .23, riser.y - .05), 0);
    pipe.add(clamp);
  }

  conduit('Kabelschutzrohr', 1, -.43, 1.13, .35, ground);
  conduit('Sockelzuleitung', -1, -.06, 1.33, .29, concrete);
}
