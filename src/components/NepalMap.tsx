// The outline of Nepal from the Figma design. The two lines below turn a place on earth into a place in the
// drawing; they were worked out by laying the outline over a real map.
const toX = (longitude: number) => longitude * 47.888 - 3830.84;
const toY = (latitude: number) => 1680.13 - latitude * 55.104;
const OUTLINE =
  "M24,6.5 24.6,8.4 28.8,6.6 40.5,22.9 17,42.6 18.9,50.9 11,59.6 12.9,72.6 6,77.8 3,93.5 24.6,109.4 26.4,108.8 25.6,102.9 27.4,102.6 43.8,114.4 56.6,118.8 62.5,132.2 68.6,130.5 70.9,134.5 89.5,147.4 99,143.5 116.8,156.4 127.6,154.5 130.5,166.2 151.6,168.4 157.6,175.4 159.2,174.9 162.9,167.5 173.5,168.5 184.6,174.4 186.8,169.8 198,165.6 204.8,172.4 219.9,175.8 222.9,180.1 220,188.2 220.5,190.2 235.4,194.8 236.6,195.8 238.8,201.4 246.5,200.6 248.2,206 254.9,207.4 269,200.6 272,203.9 272,211.6 278.5,216.4 287.9,211.6 295.4,215.4 302.5,214.5 320.4,224.4 336,216.5 337.8,223.4 349.4,228.4 350.8,228.4 356.5,223.6 364,226.4 375.6,221.5 381.4,228.2 383.2,227.9 390.5,212.4 389.4,192.8 382.5,185.2 386.5,174.2 385.4,165 392.4,147.1 391.9,145.1 372.9,139 367.5,146.6 360.9,143.9 342.9,147 336.9,140.1 323.8,135.6 322.2,131.5 320.9,130.9 312.5,131.1 310,139.5 305.6,141.8 298.4,138.4 295.6,127 294.5,127.1 289,132.6 290.8,140.9 286.8,141.9 273,116.1 271.1,116.5 267.8,122 263.8,119 256.6,121.9 246,119.5 244.5,112.8 248.4,104 247.9,102.1 240.6,100 231.2,105.6 221.9,97.1 213.9,96 210.9,91.1 203.6,88.5 201.4,70.8 195.8,67 185.6,65 171.6,72.6 156.9,52.1 137,45.8 122.9,31.1 105.9,25.8 106.4,20.8 101.4,16.6 101,9.1 94.5,10.9 79.1,5 77.6,5.1 73.8,8.8 66.8,6 65.9,7.5 65.9,17.2 59.2,20.4 59,27.6 56.9,28 49.9,15.1 28,3 26.4,3.2Z";

export default function NepalMap({
  place,
  latitude,
  longitude,
}: {
  place: string;
  latitude: number;
  longitude: number;
}) {
  const x = toX(longitude);
  const y = toY(latitude);
  return (
    <svg viewBox="0 0 396 232" role="img" aria-label={`Map of Nepal with ${place} marked`} className="w-full">
      <path d={OUTLINE} className="fill-sand stroke-muted-foreground" strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={9} className="fill-background stroke-primary" strokeWidth={1.5} />
      <circle cx={x} cy={y} r={4.5} className="fill-primary" />
      <text x={x} y={y - 16} textAnchor="middle" className="fill-foreground text-sm font-semibold">
        {place}
      </text>
    </svg>
  );
}
