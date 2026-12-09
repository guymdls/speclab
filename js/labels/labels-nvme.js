/* =====================================================================
   NVMe Base Specification Rev 2.4 — Labeled 3D Cutaway Annotations
   Classic JS (file:// & HTTP safe, no ES modules).
   Loaded before js/annotations.js; mounts onto window.ATLAS_LABELS.
   Natural plate dimensions: 1344 x 756 (16:9).
   ===================================================================== */
(function () {
  'use strict';

  window.ATLAS_LABELS = window.ATLAS_LABELS || {};

  /* -------------------------------------------------------------------
     Plate 1: Memory-Based (PCIe) vs. Message-Based (Fabrics) Transports
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-01'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 13.8, y: 41.5, lx: 14.5, ly: 10.0, align: 'right',
        label: 'Host CPU',
        sub: 'Submits SQEs & services interrupts'
      },
      {
        n: 2, x: 25.0, y: 34.0, lx: 26.0, ly: 21.5, align: 'right',
        label: 'Host DRAM SQ / CQ Rings',
        sub: 'Circular queues in host memory'
      },
      {
        n: 3, x: 26.0, y: 56.0, lx: 25.0, ly: 76.5, align: 'left',
        label: 'PCIe Lanes & Doorbells',
        sub: 'Memory-mapped DMA & BAR0 writes'
      },
      {
        n: 4, x: 41.2, y: 58.0, lx: 39.5, ly: 89.5, align: 'left',
        label: 'Static PCIe Controller',
        sub: 'Fixed PCIe function & local NAND'
      },
      {
        n: 5, x: 52.5, y: 26.5, lx: 55.0, ly: 9.0, align: 'right',
        label: 'Remote NVMe-oF Host',
        sub: 'Message-based initiator over fabric'
      },
      {
        n: 6, x: 59.2, y: 37.0, lx: 65.5, ly: 19.5, align: 'right',
        label: 'NVMe-oF Capsules',
        sub: 'In-capsule SQEs, data & completions'
      },
      {
        n: 7, x: 65.5, y: 44.5, lx: 64.5, ly: 76.5, align: 'left',
        label: 'RDMA / TCP Fabric Switch',
        sub: 'Routes capsules across fabric'
      },
      {
        n: 8, x: 86.2, y: 50.5, lx: 80.5, ly: 31.0, align: 'left',
        label: 'Dynamic Controllers',
        sub: 'I/O, Admin & Discovery ctrls'
      },
      {
        n: 9, x: 81.8, y: 67.8, lx: 80.5, ly: 89.0, align: 'left',
        label: 'Shared NVM Flash Pool',
        sub: 'Disaggregated backend NAND pool'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 2: NVM Subsystem & Storage Entities Hierarchy
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-02'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 36.5, y: 24.5, lx: 25.0, ly: 15.0, align: 'left',
        label: 'NVM Subsystem Enclosure',
        sub: 'Top-level NQN scope & fault domain'
      },
      {
        n: 2, x: 49.8, y: 31.8, lx: 74.0, ly: 14.0, align: 'right',
        label: 'Multi-Domain Partition',
        sub: 'Independent power & capacity domains'
      },
      {
        n: 3, x: 61.8, y: 35.5, lx: 74.0, ly: 32.5, align: 'right',
        label: 'Allocated / Shared NS',
        sub: 'NSID-addressed LBA logical volumes'
      },
      {
        n: 4, x: 63.5, y: 54.0, lx: 74.0, ly: 53.5, align: 'right',
        label: 'Endurance Group Chambers',
        sub: 'Isolated wear & SMART health pools'
      },
      {
        n: 5, x: 49.8, y: 58.2, lx: 25.0, ly: 40.0, align: 'left',
        label: 'FDP Reclaim Unit Handles',
        sub: 'Host write placement steering valves'
      },
      {
        n: 6, x: 46.8, y: 63.5, lx: 25.0, ly: 61.5, align: 'left',
        label: 'Reclaim Groups',
        sub: 'Fault-isolated RU container grids'
      },
      {
        n: 7, x: 49.5, y: 67.2, lx: 25.0, ly: 82.0, align: 'left',
        label: 'Reclaim Units (RUs)',
        sub: 'Atomic erase & GC media allocations'
      },
      {
        n: 8, x: 61.5, y: 73.5, lx: 74.0, ly: 77.0, align: 'right',
        label: 'Physical NAND Media Units',
        sub: 'Underlying flash dies & channels'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 3: Paired Circular Queues, Doorbells & WRR Arbitration
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-03'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 27.5, y: 19.5, lx: 23.5, ly: 9.5, align: 'left',
        label: 'Host CPU Core',
        sub: 'Enqueues SQEs & rings SQ tail DB'
      },
      {
        n: 2, x: 22.0, y: 41.5, lx: 20.5, ly: 28.5, align: 'left',
        label: 'Host DRAM Slab',
        sub: 'Paired SQ/CQ host memory'
      },
      {
        n: 3, x: 22.0, y: 61.5, lx: 21.5, ly: 80.5, align: 'left',
        label: 'Submission Queue (SQ)',
        sub: 'Ring buffer with Head/Tail'
      },
      {
        n: 4, x: 35.0, y: 73.5, lx: 33.5, ly: 92.5, align: 'left',
        label: 'Completion Queue (CQ)',
        sub: 'CQE ring with Phase-Tag flip'
      },
      {
        n: 5, x: 47.5, y: 17.5, lx: 46.5, ly: 8.5, align: 'left',
        label: 'MSI-X Interrupt Beam',
        sub: 'Coalesced completion alert'
      },
      {
        n: 6, x: 47.0, y: 43.0, lx: 51.5, ly: 15.5, align: 'right',
        label: 'PCIe Bus & TLP Tracks',
        sub: 'DMA reads SQEs & writes CQEs'
      },
      {
        n: 7, x: 73.5, y: 44.0, lx: 75.5, ly: 15.5, align: 'right',
        label: 'WRR 4-Lane Arbitration',
        sub: 'Admin, Urgent, High, Med & Low'
      },
      {
        n: 8, x: 65.5, y: 64.0, lx: 59.5, ly: 91.5, align: 'left',
        label: 'BAR0 MMIO Doorbell Bank',
        sub: 'SQ Tail & CQ Head registers'
      },
      {
        n: 9, x: 84.0, y: 59.5, lx: 82.0, ly: 91.5, align: 'left',
        label: 'Controller Execution Core',
        sub: 'Fetches, arbitrates & posts CQEs'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 4: 64-Byte SQE & 16-Byte CQE Monument
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-04'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 34.5, y: 18.5, lx: 25.5, ly: 14.0, align: 'left',
        label: 'CDW0: OPC / FUSE / PSDT / CID',
        sub: 'Opcode, fused ops, PRP/SGL & Cmd ID'
      },
      {
        n: 2, x: 33.5, y: 27.5, lx: 25.5, ly: 29.0, align: 'left',
        label: 'CDW1: Namespace ID (NSID)',
        sub: 'Target namespace (0xFFFFFFFF bcast)'
      },
      {
        n: 3, x: 33.5, y: 41.5, lx: 25.5, ly: 44.0, align: 'left',
        label: 'CDW2-5: Reserved & MPTR',
        sub: 'CDW2-3 reserved; CDW4-5 metadata ptr'
      },
      {
        n: 4, x: 33.5, y: 52.5, lx: 25.5, ly: 59.0, align: 'left',
        label: 'CDW6-9: Data Pointer (DPTR)',
        sub: 'PRP1/PRP2 pair or inline SGL1 entry'
      },
      {
        n: 5, x: 34.0, y: 66.5, lx: 25.5, ly: 75.0, align: 'left',
        label: 'CDW10-15: Command-Specific',
        sub: 'SLBA, NLB, FUA & opcode parameters'
      },
      {
        n: 6, x: 52.5, y: 25.0, lx: 73.5, ly: 22.0, align: 'right',
        label: 'CID Correlation Link',
        sub: 'Matches SQE CDW0.CID to CQE DW3.CID'
      },
      {
        n: 7, x: 66.5, y: 50.0, lx: 73.5, ly: 44.0, align: 'right',
        label: 'CQE DW3: CID, Phase & Status',
        sub: 'Command ID, P-bit & SCT/SC status'
      },
      {
        n: 8, x: 67.5, y: 58.0, lx: 73.5, ly: 59.0, align: 'right',
        label: 'CQE DW2: SQHD & SQID',
        sub: 'Updated SQ head pointer & queue ID'
      },
      {
        n: 9, x: 67.5, y: 67.5, lx: 73.5, ly: 75.0, align: 'right',
        label: 'CQE DW0-1: Result & Rsvd',
        sub: 'DW0 command result; DW1 reserved'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 5: PRP vs. SGL Memory Addressing
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-05'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 25.0, y: 19.0, lx: 20.5, ly: 20.5, align: 'left',
        label: 'PCIe Command (PRP)',
        sub: 'DPTR holds PRP1 & PRP2'
      },
      {
        n: 2, x: 27.5, y: 45.5, lx: 21.0, ly: 44.0, align: 'left',
        label: 'PRP1 Direct 4KB Page',
        sub: 'First 4KB page with offset'
      },
      {
        n: 3, x: 42.5, y: 39.5, lx: 36.5, ly: 8.5, align: 'left',
        label: 'PRP2 List Pointer',
        sub: 'Points to 4KB PRP list page'
      },
      {
        n: 4, x: 28.5, y: 67.5, lx: 25.0, ly: 88.5, align: 'left',
        label: 'Uniform 4KB Pages',
        sub: 'Page-aligned host memory buffers'
      },
      {
        n: 5, x: 74.5, y: 19.0, lx: 78.0, ly: 14.5, align: 'right',
        label: 'Fabrics / PCIe Cmd',
        sub: 'DPTR carries SGL1 descriptor'
      },
      {
        n: 6, x: 61.5, y: 34.5, lx: 61.0, ly: 8.5, align: 'left',
        label: 'SGL Data Block',
        sub: 'Byte-granular addr & length'
      },
      {
        n: 7, x: 67.5, y: 41.0, lx: 78.0, ly: 32.5, align: 'right',
        label: 'Bit Bucket Descriptor',
        sub: 'Skips unmapped read bytes'
      },
      {
        n: 8, x: 75.5, y: 49.0, lx: 78.5, ly: 50.0, align: 'right',
        label: 'SGL Segment Pointer',
        sub: 'Chains to next SGL segment'
      },
      {
        n: 9, x: 74.5, y: 69.5, lx: 76.5, ly: 86.5, align: 'right',
        label: 'Variable-Sized Buffers',
        sub: 'Arbitrary byte-aligned buffers'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 6: Controller Initialization, Reset & Command Pipelines
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-06'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 26.5, y: 18.0, lx: 36.0, ly: 10.5, align: 'right',
        label: 'Admin / Fabrics / I/O Pipelines',
        sub: 'Three concurrent command queues'
      },
      {
        n: 2, x: 28.0, y: 38.5, lx: 21.2, ly: 31.0, align: 'left',
        label: 'BAR0 Properties Tower',
        sub: 'CAP, VS, CC & CSTS registers'
      },
      {
        n: 3, x: 26.5, y: 54.0, lx: 21.2, ly: 50.0, align: 'left',
        label: 'Admin Queue Regs',
        sub: 'AQA, ASQ & ACQ base & depth'
      },
      {
        n: 4, x: 38.5, y: 69.5, lx: 22.0, ly: 86.0, align: 'left',
        label: '3-Level Reset Gate',
        sub: 'CC.EN=0, PCIe FLR & NSSR'
      },
      {
        n: 5, x: 52.5, y: 51.0, lx: 51.5, ly: 88.5, align: 'left',
        label: 'Command Dispatcher',
        sub: 'Routes opcodes to engines'
      },
      {
        n: 6, x: 71.5, y: 21.5, lx: 78.0, ly: 9.5, align: 'right',
        label: 'Identify & Telemetry',
        sub: 'CNS Identify & Log Page vault'
      },
      {
        n: 7, x: 78.5, y: 46.5, lx: 81.5, ly: 24.5, align: 'right',
        label: 'Fabrics Auth Gate',
        sub: 'Connect, CHAP & TLS gate'
      },
      {
        n: 8, x: 71.0, y: 73.5, lx: 77.5, ly: 88.0, align: 'right',
        label: 'NVM Execution Engine',
        sub: 'Read, Write & Flush I/O engine'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 7: FDP Data Placement & ANA Multipathing
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-07'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 22.5, y: 18.0, lx: 25.0, ly: 7.5, align: 'right',
        label: 'Multipath Host Cluster',
        sub: 'Dual-path ANA NVMe initiator'
      },
      {
        n: 2, x: 37.5, y: 22.0, lx: 49.0, ly: 8.0, align: 'right',
        label: 'ANA Optimized Path',
        sub: 'Active lowest-latency route'
      },
      {
        n: 3, x: 50.5, y: 34.0, lx: 70.0, ly: 8.5, align: 'right',
        label: 'Controller A (Active)',
        sub: 'Primary ANA group controller'
      },
      {
        n: 4, x: 70.0, y: 37.0, lx: 73.5, ly: 20.5, align: 'right',
        label: 'Placement-Tagged Streams',
        sub: 'Hot, Warm & Cold PID writes'
      },
      {
        n: 5, x: 77.5, y: 46.0, lx: 79.0, ly: 32.5, align: 'right',
        label: 'FDP Reclaim Handles',
        sub: 'Steer streams to isolated RUs'
      },
      {
        n: 6, x: 25.0, y: 56.5, lx: 23.5, ly: 77.5, align: 'left',
        label: 'ANA Non-Optimized Path',
        sub: 'Standby failover to Ctrl B'
      },
      {
        n: 7, x: 47.0, y: 54.0, lx: 46.0, ly: 89.5, align: 'left',
        label: 'Controller B & Mirror',
        sub: 'Standby ctrl & cache bridge'
      },
      {
        n: 8, x: 76.5, y: 69.5, lx: 79.0, ly: 86.5, align: 'right',
        label: 'Segregated NAND RUs',
        sub: 'Isolated chambers lower WAF'
      }
    ]
  };

  /* -------------------------------------------------------------------
     Plate 8: NVMe 2.4 Cloud — Live Migration, Dispersed NS, Key Per I/O & CDP
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['nvme-08'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 23.0, y: 44.5, lx: 21.5, ly: 18.0, align: 'left',
        label: 'Source NVM Subsystem',
        sub: 'Suspends VF & exports state'
      },
      {
        n: 2, x: 43.5, y: 33.5, lx: 41.5, ly: 8.5, align: 'left',
        label: 'In-Flight Migratable VF',
        sub: 'SR-IOV VF moving in flight'
      },
      {
        n: 3, x: 50.0, y: 15.0, lx: 56.5, ly: 7.5, align: 'right',
        label: 'Migrating Mgmt Ctrl (MMC)',
        sub: 'Orchestrates Send & Receive'
      },
      {
        n: 4, x: 53.5, y: 36.5, lx: 56.5, ly: 20.0, align: 'right',
        label: 'State-Transfer Arch',
        sub: 'Streams live queue state'
      },
      {
        n: 5, x: 76.5, y: 39.5, lx: 79.5, ly: 18.0, align: 'right',
        label: 'Destination Subsystem',
        sub: 'Restores state & resumes I/O'
      },
      {
        n: 6, x: 24.5, y: 76.5, lx: 23.0, ly: 89.5, align: 'left',
        label: 'Dispersed Namespace',
        sub: 'Shared NS across subsystems'
      },
      {
        n: 7, x: 48.0, y: 80.5, lx: 45.5, ly: 92.5, align: 'left',
        label: 'Key Per I/O Crypto Shield',
        sub: 'Per-I/O tenant crypto tag'
      },
      {
        n: 8, x: 54.0, y: 77.5, lx: 58.0, ly: 91.5, align: 'right',
        label: 'Device Personality Dial',
        sub: 'Configurable CDP profile'
      }
    ]
  };
})();
