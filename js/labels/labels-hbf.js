/* =====================================================================
   SiliconSpec — OCP HBF Architecture Specification v0.7.0 3D Callouts
   8 isometric cutaway plates (hbf-01 .. hbf-08), 1344x756 (16:9).
   Classic script (no ES modules), works on file:// and HTTPS.
   ===================================================================== */
(function () {
  'use strict';

  window.ATLAS_LABELS = window.ATLAS_LABELS || {};

  /* -------------------------------------------------------------------
     hbf-01: AI Memory Hierarchy — HBM3E + 16-Hi HBF + NVMe eSSD Tiering
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-01'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 39.0, y: 33.5, lx: 32.5, ly: 11.0, align: 'left',
        label: '2.5D Silicon Interposer',
        sub: 'High-density RDL linking xPU, HBM & HBF'
      },
      {
        n: 2, x: 24.0, y: 41.0, lx: 23.5, ly: 25.5, align: 'left',
        label: 'HBM3E Hot DRAM Tier',
        sub: 'Active activations & hot KV-cache'
      },
      {
        n: 3, x: 35.5, y: 56.5, lx: 26.5, ly: 68.5, align: 'left',
        label: 'AI xPU Compute Die',
        sub: 'Tensor core tiles & on-die SRAM fabric'
      },
      {
        n: 4, x: 46.5, y: 74.0, lx: 37.5, ly: 84.5, align: 'left',
        label: 'UCIe Chiplet Highway',
        sub: 'Die-to-die traces feeding HBF stacks'
      },
      {
        n: 5, x: 63.5, y: 26.5, lx: 71.0, ly: 12.0, align: 'right',
        label: 'Rear NVMe eSSD Bulk Deck',
        sub: '4x NVMe SSDs for cold dataset storage'
      },
      {
        n: 6, x: 70.0, y: 56.0, lx: 77.0, ly: 72.0, align: 'right',
        label: 'PCIe Gen5/6 Backend Lanes',
        sub: 'SerDes traces to bulk NVMe storage tier'
      },
      {
        n: 7, x: 56.0, y: 68.0, lx: 66.5, ly: 86.5, align: 'right',
        label: '16-Hi HBF Weight Tier',
        sub: 'Up to 512 GB/stack, HBM-class read BW'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-02: 16-Hi 3D NAND CBA Stack, Copper TSVs & Indigo Logic Base Die
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-02'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 35.5, y: 21.5, lx: 26.0, ly: 14.0, align: 'left',
        label: '16-Hi 3D NAND CBA Stack',
        sub: '16 CMOS-Bonded-Array flash dies (512 GB)'
      },
      {
        n: 2, x: 44.0, y: 41.5, lx: 26.0, ly: 35.0, align: 'left',
        label: 'Vertical Copper TSV Columns',
        sub: 'Through-Silicon Vias spanning all 16 dies'
      },
      {
        n: 3, x: 32.0, y: 66.0, lx: 24.5, ly: 56.0, align: 'left',
        label: 'Indigo Logic Base Die',
        sub: 'Foundry CMOS base hosting control logic'
      },
      {
        n: 4, x: 44.5, y: 73.0, lx: 28.5, ly: 86.0, align: 'left',
        label: 'UCIe PHY & AXI Controller',
        sub: 'Base-die UCIe link, AXI4 & host port IP'
      },
      {
        n: 5, x: 56.5, y: 37.5, lx: 74.0, ly: 17.0, align: 'right',
        label: '3D Charge-Trap Cell Planes',
        sub: 'Multi-layer vertical NAND memory arrays'
      },
      {
        n: 6, x: 56.0, y: 63.5, lx: 74.0, ly: 39.0, align: 'right',
        label: 'Hybrid-Bond Micro-Bumps',
        sub: 'Fine-pitch Cu-Cu die-to-die interconnects'
      },
      {
        n: 7, x: 55.0, y: 71.0, lx: 74.5, ly: 56.5, align: 'right',
        label: 'ECC & Channel Engine',
        sub: 'Inline LDPC/BCH decode & refresh logic'
      },
      {
        n: 8, x: 62.5, y: 77.0, lx: 72.5, ly: 86.0, align: 'right',
        label: 'Copper Micro-Pillars & BGA',
        sub: 'Base-die Cu pillars & BGA package balls'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-03: UCIe System-in-Package Interconnect & Protocol Stack
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-03'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 45.5, y: 25.0, lx: 36.0, ly: 11.0, align: 'left',
        label: 'System-in-Package Interposer',
        sub: '2.5D silicon carrier & high-density RDL'
      },
      {
        n: 2, x: 28.5, y: 42.5, lx: 25.0, ly: 26.5, align: 'left',
        label: 'Heterogeneous xPU Chiplet',
        sub: 'Host AI compute die driving HBF reads'
      },
      {
        n: 3, x: 44.0, y: 62.0, lx: 27.5, ly: 78.0, align: 'left',
        label: 'UCIe Die-to-Die Adapter',
        sub: 'CRC error check, link retry & flit frame'
      },
      {
        n: 4, x: 45.0, y: 74.5, lx: 36.5, ly: 91.5, align: 'left',
        label: 'UCIe Physical Layer (PHY)',
        sub: 'Parallel Cu interconnect lanes & vias'
      },
      {
        n: 5, x: 68.0, y: 14.5, lx: 74.0, ly: 11.0, align: 'right',
        label: 'Dual 16-Hi HBF NAND Stacks',
        sub: 'Paired vertical flash towers (up to 1 TB)'
      },
      {
        n: 6, x: 80.0, y: 56.5, lx: 76.5, ly: 77.5, align: 'right',
        label: 'HBF Logic Base Dies',
        sub: 'Indigo base CMOS dies beneath each stack'
      },
      {
        n: 7, x: 64.0, y: 59.0, lx: 66.5, ly: 90.5, align: 'right',
        label: 'AXI Streaming Protocol Layer',
        sub: 'Transaction packet fabric across UCIe'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-04: 16 Independent Non-Blocking Channels & Address Interleaving
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-04'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 45.0, y: 15.0, lx: 30.0, ly: 12.0, align: 'left',
        label: '16 Isolated NAND Slices',
        sub: 'Independent vertical die partitions (C=16)'
      },
      {
        n: 2, x: 41.5, y: 35.5, lx: 29.0, ly: 31.0, align: 'left',
        label: 'Stacked 3D NAND Die Layers',
        sub: 'Multi-die flash tiers exposed per channel'
      },
      {
        n: 3, x: 40.5, y: 51.0, lx: 27.5, ly: 49.0, align: 'left',
        label: 'Vertical TSV Channel Shafts',
        sub: 'Dedicated vertical bus columns per slice'
      },
      {
        n: 4, x: 29.5, y: 80.5, lx: 24.0, ly: 78.5, align: 'left',
        label: 'Linear Host Byte Stream',
        sub: 'Sequential host reads before striping'
      },
      {
        n: 5, x: 43.0, y: 77.5, lx: 39.5, ly: 91.5, align: 'left',
        label: 'Address Interleaver',
        sub: 'c = floor(x / I) mod C  (16-way stripe)'
      },
      {
        n: 6, x: 66.5, y: 36.5, lx: 73.0, ly: 14.0, align: 'right',
        label: 'Inter-Channel Isolation',
        sub: 'Dedicated walls preventing channel stalls'
      },
      {
        n: 7, x: 61.5, y: 66.5, lx: 75.0, ly: 76.5, align: 'right',
        label: '16 Non-Blocking Channels',
        sub: 'Independent parallel read/write buses'
      },
      {
        n: 8, x: 56.5, y: 81.5, lx: 67.5, ly: 89.5, align: 'right',
        label: 'Logic Base Die',
        sub: 'Foundry CMOS base routing all 16 channels'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-05: 3D NAND Die Flash Geometry — 4 Planes, Blocks & 4 KiB Pages
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-05'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 41.5, y: 17.5, lx: 34.0, ly: 12.0, align: 'left',
        label: '4 Independent Plane Quadrants',
        sub: 'Concurrent multi-plane flash read arrays'
      },
      {
        n: 2, x: 34.0, y: 39.0, lx: 26.0, ly: 29.0, align: 'left',
        label: 'Terracotta Erase Block Towers',
        sub: 'Multi-MiB erase units packed per plane'
      },
      {
        n: 3, x: 34.5, y: 65.5, lx: 26.0, ly: 74.5, align: 'left',
        label: 'Parallel Copper Bitlines',
        sub: 'High-width buses feeding page buffers'
      },
      {
        n: 4, x: 44.5, y: 83.0, lx: 38.0, ly: 90.0, align: 'left',
        label: 'HBF 3D NAND Die',
        sub: 'Single monolithic flash die in 16-Hi stack'
      },
      {
        n: 5, x: 57.5, y: 27.5, lx: 65.0, ly: 12.0, align: 'right',
        label: 'Lifted Erase Block Cutaway',
        sub: 'Isolated block tower exposing page stack'
      },
      {
        n: 6, x: 57.0, y: 36.5, lx: 75.5, ly: 26.5, align: 'right',
        label: 'Stacked 4 KiB Read Pages',
        sub: 'Atomic 4 KiB HBF read-granularity pages'
      },
      {
        n: 7, x: 62.5, y: 72.5, lx: 69.5, ly: 82.0, align: 'right',
        label: '4x Page Sense Amp & Buffers',
        sub: 'Teal per-plane 4 KiB read-cache latches'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-06: Asymmetric AXI Read Highway vs SRAM Write Assembly Buffer
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-06'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 65.5, y: 31.0, lx: 64.0, ly: 10.5, align: 'left',
        label: 'NAND Page Read Buffers',
        sub: 'Per-channel 4 KiB read-cache latches'
      },
      {
        n: 2, x: 43.0, y: 42.5, lx: 40.5, ly: 11.0, align: 'left',
        label: 'Low-Latency Channel Mux',
        sub: 'Non-blocking read arbitration crossbar'
      },
      {
        n: 3, x: 29.5, y: 50.5, lx: 30.0, ly: 23.5, align: 'left',
        label: 'Fast Read AXI Highway',
        sub: 'Direct zero-buffering read burst datapath'
      },
      {
        n: 4, x: 15.5, y: 64.5, lx: 23.5, ly: 36.5, align: 'left',
        label: 'Host AXI-over-UCIe Port',
        sub: 'Host read/write link over UCIe interface'
      },
      {
        n: 5, x: 31.5, y: 70.5, lx: 31.0, ly: 91.5, align: 'right',
        label: 'Fragmented Write Stream',
        sub: 'Small unaligned writes before packing'
      },
      {
        n: 6, x: 48.5, y: 64.5, lx: 57.0, ly: 91.5, align: 'right',
        label: 'SRAM Write Assembly Buffer',
        sub: 'Packs small writes into 4 KiB pages'
      },
      {
        n: 7, x: 65.5, y: 52.0, lx: 67.5, ly: 80.5, align: 'right',
        label: 'Aligned 4 KiB Program Pipe',
        sub: 'Page-aligned sequential program stream'
      },
      {
        n: 8, x: 80.5, y: 44.5, lx: 78.0, ly: 69.5, align: 'right',
        label: 'Sequential NAND Zones',
        sub: 'Append-only flash block write zones'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-07: Inline ECC, Refresh Patrol, Zone Remap & MMIO 0x14C REDCAP
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-07'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 31.0, y: 27.0, lx: 27.5, ly: 13.0, align: 'left',
        label: '3D NAND Flash Array',
        sub: 'Raw flash blocks streaming to ECC decoder'
      },
      {
        n: 2, x: 31.0, y: 62.5, lx: 24.5, ly: 71.5, align: 'left',
        label: 'Status 0x5 CECC Path',
        sub: 'Corrected ECC read data returned'
      },
      {
        n: 3, x: 34.5, y: 65.5, lx: 33.5, ly: 82.0, align: 'left',
        label: 'Status 0x4 UECC Alert',
        sub: 'Uncorrectable read error flagged to host'
      },
      {
        n: 4, x: 39.0, y: 56.5, lx: 43.0, ly: 92.5, align: 'left',
        label: 'ECC Decoder Engine',
        sub: 'Inline codeword decode & error telemetry'
      },
      {
        n: 5, x: 46.5, y: 49.0, lx: 60.5, ly: 11.5, align: 'right',
        label: '24–48h Refresh Patrol',
        sub: 'Background retention & read-disturb scan'
      },
      {
        n: 6, x: 61.0, y: 51.0, lx: 71.5, ly: 24.5, align: 'right',
        label: 'Zone Remapping Switch',
        sub: 'Status 0x08 dynamic bad-block redirect'
      },
      {
        n: 7, x: 70.5, y: 44.0, lx: 77.5, ly: 37.5, align: 'right',
        label: 'Bad vs Spare Blocks',
        sub: 'Isolated faults bypassed to spare pool'
      },
      {
        n: 8, x: 68.5, y: 66.5, lx: 74.5, ly: 75.5, align: 'right',
        label: 'MAXPEC / AVGPEC Counters',
        sub: 'Per-zone P/E cycle endurance telemetry'
      },
      {
        n: 9, x: 59.0, y: 73.5, lx: 63.0, ly: 90.0, align: 'right',
        label: 'MMIO 0x14C REDCAP Bitmap',
        sub: '1024-bit host-readable failure map'
      }
    ]
  };

  /* -------------------------------------------------------------------
     hbf-08: 16-Hi Thermal Throttling & AI Inference Workload Zoning
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['hbf-08'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 24.5, y: 35.0, lx: 21.0, ly: 9.0, align: 'left',
        label: '16-Hi Thermal Gradient',
        sub: 'Vertical die stack heat map'
      },
      {
        n: 2, x: 41.0, y: 52.0, lx: 31.0, ly: 8.0, align: 'right',
        label: 'STT Severe Threshold',
        sub: 'Severe thermal throttle point'
      },
      {
        n: 3, x: 44.5, y: 38.5, lx: 40.5, ly: 19.5, align: 'right',
        label: 'CATTRIP Hardware Pin',
        sub: 'Critical over-temp trip output'
      },
      {
        n: 4, x: 64.5, y: 35.0, lx: 68.5, ly: 8.5, align: 'left',
        label: 'Static FP8 LLM Weights',
        sub: 'Dense read-mostly model weights'
      },
      {
        n: 5, x: 79.0, y: 43.0, lx: 80.0, ly: 9.5, align: 'right',
        label: 'Sparse MoE Experts',
        sub: 'Routed sparse expert blocks'
      },
      {
        n: 6, x: 28.0, y: 65.5, lx: 22.5, ly: 91.5, align: 'left',
        label: 'On-Die Thermal Diodes',
        sub: 'Multi-tier junction temp probes'
      },
      {
        n: 7, x: 38.5, y: 64.5, lx: 33.5, ly: 91.5, align: 'right',
        label: 'LTT & AXI-Ready Pause',
        sub: 'Status 0x9 soft throttle valve'
      },
      {
        n: 8, x: 59.5, y: 65.0, lx: 67.0, ly: 91.5, align: 'left',
        label: 'Cold KV-Cache Zone',
        sub: 'Long-context cold offload tier'
      },
      {
        n: 9, x: 80.5, y: 71.5, lx: 78.5, ly: 91.5, align: 'right',
        label: 'AI xPU Compute Target',
        sub: 'Host accelerator consuming HBF'
      }
    ]
  };
})();
