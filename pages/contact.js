import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Liên hệ</h1>
        <p className="mt-4 text-gray-700">Email: contact@hscorp.com.vn</p>
        <p className="mt-2 text-gray-700">Điện thoại: +84 123 456 789</p>
      </main>
      <Footer />
    </div>
  )
}
