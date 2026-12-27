import { nets, placement, type Net } from './model'
type Point = [x: number, z: number]
const bends: Partial<Record<Net, Point[]>> = {
  seq: [
    [-6, -5.08],
    [6, -5.08],
  ],
  update: [
    [6, -5.54],
    [-6, -5.54],
  ],
  fields: [
    [-2, -0.6],
    [-6, -0.6],
  ],
  pcin: [
    [-6, 0.65],
    [-2, 0.65],
  ],
  mode: [
    [2, -1.13],
    [-2, -1.13],
  ],
  store: [
    [-6, 4.38],
    [2, 4.38],
  ],
  bypass: [
    [-2, 4.8],
    [6, 4.8],
  ],
  write: [
    [6, 5.33],
    [-6, 5.33],
  ],
  test: [
    [-2, 0.23],
    [6, 0.23],
  ],
  offset: [
    [-2, -4.62],
    [6, -4.62],
  ],
}
// The endpoints are buried in the connected component, allowing for the chip footprint.
export function points(net: Net): Point[] {
  const [s, t] = nets[net]
  return [placement[s], ...(bends[net] || []), placement[t]]
}
export function isControl(k: Net) {
  return ['wr', 'branch', 'mode'].includes(k)
}
export function signalColor(k: Net) {
  return isControl(k) ? '#ffbc63' : '#36f6d0'
}
