import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-neutral-200 via-neutral-300 to-neutral-400">
      <header className="absolute top-0 inset-x-0 z-20">
        <nav className="max-w-7xl mx-auto px-6 sm:px-10 py-6 flex items-center justify-between">
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
            T
          </div>

          <ul className="hidden md:flex gap-8 text-[11px] font-semibold tracking-widest uppercase text-black/80">
            <li>
              <a
                href="/products?department_id=f187170d-47a3-4dc7-bef4-881c65732a0b"
                className="hover:text-black"
              >
                Men
              </a>
            </li>
            <li>
              <a
                href="/products?department_id=1ed4ffc9-13b6-4c6c-aa65-e66356cef693"
                className="hover:text-black"
              >
                Women
              </a>
            </li>
            <li>
              <a
                href="/products?category_id=819e29e3-c84e-41c6-830b-c9793ffbeb6a"
                className="hover:text-black"
              >
                Accessories
              </a>
            </li>
            <li>
              <a
                href="/products?category_id=d10b2070-914a-4d58-bbd0-6bd363265557"
                className="hover:text-black"
              >
                Shoes
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Fabric Tech
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-6 text-[11px] font-semibold tracking-widest uppercase text-black/80">
            <button className="hover:text-black">Search</button>
            <button className="hover:text-black">Bag</button>
            <button aria-label="Menu" className="flex flex-col gap-1.5">
              <span className="w-5 h-px bg-black" />
              <span className="w-5 h-px bg-black" />
            </button>
          </div>
        </nav>
      </header>

      <section className="relative h-screen w-full overflow-hidden">
        <div className="flex justify-center">
          <Image
            src="/landing-page-image.png"
            alt=""
            priority
            width={400}
            height={500}
            className="object-cover"
          />
        </div>

        <div className="absolute top-1/3 right-8 sm:right-16 text-right text-white text-[11px] font-semibold uppercase tracking-widest leading-relaxed">
          <p>Hydroguard&reg;</p>
          <p>Pro Membrane</p>
        </div>

        <div className="absolute bottom-10 left-8 sm:left-16 text-white text-[11px] font-semibold uppercase tracking-widest leading-relaxed">
          <p>Stormlock&reg;</p>
          <p>Windproof Barrier</p>
        </div>
      </section>
    </main>
  );
}
