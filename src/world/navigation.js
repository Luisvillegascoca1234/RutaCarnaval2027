// Local, world-space walking routes. All dimensions are metres. The collision
// predicate is shared with manual walking, including the edge of the playable city.
function landing(x, z, tx, tz, blocked) {
  if (!blocked(tx, tz)) return { x: tx, z: tz }
  // A click on a roof edge or a railing should land on the nearby sidewalk.
  // At equal distance try the side facing the player first.
  const toward = Math.atan2(z - tz, x - tx)
  for (let r = 0.5; r <= 9; r += 0.5) {
    const count = Math.ceil(9 * r)
    for (let i = 0; i < count; i++) {
      const a = toward + ((i % 2 ? i + 1 : -i) * Math.PI) / count
      const aX = tx + Math.cos(a) * r
      const aZ = tz + Math.sin(a) * r
      if (!blocked(aX, aZ)) return { x: aX, z: aZ }
    }
  }
  return null
}

// Vertical step/slope limits when elevation-aware pathfinding is enabled.
// Allows discrete stair risers (e.g. 0.14–0.22 m steps) and steep walkable
// staircases/ramps up to ~75% grade while rejecting sheer retaining walls/cliffs.
const MAX_STEP_DY = 0.85
const MAX_SLOPE = 0.75

function steepEdge(a, b, heightAt) {
  if (!heightAt) return false
  const dx = b.x - a.x
  const dz = b.z - a.z
  const dist = Math.hypot(dx, dz)
  if (dist < 1e-6) return false
  const ha = heightAt(a.x, a.z)
  const hb = heightAt(b.x, b.z)
  if (!Number.isFinite(ha) || !Number.isFinite(hb)) return true
  if (Math.abs(hb - ha) > Math.max(0.45, dist * MAX_SLOPE + 0.22)) return true
  const sub = Math.max(1, Math.ceil(dist / 0.45))
  const subDist = dist / sub
  const maxSubDy = Math.min(MAX_STEP_DY, 0.36 + subDist * MAX_SLOPE)
  let prev = ha
  for (let i = 1; i <= sub; i++) {
    const t = i / sub
    const cur = i === sub ? hb : heightAt(a.x + dx * t, a.z + dz * t)
    if (!Number.isFinite(cur) || Math.abs(cur - prev) > maxSubDy) return true
    prev = cur
  }
  return false
}

// The endpoints have already passed the point test. This checks the interior
// too, so a shortcut cannot jump across an occupied corner, a line of seats,
// or a sheer retaining wall drop-off.
function visible(a, b, blocked, heightAt = null) {
  const dx = b.x - a.x
  const dz = b.z - a.z
  const distance = Math.hypot(dx, dz)
  // A corner may fall just centimeters beyond either end of a grid edge.
  for (const d of [0.025, 0.065, 0.12]) {
    if (d >= distance) break
    const t = d / distance
    if (blocked(a.x + t * dx, a.z + t * dz) || blocked(b.x - t * dx, b.z - t * dz)) return false
  }
  const steps = Math.ceil(distance / 0.18)
  const stepLen = steps ? distance / steps : 0
  const maxSingleStep = Math.min(MAX_STEP_DY, 0.36 + stepLen * MAX_SLOPE)
  let prevH = heightAt ? heightAt(a.x, a.z) : 0
  let winH = prevH
  let winDist = 0
  if (heightAt && !Number.isFinite(prevH)) return false
  for (let i = 1; i < steps; i++) {
    const x = a.x + (dx * i) / steps
    const z = a.z + (dz * i) / steps
    if (blocked(x, z)) return false
    if (heightAt) {
      const h = heightAt(x, z)
      if (!Number.isFinite(h) || Math.abs(h - prevH) > maxSingleStep) return false
      prevH = h
      winDist += stepLen
      if (winDist >= 0.85) {
        if (Math.abs(h - winH) > Math.max(0.45, winDist * MAX_SLOPE + 0.22)) return false
        winH = h
        winDist = 0
      }
    }
    // Probe both shoulders of the segment, catching very short tangent
    // intersections at angled corners. Taper to a point at each waypoint.
    const width = Math.min(0.16 / distance, (0.82 * Math.min(i, steps - i)) / steps)
    if (blocked(x - dz * width, z + dx * width) || blocked(x + dz * width, z - dx * width))
      return false
  }
  if (heightAt) {
    const endH = heightAt(b.x, b.z)
    if (!Number.isFinite(endH) || Math.abs(endH - prevH) > maxSingleStep) return false
    const rem = winDist + stepLen
    if (rem > 0.2 && Math.abs(endH - winH) > Math.max(0.45, rem * MAX_SLOPE + 0.22)) return false
  }
  return true
}

// A fine grid edge can pass its midpoint check yet graze a bollard or
// angled corner. Check both legs of a short sidestep with the same
// shoulder clearance as every other shortcut.
function sidestep(a, b, blocked, heightAt = null) {
  const dx = b.x - a.x
  const dz = b.z - a.z
  const length = Math.hypot(dx, dz)
  if (!length) return
  // The widest pair goes round a lamp post with a parked car beside it.
  for (const offset of [0.4, -0.4, 0.8, -0.8, 1.6, -1.6]) {
    const corner = {
      x: (a.x + b.x) / 2 - (dz * offset) / length,
      z: (a.z + b.z) / 2 + (dx * offset) / length,
    }
    if (
      !blocked(corner.x, corner.z) &&
      visible(a, corner, blocked, heightAt) &&
      visible(corner, b, blocked, heightAt)
    )
      return corner
  }
}

function simplify(points, blocked, refine, heightAt = null) {
  const path = []
  const last = points.length - 1
  let start = 0
  while (start < last) {
    let lo = start
    let hi = last
    if (visible(points[start], points[last], blocked, heightAt)) lo = last
    // Binary probes avoid ray casting to every intermediate cell in a long block.
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1
      if (visible(points[start], points[mid], blocked, heightAt)) lo = mid
      else hi = mid
    }
    // Visibility isn't strictly monotone around an angled barrier. Try to skip
    // a grazing grid vertex before abandoning a route that otherwise works.
    if (lo === start) {
      for (let i = Math.min(last, start + 6); i > start + 1; i--) {
        if (visible(points[start], points[i], blocked, heightAt)) {
          lo = i
          break
        }
      }
      if (lo === start && refine) {
        for (let i = Math.min(last, start + 3); i > start; i--) {
          const via = sidestep(points[start], points[i], blocked, heightAt)
          if (!via) continue
          path.push(via)
          lo = i
          break
        }
      }
      if (lo === start) return []
    }
    path.push(points[lo])
    start = lo
  }
  return path
}

// At long range the grid can straddle a fence around a playground. On
// the last attempt also sample each half of the edge at 20 cm or less.
// The caller already tested its midpoint and both ends.
function crossesBarrier(a, b, blocked) {
  const steps = 2 * Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.4)
  for (let i = 1; i < steps; i++) {
    if (2 * i === steps) continue
    const t = i / steps
    if (blocked(a.x + t * (b.x - a.x), a.z + t * (b.z - a.z))) return true
  }
  return false
}

// Eight-way A* on a bounded lattice. Empty cells are sampled only on discovery,
// never by rasterising the whole neighbourhood when the user clicks.
function search(
  start,
  end,
  blocked,
  step,
  limit,
  { refine = false, checkEdges = false, heightAt = null } = {},
) {
  const dx = (end.x - start.x) / step
  const dz = (end.z - start.z) / step
  const margin = Math.ceil(135 / step)
  const w = 2 * margin + 3 + Math.ceil(Math.abs(dx))
  const h = 2 * margin + 3 + Math.ceil(Math.abs(dz))
  const sx = margin + 1 + Math.ceil(Math.max(0, -dx))
  const sz = margin + 1 + Math.ceil(Math.max(0, -dz))
  const origin = sz * w + sx
  const point = (id) => ({
    x: start.x + ((id % w) - sx) * step,
    z: start.z + (Math.floor(id / w) - sz) * step,
  })
  // 0 unknown, 1 walkable, 2 occupied, 3 expanded.
  const state = new Uint8Array(w * h)
  const parent = new Int32Array(w * h)
  const cost = new Float64Array(w * h)
  const queue = []
  function push(id, score) {
    let i = queue.length
    while (i > 0) {
      const p = (i - 1) >> 1
      if (queue[p].score <= score) break
      queue[i] = queue[p]
      i = p
    }
    queue[i] = { id, score }
  }
  function pop() {
    const id = queue[0].id
    const tail = queue.pop()
    if (queue.length) {
      let i = 0
      while (i * 2 + 1 < queue.length) {
        let c = 2 * i + 1
        if (c + 1 < queue.length && queue[c + 1].score < queue[c].score) c++
        if (queue[c].score >= tail.score) break
        queue[i] = queue[c]
        i = c
      }
      queue[i] = tail
    }
    return id
  }
  function free(id) {
    if (!state[id]) {
      const p = point(id)
      state[id] = blocked(p.x, p.z) ? 2 : 1
    }
    return state[id] !== 2
  }
  const directions = [1, -1, w, -w, 1 + w, -1 + w, 1 - w, -1 - w]
  push(origin, 0)
  while (queue.length && limit > 0) {
    const id = pop()
    if (state[id] === 3) continue
    state[id] = 3
    limit--
    const a = point(id)
    if (Math.hypot(end.x - a.x, end.z - a.z) <= step * 1.6 && visible(a, end, blocked, heightAt)) {
      const points = [end]
      for (let p = id; p !== origin; p = parent[p]) points.push(point(p))
      points.push(start)
      // Give each interior waypoint some space on both sides of the walker.
      // In tight bends, move candidate cells away from the nearest wall.
      for (let i = 1; i < points.length - 1; i++) {
        const p = points[i]
        const dx = Number(blocked(p.x - 0.43, p.z)) - Number(blocked(p.x + 0.43, p.z))
        const dz = Number(blocked(p.x, p.z - 0.43)) - Number(blocked(p.x, p.z + 0.43))
        if (dx || dz) {
          const q = { x: p.x + dx * 0.34, z: p.z + dz * 0.34 }
          if (!blocked(q.x, q.z) && !steepEdge(p, q, heightAt)) points[i] = q
        }
      }
      return simplify(points.reverse(), blocked, refine, heightAt)
    }
    if (id < w || id >= w * (h - 1) || id % w === 0 || id % w === w - 1) continue
    for (let k = 0; k < 8; k++) {
      const next = id + directions[k]
      const g = cost[id] + (k >= 4 ? Math.SQRT2 : 1)
      if (state[next] >= 2 || (cost[next] && cost[next] <= g)) continue
      if (k >= 4) {
        const c1 = id + (k % 2 ? -1 : 1)
        const c2 = id + (k < 6 ? w : -w)
        if (!free(c1) || !free(c2)) continue
        if (heightAt && (steepEdge(a, point(c1), heightAt) || steepEdge(a, point(c2), heightAt)))
          continue
      }
      if (!free(next)) continue
      const b = point(next)
      if (blocked((a.x + b.x) / 2, (a.z + b.z) / 2)) continue
      if (heightAt && steepEdge(a, b, heightAt)) continue
      if (checkEdges && crossesBarrier(a, b, blocked)) continue
      const ax = Math.abs(dx + sx - (next % w))
      const az = Math.abs(dz + sz - Math.floor(next / w))
      const octile = Math.max(ax, az) + (Math.SQRT2 - 1) * Math.min(ax, az)
      cost[next] = g
      parent[next] = id
      push(next, g + 1.26 * octile)
    }
  }
  return []
}

function pathLength(start, path) {
  let distance = 0
  for (const point of path) {
    distance += Math.hypot(point.x - start.x, point.z - start.z)
    start = point
  }
  return distance
}

export function findPath(x, z, targetX, targetZ, blocked, heightAt = null) {
  if (![x, z, targetX, targetZ].every(Number.isFinite)) return []
  const length = Math.hypot(targetX - x, targetZ - z)
  if (length > 250 || length < 0.01 || blocked(x, z)) return []
  const start = { x, z }
  const end = landing(x, z, targetX, targetZ, blocked)
  if (!end) return []
  const direct = Math.hypot(end.x - x, end.z - z)
  if (direct < 0.01) return []
  if (visible(start, end, blocked, heightAt)) return [end]
  // At Campero the coarse grid can miss the gap between a cone and a
  // parked car, sending the walker around the block. Retry long detours
  // as well as dead ends and keep the shorter collision-checked path.
  const path = search(start, end, blocked, length > 50 ? 2.2 : 1.2, 7000, { heightAt })
  const distance = path.length ? pathLength(start, path) : Infinity
  if (distance <= direct * 1.5) return path
  const long = length > 90
  const fine = search(start, end, blocked, long ? 1.35 : 0.62, 12500, { refine: true, heightAt })
  // Keep a small budget for one last try. Short walks benefit from a
  // shifted grid around lamps. Long walks need to find gates in fences.
  if (!path.length && !fine.length)
    return search(start, end, blocked, long ? 1.35 : 1.35 / 2, 2000, {
      refine: true,
      checkEdges: long,
      heightAt,
    })
  return fine.length && pathLength(start, fine) < distance ? fine : path
}
