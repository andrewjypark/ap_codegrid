export default function Home() {
  return (
    <section>
      <div className="section-bg">
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/bg_1.jpg`} alt="" />
      </div>
      <div className="section-header">
        <h1>Homebase</h1>
      </div>
    </section>
  );
}
