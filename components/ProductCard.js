export default function ProductCard({p}) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <img src={p.image} alt={p.title} className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{p.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{p.excerpt}</p>
      </div>
    </div>
  )
}
