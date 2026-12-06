/**
 * Original CompTIA A+ V15 practice items aligned to official exam objectives:
 * Core 1 220-1201 and Core 2 220-1202.
 * Not CompTIA exam content. Not a brain dump. Independent study aid only.
 */
window.AP_QUESTIONS = [
  // ——— Core 1 · Mobile Devices (13%) ———
  {
    id: "v15-c1-m01",
    core: 1,
    domain: "Mobile Devices",
    question:
      "A technician replaces a laptop Wi-Fi card. After reassembly, Wi-Fi signal strength is very weak even next to the access point. Wired Ethernet works normally. Which step most likely fixes the issue?",
    choices: [
      "Reconnect the Wi-Fi antenna leads to the card",
      "Disable Secure Boot in UEFI",
      "Format the SSD as FAT32",
      "Change the default gateway to 127.0.0.1"
    ],
    answer: 0,
    explanation:
      "Laptop wireless cards depend on antenna cables snapped onto the module. Loose or disconnected antennas cause extremely weak RF even when the card enumerates."
  },
  {
    id: "v15-c1-m02",
    core: 1,
    domain: "Mobile Devices",
    question:
      "A company issues phones that must enforce encryption, remote wipe, and approved app lists for both corporate and BYOD devices. Which solution best meets this requirement?",
    choices: [
      "Mobile device management (MDM)",
      "APIPA addressing",
      "RAID 1 on the phone storage",
      "Disabling Bluetooth permanently with no policy"
    ],
    answer: 0,
    explanation:
      "MDM applies configuration profiles and security policies across corporate and BYOD fleets, including encryption and remote wipe."
  },
  {
    id: "v15-c1-m03",
    core: 1,
    domain: "Mobile Devices",
    question:
      "A user wants contactless payments and badge tap-ins from a smartphone held a few centimeters from a reader. Which technology is primarily used?",
    choices: ["NFC", "RFID at warehouse aisle range", "Satellite GNSS only", "IRDA serial"],
    answer: 0,
    explanation:
      "Near-field communication is designed for very short-range tap interactions such as payments and access."
  },
  {
    id: "v15-c1-m04",
    core: 1,
    domain: "Mobile Devices",
    question:
      "A traveler enables a phone hotspot so a laptop can share the phone’s 5G data. After connecting, the laptop shows Internet access but large sync jobs fail with carrier notices. What should the technician check first?",
    choices: [
      "Cellular data caps / hotspot metering on the carrier plan",
      "Whether the laptop CMOS battery is dead",
      "Whether DisplayPort DSC is enabled",
      "Whether the SSD is SATA or NVMe"
    ],
    answer: 0,
    explanation:
      "Hotspot use often counts against metered cellular data. Caps and plan limits commonly interrupt large transfers."
  },
  {
    id: "v15-c1-m05",
    core: 1,
    domain: "Mobile Devices",
    question:
      "While pairing Bluetooth earbuds, the phone discovers the device but pairing fails until a code is entered on both sides. What is the technician validating?",
    choices: [
      "PIN/passkey confirmation during pairing",
      "DHCP reservation on the AP",
      "IMAP authentication",
      "RAID stripe size"
    ],
    answer: 0,
    explanation:
      "Bluetooth pairing often requires entering or confirming a PIN/passkey, then testing connectivity."
  },
  {
    id: "v15-c1-m06",
    core: 1,
    domain: "Mobile Devices",
    question:
      "A laptop battery is swollen and the trackpad no longer clicks evenly. What is the safest next action?",
    choices: [
      "Power down, do not charge, and arrange proper battery replacement/disposal",
      "Puncture the pack to relieve pressure",
      "Keep charging overnight to recalibrate",
      "Bake the pack to reshape it"
    ],
    answer: 0,
    explanation:
      "Swollen lithium batteries are a safety hazard. Stop using/charging and replace/dispose per procedure."
  },

  // ——— Core 1 · Networking (23%) ———
  {
    id: "v15-c1-n01",
    core: 1,
    domain: "Networking",
    question: "Which default port does SSH use?",
    choices: ["22", "23", "25", "389"],
    answer: 0,
    explanation: "SSH uses TCP 22. Telnet is 23, SMTP 25, LDAP 389."
  },
  {
    id: "v15-c1-n02",
    core: 1,
    domain: "Networking",
    question:
      "A help desk ticket says users can ping 8.8.8.8 but cannot browse by hostname. Which service should be verified first on the client or DHCP options?",
    choices: ["DNS", "SMTP", "NTP stratum only", "Syslog facility"],
    answer: 0,
    explanation:
      "IP connectivity with failed name resolution points to DNS configuration or reachability."
  },
  {
    id: "v15-c1-n03",
    core: 1,
    domain: "Networking",
    question:
      "Which wireless frequency bands are explicitly in current A+ networking objectives, including newer spectrum used by Wi-Fi 6E-class gear?",
    choices: [
      "2.4 GHz, 5 GHz, and 6 GHz",
      "900 MHz only",
      "60 GHz exclusively",
      "HF shortwave only"
    ],
    answer: 0,
    explanation:
      "Official objectives list 2.4 GHz, 5 GHz, and 6 GHz wireless frequencies."
  },
  {
    id: "v15-c1-n04",
    core: 1,
    domain: "Networking",
    question:
      "A fiber ISP installs a device that converts the optical drop to Ethernet for the customer router. What is this CPE commonly called in A+ objectives?",
    choices: ["Optical network terminal (ONT)", "Punchdown block", "Loopback plug", "Toner probe"],
    answer: 0,
    explanation:
      "An ONT terminates the fiber optic link and presents Ethernet (or similar) to the customer network."
  },
  {
    id: "v15-c1-n05",
    core: 1,
    domain: "Networking",
    question:
      "Which DNS record type maps a hostname to an IPv6 address?",
    choices: ["AAAA", "A", "MX", "CNAME"],
    answer: 0,
    explanation: "AAAA is IPv6 address mapping. A is IPv4. MX is mail. CNAME is an alias."
  },
  {
    id: "v15-c1-n06",
    core: 1,
    domain: "Networking",
    question:
      "A mail admin adds SPF, DKIM, and DMARC TXT records. What problem are these primarily addressing?",
    choices: [
      "Email spoofing / spam authentication for the domain",
      "Wireless channel width",
      "RAID rebuild speed",
      "GPU thermal throttling"
    ],
    answer: 0,
    explanation:
      "SPF, DKIM, and DMARC are DNS-based email authentication controls used in spam/spoof management."
  },
  {
    id: "v15-c1-n07",
    core: 1,
    domain: "Networking",
    question:
      "Which device forwards frames based on MAC addresses within a LAN segment?",
    choices: ["Layer 2 switch", "Cable modem exclusively", "DSL filter", "Patch panel alone"],
    answer: 0,
    explanation:
      "Switches learn MAC addresses and forward to the correct port. Patch panels are passive."
  },
  {
    id: "v15-c1-n08",
    core: 1,
    domain: "Networking",
    question:
      "A SOHO needs cameras powered over the same Ethernet run. Which feature/standard family is required on the switch or injector?",
    choices: ["Power over Ethernet (PoE)", "NFC pairing", "APIPA", "SMTP AUTH"],
    answer: 0,
    explanation:
      "PoE delivers power and data over Ethernet to devices such as cameras and APs."
  },
  {
    id: "v15-c1-n09",
    core: 1,
    domain: "Networking",
    question:
      "A Windows client cannot reach DHCP and configures 169.254.x.x. What addressing is this?",
    choices: ["APIPA", "Public routable IPv4", "RFC1918 10/8 exclusively", "Link-local IPv6 only"],
    answer: 0,
    explanation:
      "Automatic Private IP Addressing (APIPA) uses 169.254.0.0/16 when DHCP fails."
  },
  {
    id: "v15-c1-n10",
    core: 1,
    domain: "Networking",
    question:
      "Which tool helps identify the correct cable pair in a bundle by sending a tone that a probe can detect?",
    choices: ["Toner probe", "Crimper", "Loopback plug", "Punchdown tool only"],
    answer: 0,
    explanation:
      "A toner and probe pair traces cables through walls and bundles."
  },
  {
    id: "v15-c1-n11",
    core: 1,
    domain: "Networking",
    question:
      "Compared with UDP, which statement best describes TCP for A+ purposes?",
    choices: [
      "TCP is connection-oriented and provides reliable, ordered delivery",
      "TCP never uses ports",
      "TCP cannot be used for HTTPS",
      "TCP is only for DNS queries"
    ],
    answer: 0,
    explanation:
      "TCP establishes connections and guarantees ordered delivery; UDP is connectionless."
  },
  {
    id: "v15-c1-n12",
    core: 1,
    domain: "Networking",
    question: "Which port is used by RDP by default?",
    choices: ["3389", "445", "143", "67"],
    answer: 0,
    explanation: "RDP uses 3389. SMB is 445, IMAP 143, DHCP 67/68."
  },
  {
    id: "v15-c1-n13",
    core: 1,
    domain: "Networking",
    question:
      "An appliance that combines firewall, intrusion prevention, and content filtering for a small office is best described as:",
    choices: ["UTM", "SAN", "ONT punch block", "Mini-LED inverter"],
    answer: 0,
    explanation:
      "Unified threat management appliances bundle multiple security functions."
  },

  // ——— Core 1 · Hardware (25%) ———
  {
    id: "v15-c1-h01",
    core: 1,
    domain: "Hardware",
    question:
      "A build needs the fastest common consumer SSD interface on a modern desktop motherboard. Which combination fits best?",
    choices: [
      "M.2 NVMe over PCIe",
      "USB 2.0 flash drive",
      "PATA/IDE 40-pin",
      "Floppy 1.44 MB"
    ],
    answer: 0,
    explanation:
      "NVMe SSDs on M.2/PCIe deliver far higher throughput than SATA or legacy interfaces."
  },
  {
    id: "v15-c1-h02",
    core: 1,
    domain: "Hardware",
    question:
      "Which RAM form factor is typically used in laptops?",
    choices: ["SODIMM", "ATX 24-pin", "RG-6", "LGA 1700"],
    answer: 0,
    explanation: "Laptops generally use SODIMM modules; desktops use full-size DIMMs."
  },
  {
    id: "v15-c1-h03",
    core: 1,
    domain: "Hardware",
    question:
      "A server requires memory that can detect and correct single-bit errors. Which RAM type is required?",
    choices: ["ECC", "Non-ECC unbuffered only", "VRAM for the GPU only", "Optane cache exclusively"],
    answer: 0,
    explanation: "ECC RAM provides error detection/correction used in many servers/workstations."
  },
  {
    id: "v15-c1-h04",
    core: 1,
    domain: "Hardware",
    question:
      "Which RAID level provides striping with parity across three or more disks (single parity) and can survive one disk failure?",
    choices: ["RAID 5", "RAID 0", "RAID 1", "JBOD spanning only"],
    answer: 0,
    explanation:
      "RAID 5 stripes with distributed parity and tolerates one disk failure. RAID 0 has no redundancy."
  },
  {
    id: "v15-c1-h05",
    core: 1,
    domain: "Hardware",
    question:
      "A technician enables Secure Boot and confirms TPM is present before installing Windows 11. Which firmware interface is expected?",
    choices: ["UEFI", "Legacy BIOS-only with CSM forced forever", "MS-DOS CONFIG.SYS", "PXE disabled permanently"],
    answer: 0,
    explanation:
      "Windows 11 class installs expect UEFI with Secure Boot and TPM support."
  },
  {
    id: "v15-c1-h06",
    core: 1,
    domain: "Hardware",
    question:
      "Which display technology lights each pixel independently and often shows deeper blacks than typical LCD panels?",
    choices: ["OLED", "TN LCD only", "CRT shadow mask", "Plasma with inverter CCFL exclusively"],
    answer: 0,
    explanation:
      "OLED pixels emit their own light, enabling true blacks versus backlit LCD variants (IPS/TN/VA)."
  },
  {
    id: "v15-c1-h07",
    core: 1,
    domain: "Hardware",
    question:
      "A laser printer needs a maintenance kit after high page counts. Which components are commonly included?",
    choices: [
      "Fuser assembly and rollers (kit varies by model)",
      "Only a new HDMI cable",
      "Only DDR5 SODIMMs",
      "Only an ONT transceiver"
    ],
    answer: 0,
    explanation:
      "Laser maintenance kits typically include fuser and feed/transfer rollers per manufacturer guidance."
  },
  {
    id: "v15-c1-h08",
    core: 1,
    domain: "Hardware",
    question:
      "Which motherboard form factor is generally the smallest among ATX, microATX, and Mini-ITX?",
    choices: ["Mini-ITX", "ATX", "EATX", "SSI EEB"],
    answer: 0,
    explanation: "Mini-ITX is the compact ITX-class board commonly compared in A+ hardware."
  },
  {
    id: "v15-c1-h09",
    core: 1,
    domain: "Hardware",
    question:
      "A modular PSU is preferred for a clean build. What is the main advantage?",
    choices: [
      "Unused cables can be omitted to improve airflow and cable management",
      "It increases RAM frequency automatically",
      "It removes the need for a CPU cooler",
      "It converts fiber to Ethernet"
    ],
    answer: 0,
    explanation:
      "Modular supplies let you attach only needed cables, reducing clutter."
  },
  {
    id: "v15-c1-h10",
    core: 1,
    domain: "Hardware",
    question:
      "Which connector is standard for copper Ethernet patch cables?",
    choices: ["RJ45", "RJ11 only", "F-type coax only", "Molex 4-pin"],
    answer: 0,
    explanation: "Ethernet UTP/STP patch cords use RJ45. RJ11 is telephone-scale."
  },
  {
    id: "v15-c1-h11",
    core: 1,
    domain: "Hardware",
    question:
      "A workstation CPU overheats under load after a cooler swap. Idle looks fine briefly. What should be verified first?",
    choices: [
      "Thermal paste application and cooler mounting pressure",
      "DNS suffix search list",
      "Printer tray orientation",
      "DKIM alignment"
    ],
    answer: 0,
    explanation:
      "Poor contact or missing paste after a cooler install commonly causes load thermal shutdowns."
  },
  {
    id: "v15-c1-h12",
    core: 1,
    domain: "Hardware",
    question:
      "Which cable type is appropriate for a cable-modem wall drop?",
    choices: ["Coaxial (often RG-6) with F-type", "Cat 6 only for the coax plant", "DisplayPort", "Thunderbolt 4 exclusively"],
    answer: 0,
    explanation: "Cable Internet/TV drops use coaxial cabling, commonly RG-6 with F-type connectors."
  },

  // ——— Core 1 · Virtualization and Cloud (11%) ———
  {
    id: "v15-c1-v01",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question:
      "A hypervisor installed as an application on top of Windows is which type?",
    choices: ["Type 2", "Type 1 bare-metal", "Container runtime only", "ONT bridge"],
    answer: 0,
    explanation: "Type 2 hypervisors run on a host OS; Type 1 runs on bare metal."
  },
  {
    id: "v15-c1-v02",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question:
      "A developer needs lightweight isolation sharing the host kernel rather than full guest OSes. Which technology fits?",
    choices: ["Containers", "RAID 0", "Cold spare PSU", "VGA splitter"],
    answer: 0,
    explanation: "Containers package apps/dependencies while sharing the host OS kernel."
  },
  {
    id: "v15-c1-v03",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question:
      "Users access a full desktop hosted in the datacenter from thin clients. Which model is this?",
    choices: ["VDI", "APIPA", "Punchdown", "Impact printing"],
    answer: 0,
    explanation: "Virtual Desktop Infrastructure hosts desktops centrally for remote clients."
  },
  {
    id: "v15-c1-v04",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question:
      "Which cloud model provides a complete application to consumers who do not manage OS or hardware?",
    choices: ["SaaS", "IaaS", "Bare-metal colo only", "PaaS database engines exclusively"],
    answer: 0,
    explanation: "Software as a Service delivers the application itself (email, office suites, etc.)."
  },
  {
    id: "v15-c1-v05",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question:
      "Which cloud characteristic describes automatically growing or shrinking capacity with demand?",
    choices: ["Elasticity / rapid elasticity", "Metered toner", "Static DHCP only", "CSM legacy boot"],
    answer: 0,
    explanation: "Elasticity is the ability to scale resources up and down quickly."
  },
  {
    id: "v15-c1-v06",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question:
      "A lab VM is used to safely open suspicious files without risking the host. This purpose is best described as a:",
    choices: ["Sandbox", "Production SCADA PLC", "Hardware RAID controller", "PoE injector"],
    answer: 0,
    explanation: "Sandbox VMs isolate risky activity from production systems."
  },

  // ——— Core 1 · Hardware & Network Troubleshooting (28%) ———
  {
    id: "v15-c1-t01",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "A PC fails POST with beep codes documented as memory failure. What is the best first action?",
    choices: [
      "Reseat/test RAM modules",
      "Reimage via MDM remote wipe",
      "Disable SPF records",
      "Replace the ONT first"
    ],
    answer: 0,
    explanation: "Memory-related POST codes call for reseating, swapping slots, or replacing RAM."
  },
  {
    id: "v15-c1-t02",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "An HDD makes repetitive clicking and the OS reports delayed reads. S.M.A.R.T. shows reallocated sectors rising. What should the technician do?",
    choices: [
      "Back up immediately and plan drive replacement",
      "Ignore S.M.A.R.T. and defrag endlessly",
      "Disable the CMOS battery",
      "Switch DNS to APIPA"
    ],
    answer: 0,
    explanation:
      "Clicking plus S.M.A.R.T. failure indicators mean impending drive failure—protect data and replace."
  },
  {
    id: "v15-c1-t03",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "A projector image is dim and occasionally shuts off after warming up. Which cause is most likely?",
    choices: [
      "Aging/failing projector lamp or overheating protection",
      "Incorrect DHCP scope exclusion",
      "Missing DKIM key",
      "Wrong NTFS compression"
    ],
    answer: 0,
    explanation:
      "Dim output and thermal shutdowns commonly point to lamp life or projector overheating."
  },
  {
    id: "v15-c1-t04",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "Users report intermittent Wi-Fi only in one corner of the office near a dense metal shelf wall. What is a likely cause?",
    choices: [
      "RF interference / obstruction reducing signal",
      "Exhausted toner",
      "Failed ECC scrub",
      "Incorrect print orientation"
    ],
    answer: 0,
    explanation:
      "Metal and distance create dead zones and intermittent wireless connectivity."
  },
  {
    id: "v15-c1-t05",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "VoIP calls sound choppy while large file copies are fine on the same LAN. Latency graphs show spikes. Which symptom family matches?",
    choices: [
      "Jitter / high latency affecting real-time traffic",
      "RAID 1 mirror sync only",
      "Missing default gateway exclusively for HTTPS",
      "GPU artifacting"
    ],
    answer: 0,
    explanation:
      "Voice quality is sensitive to jitter and latency even when bulk throughput seems acceptable."
  },
  {
    id: "v15-c1-t06",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "A laser printer shows a repeating horizontal artifact every few inches on every page. What is the usual culprit?",
    choices: [
      "Damaged drum or roller with a periodic defect",
      "Wrong VLAN voice helper",
      "Expired DHCP reservation name",
      "Disabled TPM"
    ],
    answer: 0,
    explanation:
      "Repeating marks that match roller circumference indicate drum/roller defects."
  },
  {
    id: "v15-c1-t07",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "A phone’s touch input registers offsets (cursor drift) after a screen replacement. What should be tried?",
    choices: [
      "Digitizer/touch calibration or reseat display assembly connectors",
      "Change SMTP banner",
      "Enable RAID 6",
      "Force APIPA"
    ],
    answer: 0,
    explanation:
      "Touch/digitizer issues after display work often need calibration or connector reseating."
  },
  {
    id: "v15-c1-t08",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "A switch port repeatedly goes up/down every few seconds. What is this symptom called?",
    choices: ["Port flapping", "DNS poisoning", "Thermal paste pump-out", "Kerberos skew only"],
    answer: 0,
    explanation:
      "Port flapping is rapid link up/down cycling, often cable, NIC, or negotiation related."
  },
  {
    id: "v15-c1-t09",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "Built-in laptop screen shows lines; an external HDMI monitor is clean. Where is the fault most likely?",
    choices: [
      "Internal panel, display cable, or lid hinges/cable path",
      "The entire Internet backbone",
      "The DHCP server exclusively",
      "The user’s mailbox quota"
    ],
    answer: 0,
    explanation:
      "A clean external display isolates the issue to the internal panel or its cable/connection."
  },
  {
    id: "v15-c1-t10",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question:
      "Print jobs pile up on one PC while other users print fine to the same queue. What is a common first fix?",
    choices: [
      "Restart the local Print Spooler and clear stuck jobs",
      "Replace the core router immediately",
      "Disable all firewalls permanently",
      "Degauss the SSD"
    ],
    answer: 0,
    explanation:
      "A frozen local spooler commonly blocks one client without affecting others."
  },

  // ——— Core 2 · Operating Systems (28%) ———
  {
    id: "v15-c2-o01",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which Windows filesystem is the default for modern internal system drives and supports permissions and encryption features used in enterprise?",
    choices: ["NTFS", "FAT32 only", "exFAT exclusively for OS boot", "ISO9660"],
    answer: 0,
    explanation: "NTFS is the standard Windows system volume filesystem."
  },
  {
    id: "v15-c2-o02",
    core: 2,
    domain: "Operating Systems",
    question:
      "A clean Windows 11 install fails on older hardware without TPM. Which requirement is most directly involved?",
    choices: [
      "TPM 2.0 (and UEFI Secure Boot expectations)",
      "Mandatory RAID 6",
      "Mandatory IPv6-only ISP",
      "Mandatory OLED panel"
    ],
    answer: 0,
    explanation:
      "Windows 11’s mainstream hardware baseline includes TPM 2.0 and UEFI Secure Boot."
  },
  {
    id: "v15-c2-o03",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which Windows tool shows CPU, memory, disk, and network utilization and lets you end tasks?",
    choices: ["Task Manager", "Notepad", "Character Map", "Snipping Tool exclusively"],
    answer: 0,
    explanation: "Task Manager is the primary quick performance/process console."
  },
  {
    id: "v15-c2-o04",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which command repairs protected Windows system files from a known good store?",
    choices: ["sfc /scannow", "ipconfig /release", "netstat -an", "winver"],
    answer: 0,
    explanation: "System File Checker scans and repairs system files."
  },
  {
    id: "v15-c2-o05",
    core: 2,
    domain: "Operating Systems",
    question:
      "A technician needs to view Windows logs for application errors after a crash. Which MMC snap-in?",
    choices: ["Event Viewer (eventvwr.msc)", "Disk Cleanup only", "Paint", "Windows Fax"],
    answer: 0,
    explanation: "Event Viewer centralizes System, Application, and Security logs."
  },
  {
    id: "v15-c2-o06",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which Linux command lists files including hidden entries in the current directory?",
    choices: ["ls -a", "pwd", "chmod only", "man -k"],
    answer: 0,
    explanation: "`ls -a` shows all directory entries including dotfiles."
  },
  {
    id: "v15-c2-o07",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which macOS feature provides local snapshots and backups to an external disk?",
    choices: ["Time Machine", "File History only on Linux", "robocopy GUI", "Diskpart"],
    answer: 0,
    explanation: "Time Machine is Apple’s backup system."
  },
  {
    id: "v15-c2-o08",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which partitioning scheme is preferred for UEFI systems and large disks?",
    choices: ["GPT", "MBR only with 4 primary limit forever", "FAT12", "AIFS"],
    answer: 0,
    explanation: "GPT is used with UEFI and supports large volumes beyond classic MBR limits."
  },
  {
    id: "v15-c2-o09",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which Windows command displays the client’s IP address, mask, and gateway?",
    choices: ["ipconfig", "chkdsk", "gpresult only", "diskpart list vol"],
    answer: 0,
    explanation: "`ipconfig` shows IPv4/IPv6 configuration details."
  },
  {
    id: "v15-c2-o10",
    core: 2,
    domain: "Operating Systems",
    question:
      "A macOS app is distributed as a disk image users mount to drag into Applications. Which file type is that?",
    choices: [".dmg", ".msi only", ".bat", ".ps1"],
    answer: 0,
    explanation: "`.dmg` disk images are a common macOS software distribution format."
  },
  {
    id: "v15-c2-o11",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which Linux command elevates a single command with administrator privileges when configured?",
    choices: ["sudo", "ping", "nano", "cat"],
    answer: 0,
    explanation: "`sudo` runs commands as another user (typically root) per policy."
  },
  {
    id: "v15-c2-o12",
    core: 2,
    domain: "Operating Systems",
    question:
      "Windows Home vs Pro: which Pro capability is commonly needed to join an Active Directory domain?",
    choices: [
      "Domain join support in Pro/Enterprise editions",
      "Only wallpaper customization",
      "Only Sticky Notes",
      "Only Magnifier"
    ],
    answer: 0,
    explanation:
      "Domain join and related enterprise features are available in Pro/Enterprise, not Home."
  },
  {
    id: "v15-c2-o13",
    core: 2,
    domain: "Operating Systems",
    question:
      "Which Windows networking command shows active connections and listening ports?",
    choices: ["netstat", "format", "hostname only", "whoami only"],
    answer: 0,
    explanation: "`netstat` displays connections and listening sockets."
  },

  // ——— Core 2 · Security (28%) ———
  {
    id: "v15-c2-s01",
    core: 2,
    domain: "Security",
    question:
      "Which wireless security option is preferred on a modern SOHO AP when all clients support it?",
    choices: ["WPA3 (or WPA2-AES if WPA3 unavailable)", "WEP", "Open with WPS PIN 0000", "TKIP-only legacy"],
    answer: 0,
    explanation:
      "WPA3 is current best practice; WPA2-AES remains acceptable when required. WEP/TKIP are obsolete."
  },
  {
    id: "v15-c2-s02",
    core: 2,
    domain: "Security",
    question:
      "A user receives an SMS pretending to be their bank asking them to tap a link. Which attack type is this?",
    choices: ["Smishing", "Tailgating", "Dumpster diving", "Shoulder surfing only"],
    answer: 0,
    explanation: "Smishing is phishing via SMS."
  },
  {
    id: "v15-c2-s03",
    core: 2,
    domain: "Security",
    question:
      "Malware encrypts files and demands payment. Which category is this?",
    choices: ["Ransomware", "Adware toolbar only", "Firmware RAID metadata", "APIPA helper"],
    answer: 0,
    explanation: "Ransomware encrypts or locks data for extortion."
  },
  {
    id: "v15-c2-s04",
    core: 2,
    domain: "Security",
    question:
      "Which principle grants users only the access required for their job?",
    choices: ["Least privilege", "Security through obscurity", "Implicit allow-all", "Shared local admin everywhere"],
    answer: 0,
    explanation: "Least privilege minimizes unnecessary permissions."
  },
  {
    id: "v15-c2-s05",
    core: 2,
    domain: "Security",
    question:
      "Windows full-volume encryption for the system drive is provided by:",
    choices: ["BitLocker", "Sticky Keys", "Remote Assistance only", "WordArt"],
    answer: 0,
    explanation: "BitLocker encrypts volumes; BitLocker To Go covers removable media."
  },
  {
    id: "v15-c2-s06",
    core: 2,
    domain: "Security",
    question:
      "Authentication that requires a password plus an authenticator app code is an example of:",
    choices: ["MFA", "Single-factor PIN only", "DAC without identity", "MAC address filtering only"],
    answer: 0,
    explanation:
      "MFA combines different factor types (knowledge + possession, etc.)."
  },
  {
    id: "v15-c2-s07",
    core: 2,
    domain: "Security",
    question:
      "A fraudulent AP broadcasts a familiar SSID to capture credentials. What is this called?",
    choices: ["Evil twin", "VLAN hop punchdown", "Synthetic full backup", "Kerberos golden path"],
    answer: 0,
    explanation: "An evil twin is a rogue AP impersonating a legitimate network."
  },
  {
    id: "v15-c2-s08",
    core: 2,
    domain: "Security",
    question:
      "Per A+ malware removal methodology, what should occur after verifying malware symptoms?",
    choices: [
      "Quarantine the infected system",
      "Immediately post passwords to a public forum",
      "Disable all logging forever",
      "Delete Active Directory"
    ],
    answer: 0,
    explanation:
      "After investigating/verifying symptoms, quarantine the system before remediation steps."
  },
  {
    id: "v15-c2-s09",
    core: 2,
    domain: "Security",
    question:
      "Which physical control forces visitors through a controlled entry before reaching secured areas?",
    choices: [
      "Access control vestibule (mantrap)",
      "Open lobby with no badge reader",
      "Sticky note on the door",
      "Disabled cameras"
    ],
    answer: 0,
    explanation:
      "Access control vestibules manage physical entry between public and secure spaces."
  },
  {
    id: "v15-c2-s10",
    core: 2,
    domain: "Security",
    question:
      "Before disposing of disks with customer PII, which practice is appropriate?",
    choices: [
      "Secure wipe or physical destruction with documentation as required",
      "Sell drives with live data",
      "Format as FAT32 once and ship overseas unmarked",
      "Degauss SSDs as the only method always"
    ],
    answer: 0,
    explanation:
      "Sensitive media needs sanitization or destruction per policy; keep certificates when outsourced."
  },
  {
    id: "v15-c2-s11",
    core: 2,
    domain: "Security",
    question:
      "A phishing email targets only the CEO with a personalized invoice. Which term fits?",
    choices: ["Whaling / spear phishing variant", "Broadcast smishing to all numbers", "DNS AAAA only", "RAID scrub"],
    answer: 0,
    explanation:
      "Highly targeted phishing against executives is often called whaling (a spear-phishing form)."
  },
  {
    id: "v15-c2-s12",
    core: 2,
    domain: "Security",
    question:
      "Browser users see certificate warnings and redirects to lookalike sites. Besides malware scans, what should be checked?",
    choices: [
      "Hosts file, extensions, DNS settings, and certificates",
      "Only the GPU fan curve",
      "Only the stapler on the printer",
      "Only HDMI color space"
    ],
    answer: 0,
    explanation:
      "Browser hijacks and on-path issues often involve DNS, hosts, malicious extensions, or cert problems."
  },
  {
    id: "v15-c2-s13",
    core: 2,
    domain: "Security",
    question:
      "Disabling unused services and closing unused ports primarily reduces:",
    choices: ["Attack surface", "RAM clock speed", "Monitor refresh rate", "Toner yield"],
    answer: 0,
    explanation: "Fewer exposed services mean fewer ways to attack the system."
  },

  // ——— Core 2 · Software Troubleshooting (23%) ———
  {
    id: "v15-c2-st01",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "Windows shows a BSOD after a driver update. What is a reasonable early remediation?",
    choices: [
      "Boot to Safe Mode/WinRE and roll back or remove the driver",
      "Replace the motherboard first every time",
      "Disable the building UPS",
      "Delete System32"
    ],
    answer: 0,
    explanation:
      "Recovery environments allow rolling back bad drivers without immediate hardware replacement."
  },
  {
    id: "v15-c2-st02",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "A mobile app crashes on launch after an OS update; other apps work. What should you try first?",
    choices: [
      "Force stop, clear cache/data, update or reinstall the app",
      "Factory reset as step one always",
      "Replace the logic board immediately",
      "Change APN to random values"
    ],
    answer: 0,
    explanation:
      "App-specific failures are usually fixed at the app layer before destructive resets."
  },
  {
    id: "v15-c2-st03",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "Task Manager shows Disk at 100% with little user activity. Which built-in tool helps identify the process?",
    choices: ["Task Manager / Resource Monitor", "Magnifier", "On-Screen Keyboard only", "Math Input Panel"],
    answer: 0,
    explanation:
      "Task Manager and Resource Monitor reveal which process saturates disk/CPU/memory."
  },
  {
    id: "v15-c2-st04",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "A phone shows excessive ads, high data use, and apps the user did not install after sideloading. What is likely?",
    choices: [
      "Malicious/unofficial apps or PUPs from untrusted sources",
      "Normal Time Machine behavior",
      "Healthy BitLocker recovery",
      "Correct GPT protective MBR only"
    ],
    answer: 0,
    explanation:
      "Unofficial stores/sideloading increase malware and PUP risk with ad/data symptoms."
  },
  {
    id: "v15-c2-st05",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "Windows reports low memory warnings and apps crash under multitasking. What is a practical check?",
    choices: [
      "Close heavy apps, check for memory leaks, consider adding RAM / reviewing startup apps",
      "Disable the NIC permanently",
      "Set DNS to 0.0.0.0",
      "Turn off the display inverter on OLED"
    ],
    answer: 0,
    explanation:
      "Low memory symptoms call for reducing load, finding leaks, and validating capacity."
  },
  {
    id: "v15-c2-st06",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "A PC boots to “No OS found” after a disk clone. What should be verified?",
    choices: [
      "Boot order, disk detection, and EFI/boot files",
      "Whether SPF includes ~all",
      "Whether the stapler is loaded",
      "Whether Thunderbolt docks support DisplayPort MST only"
    ],
    answer: 0,
    explanation:
      "Missing OS messages often mean wrong boot device/order or damaged boot configuration."
  },
  {
    id: "v15-c2-st07",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "Users report fake antivirus pop-ups in the browser only. What is a common cleanup focus?",
    choices: [
      "Remove malicious extensions and reset browser settings; scan for PUPs",
      "Replace the CPU cooler paste first",
      "Upgrade to RAID 10 immediately",
      "Disable UEFI entirely"
    ],
    answer: 0,
    explanation:
      "Browser scareware is frequently extension/hijack related in addition to endpoint malware."
  },
  {
    id: "v15-c2-st08",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "A phone screen no longer autorotates though apps work. Sensors otherwise seem fine after a case change. What to check?",
    choices: [
      "Rotation lock / autorotate setting and case interference with sensors",
      "SMTP relay ACLs",
      "DHCP exclusion range",
      "Printer PCL vs PostScript"
    ],
    answer: 0,
    explanation:
      "Autorotate failures are often a software lock or magnet/case interfering with sensors."
  },
  {
    id: "v15-c2-st09",
    core: 2,
    domain: "Software Troubleshooting",
    question:
      "System time drifts enough to break Kerberos logons after CMOS battery failure. What is the hardware-related fix path?",
    choices: [
      "Replace CMOS battery and sync time with a reliable NTP source",
      "Disable all domain controllers",
      "Format EFI as NTFS twice",
      "Enable WEP"
    ],
    answer: 0,
    explanation:
      "Dead CMOS batteries cause clock drift; replace battery and correct time sync."
  },

  // ——— Core 2 · Operational Procedures (21%) ———
  {
    id: "v15-c2-op01",
    core: 2,
    domain: "Operational Procedures",
    question:
      "Which backup rule keeps three copies on two media types with one offsite?",
    choices: ["3-2-1 backup rule", "RAID 0 only", "APIPA trio", "WPA3 SAE only"],
    answer: 0,
    explanation: "3-2-1 means 3 copies, 2 different media, 1 offsite."
  },
  {
    id: "v15-c2-op02",
    core: 2,
    domain: "Operational Procedures",
    question:
      "A change request includes purpose, scope, risk, maintenance window, and rollback. Which process is this?",
    choices: ["Change management", "Port flapping", "Evil twinning", "Disk striping"],
    answer: 0,
    explanation:
      "Formal change management documents impact, approval, implementation, and rollback."
  },
  {
    id: "v15-c2-op03",
    core: 2,
    domain: "Operational Procedures",
    question:
      "Before working inside a PC, which ESD practice is appropriate?",
    choices: [
      "Use a grounded antistatic wrist strap / mat",
      "Shuffle on carpet then touch CPU pins",
      "Spray liquids on the motherboard",
      "Wear steel wool gloves"
    ],
    answer: 0,
    explanation: "ESD straps/mats and proper grounding protect components."
  },
  {
    id: "v15-c2-op04",
    core: 2,
    domain: "Operational Procedures",
    question:
      "Which backup type copies changes since the last full backup and typically does not reset the archive bit the same way as incremental (A+ classic distinction: differential grows until next full)?",
    choices: ["Differential", "Full only every minute", "Synthetic optical ROM", "Mirror RAID rebuild log"],
    answer: 0,
    explanation:
      "Differential backups accumulate changes since the last full until the next full runs."
  },
  {
    id: "v15-c2-op05",
    core: 2,
    domain: "Operational Procedures",
    question:
      "A technician documents chain of custody after isolating a compromised laptop for legal review. Why?",
    choices: [
      "Preserve evidence integrity for incident response / investigation",
      "Increase GPU clocks",
      "Satisfy DHCP only",
      "Improve OLED burn-in"
    ],
    answer: 0,
    explanation:
      "Chain of custody tracks who handled evidence and how it was preserved."
  },
  {
    id: "v15-c2-op06",
    core: 2,
    domain: "Operational Procedures",
    question:
      "Which remote method encrypts admin shell access to a Linux server over the network?",
    choices: ["SSH", "Telnet in cleartext", "Unencrypted VNC on the open Internet", "Broadcast NetBIOS"],
    answer: 0,
    explanation: "SSH provides encrypted remote command-line access."
  },
  {
    id: "v15-c2-op07",
    core: 2,
    domain: "Operational Procedures",
    question:
      "An AI chatbot invents a nonexistent Windows error code when asked for help. Which AI limitation is this?",
    choices: ["Hallucination", "Elasticity", "Port flapping", "PoE budget"],
    answer: 0,
    explanation:
      "AI hallucinations are confident but false outputs; A+ V15 covers AI limitations including bias and accuracy."
  },
  {
    id: "v15-c2-op08",
    core: 2,
    domain: "Operational Procedures",
    question:
      "Which script extension is native to Windows PowerShell?",
    choices: [".ps1", ".sh only", ".dmg", ".app"],
    answer: 0,
    explanation: "PowerShell scripts commonly use the `.ps1` extension."
  },
  {
    id: "v15-c2-op09",
    core: 2,
    domain: "Operational Procedures",
    question:
      "A ticketing system records severity, escalation, and resolution notes. What operational benefit does this provide?",
    choices: [
      "Knowledge capture, accountability, and faster future troubleshooting",
      "Faster RAM training",
      "Higher Wi-Fi transmit power automatically",
      "Automatic toner fusion"
    ],
    answer: 0,
    explanation:
      "Good tickets feed knowledge bases and support SLAs/escalation paths."
  },
  {
    id: "v15-c2-op10",
    core: 2,
    domain: "Operational Procedures",
    question:
      "When speaking with a frustrated customer, which approach matches A+ professionalism guidance?",
    choices: [
      "Actively listen, avoid arguing, set expectations, and follow up",
      "Argue until they concede",
      "Ignore them and text friends",
      "Share other customers’ private data as examples"
    ],
    answer: 0,
    explanation:
      "Professional communication emphasizes listening, clarity, discretion, and follow-up."
  },
  {
    id: "v15-c2-op11",
    core: 2,
    domain: "Operational Procedures",
    question:
      "Material safety data sheets (MSDS/SDS) are primarily used for:",
    choices: [
      "Safe handling and disposal guidance for substances like toner/batteries",
      "Choosing Wi-Fi channels",
      "Calculating RAID stripe size",
      "Assigning VLAN IDs"
    ],
    answer: 0,
    explanation:
      "SDS documentation covers hazards, handling, and disposal for materials technicians encounter."
  },
  {
    id: "v15-c2-op12",
    core: 2,
    domain: "Operational Procedures",
    question:
      "A company policy forbids pasting confidential source code into a public AI tool. Which AI policy concern is this addressing?",
    choices: [
      "Data privacy / appropriate use of public vs private AI",
      "RAID battery learn cycle",
      "TN vs IPS response time",
      "Punchdown T568A vs B aesthetics only"
    ],
    answer: 0,
    explanation:
      "V15 AI objectives include private vs public data security/privacy and appropriate-use policy."
  }
];
