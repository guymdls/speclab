# SpecLab — Industry Hardware Specifications in 3D Cutaways

Interactive, zero-build engineering reference visualizing modern storage and memory industry specifications through **25 labeled 3D cutaway models**, interactive component callouts, and spec-exact binary/MMIO/log-page layout tables.

**Live Explorer:** https://guymdls.github.io/speclab/  
**Companion Suite:** [Guy Medalsi](https://guymdls.github.io/) · [ArchStack](https://guymdls.github.io/archstack/) · [AIStack](https://guymdls.github.io/aistack/) · [3D NVMe Lab](https://guymdls.github.io/ssd-3d/) · [3D Host ↔ eSSD & NVMe-MI Lab](https://guymdls.github.io/ssd-3d/system.html)

---

## Strictly Separated Specification Tracks

### 1. NVM Express® Base Specification Revision 2.4 (Ratified July 31, 2026)
8 interactive 3D cutaway models (Crimson `#DC2626`) spanning:
- **Principles:** Dual Transport Architecture (PCIe Memory-Based vs. NVMe-oF Message-Based)
- **Topologies:** Storage Entities Hierarchy (Domains, Endurance Groups, Reclaim Groups/RUHs, Namespaces), Dual-Port HA & ANA + Flexible Data Placement (FDP), and Rev. 2.4 Cloud Capabilities (Host-Managed Live Migration, Dispersed Namespaces, Key Per I/O, Controller Data Queue)
- **Commands & Queues:** Circular Submission/Completion Queue Rings, BAR0 Doorbells, 4-Priority WRR Arbitration & MSI-X; BAR0 Controller Properties, 3-Level Reset State Machine & Admin/Fabrics/I/O Dispatcher
- **Binary & Memory Layouts:** 64-Byte SQE (16 Dwords) & 16-Byte CQE (4 Dwords) Bitfield Structures; PRP Page Lists vs. Byte-Granular Chained SGL Descriptors

### 2. OCP High Bandwidth Flash (HBF™) Architecture Specification v0.7.0 Final
8 interactive 3D cutaway models (Amber `#D97706`) spanning:
- **Principles:** AI Memory Tier Positioning (HBM + HBF + Enterprise NVMe SSD); Internal Flash Geometry (`Die → Plane → Block → 4 KiB Page → Sense Buffers`)
- **Topologies:** 16-Hi 3D NAND CBA Stack with Copper TSVs & Logic Base Die; UCIe Chiplet SiP Interconnect (PHY / D2D Adapter / AXI Streaming)
- **Commands & Data Paths:** Asymmetric AXI-over-UCIe Read Fast Path vs. SRAM Write Assembly Buffers (WAB)
- **Layouts, Reliability & Thermals:** 16 Independent Channels & Interleaving Math (`c = ⌊x / I⌋ mod C`); Base Die ECC (`0x4` UECC / `0x5` CECC), Patrol Refresh, Zone Remap (`0x08`), `MAXPEC`/`AVGPEC` & 1025-bit `REDCAP` MMIO `0x14C` (`0x0A`); Vertical Thermal Ladder (`RTT` / `LTT` / `STT` / `CATTRIP`, `Status 0x9`) & AI Workload Placement

### 3. OCP Datacenter NVMe® SSD Specification Version 2.7 (Published Jan 2026 · 253 pp)
8 interactive 3D cutaway models (Emerald `#059669`) spanning:
- **Platform, Form Factors & Compliance:** Hyperscale datacenter eSSD architecture (`E1.S`, `E1.L`, `E3.S`, `E3.L`), `PCIe Gen5`/`Gen6` host interface, power states, thermal throttling (`TMT1`/`TMT2`), Flexible Data Placement (`FDP`), and deterministic Power-Loss Protection (`PLP`) holdup
- **OCP Log Pages, Features & Fleet Telemetry:** SMART / Cloud Health (`0xC0`), Error Recovery (`0xC1`), Error Injection (`0xC2`) & OCP Features, Latency Monitor (`0xC3`), Device Capabilities (`0xC4`), Unsupported Requirements (`0xC5`), Hardware Component (`0xC6`), TCG Configuration (`0xC7`), and Telemetry / String Log (`0xC9`)
- **Out-of-Band Management & Security:** Host ↔ BMC `NVMe-MI` management & Vital Product Data (`VPD`) over `SMBus`/`I2C`/`I3C` and `MCTP` over `PCIe VDM`, Hardware Root of Trust (`Secure Boot`, `SPDM` attestation), `TCG Opal`/`Ruby`, and `Sanitize` compliance

---

## Local Usage

Zero build step and zero runtime dependencies — open `index.html` directly in any modern browser or serve statically:

```bash
python3 -m http.server 8080
```
