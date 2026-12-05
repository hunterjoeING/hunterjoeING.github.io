import * as THREE from '../../../shared/vendor/three-0.170.0/build/three.module.min.js';
import { GLTFLoader } from './GLTFLoader.js';
import { RoomEnvironment } from './RoomEnvironment.js';

window.ERoadtripThree = { THREE, GLTFLoader, RoomEnvironment };
window.dispatchEvent(new CustomEvent('eroadtrip:three-ready'));
