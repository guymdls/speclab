/* =====================================================================
   SpecLab — OCP Datacenter NVMe SSD Spec v2.7 3D Cutaway Callouts
   9 3D cutaway plates (ocp-00 .. ocp-08), 1344x756 (16:9).
   Classic script (no ES modules), works on file:// and HTTPS.
   Loaded before js/annotations.js; mounts onto window.ATLAS_LABELS.
   ===================================================================== */
(function () {
  'use strict';

  window.ATLAS_LABELS = window.ATLAS_LABELS || {};

  /* -------------------------------------------------------------------
     ocp-00: OCP Datacenter NVMe SSD (DSSD) Big-Picture Fleet Concept
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-00'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 40.2, y: 22.8, lx: 28.5, ly: 11.5, align: 'left',
        label: 'Hyperscale Host & nvme-cli',
        sub: 'Linux host, PCIe Gen5/6 & plug-in (§18)'
      },
      {
        n: 2, x: 48.2, y: 37.3, lx: 24.5, ly: 25.5, align: 'left',
        label: 'In-Band PCIe & NVMe 2.2+ Core',
        sub: '≥1,023 queues, UUID 17h & Inj (§4)'
      },
      {
        n: 3, x: 24.8, y: 39.2, lx: 15.5, ly: 52.0, align: 'left',
        label: 'OCP DC-SCM BMC & Redfish',
        sub: 'Host-isolated fleet OOB ctrl (§11)'
      },
      {
        n: 4, x: 34.1, y: 48.7, lx: 22.0, ly: 70.5, align: 'left',
        label: 'OOB NVMe-MI Bus & VPD',
        sub: 'MCTP over SMBus/I2C/I3C & FRU (§11)'
      },
      {
        n: 5, x: 42.3, y: 48.5, lx: 35.5, ly: 87.5, align: 'left',
        label: 'Zero-Trust Security Core',
        sub: 'DICE RoT, PQC Boot, SPDM & TCG (§12)'
      },
      {
        n: 6, x: 58.1, y: 33.6, lx: 69.0, ly: 12.5, align: 'right',
        label: 'Standardized EDSFF & Profiles',
        sub: 'M.2/E1/E3/E2/U.2 & A/B profiles (§10,13)'
      },
      {
        n: 7, x: 60.0, y: 47.1, lx: 78.5, ly: 27.5, align: 'right',
        label: 'PLP, FDP NAND & Thermal',
        sub: 'Hold-up caps, DIF/DIX & 77°C/85°C (§6–9)'
      },
      {
        n: 8, x: 72.0, y: 48.4, lx: 79.5, ly: 51.0, align: 'right',
        label: 'Hyperscale Fleet Collector',
        sub: 'Vendor-agnostic fleet automation'
      },
      {
        n: 9, x: 50.9, y: 55.2, lx: 71.5, ly: 83.5, align: 'right',
        label: 'Unified Observability Bay',
        sub: 'Logs C0h–CAh, Latency C3h & 16 FIFOs'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-01: OCP DSSD Compliance Stack & EDSFF / U.2 / M.2 Form Factors
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-01'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 27.3, y: 45.0, lx: 22.0, ly: 39.5, align: 'left',
        label: 'M.2 NVMe Module',
        sub: 'PCIe M.2 22x80/110 (§10.4)'
      },
      {
        n: 2, x: 34.8, y: 34.5, lx: 24.5, ly: 25.5, align: 'left',
        label: 'EDSFF E1.S Ruler',
        sub: 'SFF-TA-1006 1U ruler (§10.5)'
      },
      {
        n: 3, x: 42.5, y: 17.5, lx: 32.5, ly: 10.5, align: 'left',
        label: 'EDSFF E1.L High-Density',
        sub: 'SFF-TA-1007 long ruler (§10.6)'
      },
      {
        n: 4, x: 53.0, y: 48.0, lx: 64.5, ly: 88.0, align: 'right',
        label: 'EDSFF E3.S Enterprise',
        sub: 'SFF-TA-1008 Gen5/6 1T (§10.7)'
      },
      {
        n: 5, x: 61.5, y: 42.0, lx: 75.5, ly: 72.5, align: 'right',
        label: 'EDSFF E2 (New v2.7)',
        sub: 'SFF-TA-1042 high-cap (§10.9)'
      },
      {
        n: 6, x: 70.0, y: 26.5, lx: 77.0, ly: 28.0, align: 'right',
        label: 'SFF-8639 U.2 / U.3',
        sub: '2.5-inch dual-port drive (§10.8)'
      },
      {
        n: 7, x: 43.5, y: 76.0, lx: 29.0, ly: 86.0, align: 'left',
        label: '3-Tier Compliance Stack',
        sub: 'NVMe 2.2 → OCP 2.7 → Profile'
      },
      {
        n: 8, x: 52.5, y: 16.5, lx: 75.5, ly: 9.5, align: 'right',
        label: 'Power Delivery Rail',
        sub: '10W–70W MAP & ≤5W idle (§10.3)'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-02: OCP DSSD Log Page Stack (C0h–C9h) & 512B SMART Extended
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-02'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 13.0, y: 59.5, lx: 22.5, ly: 86.0, align: 'left',
        label: 'NVMe Admin Log Engine',
        sub: 'CNS 17h UUID log dispatch'
      },
      {
        n: 2, x: 38.5, y: 44.5, lx: 44.0, ly: 10.5, align: 'right',
        label: '8-Tier OCP Log Stack',
        sub: 'C0h–C9h DSSD log page vault'
      },
      {
        n: 3, x: 31.0, y: 79.0, lx: 40.5, ly: 90.0, align: 'right',
        label: 'SMART Extended Base',
        sub: 'LID C0h · 512B binary layout'
      },
      {
        n: 4, x: 30.5, y: 17.5, lx: 23.0, ly: 11.0, align: 'left',
        label: 'Telemetry String Top',
        sub: 'LID C9h ASCII string decoder'
      },
      {
        n: 5, x: 70.5, y: 41.0, lx: 74.5, ly: 10.5, align: 'right',
        label: 'Media Units R/W Banks',
        sub: 'C0h bytes 0–31 R/W counters'
      },
      {
        n: 6, x: 65.5, y: 46.5, lx: 62.0, ly: 24.5, align: 'left',
        label: 'Bad NAND & XOR Banks',
        sub: 'User/sys block & XOR counters'
      },
      {
        n: 7, x: 81.8, y: 53.5, lx: 77.5, ly: 25.0, align: 'right',
        label: 'Thermal & PCIe Errors',
        sub: 'Throttle & corr error counters'
      },
      {
        n: 8, x: 77.0, y: 60.5, lx: 77.5, ly: 75.5, align: 'right',
        label: 'PLP Cap Health Cells',
        sub: 'Hold-up capacitor telemetry'
      },
      {
        n: 9, x: 71.0, y: 71.5, lx: 75.0, ly: 90.0, align: 'right',
        label: 'Log Page GUID Seal',
        sub: 'GUID AFD514C9…AFC5'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-03: Hardware Latency Monitor (LID C3h), Buckets & CAh Capture
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-03'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 14.5, y: 46.5, lx: 24.5, ly: 27.5, align: 'left',
        label: 'Read / Write / Trim Lanes',
        sub: '3 tracked I/O command classes'
      },
      {
        n: 2, x: 31.0, y: 62.5, lx: 23.5, ly: 78.0, align: 'left',
        label: 'Latency Timer Gate',
        sub: 'Thresholds A / B / C comparator'
      },
      {
        n: 3, x: 39.5, y: 25.0, lx: 28.0, ly: 11.0, align: 'left',
        label: 'Active Bucket 0',
        sub: 'Nominal low-latency tier'
      },
      {
        n: 4, x: 46.5, y: 31.0, lx: 47.5, ly: 9.5, align: 'right',
        label: 'Active Buckets 1–2',
        sub: 'Mid & elevated latency tiers'
      },
      {
        n: 5, x: 58.5, y: 49.0, lx: 48.5, ly: 90.5, align: 'left',
        label: 'Active Bucket 3',
        sub: 'Tail-latency spike outlier tier'
      },
      {
        n: 6, x: 75.5, y: 34.5, lx: 74.5, ly: 9.5, align: 'right',
        label: 'Static Snapshot Vault',
        sub: 'Latched LID C3h rollover copy'
      },
      {
        n: 7, x: 83.0, y: 37.5, lx: 82.5, ly: 23.0, align: 'right',
        label: 'Timestamp Crystal',
        sub: 'Trigger epoch stamp'
      },
      {
        n: 8, x: 67.3, y: 63.0, lx: 56.5, ly: 90.5, align: 'right',
        label: 'Debug Trigger Beacon',
        sub: 'Auto-capture CAh on spike'
      },
      {
        n: 9, x: 80.0, y: 73.0, lx: 80.5, ly: 90.5, align: 'right',
        label: 'NV Persistence Cell',
        sub: 'Survives power cycle'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-04: Telemetry Architecture — DA1/DA2, Event FIFOs & C9h Decoder
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-04'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 20.0, y: 57.5, lx: 23.0, ly: 35.5, align: 'left',
        label: 'Debug Profile Selector',
        sub: 'FID C8h active debug profile'
      },
      {
        n: 2, x: 27.5, y: 62.5, lx: 25.0, ly: 76.5, align: 'left',
        label: '512B Header & Reason ID',
        sub: '128B trigger reason code'
      },
      {
        n: 3, x: 40.5, y: 34.0, lx: 29.0, ly: 13.5, align: 'left',
        label: 'DA1: Stat Descriptors',
        sub: 'STATI-* live telemetry metrics'
      },
      {
        n: 4, x: 41.8, y: 56.5, lx: 35.0, ly: 90.0, align: 'left',
        label: 'Context Stat Clusters',
        sub: 'New in v2.7 (§4.9.12)'
      },
      {
        n: 5, x: 59.5, y: 35.0, lx: 73.5, ly: 13.5, align: 'right',
        label: 'DA2: PCIe / NVMe FIFOs',
        sub: 'Protocol event ring buffers'
      },
      {
        n: 6, x: 61.5, y: 48.5, lx: 74.5, ly: 29.5, align: 'right',
        label: 'Assert / Thermal FIFOs',
        sub: 'Assert, thermal & media rings'
      },
      {
        n: 7, x: 57.5, y: 63.0, lx: 68.0, ly: 90.0, align: 'right',
        label: 'SMBus / I3C / MCTP FIFOs',
        sub: 'New v2.7 OOB debug rings'
      },
      {
        n: 8, x: 79.2, y: 56.0, lx: 78.0, ly: 75.5, align: 'right',
        label: 'Telemetry String Log',
        sub: 'LID C9h ASCII symbol map'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-05: DSSD Features (C0h–CBh), Fault Injection & Panic Recovery
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-05'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 24.5, y: 37.5, lx: 23.5, ly: 25.5, align: 'left',
        label: 'Event Injection Console',
        sub: 'FID C0h · 4 fault types'
      },
      {
        n: 2, x: 36.2, y: 64.5, lx: 24.5, ly: 75.0, align: 'left',
        label: 'Single-Event Interlock',
        sub: 'v2.7 one-shot trigger gate'
      },
      {
        n: 3, x: 46.5, y: 41.0, lx: 43.0, ly: 10.0, align: 'left',
        label: 'SSD Controller Core',
        sub: 'Fault & recovery target IC'
      },
      {
        n: 4, x: 50.5, y: 49.5, lx: 36.5, ly: 90.0, align: 'left',
        label: 'Panic Reset Gate',
        sub: '5-stage recovery escalation'
      },
      {
        n: 5, x: 62.5, y: 65.5, lx: 69.5, ly: 89.5, align: 'right',
        label: 'Error Recovery Buffer',
        sub: 'LID C1h reset action log'
      },
      {
        n: 6, x: 58.0, y: 25.0, lx: 68.0, ly: 11.5, align: 'right',
        label: 'DSSD Power State Dial',
        sub: 'FID C7h active TDP limit'
      },
      {
        n: 7, x: 67.5, y: 35.5, lx: 75.0, ly: 26.5, align: 'right',
        label: 'Idle Wake-Up Timer',
        sub: 'New v2.7 FID CAh timer'
      },
      {
        n: 8, x: 76.5, y: 46.5, lx: 77.5, ly: 73.5, align: 'right',
        label: 'Max PCIe Config Gate',
        sub: 'New v2.7 FID CBh link cap'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-06: PLP Capacitors, Thermal Throttling & OCP FDP + DIF/DIX
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-06'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 18.5, y: 52.5, lx: 22.5, ly: 73.5, align: 'left',
        label: 'Power-Fail Breaker',
        sub: '12V rail drop trigger'
      },
      {
        n: 2, x: 25.5, y: 42.5, lx: 22.0, ly: 38.0, align: 'left',
        label: 'PLP Capacitor Bank',
        sub: 'Hold-up energy reserve (§7.8)'
      },
      {
        n: 3, x: 33.8, y: 44.5, lx: 26.5, ly: 24.5, align: 'left',
        label: 'PLP Health Monitor',
        sub: 'FID C6h / C2h cap health'
      },
      {
        n: 4, x: 42.5, y: 30.0, lx: 34.5, ly: 11.0, align: 'left',
        label: 'DRAM Write Cache',
        sub: 'In-flight volatile user data'
      },
      {
        n: 5, x: 35.5, y: 61.0, lx: 34.0, ly: 89.5, align: 'left',
        label: 'Emergency Flush Path',
        sub: 'Power-fail DRAM commit bus'
      },
      {
        n: 6, x: 49.5, y: 61.0, lx: 61.5, ly: 90.5, align: 'right',
        label: 'OCP FDP Streams',
        sub: 'Segregated RU write lanes'
      },
      {
        n: 7, x: 62.5, y: 60.5, lx: 72.5, ly: 77.5, align: 'right',
        label: 'DIF / DIX Checksums',
        sub: 'New v2.7 §6.3 PI rings'
      },
      {
        n: 8, x: 68.0, y: 34.5, lx: 73.5, ly: 10.5, align: 'right',
        label: 'Heatsink & Probes',
        sub: 'Composite temp sensors (§9.3)'
      },
      {
        n: 9, x: 78.0, y: 38.0, lx: 76.8, ly: 63.5, align: 'right',
        label: 'Thermal Throttle Valve',
        sub: 'Throttle → shutdown (§9)'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-07: NVMe-MI Out-of-Band BMC, MCTP/I3C, FRU VPD & DSSD AENs
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-07'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 31.8, y: 36.5, lx: 29.0, ly: 12.0, align: 'left',
        label: 'Host CPU / PCIe In-Band',
        sub: 'Isolated host data plane'
      },
      {
        n: 2, x: 26.2, y: 63.0, lx: 23.0, ly: 77.5, align: 'left',
        label: 'BMC OCP DC-SCM Card',
        sub: 'OOB management host card'
      },
      {
        n: 3, x: 13.5, y: 52.5, lx: 24.5, ly: 27.5, align: 'left',
        label: 'Redfish / NC-SI Port',
        sub: 'Remote fleet Ethernet access'
      },
      {
        n: 4, x: 39.5, y: 67.5, lx: 44.5, ly: 90.5, align: 'left',
        label: 'MCTP Packetizer',
        sub: 'NVMe-MI transport framing'
      },
      {
        n: 5, x: 55.0, y: 56.5, lx: 76.5, ly: 90.5, align: 'right',
        label: 'SMBus / I2C / I3C Bus',
        sub: 'Dedicated OOB sideband rail'
      },
      {
        n: 6, x: 50.8, y: 69.0, lx: 51.5, ly: 90.5, align: 'right',
        label: 'VPD / FRU EEPROM',
        sub: 'IPMI asset identity (§11.4)'
      },
      {
        n: 7, x: 59.5, y: 49.5, lx: 60.0, ly: 11.5, align: 'left',
        label: 'NVMe-MI Endpoint',
        sub: 'Target OOB command handler'
      },
      {
        n: 8, x: 69.0, y: 56.0, lx: 77.5, ly: 75.5, align: 'right',
        label: 'Basic Mgmt Status Regs',
        sub: 'Appendix A bytes 00h–07h'
      },
      {
        n: 9, x: 75.8, y: 48.0, lx: 76.0, ly: 12.0, align: 'right',
        label: 'DSSD Async Event Beacon',
        sub: 'New v2.7 §4.4.4 / C9h AEN'
      }
    ]
  };

  /* -------------------------------------------------------------------
     ocp-08: Hardware RoT, Secure Boot, SPDM 1.4, AES-XTS & TCG Opal
     ------------------------------------------------------------------- */
  window.ATLAS_LABELS['ocp-08'] = {
    imageW: 1344,
    imageH: 756,
    items: [
      {
        n: 1, x: 45.5, y: 50.5, lx: 36.0, ly: 26.5, align: 'left',
        label: 'Immutable Hardware RoT',
        sub: 'Controller trust anchor'
      },
      {
        n: 2, x: 50.0, y: 20.0, lx: 37.0, ly: 11.0, align: 'left',
        label: 'Signed Secure Boot',
        sub: 'ROM → Boot → FW (§12.2)'
      },
      {
        n: 3, x: 24.0, y: 60.5, lx: 23.0, ly: 76.0, align: 'left',
        label: 'DMTF SPDM Engine',
        sub: 'Attestation verifier (§12.3)'
      },
      {
        n: 4, x: 27.5, y: 48.0, lx: 22.5, ly: 41.5, align: 'left',
        label: 'X.509 Device Certs',
        sub: 'Hardware identity chain'
      },
      {
        n: 5, x: 33.2, y: 57.5, lx: 34.0, ly: 90.0, align: 'left',
        label: 'FW Measurement Hashes',
        sub: 'Signed digest registers'
      },
      {
        n: 6, x: 60.5, y: 66.0, lx: 67.5, ly: 90.0, align: 'right',
        label: 'Inline AES-256-XTS',
        sub: 'Line-rate media encryption'
      },
      {
        n: 7, x: 65.5, y: 34.0, lx: 70.0, ly: 12.0, align: 'right',
        label: 'TCG Opal 2.02 Ranges',
        sub: '4 locked zones · LID C7h'
      },
      {
        n: 8, x: 69.8, y: 57.0, lx: 74.5, ly: 75.0, align: 'right',
        label: 'PSID Override Key',
        sub: 'Factory revert key (§12.5.8)'
      },
      {
        n: 9, x: 77.0, y: 49.5, lx: 77.5, ly: 27.0, align: 'right',
        label: 'Sanitize / Crypto-Erase',
        sub: 'Purge verification (§4.4)'
      }
    ]
  };
})();
