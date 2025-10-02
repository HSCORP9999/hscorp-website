import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Dịch vụ</h1>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 border rounded">
            <h4 className="font-semibold">Tư vấn chuyển đổi số</h4>
            <p className="text-sm text-gray-600 mt-2">Lộ trình chuyển đổi số cho doanh nghiệp.</p>
          </div>
          <div className="p-4 border rounded">
            <h4 className="font-semibold">Phát triển phần mềm</h4>
            <p className="text-sm text-gray-600 mt-2">Ứng dụng web và mobile.</p>
          </div>
          <div className="p-4 border rounded">
            <h4 className="font-semibold">Dịch vụ vận hành</h4>
            <p className="text-sm text-gray-600 mt-2">Bảo trì, nâng cấp, bảo mật.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
