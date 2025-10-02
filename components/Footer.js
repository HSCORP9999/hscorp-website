export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between">
          <div>
            <div className="font-bold">HS Corp</div>
            <div className="text-sm">Công ty TNHH HS Corp — Sáng tạo cho tương lai</div>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} HS Corp. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
