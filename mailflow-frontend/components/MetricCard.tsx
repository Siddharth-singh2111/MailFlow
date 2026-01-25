interface MetricCardProps {
  label: string;
  value: string | number;
}

export default function MetricCard({
  label,
  value,
}: MetricCardProps) {
  return (
    <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 relative overflow-hidden group hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
      
      {/* Decorative Top Bar (Turns Pink on Hover) */}
      <div className="absolute top-0 left-0 w-full h-2 bg-slate-200 group-hover:bg-pink-500 transition-colors border-b-2 border-black/5"></div>

      <div className="mt-2">
        <p className="font-pixel-header text-[10px] text-slate-500 uppercase tracking-widest mb-1">
          {label}
        </p>
        <p className="font-pixel-body text-4xl text-black truncate leading-none">
          {value}
        </p>
      </div>

      {/* Decorative Corner Pixel */}
      <div className="absolute bottom-1 right-1 w-2 h-2 bg-black opacity-10 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
}