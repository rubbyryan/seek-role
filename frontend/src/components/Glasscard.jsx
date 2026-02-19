function GlassCard({ children }) {
  return (
    <div className="
      backdrop-blur-lg
      bg-white/20 dark:bg-white/10
      border border-white/30 dark:border-white/20
      rounded-2xl
      shadow-xl
      p-6
      transition
      hover:scale-[1.02]
    ">
      {children}
    </div>
  );
}

export default GlassCard;
