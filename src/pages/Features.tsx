export default function Features(){
  const items = [
    {title:"POS & hoá đơn K80",desc:"Bán hàng nhanh, in K80 chuẩn."},
    {title:"Báo cáo lợi nhuận",desc:"KPI, top sản phẩm, phân rã thanh toán."},
    {title:"PWA mobile",desc:"Cài trên iPhone như app, offline trang marketing."},
    {title:"Cloudflare Tunnel",desc:"Truy cập từ xa qua domain riêng."}
  ];
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold mb-8">Tính năng</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((i,idx)=>(
          <div key={idx} className="p-6 rounded-2xl border">
            <h3 className="font-semibold">{i.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
