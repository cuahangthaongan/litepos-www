export default function Contact(){
  return (
    <section className="py-16 max-w-xl">
      <h1 className="text-3xl font-bold mb-8">Liên hệ</h1>
      <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="space-y-4">
        <input className="w-full border rounded-lg p-3" name="name" placeholder="Họ tên" required/>
        <input className="w-full border rounded-lg p-3" name="email" placeholder="Email" type="email" required/>
        <textarea className="w-full border rounded-lg p-3" name="message" placeholder="Nội dung" rows={5} required></textarea>
        <button className="px-4 py-2 rounded-lg bg-brand text-white">Gửi</button>
      </form>
      <p className="text-xs text-gray-500 mt-2">Xử lý form bởi Formspree. Thay YOUR_FORM_ID bằng mã form của bạn.</p>
    </section>
  );
}
