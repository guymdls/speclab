/* =====================================================================
   SiliconSpec — Industry Specification 3D Explorer Dataset
   Classic browser script (no ES module exports; file:// & HTTPS safe).
   Attaches window.SPEC_DATA covering:
     - NVM Express Base Specification Revision 2.4 (July 31, 2026) — 8 Plates
     - OCP High Bandwidth Flash (HBF) Architecture Spec v0.7.0 (Aug 2026) — 8 Plates
   ===================================================================== */
(function () {
  'use strict';

  window.SPEC_DATA = {
    meta: {
      brand: 'SiliconSpec',
      tagline: 'Interactive 3D Industry Specification Explorer — NVMe 2.4 & OCP HBF v0.7.0',
      edition: '2026 Specification Reference · 16 3D Plates'
    },

    specs: [
      {
        id: 'nvme',
        shortName: 'NVMe 2.4',
        name: 'NVM Express® Base Specification',
        version: 'Revision 2.4',
        ratified: 'Ratified July 31, 2026',
        organization: 'NVM Express, Inc.',
        color: '#DC2626',
        softBg: '#FEF2F2',
        summary: 'Unified memory-based (PCIe) and message-based (Fabrics) storage architecture covering controller models, subsystem entities, 64B SQE / 16B CQE structures, PRP/SGL pointers, Admin/Fabrics/I/O commands, FDP, ANA, Dispersed Namespaces, and Host-Managed Live Migration.',
        sourceRef: 'NVM Express Base Specification Rev. 2.4 (870 pp · incorporates TP4176–TP6040 & ECN131–ECN141)',
        categories: [
          { id: 'all', label: 'All NVMe (8)' },
          { id: 'principles', label: 'Principles' },
          { id: 'topologies', label: 'Topologies' },
          { id: 'commands', label: 'Commands & Queues' },
          { id: 'layouts', label: 'Binary & Data Layouts' }
        ]
      },
      {
        id: 'hbf',
        shortName: 'OCP HBF v0.7.0',
        name: 'OCP High Bandwidth Flash (HBF™) Architecture Specification',
        version: 'v0.7.0 Final',
        ratified: 'Released August 2026',
        organization: 'OCP Base Die Spec (SanDisk & SK hynix)',
        color: '#D97706',
        softBg: '#FFFBEB',
        summary: 'Open near-compute 3D-stacked NAND flash memory tier bridging HBM bandwidth and enterprise SSD capacity for AI inference — defining 8-Hi/16-Hi NAND stacks (up to 512–550 GB/stack, 0.4–3.0 TB/s), UCIe chiplet links, 16 independent AXI channels, interleaving, ECC/remapping/REDCAP telemetry, and thermal protection ladders.',
        sourceRef: 'OCP HBF™ Architecture Specification v0.7.0 Final (Modules 1–3 · Base Die, Channels, ECC & Thermal)',
        categories: [
          { id: 'all', label: 'All HBF (8)' },
          { id: 'principles', label: 'Principles' },
          { id: 'topologies', label: 'Topologies' },
          { id: 'commands', label: 'Protocols & Buffers' },
          { id: 'layouts', label: 'Stack, Geometry & MMIO' }
        ]
      }
    ],

    plates: [
      /* ===============================================================
         TRACK 1: NVM EXPRESS BASE SPECIFICATION REV. 2.4 (8 PLATES)
         =============================================================== */
      {
        id: 'nvme-01',
        spec: 'nvme',
        number: 'N01',
        category: 'principles',
        acronym: 'TRANSPORTS',
        title: 'Memory-Based (PCIe) vs Message-Based (Fabrics) Transport Models',
        subtitle: 'Shared host-memory ring buffers and MMIO doorbells over PCIe versus capsule-based queue pairs and SGL transfers over RDMA, TCP, and Fibre Channel.',
        specSection: 'NVMe Base Spec 2.4 · §2.1–2.2, §3.1.1–3.1.3',
        imagePath: 'assets/images/nvme-01-transports.png',
        accentColor: '#DC2626',
        aliases: [
          'PCIe', 'NVMe-oF', 'Fabrics', 'Memory-Based', 'Message-Based',
          'Capsule', 'RDMA', 'NVMe/TCP', 'FC-NVMe', 'Discovery Controller',
          'Administrative Controller', 'I/O Controller', 'In-Capsule Data'
        ],
        specs: [
          { label: 'Transport Models', value: '2 Unified (PCIe / Fabrics)' },
          { label: 'Controller Types', value: 'I/O · Admin · Discovery' },
          { label: 'Fabrics Queue Map', value: 'Strict 1:1 SQ-to-CQ' },
          { label: 'Fabrics Data Ptrs', value: 'Mandatory SGL (No PRP)' }
        ],
        principle: 'NVMe 2.4 abstracts a single storage command architecture across two transport models: memory-based (`NVMe over PCIe`) and message-based (`NVMe over Fabrics` across RDMA, TCP, and FC). Memory-based controllers share host DRAM ring buffers, use BAR0 MMIO doorbells, signal completions via `Phase Tag (P)` and MSI-X interrupts, and mandate PRPs for Admin commands (`SGLs` optional for I/O). Message-based controllers exchange discrete `Command Capsules` (64B SQE plus optional in-capsule data `ICDOFF`/`IOCCSZ`) and `Response Capsules` (16B CQE), enforce a strict 1:1 SQ-to-CQ mapping with zero hardware doorbells or `MPTR` separate metadata buffers, and require SGLs on all Admin, Fabrics, and I/O commands. Across both transports, §3.1.3 standardizes three controller roles: `I/O Controllers` (`CNTRLTYPE=1h`), `Discovery Controllers` (`2h`), and `Administrative Controllers` (`3h`).',
        example: 'On a PCIe Gen5 x4 SSD, a 4 KiB Read places a 64B SQE with `PSDT=00b` (`PRP1`) into host DRAM, writes 4 bytes to BAR0 `SQ1TDBL` (`0x1008`), and completes via a DMA-written 16B CQE flipping `DW3[16]` (`P=1`) plus an MSI-X vector in ~12 us. Over 100 GbE `NVMe/TCP`, the identical Read opcode travels inside an `H2C` Command Capsule (`PSDT=01b`) with a 16B `Transport SGL Data Block` (`SGLDT=5h`), receives a `C2HData` PDU carrying the 4 KiB payload, and finishes with a 16B Response Capsule where `SQID` and `Phase Tag` are reserved (`0h`) because TCP framing delimits each completion.',
        fields: [
          'Storage Protocol Engineering',
          'NVMe Architecture',
          'High-Speed Interconnects',
          'Data Center Networking'
        ],
        layoutTable: {
          title: 'Memory-Based (PCIe) vs Message-Based (Fabrics) Architectural Contract',
          columns: ['Mechanism', 'Memory-Based (PCIe)', 'Message-Based (Fabrics)', 'NVMe 2.4 Specification Rule'],
          rows: [
            ['Command Delivery', 'Host writes 64B SQE to DRAM + BAR0 `SQyTDBL`', 'Host sends `Command Capsule` (64B SQE + optional ICD)', '§2.1 / §2.2.4 — Zero shared-memory polling on Fabrics'],
            ['Queue Mapping', 'N:1 (multiple I/O SQs may share one I/O CQ)', 'Strict 1:1 (each I/O SQ paired with one I/O CQ)', '§2.2 — `CQE.DW2.SQID` is reserved on Fabrics'],
            ['Data Pointers', 'PRPs mandatory for Admin; PRP or SGL for I/O', 'SGLs mandatory for Admin, Fabrics, and I/O', '§4.1.1 (`CDW0.PSDT`) — PRPs prohibited on Fabrics'],
            ['Metadata Buffer', 'Interleaved or separate via 64-bit `MPTR`', 'Interleaved with user data only (`MPTR` unused)', '§2.2 — Separate metadata pointer unsupported on Fabrics'],
            ['Property Access', 'Direct PCIe BAR0 MMIO reads/writes (`00h–E1Ch`)', 'Fabrics `Property Get (04h)` / `Property Set (00h)`', '§3.1.4 / §6.5–6.6 — Unified property offset map'],
            ['Completion & IRQ', 'Controller DMAs 16B CQE (`P` bit flip) + MSI-X', '`Response Capsule` delivered; host HBA raises IRQ', '§2.2 / §4.2.4 — `Phase Tag (P)` reserved on Fabrics']
          ]
        },
        submodules: [
          { name: 'PCIe Root Complex & Host DRAM Rings', role: 'Hosts circular SQ/CQ memory buffers and PRP/SGL data pages for DMA', color: '#DC2626' },
          { name: 'BAR0 MMIO Property & Doorbell Block', role: 'Exposes CAP/CC/CSTS registers and per-queue Tail/Head doorbells', color: '#EA580C' },
          { name: 'Fabrics Capsule Engine (RDMA / TCP / FC)', role: 'Frames 64B Command Capsules, in-capsule data, and 16B Response Capsules', color: '#0284C7' },
          { name: 'NVMe-oF Discovery Service & Ports', role: 'Publishes Discovery Log Pages (`LID 70h`) across NVM Subsystem Ports', color: '#0D9488' },
          { name: 'Unified Controller Core (I/O · Admin · Disc)', role: 'Executes common Admin, Fabrics, and I/O Command Sets identically', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'nvme-03', relation: 'Queues, Doorbells & Arbitration' },
          { targetId: 'nvme-05', relation: 'PRP (PCIe) vs SGL (Fabrics) Pointers' },
          { targetId: 'hbf-03', relation: 'Contrast: PCIe/Fabrics vs UCIe SiP Memory Links' }
        ]
      },

      {
        id: 'nvme-02',
        spec: 'nvme',
        number: 'N02',
        category: 'topologies',
        acronym: 'ENTITIES',
        title: 'NVM Subsystem Hierarchy: Domains, Endurance Groups, FDP Reclaim Groups & Namespaces',
        subtitle: 'Composable storage containment model separating fault/power domains, wear-managed capacity pools, physical erase isolation, and host-visible namespaces.',
        specSection: 'NVMe Base Spec 2.4 · §3.2.1–3.2.5, §3.8',
        imagePath: 'assets/images/nvme-02-entities.png',
        accentColor: '#B91C1C',
        aliases: [
          'NVM Subsystem', 'Domain', 'Division', 'Endurance Group', 'NVM Set',
          'Reclaim Group', 'Reclaim Unit', 'Namespace', 'NSID', 'NGUID',
          'EUI-64', 'UUID', 'Media Unit', 'NQN'
        ],
        specs: [
          { label: 'Subsystem ID', value: '256-Byte UTF-8 NQN' },
          { label: 'Namespace Scope', value: 'NSID 1..FFFFFFFEh' },
          { label: 'Wear Boundary', value: 'Endurance Group (EG)' },
          { label: '2027 Deprecation', value: 'NVM Sets (Notice p.iii)' }
        ],
        principle: 'An `NVM Subsystem` (globally named by an `NVMe Qualified Name`, NQN) encapsulates one or more controllers, subsystem ports, and a layered non-volatile capacity hierarchy defined in §3.2 and §3.8. `Domains` (§3.2.5) represent the smallest indivisible fault and power-state boundaries; multi-domain subsystems must implement `ANA Reporting` and handle `Division` events when inter-domain communication fails. Within a domain, `Endurance Groups` (§3.2.3) partition `Media Units` into independent wear-leveling and endurance-accounting pools (`LID 09h`), optionally subdivided into `FDP Reclaim Groups` and `Reclaim Units` (§3.2.4) for physical erase isolation. Finally, `Namespaces` (§3.2.1) carve logical addressable storage (`LBA`, `ZNS`, or `KV`) identified per controller by `NSID` (`FFFFFFFFh` = broadcast) and globally by `NGUID`/`EUI-64`/`UUID` — note that NVMe 2.4 p.iii formally schedules legacy `NVM Sets` (§3.2.2) for obsolescence in August 2027 in favor of `Endurance Groups` + `FDP`.',
        example: 'A 61.44 TB dual-port enterprise SSD defines 1 `NVM Subsystem` with 2 `Domains` (Domain 0 and Domain 1, 30.72 TB each) across 2 PCIe ports. Domain 0 contains `Endurance Group 1` (16 NAND channels, `Media Units 0–15`) enabled for `FDP` with 4 `Reclaim Groups` (`RG 0–3`), each holding 8 `Reclaim Unit Handles` mapped to 32 GiB NAND superblocks. Two tenant namespaces (`NSID 1` = 16 TB, `NSID 2` = 14 TB) attach to `Controller 0` and share `Endurance Group 1`, while their writes remain physically segregated by `RUH` inside separate `Reclaim Units`.',
        fields: [
          'NVMe Architecture',
          'Storage Systems Engineering',
          '3D NAND & Flash Systems',
          'Cloud Storage Infrastructure'
        ],
        layoutTable: {
          title: 'NVMe 2.4 Storage Entity Containment & Identifier Hierarchy',
          columns: ['Entity Layer', 'Identifier / Scope', 'Spec Section', 'Architectural Role & Lifecycle'],
          rows: [
            ['NVM Subsystem', '`SUBNQN` (up to 256B UTF-8)', '§1.5.69 / §3.2', 'Top-level enclosure of controllers, ports, and non-volatile media'],
            ['Domain & Division', '`DOMID` (16-bit Domain ID)', '§3.2.5', 'Smallest indivisible fault/power boundary; requires `ANA` if >1 domain'],
            ['Endurance Group', '`ENDGID` (16-bit ID)', '§3.2.3 / §3.8', 'Wear-leveling, capacity (`TNVMCAP`/`UNVMCAP`), and FDP enablement pool'],
            ['Reclaim Group (RG)', '`RGID` (`RGIF` bits in PID)', '§3.2.4 / §8.1.12', 'Physical media subset inside an EG isolating FDP Reclaim Units'],
            ['Reclaim Unit (RU)', 'Referenced via `RUH` (16-bit)', '§3.2.4 / §8.1.12', 'Erase-aligned flash allocation unit written sequentially by host'],
            ['Namespace (NS)', '`NSID` (32b) + `NGUID`/`UUID`', '§3.2.1', 'Formatted addressable storage (`NVM`, `ZNS`, `KV`); private or shared'],
            ['NVM Set (Legacy)', '`NVMSETID` (16-bit ID)', '§3.2.2 (p.iii)', 'Static channel-isolated subset; planned obsolete in Aug 2027 release']
          ]
        },
        submodules: [
          { name: 'NVM Subsystem & Dual Ports', role: 'Exposes NQN identity and physical PCIe/Fabrics host ingress ports', color: '#B91C1C' },
          { name: 'Domain & Division Fault Boundary', role: 'Isolates power states, capacity metadata, and inter-domain links', color: '#DC2626' },
          { name: 'Endurance Group Capacity Pool', role: 'Aggregates NAND Media Units and tracks wear via LID 09h telemetry', color: '#D97706' },
          { name: 'FDP Reclaim Groups & Units', role: 'Maps host Placement Handles onto erase-aligned NAND superblocks', color: '#0D9488' },
          { name: 'Namespace Allocation Layer', role: 'Presents LBA/ZNS/KV volumes via NSID attachment to controllers', color: '#2563EB' }
        ],
        connections: [
          { targetId: 'nvme-07', relation: 'FDP Reclaim Unit Handles & ANA Groups' },
          { targetId: 'nvme-08', relation: 'Dispersed Namespaces & Exported Subsystems' },
          { targetId: 'nvme-01', relation: 'Controllers & Subsystem Transport Ports' }
        ]
      },

      {
        id: 'nvme-03',
        spec: 'nvme',
        number: 'N03',
        category: 'commands',
        acronym: 'QUEUES & DB',
        title: 'Circular Submission / Completion Queues, BAR0 Doorbells & WRR Arbitration',
        subtitle: 'Lockless producer-consumer ring buffers in host RAM, stride-indexed BAR0 doorbell registers, Shadow Doorbell virtualization, and strict-priority WRR scheduling.',
        specSection: 'NVMe Base Spec 2.4 · §3.3–3.4, Annex B.5',
        imagePath: 'assets/images/nvme-03-queues.png',
        accentColor: '#DC2626',
        aliases: [
          'Submission Queue', 'Completion Queue', 'SQ', 'CQ', 'Doorbell',
          'SQyTDBL', 'CQyHDBL', 'CAP.DSTRD', 'Phase Tag', 'WRR',
          'Arbitration', 'Urgent Priority', 'Shadow Doorbell', 'EventIdx', 'MSI-X'
        ],
        specs: [
          { label: 'Max I/O Queues', value: '65,535 SQ + 65,535 CQ' },
          { label: 'Max Queue Depth', value: '65,536 Slots (CAP.MQES)' },
          { label: 'Doorbell Offset', value: '1000h + 2y*(4<<DSTRD)' },
          { label: 'WRR Priority Tiers', value: 'Admin > Urgent > H/M/L' }
        ],
        principle: 'NVMe eliminates legacy SATA single-queue locks by assigning per-CPU circular Submission Queues (`SQ`) and Completion Queues (`CQ`) in host RAM (up to 65,535 I/O queue pairs, each up to 64K entries via `CAP.MQES`, where full = `Head == (Tail + 1) mod Depth`). To submit work on PCIe, the host writes 64B SQEs at `SQ[Tail]` and rings the 32-bit BAR0 `SQyTDBL` register at `1000h + (2y * (4 << CAP.DSTRD))`; the controller fetches SQEs via DMA, executes out-of-order (unless `Fused` via `CDW0.FUSE`), posts 16B CQEs inverting the `Phase Tag (P)` bit on every wrap, and fires an MSI-X vector before the host acknowledges via `CQyHDBL`. For QoS across competing tenants, §3.4.4 defines mandatory `Round Robin` and optional `Weighted Round Robin with Urgent Priority Class` (`CAP.AMS[0]=1`), servicing `Admin` first, then `Urgent` SQs, then credit-weighted `High`/`Medium`/`Low` SQ classes bounded by `Arbitration Burst`. In virtualized hosts, `Doorbell Buffer Config (7Ch)` + Annex B.5 `Shadow Doorbell` & `EventIdx` buffers avoid expensive VM-exit MMIO traps unless the new tail crosses `EventIdx`.',
        example: 'With `CAP.DSTRD=0` (4-byte stride), `SQ 4` has its Tail Doorbell at BAR0 `0x1000 + (8 * 4) = 0x1020`, and `CQ 4` has its Head Doorbell at `0x1024`. A Linux `nvme` driver on Core 4 submits 16 NVMe Read SQEs (`Tail` advances `0x0010 -> 0x0020`), writes `0x0020` once to `0x1020` (amortizing 16 commands into one 4-byte PCIe Posted Memory Write), and polls `CQ4[Head].DW3[16]` for `Phase Tag == 1`. Under WRR (`HPW=64`, `MPW=16`, `LPW=4`, `AB=8`), latency-critical metadata reads in `High` SQs receive 16x the fetch bandwidth of background compaction in `Low` SQs.',
        fields: [
          'Storage Protocol Engineering',
          'OS Kernel & Driver Internals',
          'NVMe Architecture',
          'Virtualization & Hypervisors'
        ],
        layoutTable: {
          title: 'Queue Ring State, Doorbell Addressing & Arbitration Schedule',
          columns: ['Mechanism', 'Register / Formula', 'Scope / Width', 'NVMe 2.4 Specification Semantics'],
          rows: [
            ['Empty Condition', '`Head == Tail`', 'SQ & CQ', '§3.3.1.4 — Zero outstanding entries; queue idle'],
            ['Full Condition', '`Head == (Tail + 1) % Size`', 'SQ & CQ', '§3.3.1.4 — Max usable capacity is `Queue Size - 1` slots'],
            ['SQ Tail Doorbell', '`1000h + (2y) * (4 << CAP.DSTRD)`', '32-bit BAR0 WO', 'Host writes new `SQy` Tail index; triggers controller DMA fetch'],
            ['CQ Head Doorbell', '`1000h + (2y + 1) * (4 << CAP.DSTRD)`', '32-bit BAR0 WO', 'Host releases consumed `CQy` slots and re-arms interrupt coalescing'],
            ['Shadow Doorbell', 'Admin `7Ch` + `ShadowDB` / `EventIdx`', '4 KiB Host RAM', 'Annex B.5 — Host skips BAR0 MMIO write unless `(New - EventIdx) <= (New - Old)` mod Depth'],
            ['WRR Arbitration', '`Admin` > `Urgent` > `WRR (H / M / L)`', 'Set Features `01h`', '§3.4.4 Fig. 81 — Strict `Admin`/`Urgent`, credit weights `HPW`/`MPW`/`LPW` + `AB`']
          ]
        },
        submodules: [
          { name: 'Admin Queue Pair (SQ0 / CQ0)', role: 'Configured via AQA/ASQ/ACQ BAR0 registers; highest strict priority', color: '#B91C1C' },
          { name: 'Per-Core I/O Submission Ring Array', role: 'Lock-free 64B SQE rings populated by host CPUs before ringing SQyTDBL', color: '#DC2626' },
          { name: 'BAR0 Doorbell & Shadow/EventIdx Unit', role: 'Captures Tail/Head updates via PCIe MMIO or VM-exit-free RAM shadow buffers', color: '#D97706' },
          { name: 'WRR + Urgent Priority Arbiter', role: 'Selects candidate commands across Urgent, High, Medium, and Low SQ classes', color: '#7C3AED' },
          { name: 'Completion Ring & MSI-X Coalescer', role: 'Posts 16B CQEs with Phase Tag flip and aggregates MSI-X interrupts', color: '#0284C7' }
        ],
        connections: [
          { targetId: 'nvme-04', relation: '64B SQE & 16B CQE Slot Binary Format' },
          { targetId: 'nvme-06', relation: 'AQA/ASQ/ACQ Init & Create Queue Admin Cmds' },
          { targetId: 'nvme-01', relation: 'PCIe Ring Model vs Fabrics Capsule Model' }
        ]
      },

      {
        id: 'nvme-04',
        spec: 'nvme',
        number: 'N04',
        category: 'layouts',
        acronym: 'SQE / CQE',
        title: '64-Byte Submission Queue Entry (SQE) & 16-Byte Completion Queue Entry (CQE) Layouts',
        subtitle: 'Cache-line-aligned 64-byte command descriptors and 16-byte completion entries verified bit-for-bit against NVMe Base Spec Rev. 2.4 Figures 92–102.',
        specSection: 'NVMe Base Spec 2.4 · §4.1–4.2 (Fig. 92–100)',
        imagePath: 'assets/images/nvme-04-sqe-cqe.png',
        accentColor: '#B91C1C',
        aliases: [
          'SQE', 'CQE', 'CDW0', 'OPC', 'DTD', 'FUSE', 'PSDT', 'CID',
          'NSID', 'MPTR', 'DPTR', 'SQHD', 'SQID', 'Phase Tag',
          'STATUS', 'SCT', 'SC', 'CRD', 'DNR', 'FCTYPE', 'Figure 92', 'Figure 97'
        ],
        specs: [
          { label: 'Common SQE Size', value: '64 Bytes (1 Cache Line)' },
          { label: 'Common CQE Size', value: '16 Bytes (4 Dwords)' },
          { label: 'Opcode DTD Bits', value: 'Bits [1:0] Encode Dir' },
          { label: 'Max In-Flight CIDs', value: '65,535 / SQ (FFFFh Rsvd)' }
        ],
        principle: 'Every NVMe Admin and I/O command occupies one 64-byte `Submission Queue Entry` (`SQE`, Fig. 92–93) aligned to a CPU cache line so a single burst write delivers the complete descriptor. `CDW0` (bytes `03:00`) packs `OPC [7:0]` (whose lowest two bits `DTD [1:0]` encode transfer direction: `00b` none, `01b` H2C, `10b` C2H, `11b` bi-directional), `FUSE [9:8]`, `PSDT [15:14]` (`00b` PRP, `01b`/`10b` SGL), and `CID [31:16]` (`FFFFh` reserved for non-command errors); bytes `07:04` hold `NSID`, `23:16` hold `MPTR`, `39:24` hold `DPTR` (`PRP1`+`PRP2` or `SGL1`), and `63:40` carry command-specific `CDW10`–`CDW15` (Fabrics SQEs set `OPC=7Fh` and place `FCTYPE` at byte `04`). Every completion occupies a 16-byte `Completion Queue Entry` (`CQE`, Fig. 97–101) where `DW0`–`DW1` return command-specific results, `DW2` carries `SQHD [15:0]` + `SQID [31:16]`, and `DW3` carries `CID [15:0]`, the `Phase Tag (P)` at bit `16` (guaranteed to be written last), and the 15-bit `STATUS [31:17]` encoding `SC [24:17]`, `SCT [27:25]`, `CRD [29:28]`, `M [30]`, and `DNR [31]`.',
        example: 'An NVM Read (`OPC=02h`, `DTD=10b` Controller-to-Host) with `CID=0x01A4`, `PSDT=00b`, `FUSE=00b` encodes `CDW0 = 0x01A40002`, `NSID = 0x00000001`, `PRP1 = 0x00000004_12800000`, `CDW10/11` = 64-bit SLBA `0x00001000`, and `CDW12[15:0] = 0x0007` (8 blocks = 32 KiB). Upon uncorrectable ECC read failure, the controller DMAs a 16B CQE with `DW2 = 0x0002_0045` (`SQID=2`, `SQHD=0x45`) and `DW3 = 0xC402_01A4` — decoding `CID=0x01A4`, `P=0`, `SC=0x81` (`Unrecovered Read Error`), `SCT=2h` (`Media & Data Integrity Error`), `M=1` (details in Error Log `LID 01h`), and `DNR=1` (Do Not Retry).',
        fields: [
          'Storage Protocol Engineering',
          'NVMe Architecture',
          'Firmware & Validation',
          'OS Kernel & Driver Internals'
        ],
        layoutTable: {
          title: '64-Byte Common Command SQE (Fig. 92–93) & 16-Byte Common CQE (Fig. 97–101)',
          columns: ['Struct & Offset', 'Field Symbol', 'Width / Bits', 'NVMe 2.4 Verified Specification Semantics'],
          rows: [
            ['SQE `03:00` (CDW0)', '`OPC`/`FUSE`/`PSDT`/`CID`', '32-bit', '`OPC[7:0]` (`FN[7:2]`+`DTD[1:0]`), `FUSE[9:8]`, `PSDT[15:14]`, `CID[31:16]`'],
            ['SQE `07:04` (CDW1)', '`NSID`', '32-bit', 'Target Namespace ID (`0h` unused; `FFFFFFFFh` broadcast; Fabrics byte `04`=`FCTYPE`)'],
            ['SQE `23:16`', '`MPTR`', '64-bit', 'Contiguous metadata buffer (`PSDT=00b`/`01b`) or 1-desc SGL segment (`PSDT=10b`)'],
            ['SQE `39:24`', '`DPTR` (`PRP1`/`2` or `SGL1`)', '128-bit', 'Two 64-bit PRP entries (`PSDT=00b`) or one 16-byte SGL descriptor (`PSDT=01b`/`10b`)'],
            ['SQE `63:40`', '`CDW10`–`CDW15`', '6 x 32-bit', 'Command-specific parameters (SLBA, NLB, DSPEC, FID, LID, or Fabrics `FCTS`)'],
            ['CQE `11:08` (DW2)', '`SQID` / `SQHD`', '32-bit', '`SQHD[15:0]` updated SQ Head Pointer; `SQID[31:16]` SQ ID (reserved on Fabrics)'],
            ['CQE `15:12` (DW3)', '`STATUS` / `P` / `CID`', '32-bit', '`CID[15:0]`, `P[16]` Phase Tag, `SC[24:17]`, `SCT[27:25]`, `CRD[29:28]`, `M[30]`, `DNR[31]`']
          ]
        },
        submodules: [
          { name: 'SQE Header Dword (CDW0 + NSID)', role: 'Encodes Opcode direction, Fused state, PRP/SGL mode, CID, and target NSID', color: '#B91C1C' },
          { name: 'Metadata & Data Pointer Block (MPTR / DPTR)', role: '24-byte addressing region holding MPTR plus PRP1/PRP2 or SGL1', color: '#DC2626' },
          { name: 'Command-Specific Payload (CDW10–CDW15)', role: '24 bytes of opcode-dependent LBA, length, directive, or feature fields', color: '#D97706' },
          { name: 'CQE Flow-Control Word (DW2: SQID + SQHD)', role: 'Advances host credit on SQ slots and demuxes shared CQs on PCIe', color: '#0284C7' },
          { name: 'CQE Status & Phase Word (DW3)', role: 'Atomically publishes Phase Tag (P) and 15-bit SCT/SC/CRD/M/DNR status', color: '#0D9488' }
        ],
        connections: [
          { targetId: 'nvme-05', relation: 'DPTR Expansion into PRP Lists & SGL Segments' },
          { targetId: 'nvme-03', relation: 'SQ/CQ Ring Slots & Phase Tag Wrap Mechanics' },
          { targetId: 'nvme-06', relation: 'Admin, Fabrics (7Fh) & Common I/O Opcodes' }
        ]
      },

      {
        id: 'nvme-05',
        spec: 'nvme',
        number: 'N05',
        category: 'layouts',
        acronym: 'PRP / SGL',
        title: 'Data Pointer Layouts: Physical Region Pages (PRPs) vs Scatter-Gather Lists (SGLs)',
        subtitle: 'Fixed-page hardware-friendly PRP chains versus arbitrary-length byte-granular 16-byte SGL descriptors with Bit Bucket, RDMA Keyed, and Transport variants.',
        specSection: 'NVMe Base Spec 2.4 · §4.3 (PRP Lists & 16B SGL Descriptors)',
        imagePath: 'assets/images/nvme-05-prp-sgl.png',
        accentColor: '#DC2626',
        aliases: [
          'PRP', 'PRP1', 'PRP2', 'PRP List', 'CC.MPS', 'SGL',
          'SGL Data Block', 'Bit Bucket', 'SGL Segment', 'Last Segment',
          'Keyed SGL', 'Transport SGL', 'SGLDT', 'SGLDST', 'DMA'
        ],
        specs: [
          { label: 'PRP Page Size', value: '4 KiB .. 128 MiB (CC.MPS)' },
          { label: 'SGL Descriptor', value: '16 Bytes (Qword Aligned)' },
          { label: 'SGL Type Codes', value: '0h..5h (6 Defined Types)' },
          { label: 'Keyed SGL Max Len', value: '16 MiB - 1 (24-bit LEN)' }
        ],
        principle: 'NVMe §4.3 provides two distinct DMA addressing schemes selected by `CDW0.PSDT`. `Physical Region Pages` (`PRPs`, §4.3.1, Fig. 110–113) are 8-byte pointers to fixed-size host memory pages configured by `CC.MPS` (`2^(12 + CC.MPS)` bytes, typically 4 KiB): `PRP1` may start at a dword-aligned non-zero page offset, while `PRP2` points either directly to page 2 (for 2-page transfers) or to a qword-aligned `PRP List` page whose entries must all have offset `0h`, chaining the final 8-byte slot to another PRP List page whenever a transfer exceeds 512 pages. `Scatter Gather Lists` (`SGLs`, §4.3.2, Fig. 115–124) consist of 16-byte descriptors (`Bytes 14:00` type-specific payload + `Byte 15 SGLID = SGLDT[7:4] | SGLDST[3:0]`) allowing arbitrary byte/dword buffer lengths without page-boundary padding — essential for zero-copy networking and mandatory on NVMe-oF. Defined `SGLDT` codes cover `0h` Data Block, `1h` Bit Bucket (discard read bytes on host-side projection), `2h` Segment, `3h` Last Segment, `4h` Keyed SGL Data Block (carrying a 32-bit RDMA `R_Key`), and `5h` Transport SGL Data Block (for NVMe/TCP & NVMe/FC).',
        example: 'Consider a 128 KiB Read (`32 x 4 KiB` pages) starting at host buffer offset `0x200` with `CC.MPS=0` (4 KiB pages): `PRP1` points to `Page 0 + 0x200` (3,584 bytes remaining), requiring 32 more pages (`Pages 1..32`, with 512 bytes in `Page 32`). Because the transfer crosses >1 page boundary, `PRP2` points to a 256-byte `PRP List` (`32 x 8B`, all offsets `0x000`). Using SGLs over RDMA RoCEv2 for a contiguous 128 KiB registered host buffer (`R_Key = 0x9A4F1102`), `SGL1` inside the SQE holds a single 16-byte `Keyed SGL Data Block` (`SGLDT=4h`, `SGLDST=0h`, `LEN=0x020000`), avoiding any secondary pointer fetch.',
        fields: [
          'Storage Protocol Engineering',
          'DMA & Memory Architecture',
          'High-Speed Interconnects',
          'NVMe Architecture'
        ],
        layoutTable: {
          title: 'PRP Entry & 16-Byte SGL Descriptor Type Matrix (NVMe 2.4 Fig. 110–124)',
          columns: ['Format / SGLDT', 'Descriptor Name', 'Byte Layout (`15:00`)', 'Alignment & Protocol Semantics'],
          rows: [
            ['PRP (`8 Bytes`)', 'Physical Region Page Entry', '`63:n+1` Page Base Addr · `n:0` Offset', 'Page = `2^(12+CC.MPS)`; `PRP1` dword offset ok; `PRP List` entries offset `0h`'],
            ['SGLDT `0h`', 'SGL Data Block', '`07:00` ADDR · `11:08` LEN · `15` SGLID', 'Up to 4 GiB contiguous buffer; `SGLDST=0h` Addr or `1h` Fabrics offset'],
            ['SGLDT `1h`', 'SGL Bit Bucket', '`07:00` Rsvd · `11:08` LEN · `15` `10h`', 'Discards `LEN` source bytes on controller-to-host reads (no host RAM write)'],
            ['SGLDT `2h`', 'SGL Segment', '`07:00` ADDR · `11:08` LEN · `15` SGLID', 'Points to next SGL segment (`LEN` = multiple of 16B); only valid as last entry'],
            ['SGLDT `3h`', 'SGL Last Segment', '`07:00` ADDR · `11:08` LEN · `15` SGLID', 'Points to final SGL segment containing only data/bit-bucket descriptors'],
            ['SGLDT `4h`', 'Keyed SGL Data Block', '`07:00` ADDR · `10:08` LEN · `14:11` KEY', '24-bit `LEN` (max 16 MiB - 1) + 32-bit `KEY` (RDMA `R_Key` for NVMe/RDMA)'],
            ['SGLDT `5h`', 'Transport SGL Data Block', '`07:00` Rsvd · `11:08` LEN · `15` SGLID', 'Transport-managed data transfer (`SGLDST Ah–Fh`, e.g., NVMe/TCP & FC)']
          ]
        },
        submodules: [
          { name: 'SQE DPTR Decoder (PRP1/PRP2 vs SGL1)', role: 'Branches DMA fetch engine based on CDW0.PSDT (`00b` vs `01b`/`10b`)', color: '#DC2626' },
          { name: 'PRP List Chaining Engine', role: 'Walks fixed-size 4 KiB–128 MiB page arrays for parallel out-of-order DMA', color: '#EA580C' },
          { name: 'SGL Segment Walker & Validator', role: 'Traverses 16B descriptor chains and enforces MSDBD / SDT / length checks', color: '#0284C7' },
          { name: 'Bit Bucket & Keyed RDMA Mapper', role: 'Drops unwanted read ranges (Type 1h) or attaches 32-bit RDMA keys (Type 4h)', color: '#7C3AED' },
          { name: 'Host Physical Memory & IOMMU Pages', role: 'Scattered physical RAM frames targeted by PCIe TLP or Fabrics RDMA writes', color: '#0D9488' }
        ],
        connections: [
          { targetId: 'nvme-04', relation: 'CDW0.PSDT & SQE Bytes 23:16 / 39:24' },
          { targetId: 'nvme-01', relation: 'Mandatory SGL Rule on NVMe-oF' },
          { targetId: 'hbf-06', relation: 'Contrast: DMA Scatter-Gather vs AXI Memory Reads' }
        ]
      },

      {
        id: 'nvme-06',
        spec: 'nvme',
        number: 'N06',
        category: 'commands',
        acronym: 'CMD & INIT',
        title: 'Admin, Fabrics & Common I/O Command Sets, BAR0 Properties & Reset State Machine',
        subtitle: 'Controller BAR0 register map, initialization/CRTO readiness handshake, shutdown/reset hierarchy, and verified Admin/Fabrics/Common I/O opcodes.',
        specSection: 'NVMe Base Spec 2.4 · §3.1.4, §3.5–3.7, §5–§7',
        imagePath: 'assets/images/nvme-06-commands-init.png',
        accentColor: '#B91C1C',
        aliases: [
          'BAR0', 'CAP', 'VS', 'CC', 'CSTS', 'NSSR', 'AQA', 'ASQ', 'ACQ',
          'CRTO', 'CRIMS', 'CRWMS', 'CC.EN', 'CSTS.RDY', 'Admin Commands',
          'Fabrics Commands', 'Common I/O', 'Identify', 'Get Log Page', 'Cancel', 'Reset'
        ],
        specs: [
          { label: 'Core BAR0 Props', value: '00h CAP .. 68h CRTO' },
          { label: 'Fabrics Opcode', value: 'OPC 7Fh + FCTYPE 00h..08h' },
          { label: 'Ready Modes', value: 'CRWMS & CRIMS (CRTO)' },
          { label: 'Reset Scopes', value: 'Subsys · Ctrl · Queue' }
        ],
        principle: 'Controller lifecycle is governed by BAR0 `Controller Properties` (§3.1.4, Fig. 33) accessed via PCIe MMIO or Fabrics `Property Get (04h)`/`Set (00h)`. During initialization (§3.5), the host reads `CAP (00h)` (`MQES`, `TO`, `DSTRD`, `CSS`, `CRMS`) and `CRTO (68h)` (`CRWMT`/`CRIMT`), configures `AQA (24h)`, `ASQ (28h)`, and `ACQ (30h)`, writes `CC (14h)` (`MPS`, `CSS`, `IOSQES=6` for 64B, `IOCQES=4` for 16B, optional `CRIME=1` for `Controller Ready Independent of Media`, and `EN=1`), then polls `CSTS.RDY (1Ch[0])` until `1`. Command processing divides into three ratified base sets: `Admin Commands` (§5, Fig. 143) on `SQ0`, `Fabrics Commands` (§6, Fig. 630, `OPC=7Fh` accepted even when `CC.EN=0`), and `Common I/O Commands` (§7, Fig. 645) shared across NVM/ZNS/KV command sets. Clean teardown writes `CC.SHN` (`01b` Normal / `10b` Abrupt) or `NSSD (64h)` and awaits `CSTS.SHST=10b`, while recovery escalates from `Queue Reset`, to `Controller Level Reset` (`CC.EN=0`, FLR, or Fabrics disconnect), to `NVM Subsystem Reset` (writing `4E564D65h` `"NVMe"` to `NSSR (20h)`).',
        example: 'During Linux boot on a Rev. 2.4 SSD supporting fast bring-up (`CAP.CRMS.CRIMS=1`), the driver reads `CRTO (0x68)` showing `CRIMT = 4` (2.0 s) versus `CRWMT = 40` (20.0 s). Setting `CC (0x14) = 0x01460001` (`CRIME=1`, `IOCQES=4`, `IOSQES=6`, `CSS=000b`, `EN=1`) brings `CSTS.RDY` high in 180 ms so the host immediately runs `Identify (06h)`, `Set Features (09h)` (`FID 07h` Number of Queues), and `Create I/O CQ/SQ (05h/01h)` while background FTL media recovery completes asynchronously.',
        fields: [
          'Storage Protocol Engineering',
          'Firmware & Validation',
          'OS Kernel & Driver Internals',
          'NVMe Architecture'
        ],
        layoutTable: {
          title: 'Verified BAR0 Properties (§3.1.4) & Base Command Set Opcodes (Fig. 143, 630, 645)',
          columns: ['Offset / Opcode', 'Register / Command Set', 'Size / Scope', 'NVMe 2.4 Specification Function'],
          rows: [
            ['`00h` / `08h`', '`CAP` (8B) & `VS` (4B)', 'RO Mandatory', 'Capabilities (`MQES`, `DSTRD`, `CSS`, `CRMS`, `NSSES`) & Spec Version (`MJR.MNR.TER`)'],
            ['`14h` / `1Ch`', '`CC` (4B) & `CSTS` (4B)', 'RW / RO Mand.', 'Enable (`EN`), `MPS`, `SHN`, `CRIME`; Status (`RDY`, `CFS`, `SHST`, `NSSRO`, `PP`, `ST`)'],
            ['`20h` / `24h–30h`', '`NSSR` & `AQA`/`ASQ`/`ACQ`', '4B / 4B+8B+8B', 'Write `4E564D65h` for Subsystem Reset; Admin SQ/CQ sizes and 64-bit base addresses'],
            ['`64h` / `68h`', '`NSSD` & `CRTO`', '4B Opt / 4B Mand', 'Subsystem Shutdown (`4E564D65h`); Ready Timeouts (`CRWMT` & `CRIMT` in 500 ms)'],
            ['Admin `00h–8Ch`', 'Admin Command Set (Fig. 143)', '`SQ0` Only', '`02h` Get Log, `06h` Identify, `09h`/`0Ah` Features, `0Dh`/`15h` NS Mgmt, `41h`/`42h` Migration, `84h`/`8Ch` Sanitize'],
            ['Fabrics `7Fh`', 'Fabrics Command Set (Fig. 630)', '`FCTYPE` Byte `04`', '`00h` Prop Set, `01h` Connect, `04h` Prop Get, `05h`/`06h` Auth Send/Recv, `08h` Disconnect'],
            ['I/O `00h–1Dh`', 'Common I/O Commands (Fig. 645)', 'All I/O Cmd Sets', '`00h` Flush, `0Dh`/`0Eh`/`11h`/`15h` Reservations, `12h`/`1Dh` I/O Mgmt Recv/Send, `18h` Cancel']
          ]
        },
        submodules: [
          { name: 'BAR0 Core Property File (00h–68h)', role: 'Holds CAP, VS, INTMS/C, CC, CSTS, NSSR, AQA/ASQ/ACQ, NSSD, and CRTO', color: '#B91C1C' },
          { name: 'CMB & PMR Memory Windows (38h / E00h)', role: 'Exposes optional Controller Memory Buffer and Persistent Memory Region BARs', color: '#D97706' },
          { name: 'Init, CRIMS & Shutdown State Machine', role: 'Drives CC.EN -> CSTS.RDY, CC.SHN/NSSD shutdown, and CLR/NSSR resets', color: '#DC2626' },
          { name: 'Admin & Fabrics Dispatcher (SQ0 / 7Fh)', role: 'Routes management opcodes (00h–8Ch) and pre-enable Fabrics commands (7Fh)', color: '#7C3AED' },
          { name: 'Common I/O Execution Engine', role: 'Handles Flush (00h), Cancel (18h), Reservations, and FDP I/O Mgmt (12h/1Dh)', color: '#0284C7' }
        ],
        connections: [
          { targetId: 'nvme-04', relation: 'SQE/CQE Binary Encoding of Commands' },
          { targetId: 'nvme-03', relation: 'Admin/I/O Queue Setup & Doorbell Stride' },
          { targetId: 'nvme-08', relation: 'Rev 2.4 Admin Opcodes (28h–45h)' }
        ]
      },

      {
        id: 'nvme-07',
        spec: 'nvme',
        number: 'N07',
        category: 'topologies',
        acronym: 'FDP & ANA',
        title: 'Flexible Data Placement (FDP) & Asymmetric Namespace Access (ANA) Multipathing',
        subtitle: 'Host-guided physical erase-block placement eliminating SSD garbage-collection WAF alongside multi-controller active/active failover path states.',
        specSection: 'NVMe Base Spec 2.4 · §8.1.1, §8.1.12',
        imagePath: 'assets/images/nvme-07-fdp-ana.png',
        accentColor: '#DC2626',
        aliases: [
          'FDP', 'Flexible Data Placement', 'Reclaim Group', 'Reclaim Unit',
          'RUH', 'Placement Handle', 'Placement Identifier', 'DTYPE 02h',
          'WAF', 'ANA', 'Asymmetric Namespace Access', 'ANAGRPID',
          'Multipath', 'Optimized', 'Non-Optimized', 'Inaccessible', 'LID 0Ch'
        ],
        specs: [
          { label: 'FDP Directive Type', value: 'DTYPE 02h (PID in DSPEC)' },
          { label: 'Target Host WAF', value: '~1.0x vs 3-4x Classic FTL' },
          { label: 'ANA Log Page', value: 'LID 0Ch (5 Defined States)' },
          { label: 'RUH Isolation Modes', value: 'Initially vs Persistently' }
        ],
        principle: 'Two production-critical extended capabilities anchor modern hyperscale NVMe deployments: `Flexible Data Placement` (`FDP`, §8.1.12) and `Asymmetric Namespace Access` (`ANA`, §8.1.1). With `FDP`, an Endurance Group exposes `Reclaim Groups` (`RGs`) containing physical erase-aligned `Reclaim Units` (`RUs`) addressed via `Reclaim Unit Handles` (`RUHs`, typed as `Initially Isolated` or `Persistently Isolated`). Hosts tag standard NVM Write commands with `DTYPE=02h` and a 16-bit `Placement Identifier` (`PID` = `RGID` + `Placement Handle`) in `DSPEC`, steering data with matching lifetimes into the same NAND superblock without rewriting host stacks like ZNS — querying and refreshing handles via `I/O Management Receive (12h)` and `Send (1Dh)`. With `ANA`, namespaces sharing identical path characteristics belong to an `ANA Group` (`ANAGRPID`) whose per-controller access state (`01h` Optimized, `02h` Non-Optimized, `03h` Inaccessible, `04h` Persistent Loss, `0Fh` Change) is pushed via `AER` change notices and read from `ANA Log Page (LID 0Ch)` so host multipath drivers route I/O along lowest-latency fabric links.',
        example: 'In a RocksDB compaction cluster running on an FDP SSD, WAL writes tag `PID=0x0000` (`RUH 0`), L0–L2 SSTables tag `PID=0x0001` (`RUH 1`), and cold L4 SSTables tag `PID=0x0002` (`RUH 2`, Persistently Isolated), cutting device Write Amplification Factor from `3.2x` to `1.04x` and p99 tail latency by 65%. Simultaneously, in a dual-controller NVMe/TCP storage array, `Controller A` reports `ANAGRPID 1 = 01h (Optimized)` and `ANAGRPID 2 = 02h (Non-Optimized)`; if Controller A loses back-end media access, it fires an `ANA Change Notice` AER, updates `CHGC` and transitions `ANAGRPID 1` to `03h (Inaccessible)`, and hosts seamlessly fail over all I/O to `Controller B` (`01h`).',
        fields: [
          'Storage Protocol Engineering',
          '3D NAND & Flash Systems',
          'Cloud Storage Infrastructure',
          'NVMe Architecture'
        ],
        layoutTable: {
          title: 'FDP Directives/Handles (§8.1.12) & ANA Log Page States (LID 0Ch, Fig. 231)',
          columns: ['Capability / Code', 'Structure / State', 'Command / Log Page', 'NVMe 2.4 Specification Behavior'],
          rows: [
            ['FDP `DTYPE=02h`', 'Placement Identifier (`PID`)', 'Write `CDW13.DSPEC`', 'Splits 16-bit `PID` into `RGIF`-bit `RGID` + `Placement Handle` (`PH`)'],
            ['FDP `RUH Type`', 'Initially vs Persistently Isolated', 'I/O Mgmt Recv (`12h`)', 'Persistently Isolated forbids GC from mixing different RUHs in one RU'],
            ['FDP `1Dh` / `LID 22h`', 'RUH Update & FDP Stats Log', 'I/O Mgmt Send / Log', 'Host advances RUH to fresh RU; tracks `HBMW` vs `MBMW` (real-time WAF)'],
            ['ANA `01h`', 'ANA Optimized State', 'ANA Log (`LID 0Ch`)', 'Direct lowest-latency path to media domain; preferred for host I/O'],
            ['ANA `02h`', 'ANA Non-Optimized State', 'ANA Log (`LID 0Ch`)', 'Functional backup path traversing inter-controller/inter-domain hop'],
            ['ANA `03h` / `04h`', 'Inaccessible / Persistent Loss', 'ANA Log (`LID 0Ch`)', 'Temporary (`03h`) or permanent (`04h`) media loss; host must reroute'],
            ['ANA `0Fh`', 'ANA Change State', 'AER + `LID 0Ch` `CHGC`', 'Transient state while group transitions; host pauses retries (`CRD`)']
          ]
        },
        submodules: [
          { name: 'Host Placement Handle Tagger (DTYPE 02h)', role: 'Injects 16-bit PID (RGID + PH) into Write DSPEC by data lifetime class', color: '#DC2626' },
          { name: 'Reclaim Unit Handle (RUH) Router', role: 'Maps host Placement Handles onto active open NAND Reclaim Units', color: '#D97706' },
          { name: 'FDP Telemetry & Event Log Engine', role: 'Reports HBMW/MBMW write amplification and Invalid PID events (LID 20h–23h)', color: '#0D9488' },
          { name: 'Dual-Controller ANA State Matrix', role: 'Maintains per-ANAGRPID Optimized/Non-Optimized/Inaccessible states', color: '#2563EB' },
          { name: 'Host Multipath & AER Failover Engine', role: 'Consumes ANA Change Notice AERs and steers I/O to Optimized paths', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'nvme-02', relation: 'Domains, Endurance Groups & Reclaim Units' },
          { targetId: 'nvme-08', relation: 'Multi-Subsystem Dispersed NS & Live Migration' },
          { targetId: 'hbf-08', relation: 'Parallel: FDP Placement vs AI Serving Tier Placement' }
        ]
      },

      {
        id: 'nvme-08',
        spec: 'nvme',
        number: 'N08',
        category: 'topologies',
        acronym: 'REV 2.4 EXT',
        title: 'Rev 2.4 Cloud Capabilities: Host-Managed Live Migration, Dispersed Namespaces & Exported Subsystems',
        subtitle: 'Hypervisor-orchestrated SR-IOV controller migration, cross-subsystem namespaces, composable exported storage, CDP profiles, and Key Per I/O encryption.',
        specSection: 'NVMe Base Spec 2.4 · §8.1.6, §8.1.10–8.1.11, §8.1.14–8.1.15',
        imagePath: 'assets/images/nvme-08-rev24-cloud.png',
        accentColor: '#B91C1C',
        aliases: [
          'Live Migration', 'HMLM', 'MMC', 'MMH', 'Migration Send', 'Migration Receive',
          'Track Send', 'Controller Data Queue', 'Dispersed Namespace', 'DISNSRS',
          'Exported NVM Subsystem', 'CDP', 'Configurable Device Personality',
          'Key Per I/O', 'KPIO', 'Rev 2.4'
        ],
        specs: [
          { label: 'Live Migration Ops', value: '41h / 42h + 3Dh / 3Eh / 45h' },
          { label: 'Exported Subsys Ops', value: '28h / 2Ah / 2Dh / 31h / 35h' },
          { label: 'Dispersed NS Flag', value: 'DISNSRS + CNTLID FFFDh' },
          { label: 'Per-I/O Crypto', value: 'Key Per I/O (KPIO Tag)' }
        ],
        principle: 'NVMe Base Specification Revision 2.4 (ratified July 31, 2026) cements native cloud multi-tenancy and disaggregated infrastructure inside the core protocol. `Host Managed Live Migration` (§8.1.14) lets a hypervisor (`MMH`) orchestrate zero-loss SR-IOV VF migration through a privileged `Migration Management Controller` (`MMC`): it tracks dirty host DMA pages using `Track Send/Receive (3Dh/3Eh)` + `Controller Data Queue (45h)`, suspends the source VF (`Migration Send 41h`), extracts opaque + standard NVMe controller state (`Migration Receive 42h`), loads state on the destination VF (`41h`), and resumes execution with minimal blackout. `Exporting NVM Resources` (§8.1.11) virtualizes an underlying hardware subsystem into isolated tenant `Exported NVM Subsystems` with `Allowed Host Lists` (`2Ah`/`2Dh`/`31h`/`35h`), while `Dispersed Namespaces` (§8.1.10) span a single logical volume across multiple participating NVM subsystems with unified reservations (`DISNSRS`, remote registrant `CNTLID=FFFDh`). Complementing these, `Configurable Device Personality` (`CDP`, §8.1.6) standardizes drive behavioral profiles and `Key Per I/O` (§8.1.15) binds host-injected encryption keys (via TCG KPIO) to individual commands for cryptographic tenant isolation.',
        example: 'During a cloud VM live migration between two bare-metal hosts sharing an NVMe-oF pool, the source hypervisor (`MMHS`) opens a `Controller Data Queue (45h)` and enables DMA page logging via `Track Send (3Dh)` while the VM keeps issuing 120K IOPS. At cutover, `MMHS` issues `Migration Send (41h, Select=Suspend)` to `MMC`, reads 64 KiB of serialized controller queue/feature state via `Migration Receive (42h)`, transfers it over management Ethernet to `MMHD`, loads it with `Migration Send (41h, Set Controller State)`, and executes `Select=Resume` — completing VM storage cutover in <15 ms without dropping in-flight guest handles.',
        fields: [
          'Cloud Storage Infrastructure',
          'Virtualization & Hypervisors',
          'NVMe Architecture',
          'Hardware Security & Cryptography'
        ],
        layoutTable: {
          title: 'NVMe 2.4 Cloud-Scale Extended Capabilities & Admin Opcodes',
          columns: ['Capability', 'Section & Opcodes', 'Key Identifiers / Flags', 'Architectural Mechanism'],
          rows: [
            ['Host Managed Live Migration', '§8.1.14 · `41h`/`42h`', '`MMC`, `MMHS`/`MMHD`, `HMLMS`', 'Suspend -> Get State -> Set State -> Resume for SR-IOV VF migration'],
            ['DMA Dirty Page Tracking', '§8.1.7 / §5.2.31–32 · `3Dh`/`3Eh`/`45h`', '`CDQ` (Controller Data Queue)', 'Logs host memory pages dirtied by controller DMA prior to cutover'],
            ['Exported NVM Resources', '§8.1.11 · `28h`/`2Ah`/`2Dh`/`31h`/`35h`', 'Underlying NS / Port, Allowed Host List', 'Composes virtualized tenant Exported NVM Subsystems from physical pools'],
            ['Dispersed Namespaces', '§8.1.10 · `0Dh`/`0Eh`/`11h`/`15h`', '`HDISNS`, `DISNSRS`, `CNTLID=FFFDh`', 'Spans one namespace across multiple participating NVM subsystems'],
            ['Configurable Device Personality', '§8.1.6', 'Personality Profiles (`CDP`)', 'Standardizes vendor-independent power, telemetry, and feature presets'],
            ['Key Per I/O (KPIO)', '§8.1.15 · `81h`/`82h`', 'Encryption Key Tag (TCG KPIO)', 'Applies distinct host-injected AES keys per command for multi-tenant isolation']
          ]
        },
        submodules: [
          { name: 'Migration Management Controller (MMC)', role: 'Executes privileged Suspend, State Extract/Restore, and Resume (`41h`/`42h`)', color: '#B91C1C' },
          { name: 'DMA Tracker & Controller Data Queue (CDQ)', role: 'Records dirty guest RAM pages (`3Dh`/`3Eh`/`45h`) to bound blackout time', color: '#EA580C' },
          { name: 'Exported NVM Subsystem Composer', role: 'Binds Underlying Namespaces, Ports, and Allowed Host Lists (`2Ah–35h`)', color: '#0284C7' },
          { name: 'Dispersed Namespace Coordinator', role: 'Unifies namespace identity and reservations (`FFFDh`) across subsystems', color: '#0D9488' },
          { name: 'CDP Profile & Key Per I/O Crypto Engine', role: 'Enforces standardized drive personalities and per-command encryption tags', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'nvme-06', relation: 'Admin Command Opcodes & Reset State Machine' },
          { targetId: 'nvme-02', relation: 'Underlying Subsystem, Domain & Namespace Model' },
          { targetId: 'nvme-07', relation: 'ANA Multipath Coordination Across Subsystems' }
        ]
      },

      /* ===============================================================
         TRACK 2: OCP HIGH BANDWIDTH FLASH (HBF) v0.7.0 (8 PLATES)
         =============================================================== */
      {
        id: 'hbf-01',
        spec: 'hbf',
        number: 'H01',
        category: 'principles',
        acronym: 'AI TIER',
        title: 'HBF Memory-Tier Architecture: Solving the AI Memory Wall (HBM ↔ HBF ↔ eSSD)',
        subtitle: 'A near-compute 3D-stacked NAND memory tier delivering HBM-class aggregate read bandwidth with ~8–16x HBM capacity for multi-trillion-parameter AI inference.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 1',
        imagePath: 'assets/images/hbf-01-ai-tier.png',
        accentColor: '#D97706',
        aliases: [
          'HBF', 'High Bandwidth Flash', 'Memory Wall', 'HBM', 'HBM3E', 'HBM4',
          'eSSD', 'AI Inference', 'LLM Weights', 'MoE', 'KV Cache',
          'SanDisk', 'SK hynix', 'OCP', 'v0.7.0', 'Memory Tier'
        ],
        specs: [
          { label: 'Capacity / Stack', value: '512 GiB (550 GB) @ 16-Hi' },
          { label: 'Aggregate Read BW', value: '0.4 – 3.07 TB/s (3 Grades)' },
          { label: 'Capacity vs HBM', value: '8x – 16x per Footprint' },
          { label: 'Random Read Latency', value: '~20–40 us (NAND Array)' }
        ],
        principle: 'Modern frontier AI inference (Mixture-of-Experts models, long-context KV caches, and RAG embedding tables) hits a severe `Memory Wall`: `HBM3E`/`HBM4` supplies 1.2–2.0 TB/s per stack but caps out at 36–64 GB at high cost per GB, while PCIe `NVMe eSSDs` provide tens of terabytes at only 14–28 GB/s through a block-storage software stack. The `OCP High Bandwidth Flash (HBF) Architecture Specification v0.7.0` (co-authored by SanDisk and SK hynix under OCP) introduces a dedicated middle memory tier that stacks 8-Hi or 16-Hi 3D NAND dies directly beside the xPU/GPU package over `UCIe` using memory-centric `AXI` transactions. HBF sacrifices DRAM-level sub-100 ns latency and symmetric write speed — embracing flash read-optimized physics (~20–40 us page read `tR`, structured append writes) — to unlock up to 512 GiB (550 GB decimal) per stack and 0.4–3.07 TB/s of massively parallel read throughput across three defined bandwidth grades. Placed alongside HBM in a heterogeneous xPU package (e.g., 4x HBM + 4x HBF = 2+ TB near-package memory), HBF holds read-dominant model weights and cold/warm KV blocks while HBM serves active activations and hot KV attention tokens.',
        example: 'Serving a 1-trillion-parameter MoE LLM in FP8 (1.0 TB of weights) conventionally requires 8x GPUs with 192 GB HBM each solely for memory capacity. An xPU package co-integrating 4x HBM4 stacks (256 GB, 6.4 TB/s) for hot activations/KV cache plus 4x 16-Hi HBF stacks (2.0 TB, 6.0+ TB/s aggregate) fits the entire 1 TB model plus 1 TB of KV prefix cache inside a single accelerator socket — streaming active experts at ~1.5 TB/s per stack with 10x lower $/GB than HBM and >50x the bandwidth of a PCIe Gen5 NVMe SSD.',
        fields: [
          'AI Systems Infrastructure',
          '3D NAND & Flash Systems',
          'Memory Hierarchy Architecture',
          'Semiconductor Packaging'
        ],
        layoutTable: {
          title: 'AI Memory Hierarchy Comparison: HBM4 vs OCP HBF v0.7.0 vs PCIe Gen5/6 eSSD',
          columns: ['Tier Metric', 'HBM3E / HBM4 (DRAM)', 'OCP HBF v0.7.0 (3D NAND)', 'NVMe PCIe Gen5/6 eSSD'],
          rows: [
            ['Capacity per Device', '36 – 64 GB / stack', '256 – 512 GiB (550 GB) / stack', '7.68 – 122.88 TB / drive'],
            ['Read Bandwidth', '1.2 – 2.0 TB/s / stack', '0.4 – 3.07 TB/s / stack (3 grades)', '14 – 28 GB/s / drive'],
            ['Read Latency', '~60 – 100 ns (DRAM row)', '~20 – 40 us (`tR` NAND page)', '~70 – 120 us (PCIe + FTL)'],
            ['Host Interface', '1024b–2048b CoWoS Interposer', '`AXI-over-UCIe` (16 channels)', 'PCIe Gen5/6 x4 + NVMe SQ/CQ'],
            ['Write Characteristics', 'Symmetric, unlimited endurance', 'Structured Write Assembly, P/E tracked', 'FTL garbage-collected blocks'],
            ['Primary AI Role', 'Activations, hot KV cache, gradients', 'Model weights, MoE experts, warm KV', 'Datasets, checkpoints, cold RAG']
          ]
        },
        submodules: [
          { name: 'Accelerator Compute Complex (xPU / GPU)', role: 'Issues tensor weight prefetches to HBF and hot activation ops to HBM', color: '#0F172A' },
          { name: 'HBM4 Volatile Scratchpad Tier', role: 'Provides sub-100 ns bandwidth for active KV tokens and GEMM tiles', color: '#2563EB' },
          { name: 'OCP HBF Near-Package NAND Tier', role: 'Delivers 512 GiB/stack and multi-TB/s parallel reads for model weights', color: '#D97706' },
          { name: 'Co-Packaged UCIe / Interposer Fabric', role: 'Bridges xPU memory controllers to HBF Base Die channels at ultra-low pJ/bit', color: '#0D9488' },
          { name: 'External PCIe/NVMe eSSD Storage Tier', role: 'Persists multi-terabyte training corpora, cold RAG indices, and checkpoints', color: '#DC2626' }
        ],
        connections: [
          { targetId: 'hbf-02', relation: '16-Hi 3D NAND Stack & Base Die Packaging' },
          { targetId: 'hbf-08', relation: 'AI Serving Data Placement & Thermal Limits' },
          { targetId: 'nvme-01', relation: 'Contrast: Near-Package HBF vs PCIe/Fabrics NVMe' }
        ]
      },

      {
        id: 'hbf-02',
        spec: 'hbf',
        number: 'H02',
        category: 'layouts',
        acronym: '16-HI STACK',
        title: '16-Hi 3D NAND CBA Die Stack, Through-Silicon Vias (TSVs) & Logic Base Die',
        subtitle: 'Vertical 8-Hi/16-Hi CMOS-Bonded-to-Array NAND die cube interconnected by dense TSV columns atop an active CMOS logic Base Die.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 2 (Packaging & Stacking)',
        imagePath: 'assets/images/hbf-02-stack-tsv.png',
        accentColor: '#0D9488',
        aliases: [
          '16-Hi', '8-Hi', '3D NAND', 'CBA', 'CMOS Bonded to Array',
          'TSV', 'Through-Silicon Via', 'Base Die', 'Logic Base Die',
          'Hybrid Bonding', 'Micro-Bumps', '512 GiB', 'BiCS'
        ],
        specs: [
          { label: 'Stack Heights', value: '8-Hi & 16-Hi NAND Dies' },
          { label: 'Max Stack Density', value: '512 GiB (16 x 256 Gb)' },
          { label: 'NAND Die Tech', value: 'CBA (CMOS Bonded Array)' },
          { label: 'Vertical I/O Bus', value: 'High-Density TSV Columns' }
        ],
        principle: 'Achieving terabyte-per-second throughput from NAND flash requires abandoning wire-bonded package pins in favor of an HBM-inspired 3D-stacked cube (`OCP HBF v0.7.0 Module 2`). Up to 8 or 16 thinned 3D NAND core dies (e.g., 256 Gb each for 512 GiB / 550 GB decimal total) are vertically stacked and stitched together with thousands of short, low-capacitance `Through-Silicon Vias` (`TSVs`) and fine-pitch micro-bumps or direct hybrid bonds. Each NAND die leverages `CBA` (`CMOS Directly Bonded to Array`) architecture — fabricating the 3D vertical wordline/bitline charge-trap array and the high-speed peripheral CMOS page buffers/sense amplifiers on separate optimized wafers before face-to-face wafer bonding, cutting die area while doubling plane parallelism. Anchoring the bottom of the cube, the custom CMOS `Logic Base Die` integrates the `UCIe` PHY/adapter, 16 independent `AXI` channel controllers, page-read schedulers, LDPC/BCH `ECC` decoders, `Write Assembly Buffers`, wear/zone remappers, and thermal sensors.',
        example: 'In a 16-Hi HBF stack built from 256 Gb CBA 3D NAND dies (32 GiB per die, 4–8 planes/die), vertical TSV conduits route 16 independent channel buses directly into the Logic Base Die across ~50 um silicon thickness instead of millimeter-long wire bonds. Driving each vertical TSV data channel at ~12–24 GB/s (or scaling across 3 OCP bandwidth grades from 0.4 TB/s up to 3.07 TB/s with wider internal buses) keeps per-bit I/O energy under ~1.0 pJ/bit while exposing 64–128 simultaneously active NAND planes to the Base Die scheduler.',
        fields: [
          'Semiconductor Packaging',
          '3D NAND & Flash Systems',
          'VLSI & Base Die Design',
          'AI Systems Infrastructure'
        ],
        layoutTable: {
          title: 'HBF 16-Hi Vertical Stack & Logic Base Die Structural Layers',
          columns: ['Vertical Layer', 'Architecture / Media', 'Capacity / Interconnect', 'Module 2 Engineering Function'],
          rows: [
            ['Top Mold / Thermal Lid', 'High-k TIM + Mold Compound', 'Z-height ~720–775 um (HBM-like)', 'Conducts NAND + Base Die heat into package IHS / cold plate'],
            ['Upper NAND Dies (9–16)', 'CBA 3D NAND Flash (8 dies)', '256 GiB upper half (32 GiB/die)', 'High-density vertical 3D TLC/QLC cell arrays with bonded CMOS'],
            ['Lower NAND Dies (1–8)', 'CBA 3D NAND Flash (8 dies)', '256 GiB lower half (32 GiB/die)', 'Paired independent channel sets minimizing TSV RC delay'],
            ['TSV & Micro-Bump Array', 'Copper TSVs + Fine-Pitch Bumps', '16 parallel internal channel buses', 'Replaces wire bonds; ultra-low capacitance vertical data/power delivery'],
            ['Logic Base Die (Bottom)', 'Advanced Logic CMOS Process', '16 AXI ch + ECC + WAB + MMIO', 'Hosts UCIe PHY, channel schedulers, LDPC ECC, remapping, thermal FSM'],
            ['Package Substrate / Interposer', 'Si Interposer or Organic RDL', 'UCIe D2D lanes + PDN bumps', 'Links Base Die directly to adjacent xPU/GPU compute chiplets']
          ]
        },
        submodules: [
          { name: '16-Hi 3D NAND Core Die Stack', role: '16 vertically stacked 256 Gb NAND dies delivering up to 512 GiB per cube', color: '#D97706' },
          { name: 'CBA Wafer-to-Wafer Bond Interface', role: 'Directly bonds 3D flash cell arrays atop fast CMOS sense-amp periphery', color: '#EA580C' },
          { name: 'Vertical Copper TSV Conduits', role: 'Carries 16 independent channel data buses, clocks, and power across dies', color: '#0D9488' },
          { name: 'Active CMOS Logic Base Die', role: 'Integrates UCIe PHY, 16 AXI controllers, LDPC ECC, WAB, and MMIO telemetry', color: '#0284C7' },
          { name: 'Substrate / Interposer Bump Array', role: 'Routes high-density UCIe differential lanes and power rails to host SiP', color: '#475569' }
        ],
        connections: [
          { targetId: 'hbf-03', relation: 'Base Die UCIe Chiplet Interconnect to xPU' },
          { targetId: 'hbf-05', relation: 'Internal Die -> Plane -> Block -> 4 KiB Page Geometry' },
          { targetId: 'hbf-01', relation: 'HBF Role Inside the AI Memory Hierarchy' }
        ]
      },

      {
        id: 'hbf-03',
        spec: 'hbf',
        number: 'H03',
        category: 'topologies',
        acronym: 'UCIe SiP',
        title: 'xPU-to-HBF UCIe Chiplet Interconnect & System-in-Package (SiP) Topology',
        subtitle: 'Open Universal Chiplet Interconnect Express die-to-die links coupling HBF stacks directly onto accelerator packages across three bandwidth grades.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 2 (UCIe D2D Interface)',
        imagePath: 'assets/images/hbf-03-ucie-sip.png',
        accentColor: '#D97706',
        aliases: [
          'UCIe', 'Chiplet', 'SiP', 'System-in-Package', 'D2D', 'Die-to-Die',
          'xPU', 'Interposer', 'Organic Substrate', 'CoWoS', 'EMIB',
          'Bandwidth Grade', 'AXI-over-UCIe', 'Sideband', 'MMIO'
        ],
        specs: [
          { label: 'Chiplet Standard', value: 'Open UCIe (Standard/Adv)' },
          { label: 'Bandwidth Grades', value: '3 Tiers (0.4 – 3.07 TB/s)' },
          { label: 'Protocol Mapping', value: 'Streaming AXI-over-UCIe' },
          { label: 'Link Energy Target', value: '<0.5 pJ/bit (Advanced Pkg)' }
        ],
        principle: 'Rather than locking HBF into a proprietary physical interface, `OCP HBF v0.7.0 Module 2` standardizes `UCIe` (`Universal Chiplet Interconnect Express`) as the open die-to-die (`D2D`) fabric connecting the xPU/GPU compute complex to each HBF `Logic Base Die` inside a `System-in-Package` (`SiP`). UCIe separates the stack into a `Physical Layer` (supporting both cost-optimized Standard organic substrates and high-density Advanced 2.5D silicon interposers/bridges), a `D2D Adapter` (performing link training, CRC/retry error protection, and power management), and a `Protocol Layer` carrying non-coherent `AXI` memory transactions and mirrored `MMIO` configuration/telemetry windows across channels. By defining three scalable bandwidth performance grades (from ~0.4 TB/s entry SiP modules up to ~3.07 TB/s flagship accelerator packages), xPU architects can pair HBF stacks alongside HBM stacks using standard chiplet IP without custom SerDes or PCIe root-complex overhead.',
        example: 'An AI inference accelerator SiP places 2x compute chiplets in the center flanked by 4x HBM4 stacks on the north/south edges and 4x 16-Hi HBF stacks on the east/west edges over an advanced silicon bridge interposer. Each HBF stack connects via UCIe Advanced-Package modules operating at 32 GT/s per lane across multiple 64-lane modules, delivering ~1.5–3.0 TB/s raw duplex shoreline bandwidth with <2 ns D2D link transit latency and <0.45 pJ/bit — leaving the 3D NAND array read (`tR`) as the sole latency component.',
        fields: [
          'High-Speed Interconnects',
          'Semiconductor Packaging',
          'AI Systems Infrastructure',
          'VLSI & Base Die Design'
        ],
        layoutTable: {
          title: 'UCIe Chiplet Protocol Stack & OCP HBF Bandwidth Grade Mapping',
          columns: ['UCIe Layer / Tier', 'Interface Spec', 'Physical / Protocol Scope', 'OCP HBF v0.7.0 Role'],
          rows: [
            ['Protocol Layer', 'AXI-over-UCIe + MMIO', '16 logical channels + CSR/MMIO', 'Maps host read/write bursts and base-die control registers onto flits'],
            ['D2D Adapter', 'UCIe Link Layer', 'CRC, Flit Retry, Link FSM', 'Guarantees bit-error-free transfer across die-to-die channels'],
            ['Physical Layer (Std)', 'Organic Substrate (100–130 um)', '16-lane modules, up to 25 mm', 'Cost-effective packaging for ~0.4–0.8 TB/s entry HBF modules'],
            ['Physical Layer (Adv)', '2.5D Si Interposer / Bridge', '64-lane modules, <2 mm reach', 'Ultra-dense shoreline for 1.5–3.07 TB/s flagship AI accelerators'],
            ['Sideband Channel', 'Dedicated UCIe Sideband', '800 MHz clock + config bus', 'Link training, thermal alert propagation, and reset sequencing'],
            ['Power & Ground PDN', 'Co-Packaged Bump Grid', 'Isolated Logic vs NAND rails', 'Separates clean Base Die logic supply from high-current NAND array pulses']
          ]
        },
        submodules: [
          { name: 'xPU Compute Die UCIe Host Controller', role: 'Stripes tensor read/write streams across outbound UCIe chiplet ports', color: '#0F172A' },
          { name: '2.5D Interposer / Bridge UCIe Lanes', role: 'Ultra-short fine-pitch die-to-die interconnect (<0.5 pJ/bit)', color: '#0D9488' },
          { name: 'UCIe Physical & D2D Adapter (Base Die)', role: 'Handles PHY clocking, lane training, CRC, and automatic flit retry', color: '#D97706' },
          { name: 'AXI Protocol & Mirrored MMIO Fabric', role: 'Demultiplexes UCIe flits into 16 independent AXI channels and CSR space', color: '#2563EB' },
          { name: 'Sideband & Thermal Alert Conduit', role: 'Transports out-of-band link management and CATTRIP hardware assertions', color: '#DC2626' }
        ],
        connections: [
          { targetId: 'hbf-04', relation: '16 Independent Host Channels Behind UCIe' },
          { targetId: 'hbf-06', relation: 'AXI-over-UCIe Read & Write Assembly Protocol' },
          { targetId: 'hbf-02', relation: '16-Hi NAND Stack Mounted Above the Base Die' }
        ]
      },

      {
        id: 'hbf-04',
        spec: 'hbf',
        number: 'H04',
        category: 'topologies',
        acronym: '16 CHANNELS',
        title: '16 Independent Host Channels & Address Interleaving Architecture',
        subtitle: 'Partitioning each HBF stack into 16 autonomous AXI channels with fine-grained address striping to hide 20–40 us NAND sensing latency.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 2 (Channel Interleaving)',
        imagePath: 'assets/images/hbf-04-channels-interleave.png',
        accentColor: '#0D9488',
        aliases: [
          '16 Channels', 'Independent Channels', 'Interleaving', 'Address Striping',
          'AXI Channel', 'Little Law', 'Concurrency', 'Bank Interleaving',
          'Super-Page', 'Channel Bandwidth', 'MMIO Mirroring'
        ],
        specs: [
          { label: 'Host Channels / Stack', value: '16 Independent AXI Ch' },
          { label: 'Capacity / Channel', value: '32 GiB (512 GiB / 16)' },
          { label: 'Channel Addressing', value: 'Interleaved or Direct' },
          { label: 'Latency Hiding Target', value: '100s of In-Flight Pages' }
        ],
        principle: 'NAND flash reads take ~20–40 us per page — roughly 300x longer than DRAM — so saturating multi-terabyte-per-second HBF bandwidth requires massive concurrency governed by Little’s Law (`Throughput = Outstanding Requests / tR`). `OCP HBF v0.7.0 Module 2` partitions every HBF stack into `16 independent host channels`, each operating its own autonomous `AXI` command/data interface, internal flash scheduler, ECC pipeline, and mirrored MMIO register view, eliminating cross-channel head-of-line blocking. Above the channels, the host memory controller applies configurable `Address Interleaving` (striping large AI weight tensors across all 16 channels at 4 KiB page or multi-page granularity) while still permitting direct single-channel addressing for smaller KV-cache blocks or isolated zone management. When 16 channels each keep 16–32 multi-plane NAND reads pipelined in flight simultaneously, the stack sustains hundreds of parallel 4 KiB page reads (~256–512 concurrent reads) to continuously saturate the UCIe shoreline.',
        example: 'To sustain `1.64 TB/s` (`102.4 GB/s` per channel across 16 channels) of FP8 weight streaming from a single 16-Hi HBF stack at NAND sense latency `tR = 25 us`, Little’s Law demands `1.64 TB/s * 25 us = 40.96 MB` in flight simultaneously — equal to `10,000` 4 KiB pages (`625` pages/channel) or `640` 64 KiB striped 16-channel weight tiles. By combining 16-way channel striping with die interleaving and multi-plane `Cache Read` pipelining (`tRCBSY ~ 2.5 us`), each channel retires a 4 KiB page every `40 ns` (`4,096 B / 40 ns = 102.4 GB/s`), fully saturating the UCIe shoreline.',
        fields: [
          'Memory Hierarchy Architecture',
          '3D NAND & Flash Systems',
          'AI Systems Infrastructure',
          'High-Speed Interconnects'
        ],
        layoutTable: {
          title: '16-Channel HBF Concurrency & Address Interleaving Breakdown',
          columns: ['Address / Queue Level', 'Cardinality', 'Granularity', 'OCP HBF v0.7.0 Concurrency Rule'],
          rows: [
            ['HBF Stack', '1 Stack (16-Hi)', 'Up to 512 GiB', 'Co-packaged cube exposing 16 autonomous AXI host channels'],
            ['Host Channel (`CH 0–15`)', '16 per Stack', '32 GiB / Channel', 'Independent AXI AR/R/AW/W/B queues; zero cross-channel lock'],
            ['Channel Interleave Stripe', '16-Way Striping', '4 KiB – 64 KiB', 'Spreads contiguous weight matrices evenly across all 16 channels'],
            ['Die Interleaving / Ch', 'Multiple NAND Dies', 'Per-Die Independent', 'Overlaps `tR` array sense on Die B while transferring page from Die A'],
            ['Multi-Plane Parallelism', '4 – 8 Planes / Die', '4 KiB Sub-Pages', 'Single command senses multiple planes concurrently inside one die'],
            ['Mirrored MMIO Space', 'Per-Channel Aperture', '32-bit CSR Registers', 'Exposes identical status/telemetry offsets across UCIe channel adapters']
          ]
        },
        submodules: [
          { name: 'Host Address Interleaver / Hash Unit', role: 'Stripes linear tensor addresses cleanly across HBF Channels 0–15', color: '#0F172A' },
          { name: '16 Independent AXI Channel Ports', role: 'Accepts concurrent out-of-order read and write bursts with zero global lock', color: '#0D9488' },
          { name: 'Per-Channel Flash Command Scheduler', role: 'Reorders pending reads across dies/planes and prioritizes reads over writes', color: '#D97706' },
          { name: 'Per-Channel Data & ECC Datapath', role: 'Streams verified 4 KiB pages directly onto UCIe return flits', color: '#2563EB' },
          { name: 'Channel-Mirrored MMIO Control Plane', role: 'Surfaces per-channel ECC, wear, remap, and thermal telemetry to host', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'hbf-05', relation: 'Die -> Plane -> Block -> 4 KiB Page Pipeline Inside Each Channel' },
          { targetId: 'hbf-03', relation: 'UCIe Shoreline Transport Carrying All 16 Channels' },
          { targetId: 'hbf-06', relation: 'AXI Read Protocol & Per-Channel Write Assembly' }
        ]
      },

      {
        id: 'hbf-05',
        spec: 'hbf',
        number: 'H05',
        category: 'layouts',
        acronym: 'FLASH GEOM',
        title: 'Internal Flash Geometry: Die → Plane → Block → 4 KiB Page Parallel Read Pipeline',
        subtitle: 'Hierarchical 3D NAND physical geometry and multi-plane cache-read pipelining optimized for 4 KiB tensor-tile extraction.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 2–3 (Flash Geometry)',
        imagePath: 'assets/images/hbf-05-flash-geometry.png',
        accentColor: '#D97706',
        aliases: [
          'Flash Geometry', 'Die', 'Plane', 'Block', 'Erase Block',
          '4 KiB Page', 'Page Buffer', 'Cache Read', 'tR', 'Wordline',
          'Bitline', 'Read Disturb', 'Sub-Page', 'Parallel Read'
        ],
        specs: [
          { label: 'Access Read Unit', value: '4 KiB Logical Page' },
          { label: 'Erase Granularity', value: 'Multi-MB Physical Block' },
          { label: 'Sense Latency (tR)', value: '~20 – 40 us / Page' },
          { label: 'Read Pipeline Mode', value: 'Multi-Plane Cache Read' }
        ],
        principle: 'Beneath each of HBF’s 16 host channels lies a strict four-level physical 3D NAND geometry: `Channel → Die → Plane → Block → 4 KiB Page` (`OCP HBF v0.7.0 Modules 2–3`). Unlike DRAM where a 64-byte cache line can be randomly read or overwritten in place, NAND flash reads and programs at `Page` granularity (`4 KiB` host-aligned read pages, typically grouped inside 16 KiB physical wordline pages) and must erase whole `Blocks` (hundreds of wordlines, spanning multiple megabytes) prior to reprogramming. To maximize bandwidth while minimizing read amplification on AI inference payloads (such as 4 KiB quantized weight blocks or KV-cache pages), HBF exploits `Independent Multi-Plane Read` and `Cache Read` pipelining: while the `Data Register` streams the previously sensed 4 KiB page over TSVs to the Base Die ECC engine, the `Cache Register` and CBA sense amplifiers simultaneously sense the next 4 KiB page from the 3D vertical NAND string. Because AI inference hammers hot model weights millions of times, per-block read-count telemetry tracks `Read Disturb` stress to trigger proactive refresh or remapping before bit-error rates climb.',
        example: 'Fetching a 64 KiB MoE expert weight tile mapped across 16 channels triggers a single 4 KiB page read per channel. Inside Channel 3, the Base Die decodes the physical address (`Die 1`, `Plane 2`, `Block 0x04A2`, `Page 0x01C`), issues an independent-plane `4 KiB Read` (`tR = 25 us`), latches the raw 4 KiB + ECC parity codeword into the CBA page buffer, transfers it down the TSV bus in ~200 ns while immediately launching the next queued `Plane 3` read into the shadow latch, and delivers ECC-clean 4 KiB data to the AXI R-channel.',
        fields: [
          '3D NAND & Flash Systems',
          'Memory Hierarchy Architecture',
          'Semiconductor Device Physics',
          'Firmware & Validation'
        ],
        layoutTable: {
          title: 'HBF Physical Flash Hierarchy & Read/Program/Erase Granularity',
          columns: ['Geometry Level', 'Typical Scale', 'Allowed Operation', 'HBF v0.7.0 Architectural Implication'],
          rows: [
            ['NAND Die (LUN)', '8 or 16 Dies / Stack', 'Independent CE / Interleave', 'Hides `tR` sense latency by overlapping dies on one channel'],
            ['Plane (Sub-Array)', '4 – 8 Planes / Die', 'Parallel Multi-Plane Sense', 'Dedicated CBA sense amps + latches multiply per-die throughput'],
            ['Physical Block', '~256 – 1,024 Wordlines', 'Bulk Erase (`tBERS` ~3–5 ms)', 'Smallest erasable unit; tracked by `MAXPEC`/`AVGPEC` wear & read counters'],
            ['4 KiB Read Page', '4,096 B + LDPC Parity', 'Atomic Read (`tR` ~20–40 us)', 'Matches AI tensor tiles & KV blocks without 16 KiB read amplification'],
            ['Page / Cache Latches', 'Dual-Buffer CBA SRAM', 'Pipelined Sense + TSV Out', 'Overlaps array sensing with TSV burst transfer to Logic Base Die'],
            ['Zone / Superblock', 'Striped Across Planes', 'Structured Append Writes', 'Aligns host Write Assembly Buffers to sequential flash program order']
          ]
        },
        submodules: [
          { name: '3D Vertical Charge-Trap Cell Strings', role: 'Stores multi-bit TLC/QLC flash data across >200 stacked wordline layers', color: '#D97706' },
          { name: 'Independent Multi-Plane Array Partitions', role: 'Allows concurrent 4 KiB page sensing across 4–8 planes per die', color: '#EA580C' },
          { name: 'CBA Sense Amps & Dual Cache Latches', role: 'Pipelines next-page sensing while streaming current page down TSVs', color: '#0D9488' },
          { name: '4 KiB Page & ECC Parity Framing', role: 'Extracts exact 4 KiB payload plus LDPC parity bits with low read amp', color: '#2563EB' },
          { name: 'Block Read-Disturb & Erase Tracker', role: 'Monitors per-block read hits and P/E cycles to guard data retention', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'hbf-04', relation: '16-Channel Striping Above Physical Dies & Planes' },
          { targetId: 'hbf-07', relation: 'Per-Block ECC Decoding, Wear & Zone Remapping' },
          { targetId: 'hbf-02', relation: 'CBA Bonding & TSV Stack Packaging' }
        ]
      },

      {
        id: 'hbf-06',
        spec: 'hbf',
        number: 'H06',
        category: 'commands',
        acronym: 'AXI / WAB',
        title: 'AXI-over-UCIe Memory-Mapped Read Protocol & Structured Write Assembly Buffers',
        subtitle: 'Non-coherent out-of-order AXI read transactions for zero-copy tensor loads paired with Base-Die Write Assembly Buffers enforcing flash-safe sequential programming.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 3 (AXI & Write Management)',
        imagePath: 'assets/images/hbf-06-axi-writebuf.png',
        accentColor: '#0D9488',
        aliases: [
          'AXI', 'AXI-over-UCIe', 'AR', 'R', 'AW', 'W', 'B', 'AXI Ready',
          'WAB', 'Write Assembly Buffer', 'Structured Write', 'Out-of-Order',
          'Transaction ID', 'TMA', 'MMIO', 'Write Amplification'
        ],
        specs: [
          { label: 'Host Bus Protocol', value: 'Non-Coherent AXI / UCIe' },
          { label: 'Read Completion', value: 'Out-of-Order via AXI RID' },
          { label: 'Write Coalescing', value: 'Base Die Write Assembly' },
          { label: 'Backpressure Signal', value: 'AXI ARREADY / AWREADY' }
        ],
        principle: 'Unlike NVMe’s host-DRAM command queues and software interrupt drivers, `OCP HBF v0.7.0 Module 3` exposes a direct, non-coherent `AXI-over-UCIe` memory-mapped protocol so GPU/xPU DMA engines (such as Tensor Memory Accelerators) fetch 4 KiB model-weight pages directly over split `AR`/`R` (Read Address / Read Data) channels. Because different NAND dies and planes complete at variable latencies (due to busy planes, ECC retries, or background refresh), HBF uses `AXI Transaction IDs` (`ARID`/`RID`) to return read bursts completely out-of-order, attaching standardized command/ECC status metadata (`0x0` OK, `0x4` UECC, `0x5` CECC, `0x9` Thermal Halt). On the write path (`AW`/`W`/`B`), raw random byte-level overwrites would destroy NAND endurance and performance; therefore, HBF defines `Structured Write Management` anchored by SRAM `Write Assembly Buffers` (`WABs`) inside the Logic Base Die. Host writes accumulate inside page/stripe-aligned `WABs`, coalesce fragmented AXI bursts into full 4 KiB/multi-plane flash program units, and commit sequentially into pre-erased flash zones while applying `AWREADY` flow control whenever buffers fill or thermal throttling engages.',
        example: 'An accelerator TMA issues 64 asynchronous `AXI AR` read requests (`ARID 0x00–0x3F`, each `4 KiB` = 64 beats x 64B) into HBF Channel 2 across 8 dies. Request `ARID=0x07` hits an idle die and returns on the `R` channel in 21 us (`Status 0x0`), overtaking `ARID=0x00` which waited 14 us behind a soft-decision LDPC retry and completes at 38 us (`Status 0x5` CECC). Meanwhile, KV-cache eviction writes stream 256-byte bursts on `AW`/`W` into `WAB #1`; once 16 KiB (4 x 4 KiB aligned pages) assemble cleanly, the Base Die flushes a single multi-plane `tPROG` (~400 us) into open Zone 12 without halting concurrent weight reads on other dies.',
        fields: [
          'Storage Protocol Engineering',
          'High-Speed Interconnects',
          'VLSI & Base Die Design',
          'AI Systems Infrastructure'
        ],
        layoutTable: {
          title: 'AXI-over-UCIe Channel Transactions & Write Assembly Buffer Pipeline',
          columns: ['AXI / WAB Path', 'Signal / Mechanism', 'Granularity / ID', 'OCP HBF v0.7.0 Protocol Rule'],
          rows: [
            ['Read Address (`AR`)', '`ARADDR`, `ARID`, `ARLEN`', '4 KiB Page Aligned', 'Non-blocking read issue; `ARREADY` deasserts under congestion/CATTRIP'],
            ['Read Data (`R`)', '`RDATA`, `RID`, `RRESP` + Status', 'Out-of-Order Bursts', 'Returns data per `RID` with ECC/thermal status (`0x0`, `0x4`, `0x5`, `0x9`)'],
            ['Write Address (`AW`)', '`AWADDR`, `AWID`, `AWLEN`', 'Zone-Sequential', 'Targets open append-only zones; forbids arbitrary random overwrite'],
            ['Write Assembly (`WAB`)', 'Base Die SRAM Staging', '4 KiB -> Super-Page', 'Coalesces AXI `W` beats into full flash program units before `tPROG`'],
            ['Write Response (`B`)', '`BID`, `BRESP`', 'Buffered / Committed', 'Acknowledges write acceptance or reports zone/thermal error (`0x9`)'],
            ['MMIO CSR Aperture', 'AXI Config Reads/Writes', '32-bit Aligned CSRs', 'Accesses `MAXPEC`/`AVGPEC`, Zone Remap (`0x08`), and REDCAP (`0x14C`)']
          ]
        },
        submodules: [
          { name: 'AXI Read Request Queue (AR Channel)', role: 'Ingests deep out-of-order 4 KiB page read requests per channel', color: '#0D9488' },
          { name: 'Out-of-Order Reorder & R-Channel Arbiter', role: 'Streams ECC-verified 4 KiB read bursts back tagged by AXI RID', color: '#2563EB' },
          { name: 'Write Assembly Buffer (WAB) SRAM Pool', role: 'Collects and aligns AXI W-channel beats into flash-page program stripes', color: '#D97706' },
          { name: 'Read-Priority Flash Arbiter', role: 'Preempts/schedules background WAB flushes to protect AI read tail latency', color: '#7C3AED' },
          { name: 'AXI Ready Flow-Control & Status Injector', role: 'Deasserts ARREADY/AWREADY on saturation or thermal CATTRIP (`0x9`)', color: '#DC2626' }
        ],
        connections: [
          { targetId: 'hbf-04', relation: '16 Independent Host Channels Running AXI' },
          { targetId: 'hbf-07', relation: 'ECC Status Codes (0x4/0x5) & MMIO Telemetry' },
          { targetId: 'hbf-08', relation: 'Thermal AXI Ready Deassertion & CATTRIP (0x9)' }
        ]
      },

      {
        id: 'hbf-07',
        spec: 'hbf',
        number: 'H07',
        category: 'layouts',
        acronym: 'ECC / REDCAP',
        title: 'ECC Status Codes (0x4/0x5), Zone Remapping (0x08), Wear Counters & MMIO 0x14C REDCAP',
        subtitle: 'Hardware-assisted NAND reliability exposed directly to AI hosts via per-command ECC statuses, P/E telemetry registers, zone remapping, and a 1024-bit REDCAP failure bitmap.',
        specSection: 'OCP HBF Spec v0.7.0 · Base Die Reliability & MMIO',
        imagePath: 'assets/images/hbf-07-ecc-redcap.png',
        accentColor: '#D97706',
        aliases: [
          'ECC', 'UECC', 'CECC', '0x4', '0x5', '0x08', '0x0A', '0x14C',
          'REDCAP', 'Zone Remapping', 'MAXPEC', 'AVGPEC', 'Wear Counter',
          'MMIO', 'Failure Bitmap', '1024-bit', 'LDPC', 'Read Counter'
        ],
        specs: [
          { label: 'ECC Status Codes', value: '0x4 UECC · 0x5 CECC' },
          { label: 'Zone Remapping', value: 'Feature / Cmd Code 0x08' },
          { label: 'REDCAP Failure Map', value: '1024-bit @ MMIO 0x14C' },
          { label: 'Wear Telemetry', value: 'MAXPEC & AVGPEC CSRs' }
        ],
        principle: 'Because HBF strips away a heavy SSD-style FTL to keep Base Die silicon compact and latency deterministic, `OCP HBF v0.7.0` defines a transparent hardware-software reliability contract via inline status codes and Base Die `MMIO` telemetry registers. Every page read passes through the Base Die `LDPC ECC` engine and returns explicit command status codes: `0x0` for clean read, `0x5` (`CECC` — Correctable ECC event above warning threshold, logged alongside per-block read counters to flag read-disturb or retention drift), and `0x4` (`UECC` — Uncorrectable ECC error). To isolate worn or failing NAND blocks without taking the entire 512 GiB stack offline, the Base Die exposes `MAXPEC` (maximum rated/observed Program-Erase cycles) and `AVGPEC` (dynamic average P/E wear across blocks), supports host-coordinated `Zone Remapping` (`0x08`) to swap degraded zones onto spare blocks, and publishes the `REDCAP` (`0x0A`, Redundancy Capability) `1024-bit failure bitmap` at `MMIO offset 0x14C` so fleet orchestrators can map around permanently retired regions.',
        example: 'During a 72-hour continuous LLM inference run, read traffic to a popular system-prompt embedding block trips a `CECC` warning (`Status 0x5`) on Channel 6. The host runtime reads Base Die MMIO counters showing `AVGPEC = 412`, `MAXPEC = 1,280`, and a high per-block read counter on Zone 19, then triggers a proactive `Zone Remapping (0x08)` copy-and-swap into a healthy spare zone before `UECC (0x4)` occurs. If a block permanently fails erase verification, the Base Die sets its corresponding bit inside the 1024-bit `REDCAP (0x0A)` bitmap at `MMIO 0x14C` (128 bytes: `0x14C–0x1CB`), notifying the cluster scheduler of reduced spare capacity.',
        fields: [
          '3D NAND & Flash Systems',
          'Firmware & Validation',
          'VLSI & Base Die Design',
          'Reliability & RAS Engineering'
        ],
        layoutTable: {
          title: 'OCP HBF v0.7.0 Reliability Status Codes, Management Ops & MMIO Map',
          columns: ['Code / Offset', 'Register / Status', 'Width / Type', 'OCP HBF v0.7.0 Specification Semantics'],
          rows: [
            ['Status `0x4`', '`UECC` (Uncorrectable ECC)', 'Command Status', 'LDPC decode failed; read payload corrupted; host triggers recovery/remap'],
            ['Status `0x5`', '`CECC` (Correctable ECC)', 'Command Status', 'Data corrected by ECC above threshold; increments per-block read/ECC counters'],
            ['Op / Feature `0x08`', '`Zone Remapping`', 'Management Op', 'Relocates degraded physical zone onto spare pool without full-stack outage'],
            ['Status `0x9`', '`Thermal Halt / Reject`', 'Command Status', 'Returned when commands are rejected/flushed during `STT`/`CATTRIP` halt'],
            ['Feature `0x0A`', '`REDCAP` Capability', 'Reliability Feature', 'Redundancy capability & permanent bad-region tracking framework'],
            ['MMIO `0x14C`', '`REDCAP Failure Bitmap`', '1024-bit (128 B)', 'Bit-mapped defect & failure mask (`0x14C–0x1CB`) polled by host RAS stack'],
            ['MMIO Wear CSRs', '`MAXPEC` & `AVGPEC`', '32-bit Telemetry', 'Reports maximum & dynamic average Program/Erase cycles for endurance tracking']
          ]
        },
        submodules: [
          { name: 'Base Die LDPC ECC Decoder Pipeline', role: 'Corrects raw NAND bit flips and emits Status 0x4 (UECC) / 0x5 (CECC)', color: '#D97706' },
          { name: 'Per-Block Read & P/E Wear Counter Bank', role: 'Maintains read-disturb counters alongside MAXPEC and AVGPEC CSRs', color: '#0D9488' },
          { name: 'Zone Remapping Table (Op 0x08)', role: 'Dynamically redirects degraded logical zones to reserved spare blocks', color: '#2563EB' },
          { name: 'MMIO 0x14C REDCAP 1024-Bit Bitmap', role: 'Exposes persistent failure mask (`0x0A`) to host RAS and orchestration', color: '#DC2626' },
          { name: 'Host RAS & Scrubbing Telemetry Interface', role: 'Polls MMIO registers over UCIe to schedule background zone refresh', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'hbf-06', relation: 'Inline AXI R-Channel Status & MMIO Access' },
          { targetId: 'hbf-05', relation: 'Physical Block Wear & Read-Disturb Origins' },
          { targetId: 'hbf-08', relation: 'Thermal Halt Status (0x9) & Retention Coupling' }
        ]
      },

      {
        id: 'hbf-08',
        spec: 'hbf',
        number: 'H08',
        category: 'principles',
        acronym: 'THERMAL / AI',
        title: 'Thermal Protection Ladder (LTT / STT / CATTRIP) & AI Serving Data Placement',
        subtitle: 'Four-stage co-packaged thermal throttling protecting 3D NAND retention beside high-TDP GPUs alongside tensor-aware HBM/HBF placement policies.',
        specSection: 'OCP HBF Spec v0.7.0 · Module 3 (Thermal & AI Serving)',
        imagePath: 'assets/images/hbf-08-thermal-ai.png',
        accentColor: '#0D9488',
        aliases: [
          'Thermal Ladder', 'RTT', 'LTT', 'STT', 'CATTRIP', '0x9',
          'AXI Ready', 'Thermal Throttling', 'Data Retention', 'Junction Temp',
          'AI Serving', 'vLLM', 'MoE', 'KV Cache', 'HBFSim', 'Data Placement'
        ],
        specs: [
          { label: 'Thermal Ladder', value: '4 Stages (RTT/LTT/STT/Trip)' },
          { label: 'Critical Pin Signal', value: 'Hardware CATTRIP Assert' },
          { label: 'Link Backpressure', value: 'AXI Ready Deassert + 0x9' },
          { label: 'Optimal AI Split', value: 'Weights→HBF · Hot KV→HBM' }
        ],
        principle: 'Co-packaging a 16-Hi 3D NAND cube millimeters from a 1,000W+ AI accelerator creates an acute thermal coupling challenge: elevated junction temperatures exponentially accelerate NAND charge-trap leakage (degrading retention and spiking `CECC`/`UECC` rates). `OCP HBF v0.7.0 Module 3` mandates a deterministic `4-Stage Thermal Protection Ladder` driven by on-die Base Die and NAND thermal diodes: `Stage 1 (RTT)` normal full-speed operation within recommended temperature; `Stage 2 (LTT — Light Throttling Temperature)` pacing read/write issue rates to shed power without stalling inference; `Stage 3 (STT — Severe Throttling Temperature)` aggressively throttling channel concurrency and flushing active writes; and `Stage 4 (CATTRIP)` asserting the hardware `CATTRIP` alarm pin, deasserting `AXI Ready` (`ARREADY`/`AWREADY = 0`) to apply immediate link backpressure, and returning command status error `0x9` until safe temperatures return. To keep HBF inside `RTT`/`LTT` during production AI serving (e.g., vLLM / MoE inference), software places immutable, read-mostly `Model Weights`, cold `MoE Experts`, and long-context `KV Prefixes` in HBF while pinning high-write-rate `Active Decode KV Tokens`, `Activations`, and `Micro-Batch Buffers` in volatile HBM.',
        example: 'During a sustained 128K-context batch-64 inference burst, thermal crosstalk from the adjacent GPU pushes HBF Stack 1 from 72 C (`RTT`) to 82 C (`LTT`), where the Base Die trims issue concurrency by 25% (`1.6 TB/s -> 1.2 TB/s`) so token generation stays smooth. If liquid-cooling flow drops and junction temperature hits 92 C (`STT`), severe pacing engages and WAB flushes pause; at 98 C (`CATTRIP`), the `CATTRIP` pin drives high, `AXI Ready` deasserts, rejected commands return `Status 0x9`, and the host inference scheduler live-migrates decoding requests to peer accelerator sockets to preserve NAND retention.',
        fields: [
          'AI Systems Infrastructure',
          'Thermal & Packaging Engineering',
          '3D NAND & Flash Systems',
          'Memory Hierarchy Architecture'
        ],
        layoutTable: {
          title: 'OCP HBF v0.7.0 4-Stage Thermal Ladder & AI Serving Placement Policy',
          columns: ['Thermal Stage / Tier', 'Trigger / Workload', 'Hardware Action', 'System & Retention Impact'],
          rows: [
            ['Stage 1: `RTT`', 'Recommended Operating Temp', 'Full 16-ch AXI & WAB concurrency', 'Peak 0.4–3.07 TB/s bandwidth; nominal NAND retention'],
            ['Stage 2: `LTT`', 'Light Throttling Temp', 'Base Die paces flash issue rate', 'Gradual power shed; preserves deterministic inference SLO'],
            ['Stage 3: `STT`', 'Severe Throttling Temp', 'Aggressive throttle + pause WAB writes', 'Protects 3D NAND charge-trap cells from thermal leakage'],
            ['Stage 4: `CATTRIP`', 'Critical Thermal Threshold', 'Assert `CATTRIP` pin + `AXI Ready=0`', 'Immediate link halt; rejected ops return `Status 0x9`'],
            ['HBF Placement Target', 'LLM Weights & MoE Experts', 'Read-dominant 4 KiB striped loads', 'Maximizes TB/s read BW with near-zero P/E wear'],
            ['HBM Placement Target', 'Hot KV Tokens & Activations', 'Volatile sub-100 ns read/write', 'Absorbs high write churn that would heat/wear HBF']
          ]
        },
        submodules: [
          { name: 'Base Die & NAND Thermal Diode Array', role: 'Continuously samples stack junction temperatures across vertical dies', color: '#DC2626' },
          { name: '4-Stage Thermal FSM (RTT / LTT / STT / Trip)', role: 'Modulates channel pacing and WAB flush gating along thermal ladder', color: '#D97706' },
          { name: 'CATTRIP Hardware Pin & AXI Backpressure', role: 'Drives CATTRIP alert high, drops AXI Ready, and emits Status 0x9', color: '#B91C1C' },
          { name: 'AI Serving Tier Orchestrator (Weights / KV)', role: 'Splits static weights/warm KV onto HBF and hot decode state onto HBM', color: '#0D9488' },
          { name: 'Retention & Refresh Telemetry Loop', role: 'Couples temperature history with CECC/read-count scrubbing schedules', color: '#2563EB' }
        ],
        connections: [
          { targetId: 'hbf-07', relation: 'Thermal Halt Status (0x9) & Retention ECC Impact' },
          { targetId: 'hbf-01', relation: 'HBM + HBF Heterogeneous AI Memory Tiering' },
          { targetId: 'nvme-07', relation: 'Parallel: AI Tier Placement vs NVMe FDP Placement' }
        ]
      }
    ]
  };
})();
