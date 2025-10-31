export default function Gallery(){
  const imgs = ["/apple-touch-icon.png","/apple-touch-icon.png","/apple-touch-icon.png"];
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold mb-8">Hình ảnh / GIF demo</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {imgs.map((src,i)=>(
          <img key={i} src={src} alt={`demo ${i}`} className="rounded-xl border" loading="lazy"/>
        ))}
      </div>
    </section>
  );
}
