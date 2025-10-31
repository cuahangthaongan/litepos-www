export default function Home() {
  return (
    <section className="py-16">
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          POS gọn nhẹ cho cửa hàng — chạy 24/24 tại chỗ, dùng trên iPhone qua domain
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          In hoá đơn K80, báo cáo nhanh, PWA, Cloudflare Tunnel bảo vệ truy cập từ xa.
        </p>
        <div className="flex justify-center gap-3">
          <a href="https://litepos.io.vn/" className="px-5 py-3 rounded-xl bg-brand text-white">Vào POS</a>
          <a href="/tinh-nang" className="px-5 py-3 rounded-xl border">Xem tính năng</a>
        </div>
        <img src="/apple-touch-icon.png" alt="LitePOS mockup" className="mx-auto w-40 opacity-80" />
      </div>
      <div className="grid md:grid-cols-3 gap-6 mt-16">
        {["Nhanh & nhẹ","Hoạt động ổn định","Báo cáo rõ ràng"].map((t,i)=>(
          <div key={i} className="p-6 rounded-2xl border">
            <h3 className="font-semibold mb-2">{t}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Mô tả ngắn cho USP.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
