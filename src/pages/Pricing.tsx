export default function Pricing(){
  const plans = [
    {name:"Miễn phí",price:"0đ",desc:"Dùng thử tại cửa hàng"},
    {name:"Pro",price:"Liên hệ",desc:"Tối ưu hoá, hỗ trợ, tuỳ biến"}
  ];
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold mb-8">Giá</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {plans.map((p,i)=>(
          <div key={i} className="p-6 rounded-2xl border">
            <div className="flex items-baseline gap-2">
              <h3 className="font-semibold text-xl">{p.name}</h3>
              <span className="text-brand font-bold">{p.price}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">{p.desc}</p>
            <a href="/lien-he" className="inline-block mt-4 px-4 py-2 rounded-lg bg-brand text-white">Liên hệ</a>
          </div>
        ))}
      </div>
    </section>
  );
}
