import { clamp } from './pod-course.js?v=0.2.0';

export const DAMAGE = { scars: .025, bent: .30, critical: .62 };

export function damageStage(amount) {
  if (amount >= DAMAGE.critical) return 3;
  if (amount >= DAMAGE.bent) return 2;
  return amount >= DAMAGE.scars ? 1 : 0;
}

export function setHull(driver, amount) {
  driver.hull = clamp(amount, 0, 1);
  driver.hullLeft = driver.hullRight = driver.hull;
}

export function damageHull(driver, shieldLoss, side) {
  const amount = Math.max(.029, shieldLoss * .011);
  driver.hull = clamp(driver.hull + amount, 0, 1);
  if (side <= 0) driver.hullLeft = clamp(driver.hullLeft + amount, 0, 1);
  if (side >= 0) driver.hullRight = clamp(driver.hullRight + amount, 0, 1);
}

export function turbineDamage(driver, side) {
  const left = driver.hullLeft ?? 0, right = driver.hullRight ?? 0;
  const amount = side < 0 ? left : right;
  return amount < Math.max(left, right) ? amount : Math.max(amount, driver.hull ?? 0);
}
