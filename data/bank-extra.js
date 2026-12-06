/**
 * Extra original A+ V15 practice items.
 * Topic coverage mirrors public CompTIA objective areas (and common free-quiz topic maps).
 * Not copied or reworded from ExamCompass or any third-party quiz content.
 */
(function () {
  const extra = [
    // —— Mobile: hardware, connections, accessories, network, apps ——
    {
      id: "x-c1-m07",
      core: 1,
      domain: "Mobile Devices",
      question:
        "A laptop keyboard has several dead keys after a liquid spill. External USB keyboard works. What is the most appropriate repair path?",
      choices: [
        "Replace or resurface the laptop keyboard/top case assembly",
        "Reformat the SSD as exFAT",
        "Disable the trackpad in Device Manager only",
        "Flash the GPU VBIOS"
      ],
      answer: 0,
      explanation:
        "Localized key failures after spills usually mean the keyboard membrane/assembly needs replacement; an external keyboard is a workaround, not a fix."
    },
    {
      id: "x-c1-m08",
      core: 1,
      domain: "Mobile Devices",
      question:
        "Which connector is Apple’s proprietary historical phone/cable interface still referenced in A+ mobile connectivity objectives?",
      choices: ["Lightning", "F-type", "Molex", "DB-9"],
      answer: 0,
      explanation: "Lightning is listed among mobile connection methods alongside USB-C/microUSB/NFC/Bluetooth."
    },
    {
      id: "x-c1-m09",
      core: 1,
      domain: "Mobile Devices",
      question:
        "A docking station provides power, Ethernet, and multiple displays through one laptop cable. A cheaper device only duplicates ports without charging. What is that cheaper device typically called?",
      choices: ["Port replicator", "ONT", "PoE injector", "KVM with no USB"],
      answer: 0,
      explanation:
        "Port replicators expand I/O; full docking stations more often add power delivery and richer feature sets."
    },
    {
      id: "x-c1-m10",
      core: 1,
      domain: "Mobile Devices",
      question:
        "A user enables airplane mode then turns Wi-Fi back on for a flight. Cellular stays off. Which setting family was primarily used?",
      choices: [
        "Wireless/cellular radios toggles on the mobile OS",
        "UEFI Secure Boot keys",
        "DHCP exclusions",
        "Printer tray mapping"
      ],
      answer: 0,
      explanation:
        "Airplane mode disables radios; individual radios like Wi-Fi can often be re-enabled afterward."
    },
    {
      id: "x-c1-m11",
      core: 1,
      domain: "Mobile Devices",
      question:
        "Corporate email, contacts, and calendar must sync to phones under IT control. Which MDM-related capability is most relevant?",
      choices: [
        "Managed app/config profiles for business mail and sync",
        "RAID 10 on the handset",
        "Local APIPA for Exchange",
        "Disabling GPS forever with no policy"
      ],
      answer: 0,
      explanation:
        "MDM/application support covers corporate email and sync under policy enforcement."
    },
    {
      id: "x-c1-m12",
      core: 1,
      domain: "Mobile Devices",
      question:
        "A phone supports physical SIM and a carrier profile downloaded to the device. What is the downloaded profile technology called?",
      choices: ["eSIM", "SODIMM", "Mini-LED", "NetBT"],
      answer: 0,
      explanation: "eSIM stores carrier profiles electronically without a removable SIM card."
    },
    {
      id: "x-c1-m13",
      core: 1,
      domain: "Mobile Devices",
      question:
        "Which accessory is primarily used for precise input on tablets and some convertibles?",
      choices: ["Stylus / drawing pad input", "Punchdown blade", "Loopback plug", "Crimper"],
      answer: 0,
      explanation: "Styluses and drawing pads are listed mobile accessories for precision input."
    },

    // —— Networking: protocols, ports, wireless, services, config, hardware, IP, ISP, types, tools ——
    {
      id: "x-c1-n14",
      core: 1,
      domain: "Networking",
      question: "Which protocol securely transfers files and commonly uses port 22 when driven over SSH?",
      choices: ["SFTP/SCP family over SSH", "TFTP on UDP 69 exclusively as the only answer", "Telnet", "HTTP on 80 only"],
      answer: 0,
      explanation: "Secure file copy commonly rides SSH (port 22), unlike cleartext FTP/Telnet."
    },
    {
      id: "x-c1-n15",
      core: 1,
      domain: "Networking",
      question: "Which ports are used by FTP data/control in the classic cleartext model?",
      choices: ["20/21", "22/23", "67/68", "110/143"],
      answer: 0,
      explanation: "FTP traditionally uses 20/21. Know the objective port list cold."
    },
    {
      id: "x-c1-n16",
      core: 1,
      domain: "Networking",
      question: "Which protocol retrieves email from a server and typically leaves mail on the server for multi-device access?",
      choices: ["IMAP (143/993)", "SMTP only", "FTP", "RDP"],
      answer: 0,
      explanation: "IMAP is designed for server-side mailbox access across clients; POP3 often downloads/removes."
    },
    {
      id: "x-c1-n17",
      core: 1,
      domain: "Networking",
      question: "DHCP clients and servers commonly use which UDP ports?",
      choices: ["67/68", "53/53 TCP only", "445/139", "3389/3390"],
      answer: 0,
      explanation: "DHCP uses UDP 67 (server) and 68 (client)."
    },
    {
      id: "x-c1-n18",
      core: 1,
      domain: "Networking",
      question: "LDAP directory queries commonly use which port?",
      choices: ["389", "25", "80", "21"],
      answer: 0,
      explanation: "LDAP is associated with port 389 in the A+ port list."
    },
    {
      id: "x-c1-n19",
      core: 1,
      domain: "Networking",
      question: "SMB/CIFS file sharing on Windows networks is commonly associated with which port?",
      choices: ["445", "22", "123", "161"],
      answer: 0,
      explanation: "SMB commonly uses TCP 445 (NetBIOS ports 137–139 are also in objectives historically)."
    },
    {
      id: "x-c1-n20",
      core: 1,
      domain: "Networking",
      question:
        "A Wi-Fi engineer prefers 5 GHz for capacity but notes shorter range through walls than 2.4 GHz. Which statement is accurate?",
      choices: [
        "Higher bands generally offer more throughput potential but shorter effective range through obstacles",
        "6 GHz always travels farther than 2.4 GHz indoors",
        "2.4 GHz cannot support any 802.11 standard",
        "Bluetooth exclusively uses 5 GHz"
      ],
      answer: 0,
      explanation: "2.4 GHz penetrates better; 5/6 GHz favor speed/capacity with more attenuation."
    },
    {
      id: "x-c1-n21",
      core: 1,
      domain: "Networking",
      question: "RFID in A+ wireless technologies is best described as:",
      choices: [
        "Radio tagging/identification often used for asset tracking and access badges",
        "A replacement for IPv6",
        "A fiber connector polish type",
        "A RAID write penalty metric"
      ],
      answer: 0,
      explanation: "RFID is listed alongside Bluetooth/NFC/802.11 in wireless technology objectives."
    },
    {
      id: "x-c1-n22",
      core: 1,
      domain: "Networking",
      question: "Which server role assigns IP addresses, masks, gateways, and DNS options to clients?",
      choices: ["DHCP server", "NTP client only", "Syslog collector only", "Print spooler only"],
      answer: 0,
      explanation: "DHCP provides dynamic host configuration including addressing and options."
    },
    {
      id: "x-c1-n23",
      core: 1,
      domain: "Networking",
      question: "Which service keeps device clocks aligned across a network?",
      choices: ["NTP", "SMTP", "IMAP", "SMB"],
      answer: 0,
      explanation: "Network Time Protocol synchronizes clocks."
    },
    {
      id: "x-c1-n24",
      core: 1,
      domain: "Networking",
      question: "A proxy server primarily provides which function?",
      choices: [
        "Intermediary for client requests (caching/filtering/control)",
        "Layer-1 signal regeneration only",
        "PSU wattage negotiation",
        "ECC scrubbing"
      ],
      answer: 0,
      explanation: "Proxies sit between clients and servers for policy, cache, or inspection use cases."
    },
    {
      id: "x-c1-n25",
      core: 1,
      domain: "Networking",
      question: "SCADA systems in A+ networking content are examples of:",
      choices: [
        "Legacy/embedded industrial control environments",
        "Consumer OLED calibration profiles",
        "Browser cookie jars",
        "GPU shader caches"
      ],
      answer: 0,
      explanation: "Objectives call out SCADA as legacy/embedded systems alongside IoT."
    },
    {
      id: "x-c1-n26",
      core: 1,
      domain: "Networking",
      question: "A DNS CNAME record is used to:",
      choices: [
        "Alias one name to another canonical name",
        "Store an IPv4 address directly",
        "Store an IPv6 address directly",
        "Define the default gateway MAC"
      ],
      answer: 0,
      explanation: "CNAME creates an alias; A/AAAA hold addresses."
    },
    {
      id: "x-c1-n27",
      core: 1,
      domain: "Networking",
      question: "DHCP reservations are typically based on which client identifier?",
      choices: ["MAC address binding to a specific IP", "CPU serial only", "TPM endorsement only", "Display EDID"],
      answer: 0,
      explanation: "Reservations map a MAC (or client ID) to a fixed lease address."
    },
    {
      id: "x-c1-n28",
      core: 1,
      domain: "Networking",
      question: "VLANs primarily do what on enterprise switches?",
      choices: [
        "Logically segment broadcast domains",
        "Encrypt all frames with WPA3",
        "Replace the need for IP addresses",
        "Increase copper distance to 2 km automatically"
      ],
      answer: 0,
      explanation: "VLANs create logical LAN segments/broadcast domains on shared hardware."
    },
    {
      id: "x-c1-n29",
      core: 1,
      domain: "Networking",
      question: "A VPN is primarily used to:",
      choices: [
        "Create an encrypted tunnel across an untrusted network",
        "Power cameras via Ethernet",
        "Tone-trace cables",
        "Calibrate inkjet heads"
      ],
      answer: 0,
      explanation: "VPNs protect remote/site connectivity over public paths."
    },
    {
      id: "x-c1-n30",
      core: 1,
      domain: "Networking",
      question: "Which device makes forwarding decisions primarily with IP addresses between networks?",
      choices: ["Router", "Unmanaged hub", "Patch panel", "Toner probe"],
      answer: 0,
      explanation: "Routers route between networks; switches mainly forward on MAC within a LAN."
    },
    {
      id: "x-c1-n31",
      core: 1,
      domain: "Networking",
      question: "Which private IPv4 ranges are commonly used on SOHO LANs?",
      choices: [
        "10/8, 172.16/12, and 192.168/16",
        "8.8.8.0/24 only",
        "169.254.0.0/16 as the preferred static plan",
        "224.0.0.0/4 for host NICs"
      ],
      answer: 0,
      explanation: "RFC1918 private ranges are standard for internal addressing."
    },
    {
      id: "x-c1-n32",
      core: 1,
      domain: "Networking",
      question: "Which internet connection type is most associated with high latency due to distance to orbiting links?",
      choices: ["Satellite", "Local fiber metro Ethernet", "Same-building Ethernet", "USB tethering across a desk"],
      answer: 0,
      explanation: "Satellite paths add significant latency compared with terrestrial fiber/cable/DSL."
    },
    {
      id: "x-c1-n33",
      core: 1,
      domain: "Networking",
      question: "A PAN is best exemplified by:",
      choices: [
        "Bluetooth headset linked to a phone",
        "A multinational MPLS backbone",
        "A city-wide MAN ring alone",
        "A SAN fabric across datacenters only"
      ],
      answer: 0,
      explanation: "Personal area networks are short-range device-centric links like Bluetooth."
    },
    {
      id: "x-c1-n34",
      core: 1,
      domain: "Networking",
      question: "Which tool terminates wires into a punchdown block or patch panel?",
      choices: ["Punchdown tool", "Cable modem", "ONT", "Loopback plug"],
      answer: 0,
      explanation: "Punchdown tools seat conductors into IDC blocks."
    },
    {
      id: "x-c1-n35",
      core: 1,
      domain: "Networking",
      question: "A Wi-Fi analyzer is primarily used to:",
      choices: [
        "Survey channels, signal strength, and interference",
        "Crimp RJ45 ends",
        "Flash BIOS",
        "Secure-wipe SSDs"
      ],
      answer: 0,
      explanation: "Analyzers help plan channels and diagnose RF issues."
    },
    {
      id: "x-c1-n36",
      core: 1,
      domain: "Networking",
      question: "A loopback plug is most often used to:",
      choices: [
        "Test a NIC or serial port by looping signals back",
        "Inject PoE onto fiber",
        "Measure toner cartridge weight",
        "Pair Bluetooth keyboards"
      ],
      answer: 0,
      explanation: "Loopback plugs verify port hardware without a remote device."
    },

    // —— Hardware: displays, cabling, connectors, RAM, storage, mobo, BIOS, CPU, PSU, MFP, printers ——
    {
      id: "x-c1-h13",
      core: 1,
      domain: "Hardware",
      question: "Which LCD panel type is generally associated with better color/viewing angles than older TN panels?",
      choices: ["IPS", "TN only for color-critical work", "Passive matrix STN", "Electrophoretic e-ink only"],
      answer: 0,
      explanation: "IPS typically improves viewing angles/color versus TN; VA is another common variant."
    },
    {
      id: "x-c1-h14",
      core: 1,
      domain: "Hardware",
      question: "CCFL-backlit LCD laptops needed an inverter for the backlight. LED-backlit panels generally:",
      choices: [
        "Do not use the same high-voltage inverter design",
        "Require RG-6 for the panel",
        "Must use RAID 5",
        "Cannot support touch digitizers"
      ],
      answer: 0,
      explanation: "Inverters were characteristic of CCFL backlights; LED designs differ."
    },
    {
      id: "x-c1-h15",
      core: 1,
      domain: "Hardware",
      question: "Plenum-rated cable is required when:",
      choices: [
        "Running cable in air-handling spaces per fire code",
        "Connecting a single desk patch under 1 meter",
        "Using only Wi-Fi 6E",
        "Terminating fiber with LC"
      ],
      answer: 0,
      explanation: "Plenum jackets meet fire/smoke standards for air ducts/plenums."
    },
    {
      id: "x-c1-h16",
      core: 1,
      domain: "Hardware",
      question: "T568A and T568B refer to:",
      choices: [
        "Ethernet pinout color standards for terminating twisted pair",
        "Wi-Fi encryption ciphers",
        "CPU socket keys",
        "RAID stripe sizes"
      ],
      answer: 0,
      explanation: "Both are valid termination standards; consistency on a link matters."
    },
    {
      id: "x-c1-h17",
      core: 1,
      domain: "Hardware",
      question: "Which fiber connector is square and commonly used on modern network gear (often with duplex clips)?",
      choices: ["LC", "RJ11", "Molex", "Lightning"],
      answer: 0,
      explanation: "LC is a small form-factor fiber connector widely used in datacenters."
    },
    {
      id: "x-c1-h18",
      core: 1,
      domain: "Hardware",
      question: "Single-mode fiber is preferred over multimode when you need:",
      choices: [
        "Long-distance links with laser-based optics",
        "Cheapest short desktop jumpers only",
        "USB 2.0 device charging",
        "VGA to HDMI scaling"
      ],
      answer: 0,
      explanation: "Single-mode supports much longer distances than multimode."
    },
    {
      id: "x-c1-h19",
      core: 1,
      domain: "Hardware",
      question: "DDR4 and DDR5 modules are not interchangeable primarily because of:",
      choices: [
        "Different keying, pinouts, voltages, and memory controller support",
        "Identical electrical design with only sticker differences",
        "SATA vs NVMe labeling",
        "RJ45 pair twists"
      ],
      answer: 0,
      explanation: "DIMM generations are physically and electrically incompatible."
    },
    {
      id: "x-c1-h20",
      core: 1,
      domain: "Hardware",
      question: "RAID 1 primarily provides:",
      choices: ["Mirroring for redundancy", "Striping with no redundancy", "Dual parity across six disks only", "Cold spare DNS"],
      answer: 0,
      explanation: "RAID 1 mirrors data; RAID 0 stripes without protection."
    },
    {
      id: "x-c1-h21",
      core: 1,
      domain: "Hardware",
      question: "RAID 10 combines:",
      choices: [
        "Mirroring and striping",
        "Only parity with no mirrors",
        "Only JBOD concatenation",
        "Only hot spare without arrays"
      ],
      answer: 0,
      explanation: "RAID 10 (1+0) stripes across mirrors for performance and redundancy."
    },
    {
      id: "x-c1-h22",
      core: 1,
      domain: "Hardware",
      question: "mSATA and M.2 are examples of:",
      choices: [
        "SSD form factors/interfaces used in compact systems",
        "Printer languages",
        "Wi-Fi channel widths",
        "Hypervisor types"
      ],
      answer: 0,
      explanation: "Objectives list M.2 and mSATA among SSD form factors."
    },
    {
      id: "x-c1-h23",
      core: 1,
      domain: "Hardware",
      question: "A multisocket motherboard is most likely found in:",
      choices: [
        "Servers/workstations needing multiple CPUs",
        "Battery-powered earbuds",
        "Simple USB flash drives",
        "Analog modems"
      ],
      answer: 0,
      explanation: "Multisocket boards support more than one CPU package."
    },
    {
      id: "x-c1-h24",
      core: 1,
      domain: "Hardware",
      question: "A UEFI supervisor/admin password primarily protects:",
      choices: [
        "Firmware settings from unauthorized changes",
        "The contents of every cloud SaaS tenant automatically",
        "Only the Windows login tile art",
        "Only SMB signing"
      ],
      answer: 0,
      explanation: "Firmware passwords restrict BIOS/UEFI configuration access."
    },
    {
      id: "x-c1-h25",
      core: 1,
      domain: "Hardware",
      question: "ARM vs x86/x64 in A+ CPU architecture refers to:",
      choices: [
        "Different instruction-set architectures used by CPUs",
        "Types of coax connectors",
        "RAID controller battery chemistries",
        "Toner pigment formulas"
      ],
      answer: 0,
      explanation: "Objectives include x86/x64 and ARM architecture awareness."
    },
    {
      id: "x-c1-h26",
      core: 1,
      domain: "Hardware",
      question: "A PSU labeled 80 PLUS indicates:",
      choices: [
        "Certified energy-efficiency under load tests",
        "Exactly 80 watts maximum",
        "Support for only 80 HDDs",
        "Mandatory RAID 80"
      ],
      answer: 0,
      explanation: "80 PLUS ratings measure PSU efficiency, not raw max device count."
    },
    {
      id: "x-c1-h27",
      core: 1,
      domain: "Hardware",
      question: "The ATX 24-pin connector primarily supplies:",
      choices: [
        "Main motherboard power",
        "Only PCIe GPU power",
        "Only SATA drive power",
        "Only case fan tach signals"
      ],
      answer: 0,
      explanation: "The 20+4/24-pin is the primary board power connector."
    },
    {
      id: "x-c1-h28",
      core: 1,
      domain: "Hardware",
      question: "PCL and PostScript in printing refer to:",
      choices: [
        "Page description/printer languages affecting drivers/output",
        "Wireless encryption suites",
        "CPU cache levels",
        "Fiber polish grades"
      ],
      answer: 0,
      explanation: "Choosing the correct printer driver language matters for compatibility/output."
    },
    {
      id: "x-c1-h29",
      core: 1,
      domain: "Hardware",
      question: "ADF on a multifunction device means:",
      choices: [
        "Automatic document feeder for scanning/copying stacks",
        "Authenticated DHCP failover",
        "Advanced disk formatting",
        "Apple Display Framebuffer"
      ],
      answer: 0,
      explanation: "ADFs feed multipage originals; flatbeds scan single pages on glass."
    },
    {
      id: "x-c1-h30",
      core: 1,
      domain: "Hardware",
      question: "Impact printers are still used when you need:",
      choices: [
        "Multipart carbon/NCR forms",
        "Photographic color gamut on glossy paper",
        "Silent OLED proofing",
        "Only 4K poster plots"
      ],
      answer: 0,
      explanation: "Impact/dot-matrix can print multipart forms; lasers/inkjets generally cannot."
    },
    {
      id: "x-c1-h31",
      core: 1,
      domain: "Hardware",
      question: "Thermal receipt printers require:",
      choices: [
        "Special heat-sensitive paper and a clean heating element",
        "Toner and a fuser",
        "Ribbon cartridges only like all lasers",
        "PostScript RIPs mandatorily"
      ],
      answer: 0,
      explanation: "Direct thermal printing uses heat-sensitive media and element maintenance."
    },
    {
      id: "x-c1-h32",
      core: 1,
      domain: "Hardware",
      question: "Thunderbolt connectivity on modern PCs is often delivered over which physical connector family?",
      choices: ["USB-C style connectors (depending on implementation)", "RJ11", "F-type", "Berg floppy"],
      answer: 0,
      explanation: "Thunderbolt 3/4 commonly uses USB-C connectors."
    },

    // —— Virtualization / Cloud ——
    {
      id: "x-c1-v07",
      core: 1,
      domain: "Virtualization and Cloud Computing",
      question: "IaaS primarily offers customers:",
      choices: [
        "Virtualized compute/storage/network infrastructure to build upon",
        "Only finished end-user apps with no OS access ever",
        "Only physical punchdown labor",
        "Only toner delivery subscriptions"
      ],
      answer: 0,
      explanation: "IaaS rents infrastructure; PaaS adds platform; SaaS delivers apps."
    },
    {
      id: "x-c1-v08",
      core: 1,
      domain: "Virtualization and Cloud Computing",
      question: "PaaS is best described as:",
      choices: [
        "A platform to develop/deploy apps without managing the full OS stack",
        "Only bare-metal colocation",
        "Only local Hyper-V Manager icons",
        "Only SAN zoning"
      ],
      answer: 0,
      explanation: "PaaS abstracts OS/runtime concerns for developers."
    },
    {
      id: "x-c1-v09",
      core: 1,
      domain: "Virtualization and Cloud Computing",
      question: "Hybrid cloud means:",
      choices: [
        "Combining private and public cloud resources",
        "Only two SSDs in RAID 0",
        "Only dual monitors",
        "Only dual PSUs"
      ],
      answer: 0,
      explanation: "Hybrid mixes private/on-prem with public cloud."
    },
    {
      id: "x-c1-v10",
      core: 1,
      domain: "Virtualization and Cloud Computing",
      question: "Metered cloud utilization refers to:",
      choices: [
        "Paying for measured resource consumption (and often ingress/egress)",
        "Measuring toner grams only",
        "Counting punchdown pairs",
        "Counting PCIe lanes only"
      ],
      answer: 0,
      explanation: "Cloud billing is frequently usage-based, including data transfer."
    },
    {
      id: "x-c1-v11",
      core: 1,
      domain: "Virtualization and Cloud Computing",
      question: "Application virtualization is useful when:",
      choices: [
        "Running apps in isolation or delivering them without a traditional local install footprint",
        "Replacing all NICs with hubs",
        "Disabling ECC",
        "Forcing BIOS CSM on Windows 11"
      ],
      answer: 0,
      explanation: "App virtualization supports legacy/cross-platform delivery and isolation use cases."
    },
    {
      id: "x-c1-v12",
      core: 1,
      domain: "Virtualization and Cloud Computing",
      question: "Multitenancy in cloud services means:",
      choices: [
        "Multiple customers share the same underlying platform with isolation controls",
        "One physical server per human on Earth",
        "No authentication is required",
        "RAID is disabled"
      ],
      answer: 0,
      explanation: "SaaS/PaaS commonly host many tenants on shared infrastructure."
    },

    // —— Hardware & Network Troubleshooting ——
    {
      id: "x-c1-t11",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "A motherboard shows bulging capacitors and random reboots. What should you suspect?",
      choices: [
        "Failing capacitors / power delivery issues on the board",
        "Only incorrect IMAP settings",
        "Only a wrong DNS suffix",
        "Only a stale ARP entry forever"
      ],
      answer: 0,
      explanation: "Swollen capacitors are a classic hardware failure symptom tied to instability."
    },
    {
      id: "x-c1-t12",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "System date resets every power loss. Most likely cause?",
      choices: [
        "Dead CMOS/RTC battery",
        "Wrong default printer",
        "Disabled sticky keys",
        "Full recycle bin"
      ],
      answer: 0,
      explanation: "CMOS battery failure causes clock/settings loss when unpowered."
    },
    {
      id: "x-c1-t13",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "RAID array shows a drive LED amber and OS reports degraded volume. First priority?",
      choices: [
        "Confirm backup health, identify failed member, replace per procedure",
        "Delete the array immediately without backups",
        "Disable all NICs",
        "Turn off UPS batteries"
      ],
      answer: 0,
      explanation: "Degraded RAID needs careful rebuild after verifying data protection."
    },
    {
      id: "x-c1-t14",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "Extended read times and falling IOPS on an aging SSD with SMART warnings indicate:",
      choices: [
        "Drive likely failing—backup and replace",
        "Need for more browser bookmarks",
        "Need to lower screen refresh only",
        "Need to disable IPv4"
      ],
      answer: 0,
      explanation: "SMART degradation and slow I/O are replacement signals."
    },
    {
      id: "x-c1-t15",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "A projector shows burn-in of a static logo. What does that imply?",
      choices: [
        "Image retention/burn-in from prolonged static content",
        "DHCP scope exhaustion",
        "DNS TTL of zero",
        "Incorrect T568 pin 1 only"
      ],
      answer: 0,
      explanation: "Display burn-in/retention is a known projector/panel symptom."
    },
    {
      id: "x-c1-t16",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "Laptop cursor drifts with no external mouse attached. Likely area to check?",
      choices: [
        "Trackpad calibration/drivers and palm sensitivity settings; hardware if needed",
        "SMTP banner greeting",
        "Proxy PAC file only",
        "Toner density"
      ],
      answer: 0,
      explanation: "Cursor drift points to pointing-device calibration/hardware issues."
    },
    {
      id: "x-c1-t17",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "Intermittent wireless with many overlapping SSIDs on channel 6 suggests:",
      choices: [
        "Congestion/interference—survey and change channel/band",
        "Immediate motherboard replacement",
        "Mandatory GPT conversion",
        "Disabling all HTTPS"
      ],
      answer: 0,
      explanation: "Channel congestion is a common intermittent Wi-Fi cause."
    },
    {
      id: "x-c1-t18",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "Garbled laser output after a driver swap often points to:",
      choices: [
        "Incorrect/corrupt print driver or language mismatch",
        "Failed DNS root hints only",
        "Bad ECC DIMMs only",
        "Dead CMOS only"
      ],
      answer: 0,
      explanation: "Garbled print frequently follows wrong PCL/PostScript/driver choices."
    },
    {
      id: "x-c1-t19",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "Paper fails to feed repeatedly on an inkjet. First maintenance checks?",
      choices: [
        "Rollers/separation pad cleanliness and paper condition/weight",
        "VLAN voice helper address",
        "Kerberos AES type",
        "GPU fan curve"
      ],
      answer: 0,
      explanation: "Feed issues are usually mechanical: rollers, pads, paper quality."
    },
    {
      id: "x-c1-t20",
      core: 1,
      domain: "Hardware and Network Troubleshooting",
      question: "Limited connectivity on Windows with an APIPA address means:",
      choices: [
        "DHCP likely failed; check link, DHCP server, and client config",
        "The PC has a perfect static public IP",
        "IPv6 is mandatory disabled",
        "The GPU is in compute mode"
      ],
      answer: 0,
      explanation: "169.254/16 indicates DHCP failure and local-link-only IPv4."
    },

    // —— Core 2 OS ——
    {
      id: "x-c2-o14",
      core: 2,
      domain: "Operating Systems",
      question: "exFAT is most appropriate when:",
      choices: [
        "Sharing large files on removable media across OSes without NTFS needs",
        "Hosting an Active Directory domain database",
        "Replacing ext4 for all Linux roots mandatorily",
        "Booting UEFI Windows without ESP"
      ],
      answer: 0,
      explanation: "exFAT suits flash media interoperability; NTFS/ReFS/ext4/APFS serve other roles."
    },
    {
      id: "x-c2-o15",
      core: 2,
      domain: "Operating Systems",
      question: "APFS is primarily associated with:",
      choices: ["Apple platforms (macOS/iOS family storage)", "Only Windows Server ReFS clones", "Only Android ext2", "Only FAT12 floppies"],
      answer: 0,
      explanation: "APFS is Apple’s modern filesystem."
    },
    {
      id: "x-c2-o16",
      core: 2,
      domain: "Operating Systems",
      question: "PXE network boot is used to:",
      choices: [
        "Start an OS installer/image over the network",
        "Encrypt SMTP",
        "Pair Bluetooth",
        "Calibrate IPS panels"
      ],
      answer: 0,
      explanation: "Network boot methods include PXE for imaging/installs."
    },
    {
      id: "x-c2-o17",
      core: 2,
      domain: "Operating Systems",
      question: "A repair installation of Windows is intended to:",
      choices: [
        "Fix OS files while attempting to preserve apps/data when possible",
        "Always wipe the disk to zeros",
        "Replace the CPU",
        "Disable the NIC permanently"
      ],
      answer: 0,
      explanation: "Repair installs refresh system files with less destructive goals than clean installs."
    },
    {
      id: "x-c2-o18",
      core: 2,
      domain: "Operating Systems",
      question: "gpedit.msc is available on which Windows editions typically?",
      choices: [
        "Pro/Enterprise (not Home by default)",
        "Only Windows Home S Mode exclusively",
        "Only MS-DOS 6.22",
        "Only Windows PE forever"
      ],
      answer: 0,
      explanation: "Local Group Policy Editor is a Pro/Enterprise-class tool."
    },
    {
      id: "x-c2-o19",
      core: 2,
      domain: "Operating Systems",
      question: "Which MMC snap-in manages disks/volumes graphically?",
      choices: ["diskmgmt.msc", "notepad.exe", "winver", "charmap"],
      answer: 0,
      explanation: "Disk Management is diskmgmt.msc."
    },
    {
      id: "x-c2-o20",
      core: 2,
      domain: "Operating Systems",
      question: "msconfig.exe is primarily used to:",
      choices: [
        "Configure startup/boot and some diagnostic options",
        "Edit DNS zone files on Linux BIND",
        "Flash UEFI capsules",
        "Tone-trace cables"
      ],
      answer: 0,
      explanation: "System Configuration adjusts boot/startup troubleshooting settings."
    },
    {
      id: "x-c2-o21",
      core: 2,
      domain: "Operating Systems",
      question: "Which command copies files/directories with rich options often used in migrations?",
      choices: ["robocopy", "winver", "whoami", "hostname"],
      answer: 0,
      explanation: "robocopy is a powerful Windows file copy tool."
    },
    {
      id: "x-c2-o22",
      core: 2,
      domain: "Operating Systems",
      question: "gpupdate is used to:",
      choices: [
        "Refresh Group Policy on a Windows client",
        "Update GPU firmware",
        "Update toner profiles",
        "Update DHCP reservations on phones"
      ],
      answer: 0,
      explanation: "gpupdate/gpresult are Group Policy management commands."
    },
    {
      id: "x-c2-o23",
      core: 2,
      domain: "Operating Systems",
      question: "Windows Fast Startup primarily interacts with which power behavior?",
      choices: [
        "Hybrid shutdown/hibernation-like boot acceleration",
        "Increasing Wi-Fi transmit power",
        "Forcing RAID rebuilds",
        "Disabling Secure Boot"
      ],
      answer: 0,
      explanation: "Fast Startup uses a hybrid shutdown to speed boot; can affect some hardware troubleshooting."
    },
    {
      id: "x-c2-o24",
      core: 2,
      domain: "Operating Systems",
      question: "Mapping a drive to \\\\server\\share in Windows is an example of:",
      choices: [
        "Client networking to shared resources",
        "Local GPT conversion",
        "APFS snapshots",
        "PoE classification"
      ],
      answer: 0,
      explanation: "Mapped drives connect to SMB shares; net use is related."
    },
    {
      id: "x-c2-o25",
      core: 2,
      domain: "Operating Systems",
      question: "Mission Control on macOS is used to:",
      choices: [
        "Manage desktops/windows overview and switching",
        "Edit the Windows Registry",
        "Configure T568B",
        "Flash BIOS passwords"
      ],
      answer: 0,
      explanation: "Mission Control is a macOS window/desktop management feature."
    },
    {
      id: "x-c2-o26",
      core: 2,
      domain: "Operating Systems",
      question: "FileVault on macOS provides:",
      choices: ["Disk encryption", "SMTP relay", "VLANs on the Mac NIC automatically", "RAID 6 parity"],
      answer: 0,
      explanation: "FileVault encrypts Mac volumes."
    },
    {
      id: "x-c2-o27",
      core: 2,
      domain: "Operating Systems",
      question: "Which Linux command searches file contents for a pattern?",
      choices: ["grep", "ipconfig", "gpresult", "diskpart"],
      answer: 0,
      explanation: "grep finds matching lines in files/streams."
    },
    {
      id: "x-c2-o28",
      core: 2,
      domain: "Operating Systems",
      question: "Which Linux command changes file ownership?",
      choices: ["chown", "chmod only for owners always", "ipconfig /flushdns", "net user"],
      answer: 0,
      explanation: "chown changes owner/group; chmod changes permissions."
    },
    {
      id: "x-c2-o29",
      core: 2,
      domain: "Operating Systems",
      question: "apt and dnf are examples of:",
      choices: [
        "Linux package managers",
        "Windows MMC snap-ins",
        "macOS .dmg signers",
        "Printer ADF sensors"
      ],
      answer: 0,
      explanation: "Debian/Ubuntu use apt; Fedora/RHEL-family often use dnf."
    },
    {
      id: "x-c2-o30",
      core: 2,
      domain: "Operating Systems",
      question: "Cloud productivity suites for email/docs/collab primarily require the technician to manage:",
      choices: [
        "Licensing, identity sync, and sharing/permissions settings",
        "Only local FDD jumpers",
        "Only CRT degauss coils",
        "Only ISA IRQs"
      ],
      answer: 0,
      explanation: "A+ includes installing/configuring cloud productivity tools and identity/licensing."
    },

    // —— Security ——
    {
      id: "x-c2-s14",
      core: 2,
      domain: "Security",
      question: "Zero Trust security models emphasize:",
      choices: [
        "Never assume trust based only on network location; verify continuously",
        "Trust anything on the LAN automatically",
        "Disable all logs",
        "Share one admin password"
      ],
      answer: 0,
      explanation: "Zero Trust reduces implicit trust; verify identity/device/context."
    },
    {
      id: "x-c2-s15",
      core: 2,
      domain: "Security",
      question: "TOTP MFA apps generate codes that are:",
      choices: [
        "Time-based one-time passwords",
        "Permanent shared passwords",
        "WEP keys",
        "APIPA addresses"
      ],
      answer: 0,
      explanation: "TOTP changes frequently based on time and a shared secret."
    },
    {
      id: "x-c2-s16",
      core: 2,
      domain: "Security",
      question: "SSO primarily benefits users by:",
      choices: [
        "Allowing one authentication to access multiple related systems",
        "Removing all authorization checks",
        "Disabling TLS",
        "Requiring daily CMOS resets"
      ],
      answer: 0,
      explanation: "Single sign-on reduces repeated logins across apps."
    },
    {
      id: "x-c2-s17",
      core: 2,
      domain: "Security",
      question: "EFS on Windows encrypts:",
      choices: [
        "Files/folders for user-based encryption on NTFS",
        "The entire disk identically to BitLocker always",
        "Only registry hives in RAM",
        "Only outbound SMTP"
      ],
      answer: 0,
      explanation: "EFS is file-level; BitLocker is volume-level."
    },
    {
      id: "x-c2-s18",
      core: 2,
      domain: "Security",
      question: "NTFS permissions vs share permissions: when accessing over the network, effective rights are:",
      choices: [
        "The more restrictive combination of share and NTFS permissions",
        "Always full control regardless",
        "Only share permissions if NTFS is Deny",
        "Only the Guest password length"
      ],
      answer: 0,
      explanation: "Effective access is the most restrictive intersection of applicable permissions."
    },
    {
      id: "x-c2-s19",
      core: 2,
      domain: "Security",
      question: "Active Directory OUs are commonly used to:",
      choices: [
        "Organize objects and link Group Policy",
        "Store BIOS passwords only",
        "Replace DNS root servers",
        "Power PoE cameras"
      ],
      answer: 0,
      explanation: "OUs structure AD objects and are targets for GPO linking."
    },
    {
      id: "x-c2-s20",
      core: 2,
      domain: "Security",
      question: "RADIUS is commonly used for:",
      choices: [
        "Centralized authentication for network access (e.g., VPN/802.1X)",
        "Local inkjet alignment",
        "GPU encoding sessions",
        "SSD TRIM only"
      ],
      answer: 0,
      explanation: "RADIUS is a common AAA service for network authentication."
    },
    {
      id: "x-c2-s21",
      core: 2,
      domain: "Security",
      question: "A keylogger is malware that primarily:",
      choices: [
        "Captures keystrokes to steal credentials/data",
        "Optimizes RAID parity",
        "Compresses NTFS",
        "Balances BGP"
      ],
      answer: 0,
      explanation: "Keyloggers harvest typed input."
    },
    {
      id: "x-c2-s22",
      core: 2,
      domain: "Security",
      question: "Fileless malware often abuses:",
      choices: [
        "Legitimate system tools/memory-resident techniques rather than dropping traditional files",
        "Only floppy autorun.inf from 1995 mandatorily",
        "Only HDMI CEC",
        "Only toner chips"
      ],
      answer: 0,
      explanation: "Fileless threats live in memory/scripts/system utilities to evade simple file scans."
    },
    {
      id: "x-c2-s23",
      core: 2,
      domain: "Security",
      question: "QR code phishing tricks users by:",
      choices: [
        "Encoding malicious URLs in codes people scan without reading the destination",
        "Encrypting disks with BitLocker To Go automatically",
        "Fixing DNSSEC",
        "Enabling Secure Boot"
      ],
      answer: 0,
      explanation: "QR phishing hides malicious links in scannable codes."
    },
    {
      id: "x-c2-s24",
      core: 2,
      domain: "Security",
      question: "Tailgating is:",
      choices: [
        "Following an authorized person into a secured area without credentials",
        "Cloning a MAC for DHCP",
        "Overclocking RAM",
        "Using two VLANs"
      ],
      answer: 0,
      explanation: "Tailgating is a physical social-engineering entry tactic."
    },
    {
      id: "x-c2-s25",
      core: 2,
      domain: "Security",
      question: "An on-path (MITM) attack aims to:",
      choices: [
        "Intercept/alter communications between parties",
        "Increase PSU efficiency",
        "Defragment SSDs",
        "Calibrate ADF skew"
      ],
      answer: 0,
      explanation: "On-path attackers position themselves between endpoints."
    },
    {
      id: "x-c2-s26",
      core: 2,
      domain: "Security",
      question: "EOL systems are a vulnerability primarily because:",
      choices: [
        "They stop receiving security updates",
        "They use too much ECC",
        "They cannot use RJ45",
        "They require OLED burn-in"
      ],
      answer: 0,
      explanation: "End-of-life software/hardware accumulates unpatched risk."
    },
    {
      id: "x-c2-s27",
      core: 2,
      domain: "Security",
      question: "After malware remediation on Windows Home, re-enabling System Restore and creating a restore point happens near which stage of the A+ removal process?",
      choices: [
        "Toward the end, after cleaning and before/with user education",
        "Before investigating symptoms",
        "Before quarantine",
        "Instead of quarantine forever"
      ],
      answer: 0,
      explanation:
        "The published malware-removal flow re-enables System Restore/create restore point after remediation steps, then educate the user."
    },
    {
      id: "x-c2-s28",
      core: 2,
      domain: "Security",
      question: "Disabling AutoRun/AutoPlay helps mitigate:",
      choices: [
        "Malware that launches automatically from removable media",
        "DNS recursion",
        "PoE brownouts",
        "IPS glow"
      ],
      answer: 0,
      explanation: "AutoRun abuses are a classic removable-media infection path."
    },
    {
      id: "x-c2-s29",
      core: 2,
      domain: "Security",
      question: "Remote wipe on a lost phone is primarily an:",
      choices: ["MDM/mobile security control", "RAID feature", "SMTP VRFY command", "T568A pinout"],
      answer: 0,
      explanation: "MDM remote wipe protects data on lost/stolen devices."
    },
    {
      id: "x-c2-s30",
      core: 2,
      domain: "Security",
      question: "Degaussing is effective for which media type historically?",
      choices: [
        "Magnetic media (not a reliable SSD sanitization method)",
        "All NAND SSDs guaranteed",
        "All optical discs",
        "All RFID badges permanently"
      ],
      answer: 0,
      explanation: "Degaussing targets magnetic storage; SSDs need other sanitization methods."
    },
    {
      id: "x-c2-s31",
      core: 2,
      domain: "Security",
      question: "Changing default router passwords and disabling UPnP when unused are examples of:",
      choices: [
        "SOHO network hardening",
        "GPU undervolting",
        "ADF calibration",
        "exFAT cluster alignment"
      ],
      answer: 0,
      explanation: "SOHO security includes defaults, firmware, UPnP, guest Wi-Fi, and firewall rules."
    },
    {
      id: "x-c2-s32",
      core: 2,
      domain: "Security",
      question: "Browser hardening should include:",
      choices: [
        "Trusted extensions only, patching, and careful certificate/DNS settings",
        "Installing every toolbar offered",
        "Disabling all updates",
        "Ignoring HTTPS warnings always"
      ],
      answer: 0,
      explanation: "Browser security covers sources, patches, extensions, certs, and privacy settings."
    },

    // —— Software troubleshooting ——
    {
      id: "x-c2-st10",
      core: 2,
      domain: "Software Troubleshooting",
      question: "Slow Windows profile load for one user on a working PC often suggests:",
      choices: [
        "Corrupt/roaming profile issues or oversized profile content",
        "Failed DIMMs for every account equally",
        "Dead PSU only for that username",
        "Broken RJ45 on the wall for that SID alone always"
      ],
      answer: 0,
      explanation: "Profile-specific slowness points to profile data/corruption more than global hardware."
    },
    {
      id: "x-c2-st11",
      core: 2,
      domain: "Software Troubleshooting",
      question: "USB controller resource warnings in Device Manager commonly relate to:",
      choices: [
        "Endpoint/resource limits on USB controllers with many devices",
        "SMTP banner length",
        "DNSSEC algorithms",
        "RAID stripe size"
      ],
      answer: 0,
      explanation: "USB controllers have finite endpoint/resources; hubs/devices can exhaust them."
    },
    {
      id: "x-c2-st12",
      core: 2,
      domain: "Software Troubleshooting",
      question: "A mobile app fails to install from an unofficial store. Security-wise you should:",
      choices: [
        "Prefer trusted stores/sources and scan; avoid sideloaded unknowns",
        "Disable all OS updates permanently",
        "Jailbreak immediately as policy",
        "Enable developer options for all users by default"
      ],
      answer: 0,
      explanation: "Unofficial sources raise malware risk; use approved distribution channels."
    },
    {
      id: "x-c2-st13",
      core: 2,
      domain: "Software Troubleshooting",
      question: "Certificate warnings on many HTTPS sites after a date jump usually mean:",
      choices: [
        "System clock is wrong—fix time/NTP",
        "All CAs on Earth revoked simultaneously only",
        "The GPU is overheating",
        "The ADF is jammed"
      ],
      answer: 0,
      explanation: "TLS validity depends on correct system time."
    },
    {
      id: "x-c2-st14",
      core: 2,
      domain: "Software Troubleshooting",
      question: "Random browser redirects with a hijacked homepage after a free utility install suggest:",
      choices: [
        "PUP/browser hijacker—remove software/extensions and reset browser",
        "Need for more static routes",
        "Need to enable Telnet",
        "Need to disable NX bit"
      ],
      answer: 0,
      explanation: "Hijackers alter browser settings/extensions and ride bundled installers."
    },
    {
      id: "x-c2-st15",
      core: 2,
      domain: "Software Troubleshooting",
      question: "Windows Update fails repeatedly with corruption errors. A common next tool is:",
      choices: [
        "DISM repair then SFC, plus reviewing update logs",
        "Degaussing the SSD",
        "Forcing WEP on the AP",
        "Deleting EFI and hoping"
      ],
      answer: 0,
      explanation: "Component store repairs (DISM) and SFC address many update corruptions."
    },
    {
      id: "x-c2-st16",
      core: 2,
      domain: "Software Troubleshooting",
      question: "Bluetooth audio works until the phone sleeps, then fails to reconnect. First checks?",
      choices: [
        "Bluetooth toggles, pairing, OS power restrictions, and device firmware/app settings",
        "RAID controller battery",
        "SMTP AUTH",
        "Punchdown continuity only"
      ],
      answer: 0,
      explanation: "Mobile Bluetooth issues are often settings/power/pairing related."
    },
    {
      id: "x-c2-st17",
      core: 2,
      domain: "Software Troubleshooting",
      question: "An application needs a hardware token present to launch. If missing, users see license errors. This relates to:",
      choices: [
        "Application requirement for external hardware tokens",
        "Mandatory OLED panels",
        "Mandatory satellite WAN",
        "Mandatory RAID 6"
      ],
      answer: 0,
      explanation: "Some apps require dongles/tokens as licensing/hardware prerequisites."
    },

    // —— Operational procedures ——
    {
      id: "x-c2-op13",
      core: 2,
      domain: "Operational Procedures",
      question: "A CMDB is primarily used for:",
      choices: [
        "Tracking configuration items/assets and relationships",
        "Calibrating inkjet heads",
        "Tuning Wi-Fi RTS thresholds only",
        "Storing only browser cookies"
      ],
      answer: 0,
      explanation: "Configuration management databases support asset/config tracking."
    },
    {
      id: "x-c2-op14",
      core: 2,
      domain: "Operational Procedures",
      question: "An emergency change differs from a standard change mainly by:",
      choices: [
        "Urgency/risk handling and accelerated approval paths",
        "Never needing documentation",
        "Only changing wallpapers",
        "Only updating DNS TTL to 5 weeks"
      ],
      answer: 0,
      explanation: "Change types (standard/normal/emergency) vary approval and risk handling."
    },
    {
      id: "x-c2-op15",
      core: 2,
      domain: "Operational Procedures",
      question: "GFS backup rotation refers to:",
      choices: [
        "Grandfather-father-son media rotation scheme",
        "GPU-frame-sync",
        "GPT-FAT-swap",
        "Grease-fan-screw torque only"
      ],
      answer: 0,
      explanation: "GFS is a classic backup rotation model."
    },
    {
      id: "x-c2-op16",
      core: 2,
      domain: "Operational Procedures",
      question: "A synthetic full backup typically:",
      choices: [
        "Constructs a full image from existing backups without re-reading all production data the same way",
        "Always means copying every byte from production nightly with no catalog",
        "Is identical to RAID scrubbing",
        "Is only for optical discs"
      ],
      answer: 0,
      explanation: "Synthetic fulls build full recovery points from backup data efficiently."
    },
    {
      id: "x-c2-op17",
      core: 2,
      domain: "Operational Procedures",
      question: "Proper lifting technique for heavy UPS units emphasizes:",
      choices: [
        "Legs/do not twist; get help; follow safety guidance",
        "Lift with the back bent sharply",
        "Wear loose dangling jewelry into the rack",
        "Bypass ESD controls intentionally"
      ],
      answer: 0,
      explanation: "Personal safety includes correct lifting and asking for assistance."
    },
    {
      id: "x-c2-op18",
      core: 2,
      domain: "Operational Procedures",
      question: "A surge suppressor differs from a UPS mainly because a UPS also provides:",
      choices: [
        "Battery runtime during outages (UPS), while surge strips mainly divert spikes",
        "Only prettier LEDs",
        "Only PoE++",
        "Only RAID caching"
      ],
      answer: 0,
      explanation: "UPS units bridge power loss; surge devices focus on transient protection."
    },
    {
      id: "x-c2-op19",
      core: 2,
      domain: "Operational Procedures",
      question: "Order of volatility reminds responders to collect first:",
      choices: [
        "Most volatile data (e.g., memory) before less volatile storage when preserving evidence",
        "Only the cardboard box last always first",
        "Only the UPS serial sticker",
        "Only the toner SDS last"
      ],
      answer: 0,
      explanation: "Incident response preserves volatile evidence before it disappears."
    },
    {
      id: "x-c2-op20",
      core: 2,
      domain: "Operational Procedures",
      question: "An EULA primarily governs:",
      choices: [
        "Software license terms the user accepts",
        "Electrical conduit fill",
        "Wi-Fi regulatory DFS",
        "Fiber bend radius only"
      ],
      answer: 0,
      explanation: "End-user license agreements define software usage rights/restrictions."
    },
    {
      id: "x-c2-op21",
      core: 2,
      domain: "Operational Procedures",
      question: "PII handling requirements exist because:",
      choices: [
        "Personal identifiable information is regulated/sensitive and must be protected",
        "PII means 'Public Internet Interface'",
        "PII is a RAID level",
        "PII is a display connector"
      ],
      answer: 0,
      explanation: "Regulated data categories include PII, payment, and health information."
    },
    {
      id: "x-c2-op22",
      core: 2,
      domain: "Operational Procedures",
      question: "An AUP (acceptable use policy) typically defines:",
      choices: [
        "Allowed/forbidden use of company systems and data",
        "Only the color of Ethernet boots",
        "Only the PSU modular cabling diagram",
        "Only the ADF pick roller SKU"
      ],
      answer: 0,
      explanation: "AUPs set behavioral/rules expectations for systems use."
    },
    {
      id: "x-c2-op23",
      core: 2,
      domain: "Operational Procedures",
      question: "Which Windows script extension is classic batch scripting?",
      choices: [".bat", ".dmg", ".app", ".pkg"],
      answer: 0,
      explanation: "`.bat`/`.cmd` are traditional Windows batch scripts; also know .ps1/.vbs/.js/.py/.sh."
    },
    {
      id: "x-c2-op24",
      core: 2,
      domain: "Operational Procedures",
      question: "RMM tools are primarily used by IT teams to:",
      choices: [
        "Remotely monitor and manage many endpoints",
        "Replace all firewalls with hubs",
        "Print multipart forms",
        "Tone-trace fiber"
      ],
      answer: 0,
      explanation: "Remote monitoring and management platforms support MSPs/IT ops at scale."
    },
    {
      id: "x-c2-op25",
      core: 2,
      domain: "Operational Procedures",
      question: "VNC remote access should be exposed to the Internet only with:",
      choices: [
        "Strong encryption/auth protections (often via VPN) and hardened configs",
        "No password on port 5900 publicly",
        "Telnet port forward without MFA",
        "Default vendor passwords"
      ],
      answer: 0,
      explanation: "Remote tools need secure transport and authentication; raw open VNC is risky."
    },
    {
      id: "x-c2-op26",
      core: 2,
      domain: "Operational Procedures",
      question: "AI bias as an A+ concept refers to:",
      choices: [
        "Systematic skewed outputs reflecting training data/limitations",
        "Magnetic tape bias only",
        "Display white-balance bias only",
        "PSU ripple only"
      ],
      answer: 0,
      explanation: "V15 AI topics include bias, hallucinations, accuracy, and privacy/policy."
    },
    {
      id: "x-c2-op27",
      core: 2,
      domain: "Operational Procedures",
      question: "When a customer is upset, interrupting them repeatedly violates which guidance?",
      choices: [
        "Active listening / professionalism expectations",
        "RAID rebuild priority",
        "DHCP conflict detection",
        "ECC scrub schedules"
      ],
      answer: 0,
      explanation: "A+ professionalism stresses listening, clarity, and respectful communication."
    },
    {
      id: "x-c2-op28",
      core: 2,
      domain: "Operational Procedures",
      question: "Asset tags help primarily with:",
      choices: [
        "Inventory tracking and lifecycle management",
        "Increasing clock speeds",
        "Encrypting SMTP",
        "Improving OLED contrast"
      ],
      answer: 0,
      explanation: "Asset management uses tags/IDs, warranties, and assignment records."
    }
  ];

  window.AP_QUESTIONS = (window.AP_QUESTIONS || []).concat(extra);
})();
