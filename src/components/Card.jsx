
export default function Card({ title, children }) {
  return (
    <div className="bg-white/40 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/30 transition hover:shadow-xl">
      {title && (
        <h3 className="text-lg font-semibold mb-3 text-teal-700 border-b border-teal-100 pb-1">
          {title}
        </h3>
      )}
      <div className="text-gray-700">{children}</div>
    </div>
  );
}
