export default function Gateway() {
  return (
    <section>
      <div className="section-bg">
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/bg_2.jpg`} alt="" />
      </div>
      <div className="section-header">
        <h1>Gateway</h1>
      </div>
    </section>
  );
}
