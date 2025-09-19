import { useEffect, useRef } from "react";

export default function AutoScrollGallery() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scrollContainer = containerRef.current;
    let currentIndex = 0;

    const scrollNext = () => {
      if (!scrollContainer) return;

      // lebar 1 gambar + gap (disesuaikan dengan Tailwind: w-60 + gap-4 ≈ 256px)
      const itemWidth = 240; 

      currentIndex++;
      const newScrollLeft = currentIndex * itemWidth;

      // animasi smooth scroll
      scrollContainer.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });

      // reset kalau sudah sampai ujung
      if (
        newScrollLeft + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth
      ) {
        currentIndex = 0;
        scrollContainer.scrollTo({ left: 0, behavior: "smooth" });
      }
    };

    // jalan tiap 2 detik
    const autoScroll = setInterval(scrollNext, 2000);

    return () => clearInterval(autoScroll);
  }, []);

  return (
<div className="parent md:px-10 md:min-h-screen overflow-hidden md:overflow-auto">

  <div className="header-very-top md:h-[25vh]  flex align-top md:items-start md:justify-between justify-center p-0 md:text-[13rem] flex-wrap text-8xl">
      <h1 className="h-first md:-mt-8 font-bold m-0 md:h-20 -mt-3 ">service</h1>
      <i className="h-second  md:-mt-5 h-20 font-serif -mt-8 m">service</i>
  </div>

  <div className="header-2 w-[100%] h-10 flex items-center md:justify-end md:opacity-100 opacity-0">
    <ul className="flex font-serif md:text-2xl md:mb-2 gap-4">
      <li>
        <a href="#">Werk</a>
      </li>
      <li>
        <a href="#">Overk</a>
      </li>
      <li>
        <a href="#">Contact</a>
      </li>
    </ul>
  </div>

  <div className="header-very-top md:h-[25vh] px-3  flex align-top items-end justify-between ">
    <div className="text md:w-[40%] md:text-[13px] w-[100%] text-[10px]">
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio eius quasi maxime reprehenderit asperiores voluptatum iusto iste earum excepturi quia!</p>
      <br />
      <p>Lorem ipsum orem ipsum dolor sit amet consectetur adipisicing elit. Distinctio eius quasi maxime reprehenderit asperiores dolor sit amet consectetur adipisicing elit. Distinctio eius quasi maxime reprehenderit asperiores voluptatum iusto iste earum excepturi quia!</p>
      <br />
      <p> voluptatum iusto iste earum excepturi quia!</p>
    </div>
  </div>

  <div className="image-mobile image-scroll w-[100%] flex items-center justify-center mt-10 md:hidden" >

    <div className="overflow-x-auto gap-1 scroll-smooth w-[100%] md:opacity-0 flex flex-wrap justify-center">
        <img src="https://picsum.photos/300/400?1" alt="" className="w-[120px] flex-shrink-0" />
        <img src="https://picsum.photos/300/400?2" alt="" className="w-[120px] flex-shrink-0" />
        <img src="https://picsum.photos/300/400?3" alt="" className="w-[120px] flex-shrink-0" />
        <img src="https://picsum.photos/300/400?4" alt="" className="w-[120px] flex-shrink-0" />
        <img src="https://picsum.photos/300/400?5" alt="" className="w-[120px] flex-shrink-0" />
        <img src="https://picsum.photos/300/400?6" alt="" className="w-[120px] flex-shrink-0" />
      </div>

  </div>


    <div className="image-scroll w-[100%] md:flex items-center justify-center mt-2 md:opacity-100 hidden">
      <div
        ref={containerRef} className="flex overflow-x-auto gap-4 scroll-smooth p-4 w-[100%]">
        <img src="https://picsum.photos/300/400?1" alt="" className="md:w-60 flex-shrink-0" />
        <img src="https://picsum.photos/300/400?2" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?3" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?4" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?5" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?6" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?7" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?8" alt="" className="md:w-60  flex-shrink-0" />
        <img src="https://picsum.photos/300/400?9" alt="" className="md:w-60  flex-shrink-0" />
      </div>
    </div>
</div>

  );
}
