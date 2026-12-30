// Graphics Cards Photo Quiz (1999–Present · 16 Photos · EN)
(function () {
  'use strict';
  if (!window.ArcadeQuizEngine || typeof window.ArcadeQuizEngine.registerBankEn !== 'function') return;
  window.ArcadeQuizEngine.registerBankEn('gpus', [
    {
      eraLabel: 'June 2000 · The Last 3dfx Flagship',
      q: 'Which cult graphics card from 2000 paired two VSA-100 chips in internal SLI with its own Molex power connector and dazzled gamers with silky-smooth RGSS anti-aliasing?',
      a: [
        '3dfx Voodoo5 5500 AGP',
        'ATi Rage Fury MAXX AGP',
        'Matrox Parhelia 512 AGP',
        'S3 Savage 2000 AGP 64MB'
      ],
      exp: 'Did you know the Voodoo5 drew so much power that it became the very first consumer graphics card to require a dedicated hard-drive Molex power plug? Its silky 4× RGSS full-scene anti-aliasing was miles ahead of the competition.',
      wasDasIst: {
        title: '3dfx Voodoo5 5500 (2× VSA-100)',
        nick: 'The Legendary Final Stand of 3dfx',
        year: 'June 2000',
        chip: '2× 3dfx VSA-100 @ 166 MHz (250 nm)',
        vram: '64 MB SDRAM (2× 32 MB, 32 MB effectively usable)',
        bus: 'AGP Universal / PCI + 4-pin Molex power connector',
        trivia: 'Thanks to Rotated Grid Supersampling (4× RGSS), the Voodoo5 5500 delivered edge smoothing in 2000 that rivals could only dream of. Lacking hardware T&L, however, the 3dfx era came to an end in late 2000.'
      }
    },
    {
      eraLabel: '1999/2000 · Birth of the Term "GPU"',
      q: 'Which graphics card did NVIDIA officially market in late 1999 as "The World\'s First GPU" because it offloaded lighting and geometry calculations (Hardware T&L) from the CPU?',
      a: [
        'NVIDIA GeForce 256 DDR',
        'NVIDIA RIVA TNT2 Ultra',
        '3dfx Voodoo3 3500 TV AGP',
        'ATi Radeon 64 MB DDR VIVO'
      ],
      exp: 'Before the GeForce 256, the main CPU had to painstakingly compute every single 3D polygon and light source itself. By moving that work onto the graphics chip, NVIDIA practically invented the term "GPU" single-handedly!',
      wasDasIst: {
        title: 'NVIDIA GeForce 256 DDR (NV10)',
        nick: '"The World\'s First GPU" (Hardware T&L)',
        year: 'Late 1999 / Early 2000 (DDR version)',
        chip: 'NV10 (220 nm · 17 million transistors)',
        vram: '32 MB SDR or DDR-SGRAM (128-bit)',
        bus: 'AGP 4×',
        trivia: 'Until the GeForce 256, the main processor had to calculate all 3D triangle coordinates and light sources. Offloading Transform & Lighting (T&L) to the GPU let NVIDIA pull ahead in Quake III Arena.'
      }
    },
    {
      eraLabel: '2001 · Programmable Pixel & Vertex Shaders',
      q: 'With which legendary graphics-card generation did NVIDIA introduce freely programmable pixel and vertex shaders for DirectX 8.0 in 2001, revolutionizing 3D water effects?',
      a: [
        'NVIDIA GeForce3',
        'NVIDIA GeForce4 MX 440',
        'ATi Radeon 8500 Pro',
        'Kyro II PowerVR STG4000'
      ],
      exp: 'Programmable shaders are what made realistic reflective water surfaces in games like Morrowind possible in the first place. Before that, graphics cards could only execute rigid, hard-wired pipeline stages!',
      wasDasIst: {
        title: 'NVIDIA GeForce3 Ti 500 (NV20)',
        nick: 'The Dawn of the Programmable Shader Era',
        year: '2001',
        chip: 'NV20 (150 nm · 57 million transistors)',
        vram: '64 MB DDR @ 250 MHz (500 MHz effective)',
        bus: 'AGP 4× · DirectX 8.0 (Shader Model 1.1)',
        trivia: 'Before the GeForce3, 3D cards relied on fixed register combiners. The GeForce3\'s programmable engine finally enabled realistic water surfaces and pixel-accurate reflections (such as in Morrowind).'
      }
    },
    {
      eraLabel: 'August 2002 · ATi\'s DirectX 9 Bombshell',
      q: 'With which legendary red graphics card ("R300" chip, 256-bit memory bus) did ATi blindsided its rivals in summer 2002 and seize the 3D crown with full DirectX 9 precision?',
      a: [
        'ATi Radeon 9700 Pro',
        'NVIDIA GeForce4 Ti 4600',
        'ATi Radeon 8500 XT Pro',
        'Matrox Millennium G550'
      ],
      exp: 'The Radeon 9700 Pro was so overwhelmingly superior that even legendary engine programmer John Carmack praised it as a milestone at QuakeCon. It outperformed NVIDIA\'s flagship by nearly a factor of two!',
      wasDasIst: {
        title: 'ATi Radeon 9700 Pro (R300)',
        nick: 'Arguably the Most Dominant ATi Card of All Time',
        year: 'August 2002',
        chip: 'ATi R300 (150 nm · 110 million transistors)',
        vram: '128 MB DDR (256-bit memory interface!)',
        bus: 'AGP 8× · DirectX 9.0 (Shader Model 2.0)',
        trivia: 'The Radeon 9700 Pro doubled memory bandwidth with its L-shaped 256-bit layout and already delivered true DirectX 9.0 with blazing-fast anti-aliasing in summer 2002 for titles like Half-Life 2.'
      }
    },
    {
      eraLabel: 'January 2003 · The Infamous "Leaf Blower"',
      q: 'Which notorious NVIDIA graphics card went down in hardware history in 2003 as the "Hair Dryer," "Dustbuster," and "Leaf Blower" due to its deafeningly loud dual-slot "FlowFX" cooler?',
      a: [
        'NVIDIA GeForce FX 5800 Ultra',
        'ATi Radeon X1800 XT Platinum',
        'NVIDIA GeForce 7900 GTX Dual',
        '3dfx Voodoo Rush AGP Edition'
      ],
      exp: 'At over 60 decibels, the "FlowFX" blower was so infernally loud that exasperated gamers joked about wearing earplugs. NVIDIA later took the mockery in stride and filmed a legendary self-parody video featuring a hair dryer!',
      wasDasIst: {
        title: 'NVIDIA GeForce FX 5800 Ultra (NV30)',
        nick: '"FlowFX" / "The Leaf Blower" ("Dustbuster")',
        year: 'Spring 2003',
        chip: 'NV30 (130 nm TSMC · 125 million transistors @ 500 MHz)',
        vram: '128 MB DDR2 @ 500 MHz (1 GHz effective, 128-bit)',
        bus: 'AGP 8× · DirectX 9.0a',
        trivia: 'To tame a 500 MHz clock on 130 nm silicon, NVIDIA fitted the copper "FlowFX" turbine, which topped 60 decibels under 3D load. NVIDIA later even produced a famous tongue-in-cheek video poking fun at the FX hair dryer.'
      }
    },
    {
      eraLabel: 'April 2004 · Shader Model 3.0 & SLI Comeback',
      q: 'With which flagship ("NV40" chip) did NVIDIA redeem itself after the FX debacle in 2004, introducing Shader Model 3.0 with true HDR rendering and reviving SLI?',
      a: [
        'NVIDIA GeForce 6800 Ultra',
        'ATi Radeon X800 XT Platinum',
        'NVIDIA GeForce FX 5950 Ultra',
        'ATi Radeon 9800 XT Pro 256MB'
      ],
      exp: 'With 16 full pixel pipelines and 222 million transistors, NVIDIA doubled shader throughput overnight. Paired with Far Cry and Splinter Cell, the card showcased breathtaking HDR lighting for the very first time.',
      wasDasIst: {
        title: 'NVIDIA GeForce 6800 Ultra (NV40)',
        nick: 'Quadrupling Pipelines & the Rebirth of SLI',
        year: 'April 2004',
        chip: 'NV40 (130 nm IBM · 222 million transistors)',
        vram: '256 MB (later 512 MB) GDDR3 (256-bit)',
        bus: 'AGP 8× & PCIe ×16 · DirectX 9.0c (Shader Model 3.0)',
        trivia: 'The GeForce 6 series was a technical triumph: it was the first architecture to support full FP16 HDR bloom effects and Shader Model 3.0, while the 6600 GT became a massive price-to-performance hit.'
      }
    },
    {
      eraLabel: 'November 2006 · "But can it run Crysis?"',
      q: 'Which monumental graphics card ("G80" chip, 768 MB VRAM) ushered in the era of CUDA and unified shaders in November 2006 and became the king for the visual benchmark "Crysis"?',
      a: [
        'NVIDIA GeForce 8800 GTX',
        'ATi Radeon HD 2900 XT 512MB',
        'NVIDIA GeForce 7950 GX2 Dual',
        'NVIDIA GeForce GTX 280 1GB'
      ],
      exp: 'The 8800 GTX was a once-in-a-generation breakthrough: instead of separate pixel and vertex pipelines, 128 unified shaders dynamically handled every workload. It founded NVIDIA\'s CUDA platform, which powers the global AI revolution today!',
      wasDasIst: {
        title: 'NVIDIA GeForce 8800 GTX (G80)',
        nick: '"King of the Crysis Era" · Birth of CUDA & Unified Shaders',
        year: 'November 2006',
        chip: 'G80 (90 nm · 681 million transistors · 128 stream processors @ 1,350 MHz)',
        vram: '768 MB GDDR3 on a 384-bit memory interface',
        bus: 'PCIe ×16 · DirectX 10.0 · First CUDA architecture',
        trivia: 'The G80 chip inside the 8800 GTX transformed the GPU from a rigid 3D accelerator into a general-purpose parallel supercomputer. Together with Crysis in 2007, this card defined an entire era of PC gaming.'
      }
    },
    {
      eraLabel: 'June 2008 · The First GDDR5 Pioneer',
      q: 'Which ATi graphics card ("RV770" chip) became the world\'s first card to adopt ultra-fast GDDR5 memory in summer 2008 and stunned NVIDIA with an aggressive price under €250?',
      a: [
        'ATi Radeon HD 4870 with GDDR5',
        'NVIDIA GeForce 9800 GTX',
        'ATi Radeon HD 3870 GDDR4',
        'NVIDIA GeForce GTX 260'
      ],
      exp: 'Instead of building gigantic, costly monster chips like NVIDIA, ATi crafted a lean, efficient die paired with brand-new GDDR5 memory. Its price-to-performance ratio was so devastating that NVIDIA had to slash GTX 280 prices overnight.',
      wasDasIst: {
        title: 'ATi Radeon HD 4870 (RV770)',
        nick: 'The "Sweet Spot" Strategy & World Premiere of GDDR5',
        year: 'June 2008',
        chip: 'RV770 (55 nm TSMC · 956 million transistors · 800 VLIW5 ALUs)',
        vram: '512 MB / 1 GB GDDR5 (256-bit, double the data rate of GDDR3)',
        bus: 'PCIe 2.0 ×16 · DirectX 10.1',
        trivia: 'Rather than designing a huge, expensive monster die, ATi paired a massive boost in execution units on RV770 with brand-new GDDR5 memory — delivering nearly the speed of a GTX 280 at half the cost.'
      }
    },
    {
      eraLabel: 'September 2009 · World\'s First DirectX 11 GPU',
      q: 'Which graphics card with a distinctive "Batmobile" shroud arrived in autumn 2009 as the world\'s first DirectX 11 GPU with hardware tessellation and "Eyefinity" multi-monitor gaming?',
      a: [
        'ATi Radeon HD 5870',
        'NVIDIA GeForce GTX 480',
        'AMD Radeon HD 6970',
        'NVIDIA GeForce GTX 295'
      ],
      exp: 'Because of its twin rear exhaust vents, fans affectionately nicknamed it the "Batmobile." It beat NVIDIA\'s DirectX 11 cards to market by a full six months and drew a sensational 27 watts at idle!',
      wasDasIst: {
        title: 'ATi / AMD Radeon HD 5870 ("Cypress")',
        nick: '"Batmobile" Design · World\'s First DirectX 11 Card',
        year: 'September 2009',
        chip: 'Cypress XT (40 nm TSMC · 2.15 billion transistors)',
        vram: '1 GB (or 2 GB Eyefinity 6) GDDR5 (256-bit)',
        bus: 'PCIe 2.1 ×16 · DirectX 11.0',
        trivia: 'Thanks to its striking black-and-red shroud with twin rear air intakes, the HD 5870 was instantly dubbed the "Batmobile." It doubled compute throughput over the HD 4870 while sipping just 27 watts at idle.'
      }
    },
    {
      eraLabel: 'March 2010 · "Fermi" with Exposed Heatpipes',
      q: 'Which NVIDIA DirectX 11 graphics card ("GF100" chip) was recognizable by its metallic shroud with four exposed nickel-plated heatpipes and became famous for running scorching hot?',
      a: [
        'NVIDIA GeForce GTX 480',
        'NVIDIA GeForce GTX 580',
        'AMD Radeon HD 6950 2GB',
        'NVIDIA GeForce GTX 285'
      ],
      exp: 'The Fermi architecture was engineered from the ground up for scientific GPU computing, causing the GTX 480 to burn up to 300 watts. Only its revised successor, the GTX 580, tamed the heat with a quiet vapor-chamber cooler.',
      wasDasIst: {
        title: 'NVIDIA GeForce GTX 480 ("Fermi" GF100)',
        nick: 'The Tessellation Powerhouse with External Heatpipes',
        year: 'March 2010',
        chip: 'GF100 (40 nm TSMC · 3.0 billion transistors · 480 CUDA cores)',
        vram: '1,536 MB GDDR5 (384-bit)',
        bus: 'PCIe 2.0 ×16 · DirectX 11.0',
        trivia: 'Fermi was designed from the ground up for GPGPU computing and geometry tessellation. After the GTX 480 ran famously hot and loud, NVIDIA perfected the design just months later with the GTX 580.'
      }
    },
    {
      eraLabel: 'December 2011 / 2012 · First 28 nm GPU & GCN',
      q: 'With which 28 nm graphics card did AMD introduce its modular "Graphics Core Next" (GCN) architecture in early 2012, growing faster over the years ("FineWine") thanks to Asynchronous Compute?',
      a: [
        'AMD Radeon HD 7970 3GB Tahiti',
        'NVIDIA GeForce GTX 680 2GB',
        'AMD Radeon HD 6990 4GB Dual',
        'ATi Radeon HD 5970 2GB Dual'
      ],
      exp: 'Because consoles like the PS4 and Xbox One also ran on GCN, the HD 7970 aged phenomenally well in modern DirectX 12 games. The community reverently nicknamed this rare aging effect "AMD FineWine"!',
      wasDasIst: {
        title: 'AMD Radeon HD 7970 / 7970M (GCN 1.0)',
        nick: 'World\'s First 28 nm GPU & Birth of "AMD FineWine"',
        year: 'January 2012',
        chip: 'Tahiti XT / Wimbledon (28 nm TSMC · up to 4.31 billion transistors)',
        vram: '3 GB GDDR5 (384-bit desktop) / 2 GB GDDR5 (mobile)',
        bus: 'PCIe 3.0 ×16 · DirectX 11.1 / DirectX 12 / Vulkan',
        trivia: 'By moving to scalar compute units (GCN) and Asynchronous Compute, the Radeon HD 7970 aged so extraordinarily well in modern DirectX 12 titles that it inspired the term "AMD FineWine Technology."'
      }
    },
    {
      eraLabel: 'February 2013 · Birth of the $1,000 Titan Class',
      q: 'Which $1,000 luxury graphics card unveiled in 2013 in a sleek aluminum shroud with an acrylic viewing window brought the 7-billion-transistor "GK110" chip from US supercomputers to the desktop?',
      a: [
        'NVIDIA GeForce GTX TITAN 6GB',
        'NVIDIA GeForce GTX 690 Dual',
        'AMD Radeon HD 7990 Dual 6GB',
        'NVIDIA Quadro K6000 12GB'
      ],
      exp: 'The GK110 chip originally powered the world-famous Titan supercomputer at Oak Ridge National Laboratory. For home users, NVIDIA created an entirely new ultra-premium tier with an astonishing 6 gigabytes of video memory for its time!',
      wasDasIst: {
        title: 'NVIDIA GeForce GTX TITAN (GK110 "Kepler")',
        nick: 'The Iconic Aluminum Cooler Design with Viewing Window',
        year: 'February 2013',
        chip: 'GK110 (28 nm · 7.1 billion transistors · 2,688 CUDA cores)',
        vram: '6 GB GDDR5 (384-bit) + full FP64 double-precision compute',
        bus: 'PCIe 3.0 ×16',
        trivia: 'The silver-and-black metal shroud with glowing green lettering and a vapor-chamber viewing window that NVIDIA crafted for the GTX Titan defined the look of high-end graphics cards for years.'
      }
    },
    {
      eraLabel: 'Summer 2015 · World Premiere of HBM Stacked Memory',
      q: 'With which ultra-compact 15 cm graphics card ("Fiji" chip) did AMD first bring stacked "High Bandwidth Memory" (HBM) with a colossal 4,096-bit memory bus to market in summer 2015?',
      a: [
        'AMD Radeon R9 Nano',
        'NVIDIA GeForce GTX 980 Mini',
        'AMD Radeon RX Vega 56 HBM2',
        'NVIDIA GeForce Titan X Maxwell'
      ],
      exp: 'Because the four HBM memory stacks sat right next to the GPU on a silicon interposer, the PCB shrank dramatically: the R9 Nano was barely longer than the PCIe slot itself! That very HBM technology powers AI superchips like the H100 today.',
      wasDasIst: {
        title: 'AMD Radeon R9 Nano / R9 Fury X ("Fiji")',
        nick: 'The HBM Memory Pioneer in a 15-Centimeter Frame',
        year: 'June / August 2015',
        chip: 'Fiji XT (28 nm · 8.9 billion transistors · 4,096 stream processors)',
        vram: '4 GB HBM1 (High Bandwidth Memory · 4,096-bit interface · 512 GB/s!)',
        bus: 'PCIe 3.0 ×16',
        trivia: 'With all four HBM stacks mounted right beside the graphics die, AMD eliminated surrounding memory chips completely — letting the full-shader R9 Nano measure barely longer than the PCIe slot itself.'
      }
    },
    {
      eraLabel: '2016/2017 · The 16 nm Pascal Quantum Leap',
      q: 'Which angular, faceted "Founders Edition" generation (16 nm FinFET) achieved record popularity in 2016/2017 with the GTX 1070, GTX 1080, and the indestructible 11 GB legend GTX 1080 Ti?',
      a: [
        'NVIDIA GeForce GTX 10 Series',
        'NVIDIA GeForce 900 Series',
        'AMD Radeon RX 400/500 Series',
        'NVIDIA GeForce RTX 20 Series'
      ],
      exp: 'Thanks to TSMC\'s 16 nm FinFET process, GPU clocks soared past 2 GHz for the first time at remarkably modest power draw. The legendary 11 GB GTX 1080 Ti in particular stayed competitive in gamers\' PCs for over six years!',
      wasDasIst: {
        title: 'NVIDIA GeForce GTX 10 Series ("Pascal" Founders Edition)',
        nick: 'Milestone for 1440p/4K Gaming & 16 nm Efficiency',
        year: 'May 2016 (GTX 1080 / 1070) · March 2017 (GTX 1080 Ti)',
        chip: 'GP104 / GP102 (16 nm TSMC FinFET)',
        vram: '8 GB GDDR5/GDDR5X (1070/1080) or 11 GB GDDR5X (1080 Ti)',
        bus: 'PCIe 3.0 ×16',
        trivia: 'Moving to TSMC\'s 16 nm FinFET node delivered a dramatic leap in clock speed and efficiency. The $699 GTX 1080 Ti with 11 GB VRAM is still hailed as one of the greatest graphics cards ever made.'
      }
    },
    {
      eraLabel: 'September 2018 · Birth of "RTX" & DLSS',
      q: 'Which graphics card generation replaced the storied "GTX" badge with "RTX" in 2018 and debuted dedicated hardware for ray tracing (RT Cores) and neural AI upscaling (Tensor Cores)?',
      a: [
        'NVIDIA GeForce RTX 2080 Ti',
        'NVIDIA GeForce GTX Titan',
        'AMD Radeon RX 6800 XT',
        'Intel Arc A770 Limited'
      ],
      exp: 'Measuring a massive 754 mm², the Turing die was a true silicon monster. Even though hardware ray tracing was initially met with skepticism, the 2080 Ti laid the foundation for today\'s path tracing and DLSS AI rendering!',
      wasDasIst: {
        title: 'NVIDIA GeForce RTX 2080 Ti ("Turing" TU102)',
        nick: 'The Starting Gun for Hardware Ray Tracing & AI Rendering (DLSS)',
        year: 'September 2018',
        chip: 'TU102 (12 nm FFN · 754 mm² die area · 18.6 billion transistors)',
        vram: '11 GB GDDR6 (352-bit · 616 GB/s)',
        bus: 'PCIe 3.0 ×16 · 68 RT Cores + 544 Tensor Cores',
        trivia: 'At 754 mm², TU102 was one of the largest consumer graphics dies ever manufactured. NVIDIA debuted neural AI upscaling in gaming with DLSS and finally retired the loud blower fan on its Founders Edition.'
      }
    },
    {
      eraLabel: 'October 2022 · 76 Billion Transistors',
      q: 'Which colossal 450-watt flagship of the "Ada Lovelace" architecture (AD102 chip with 76.3 billion transistors and 24 GB GDDR6X) introduced AI-generated frames (DLSS 3) in 2022?',
      a: [
        'NVIDIA GeForce RTX 4090 24GB',
        'AMD Radeon RX 7900 XTX 24GB',
        'NVIDIA GeForce RTX 3090 Ti 24GB',
        'Intel Arc Pro A60 Workstation 12GB'
      ],
      exp: 'The leap to TSMC\'s custom 4N node and a huge 72 MB L2 cache delivered a historic performance jump of up to +90% over its predecessor — making the card hotly sought after by AI researchers too!',
      wasDasIst: {
        title: 'NVIDIA GeForce RTX 4090 Founders Edition ("Ada Lovelace")',
        nick: 'The 450-Watt Powerhouse for 4K Path Tracing & Local AI Models',
        year: 'October 2022',
        chip: 'AD102 (TSMC 4N · 76.3 billion transistors · 16,384 CUDA cores)',
        vram: '24 GB GDDR6X (384-bit · 1,008 GB/s bandwidth + 72 MB L2 cache)',
        bus: 'PCIe 4.0 ×16 · 12VHPWR power connector (450 W TDP)',
        trivia: 'Moving to TSMC\'s 4N process and 72 MB of L2 cache boosted the RTX 4090 by 60% to 90% over the previous flagship — and its 24 GB of VRAM made it a favorite among AI developers as well.'
      }
    }
  ]);
})();
