import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Giới thiệu</h1>
        <p className="mt-4 text-gray-700">HS Corp cung cấp giải pháp công nghệ, tập trung vào chuyển đổi số, phát triển sản phẩm, và giải pháp IoT.</p>
      </main>
      <Footer />
    </div>
  )
}
