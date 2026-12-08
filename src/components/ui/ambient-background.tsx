"use client";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 vaybik-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]" />

      {/* Soft latte glow. Phones use a gradient; large CSS blurs stall taps. */}
      <div className="absolute -top-44 -left-32 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(200,168,130,0.28)_0%,transparent_68%)] md:bg-[#C8A882]/18 md:blur-[130px]" />

      {/* Mid right accent brown bloom */}
      <div className="absolute top-[34%] -right-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(176,137,104,0.2)_0%,transparent_68%)] md:bg-[#B08968]/12 md:blur-[140px]" />

      {/* Bottom ambient ember */}
      <div className="absolute -bottom-48 left-1/3 h-[420px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(141,104,71,0.16)_0%,transparent_68%)] md:bg-[#8D6847]/10 md:blur-[140px]" />
    </div>
  );
}
