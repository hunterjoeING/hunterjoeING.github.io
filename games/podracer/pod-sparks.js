import * as THREE from 'three';

export const MAX_SPARKS = 80;
const FLASHES = 4;
const sprite = new THREE.Object3D();
const colour = new THREE.Color();

export class SparkShower {
  constructor(scene) {
    this.pool = Array.from({ length: MAX_SPARKS + FLASHES }, () => ({
      position: new THREE.Vector3(), velocity: new THREE.Vector3(), streak: new THREE.Vector3(),
      life: 0, total: 1, size: 1, core: 1, flash: false
    }));
    this.cap = MAX_SPARKS;
    this.cursor = this.flashCursor = 0;
    this.right = new THREE.Vector3();
    this.up = new THREE.Vector3();
    const geometry = new THREE.PlaneGeometry(1, 1);
    this.light = new THREE.InstancedBufferAttribute(new Float32Array(this.pool.length * 2), 2).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('sparkLight', this.light);
    const material = new THREE.MeshBasicMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide
    });
    material.onBeforeCompile = shader => {
      shader.vertexShader = 'attribute vec2 sparkLight; varying vec2 uvSpark, lightSpark;\n' +
        shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n uvSpark=uv; lightSpark=sparkLight;');
      shader.fragmentShader = 'varying vec2 uvSpark, lightSpark;\n' +
        shader.fragmentShader.replace('#include <alphamap_fragment>', `
          #include <alphamap_fragment>
          vec2 p=uvSpark-.5;
          float hot;
          if (lightSpark.y > .5) {
            float halo=exp(-dot(p,p)*29.)*(1.-smoothstep(.28,.49,length(p)));
            float rays=exp(-abs(p.x)*48.-abs(p.y)*5.)+exp(-abs(p.y)*46.-abs(p.x)*5.);
            hot=halo*1.65+rays*.24*(1.-smoothstep(.3,.5,length(p)));
          } else {
            float dx=(p.x-.25)*10.;
            float head=exp(-dx*dx-p.y*p.y*38.);
            float trail=smoothstep(-.5,.23,p.x)*(1.-smoothstep(.23,.43,p.x))*
              exp(-abs(p.y)*(7.+13.*(.5-p.x)));
            hot=head + trail*.55;
          }
          diffuseColor.a *= hot*lightSpark.x;
        `);
    };
    this.mesh = new THREE.InstancedMesh(geometry, material, this.pool.length);
    this.mesh.count = 0;
    this.mesh.renderOrder = 9;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, colour.setRGB(1, 1, 1));
    scene.add(this.mesh);
  }

  clear() { for (const spark of this.pool) spark.life = 0; }

  setCap(value) {
    const max = Math.min(MAX_SPARKS, value);
    for (let i = max; i < this.cap; i++) this.pool[i].life = 0;
    this.cap = max;
    this.cursor %= this.cap;
  }

  scatter(frame, pos, carry, energy, contact = false) {
    const count = Math.min(this.cap, contact ? Math.round(40 + energy * 40) : Math.round(3 + energy * 16));
    for (let i = 0; i < count; i++) {
      const spark = this.pool[this.cursor];
      this.cursor = (this.cursor + 1) % this.cap;
      spark.flash = false;
      this.launch(spark, frame, pos, carry, energy);
    }
    if (contact) {
      const flash = this.pool[MAX_SPARKS + this.flashCursor];
      this.flashCursor = (this.flashCursor + 1) % FLASHES;
      flash.flash = true;
      flash.position.copy(pos);
      flash.velocity.copy(frame.tangent).multiplyScalar(carry * .83);
      flash.total = flash.life = .19;
      flash.size = 2.6 + 2 * energy;
      flash.core = .9 + .6 * energy;
    }
  }

  launch(spark, frame, pos, carry, energy) {
    const speed = 4 + 8 * energy;
    spark.streak.copy(frame.tangent).multiplyScalar((Math.random() - .63) * speed * 1.8);
    spark.streak.addScaledVector(frame.right, (Math.random() - .5) * speed * 2.15);
    spark.streak.addScaledVector(frame.up, .8 + Math.random() * speed * .67);
    spark.position.copy(pos).addScaledVector(spark.streak, Math.random() * .037);
    spark.velocity.copy(spark.streak).addScaledVector(frame.tangent, carry * .90);
    spark.total = spark.life = .33 + Math.random() * .42;
    spark.size = .29 + Math.random() * (.53 + .37 * energy);
    spark.core = .46 + Math.random() * .55;
  }

  update(dt) {
    for (const spark of this.pool) {
      if (spark.life <= 0) continue;
      spark.life -= dt;
      spark.position.addScaledVector(spark.velocity, dt);
      if (!spark.flash) spark.velocity.y -= 19 * dt;
    }
  }

  draw(camera) {
    this.right.setFromMatrixColumn(camera.matrixWorld, 0);
    this.up.setFromMatrixColumn(camera.matrixWorld, 1);
    let count = 0;
    for (const spark of this.pool) {
      if (spark.life <= 0) continue;
      const fade = spark.life / spark.total;
      sprite.position.copy(spark.position);
      sprite.quaternion.copy(camera.quaternion);
      if (spark.flash) {
        const radius = spark.size * (1.25 - .6 * fade);
        sprite.scale.set(radius, radius, 1);
        colour.setRGB(3.7, 1.7, .56);
      } else {
        const x = spark.streak.dot(this.right), y = spark.streak.dot(this.up);
        sprite.rotateZ(Math.atan2(y, x));
        sprite.scale.set(spark.size * (.32 + Math.min(1, Math.hypot(x, y) * .12)),
          .048 + spark.core * .069, 1);
        colour.setRGB(2.7 * spark.core, .94 + .78 * spark.core, .18 + spark.core * .28);
      }
      sprite.updateMatrix();
      this.mesh.setMatrixAt(count, sprite.matrix);
      this.mesh.setColorAt(count, colour);
      this.light.setXY(count++, spark.flash ? fade ** 3 * spark.core : Math.sqrt(fade) * spark.core, Number(spark.flash));
    }
    this.mesh.count = count;
    this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor.needsUpdate = this.light.needsUpdate = true;
  }
}
