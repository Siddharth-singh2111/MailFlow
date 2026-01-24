interface MetricCardProps {
  label: string;
  value: string | number;
}

export default function MetricCard({
  label,
  value,
}: MetricCardProps) {
  return (
    <div className="bg-white border rounded-xl p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
    </div>
  );
}
