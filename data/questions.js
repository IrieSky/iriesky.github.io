/**
 * Original CompTIA A+ style practice questions (Core 1 220-1101 & Core 2 220-1102).
 * Not affiliated with CompTIA. For study practice only.
 */
window.AP_QUESTIONS = [
  // ——— Core 1: Mobile Devices ———
  {
    id: "c1-m-01",
    core: 1,
    domain: "Mobile Devices",
    question: "A technician needs to replace a cracked screen on a modern smartphone that uses adhesive instead of screws along the bezel. Which tool is most appropriate to open the device safely?",
    choices: [
      "Needle-nose pliers",
      "Plastic pry tool and heat pad",
      "Metal putty knife",
      "Torx T15 screwdriver"
    ],
    answer: 1,
    explanation: "Heat softens adhesive and a plastic pry tool reduces the risk of cutting flex cables or cracking the housing. Metal tools and pliers can damage the display and internals."
  },
  {
    id: "c1-m-02",
    core: 1,
    domain: "Mobile Devices",
    question: "Which connector type is most commonly used for charging and data on current Android phones from major manufacturers?",
    choices: ["Lightning", "USB-C", "Micro-USB B", "Mini-USB"],
    answer: 1,
    explanation: "USB-C is the current standard for most Android devices. Lightning is Apple-specific; Micro-USB and Mini-USB are legacy."
  },
  {
    id: "c1-m-03",
    core: 1,
    domain: "Mobile Devices",
    question: "A user reports their laptop trackpad stops working whenever an external USB mouse is connected, but works again when the mouse is unplugged. What is the most likely cause?",
    choices: [
      "Failing CMOS battery",
      "Trackpad disabled when external pointing device is present",
      "Corrupt GPU driver",
      "Bad RAM module"
    ],
    answer: 1,
    explanation: "Many laptops include a BIOS/OS setting that disables the internal trackpad when an external mouse is detected."
  },
  {
    id: "c1-m-04",
    core: 1,
    domain: "Mobile Devices",
    question: "Which cellular technology generation introduced widespread support for simultaneous voice and high-speed data on most consumer smartphones?",
    choices: ["2G", "3G", "4G LTE", "CDMA"],
    answer: 2,
    explanation: "4G LTE networks commonly support VoLTE and concurrent high-speed data; earlier generations often could not do both well at once."
  },
  {
    id: "c1-m-05",
    core: 1,
    domain: "Mobile Devices",
    question: "A tablet will not charge from a computer USB port but charges normally from a wall charger. What is the most likely explanation?",
    choices: [
      "The tablet battery is completely dead",
      "The computer USB port cannot supply enough current",
      "The charging IC is shorted",
      "The OS needs a factory reset"
    ],
    answer: 1,
    explanation: "Many tablets draw more current than a standard PC USB port can provide; wall adapters are rated for higher amperage."
  },

  // ——— Core 1: Networking ———
  {
    id: "c1-n-01",
    core: 1,
    domain: "Networking",
    question: "Which port does HTTPS use by default?",
    choices: ["21", "80", "443", "3389"],
    answer: 2,
    explanation: "HTTPS uses TCP port 443. Port 80 is HTTP, 21 is FTP, and 3389 is RDP."
  },
  {
    id: "c1-n-02",
    core: 1,
    domain: "Networking",
    question: "A SOHO router assigns 192.168.1.50 to a desktop via DHCP. The technician wants this PC to always receive the same address without configuring a static IP on the PC. What should they configure?",
    choices: [
      "APIPA reservation",
      "DHCP reservation / MAC address binding",
      "DNS A record",
      "NAT overload"
    ],
    answer: 1,
    explanation: "A DHCP reservation ties a MAC address to a fixed lease so the host keeps the same IP without a local static configuration."
  },
  {
    id: "c1-n-03",
    core: 1,
    domain: "Networking",
    question: "Which wireless standard operates primarily in the 5 GHz band and supports MU-MIMO with theoretical speeds well above 1 Gbps on compatible hardware?",
    choices: ["802.11b", "802.11g", "802.11n (2.4 GHz only)", "802.11ac (Wi-Fi 5)"],
    answer: 3,
    explanation: "802.11ac (Wi-Fi 5) is a 5 GHz standard with wider channels and MU-MIMO, delivering multi-gigabit theoretical rates."
  },
  {
    id: "c1-n-04",
    core: 1,
    domain: "Networking",
    question: "What is the purpose of a VLAN?",
    choices: [
      "Encrypt all LAN traffic by default",
      "Logically segment a switch into separate broadcast domains",
      "Replace the need for a router on every link",
      "Increase copper cable length beyond 100 meters"
    ],
    answer: 1,
    explanation: "VLANs create logical network segments on the same physical switch infrastructure, separating broadcast domains."
  },
  {
    id: "c1-n-05",
    core: 1,
    domain: "Networking",
    question: "A user cannot reach websites by name but can ping 8.8.8.8 successfully. Which service is most likely misconfigured?",
    choices: ["DHCP", "DNS", "SMTP", "NTP"],
    answer: 1,
    explanation: "Successful IP connectivity with failed name resolution points to DNS."
  },
  {
    id: "c1-n-06",
    core: 1,
    domain: "Networking",
    question: "Which cable type is required for a 10 Gbps Ethernet link up to 55 meters over Cat 6 in a typical office?",
    choices: [
      "Cat 5e UTP is always sufficient at any length",
      "Cat 6 (within distance limits) or Cat 6a",
      "RG-6 coaxial",
      "USB 2.0 extender"
    ],
    answer: 1,
    explanation: "10GBASE-T over Cat 6 is limited in distance; Cat 6a supports 10 Gbps to 100 m. Cat 5e is not the right choice for reliable 10 Gbps."
  },
  {
    id: "c1-n-07",
    core: 1,
    domain: "Networking",
    question: "Which protocol is connection-oriented and guarantees ordered delivery of segments?",
    choices: ["UDP", "TCP", "ICMP", "ARP"],
    answer: 1,
    explanation: "TCP is connection-oriented with sequencing and acknowledgments. UDP is connectionless."
  },
  {
    id: "c1-n-08",
    core: 1,
    domain: "Networking",
    question: "A technician is installing a wireless access point in a warehouse with thick metal shelving. Which action best improves coverage?",
    choices: [
      "Set the channel to 14 in the US",
      "Place APs high and survey for dead zones, adjusting placement and antennas",
      "Disable SSID broadcast",
      "Force all clients to 802.11b only"
    ],
    answer: 1,
    explanation: "Physical placement and a site survey matter most in RF-challenging environments. Channel 14 is not used in the US."
  },

  // ——— Core 1: Hardware ———
  {
    id: "c1-h-01",
    core: 1,
    domain: "Hardware",
    question: "A desktop fails to POST and the motherboard speaker beeps in a repeating pattern documented as “memory failure.” What should the technician try first?",
    choices: [
      "Reformat the SSD",
      "Reseat or replace RAM modules",
      "Update the antivirus definitions",
      "Replace the CMOS battery only"
    ],
    answer: 1,
    explanation: "POST beep codes for memory indicate RAM problems; reseating or swapping modules is the first practical step."
  },
  {
    id: "c1-h-02",
    core: 1,
    domain: "Hardware",
    question: "Which storage interface provides the highest typical consumer throughput for an NVMe SSD?",
    choices: ["SATA III", "PCIe NVMe", "USB 2.0", "PATA/IDE"],
    answer: 1,
    explanation: "NVMe over PCIe far exceeds SATA III’s ~6 Gbps ceiling."
  },
  {
    id: "c1-h-03",
    core: 1,
    domain: "Hardware",
    question: "A power supply label shows +12V @ 40A, +5V @ 20A, and +3.3V @ 20A. Approximately how many watts are available on the +12V rail alone?",
    choices: ["240 W", "480 W", "60 W", "120 W"],
    answer: 1,
    explanation: "Watts = volts × amps → 12 × 40 = 480 W on the +12V rail."
  },
  {
    id: "c1-h-04",
    core: 1,
    domain: "Hardware",
    question: "Which motherboard form factor is typically the largest among ATX, microATX, and Mini-ITX?",
    choices: ["Mini-ITX", "microATX", "ATX", "Nano-ITX"],
    answer: 2,
    explanation: "Full ATX is larger than microATX and Mini-ITX and usually offers more expansion slots."
  },
  {
    id: "c1-h-05",
    core: 1,
    domain: "Hardware",
    question: "A user wants dual monitors from a GPU that has one HDMI and one DisplayPort output. Which statement is correct?",
    choices: [
      "Only one monitor can ever be used",
      "Both ports can typically drive separate displays simultaneously",
      "DisplayPort and HDMI cannot be used at the same time on any GPU",
      "A USB-C hub is always required"
    ],
    answer: 1,
    explanation: "Modern GPUs support multi-monitor setups using different output connectors at once."
  },
  {
    id: "c1-h-06",
    core: 1,
    domain: "Hardware",
    question: "Which printer type uses a heated fuser assembly to bond toner to paper?",
    choices: ["Inkjet", "Thermal receipt", "Laser", "Dot matrix"],
    answer: 2,
    explanation: "Laser printers melt toner onto paper with a fuser. Inkjets spray ink; impact and direct thermal work differently."
  },
  {
    id: "c1-h-07",
    core: 1,
    domain: "Hardware",
    question: "What does ECC memory provide that non-ECC memory does not?",
    choices: [
      "Higher clock speeds exclusively",
      "Detection and correction of certain memory errors",
      "Built-in Wi-Fi",
      "Automatic overclocking"
    ],
    answer: 1,
    explanation: "ECC (Error-Correcting Code) RAM can detect and correct single-bit errors, important for servers and workstations."
  },
  {
    id: "c1-h-08",
    core: 1,
    domain: "Hardware",
    question: "A technician installs a new CPU cooler. After boot, the system randomly shuts down under load. Temperatures in the UEFI idle reading look normal. What should be checked next?",
    choices: [
      "Whether thermal paste was applied and the cooler is firmly mounted",
      "The Windows product key",
      "The Ethernet patch cable category",
      "Browser extensions"
    ],
    answer: 0,
    explanation: "Load thermal shutdowns after a cooler install often mean poor contact or missing paste even if brief idle readings look fine."
  },

  // ——— Core 1: Virtualization & Cloud ———
  {
    id: "c1-v-01",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question: "Which cloud model delivers applications over the Internet so customers do not manage the underlying OS or hardware?",
    choices: ["IaaS", "PaaS", "SaaS", "DaaS storage only"],
    answer: 2,
    explanation: "Software as a Service provides the application itself (e.g., web email). IaaS is infrastructure; PaaS is a platform for building apps."
  },
  {
    id: "c1-v-02",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question: "A hypervisor that runs directly on bare-metal hardware (not on top of a host OS) is called:",
    choices: ["Type 2 hypervisor", "Type 1 hypervisor", "Container runtime only", "Terminal emulator"],
    answer: 1,
    explanation: "Type 1 (bare-metal) hypervisors run on the hardware. Type 2 runs as software on a host OS."
  },
  {
    id: "c1-v-03",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question: "Why must virtualization be enabled in UEFI/BIOS for many desktop hypervisors?",
    choices: [
      "It unlocks extra USB ports",
      "CPU virtualization extensions (Intel VT-x / AMD-V) are required for efficient VM execution",
      "It increases HDD capacity",
      "It disables Secure Boot permanently"
    ],
    answer: 1,
    explanation: "Modern hypervisors rely on hardware virtualization extensions exposed via firmware settings."
  },
  {
    id: "c1-v-04",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question: "Which characteristic best describes rapid elasticity in cloud computing?",
    choices: [
      "Resources scale up or down quickly with demand",
      "Data never leaves the local LAN",
      "Only one user can access the service",
      "Billing is always a fixed yearly fee with no metering"
    ],
    answer: 0,
    explanation: "Rapid elasticity means capacity can expand and shrink quickly as workload changes."
  },

  // ——— Core 1: Troubleshooting ———
  {
    id: "c1-t-01",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "A projector displays a blurry image even after focus adjustment. Distant edges stay soft. What is the most likely cause?",
    choices: [
      "Wrong input resolution / keystone or throw distance issue",
      "Dead CMOS battery",
      "DNS failure",
      "Empty toner cartridge"
    ],
    answer: 0,
    explanation: "Projector image quality depends on resolution match, keystone correction, and proper distance from the screen."
  },
  {
    id: "c1-t-02",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "Intermittent wired network drops occur only when the cable is flexed near the RJ45 connector. What should you do?",
    choices: [
      "Update the GPU driver",
      "Replace the patch cable / reterminate the connector",
      "Disable IPv6 globally as the first step",
      "Format the system drive"
    ],
    answer: 1,
    explanation: "Symptoms tied to cable movement indicate a physical cabling or connector fault."
  },
  {
    id: "c1-t-03",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "A PC powers on, fans spin, but there is no display and no beep codes. Which component should you suspect early in the process?",
    choices: [
      "GPU/CPU seating or power connectors / PSU rails",
      "The user’s browser homepage",
      "SMTP relay settings",
      "Printer spooler"
    ],
    answer: 0,
    explanation: "No POST activity with power present often points to CPU, RAM, GPU, motherboard, or power delivery issues."
  },
  {
    id: "c1-t-04",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "According to CompTIA’s troubleshooting methodology, what comes immediately after identifying the problem?",
    choices: [
      "Document findings",
      "Establish a theory of probable cause",
      "Verify full system functionality",
      "Implement the preventative measure only"
    ],
    answer: 1,
    explanation: "After identifying the problem, you establish a theory of probable cause, then test the theory."
  },
  {
    id: "c1-t-05",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "A laser printer produces pages with a repeating horizontal artifact every few inches. What is the most likely culprit?",
    choices: [
      "Dirty or damaged drum / roller with a periodic defect",
      "Incorrect default gateway",
      "Low virtual memory",
      "Wrong Wi-Fi channel"
    ],
    answer: 0,
    explanation: "Repeating marks that match roller circumference usually indicate a drum, fuser, or roller defect."
  },
  {
    id: "c1-t-06",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "Users on one switch cannot reach the default gateway, but the gateway pings fine from another VLAN. What is a likely cause?",
    choices: [
      "Incorrect VLAN assignment or missing SVI/routing for that VLAN",
      "All NICs have failed simultaneously",
      "DHCP is providing public DNS only",
      "The ISP changed SMTP ports"
    ],
    answer: 0,
    explanation: "Gateway reachability confined to other VLANs often means the clients’ VLAN lacks correct membership or Layer 3 interface configuration."
  },

  // ——— Core 2: Operating Systems ———
  {
    id: "c2-o-01",
    core: 2,
    domain: "Operating Systems",
    question: "Which Windows utility is used to safely edit the boot configuration data store?",
    choices: ["msconfig only", "bcdedit", "chkdsk /f", "sfc /scannow"],
    answer: 1,
    explanation: "bcdedit manages the Boot Configuration Data. msconfig can change some boot options but bcdedit is the dedicated BCD tool."
  },
  {
    id: "c2-o-02",
    core: 2,
    domain: "Operating Systems",
    question: "In Linux, which command lists files including hidden ones in the current directory?",
    choices: ["ls -a", "dir /ah", "chmod 777", "pwd -l"],
    answer: 0,
    explanation: "`ls -a` shows all entries including those starting with a dot (hidden)."
  },
  {
    id: "c2-o-03",
    core: 2,
    domain: "Operating Systems",
    question: "A technician needs a clean install of Windows 11 on a laptop that must meet Secure Boot and TPM requirements. Which firmware feature set is required?",
    choices: [
      "Legacy BIOS only with MBR",
      "UEFI with Secure Boot and TPM 2.0 (typical Windows 11 baseline)",
      "CSM enabled with no TPM",
      "RAID firmware disabled forever"
    ],
    answer: 1,
    explanation: "Windows 11’s mainstream requirements include UEFI, Secure Boot, and TPM 2.0."
  },
  {
    id: "c2-o-04",
    core: 2,
    domain: "Operating Systems",
    question: "Which macOS feature creates local snapshots and time-based backups to an external disk?",
    choices: ["Time Machine", "File History", "Shadow Copy only on Linux", "System Restore points exclusively"],
    answer: 0,
    explanation: "Time Machine is Apple’s backup system for macOS."
  },
  {
    id: "c2-o-05",
    core: 2,
    domain: "Operating Systems",
    question: "What is the primary purpose of Disk Management in Windows?",
    choices: [
      "Configure firewall rules",
      "Create, format, extend, and assign drive letters to volumes",
      "Edit the hosts file only",
      "Manage browser certificates"
    ],
    answer: 1,
    explanation: "Disk Management handles disks, partitions/volumes, formatting, and drive letters."
  },
  {
    id: "c2-o-06",
    core: 2,
    domain: "Operating Systems",
    question: "Which Windows command repairs protected system files by replacing incorrect versions with known good copies?",
    choices: ["ipconfig /flushdns", "sfc /scannow", "netstat -an", "tracert"],
    answer: 1,
    explanation: "System File Checker (`sfc /scannow`) scans and repairs system files."
  },
  {
    id: "c2-o-07",
    core: 2,
    domain: "Operating Systems",
    question: "A Linux administrator needs to change permissions so the owner can read/write/execute, the group can read/execute, and others have no access. Which mode is correct?",
    choices: ["777", "750", "644", "111"],
    answer: 1,
    explanation: "750 = rwx for owner, r-x for group, --- for others."
  },
  {
    id: "c2-o-08",
    core: 2,
    domain: "Operating Systems",
    question: "Which Windows feature allows multiple users to have separate profiles and permissions on the same PC?",
    choices: [
      "Workgroups are impossible on Windows",
      "Local user accounts / Microsoft accounts with NTFS permissions",
      "APIPA addressing",
      "QoS packet tagging"
    ],
    answer: 1,
    explanation: "Windows supports multiple user accounts with separate profiles and permission controls."
  },
  {
    id: "c2-o-09",
    core: 2,
    domain: "Operating Systems",
    question: "What does the `ipconfig /release` command do on a Windows DHCP client?",
    choices: [
      "Deletes the Windows folder",
      "Releases the current DHCP-assigned IPv4 address lease",
      "Flushes the ARP cache only",
      "Resets the GPU driver"
    ],
    answer: 1,
    explanation: "`ipconfig /release` drops the current DHCP lease; `/renew` requests a new one."
  },

  // ——— Core 2: Security ———
  {
    id: "c2-s-01",
    core: 2,
    domain: "Security",
    question: "Which authentication factor is “something you are”?",
    choices: ["Password", "Smart card", "Fingerprint biometric", "PIN written on a sticky note"],
    answer: 2,
    explanation: "Biometrics are “something you are.” Passwords/PINs are knowledge; smart cards are possession."
  },
  {
    id: "c2-s-02",
    core: 2,
    domain: "Security",
    question: "A technician encrypts an entire Windows system drive so data is unreadable if the disk is stolen. Which feature fits this requirement?",
    choices: ["BitLocker", "BranchCache", "Remote Desktop", "Snipping Tool"],
    answer: 0,
    explanation: "BitLocker provides full-volume encryption on Windows."
  },
  {
    id: "c2-s-03",
    core: 2,
    domain: "Security",
    question: "Which social engineering attack sends fraudulent messages that appear to come from a trusted source to steal credentials?",
    choices: ["Tailgating", "Phishing", "Dumpster diving", "Shoulder surfing"],
    answer: 1,
    explanation: "Phishing uses deceptive messages (email/SMS/etc.) to trick users into revealing secrets or installing malware."
  },
  {
    id: "c2-s-04",
    core: 2,
    domain: "Security",
    question: "What is the benefit of enabling a BIOS/UEFI supervisor (admin) password?",
    choices: [
      "It encrypts the SSD automatically",
      "It restricts changes to firmware settings",
      "It replaces the need for OS login",
      "It blocks all USB devices permanently without other settings"
    ],
    answer: 1,
    explanation: "A firmware admin password helps prevent unauthorized changes to boot order and other UEFI/BIOS settings."
  },
  {
    id: "c2-s-05",
    core: 2,
    domain: "Security",
    question: "Which practice best hardens a SOHO wireless network?",
    choices: [
      "WEP with SSID “admin” and default router password",
      "WPA3 (or WPA2-AES), strong passphrase, changed default admin credentials",
      "Open network for convenience",
      "Disable all firewalls permanently"
    ],
    answer: 1,
    explanation: "Modern encryption, a strong key, and non-default admin credentials are baseline wireless hardening steps."
  },
  {
    id: "c2-s-06",
    core: 2,
    domain: "Security",
    question: "A user clicks a fake invoice attachment and the files on their Documents folder are renamed with a strange extension. What type of malware is most likely?",
    choices: ["Adware toolbar", "Ransomware", "Firmware rootkit only on the GPU", "Spam relay without payload"],
    answer: 1,
    explanation: "Mass file renaming/encryption with ransom demands is classic ransomware behavior."
  },
  {
    id: "c2-s-07",
    core: 2,
    domain: "Security",
    question: "Which principle grants users only the permissions required to perform their job?",
    choices: ["Implicit deny only", "Least privilege", "Security through obscurity", "Bring your own vulnerability"],
    answer: 1,
    explanation: "Least privilege limits access rights to the minimum necessary."
  },
  {
    id: "c2-s-08",
    core: 2,
    domain: "Security",
    question: "What does MFA (multi-factor authentication) require?",
    choices: [
      "Two passwords of different lengths",
      "At least two different authentication factor types",
      "A single long passphrase",
      "Disabling all biometrics"
    ],
    answer: 1,
    explanation: "MFA combines distinct factor categories (e.g., password + phone approval or biometric)."
  },

  // ——— Core 2: Software Troubleshooting ———
  {
    id: "c2-st-01",
    core: 2,
    domain: "Software Troubleshooting",
    question: "Windows fails to start and displays a blue screen with STOP codes after a driver update. What is a reasonable early remediation?",
    choices: [
      "Boot to Safe Mode or WinRE and roll back / remove the driver",
      "Replace the motherboard immediately",
      "Buy a new ISP plan",
      "Disable the CMOS battery"
    ],
    answer: 0,
    explanation: "Safe Mode / recovery environment lets you uninstall or roll back a bad driver without a full hardware swap."
  },
  {
    id: "c2-st-02",
    core: 2,
    domain: "Software Troubleshooting",
    question: "A mobile app crashes on launch after an OS update. Other apps work. What should you try first?",
    choices: [
      "Factory reset the phone immediately",
      "Force stop, clear cache/data, or reinstall the app; check for an app update",
      "Replace the digitizer",
      "Change the APN to a random value"
    ],
    answer: 1,
    explanation: "App-specific failures after OS updates are often fixed by clearing data or updating/reinstalling the app before drastic resets."
  },
  {
    id: "c2-st-03",
    core: 2,
    domain: "Software Troubleshooting",
    question: "A Windows PC is extremely slow; Task Manager shows Disk at 100% with little app activity. Which built-in tool helps identify the offending process?",
    choices: ["Paint", "Task Manager / Resource Monitor", "Notepad", "Character Map"],
    answer: 1,
    explanation: "Task Manager and Resource Monitor show which processes are saturating disk, CPU, or memory."
  },
  {
    id: "c2-st-04",
    core: 2,
    domain: "Software Troubleshooting",
    question: "Browsers on a PC all redirect to unwanted search sites. Antivirus finds PUPs. Besides removing the PUPs, what else should you check?",
    choices: [
      "Browser extensions, homepage, and search engine settings",
      "Only the HDMI cable",
      "Printer toner levels",
      "The building’s electrical panel exclusively"
    ],
    answer: 0,
    explanation: "Browser hijackers often change extensions, homepage, and default search provider."
  },
  {
    id: "c2-st-05",
    core: 2,
    domain: "Software Troubleshooting",
    question: "An application needs .NET Desktop Runtime but Windows shows an error that it is missing. What is the correct fix?",
    choices: [
      "Install the required runtime/redistributable from a trusted Microsoft source",
      "Format the EFI partition",
      "Disable DEP globally forever",
      "Set the system clock to 1999"
    ],
    answer: 0,
    explanation: "Missing framework/runtime errors are resolved by installing the correct redistributable."
  },
  {
    id: "c2-st-06",
    core: 2,
    domain: "Software Troubleshooting",
    question: "A user cannot print to a network printer that others can use. The print queue on their PC shows jobs stuck. What is a common first step?",
    choices: [
      "Restart the Print Spooler service and clear stuck jobs",
      "Replace the building’s core switch",
      "Disable IPv4",
      "Delete System32"
    ],
    answer: 0,
    explanation: "Stuck local queues are frequently cleared by restarting the Print Spooler and removing bad jobs."
  },

  // ——— Core 2: Operational Procedures ———
  {
    id: "c2-op-01",
    core: 2,
    domain: "Operational Procedures",
    question: "Before performing internal PC maintenance, which safety step is most important regarding ESD?",
    choices: [
      "Wear an antistatic wrist strap grounded properly / work on an ESD mat",
      "Stand on carpet and touch the CPU pins first",
      "Spray liquid cleaner on the motherboard",
      "Remove batteries from all building UPS units"
    ],
    answer: 0,
    explanation: "ESD protection (strap/mat and proper grounding) prevents damage to sensitive components."
  },
  {
    id: "c2-op-02",
    core: 2,
    domain: "Operational Procedures",
    question: "A change to a production server is planned. What document typically describes the steps, risk, and rollback plan?",
    choices: [
      "Change management / change request documentation",
      "Only an informal chat message with no record",
      "A shipping label",
      "The End User License Agreement for Solitaire"
    ],
    answer: 0,
    explanation: "Change management captures scope, risk, approval, implementation, and rollback details."
  },
  {
    id: "c2-op-03",
    core: 2,
    domain: "Operational Procedures",
    question: "Which backup type copies only data changed since the last full backup and typically resets the archive bit?",
    choices: ["Full", "Differential", "Incremental", "Synthetic optical"],
    answer: 2,
    explanation: "Incremental backups store changes since the last full or incremental and clear the archive attribute (typical definition in A+ materials)."
  },
  {
    id: "c2-op-04",
    core: 2,
    domain: "Operational Procedures",
    question: "When disposing of old hard drives that held customer PII, what is an appropriate practice?",
    choices: [
      "Throw them in recycling unaltered",
      "Perform a secure wipe or physical destruction per policy",
      "Sell them with data intact",
      "Mail them unmarked through public posts"
    ],
    answer: 1,
    explanation: "Drives with sensitive data require sanitization or destruction according to organizational and legal requirements."
  },
  {
    id: "c2-op-05",
    core: 2,
    domain: "Operational Procedures",
    question: "A technician documents the symptoms, actions taken, and outcome after resolving a ticket. Why is this important?",
    choices: [
      "It supports knowledge bases, compliance, and faster future troubleshooting",
      "Documentation is never useful",
      "It increases ESD risk",
      "It voids software warranties automatically"
    ],
    answer: 0,
    explanation: "Good ticketing/documentation builds institutional knowledge and audit trails."
  },
  {
    id: "c2-op-06",
    core: 2,
    domain: "Operational Procedures",
    question: "Which remote access practice is most secure for supporting a user’s PC over the Internet?",
    choices: [
      "Unencrypted VNC on port forwarded RDP without MFA",
      "VPN or approved remote tool with encryption and strong authentication",
      "Telnet to a public IP",
      "Sharing the local admin password on social media"
    ],
    answer: 1,
    explanation: "Encrypted channels plus strong auth (ideally MFA) are required for safe remote support."
  },
  {
    id: "c2-op-07",
    core: 2,
    domain: "Operational Procedures",
    question: "In incident response, what should a technician do first when malware is confirmed on a critical workstation?",
    choices: [
      "Post details publicly",
      "Isolate the system from the network per procedure, then follow the incident plan",
      "Ignore it if performance seems fine",
      "Uninstall the firewall only"
    ],
    answer: 1,
    explanation: "Containment (isolation) limits spread; then follow formal incident-response steps."
  },

  // ——— Extra mixed / high-yield ———
  {
    id: "c1-x-01",
    core: 1,
    domain: "Networking",
    question: "What is the APIPA address range used when a Windows client cannot reach a DHCP server?",
    choices: [
      "10.0.0.0/8",
      "169.254.0.0/16",
      "172.16.0.0/12",
      "192.0.2.0/24"
    ],
    answer: 1,
    explanation: "Automatic Private IP Addressing uses 169.254.0.0/16."
  },
  {
    id: "c1-x-02",
    core: 1,
    domain: "Hardware",
    question: "Which cable is appropriate for connecting a cable modem to a wall CATV outlet?",
    choices: ["Cat 6 UTP", "RG-6 coaxial", "ST fiber", "DisplayPort"],
    answer: 1,
    explanation: "Cable Internet/TV drop uses coaxial (commonly RG-6)."
  },
  {
    id: "c1-x-03",
    core: 1,
    domain: "Mobile Devices",
    question: "What does NFC commonly enable on smartphones?",
    choices: [
      "Satellite broadband",
      "Short-range contactless payments and pairing",
      "Long-distance LoRaWAN only",
      "Replacement for cellular towers"
    ],
    answer: 1,
    explanation: "Near Field Communication supports tap-to-pay and close-proximity data exchange."
  },
  {
    id: "c2-x-01",
    core: 2,
    domain: "Operating Systems",
    question: "Which Windows tool schedules scripts or programs to run at defined times?",
    choices: ["Task Scheduler", "Device Manager", "Disk Cleanup only", "Registry Editor exclusively for scheduling"],
    answer: 0,
    explanation: "Task Scheduler runs tasks on a timetable or in response to triggers."
  },
  {
    id: "c2-x-02",
    core: 2,
    domain: "Security",
    question: "A company requires that lost phones can be remotely erased. What MDM capability is this?",
    choices: ["Remote wipe", "Jailbreaking", "Sideloading", "Tethering"],
    answer: 0,
    explanation: "Remote wipe is a standard MDM control for lost or stolen devices."
  },
  {
    id: "c2-x-03",
    core: 2,
    domain: "Operational Procedures",
    question: "What is the recommended way to handle a toxic toner spill from a laser printer?",
    choices: [
      "Vacuum with a standard household vacuum",
      "Use approved PPE and a toner-safe vacuum / follow MSDS cleanup guidance",
      "Wash it down the sink with hot water",
      "Ignite it to neutralize particles"
    ],
    answer: 1,
    explanation: "Toner requires proper PPE and cleanup methods; household vacuums can aerosolize particles and create hazards."
  },
  {
    id: "c1-x-04",
    core: 1,
    domain: "Hardware",
    question: "A new PC build will not power on. The case power button seems fine. Using a screwdriver to momentarily bridge the PSU’s PS_ON pin to ground on the 24-pin connector is known as:",
    choices: [
      "A paperclip/PSU jump test",
      "Memory channel interleaving",
      "PXE boot",
      "TPM attestation"
    ],
    answer: 0,
    explanation: "Jumping PS_ON to ground tests whether the PSU fans/rails respond independently of the motherboard."
  },
  {
    id: "c1-x-05",
    core: 1,
    domain: "Networking",
    question: "Which device makes forwarding decisions based on MAC addresses within a LAN?",
    choices: ["Hub (legacy multiport repeater)", "Layer 2 switch", "Analog modem", "Patch panel alone"],
    answer: 1,
    explanation: "Switches learn MAC addresses and forward frames to the correct port. Hubs repeat to all ports."
  },
  {
    id: "c2-x-04",
    core: 2,
    domain: "Software Troubleshooting",
    question: "Event Viewer in Windows is primarily used to:",
    choices: [
      "Edit videos",
      "Review system, security, and application logs for errors and warnings",
      "Partition GPT disks only",
      "Flash UEFI firmware"
    ],
    answer: 1,
    explanation: "Event Viewer centralizes logs that help diagnose software and system issues."
  },
  {
    id: "c2-x-05",
    core: 2,
    domain: "Security",
    question: "Which wireless attack involves setting up a rogue AP with a convincing SSID to capture credentials?",
    choices: ["Evil twin", "Bluejacking only on printers", "Cable snipping", "ARP cooling"],
    answer: 0,
    explanation: "An evil twin is a fraudulent access point impersonating a legitimate network."
  },
  {
    id: "c1-x-06",
    core: 1,
    domain: "Virtualization and Cloud Computing",
    question: "A developer needs identical runtime libraries across laptops without full guest OS copies for each app. Which technology fits best?",
    choices: [
      "Hardware RAID 0 only",
      "Containers",
      "Dial-up networking",
      "CRT monitors"
    ],
    answer: 1,
    explanation: "Containers package apps with dependencies while sharing the host OS kernel—lighter than full VMs."
  },
  {
    id: "c2-x-06",
    core: 2,
    domain: "Operating Systems",
    question: "Which Linux command displays the current directory path?",
    choices: ["pwd", "cd ..", "rm -rf /", "yum history undo"],
    answer: 0,
    explanation: "`pwd` prints the working directory."
  },
  {
    id: "c1-x-07",
    core: 1,
    domain: "Hardware and Network Troubleshooting",
    question: "A laptop shows artifacts on the built-in screen but an external monitor looks fine. Where is the fault most likely?",
    choices: [
      "The GPU exclusively in every case",
      "Display cable, inverter/LED driver, or built-in panel",
      "The DHCP server",
      "The CMOS battery alone"
    ],
    answer: 1,
    explanation: "If an external display is clean, the issue often lies with the internal panel or its cable/connection rather than the entire GPU subsystem."
  },
  {
    id: "c2-x-07",
    core: 2,
    domain: "Operational Procedures",
    question: "A ticketing system assigns P1 to a company-wide outage and P4 to a minor peripheral request. This classification is an example of:",
    choices: [
      "Priority / severity-based incident categorization",
      "Disk striping",
      "Port security sticky MAC",
      "GPU passthrough"
    ],
    answer: 0,
    explanation: "Priorities rank how urgently issues must be handled based on business impact."
  },
  {
    id: "c1-x-08",
    core: 1,
    domain: "Networking",
    question: "Which well-known port is used by Remote Desktop Protocol (RDP)?",
    choices: ["22", "25", "3389", "53"],
    answer: 2,
    explanation: "RDP listens on TCP 3389 by default. 22 is SSH, 25 SMTP, 53 DNS."
  },
  {
    id: "c2-x-08",
    core: 2,
    domain: "Security",
    question: "What is the primary security reason to disable unused services and close unused ports on a workstation?",
    choices: [
      "To reduce the attack surface",
      "To increase heat output",
      "To force use of Telnet",
      "To break Windows Update intentionally"
    ],
    answer: 0,
    explanation: "Fewer running services and open ports mean fewer ways for attackers to exploit the system."
  }
];
