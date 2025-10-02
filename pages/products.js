import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import fs from 'fs'
import path from 'path'

export default function Products({ products }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Sản phẩm</h1>
        <p className="text-gray-600 mt-2">Danh sách sản phẩm demo.</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}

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
