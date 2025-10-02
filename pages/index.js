import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import fs from 'fs'
import path from 'path'

export default function Home({ products }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-sky-50">
          <div className="max-w-6xl mx-auto px-4 py-20 flex items-center gap-8">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-sky-800">HS Corp — Innovation for the Future</h1>
              <p className="mt-4 text-gray-700">Chúng tôi cung cấp giải pháp công nghệ, phát triển sản phẩm, và tư vấn chuyển đổi số cho doanh nghiệp.</p>
              <div className="mt-6">
                <a href="#products" className="inline-block bg-sky-700 text-white px-4 py-2 rounded">Xem sản phẩm</a>
              </div>
            </div>
            <div className="w-1/3">
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=60" alt="hero" className="rounded shadow"/>
            </div>
          </div>
        </section>

        <section id="products" className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-gray-800">Sản phẩm nổi bật</h2>
          <p className="text-gray-600 mt-2">Một vài sản phẩm mẫu để demo giao diện — bạn sẽ dễ dàng thay đổi qua CMS.</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
        </section>

        <section className="bg-white border-t">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h3 className="text-xl font-bold">Dịch vụ</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Tư vấn chuyển đổi số</h4>
                <p className="text-sm text-gray-600 mt-2">Hỗ trợ xây dựng lộ trình và triển khai.</p>
              </div>
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Phát triển phần mềm</h4>
                <p className="text-sm text-gray-600 mt-2">Ứng dụng web, mobile, backend.</p>
              </div>
              <div className="p-4 border rounded">
                <h4 className="font-semibold">Hệ thống IoT</h4>
                <p className="text-sm text-gray-600 mt-2">Giải pháp kết nối và thu thập dữ liệu.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 py-12">
          <h3 className="text-xl font-bold">Khách hàng & Dự án</h3>
          <p className="text-gray-600 mt-2">Các logo khách hàng / dự án demo.</p>
          <div className="mt-6 flex gap-6 items-center">
            <img src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=200&q=60" className="h-12 object-contain" alt="client1"/>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&q=60" className="h-12 object-contain" alt="client2"/>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&q=60" className="h-12 object-contain" alt="client3"/>
          </div>
        </section>

        <section className="bg-slate-50 border-t">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h3 className="text-xl font-bold">Liên hệ nhanh</h3>
            <p className="mt-2 text-gray-600">Email: contact@hscorp.com.vn — Điện thoại: +84 123 456 789</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
)
}

import fs from 'fs'
import path from 'path'
export async function getStaticProps() {
  const productsDir = path.join(process.cwd(), 'data', 'products')
  let files = []
  try {
    files = fs.readdirSync(productsDir)
  } catch (e) {
    files = []
  }
  const products = files
    .filter(f => f.endsWith('.json'))
    .map(f => {
      const raw = fs.readFileSync(path.join(productsDir, f), 'utf8')
      const obj = JSON.parse(raw)
      obj.slug = f.replace(/\.json$/, '')
      return obj
    })
  return { props: { products } }
}
