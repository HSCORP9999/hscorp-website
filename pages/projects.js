import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Dự án</h1>
        <p className="mt-4 text-gray-700">Các dự án demo minh họa năng lực của HS Corp.</p>
      </main>
      <Footer />
    </div>
  )
}
