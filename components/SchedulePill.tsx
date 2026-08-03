export type ScheduleSlot = {
  day: string;
  time: string;
  type: string;
};

export default function SchedulePill({ day, time, type }: ScheduleSlot) {
  return (
    <div className="rounded-lg border border-white/15 bg-white/[0.08] px-6 py-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-white/[0.12]">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{day}</p>
      <p className="mt-2 font-display text-4xl leading-none tracking-wide text-white">
        {time}
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-white/55">
        {type}
      </p>
    </div>
  );
}
