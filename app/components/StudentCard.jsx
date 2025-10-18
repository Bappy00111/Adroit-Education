import Image from "next/image";

export default function StudentCard({
  name,
  klass,
  photo,
  bg = "#E17F00",
  uniLogo,
  uniName,
  brandBg = "#8B5E4C",
}) {
  return (
    // সব কার্ডের width/height একই — স্লাইড যাই হোক
    <article className="w-full max-w-[340px] md:max-w-[380px] h-[500px]  rounded-3xl overflow-hidden  ring-1 ring-black/5 flex flex-col">
      {/* টপ রঙ + ছবি */}
      <div className="relative h-[340px] rounded-t-3xl overflow-hidden " style={{ backgroundColor: bg }}>
        <Image
          src={photo}
          alt={`${name} photo`}
          width={400}
          height={500}
          priority
          className="absolute h-full bottom-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[300px] select-none pointer-events-none filter grayscale contrast-110"
        />
        {/* কার্ভড ডিভাইডার */}
        {/* <div className="pointer-events-none absolute inset-x-[-10%] bottom-[-1px] h-10  rounded-t-[2rem]" /> */}
      </div>

      {/* কনটেন্ট */}
      <div className="p-[25px] bg-white ">
        <h5 className="text-slate-900 text-xl font-semibold leading-tight">
          {name}
        </h5>
        <p className="text-slate-600 mt-1">{klass}</p>
      </div>

      {/* ব্র্যান্ড ব্যান্ড নিচে ফিক্সড রাখতে mt-auto */}
      <div className="mt-auto  bg-white px-6 py-4 flex items-center gap-3 rounded-b-3xl" >
        {uniLogo && (
          <Image width={400} height={450} src={uniLogo} alt={uniName ? `${uniName} logo` : "University logo"} className="h-10 w-20 object-contain" />
        )}
        {uniName && (
          <span className="text-white text-sm font-semibold tracking-wide uppercase">
            {uniName}
          </span>
        )}
      </div>
    </article>
  );
}
