import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-sky-700">HS Corp</div>
        <nav className="space-x-6">
          <Link href="/"><a className="hover:text-sky-600">Trang chủ</a></Link>
          <Link href="/about"><a className="hover:text-sky-600">Giới thiệu</a></Link>
          <Link href="/products"><a className="hover:text-sky-600">Sản phẩm</a></Link>
          <Link href="/services"><a className="hover:text-sky-600">Dịch vụ</a></Link>
          <Link href="/projects"><a className="hover:text-sky-600">Dự án</a></Link>
          <Link href="/contact"><a className="hover:text-sky-600">Liên hệ</a></Link>
        </nav>
      </div>
    </header>
  )
}
