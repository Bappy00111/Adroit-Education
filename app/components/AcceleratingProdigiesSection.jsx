import Image from "next/image";

export default function AcceleratingProdigiesSection() {
  const stats = [
    { value: "850+", label: "Acceptances Received" },
    { value: "100+ Million USD", label: "Total Financial Aid Received" },
    { value: "500+", label: "T-50 University Offers" },
    { value: "300+", label: "Students served in total" },
  ];

  return (
    <section className="relative isolate overflow-visible">
      {/* ফুল-উইডথ ব্রাউন ব্যান্ড (উচ্চতা ব্রেকপয়েন্টে টিউন করা) */}
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[360px] sm:h-[420px] lg:h-screen"
        style={{ backgroundColor: "#8B5E4C" }}
      />

      {/* ভেতরের কনটেন্ট */}
      <div>
        
      </div>
    </section>
  );
}
