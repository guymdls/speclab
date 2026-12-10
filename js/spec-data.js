/* =====================================================================
   SpecLab — Industry Specification 3D Explorer Dataset
   Classic browser script (no ES module exports; file:// & HTTPS safe).
   Attaches window.SPEC_DATA covering:
     - NVM Express Base Specification Revision 2.4 (July 31, 2026) — 8 Plates
     - OCP High Bandwidth Flash (HBF) Architecture Spec v0.7.0 (Aug 2026) — 8 Plates
     - OCP Datacenter NVMe® SSD Specification Version 2.7 (Jan 2026) — 8 Plates
   ===================================================================== */
(function () {
  'use strict';

  window.SPEC_DATA = {
    meta: {
      brand: 'SpecLab',
      tagline: 'Interactive 3D Industry Specification Explorer — NVMe Base Rev. 2.4, OCP HBF v0.7.0 & OCP Datacenter NVMe SSD v2.7',
      edition: '2026 Specification Reference · 25 3D Plates',
      totalPlates: 25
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
      },
      {
        id: 'ocp',
        shortName: 'OCP DSSD · v2.7',
        name: 'OCP Datacenter NVMe® SSD Specification',
        version: 'Version 2.7',
        ratified: 'Jan 2026 (v2.7 Final)',
        organization: 'OCP Storage · Meta, Microsoft, HPE, Dell, Google',
        color: '#059669',
        softBg: '#ECFDF5',
        badgePrefix: 'O',
        summary: '253-page hyperscale datacenter SSD overlay atop NVMe 2.2+ standardizing EDSFF/E2 form factors, C0h–CAh log pages, Active/Static Latency Monitor, Telemetry DA1/DA2 with 16 Event FIFOs, C0h–CBh Features, PLP/FDP/DIX/DIF, NVMe-MI OOB management, and SPDM/TCG Zero-Trust Security.',
        sourceRef: 'OCP Datacenter NVMe® SSD Specification Version 2.7 (01082026 · 253 pp · Hyperscale SSD Extensions & Compliance)',
        categories: [
          { id: 'all', label: 'All OCP DSSD (8)' },
          { id: 'principles', label: 'Principles & Profiles' },
          { id: 'layouts', label: 'Log Pages & Telemetry' },
          { id: 'commands', label: 'Features & Latency' },
          { id: 'topologies', label: 'Power, OOB & Security' }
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
      },

      /* ===============================================================
         TRACK 3: OCP DATACENTER NVMe® SSD SPECIFICATION v2.7 (9 PLATES)
         =============================================================== */
      {
        id: 'ocp-00',
        spec: 'ocp',
        number: 'O01',
        category: 'principles',
        acronym: 'BIG PICTURE',
        title: 'OCP Datacenter NVMe SSD (DSSD) Architecture: End-to-End Hyperscale Fleet Contract',
        subtitle: 'How OCP DSSD v2.7 layers five unified operational planes atop Base NVMe 2.2+ so hyperscalers deploy multi-vendor drives at fleet scale with one software, telemetry, OOB, and security stack.',
        specSection: 'OCP DSSD Spec v2.7 · §1–§18 (Master Architecture)',
        imagePath: 'assets/images/ocp-00-architecture-overview.png',
        accentColor: '#059669',
        aliases: [
          'OCP DSSD', 'Big Picture', 'Overview', 'Fleet Architecture', 'Hyperscale Contract',
          'Meta', 'Microsoft', 'HPE', 'Dell', 'Google', 'NVMe 2.2', 'nvme-cli',
          'Observability', 'OOB', 'Zero-Trust', 'PLP', 'FDP', 'Telemetry', 'SPDM'
        ],
        specs: [
          { label: 'Core Mission', value: '1 Unified Multi-Vendor Fleet Spec' },
          { label: 'Spec Architecture', value: '5 Planes · §4–§18 (253 Pages)' },
          { label: 'Co-Authors', value: 'Meta · MS · HPE · Dell · Google' },
          { label: 'Control Planes', value: 'In-Band PCIe + OOB NVMe-MI' }
        ],
        principle: 'Base `NVM Express` intentionally leaves dozens of critical datacenter behaviors optional or vendor-unique — debug log schemas, latency histograms, fault injection, out-of-band telemetry, thermal ceilings, and cryptographic attestation. At hyperscale (millions of drives across 4–6 SSD vendors), vendor-unique tooling breaks fleet automation. The `OCP Datacenter NVMe SSD (DSSD) Specification v2.7` solves this by defining a single end-to-end hyperscale fleet contract layered atop `NVMe Base 2.2+`. Every OCP-compliant drive presents five harmonized architectural planes: (1) an In-Band Host & Profile Plane (`§4`, `§13`, `§18`) enforcing `≥ 1,023` queue pairs, `QD ≥ 1,024`, unambiguous `DSSD UUID` arbitration (`CNS 17h`), and `Setting A/B` factory profiles operated via upstream Linux `nvme-cli`; (2) a Unified Observability & Fault-Recovery Plane (`§4.8–§4.9`, `§4.15`) replacing proprietary vendor diagnostics with standardized `LID C0h–CAh` logs, `Latency Monitor (C3h/C5h)`, `Telemetry DA1/DA2` with `16 Event FIFOs`, and deterministic `Event Injection (C0h)` + `Panic Recovery (C1h)`; (3) a Physical Reliability, Power & Media Plane (`§6–§10`) governing EDSFF/E2/U.2 form factors, `≤ 5 W` idle power, capacitor `PLP (C2h/C6h)`, `77 °C/85 °C` thermal guards, `UBER < 10^-18`, and `OCP FDP / DIF / DIX`; (4) a host-independent Out-of-Band Management Plane (`§11`, `§4.4.4`) linking the `OCP DC-SCM BMC` to the SSD via `NVMe-MI 2.0+` over `SMBus/I2C/I3C + MCTP`, `Appendix A` Basic Mgmt, and `IPMI FRU VPD`; and (5) a Zero-Trust Security Foundation (`§12`) uniting `DICE Hardware RoT`, dual classical+PQC (`ML-DSA-87`) `Secure Boot`, `DMTF SPDM 1.4+` attestation, `AES-256-XTS`, `TCG Opal 2.02 (C7h)`, and verified `Sanitize` purge.',
        example: 'When a hyperscale datacenter deploys 100,000 mixed-vendor PCIe Gen5 `E1.S` and `E3.S` drives from four different NAND manufacturers, the same fleet automation stack provisions every drive identically: during rack bring-up, the `OCP DC-SCM BMC` attests firmware over out-of-band `I3C/SMBus + SPDM 1.4+` (`O08–O09`) and inventories `IPMI FRU VPD` even before host power-on; at OS boot, Linux `nvme-cli ocp` validates `CNS 17h` UUID `C194D55B…BE6F` and enables `Latency Monitor (FID C5h)` (`O04`); in production, fleet collectors ingest vendor-neutral `LID C0h` SMART Extended (`O03`) and `DA1/DA2` Telemetry (`O05`) across all four vendors with one parser, while qualification labs validate panic-recovery workflows deterministically using `Event Injection (FID C0h)` (`O06`).',
        fields: [
          'Hyperscale Storage Architecture',
          'Enterprise NVMe Systems',
          'Fleet Observability & OOB',
          'Zero-Trust Hardware Security'
        ],
        layoutTable: {
          title: 'OCP Datacenter NVMe SSD v2.7 — Complete 5-Plane Specification Map (§4–§18)',
          columns: ['Architectural Plane', 'Spec Sections & Plates', 'Key Mechanisms & Standards', 'Hyperscale Problem Solved'],
          rows: [
            ['`Plane 1` · Host & Profiles', '`§4.1–4.7, §10, §13, §18` (`O02`)', '`NVMe 2.2+`, `UUID 17h`, `EDSFF/E2`, `DP-CFG A/B`, `nvme-cli`', 'Eliminates custom firmware SKUs & vendor-specific OS drivers'],
            ['`Plane 2` · Vendor-Neutral Logs', '`§4.8.4–4.8.15` (`O03`)', '`LID C0h` SMART Ext (512B), `C1h`, `C4h–C7h`, `C9h`, `CAh`', 'Uniform health, wear, bad-block & PCIe error schema across vendors'],
            ['`Plane 3` · QoS & Diagnostics', '`§4.8.8–4.9, §4.15, §22` (`O04–O06`)', '`Latency Mon (C3h/C5h)`, `Telemetry DA1/DA2` (16 FIFOs), `FID C0h–CBh`', 'Pinpoints tail-latency outliers & automates root-cause capture'],
            ['`Plane 4` · Reliability & Media', '`§6–§9` (`O07`)', 'Cap `PLP (C2h/C6h)`, `77/85 °C` Thermal, `UBER <10^-18`, `FDP/DIF/DIX`', 'Prevents silent corruption, power-fail loss & multi-tenant WAF'],
            ['`Plane 5` · OOB Management', '`§11, §4.4.4` (`O08`)', '`NVMe-MI 2.0+` (`MCTP/SMBus/I3C/VDM`), App A Basic Mgmt, `VPD`', 'Monitors & heals drives via BMC even when host OS or PCIe hangs'],
            ['`Foundation` · Zero-Trust Sec', '`§12, §4.8.2, §4.8.14` (`O09`)', '`DICE RoT`, Dual PQC `Secure Boot`, `SPDM 1.4+`, `AES-256`, `Opal 2.02`', 'Proves hardware identity & firmware integrity before trusting data']
          ]
        },
        submodules: [
          { name: 'In-Band Compliance & Profile Contract (§4, §10, §13)', role: 'Unifies NVMe 2.2+ queue minimums, EDSFF/E2 form factors, and A/B factory profiles across vendors', color: '#2563EB' },
          { name: 'Unified Observability & Telemetry Engine (§4.8–§4.9)', role: 'Standardizes C0h–CAh log pages, Latency Monitor buckets, DA1/DA2 stats, and 16 Event FIFOs', color: '#0D9488' },
          { name: 'Validation Injection & Recovery Plane (§4.8.7, §4.15)', role: 'Provides deterministic FID C0h fault injection, C1h panic reset escalation, and v2.7 CAh/CBh controls', color: '#DC2626' },
          { name: 'Physical Reliability, PLP & FDP Media (§6–§9)', role: 'Enforces hold-up capacitor PLP, 77/85°C thermal protection, UBER <10^-18, and FDP/DIF/DIX isolation', color: '#D97706' },
          { name: 'OOB NVMe-MI & Zero-Trust Security Core (§11–§12)', role: 'Pairs host-isolated BMC SMBus/I3C management with DICE RoT, PQC Secure Boot, SPDM 1.4+ & TCG Opal', color: '#059669' }
        ],
        connections: [
          { targetId: 'ocp-01', relation: 'Dive into Plane 1: EDSFF/E2 Form Factors & Profiles (O02)' },
          { targetId: 'ocp-02', relation: 'Dive into Plane 2: Log Page Map C0h–CAh & SMART Ext (O03)' },
          { targetId: 'ocp-07', relation: 'Dive into Plane 5: Out-of-Band NVMe-MI, BMC & VPD (O08)' }
        ]
      },

      {
        id: 'ocp-01',
        spec: 'ocp',
        number: 'O02',
        category: 'principles',
        acronym: 'FORM FACTORS',
        title: 'OCP DSSD Compliance Stack, EDSFF Form Factors (E1.S / E1.L / E3 / E2 / U.2 / M.2) & Device Profiles',
        subtitle: 'Hyperscale NVMe 2.2+ controller contract, DSSD UUID arbitration, six datacenter mechanical/thermal form factors including v2.7 E2, and A/B factory profiles.',
        specSection: 'OCP DSSD Spec v2.7 · §4.1–4.4, §10, §13',
        imagePath: 'assets/images/ocp-01-formfactors.png',
        accentColor: '#059669',
        aliases: [
          'OCP DSSD', 'v2.7', 'EDSFF', 'E1.S', 'E1.L', 'E3', 'E2', 'SFF-TA-1042',
          'U.2', 'U.3', 'SFF-8639', 'M.2', 'UUID', 'CNS 17h', 'NVMe-CFG-5',
          'NVMe-CFG-6', 'Device Profiles', 'DP-CFG', 'PWR-6', 'SRIS', 'Cold Plate'
        ],
        specs: [
          { label: 'Base NVMe Floor', value: 'Base 2.2 · NVM 1.1 · PCIe 1.2' },
          { label: 'Queue Contract', value: '≥ 1,023 Pairs · QD ≥ 1,024' },
          { label: 'DSSD UUID (17h)', value: 'C194D55B-…-8F56BE6F' },
          { label: 'Form Factors (§10)', value: 'M.2 · E1.S/L · E3 · E2 · U.2/3' }
        ],
        principle: 'The `OCP Datacenter NVMe SSD Specification v2.7` (co-authored by Meta, Microsoft, HPE, Dell Technologies, and Google) layers a strict hyperscale compliance contract atop `NVMe Base 2.2+`, `NVM Command Set 1.1+`, `PCIe Transport 1.2+` (`NVMe-1`), and `PCIe Base 5.0+` (`GFF-1`, or `6.2+` for Gen6 E3 via `FFE3-6`). To prevent collisions among vendor-specific opcodes, §4.4.3 mandates `Identify UUID List (CNS 17h)` carrying the big-endian DSSD UUID `C194D55B-E094-4794-A21D-29998F56BE6F` (`UUID-1`, Identifier Association `00b`) so `Get Log Page`, `Set/Get Features`, and Persistent Event Log entries bind unambiguously to OCP semantics (`UUID-2..6`). Controller minimums enforce `QD ≥ 1,024` per SQ (`NVMe-CFG-5`), `≥ 1,023` I/O queue pairs (`NVMe-CFG-6`), `MDTS ≥ 256 KiB` (`NVMe-CFG-2`), `CAP.DSTRD = 0h` (`NVMe-CFG-9`) on a 4,096B boundary, `64B SQE` / `16B CQE`, zero Host Memory Buffer (`NVMe-CFG-19`), and `CAP.CRMS.CRIMS = 0b` (`NVMe-CFG-20`). Section 10 standardizes six form factors (`M.2`, `E1.S`, `E1.L`, `E3`, new v2.7 `E2` per `SFF-TA-1042` with block/plane/die fault protection, and `SFF-8639 U.2/U.3`), universal `≤ 5 W` EU Lot 9 idle power (`PWR-6`), and `1 s` MAP / `100 us` peak power envelopes (`PCM-1..3`), while §13 (`DP-CFG-1..13`) lets hyperscalers order firmware-configured `Setting A` vs `Setting B` device profiles without spawning custom SKUs.',
        example: 'When a Linux host enumerates a new v2.7 `E2` (`SFF-TA-1042`) PCIe Gen5 x4 SSD with a `1C` connector and secondary cold-plate mount (`FFE2-15`), it issues `Identify (CNS 17h)` and matches `C194D55B-E094-4794-A21D-29998F56BE6F` at `UUID Index 1`. Reading `CAP` confirms `DSTRD = 0h`, `MQES ≥ 1023`, and `NPS` descriptors bounded by `PCI-SIG Slot Power Limit` (`PWR-7`), while `DP-CFG` Setting A ships factory-formatted at `4,096B` LBAs (`DP-CFG-1`), `16` namespaces (`DP-CFG-2`), `≤ 1 s` Identify-ready / `≤ 10 s` I/O-ready (`DP-CFG-8/9`), in-band `Lockdown` enabled (`DP-CFG-11`), and `Max PCIe Interface Config (FID CBh)` enabled (`DP-CFG-13`).',
        fields: [
          'Hyperscale Storage Engineering',
          'NVMe Architecture',
          'Mechanical & Thermal Design',
          'Hardware Compliance & Validation'
        ],
        layoutTable: {
          title: 'OCP DSSD v2.7 Form Factor Matrix (§10) & Factory Device Profiles (§13 DP-CFG)',
          columns: ['Form Factor / Profile', 'Governing Standard', 'Interface & Power Envelope', 'Verified OCP v2.7 Requirements'],
          rows: [
            ['`M.2` (§10.4)', 'PCIe M.2 Rev 4.2+ (`22x80/110`)', '`≥ Gen4 x4` · `≤ 8.25 W` MAP', 'M-key; `1.5 mm` bot / `3.2 mm` top; block+plane protection; touch `≤ 80 °C` (`FFM2-15`)'],
            ['`E1.S` (§10.5)', '`SFF-TA-1006` (`9.5/15/25 mm`)', '`≥ Gen4 x4` · `1C` · Air + Cold Plate', '`PWRDIS` + amber/green LEDs; v2.7 `FFE1S-16` 9.5 mm secondary cold plate; `≤ 80 °C`'],
            ['`E1.L` (§10.6)', '`SFF-TA-1007` (`9.5/18 mm`)', '`≥ Gen4 x4` · `1C` · SMBus 3.2', 'Block+plane protection; `PWRDIS`; `3.3 V` SMBus (`SFF-TA-1009` 4.1+); touch `≤ 80 °C`'],
            ['`E3` (§10.7)', '`SFF-TA-1008` / `SFF-TA-1009`', '`PCIe 5.0+` (Gen6 `PCIe 6.2+`)', 'Mandatory `SRIS` switching on power cycle / `PERST#` (`FFE3-3`); host-activity LED (`FFE3-5`)'],
            ['`E2` (v2.7 §10.9)', '`SFF-TA-1042` (New in v2.7)', '`≥ Gen5 x4` · `1C` · Air + Cold Plate', 'Block + plane + die-level fault protection (`FFE2-5..7`); secondary cold plate (`FFE2-15`)'],
            ['`U.2 / U.3` (§10.8)', '`SFF-TA-1001` 1.1+ / `SFF-8639` 4.0+', '`SRIS` + Common Clock Switch', 'Pin 11 active-low (`<0.3 V`) 50 ms on/off host-activity LED (`FF8639-3/4`)'],
            ['`DP-CFG-1..13` (§13)', 'Factory Setting `A` vs `B`', '`≤ 5 W` Idle (`PWR-6`) · `PCM-1..3`', 'Selects `4K`/`512B`, `16`/`16/TB` NS, `1`/`3 mo` ret, Basic Mgmt, `10s`/`60s` Ready, `Lockdown`, `CBh`']
          ]
        },
        submodules: [
          { name: 'NVMe 2.2+ & PCIe 5.0/6.2 Compliance Core', role: 'Enforces ≥1,023 queue pairs, QD ≥1,024, MDTS ≥256 KiB, and CAP.DSTRD=0h', color: '#059669' },
          { name: 'DSSD UUID Resolver (CNS 17h)', role: 'Advertises C194D55B-E094-4794-A21D-29998F56BE6F for OCP Logs and Features', color: '#047857' },
          { name: 'EDSFF / E2 / U.2 / M.2 Mechanical Suite', role: 'Standardizes 1C/SFF-8639 connectors, SRIS, PWRDIS, LEDs, and cold-plate cooling', color: '#0284C7' },
          { name: 'MAP / Peak Power & EU Lot 9 Idle Governor', role: 'Bounds 1s MAP, 100us peak (1.3x–1.5x), Slot Power Limit, and ≤5W idle', color: '#D97706' },
          { name: 'Device Profile Configurator (DP-CFG-1..13)', role: 'Applies Setting A/B factory presets across sector size, NS count, Ready, and CBh', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'ocp-02', relation: 'OCP DSSD Log Page Map (C0h–CAh) & SMART Extended' },
          { targetId: 'ocp-05', relation: 'DSSD Features (C0h–CBh) incl. v2.7 CAh & CBh' },
          { targetId: 'nvme-03', relation: 'Base NVMe Queue Rings, Doorbell Stride & WRR' }
        ]
      },

      {
        id: 'ocp-02',
        spec: 'ocp',
        number: 'O03',
        category: 'layouts',
        acronym: 'LOG PAGES C0–C9',
        title: 'OCP DSSD Log Page Map (C0h–C9h) & SMART / Health Extended Log (LID C0h) Layout',
        subtitle: 'Complete vendor-specific DSSD log page registry and 512-byte little-endian SMART Extended binary layout with v2.7 media, power, and firmware fields.',
        specSection: 'OCP DSSD Spec v2.7 · §4.8.4–4.8.6, §4.8.10–4.8.15',
        imagePath: 'assets/images/ocp-02-logpages.png',
        accentColor: '#047857',
        aliases: [
          'LID C0h', 'SMART Extended', 'Log Page Map', 'C0h', 'C1h', 'C3h', 'C4h',
          'C5h', 'C6h', 'C7h', 'C9h', 'CAh', 'GUID', 'AFD514C9', 'WAF',
          'Bad NAND Blocks', 'XOR Recovery', 'Soft ECC', 'Capacitor Health', 'SMART-1'
        ],
        specs: [
          { label: 'DSSD Log Range', value: 'LID C0h–CAh (9 Active)' },
          { label: 'SMART Ext Size', value: '512 Bytes (Version 0006h)' },
          { label: 'C0h Log GUID', value: 'AFD514C9-…-2810AFC5' },
          { label: 'Counter Rules', value: 'LE · Persistent · Saturating' }
        ],
        principle: 'OCP DSSD v2.7 defines nine active vendor-specific log pages (`§4.8.4`, accessed with DSSD `UUID Index` or `0h`): `C0h` SMART / Health Information Extended (`512B`, Controller), `C1h` Error Recovery (`512B`, Subsystem), `C3h` Latency Monitor (`4,096B`, Controller), `C4h` Device Capabilities (`4,096B`, Subsystem, v`0002h` with 127 DSSD Power State Descriptors and v2.7 `DCLP-13` FIPS 140 status), `C5h` Unsupported Requirements (`4,096B`, up to `253` alphabetical 16B ASCII Requirement IDs), `C6h` Hardware Component (variable size listing ASIC, PMIC, DRAM, NAND, and PCB date/lot descriptors starting at byte `64`), `C7h` TCG Configuration (`512B`, v`0003h`), `C9h` Telemetry String (variable Dwords), and `CAh` Latency Monitor Debug Telemetry (`C2h` is obsolete, `C8h` reserved). Requirement `GLP-ACC-1` overrides NVMe Base rules so `C0h`, `C1h`, `C4h`, `C5h`, `C6h`, and `C7h` remain readable during `Format NVM` and `Sanitize`. All DSSD log fields are little-endian (`SLOG-3`), saturating (`SLOG-2`), power-cycle persistent (`SLOG-1`), non-blocking (`SLOG-6`), and refreshed at least every 10 minutes (`SLOG-7`). Anchoring fleet health monitoring, `LID C0h` (`Version 0006h`, GUID `AFD514C9-7C6F-4F9C-A4F2-BFEA2810AFC5`) exposes exact physical NAND write/read bytes for real-time WAF, retired user/system/in-use blocks, XOR/Soft-ECC/E2E counts, thermal throttle history, PCIe correctable errors, incomplete shutdowns, capacitor margin, and v2.7 power/die/firmware metadata.',
        example: 'A hyperscale fleet daemon polls `nvme ocp smart-add-log /dev/nvme0n1` (`Get Log Page LID=C0h, UUID Index=1`, 512 bytes) every 5 minutes without stalling active I/O (`SLOG-6`). Dividing `Bytes 015:000` (`Physical Media Units Written = 48.0 TiB`) by `LID 02h` Host Data Units Written (`32.0 TiB`) yields exact device `WAF = 1.50x`. Checking `Bytes 103:98` confirms `DSSD Spec 2.7.0.0` (`02h / 0007h / 0000h / 00h`), `Bytes 129:128` verifies `Capacitor Health = 114%`, `Byte 120` shows `% Free Blocks = 82%`, `Bytes 263:262` reads `18 W` Current Average Power (`SMART-47`), and `Bytes 511:496` validates GUID `AFD514C9-7C6F-4F9C-A4F2-BFEA2810AFC5` (`Version 0006h`).',
        fields: [
          'Hyperscale Storage Engineering',
          'Firmware & Validation',
          'Reliability & RAS Engineering',
          'NVMe Architecture'
        ],
        layoutTable: {
          title: 'Verified SMART / Health Extended Log Page (LID C0h · 512 Bytes · Ver 0006h)',
          columns: ['Byte Offset', 'Field Symbol & Req ID', 'Size / Format', 'OCP DSSD v2.7 Verified Specification Semantics'],
          rows: [
            ['`015:000` / `031:016`', '`Physical Media Written / Read` (`SMART-1/2`)', '16 B + 16 B LE', 'Total user+meta bytes written/read on NAND; directly computes device `WAF`'],
            ['`039:032` / `047:040`', '`Bad User / System NAND Blocks` (`SMART-3/4`)', '2 × (6B Raw + 2B Norm)', 'Retired block counts + remaining spare `%` (`64h`=100% factory; `SMART-52` `365:358` in-use dies)'],
            ['`055:048` .. `079:072`', '`XOR` / `UECC` / `Soft ECC` / `E2E` (`SMART-5..8`)', '4 × 8 B Saturating', 'NAND XOR invokes, uncorrectable reads, >L1 ECC recoveries, and internal DRAM/SRAM E2E counts'],
            ['`097:096` / `103:098`', '`Thermal Throttle` & `DSSD Ver` (`SMART-12/13`)', '2 B / 6 B', 'Byte `96` events, `97` status (`00h–03h`); Spec Version `02h` / `0007h` / `0000h` / `00h`'],
            ['`111:104` .. `129:128`', '`PCIe Corr` / `Inc Shut` / `%Free` / `Cap` (`14–19`)', '8B / 4B / 1B / 2B', 'Runtime PCIe corr errs, incomplete shutdowns, erased spare `%`, PLP hold-up margin `%`'],
            ['`135:134` .. `269:264`', '`Bad Die` / `SVN` / `FF` / `Power` (`SMART-22..48`)', 'Mixed LE Fields', 'Proactive die retire (`135:134`), FW `SVN` (`151:144`), Form Factor (`223`), Avg W & kWh (`269:262`)'],
            ['`495:494` / `511:496`', '`Log Version` & `Log Page GUID` (`SMART-27/28`)', '2 B + 16 B', 'Version `0006h` + GUID `AFD514C9-7C6F-4F9C-A4F2-BFEA2810AFC5` (`C4h–C9h` carry unique GUIDs)']
          ]
        },
        submodules: [
          { name: 'DSSD Log Page Router (LID C0h–CAh)', role: 'Dispatches UUID-indexed C0h–CAh log reads and enforces GLP-ACC-1 sanitize access', color: '#047857' },
          { name: 'SMART Extended Media & ECC Bank (000–095)', role: 'Tracks 128-bit NAND written/read bytes, retired blocks, XOR, Soft ECC, and E2E counts', color: '#059669' },
          { name: 'Health, PCIe, PLP & Power Telemetry (096–269)', role: 'Records thermal throttles, PCIe corr errs, Capacitor Health %, SVN, and kWh power', color: '#D97706' },
          { name: 'Capabilities & Unsupported Registry (C4h / C5h)', role: 'Publishes 127 DSSD Power States, FIPS status (DCLP-13), and up to 253 unsupported IDs', color: '#0284C7' },
          { name: 'Hardware Component & GUID Verifier (C6h / 494–511)', role: 'Enumerates ASIC/PMIC/DRAM/NAND lot descriptors and stamps per-log Version/GUIDs', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'ocp-04', relation: 'Overlay of C0h/02h/09h Stats inside Telemetry DA1' },
          { targetId: 'ocp-05', relation: 'Error Recovery Log (C1h) & Clear PCIe Errs (FID C3h)' },
          { targetId: 'ocp-06', relation: 'PLP Capacitor Health, Thermal Throttling & Endurance' }
        ]
      },

      {
        id: 'ocp-03',
        spec: 'ocp',
        number: 'O04',
        category: 'commands',
        acronym: 'LATENCY C3h/C5h',
        title: 'Latency Monitor (FID C5h / LID C3h): Active vs. Static Buckets, Thresholds & Debug Triggers',
        subtitle: 'Hardware-timed SQ-fetch-to-CQ-write outlier histograms across 4 buckets, 3 command classes, periodic Active-to-Static rollovers, and CAh debug captures.',
        specSection: 'OCP DSSD Spec v2.7 · §4.8.8–4.8.9, §4.15.11, §22',
        imagePath: 'assets/images/ocp-03-latency-monitor.png',
        accentColor: '#059669',
        aliases: [
          'Latency Monitor', 'LID C3h', 'FID C5h', 'LID CAh', 'Active Buckets',
          'Static Buckets', 'Threshold A', 'Threshold B', 'Threshold C', 'Threshold D',
          'Active Measured Latency', 'Latency Stamp', 'Debug Log Trigger', 'LMDATA-1',
          'LMDATA-38', 'QoS Outliers', 'Tail Latency', 'Active Bucket Timer'
        ],
        specs: [
          { label: 'Histogram Matrix', value: '4 Buckets × 3 Cmd Classes' },
          { label: 'Default Thresholds', value: '05h / 13h / 1Eh / 2Eh (×5ms)' },
          { label: 'Log Size / Version', value: '4,096 B (v2.7) · Ver 0005h' },
          { label: 'Debug Log Target', value: 'LID CAh (Host-Init Format)' }
        ],
        principle: 'Production tail-latency debugging requires proving whether a QoS outlier originated inside the SSD or the host stack. OCP DSSD `Latency Monitor` (`FID C5h` / `LID C3h`, §4.8.8–4.8.9, §4.15.11, §22) measures every `Read (02h)`, `Write (01h)`, and `Deallocate/TRIM (09h, AD=1)` command strictly from controller SQ fetch to CQE write and sorts outliers into four saturating `Active Buckets` bounded by four strictly ascending thresholds (`A < B < C < D`, `LMLOG-11`, 5 ms increments where `00h = 5 ms`..`FFh = 1.280 s`; defaults `05h`, `13h`, `1Eh`, `2Eh`): `Bucket 0` counts `[A,B)`, `Bucket 1` `[B,C)`, `Bucket 2` `[C,D)`, and `Bucket 3` `≥ D`. Each of the 12 counters pairs atomically with a 1 ms-resolution `Measured Latency` and an 8B `Latency Stamp` (NVMe `FID 0Eh` wall clock or Power-on Hours), configured per-counter via `Active Latency Configuration (11:10)` to latch either the first outlier (`0b`) or maximum outlier (`1b`, paced by `Active Latency Minimum Window` default `0Ah` = 1 s). Whenever `Active Bucket Timer` hits `Active Bucket Timer Threshold` (default `07E0h` = 7 days), all Active fields roll over into `Static Buckets` (`240–425`) and Active clears within `≤ 3 s` (§22.5.3). In v2.7, `LMDATA-1 Bit 3` standardizes `Latency Monitor Debug Telemetry Log (LID CAh)` in Host-Initiated Telemetry format (`Byte 00 = CAh`, `THS = 01h`, cleared solely via `FID C5h` `Discard Debug Log`), `LMDATA-35` bumps to `0005h`, and `LMDATA-38` expands `LID C3h` to `4,096` bytes (`4095:512` reserved zero).',
        example: 'To catch >100 ms read spikes in a database cluster, an operator sends `Set Features (FID=C5h)` with a 4,096B PRP buffer setting `Active Thresholds A/B/C/D = 03h/09h/13h/27h` (20/50/100/200 ms), `Active Latency Config = 0FFFh` (track max latency), `Debug Log Trigger Enable = 0240h` (Bucket 2 & 3 Reads), and `Active Bucket Timer Threshold = 000Ch` (1-hour rollovers). When a garbage-collection conflict delays a 4 KiB Read to `142 ms`, `Active Bucket 2 Read Counter` increments, `Active Measured Latency 6 (203:202)` latches `008Eh` (`142 ms`) with its `Active Latency Stamp 6 (143:136)`, and the trigger latches `LID CAh` (`Debug Counter Trigger Source Bit 6 = 1b`) until the host reads `CAh` and clears it without resetting counters via `LMDS-9 Discard Debug Log = 02h`.',
        fields: [
          'Hyperscale Storage Engineering',
          'Performance & QoS Engineering',
          'Firmware & Validation',
          'NVMe Architecture'
        ],
        layoutTable: {
          title: 'Latency Monitor Log Page (LID C3h · Ver 0005h) & FID C5h Control Fields',
          columns: ['Byte Offset', 'Field Symbol & Req ID', 'Size / Default', 'OCP DSSD v2.7 Specification Semantics'],
          rows: [
            ['`000`', '`Feature Status` (`LMDATA-1`)', '1 B (`07h` def)', 'Bit 0 Enable, Bit 1 Mode 1, Bit 2 Meas Lat, v2.7 Bit 3 `CAh` Host-Init Telemetry format'],
            ['`005:002`', '`Active Timer` & `Threshold` (`LMDATA-3/4`)', '2 B + 2 B (`07E0h`)', '5-min ticks (`07E0h`=7d); match atomically moves Active -> Static and restarts in `≤ 3 s`'],
            ['`009:006` / `012:010`', '`Thresholds A–D` / `Config` / `Window` (`5–10`)', '4B / 2B / 1B', '`A<B<C<D` (`05h/13h/1Eh/2Eh` ×5ms); 12b Mode (`0FFFh` max); Min Window `0Ah` (1s)'],
            ['`095:032` / `217:096`', '`Active Buckets 0–3`, `Stamps` & `Latencies`', '64B + 96B + 26B', '12 saturating 32b Read/Write/TRIM counters + 8B Timestamps + 16b 1 ms Measured Latencies'],
            ['`303:240` / `425:304`', '`Static Buckets 0–3`, `Stamps` & `Latencies`', '64B + 96B + 26B', '16B-aligned previous-interval snapshot preserved across safe/unsafe power cycles (`LMLOG-1`)'],
            ['`464:448`', '`Debug Trigger`, `Lat`, `Stamp`, `Ptr`, `Src` (`28–33`)', '17 B Control/Latch', '12b Trigger Mask, latched 1 ms latency/stamp, `Debug Log Pointer = CAh`, 1-hot Trigger Source'],
            ['`495:494` .. `4095:512`', '`Ver 0005h`, `GUID` & `v2.7 Pad` (`LMDATA-35/36/38`)', '2B + 16B + 3,584B', 'GUID `85D45E58-D4E6-4370-9C6C-84D08CC07A92`; `LMDATA-38` expands total log to `4,096 B`']
          ]
        },
        submodules: [
          { name: 'SQ-Fetch-to-CQE Hardware Latency Timer', role: 'Timestamps Read (02h), Write (01h), and TRIM (09h) completions at 1 ms resolution', color: '#059669' },
          { name: '4-Threshold Comparator & Active Bucket Array', role: 'Routes outliers into Buckets 0–3 and latches First vs Max latency/timestamp pairs', color: '#047857' },
          { name: 'Timer-Driven Active-to-Static Snapshot Engine', role: 'Atomically moves 16B-aligned Active blocks to Static on timer expiry and persists on power loss', color: '#0284C7' },
          { name: 'Debug Trigger & LID CAh Telemetry Capture', role: 'Latches first enabled outlier into Host-Initiated Telemetry format Debug Log (CAh)', color: '#D97706' },
          { name: 'FID C5h Config & Non-Destructive Discard Unit', role: 'Loads 4,096B LMDS settings and supports LMDS-9=02h debug-only log clearing', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'ocp-04', relation: 'Host-Initiated Telemetry Format Used by LID CAh' },
          { targetId: 'ocp-05', relation: 'FID C5h & Event Injection Latency Spike (000Eh/001Eh)' },
          { targetId: 'ocp-02', relation: 'DSSD Log Page Registry (C0h–CAh) & Persistence Rules' }
        ]
      },

      {
        id: 'ocp-04',
        spec: 'ocp',
        number: 'O05',
        category: 'layouts',
        acronym: 'TELEMETRY DA1/2',
        title: 'Host & Controller Telemetry: Data Areas 1–2, Statistic Descriptors & 16 Event FIFOs',
        subtitle: 'Standardized zero-impact DA1 vs. deep-debug DA2 telemetry layout, 128B Reason Identifiers, v2.7 Context Descriptors, 16 Event FIFOs, and C9h String decoding.',
        specSection: 'OCP DSSD Spec v2.7 · §4.8.15, §4.9, §4.15.17',
        imagePath: 'assets/images/ocp-04-telemetry.png',
        accentColor: '#047857',
        aliases: [
          'Telemetry', 'Data Area 1', 'Data Area 2', 'LID 07h', 'LID 08h', 'LID C9h',
          'FID C8h', 'Reason Identifier', 'Statistic Descriptor', 'Context Statistic Descriptor',
          'Event FIFO', '16 FIFOs', 'Telemetry String Log', 'Debug Profiles',
          'SMBUS Debug Class', 'MCTP Debug Class', 'BA560A9C', 'TEL-5'
        ],
        specs: [
          { label: 'DA1 SLA (Prof 0)', value: '32 KiB · <1ms Typ / <5ms Max' },
          { label: 'Event FIFO Pool', value: 'Up to 16 Independent FIFOs' },
          { label: 'DA1 Format / GUID', value: 'v3.1 · BA560A9C-…-87E64EFA' },
          { label: 'String / Profiles', value: 'LID C9h + FID C8h (≥ 2 Prof)' }
        ],
        principle: 'OCP DSSD §4.9 standardizes a self-describing, vendor-agnostic structure inside both `Telemetry Host-Initiated (LID 07h)` and `Controller-Initiated (LID 08h)` logs (NVM Subsystem scope, `TEL-22`). After the 512B NVMe header — whose 128B `Reason Identifier` (`§4.9.8`, `TELRI-1..6`) persists `Error ID`, source `File ID`, and `Line Number` across power cycles — the payload partitions cleanly by I/O impact: `Data Area 1 (DA1)` (`32,768 B` default, Last Block `0040h`, `<1 ms` typical / `<5 ms` max I/O impact, refreshed every `≤ 10 min`) streams periodic monitoring stats overlaying `C0h`/`02h`/`09h` counters (`Host Hint Type 1`, `TEL-23..25`); `Data Area 2 (DA2)` captures deeper latency-impacting traces; and `DA3`/`DA4` carry optional vendor-unique or encrypted root-cause dumps (`TEL-5/9/26`). DA1 opens with a `v3.1` Table of Contents (`GUID BA560A9C-3043-424C-BC73-719D87E64EFA`) locating `Statistic Buffers` and up to `16 independent Event FIFOs` across DA1/DA2. Every counter uses an 8B-header `Statistic Descriptor` (`STATF-1..6`), extended in v2.7 (`§4.9.12`) with `Context Statistic Descriptors` (`6Dh` Namespace, `6Eh` Controller, `6Fh` Queue ID) encapsulating per-entity metrics. Event FIFOs log structured `Event Descriptors` across Classes `01h–0Bh` plus new v2.7 `0Ch` SMBUS/I2C/I3C Debug and `0Dh` MCTP Debug, decoded via `Telemetry String Log (LID C9h)` and tuned dynamically via `FID C8h` Debug Profiles (`≥ 2` profiles, `TEL-16..18`).',
        example: 'After an intermittent BMC out-of-band hang, an engineer switches the SSD from `Telemetry Profile 0` (32 KiB low-impact monitoring) to `Profile 1` (maximum debuggability, `TEL-18`) using `Set Features (FID=C8h, TPS=01h)` and pulls `LID 07h` (`DA1 + DA2`) alongside `LID C9h` (`GUID B13A8369-1A8F-408B-9EA4-95940057AA44`). Parsing DA1 bytes `160–175` locates `Event FIFO 12` in DA2 (`02h`), where v2.7 `Event Class 0Dh (MCTP Debug)` records `Event ID 0000h` (`Dropped Packet: Bad Integrity`), `Transport = 05h (I3C)`, and the captured 32-bit `MCTP Transport Header` (`EVC-MCTP-7`), while a `6Fh Queue ID Context Statistic Descriptor` isolates queue-level timeouts on `CNTLID 1 / SQID 4` — all decoded automatically by `nvme-cli >= 2.10` (`TEL-14`).',
        fields: [
          'Hyperscale Storage Engineering',
          'Firmware & Validation',
          'Telemetry & Observability',
          'NVMe Architecture'
        ],
        layoutTable: {
          title: 'OCP DSSD v2.7 Telemetry Data Area 1–2 Structure, Context Stats & Event Classes',
          columns: ['Region / Code', 'Structure / Class Name', 'Offset / Size', 'OCP DSSD v2.7 Specification Semantics'],
          rows: [
            ['Header `384:511`', '`Reason Identifier` (`TELRI-1..6`)', '128 Bytes', 'Persistent `Error ID (63:0)`, `File ID (71:64)`, `Line (73:72)`, `Valid Flags (74)`, `VU Ext`'],
            ['DA1 `000–095`', '`DA1 Header & Profile Meta` (`TELDF-1..12`)', '96 Bytes', 'Ver `0003h.0001h`, Timestamp, GUID `BA560A9C…87E64EFA`, `NumProf`, `TPS`, `SLPS`, `FW Rev`'],
            ['DA1 `096–127`', '`DA1 & DA2 Statistic Buffers` (`TELDF-13..16`)', '4 × 8 B Dwords', 'Start offset & Dword size of Statistic Descriptors in DA1 (`<1ms` typ) and DA2'],
            ['DA1 `160–431`', '`16 Event FIFO Routing & Offsets` (`TELDF-18+`)', '16B + 16×16B', 'Maps FIFO `1–16` to `00h` None / `01h` DA1 / `02h` DA2 plus per-FIFO Dword Start & Size'],
            ['`STATI 6Dh–6Fh`', '`Context Statistic Descriptors` (New v2.7 §4.9.12)', '8B Hdr + 2DW + N', 'Encapsulates child stats scoped by `6Dh` NSID, `6Eh` Controller ID, or `6Fh` Ctrl+Queue ID'],
            ['`Class 01h–0Bh`', '`Core Event FIFO Classes` (§4.9.15.2)', '4B Hdr + N×4B', 'Timestamp, PCIe, NVMe, Reset, Boot, FW Assert, Temp, Media, Wear, Snapshot, Virtual FIFO'],
            ['`Class 0Ch–0Dh`', '`SMBUS/I2C/I3C` & `MCTP Debug` (New v2.7)', '4B Hdr + Payload', '`0Ch`: Timeout/PEC/Arb/NACK; `0Dh`: Dropped Pkt/Msg, EID/Disc err, Transport `00h–05h` + Hdr']
          ]
        },
        submodules: [
          { name: '512B Telemetry Header & 128B Reason ID', role: 'Persists Error ID, source File ID, and Line Number across power cycles (TELRI-1..6)', color: '#047857' },
          { name: 'DA1 Low-Impact TOC & Statistic Engine', role: 'Streams <1ms-impact stats overlaying C0h/02h/09h plus v2.7 Context Descriptors (6Dh–6Fh)', color: '#059669' },
          { name: '16-Channel Event FIFO Ring Bank (DA1/DA2)', role: 'Logs chronological PCIe, NVMe, Assert, Thermal, Media, SMBUS (0Ch), and MCTP (0Dh) events', color: '#0284C7' },
          { name: 'Telemetry String Decoder Table (LID C9h)', role: 'Maps VU Statistic/Event IDs to ASCII names (SITS=6Ch; standard IDs exempted via TELSLG-14)', color: '#D97706' },
          { name: 'Debug Profile Controller (FID C8h / DA3–4)', role: 'Switches between Profile 0 (32 KiB) and Profile 1+ (max debug) plus encrypted DA3/DA4', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'ocp-02', relation: 'SMART Extended (C0h) Counters Overlaid into DA1' },
          { targetId: 'ocp-03', relation: 'Latency Monitor Debug Telemetry Format (LID CAh)' },
          { targetId: 'ocp-07', relation: 'OOB Telemetry Extraction & v2.7 SMBUS/MCTP Debug Events' }
        ]
      },

      {
        id: 'ocp-05',
        spec: 'ocp',
        number: 'O06',
        category: 'commands',
        acronym: 'FEATURES C0–CB',
        title: 'OCP DSSD Features (C0h–CBh): Event Injection (C0h), Error Recovery (C1h) & v2.7 PCIe/Idle Controls',
        subtitle: 'Complete DSSD Set/Get Features registry (C0h–CBh), single-event fault injection with 4 recovery types, Error Recovery C1h workflows, and new CAh/CBh controls.',
        specSection: 'OCP DSSD Spec v2.7 · §4.8.7, §4.15.2–4.15.24',
        imagePath: 'assets/images/ocp-05-features-inject.png',
        accentColor: '#059669',
        aliases: [
          'FID C0h', 'Event Injection', 'Error Recovery', 'LID C1h', 'FID C2h',
          'FID C3h', 'FID C4h', 'FID C5h', 'FID C6h', 'FID C7h', 'FID C8h',
          'FID C9h', 'FID CAh', 'FID CBh', 'Idle Wake Up', 'Max PCIe',
          'DSSD Power State', 'Error Reset Action', 'Device Recovery Action', 'EVTREC'
        ],
        specs: [
          { label: 'DSSD Feature Map', value: 'FID C0h–CBh (11 Active)' },
          { label: 'Event Injection', value: 'FID C0h (34 Events · 4 Types)' },
          { label: 'Error Recovery Log', value: 'LID C1h (512B · Ver 0003h)' },
          { label: 'New v2.7 Features', value: 'CAh Idle Wake · CBh Max PCIe' }
        ],
        principle: 'OCP DSSD §4.15.2 defines eleven active vendor-specific `Set/Get Features` (`C0h`–`CBh`, `C1h` obsolete) enabling deterministic fleet testing, power/link governance, and recovery automation. `Event Injection (FID C0h)` lets hyperscalers validate host error-handling stacks in production-identical silicon without destructively corrupting NAND: v2.7 restricts injection to one active event at a time (`SERRI-14 NUME=1` to arm, `0` to clear), defines four formal `Recovery Types` (`EVTREC-1` AEN/CFS recovery, `EVTREC-2` auto-clearing single-shot, `EVTREC-3` persistent until `NUME=0`, `EVTREC-4` persistent until event-specific action/reset), and expands the `Event Definition Table` to `34` IDs (`0001h–0022h`, adding Sanitize/PCIe/PEL/5–30 ms Latency Spike/Voltage Drop/Spare/Backup events). Pairing with fault testing, `Error Recovery Log (LID C1h, 512B, Ver 0003h)` coordinates AEN (`DSSD-AEN-1`) and `CSTS.CFS` recovery by publishing `Error Reset Wait Time (ms)`, `Error Reset Action` bitmask (preferred escalation: `Ctrl Reset -> NSSR -> FLR -> Hot Reset -> PERST# -> Power Cycle`), `Device Recovery Action 1/2`, current `Error ID`, and the 4 prior Error IDs. Remaining features govern PLP (`C2h`/`C6h`), PCIe counter reset (`C3h`), IEEE1667 Silo (`C4h`), Latency Monitor (`C5h`), watt-indexed `DSSD Power States` (`C7h`, numbered opposite to NVMe PS), Telemetry Profiles (`C8h`), DSSD AENs (`C9h`), plus two brand-new v2.7 saveable controls: `Idle Wake Up Time (CAh)` and `Max PCIe Interface Config (CBh)`.',
        example: 'During fleet qualification, a validation harness arms `Set Features (FID=C0h, NUME=1)` with `Event ID = 0004h` (`Logical Firmware Error`, `EVTREC-1`) and `NRTDE = 50`. On the 50th Read completion, the SSD fires a `DSSD Error Reporting AEN (LID=C1h, AET=111b, AEI=01h)` (per `FID C9h Bit 0 = 1b`), the host waits the cached `Error Reset Wait Time` (`500 ms`), executes `NVMe Controller Reset` (`Error Reset Action Bit 0`), reads `LID C1h` (`Error ID` + `Device Recovery Action 1 = Bit 0 No Action`), and pulls `LID 08h` Controller-Initiated Telemetry. Separately, to deploy a Gen6 x4 SSD in a thermally constrained Gen4 x2 bay, the orchestrator persists `FID CBh (CDW11 = 0x0011)` (`x2` lanes, `Gen4`), taking effect cleanly on the next power cycle.',
        fields: [
          'Firmware & Validation',
          'Hyperscale Storage Engineering',
          'OS Kernel & Driver Internals',
          'Reliability & RAS Engineering'
        ],
        layoutTable: {
          title: 'OCP DSSD v2.7 Feature Registry (C0h–CBh) & Error Recovery Log (LID C1h)',
          columns: ['FID / LID', 'Feature / Log Structure', 'Scope & Persistence', 'OCP DSSD v2.7 Control & Bit Semantics'],
          rows: [
            ['`FID C0h`', '`Event Injection` (§4.15.3 v2.7)', 'Subsys · Not Saveable', '1 active event (`NUME=0/1`); `0001h–0022h` table (`EVTDEF-2..35`), `EVTREC-1..4`, `NRTDE`'],
            ['`LID C1h`', '`Error Recovery Log` (§4.8.7 · 512B)', 'Subsys · Ver `0003h`', '`Wait ms (1:0)`, `Reset Action (2)`, `DevRec1/2 (3/29)`, `Error ID (11:4)`, `Prev N-1..4`, GUID `5A1983BA…`'],
            ['`FID C2h`/`C6h`', '`EOL/PLP Mode` & `Health Interval`', 'Subsys · Saveable', '`C2h CDW11[31:30]`: `01b` ROM / `10b` WTM / `11b` Normal; `C6h [31:16]`: interval min (`000Fh` def)'],
            ['`FID C3h`/`C4h`', '`Clear PCIe Errs` & `IEEE1667 Silo`', 'Ctrl No / Subsys Save', '`C3h [31]=1b` clears `SMART-14`; `C4h` enables IEEE1667 only in Opal Manufactured-Inactive'],
            ['`FID C7h`/`C8h`', '`DSSD Power State` & `Telemetry Prof`', 'Subsys · Saveable', '`C7h [6:0]` watt cap (maps to highest NVMe PS `≤ W`); `C8h [7:0]` selects Telemetry Profile `TPS`'],
            ['`FID C9h`', '`DSSD Async Event Config` (v2.7)', 'Ctrl · Not Saveable', '`CDW11[0]` Error Reporting AEN (`1b` def); v2.7 `CDW11[1]` Media Ready AEN (`0b` def)'],
            ['`FID CAh`/`CBh`', '`Idle Wake` & `Max PCIe` (New v2.7)', 'Subsys · Saveable', '`CAh [15:0]` max ms 4K read wake (L0); `CBh [8]` Revert, `[7:4]` x1–x8, `[3:0]` Gen3–Gen7']
          ]
        },
        submodules: [
          { name: 'Single-Event Fault Injection Engine (FID C0h)', role: 'Triggers 34 simulated hardware/FW/media faults across EVTREC-1..4 without physical damage', color: '#059669' },
          { name: 'Error Recovery Coordinator (LID C1h / AEN / CFS)', role: 'Executes AEN or CFS escalation, Error Reset Action bitmasks, and Device Recovery 1/2', color: '#DC2626' },
          { name: 'Watt-Indexed DSSD Power Governor (FID C7h)', role: 'Translates 1–127 W DSSD Power States to the highest legal NVMe Power State ≤ W', color: '#D97706' },
          { name: 'Idle Wake & Max PCIe Link Controller (CAh / CBh)', role: 'Bounds low-power L0 4K read wake latency (ms) and caps Gen3–Gen7 / x1–x8 link width', color: '#0284C7' },
          { name: 'DSSD Feature & AEN Config Bank (C2h–C9h)', role: 'Persists PLP/IEEE1667/Latency/Telemetry settings and Error/Media-Ready AEN masks', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'ocp-02', relation: 'SMART Extended Counters Cleared/Updated by C0h–C7h' },
          { targetId: 'ocp-06', relation: 'PLP Failure Mode (C2h) & Health Check Interval (C6h)' },
          { targetId: 'nvme-06', relation: 'Base NVMe Controller Reset, NSSR & CSTS.CFS Mechanics' }
        ]
      },

      {
        id: 'ocp-06',
        spec: 'ocp',
        number: 'O07',
        category: 'topologies',
        acronym: 'PLP / THERM / FDP',
        title: 'Power Loss Protection (C2h/C6h), Thermal Throttling, Reliability & OCP FDP / DIF / DIX',
        subtitle: 'Hold-up capacitor PLP telemetry, 77 °C / 85 °C thermal control, UBER/SECDED/AFR guarantees, and OCP Flexible Data Placement with DIX 4K+64 and v2.7 DIF 512+8.',
        specSection: 'OCP DSSD Spec v2.7 · §6.1–6.3, §7–§9',
        imagePath: 'assets/images/ocp-06-plp-thermal-fdp.png',
        accentColor: '#047857',
        aliases: [
          'PLP', 'Power Loss Protection', 'Capacitor Health', 'Incomplete Shutdown',
          'Thermal Throttling', 'WCTEMP', 'CCTEMP', '77C', '85C', 'UBER', 'AFR',
          'SECDED', 'FDP', 'Flexible Data Placement', 'DIX', 'DIF', '4K+64', '512+8',
          'ROWTM', 'Write Through Mode', 'Read Only Mode'
        ],
        specs: [
          { label: 'PLP Self-Test', value: 'Power-On + Every 15 min (C6h)' },
          { label: 'Thermal Thresholds', value: '77 °C WCTEMP · 85 °C Shutdown' },
          { label: 'Reliability Floor', value: 'UBER <10^-18 · AFR ≤ 0.35%' },
          { label: 'FDP & PI Profiles', value: '≥8 RUHs · DIX 4K+64 · DIF 512+8' }
        ],
        principle: 'Hyperscale datacenters demand zero-loss durability under abrupt power pulls, extreme inlet temperatures, and multi-tenant flash wear. OCP DSSD §7.8 mandates hardware hold-up capacitor `Power Loss Protection (PLP)` protecting 100% of acknowledged data and metadata (`PLP-1`), allowing `NVMe-IO-3` to forbid Volatile Write Cache (`FID 06h`) and guarantee zero `FUA`/`Flush` latency penalty. The SSD measures true capacitor energy margin (`SMART-19`) at power-on and every 15 minutes (`FID C6h`, `PLP-3/6/7`) without degrading I/O; on failure (`INCS-1`), it flags `LID 02h` Critical Warning Bit 4, fires an AEN, flushes volatile state, and enters the `FID C2h` policy (`01b` ROM default, `10b` Write-Through Mode), while a final flash shutdown checksum (`INCS-2..4`) detects incomplete shutdowns (`SMART-15`) and forces ROM (`Bit 3`). Reliability floors enforce `UBER < 10^-18` (`UBER-1`), `2.5M h MTBF / AFR ≤ 0.35%` (`REL-1`), `SECDED` ECC across 100% of DRAM (`E2E-1..7`) with host-LBA tag checking, and `≥ 7 yr` active / `≥ 1 mo` EOL retention (`RETC-1/2`). Section 9 polls `±1 °C` sensors `≥ 1 Hz`, engaging thermal throttling at `WCTEMP = 77 °C (015Eh)` (never entering ROM, exiting `< 75 °C`) and executing data-preserving thermal shutdown at `CCTEMP = 85 °C (0166h)` (`THRMS-1..3`, cleared only by power/`PWRDIS` cycle). Finally, §6 standardizes three `OCP FDP` profiles (`Single RG 1` Initially Isolated, v2.7 `Single RG 2` Persistently Isolated, and `Die Placement` with `NRG = dies`) plus `DIX-1 (4K+64 Type 3)` and new v2.7 `DIF-1 (512+8 Type 2)`.',
        example: 'During an unexpected rack PDU failure at 35 °C ambient (`6,000 ft` altitude, zero derating per `THERM-1`), the SSD’s hold-up capacitors trigger `PLP Start Count` (`SMART-24`), flush all in-flight DRAM write buffers and FTL journals to NAND, and write the final shutdown checksum (`INCS-2`). On reboot, metadata rebuild finishes in `14 s` (`≤ 120 s` `TTR-12`), `SMART-15` stays `0`, and workloads resume over an `OCP FDP Single RG Config 2` endurance group (`NRG=1`, `8` Persistently Isolated RUHs, `8` namespaces, `4K+64` `DIX-1` Type 3 Guard Check enabled) keeping drive WAF near `1.05x`.',
        fields: [
          'Reliability & RAS Engineering',
          'Thermal & Power Engineering',
          '3D NAND & Flash Systems',
          'Hyperscale Storage Engineering'
        ],
        layoutTable: {
          title: 'OCP DSSD v2.7 PLP, Thermal, Reliability & Optional FDP / DIX / DIF Matrix',
          columns: ['Subsystem / Profile', 'Spec Section & Req ID', 'Threshold / Config', 'OCP DSSD v2.7 Mandatory Behavior'],
          rows: [
            ['`PLP Health Check`', '§7.8 · `PLP-1..9`, `FID C6h`', 'Power-On + `15 min` (`000Fh`)', 'Measures true hold-up energy margin (`SMART-19`); zero I/O latency impact; maintains flush margin'],
            ['`PLP Fail / Inc Shut`', '§7.2.2 · `INCS-1..6`, `FID C2h`', 'ROM (`01b`) / WTM (`10b`)', 'Sets `LID 02h` CW Bit 4/3, sends AEN, writes final flash checksum; rebuild `≤ 120 s` (`TTR-12`)'],
            ['`Reliability & E2E`', '§7.1/7.3/7.5 · `UBER-1`, `E2E-3`', '`<10^-18` · `AFR ≤ 0.35%`', 'Overlapping protection across all SRAM/DRAM/NAND; mandatory DRAM `SECDED` + LBA tag checks'],
            ['`Thermal Throttle`', '§9.2–9.4 · `TTHROTTLE-1..14`', '`77 °C` (`015Eh`) / `85 °C` (`0166h`)', 'Poll `≥1 Hz` (`±1 °C`); exit `<75 °C`; no ROM while throttling; `85 °C` shutdown needs power/`PWRDIS`'],
            ['`FDP Single RG 1/2`', '§6.1.2–6.1.3 · `FDPSRG`/`RG2`', '`NRG=1` · `≥8 RUHs` · `≥8 NS`', '`VWC=0b`, `DIX-1`; Config 1 `Initially Isolated`, v2.7 Config 2 `Persistently Isolated` RUHs'],
            ['`FDP Die Placement`', '§6.1.4 · `FDPDP-1..2`', '`NRG = Flash Dies`', 'Exposes `NRG × 8` concurrent Placement Identifiers targeting physical NAND dies directly'],
            ['`DIX-1` & `DIF-1` (v2.7)', '§6.2–6.3 · `DIX-1` / `DIF-1`', '`4K+64` (T3) / `512+8` (T2)', '`DIX`: `MSET=0b`, Guard=1; v2.7 `DIF`: `MSET=1b`, Guard/App/Ref selectable, `LBAFEE=0b`']
          ]
        },
        submodules: [
          { name: 'Hold-Up Capacitor Bank & Margin Tester', role: 'Protects 100% of acknowledged data/metadata and runs 15-min non-intrusive health checks', color: '#047857' },
          { name: 'End-to-End SECDED & LBA Integrity Pipeline', role: 'Enforces SECDED on 100% of DRAM/SRAM plus host-LBA tags for zero silent corruption', color: '#059669' },
          { name: '77 °C / 85 °C Composite Thermal Governor', role: 'Aggregates ±1 °C SOC/DRAM/NAND/PMIC sensors for 77 °C throttling and 85 °C shutdown', color: '#DC2626' },
          { name: 'OCP FDP Reclaim Group & Die Placer', role: 'Implements Single RG Config 1/2 (≥8 RUHs) or NRG=Dies Die Placement with VWC=0b', color: '#D97706' },
          { name: 'DIX (4K+64) & v2.7 DIF (512+8) PI Engine', role: 'Generates and checks Type 3 separate-metadata (DIX) and Type 2 interleaved (DIF) PI', color: '#0284C7' }
        ],
        connections: [
          { targetId: 'ocp-05', relation: 'PLP Failure Mode (C2h) & Health Interval (C6h) Features' },
          { targetId: 'nvme-07', relation: 'Base NVMe Flexible Data Placement (DTYPE 02h / RUHs)' },
          { targetId: 'hbf-08', relation: 'Contrast: SSD 77 °C/85 °C vs HBF LTT/STT/CATTRIP' }
        ]
      },

      {
        id: 'ocp-07',
        spec: 'ocp',
        number: 'O08',
        category: 'topologies',
        acronym: 'OOB NVMe-MI / VPD',
        title: 'Out-of-Band Management: NVMe-MI (SMBus / I2C / I3C + MCTP), Basic Mgmt (App A) & VPD',
        subtitle: 'BMC out-of-band telemetry over SMBus/I2C, MIPI I3C 12.5 MHz, and PCIe VDM, extended Appendix A registers, IPMI FRU VPD, v2.7 DSSD AENs, and nvme-cli.',
        specSection: 'OCP DSSD Spec v2.7 · §4.4.4, §11.1–11.4, §18',
        imagePath: 'assets/images/ocp-07-nvmemi-vpd.png',
        accentColor: '#059669',
        aliases: [
          'NVMe-MI', 'OOB', 'Out-of-Band', 'MCTP', 'SMBus', 'I2C', 'I3C', 'MIPI I3C',
          'PCIe VDM', 'Basic Management', 'Appendix A', 'VPD', 'IPMI FRU', 'BMC',
          'DSSD AEN', 'Media Ready AEN', 'Lockdown', 'nvme-cli', 'TP6034a', 'TP6035a'
        ],
        specs: [
          { label: 'NVMe-MI Baseline', value: 'NVMe-MI Rev 2.0+ (MCTP)' },
          { label: '2-Wire / VDM Bus', value: 'SMBus 400k · I3C 12.5M · VDM' },
          { label: 'PCIe VDM Speed', value: '≥ 50 MiB/s Sustained (1 MiB+)' },
          { label: 'VPD / CLI Tool', value: '≥ 512B IPMI FRU · nvme-cli ≥2.10' }
        ],
        principle: 'Datacenter BMCs must monitor, update, and recover SSDs even when the host CPU has crashed or the PCIe link is down. OCP DSSD §11 mandates three complementary out-of-band planes plus in-band tunneling (`NVMe-AD-6`). First, `NVMe Basic Management Command (Appendix A)` (§11.1–11.2, when required by `DP-CFG-4`) pairs NVMe-MI 2.0 status/temp/PDLU bytes (`00h–31`) with big-endian PEC-protected OCP registers: OCP GUID (`Cmd 32`), thermal/power state (`Cmd 50`), host-writable `Firmware Update Lock` (`Cmd 90 Byte 91`), FW/SVN/Model (`Cmd 96`), `Error Recovery` fields (`Cmd 154` + 32B context `Cmd 167`), and `Secure Boot Failure Reporting` (`Cmd 242 Byte 243/244`). Second, full `NVMe-MI 2.0+` (§11.3, `NVMe-MI-1..32`) runs over `MCTP/SMBus` (`100/400 kHz`, up to 250B MTU), `MCTP/PCIe VDM` (`≥ 50 MiB/s` sustained for `≥ 1 MiB` FW/telemetry transfers), and v2.7 `MIPI I3C Basic v1.1.1` (`12.5 MHz` SDR & HDR-DDR, `NVMe-MI-27/30..32`) with autonomous hung-clock recovery (`SMBus 3.3.1` reset & I3C-to-SMBus fallback), multi-endpoint MCTP bridging (`TP6034a`), SPDM Secured Messages (`NVMe-MI-22`), 11 OOB Async Events (`TP6035a`), OOB `Lockdown` of in-band Admin/Features (`NVMe-MI-14`), and zero user-data or PCIe Mem/IO access (`NVMe-MI-15/16`). Third, §11.4 mandates a `≥ 512B` SMBus `IPMI FRU VPD` (`MultiRecords 0Bh/0Ch/0Dh`), complemented in-band by v2.7 §4.4.4 `DSSD AENs` (`Error Reporting C1h` & `Media Ready 00h`) and mandatory `nvme-cli >= 2.10` OCP plug-in compliance (§18).',
        example: 'Before OS boot finishes on a liquid-cooled E1.S server sled, the rack BMC discovers two Management Endpoints on the I3C port via `TP6034a` MCTP bridging (`NVMe-MI-29`), reads the `IPMI FRU VPD` (`MultiRecord 0Dh Upstream Connector`) to budget rack power from `PCM-1` MAP (`FRU-6`), establishes an `SPDM Secured Message` session (`NVMe-MI-22`), and issues an OOB `Lockdown` command over `MCTP/PCIe VDM` blocking untrusted in-band firmware updates (`NVMe-MI-14`). If the drive hits a thermal or fatal error later, it emits an OOB `TP6035a` Async Event (`01h CFS` or `06h Composite Temp`) while pulling a 4 MiB `LID 08h` Controller-Initiated Telemetry dump over VDM at `65 MiB/s` (`> 50 MiB/s` `NVMe-MI-20`).',
        fields: [
          'BMC & Platform Management',
          'Hyperscale Storage Engineering',
          'Storage Protocol Engineering',
          'System Firmware & Linux Tooling'
        ],
        layoutTable: {
          title: 'OCP DSSD v2.7 OOB Management Planes, Appendix A Map & VPD / AEN Contracts',
          columns: ['Interface / Cmd', 'Spec Section & Req ID', 'Transport / Offset', 'OCP DSSD v2.7 Verified Management Semantics'],
          rows: [
            ['`Basic Mgmt App A`', '§11.1–11.2 · `SMBUS-1..11`', 'SMBus Read/Write + PEC', '`00h–07h` Status/Temp/PDLU; `32` GUID; `50` Pwr; `91` FW Lock; `154` Error ID; `243–244` SecBoot'],
            ['`MCTP / SMBus-I2C`', '§11.3 · `NVMe-MI-2/17/18/24`', '`100/400 kHz` · `250B` MTU', 'Active even when PCIe down / aux absent; mandatory hung-clock `tTIMEOUT,MIN` HW reset'],
            ['`MCTP / MIPI I3C`', '§11.3 · `NVMe-MI-27/29..32`', '`12.5 MHz` SDR + HDR-DDR', 'v2.7 I3C Basic 1.1.1; multi-ME bridging (`TP6034a`); auto fallback to SMBus on hung clock'],
            ['`MCTP / PCIe VDM`', '§11.3 · `NVMe-MI-3/19/20`', 'Up to PCIe MPS · `≥50 MiB/s`', 'High-speed OOB tunnel for FW download, Telemetry (`07h/08h`), Lockdown, TCG, and SPDM'],
            ['`OOB Security & AEN`', '§11.3 · `NVMe-MI-14..16/22/23`', 'SPDM + `TP6035a` (`01h–0Ch`)', 'OOB `Lockdown` of in-band Admin/Features; forbids user-data & PCIe Mem/IO; 11 OOB AENs'],
            ['`IPMI FRU VPD`', '§11.4 · `FRU-1..6`', 'SMBus EEPROM `≥ 512 B`', 'MultiRecords `0Bh` NVMe (`20h` B), `0Ch` PCIe (`8h` B), `0Dh` Topology (`2h`/`7h`/`8h`)'],
            ['`DSSD AENs & CLI`', '§4.4.4 & §18 · `DSSD-AEN-1/2`', '`AET=111b` · `nvme-cli ≥2.10`', 'v2.7 `LID C1h` Error AEN (Notice) & `LID 00h` Media Ready AEN (One-Shot); OCP `nvme-cli` plugin']
          ]
        },
        submodules: [
          { name: 'Appendix A Basic Mgmt & PEC Engine', role: 'Serves legacy SMBus Byte/Block Read/Write status, FW Lock (91), Error ID (154), and Boot Fail (243)', color: '#059669' },
          { name: 'MCTP Transport Router (SMBus / I3C / VDM)', role: 'Bridges 400 kHz SMBus, 12.5 MHz I3C SDR/HDR-DDR, and ≥50 MiB/s PCIe VDM with hung-bus recovery', color: '#0284C7' },
          { name: 'NVMe-MI 2.0 Command & OOB Lockdown Core', role: 'Processes OOB Admin/Log/Feature commands, enforces Lockdown, and blocks user-data reads', color: '#047857' },
          { name: 'IPMI FRU VPD EEPROM Subsystem', role: 'Exposes ≥512B SMBus FRU with NVMe (0Bh), PCIe (0Ch), and Topology (0Dh) MultiRecords', color: '#D97706' },
          { name: 'DSSD & TP6035a Async Event + CLI Bridge', role: 'Dispatches v2.7 Error/Media-Ready AENs, 11 OOB AENs, and nvme-cli >= 2.10 OCP schemas', color: '#7C3AED' }
        ],
        connections: [
          { targetId: 'ocp-08', relation: 'SPDM Secured Messages Over MCTP (SMBus / I3C / VDM)' },
          { targetId: 'ocp-04', relation: 'OOB Telemetry Pulls & v2.7 SMBUS/MCTP Debug FIFOs' },
          { targetId: 'nvme-06', relation: 'In-Band Admin Tunneling (NVMe-MI Send/Receive)' }
        ]
      },

      {
        id: 'ocp-08',
        spec: 'ocp',
        number: 'O09',
        category: 'topologies',
        acronym: 'SPDM / BOOT / TCG',
        title: 'Zero-Trust Security: Hardware RoT, Secure Boot, DMTF SPDM Attestation & TCG Opal 2.02 (C7h)',
        subtitle: 'Dual Classical+PQC Secure Boot, DICE Hardware RoT, SPDM 1.4 attestation with CoRIM manifests, AES-256-GCM/XTS encryption, TCG Opal 2.02, and expanded C7h log.',
        specSection: 'OCP DSSD Spec v2.7 · §4.8.2–4.8.3, §4.8.14, §12.1–12.5',
        imagePath: 'assets/images/ocp-08-security-spdm.png',
        accentColor: '#047857',
        aliases: [
          'Zero-Trust', 'Hardware RoT', 'Secure Boot', 'DICE', 'PQC', 'CNSA 2.0',
          'ML-DSA-87', 'SPDM', 'SPDM 1.4', 'CMA-SPDM', 'DOE', 'CoRIM', 'CoSWID',
          'AES-256-GCM', 'XTS-AES-256', 'FIPS 140-3', 'Sanitize', 'TCG Opal 2.02',
          'PSID', 'LID C7h', 'TCG Activity Events', 'OCP SAFE', 'SVN'
        ],
        specs: [
          { label: 'FW Signing & RoT', value: 'Classical + PQC (CNSA 2.0)' },
          { label: 'SPDM Attestation', value: 'SPDM 1.4 · 2 Banks · ≤ 2s Ready' },
          { label: 'Data Encryption', value: 'AES-256-GCM / XTS · FIPS 140-3' },
          { label: 'TCG SSC & Log', value: 'Opal 2.02 · LID C7h (Ver 0003h)' }
        ],
        principle: 'OCP DSSD v2.7 builds an end-to-end Zero-Trust security stack anchored in immutable silicon (`§12`). `Secure Boot` (`§12.2`, `SEC-1/3/9`, `SBT-1..6`) binds a `TCG DICE` Hardware Root of Trust to dual `Classical (FIPS 186-5)` plus `Post-Quantum Cryptography (CNSA 2.0)` firmware signature verification on every boot and `Firmware Commit`, backed by monotonic `SVN` anti-rollback (`SMART-22`), `≥ 4` key revocations (`≥ 5` keys), factory-disabled debug ports (`SEC-18`), HSM Level 3 signing (`SEC-16`), and `OCP SAFE` firmware audits (`SEC-15`). Before trusting the drive, the platform attests identity and running code via `DMTF SPDM 1.4+` + `CMA-SPDM` (`§12.3`, `SPDM-1..21`) across `MCTP/SMBus`, `MCTP/PCIe VDM`, `PCIe DOE 1.1`, and new v2.7 `MCTP/I3C` (`SPDM-21`) within `≤ 2 s` of main power (`SPDM-11`): v2.7 `SPDM-20` mandates `≥ 2` certificate banks (Classical RSA/ECDSA + CNSA 2.0 `ML-DSA-87`), non-self-signed `DeviceCert`/`AliasCert` leaf SAN OIDs (`CERT-1..6`), and live signed measurements (`SFM-1..9`) verified against COSE-signed IETF `CoRIM` manifests. User data is protected in hardware by `AES-256-GCM` (preferred) or `XTS-AES-256` (`FIPS 140-3 Level 2` capable, v2.7 `SEC-52/53` FIPS compliance descriptor) with `Sanitize` (`Block`/`Overwrite`/`Crypto Erase` + Media Verification returning zeroes, `NVMe-AD-7/8/26`). Self-encrypting drives implement `TCG Opal 2.02 (0203h)` (`≥ 4` Admins, `≥ 8` Users/Locking Ranges, `≥ 10 MiB` DataStore, `Single User Mode`, `Shadow MBR` disabled by default, unreadable `K_AES_256`, 160-bit-entropy 32-char `PSID`), log `≥ 100` `TCG Activity Events (Type DEh)` in `LID 0Dh`, and expose the v2.7 expanded 512B `TCG Configuration Log (LID C7h, Ver 0003h)`.',
        example: 'At power-on, the SSD’s immutable ROM verifies both the ECDSA and `ML-DSA-87` signatures and `SVN ≥ 4` of the active firmware slot (`SEC-1/3`) and derives its DICE `AliasCert` (`CERT-4/5`). Within `1.1 s` (`≤ 2 s` `SPDM-11`), the host root-of-trust queries `SPDM 1.4` over `PCIe DOE` (`SPDM-5`), validates the CNSA 2.0 certificate chain in SPDM Bank 1 (`SPDM-20`), fetches signed `MEASUREMENTS (60h)` for mutable FW (`01h`) and Measurement Manifest (`04h`), and verifies hashes against the vendor’s COSE-signed `CoRIM` (`SFM-4/7`). Once attested, host tooling activates `TCG Opal 2.02` across 8 namespaces, audits `LID C7h` (`Ver 0003h`, `TCGL-23` Extended NS Locking Objects, `TCGL-19` TCG Error Count = 0), and inspects `LID 0Dh` (`Event Type DEh`) to confirm every `Activate`/`Assign`/`GenKey` call.',
        fields: [
          'Hardware Security & Cryptography',
          'Firmware & Validation',
          'Hyperscale Storage Engineering',
          'Compliance & Attestation Engineering'
        ],
        layoutTable: {
          title: 'OCP DSSD v2.7 Zero-Trust Security, SPDM 1.4 & TCG Opal 2.02 / LID C7h Architecture',
          columns: ['Security Layer', 'Spec Section & Req ID', 'Standard / Identifier', 'OCP DSSD v2.7 Verified Enforcement Rules'],
          rows: [
            ['`Hardware RoT & Boot`', '§12.1–12.2 · `SEC-1/3/9`, `SBT-1..6`', '`DICE` · `FIPS 186-5` + `CNSA 2.0`', 'Dual Classical+PQC FW verify on boot/commit; `SVN` anti-rollback; `≥4` revocations; `OCP SAFE`'],
            ['`SPDM 1.4 Transports`', '§12.3 · `SPDM-1..5/11/21`', 'SMBus · VDM · `DOE 1.1` · `I3C` (v2.7)', 'Ready `≤2 s`; `≥4 KiB` transfer; `CMA-SPDM`; `Secured Messages` (`SPDM-7/8`); `Busy`/`Resynch`'],
            ['`SPDM Certs & CoRIM`', '§12.3.1–12.3.2 · `SPDM-20`, `SFM-1..9`', '≥2 Banks (`ML-DSA-87`) + `CoRIM`', 'No self-signed certs; Slot 0 `DeviceCert`/`AliasCert` w/ DMTF SAN OIDs; live COSE `CoRIM` hashes'],
            ['`Crypto & Sanitize`', '§12.1/4.4 · `SEC-2/7/52`, `NVMe-AD-7/8`', '`AES-256-GCM`/`XTS` · `FIPS 140-3`', 'HW encryption; v2.7 FIPS descriptor (`00h/0002h`); `Sanitize` Block/Overwrite/Crypto + Media Verify'],
            ['`TCG Opal 2.02 SSC`', '§12.5 · `TCG-FEATURE-1..9`, `LOCKING`', 'Opal `2.02 (0203h)` · `K_AES_256`', 'Single User Mode, NS Locking, `≥4` Admins, `≥8` Ranges/Users, `≥10 MiB` DataStore, Shadow MBR off'],
            ['`TCG PSID & PEL DEh`', '§12.5.8 & §4.8.2 · `TCG-PSID`, `TCGHST`', '32 ASCII (`≥160b`) · `LID 0Dh DEh`', 'Non-ambiguous PSID never reconstructable by FW; `≥100` deduped `TCG Activity Events` in PEL'],
            ['`TCG Config Log C7h`', '§4.8.14 · `TCGL-1..23` (v2.7 Expanded)', '512B · Ver `0003h` · GUID `54E02A9D…`', 'State flags (`0`), Activation/Revert counts, expanded 2B object counts, 4B Try/Reset/Err, `TCGL-23`']
          ]
        },
        submodules: [
          { name: 'DICE Hardware RoT & Dual PQC Secure Boot', role: 'Verifies Classical + CNSA 2.0 FW signatures, SVN anti-rollback, and ≥5 key slots in ROM', color: '#047857' },
          { name: 'SPDM 1.4 Attestation & Dual-Bank Cert Engine', role: 'Serves Classical + ML-DSA-87 cert chains and live CoRIM measurements over SMBus/VDM/DOE/I3C', color: '#059669' },
          { name: 'FIPS 140-3 AES-256-GCM / XTS & Sanitize Core', role: 'Executes line-rate HW encryption, Crypto/Block/Overwrite Sanitize, and Media Verification', color: '#0284C7' },
          { name: 'TCG Opal 2.02 TPer & Locking SP Engine', role: 'Manages ≥8 Namespace Locking Ranges, Single User Mode, unreadable K_AES_256, and PSID', color: '#7C3AED' },
          { name: 'TCG Config Log (C7h) & PEL DEh Auditor', role: 'Tracks expanded v2.7 C7h state/error counters and ≥100 persistent TCG Activity Events', color: '#D97706' }
        ],
        connections: [
          { targetId: 'ocp-07', relation: 'MCTP/SMBus/I3C/VDM Transports & Secure Boot SMBus Byte 243' },
          { targetId: 'ocp-02', relation: 'SMART Extended SVN (151:144) & DCLP-13 FIPS Status (C4h)' },
          { targetId: 'nvme-08', relation: 'Related: Base NVMe 2.4 Key Per I/O (KPIO) & Cloud Isolation' }
        ]
      }
    ]
  };
})();
