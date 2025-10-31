export default function FAQ(){
  const faqs = [
    {q:"Có dùng được trên iPhone không?",a:"Có, qua PWA và Cloudflare Tunnel."},
    {q:"Mất mạng thì sao?",a:"Trang marketing vẫn offline ở mức cơ bản; POS phụ thuộc backend tại cửa hàng."}
  ];
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold mb-8">FAQ</h1>
      <div className="space-y-4">
        {faqs.map((f,i)=>(
          <details key={i} className="p-4 rounded-xl border">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
