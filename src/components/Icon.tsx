type IconProps = {
  name: 'wifi' | 'battery' | 'bell' | 'power' | 'back' | 'copy' | 'external'
  size?: number
}

const paths = {
  wifi: 'M3 8.5a12 12 0 0 1 18 0M6 12a8 8 0 0 1 12 0M9 15.5a4 4 0 0 1 6 0M12 19h.01',
  battery: 'M3 7h15v10H3zM18 10h2v4h-2',
  bell: 'M18 16H6l1.5-2v-4a4.5 4.5 0 0 1 9 0v4zM10 19h4',
  power: 'M12 2v7M5.8 5.8a8 8 0 1 0 12.4 0',
  back: 'M15 18l-6-6 6-6',
  copy: 'M8 8h11v11H8zM5 16H4V5h11v1',
  external: 'M14 3h7v7M10 14L21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5',
}

export default function Icon({ name, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
