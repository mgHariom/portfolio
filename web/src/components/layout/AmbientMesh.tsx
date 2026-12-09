export function AmbientMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Top-right sky/cyan atmospheric glow behind the isometric TLS card */}
      <div
        className="absolute -top-24 right-[-6rem] h-[34rem] w-[36rem] rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at center, var(--glow-mesh-2) 0%, transparent 70%)',
        }}
      />

      {/* Emerald bloom behind the hero visual and project cards */}
      <div
        className="absolute top-[16%] right-[20%] h-[28rem] w-[28rem] rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at center, var(--glow-mesh-1) 0%, transparent 72%)',
        }}
      />

      {/* Bottom-left emerald/cyan atmospheric glow anchoring the lower grid */}
      <div
        className="absolute bottom-[-8rem] -left-24 h-[36rem] w-[38rem] rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at center, var(--glow-mesh-1) 0%, var(--glow-mesh-2) 42%, transparent 72%)',
        }}
      />

    </div>
  )
}
