/** Đường cong nối hero tối sang phần nền sáng, viền cam mảnh. Chỉ để trang trí. */
export function HeroCurve() {
  return (
    <div aria-hidden className="relative left-1/2 -ml-[50vw] h-[130px] w-screen overflow-hidden md:h-[230px]">
      <div className="shadow-horizon absolute -top-[160px] -left-1/4 h-[220px] w-[150%] rounded-[50%] bg-hero-end md:-top-[320px] md:h-[430px]" />
    </div>
  );
}
