// Processors Photo Quiz (2000–Present · 16 Photos · EN)
(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;
  window.ArcadeQuizEngine.registerBankEn('cpus', [
    {
      eraLabel: 'Year 2000 · Socket A (462)',
      q: 'Which ceramic-packaged AMD processor (Socket A) introduced 256 KB of on-die L2 cache in June 2000, had no heatspreader, and allowed the famous "pencil overclocking" trick across its L1 bridges?',
      a: [
        'AMD Athlon "Thunderbird" (K7)',
        'Intel Pentium III "Coppermine"',
        'AMD Duron "Spitfire" (K7)',
        'VIA Cyrix III "Samuel"'
      ],
      exp: 'Did you know enthusiasts overclocked this chip with an ordinary graphite pencil? The pencil lead bridged the tiny laser-cut L1 bridges on the ceramic package and unlocked the multiplier!',
      wasDasIst: {
        title: 'AMD Athlon "Thunderbird" (K7)',
        nick: '"T-Bird" · The Pencil-Trick Classic',
        year: 'June 2000 (700 MHz – 1.4 GHz)',
        node: '180 nm (Austin / Fab 30 Dresden with copper interconnects)',
        socket: 'Socket A (PGA 462)',
        cores: '1 core · 1 thread (3-way superscalar)',
        trivia: 'On the Athlon Thunderbird, the fragile silicon die sat completely exposed on the ceramic carrier. It became legendary because enthusiasts could simply draw across the laser-cut L1 bridges with a graphite pencil to unlock the clock multiplier!'
      }
    },
    {
      eraLabel: '2000–2004 · NetBurst Era',
      q: 'With which legendary processor family did Intel chase the gigahertz crown starting in 2000 using an ultra-long pipeline of up to 31 stages, until massive heat output forced a change of course?',
      a: [
        'Intel Pentium 4 ("Northwood" / NetBurst)',
        'Intel Pentium III ("Tualatin" / P6 Architecture)',
        'AMD Athlon XP ("Thoroughbred" / K7 Architecture)',
        'Intel Itanium 2 ("McKinley" / IA-64 Platform)'
      ],
      exp: 'Intel originally designed the NetBurst architecture to scale to an astonishing 10 GHz. At just under 4 GHz, however, the chip hit such a massive thermal wall that Intel had to abandon the clock-speed race and pivot entirely to power-efficient multi-core designs.',
      wasDasIst: {
        title: 'Intel Pentium 4 ("Northwood" / NetBurst)',
        nick: 'The Gigahertz Race',
        year: '2000–2006 (shown: 2.80 GHz Northwood, Socket 478)',
        node: '180 nm → 130 nm (Northwood) → 90 nm (Prescott)',
        socket: 'Socket 423 / Socket 478 / LGA 775',
        cores: '1 core (from 3.06 GHz with Hyper-Threading = 2 threads)',
        trivia: 'Intel\'s NetBurst architecture was originally envisioned for up to 10 GHz. While the 130 nm "Northwood" remained very popular, the succeeding "Prescott" ran straight into the physical thermal wall and triggered the shift to multi-core CPUs.'
      }
    },
    {
      eraLabel: 'September 2003 · K8 Revolution',
      q: 'Which revolutionary milestone processor brought the 64-bit x86 instruction-set extension still used in everyday PCs today and the first integrated DDR memory controller to market in 2003?',
      a: [
        'AMD Athlon 64 ("ClawHammer")',
        'Intel Pentium 4 Extreme Edition',
        'Intel Itanium ("Merced")',
        'Transmeta Efficeon (TM8800)'
      ],
      exp: 'While Intel struggled with its incompatible 64-bit Itanium project, AMD created x86-64 on its own. The architecture was so brilliantly backwards-compatible that Intel later had to license it for its own Core CPUs!',
      wasDasIst: {
        title: 'AMD Athlon 64 3200+ ("ClawHammer")',
        nick: 'Founder of x86-64 (AMD64)',
        year: 'September 2003',
        node: '130 nm SOI (Silicon on Insulator)',
        socket: 'Socket 754 / Socket 939',
        cores: '1 core · Integrated DDR memory controller & HyperTransport',
        trivia: 'While Intel failed to win the mainstream with its incompatible Itanium (IA-64), AMD elegantly extended classic x86 to 64-bit (AMD64) — forcing Intel to cross-license it later. It also moved the RAM controller directly onto the CPU.'
      }
    },
    {
      eraLabel: 'March 2003 · Centrino Platform',
      q: 'Which highly efficient laptop processor from Intel\'s Haifa engineering team in Israel launched the Centrino revolution and later rescued Intel from the NetBurst dead end?',
      a: [
        'Intel Pentium M ("Banias" / "Dothan")',
        'Intel Celeron M ("Shelton" / P6)',
        'AMD Mobile Sempron ("Georgetown")',
        'Transmeta Crusoe (TM5800 / VLIW)'
      ],
      exp: 'A Pentium M running at just 1.7 GHz easily outpaced power-hungry 3 GHz desktop PCs of the time. Enthusiasts even sneaked the cool-running mobile chip into high-end gaming desktops using an ASUS socket adapter!',
      wasDasIst: {
        title: 'Intel Pentium M ("Banias" / "Dothan")',
        nick: 'Intel\'s Secret Savior',
        year: '2003–2005 (heart of "Intel Centrino" notebooks)',
        node: '130 nm (Banias) / 90 nm (Dothan)',
        socket: 'Socket 479',
        cores: '1 core · High IPC at just 21–27 W TDP',
        trivia: 'A 1.7 GHz Pentium M beat a 2.8 GHz Pentium 4 in many games at a fraction of the power draw. Enthusiasts even installed it on desktop motherboards via the ASUS CT-479 adapter before Intel built the Core architecture from it.'
      }
    },
    {
      eraLabel: 'May 2005 · Dual-Core Pioneer',
      q: 'Which pioneering desktop processor was the first in 2005 to combine two full 64-bit CPU cores natively on a single shared silicon die?',
      a: [
        'AMD Athlon 64 X2 ("Manchester")',
        'Intel Pentium D ("Smithfield")',
        'IBM PowerPC 970FX ("G5")',
        'Intel Core Duo ("Yonah")'
      ],
      exp: 'While Intel\'s first dual-core simply glued two separate Pentium dies together that bottlenecked over the front-side bus, AMD\'s native dual-core let both cores communicate directly on the same silicon at lightning speed.',
      wasDasIst: {
        title: 'AMD Athlon 64 X2',
        nick: 'Native Dual-Core for Socket 939 & AM2',
        year: 'May 2005 (Manchester / Toledo / Windsor)',
        node: '90 nm / 65 nm SOI',
        socket: 'Socket 939 / Socket AM2',
        cores: '2 cores · 2 threads',
        trivia: 'While Intel\'s first dual-core coupled two separate Pentium 4 dies over the slow front-side bus, the two cores of the Athlon 64 X2 communicated directly on-die with minimal latency.'
      }
    },
    {
      eraLabel: 'July 2006 · Conroe Breakthrough',
      q: 'Which legendary 65 nm dual-core processor kicked off Intel\'s triumphant comeback in summer 2006 with over 40% more performance at 40% lower power consumption?',
      a: [
        'Intel Core 2 Duo ("Conroe" E6600)',
        'AMD Athlon 64 X2 5000+ ("Brisbane")',
        'Intel Pentium Dual-Core E2140',
        'AMD Phenom X3 8750 ("Toliman")'
      ],
      exp: 'Conroe shattered AMD\'s years-long gaming dominance almost overnight. PC enthusiasts could often push the 2.4 GHz model stably past 3.2 GHz on ordinary air cooling without even raising the voltage!',
      wasDasIst: {
        title: 'Intel Core 2 Duo E6600 ("Conroe")',
        nick: 'Intel\'s Grand Architecture Comeback',
        year: 'July 2006',
        node: '65 nm',
        socket: 'LGA 775',
        cores: '2 cores · 2.40 GHz · 4 MB shared Smart L2 cache (65 W TDP)',
        trivia: 'The Core 2 Duo E6600 put an end to the NetBurst era for good: with 4-way superscalar execution and shared L2 cache, it effortlessly overclocked from 2.4 to over 3.2 GHz on many LGA 775 boards.'
      }
    },
    {
      eraLabel: 'January 2007 · Quad-Core Legend',
      q: 'Which first affordable quad-core processor in history became the ultimate long-running legend of the 2000s thanks to its cooler G0 stepping and phenomenal overclockability?',
      a: [
        'Intel Core 2 Quad Q6600 ("Kentsfield")',
        'AMD Phenom X4 9950 Black Edition',
        'Intel Core 2 Extreme QX6700',
        'AMD Phenom II X4 940 Black Edition'
      ],
      exp: 'In its famed "G0 stepping," this 2.4 GHz quad-core could effortlessly be pushed to 3.6 GHz. Many gamers kept the trusty chip running as the solid heart of their gaming rig for an incredible 7 to 8 years!',
      wasDasIst: {
        title: 'Intel Core 2 Quad Q6600 ("Kentsfield")',
        nick: 'The Immortal "G0-Stepping" Quad-Core',
        year: 'January 2007',
        node: '65 nm (multi-chip module of two Conroe dual-core dies)',
        socket: 'LGA 775',
        cores: '4 cores · 4 threads · 2.40 GHz · 2× 4 MB L2 cache',
        trivia: 'Under the Q6600\'s heatspreader sat two neighboring dual-core dies. Once the cooler 95-watt "G0 stepping" arrived in summer 2007, the Q6600 became arguably the longest-lived price-to-performance CPU of the 2000s.'
      }
    },
    {
      eraLabel: 'November 2006 · STI Alliance (PS3)',
      q: 'Which hybrid processor co-developed by Sony, Toshiba, and IBM powered the PlayStation 3 starting in 2006 and went on to set supercomputing records?',
      a: [
        'STI Cell Broadband Engine (Cell BE)',
        'Microsoft Xbox 360 Xenon (Waternoose)',
        'Emotion Engine & Graphics Synthesizer',
        'Nintendo Broadway (PowerPC 750CL)'
      ],
      exp: 'With its 8 vector coprocessors, the Cell chip packed so much compute power that the US Air Force wired together over 1,700 off-the-shelf PlayStation 3 consoles to build a formidable high-performance supercomputer!',
      wasDasIst: {
        title: 'STI Cell Broadband Engine (Cell BE)',
        nick: 'The Heterogeneous Heart of the PlayStation 3',
        year: '2006',
        node: '90 nm → 65 nm → 45 nm SOI',
        socket: 'BGA on the PlayStation 3 motherboard / blade servers',
        cores: '1× PPE (Power Processing Element) + 8× SPE (Synergistic Processing Elements) @ 3.2 GHz',
        trivia: 'Although the Cell CPU was notoriously challenging for game developers to program at first, fully utilizing its 8 vector cores delivered breathtaking floating-point performance — even powering supercomputers like Roadrunner.'
      }
    },
    {
      eraLabel: 'November 2008 · Dawn of the Core i Series',
      q: 'Which milestone processor launched the Core i7 brand in late 2008, replaced the aging front-side bus with QPI, and introduced triple-channel DDR3 memory?',
      a: [
        'Intel Core i7-920 ("Bloomfield")',
        'AMD Phenom II X4 955 ("Deneb")',
        'Intel Core 2 Extreme QX9770',
        'Intel Core i5-750 ("Lynnfield")'
      ],
      exp: 'With the Core i7-920, Intel established the Core i naming scheme still familiar today. The platform was so capable that resourceful tinkerers were still dropping cheap six-core Xeons into used Socket 1366 boards a full decade later.',
      wasDasIst: {
        title: 'Intel Core i7-920 ("Bloomfield" / Nehalem)',
        nick: 'The Very First Core i7 in History',
        year: 'November 2008',
        node: '45 nm High-k Metal Gate',
        socket: 'LGA 1366',
        cores: '4 cores · 8 threads (SMT / Hyper-Threading) · 2.66 GHz',
        trivia: 'With Nehalem, Intel combined four cores monolithically on one die, brought back Hyper-Threading, and moved the memory controller directly into the CPU for the first time with three DDR3 channels on X58 motherboards.'
      }
    },
    {
      eraLabel: 'January 2011 · The 5 GHz Overclocking Icon',
      q: 'Which legendary 32 nm processor from 2011 with a soldered heatspreader and unlocked multiplier is still revered by PC builders as the longest-lived overclocking king of all time?',
      a: [
        'Intel Core i7-2600K ("Sandy Bridge")',
        'AMD FX-8150 ("Bulldozer")',
        'Intel Core i7-3770K ("Ivy Bridge")',
        'Intel Core i7-4790K ("Devil\'s Canyon")'
      ],
      exp: 'Thanks to its high-grade soldered heatspreader, Sandy Bridge effortlessly hit 4.8 to 5.0 GHz on modest air coolers. Because Intel switched to cheap thermal paste on subsequent generations, millions of PC owners refused to upgrade for years.',
      wasDasIst: {
        title: 'Intel Core i7-2600K ("Sandy Bridge")',
        nick: 'Masterpiece of the 32 nm Era (with Soldered IHS!)',
        year: 'January 2011',
        node: '32 nm',
        socket: 'LGA 1155',
        cores: '4 cores · 8 threads · 3.40 GHz (boost 3.80 GHz, OC often 4.8–5.0 GHz)',
        trivia: 'Sandy Bridge introduced an internal micro-op cache, a fast ring bus, and an indium-soldered heatspreader. As a result, the i5-2500K and i7-2600K ran remarkably cool at 4.8 GHz and lasted nearly a decade.'
      }
    },
    {
      eraLabel: '2011/2012 · Socket AM3+ & CMT Modules',
      q: 'Which AMD processor family made headlines from 2011 with shared floating-point modules and liquid-nitrogen clock speeds above 8.4 GHz, yet disappointed in everyday IPC?',
      a: [
        'AMD FX Series ("Bulldozer")',
        'AMD Phenom II X6 ("Thuban")',
        'Intel Core i7-3960X ("Sandy Bridge-E")',
        'AMD A10-5800K ("Trinity" APU)'
      ],
      exp: 'Although the chip set a spectacular Guinness World Record at 8.429 GHz, its shared-module design flopped so badly in games that AMD teetered near bankruptcy and had to invent Zen completely from scratch.',
      wasDasIst: {
        title: 'AMD FX Series ("Bulldozer" / "Piledriver" · AM3+)',
        nick: 'Clock-Speed Record Holder with Module Architecture',
        year: 'October 2011 (Bulldozer) / October 2012 (Vishera / Piledriver)',
        node: '32 nm SOI (GlobalFoundries Dresden)',
        socket: 'Socket AM3+ (PGA 942)',
        cores: 'Up to 4 modules / 8 integer cores (FX-8150 / FX-8350)',
        trivia: 'Even though its shared decoders and floating-point units led to weak per-clock gaming performance, Bulldozer hit 8,429 MHz under liquid nitrogen and forced the clean-sheet redesign that became Zen.'
      }
    },
    {
      eraLabel: 'Since 2012 · ARM Single-Board Revolution',
      q: 'Which credit-card-sized $35 computer with an ARM SoC was originally meant in 2012 only to help British computer-science students, yet went on to sell over 60 million units?',
      a: [
        'Raspberry Pi (Broadcom BCM)',
        'Arduino Uno (Microchip AVR)',
        'BeagleBone Black (TI Sitara)',
        'Intel Edison (Quark SoC)'
      ],
      exp: 'Its creators initially hoped modestly to sell 10,000 units to UK schools. On launch day, electronics distributors\' web servers crashed completely under the global stampede of makers and hobbyists!',
      wasDasIst: {
        title: 'Raspberry Pi (Broadcom ARM SoC)',
        nick: 'The $35 Computer That Brought ARM to the Desk',
        year: '2012 (Model B with BCM2835) to today (shown: Pi 4 Model B with BCM2711)',
        node: '40 nm (Pi 1) → 28 nm (Pi 4) → 16 nm (Pi 5)',
        socket: 'BGA System-on-a-Chip (SoC)',
        cores: '1× ARM11 @ 700 MHz (Pi 1) up to 4× Cortex-A76 @ 2.4 GHz (Pi 5)',
        trivia: 'Eben Upton and the Raspberry Pi Foundation originally expected to sell about 10,000 boards in total in 2012 — on day one alone, distributor websites collapsed under hundreds of thousands of orders.'
      }
    },
    {
      eraLabel: 'March 2017 · The +52% IPC Comeback',
      q: 'With which eight-core processor for Socket AM4 did AMD pull off a sensational +52% IPC leap in spring 2017 and shatter the long-standing monopoly of pricey quad-cores?',
      a: [
        'AMD Ryzen 7 1800X ("Zen 1")',
        'Intel Core i7-7700K ("Kaby Lake")',
        'AMD Threadripper 1900X',
        'Intel Core i7-6900K ("Broadwell-E")'
      ],
      exp: 'Before Ryzen launched, Intel charged an eye-watering €1,000+ for an eight-core CPU. Suddenly AMD offered the same multithreaded muscle for less than half the price on an affordable mainstream platform!',
      wasDasIst: {
        title: 'AMD Ryzen 7 1800X ("Summit Ridge" / Zen 1)',
        nick: 'Kickoff of the Long-Lived AM4 Platform',
        year: 'March 2017',
        node: '14 nm LPP (GlobalFoundries)',
        socket: 'Socket AM4 (PGA 1331)',
        cores: '8 cores · 16 threads (2 CCXs of 4 cores linked via Infinity Fabric)',
        trivia: 'Until February 2017, an eight-core Intel CPU cost over €1,000. The Ryzen 7 1800X delivered comparable multithreaded performance at half the price on the remarkably long-lived AM4 mainstream socket.'
      }
    },
    {
      eraLabel: '2017–Present · HEDT & Workstation Giant',
      q: 'Which colossal HEDT and workstation processor family uses massive sockets with up to 4,844 pins to pack dozens of compute cores from modular chiplets onto one substrate?',
      a: [
        'AMD Ryzen Threadripper',
        'Intel Core i9 Extreme Edition',
        'Intel Xeon Phi Coprocessor',
        'Apple Mac Pro Afterburner'
      ],
      exp: 'Threadripper started quietly as an unofficial after-hours passion project by a small group of AMD engineers. The modular chiplet design proved so brilliant that it revolutionized AMD\'s entire server and high-end lineup!',
      wasDasIst: {
        title: 'AMD Ryzen Threadripper (shown: 7970X underside)',
        nick: 'The Server-Sized Multi-Chiplet Powerhouse',
        year: 'Since August 2017 (16-core 1950X up to 96-core 7995WX)',
        node: '14 nm → 7 nm → 5 nm TSMC (Chiplets / CCDs)',
        socket: 'TR4 / sTRX4 / sTR5 (LGA 4094 / LGA 4844)',
        cores: '16 to 96 cores (32 to 192 threads) · Quad- to Octa-Channel RAM',
        trivia: 'Threadripper began as a spare-time project by a handful of enthusiastic AMD engineers. By combining compact 8-core chiplets with a central I/O die, AMD transformed yields for ultra-high-core-count CPUs.'
      }
    },
    {
      eraLabel: 'November 2020 · Apple Silicon Turning Point',
      q: 'Which ultra-efficient 5 nm ARM chip with memory integrated right onto the package ushered in the Mac\'s radical departure from Intel processors in late 2020?',
      a: [
        'Apple M1 (Unified Memory)',
        'Qualcomm Snapdragon 8cx Gen 2',
        'Intel Core i7-1185G7 ("Tiger Lake")',
        'Samsung Exynos 2100'
      ],
      exp: 'With ultra-short traces to its shared Unified Memory, even the fanless MacBook Air ran so fast and cool that it put many heavy, roaring Intel gaming laptops to shame!',
      wasDasIst: {
        title: 'Apple M1 (Apple Silicon SoC)',
        nick: 'Unified Memory & Fanless 5 nm Efficiency',
        year: 'November 2020',
        node: '5 nm (TSMC N5 · 16 billion transistors)',
        socket: 'BGA with integrated Unified Memory (two DRAM packages right beside the die)',
        cores: '8 CPU cores (4× "Firestorm" Performance + 4× "Icestorm" Efficiency) + 8-core GPU + 16-core NPU',
        trivia: 'In the photo you can see the glossy M1 silicon die on the left and the two LPDDR4X memory packages right next to it on the same substrate. Its extraordinarily wide instruction decoder let the fanless MacBook Air outperform much louder laptops.'
      }
    },
    {
      eraLabel: 'April 2022 · Stacked 3D Cache',
      q: 'Which AM4 processor became the first gaming chip in 2022 to bond an extra 64 MB SRAM tile directly on top of the compute die in 3D using microscopic hybrid bonding?',
      a: [
        'AMD Ryzen 7 5800X3D (3D V-Cache)',
        'Intel Core i9-12900KS ("Alder Lake")',
        'AMD Ryzen 9 5950X ("Zen 3")',
        'Intel Core i7-5775C (Iris Pro eDRAM)'
      ],
      exp: 'Equipped with a gigantic 96 MB of L3 cache, this chip turned into an absolute gaming powerhouse: five-year-old motherboards from 2017 suddenly outran brand-new, expensive flagship rivals!',
      wasDasIst: {
        title: 'AMD Ryzen 7 5800X3D (with 3D V-Cache)',
        nick: 'The Crowning Finale for Socket AM4',
        year: 'April 2022',
        node: '7 nm TSMC + stacked 7 nm SRAM die (TSMC SoIC Hybrid Bonding)',
        socket: 'Socket AM4',
        cores: '8 cores · 16 threads · 96 MB L3 cache (32 MB base + 64 MB 3D V-Cache)',
        trivia: 'Through direct copper-to-copper bonding without solder bumps, the L3 cache grows into the third dimension. Because games are highly sensitive to memory latency, the 5800X3D gave aging AM4 boards another round of top-tier gaming speed.'
      }
    }
  ]);
})();
