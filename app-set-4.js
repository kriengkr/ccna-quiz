const questions = [
  {
    "id": 151,
    "type": "single",
    "english": "Refer to the exhibit. Which route does R1 select for traffic that\nis destined to 192.168.16.2?",
    "thai": "R1 จะเลือก route ใดสำหรับ traffic ไป 192.168.16.2?",
    "choices": {
      "A": "192.168.16.0/21",
      "B": "192.168.16.0/26",
      "C": "192.168.16.0/27",
      "D": "192.168.16.0/24"
    },
    "answer": [
      "C"
    ],
    "why": "Router เลือก longest prefix match และ /27 เจาะจงกว่า /26, /24, /21"
  },
  {
    "id": 152,
    "type": "single",
    "english": "Refer to the exhibit. What is the subnet mask of the route to the\n10.10.13.160 prefix?",
    "thai": "subnet mask ของ route ไป prefix 10.10.13.160 คืออะไร?",
    "choices": {
      "A": "255.256.255.128",
      "B": "255.255.255.240",
      "C": "255.255.248.0",
      "D": "255.255.255.248"
    },
    "answer": [
      "D"
    ],
    "why": "Routing table แสดง 10.10.13.160/29 และ /29 เท่ากับ mask\n255.255.255.248"
  },
  {
    "id": 153,
    "type": "single",
    "english": "What does the implementation of a first-hop redundancy protocol protect against on a network?",
    "thai": "First-hop redundancy protocol ป้องกันปัญหาอะไร?",
    "choices": {
      "A": "spanning-tree loops",
      "B": "default gateway failure",
      "C": "root-bridge loss",
      "D": "BGP neighbor flapping"
    },
    "answer": [
      "B"
    ],
    "why": "HSRP/VRRP/GLBP ทำ gateway สำรองให้ host ยังออกนอก subnet ได้เมื่อ\ngateway หลักล่ม"
  },
  {
    "id": 154,
    "type": "single",
    "english": "Refer to the exhibit. Router R1 must be configured to reach the\n10.0.3.0/24 network from the 10.0.1.0/24 segment. Which command must be\nused to configure the route?",
    "thai": "คำสั่งใดตั้ง route จาก R1 ไป network 10.0.3.0/24?",
    "choices": {
      "A": "ip route 10.0,3.0 0.256.256.255 10.0.4.2",
      "B": "route add 10.0.3.0 mask 255.255.255.0 10.0.4.3",
      "C": "ip route 10.0.3.0 255.255.255.0 10.0.4.3",
      "D": "route add 10.0.3.0 0.265.255.255 10.0.4.2"
    },
    "answer": [
      "C"
    ],
    "why": "Static route บน Cisco ใช้รูปแบบ destination mask next-hop และ\nnext-hop ต้องเป็น router ถัดไป"
  },
  {
    "id": 155,
    "type": "single",
    "english": "Refer to the exhibit. Routers R1 and R2 are configured with RIP as\nthe dynamic routing protocol. A network engineer must configure R1 with\na floating static route to serve as a backup route to network\n192.168.23. Which command must the engineer configure on R1?",
    "thai": "คำสั่งใดตั้ง floating static route สำรองไป 192.168.23.0?",
    "choices": {
      "A": "iproute 192 168.23.0 255.255 255.0 192.168.13.3 121",
      "B": "ip route 192.168.23.0 255.255.255.0 192.168.13.3 100",
      "C": "ip route 192.168.23.0 255.255.255.0 192.168.13.3",
      "D": "ip route 192.168.23.0 255.255.255.255 192.168.13.3 121"
    },
    "answer": [
      "A"
    ],
    "why": "RIP มี AD 120 ดังนั้น static สำรองต้องใส่ AD สูงกว่า 120 เช่น 121"
  },
  {
    "id": 156,
    "type": "single",
    "english": "Which plane is centralized in software-defined networking?",
    "thai": "SDN รวม plane ใดไว้ที่ศูนย์กลาง?",
    "choices": {
      "A": "data",
      "B": "control",
      "C": "application",
      "D": "senices"
    },
    "answer": [
      "B"
    ],
    "why": "SDN controller รวม control plane เพื่อคุม policy และเส้นทางจากศูนย์กลาง"
  },
  {
    "id": 157,
    "type": "single",
    "english": "Which cable type must be used when connecting a router and\nswitch together usmg these: 1. Pins 1 and 2 are receivers and pins 3 and\n6 are transmitters 2. Auto detection MDL-X is unavailable.",
    "thai": "ถ้าไม่มี auto MDI-X ต่อ router กับ switch ต้องใช้สายแบบใด?",
    "choices": {
      "A": "straight-through:",
      "B": "console",
      "C": "rollover",
      "D": "crossover"
    },
    "answer": [
      "A"
    ],
    "why": "อุปกรณ์คนละชนิดเดิมใช้ straight-through ส่วน crossover ใช้กับชนิดเดียวกัน"
  },
  {
    "id": 158,
    "type": "single",
    "english": "Which protocol does Ansible use to push modules to nodes in a\nnetwork?",
    "thai": "Ansible ใช้ protocol ใด push module ไปยัง node?",
    "choices": {
      "A": "SNMP",
      "B": "SSH",
      "C": "Telnet",
      "D": "Kerberos"
    },
    "answer": [
      "B"
    ],
    "why": "Ansible ใช้ SSH เป็นหลักในการเชื่อมต่อและรัน task บนอุปกรณ์/เครื่องปลายทาง"
  },
  {
    "id": 159,
    "type": "single",
    "english": "An engineer must configure a core router with a floating\nstatic default route to the backup router at 10.200.0.2. Which command\nmeets the requirements?",
    "thai": "คำสั่งใดตั้ง floating static default route ไป backup router\n10.200.0.2?",
    "choices": {
      "A": "ip route 0.0.0.0 0.0.0.0 10.200.0.2 10",
      "B": "ip route 0.0.0.00.0.0.0 10.200.0.2 floating",
      "C": "ip route 0.0.0.0.0.0.0.0 10.200.0.2",
      "D": "ip route 0.0.0.0.0.0.0.0 10.200.0.2 1"
    },
    "answer": [
      "A"
    ],
    "why": "Default static route คือ 0.0.0.0/0 และเลข 10 ท้ายคำสั่งคือ AD สำรอง"
  },
  {
    "id": 160,
    "type": "single",
    "english": "Which function generally performed by a tradition al network\ndevice is replaced by a software-defined controller?",
    "thai": "SDN controller แทนหน้าที่ใดของอุปกรณ์ network แบบเดิม?",
    "choices": {
      "A": "encryption and decryption for VPN link processing",
      "B": "encapsulation:and decapsulation of packets in a data-link frame",
      "C": "changing the source or destination address during NAT operations",
      "D": "building route tables and updating the forwarding table"
    },
    "answer": [
      "D"
    ],
    "why": "Controller ตัดสินใจ control plane แล้วส่ง forwarding information\nให้อุปกรณ์"
  },
  {
    "id": 161,
    "type": "single",
    "english": "What is the default interface for in-band wireless network management on a WLC?",
    "thai": "default interface สำหรับ in-band management บน WLC คืออะไร?",
    "choices": {
      "A": "redundant port",
      "B": "out-of-band",
      "C": "witeléss management",
      "D": "senice port"
    },
    "answer": [
      "C"
    ],
    "why": "WLC ใช้ management/wireless management interface สำหรับ SSH, GUI,\nRADIUS และ traffic จัดการ"
  },
  {
    "id": 162,
    "type": "single",
    "english": "An engineer must update the configuration on two PCs in two\ndifferent subnets to communicate locally with each other. One PC is\nconfigured with IP address 192.168.25.128/25 and the other with\n192.168.25.100/25. Which network mask must the engineer configure on\nboth PCs to enable the communication?",
    "thai": "mask ใดทำให้ 192.168.25.128 และ 192.168.25.100 อยู่ subnet\nเดียวกัน?",
    "choices": {
      "A": "255.255.255.0",
      "B": "256.255.255.248",
      "C": "255.255.255.224",
      "D": "255255.255 252"
    },
    "answer": [
      "A"
    ],
    "why": "/25 แยกสอง host คนละ subnet แต่ /24 รวมทั้งคู่ไว้ใน 192.168.25.0/24"
  },
  {
    "id": 163,
    "type": "single",
    "english": "Which enhancement is implemented in WPA3?",
    "thai": "WPA3 เพิ่มความสามารถใด?",
    "choices": {
      "A": "protects against brute force attacks",
      "B": "employs PKI to identify access points",
      "C": "applies 802.1x authentication",
      "D": "uses TKIP"
    },
    "answer": [
      "A"
    ],
    "why": "WPA3 ใช้ SAE ช่วยลดความเสี่ยง offline brute-force จากรหัสผ่าน Wi-Fi"
  },
  {
    "id": 164,
    "type": "single",
    "english": "An office has 8 floors withaproxinatey 30-40 users per floor.\nOne subnet must be used. Command must be configured on the router\nSwitched Virual inerface to use address efficiently?",
    "thai": "mask ใดรองรับ 8 ชั้น ชั้นละประมาณ 30-40 users ใน subnet\nเดียวอย่างคุ้มค่า?",
    "choices": {
      "A": "ip address 192.168.0.0 255.255.254.0",
      "B": "ip address 192.168.0.0 255.255.255.224",
      "C": "ip address 192.168.0.0 255.255.0.0",
      "D": "ip address 192.168.0.0 255.255.255.128"
    },
    "answer": [
      "A"
    ],
    "why": "ต้องรองรับราว 240-320 hosts และ /23 มี usable hosts 510 ตัว"
  },
  {
    "id": 165,
    "type": "single",
    "english": "Refer to the exhibit, The default-information originate command is\nconfigured under the R1 OSPF configuration. After testing, workstations\nor VLAN 20 at Site B cannot reach a DNS server on the intemet. Which\naction corrects the configuration issue?",
    "thai": "ต้องแก้อะไรเมื่อ Site B VLAN 20 ออก Internet ไม่ได้หลังตั้ง\ndefault-information originate บน R1?",
    "choices": {
      "A": "Configure the ip route 0.0.0.0 0.0.0.0 10.10.10.2 command on R2",
      "B": "Add the default-information originate command on R2",
      "C": "Configure the ip route 0.0.0.0 0.0.0.0 10.10.10.18 command on R1",
      "D": "Add the always keyword to the default-information originate command\non R1"
    },
    "answer": [
      "C"
    ],
    "why": "default-information originate จะประกาศ default ได้เมื่อ R1 มี default\nroute จริงไป Internet"
  },
  {
    "id": 166,
    "type": "single",
    "english": "Refer to the exhibit. A packet is being sent across router R1 to\nhost 172.16.0.14. What is the destination route for the packet?",
    "thai": "packet ไป host 172.16.0.14 จะใช้ route ใด?",
    "choices": {
      "A": "209.165.200.250 via Serial0/0/0",
      "B": "209.165.200.254 via Serial0/0/1",
      "C": "209.165.200.254 via Serial0/0/0",
      "D": "209.165.200.246 via Serial0/1/0"
    },
    "answer": [
      "D"
    ],
    "why": "172.16.0.14 ไม่ match route 172.16.3.0 จึงตกไปใช้ default route"
  },
  {
    "id": 167,
    "type": "single",
    "english": "In Software-defined architecture, which plane handles\nswitching for traffic through a Cisco router?",
    "thai": "ใน SDN plane ใดทำหน้าที่ส่งต่อ traffic ผ่าน router?",
    "choices": {
      "A": "application",
      "B": "Management",
      "C": "data",
      "D": "Control"
    },
    "answer": [
      "C"
    ],
    "why": "Data plane ทำหน้าที่ forwarding/switching packet จริง"
  },
  {
    "id": 168,
    "type": "single",
    "english": "How are VLAN hopping attacks mitigated?",
    "thai": "ลดความเสี่ยง VLAN hopping ได้อย่างไร?",
    "choices": {
      "A": "configure extended VLANs",
      "B": "manually implement trunk ports and disable DTP",
      "C": "enable dynamic ARP inspection",
      "D": "activate all ports and place in the default VLAN"
    },
    "answer": [
      "B"
    ],
    "why": "กำหนด trunk เองและปิด DTP ลดโอกาสที่ attacker negotiate trunk ปลอม"
  },
  {
    "id": 169,
    "type": "single",
    "english": "Refer to the exhibit. What does the host do when using the IPv4 Preferred function?",
    "thai": "IPv4 Preferred หมายถึง host ทำอะไรตอนต่อ…..?",
    "choices": {
      "A": "It continues to use a statically assigned IPv4 address",
      "B": "It prefers a pool of addresses when renewing the IPv4 host IP address",
      "C": "It forces the DNS server to provide the same IPv4 address at each renewal",
      "D": "It requests the same IP address when it renews its lease"
    },
    "answer": [
      "D"
    ],
    "why": "Preferred บ่งชี้ address ที่ใช้งานอยู่ และ DHCP client มักขอใช้ IP เดิมเมื่อ renew"
  },
  {
    "id": 170,
    "type": "single",
    "english": "Refer to the exhibit. A network administrator configures an\ninterface on a new switch so that it connects to interface Gi1/0/1 on\nswitch Cat9300-1. Which configuration must be applied to the new\ninterface?",
    "thai": "ต้องตั้งค่า interface ใหม่อย่างไรให้ match trunk บน Cat9300?",
    "choices": {
      "A": "switchport mode dynamic desirable\nswitchport trunk native vian 321\nswitchport trunk allowed vian 100,200,300",
      "B": "switchport nonegotiate\nswitchport access vlan 321\nswitchport trunk allowed vian except 2-1001",
      "C": "switchport mode trunk\nswitchport trunk native vlan 321\nswitchport trunk allowed vian 100,200,300",
      "D": "switchport trunk encapsulation dot1q\nswitchport trunk native vian 321\nswitchport trunk allowed vian 100-300"
    },
    "answer": [
      "C"
    ],
    "why": "ต้อง match trunk mode, native VLAN และ allowed VLAN list ของฝั่งเดิม"
  },
  {
    "id": 171,
    "type": "single",
    "english": "Which component controls and distributes physical resources\nfor each virtual machine?",
    "thai": "component ใดควบคุมและแบ่ง resource ให้ VM?",
    "choices": {
      "A": "CPU",
      "B": "Hypenisor",
      "C": "physical enclosure",
      "D": "OS"
    },
    "answer": [
      "B"
    ],
    "why": "Hypervisor จัดสรร CPU, memory, storage และ network ให้ virtual\nmachines"
  },
  {
    "id": 172,
    "type": "single",
    "english": "Refer to the exhibit. What does apple represent within the JSON\ndata?",
    "thai": "ใน JSON ค่า apple เป็นชนิดข้อมูลใด?",
    "choices": {
      "A": "String",
      "B": "Object",
      "C": "Number",
      "D": "Array"
    },
    "answer": [
      "A"
    ],
    "why": "apple อยู่ในเครื่องหมายคำพูดและเป็นข้อความ จึงเป็น string"
  },
  {
    "id": 173,
    "type": "multiple",
    "english": "What are two behaviors of a point-to-point WAN topology?\n(Choose two.)",
    "thai": "พฤติกรรมของ point-to-point WAN topology มีอะไรบ้าง?",
    "choices": {
      "A": "Ituses a single router to route traffic between sites.",
      "B": "It connects-remote networks through a single line.",
      "C": "It leverages a dedicated connection.",
      "D": "It provides direct connections between each router in the topology.",
      "E": "It delivers redundancy between the central office and branch offices."
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "Point-to-point เป็น link เฉพาะระหว่างสองจุด จึงเป็นเส้นตรงระหว่าง router"
  },
  {
    "id": 174,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer is configuring a wireless\nLAN with Web Passthrough Layer 3 Web Policy. Which action must the\nengineer.take to complete the configuration?",
    "thai": "ตั้ง WLAN แบบ Web Passthrough Layer 3 Web Policy ต้องทำอะไรเพิ่ม?",
    "choices": {
      "A": "Enable the WPA Policy.",
      "B": "Set the Layer 2 Security to None",
      "C": "Enable TKIP and CCMP256 WPA2 Encryption",
      "D": "Set the Layer 2 Security to 802.1X"
    },
    "answer": [
      "B"
    ],
    "why": "Web Passthrough เป็นนโยบาย Layer 3 จึงต้องเปิดที่แท็บ Layer 3 ไม่ใช่แค่\nLayer 2 security"
  },
  {
    "id": 175,
    "type": "single",
    "english": "Refer to the exhibit. What is occurring on this switch?",
    "thai": "เมื่อ switch log excessive collisions และ retry limit\nเกิดอะไรขึ้น?",
    "choices": {
      "A": "An excessive number of frames greater than 1518 bytes are received",
      "B": "A high number of frames smaller than 64 bytes are received",
      "C": "Frames are dropped after 16 failed transmission attempts",
      "D": "The intemal transmit buffer is overloaded"
    },
    "answer": [
      "C"
    ],
    "why": "Ethernet จะ retry จำกัดจำนวนครั้ง เมื่อชนกันเกิน limit frame จะถูก drop"
  },
  {
    "id": 176,
    "type": "single",
    "english": "Which encryption mode is used when a packet is sent from a\nsite-to-site VPN connection where the source and destination IP address\nportion of a packet is unencrypted?s",
    "thai": "VPN mode ใดที่ source/destination IP header เดิมไม่ถูกเข้ารหัส?",
    "choices": {
      "A": "PPTP",
      "B": "PPPoE",
      "C": "Secure Shell",
      "D": "Transport"
    },
    "answer": [
      "D"
    ],
    "why": "IPsec transport mode เข้ารหัส payload แต่คง IP header เดิมไว้"
  },
  {
    "id": 177,
    "type": "single",
    "english": "A Cisco engineer is configuring a WLC interface to handle\nRADIUS user-authentication traffic, WLC-to-WLC communication, SSH, and\nGUI sessions. Which type of interface is the engineer configuring?",
    "thai": "WLC interface ใดใช้กับ RADIUS, WLC-to-WLC, SSH และ GUI?",
    "choices": {
      "A": "service port interface",
      "B": "virtual interface",
      "C": "management interface",
      "D": "dynamic interface"
    },
    "answer": [
      "C"
    ],
    "why": "Management interface ใช้สำหรับ traffic จัดการหลักของ WLC"
  },
  {
    "id": 178,
    "type": "single",
    "english": "What is a reason to implement HSRP on a network?",
    "thai": "ทำไมต้องใช้ HSRP ใน network?",
    "choices": {
      "A": "to identify the closest hop to the default gateway in a LAN network",
      "B": "to optimally route traffic based on the forwarding capacity of the\nedge routing devices in the LAN network",
      "C": "to provide load balancing over multiple gateways ina LAN network",
      "D": "to ensure that user traffic in a LAN rapidly recovers from the\nfailure of an edge routing device"
    },
    "answer": [
      "D"
    ],
    "why": "HSRP ให้ virtual gateway สำรอง เมื่อ router หลักล่ม standby จะรับต่อเร็ว"
  },
  {
    "id": 179,
    "type": "single",
    "english": "Which syslog message logging level displays interface line\nprotocol up/down events?",
    "thai": "syslog level ใดแสดง interface line protocol up/down?",
    "choices": {
      "A": "information al",
      "B": "notifications.",
      "C": "alerts",
      "D": "debugging"
    },
    "answer": [
      "B"
    ],
    "why": "Interface up/down เป็น severity 5 notifications"
  },
  {
    "id": 180,
    "type": "single",
    "english": "A user configured OSPF and advertised the Gigabit Ethernet\ninterface in OSPF. By default, which type of OSPF network does this\ninterface belong to?",
    "thai": "โดย default Gigabit Ethernet เป็น OSPF network type ใด?",
    "choices": {
      "A": "point-to multipoint",
      "B": "point to-point",
      "C": "nonbroadcast",
      "D": "broadcast"
    },
    "answer": [
      "D"
    ],
    "why": "Ethernet multi-access interface ใช้ OSPF broadcast network type\nเป็นค่าเริ่มต้น"
  },
  {
    "id": 181,
    "type": "single",
    "english": "Refer to the exhibit. R5 is the current DR.on the network, and R4\nis the BDR. Their interfaces are flapping, so a network engineer wants\nthe OSPF network to elect a different DR and. BDR. Which set of\nconfigurations must the engineer implement?",
    "thai": "ต้องตั้งค่าอย่างไรให้ OSPF เลือก DR/BDR ใหม่แทน R5/R4 ที่ flapping?",
    "choices": {
      "A": "R&(config)# interface gi0/0\nR5(config-f}# ip ospf priority 120\nRé(config)# interface gi0/0\nR4(config-if}# ip. ospf priority 110",
      "B": "R3(config}# interface gi0/0\nR3(contig-i}# ip ospf priority 255\nR2(config}# interface gi0/0\nR2(config-i# ip ospf priority 240",
      "C": "R2config)# interface gi0/0\nR2(config-f}# ip ospf priority 259\nR3(config)# interface gi0/0\nR3(config-f}# ip ospf priority 256",
      "D": "RA(config}# interface gi0/0\nR5(config-f}# ip ospf priority 20\nR5(config)# interface gi0/0\nR5(config-f}# ip ospf priority 10"
    },
    "answer": [
      "B"
    ],
    "why": "priority 0 ทำให้อุปกรณ์ไม่ลงเลือกตั้ง DR/BDR และต้อง clear\nprocess/interface เพื่อให้มี election ใหม่"
  },
  {
    "id": 182,
    "type": "single",
    "english": "Refer to the exhibit. Which configuration establishes a Layer 2\nLACP EtherChannel when applied to both switches?",
    "thai": "config ใดสร้าง Layer 2 LACP EtherChannel ทั้งสอง switch?",
    "choices": {
      "A": "interface range G1/1-1/3\nswitchport mode trunk\nchannel-group 1 mode active\nno shutdown",
      "B": "interface range G1/1-1/3\nswitchport mode access\nchannel-group 1 mode on\nno shutdown",
      "C": "interface range G1/1-1/3\nswitchport made access\nchannel-group'1 mode passive\nno shutdown",
      "D": "interface range G1/1-1/3\nswitchport mode trunk\nchannel-group 1 mode desirable\nno shutdown"
    },
    "answer": [
      "A"
    ],
    "why": "LACP ใช้ mode active/passive และถ้าตั้งทั้งสองฝั่ง active จะ negotiate\nEtherChannel ได้"
  },
  {
    "id": 183,
    "type": "single",
    "english": "What describes a northbound REST API for SDN?",
    "thai": "Northbound REST API ของ SDN คืออะไร?",
    "choices": {
      "A": "application-facing interface for GET, POST, PUT, and DELETE methods",
      "B": "network-element-facing interface for the control and data planes",
      "C": "network-element-facing interface for GET, POST, PUT, and DELETE\nmethods",
      "D": "application-facing interface for SNMP GET requests"
    },
    "answer": [
      "A"
    ],
    "why": "Northbound API เปิดให้ application คุยกับ controller ผ่าน REST methods"
  },
  {
    "id": 184,
    "type": "multiple",
    "english": "What are two purposes of HSRP? (Choose two.)",
    "thai": "จุดประสงค์ของ HSRP มีอะไรบ้าง?",
    "choices": {
      "A": "It improves network availability by providing redundant gateways.",
      "B": "It provides aimechanism for diskless clients to autoconfigure their\nIP parameters during boot.",
      "C": "It passes configuration information to hosts in a TCP/IP network",
      "D": "Ithelps hosts on the network to reach remote subnets without a\ndefault gateway.",
      "E": "It groups two or more routers to operate as one virtual router."
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "HSRP รวม router หลายตัวเป็น virtual gateway เพื่อเพิ่ม availability"
  },
  {
    "id": 185,
    "type": "single",
    "english": "Refer to the exhibit. The network engineer is configuring a new\nWLAN and is told to use asetup password for authentication instead of\nthe RADIUS servers. Which addition al set of tasks must the engineer\nperform to complete the configuration?",
    "thai": "ตั้ง WLAN ให้ใช้ password แทน RADIUS ต้องทำอะไรเพิ่ม?",
    "choices": {
      "A": "Select WPA2 Policy\nDisable PMF\nEnable PSK",
      "B": "Disable PMF\nEnable PSK\nEnable 802.4x",
      "C": "Select WPA\nPolicy Select WPA\nPolicy Enable FT PSK",
      "D": "Disable PMF\nEnable PSK\nEnable 802.1x"
    },
    "answer": [
      "A"
    ],
    "why": "ถ้าไม่ใช้ RADIUS/802.1X ต้องใช้ WPA/WPA2 Personal แบบ PSK พร้อมกำหนด key"
  },
  {
    "id": 186,
    "type": "single",
    "english": "Refer to the exhibit. An engineer is asked to configure router R1\nso that it forms an OSPF single-area neighbor relationship with R2.\nWhich command sequence must be implemented to configure the router?",
    "thai": "command ใดตั้ง R1 ให้เป็น OSPF single-area neighbor กับ R2?",
    "choices": {
      "A": "router ospf 100\nnetwork 10.0.0.0 0.0.0.3 area 0\nnetwork 10.0.2.0 255.255.255.0 area 0",
      "B": "router ospf 100\nnetwork 10.0.0:0-0.0.0:252 area 0\nnetwork 10.0.1-0 0.0-0.255 area 0",
      "C": "router ospf10\nnetwork 10.0.0.0 0.0.0.3 area 0\nnetwork 10.0.1.0 0.0.0.255 area 0",
      "D": "router ospf 10\nnetwork 10.0.0.0 0.0.0.3 area 0\nnetwork 10.0.2.0 0.0.0.255 area 0"
    },
    "answer": [
      "C"
    ],
    "why": "R1 ต้อง advertise link /30 ที่ต่อ R2 และ LAN ของ R1 ด้วย wildcard mask\nที่ถูกต้อง"
  },
  {
    "id": 187,
    "type": "single",
    "english": "What is an Ansible inventory?",
    "thai": "Ansible inventory คืออะไร?",
    "choices": {
      "A": "unit of Python code to be executed within Ansible",
      "B": "device with Ansible installed that manages target devices",
      "C": "file that defines the target devices upon which commands and tasks\nare executed",
      "D": "collection of actions to perform on target devices, expressed in YAML\nformat"
    },
    "answer": [
      "C"
    ],
    "why": "Inventory คือรายการ host/device ที่ playbook จะเข้าไปจัดการ"
  },
  {
    "id": 188,
    "type": "single",
    "english": "Which type of traffic is sent with pure IPsec?",
    "thai": "pure IPsec ส่ง traffic ประเภทใดได้เหมาะที่สุด?",
    "choices": {
      "A": "spanning-tree updates between switches that are at two different\nsites",
      "B": "unicast messages from a host at a remote site lo a/setver at\nheadquarters",
      "C": "broadcast packets from a switch that is attempting to locate a MAC\naddress at one of Several remote sites",
      "D": "multicast traffic from a server at one site to hosts at another\nlocation"
    },
    "answer": [
      "B"
    ],
    "why": "IPsec ปกติป้องกัน IP unicast traffic ส่วน broadcast/multicast ต้องใช้\ntunnel/overlay เพิ่ม"
  },
  {
    "id": 189,
    "type": "single",
    "english": "Refer to the exhibit. An engineer is configuring the HO router.\nWhich IPv6 address configuration must be applied to the router fa0/1\ninterface for the router to assign a unique 64-bit IPv6 address to\nitself?",
    "thai": "IPv6 config ใดให้ router สร้าง interface ID 64-bit เอง?",
    "choices": {
      "A": "ipv6 address 2001:DB8:0:1:-FFFF:C601:420F 7/64",
      "B": "ipv6 address 2001:DB8:0:1:C601:42FE:800F: 7/64",
      "C": "ipv6 address 2001:DB8:0:1:FE80:C601:420F:7/64",
      "D": "ipv6 address 2001:DB8:0:1:C601:42FF:FEOF:7/64"
    },
    "answer": [
      "D"
    ],
    "why": "คำสั่ง eui-64 ให้ router สร้าง interface ID จาก MAC/algorithm\nอัตโนมัติ"
  },
  {
    "id": 190,
    "type": "single",
    "english": "What describes multifactor authentication in security password\npolicies?",
    "thai": "Multifactor authentication คืออะไร?",
    "choices": {
      "A": "Ituses factors from at least two different categories to identify all\nusers",
      "B": "It applies biological characteristics to authenticate and access the\nsystem",
      "C": "Ituses an application programming interface to access the data of the\noperating system",
      "D": "It enables a cryptographic link between a public key and the owning\nentity"
    },
    "answer": [
      "A"
    ],
    "why": "MFA ต้องใช้ปัจจัยต่างประเภท เช่น password และ smartphone/OTP"
  },
  {
    "id": 191,
    "type": "single",
    "english": "Refer to the exhibit. The user-has connectivity to devices on\nnetwork.192.168.3.0/24 but cannot reach users.on the network\n10.10.1.0/24. What is the first step to verify connectivity?",
    "thai": "ถ้า host ไป network 10.10.1.0/24 ไม่ได้ ควรตรวจขั้นแรกอะไร?",
    "choices": {
      "A": "Is the ONS server teachable?",
      "B": "Is the default gateway reachable?",
      "C": "Is the intemet reachable?",
      "D": "Is the IPv4 address reachable?"
    },
    "answer": [
      "B"
    ],
    "why": "host ไป network อื่นต้องผ่าน default gateway จึงควร ping/ตรวจ gateway\nก่อน"
  },
  {
    "id": 192,
    "type": "single",
    "english": "Refer to the exhibit. Which interface does a packet take to reach\nthe destination address of 10.10.10.14?",
    "thai": "packet ไป 10.10.10.14 จะออก interface ใด?",
    "choices": {
      "A": "Serial 0/0",
      "B": "FastEthernet 0/1",
      "C": "FastEthernet 0/2",
      "D": "FastEthernet 0/0"
    },
    "answer": [
      "B"
    ],
    "why": "10.10.10.14 อยู่ใน subnet 10.10.10.8/29 ซึ่งชี้ไป FastEthernet0/1"
  },
  {
    "id": 193,
    "type": "single",
    "english": "What is the main difference between tradition al networks and\ncontroller-based networking?",
    "thai": "ต่างกันหลักๆ ระหว่าง traditional network กับ controller-based\nnetwork คืออะไร?",
    "choices": {
      "A": "Controller-based networks are open for application requests, and\ntradition al networks operate manually",
      "B": "Controller-based networks provide a framework for innovation, and\ntradition al networks create efficiency.",
      "C": "Controller-baséd nétworks are a closed ecosystem, and tradition al\nnetworks take advantage of programmability",
      "D": "Controller-based networks increase TCO for the company, and tradition\nal networks require less investment"
    },
    "answer": [
      "A"
    ],
    "why": "Controller-based network เปิด API ให้ application ขอ\npolicy/บริการได้มากกว่าแบบ manual"
  },
  {
    "id": 194,
    "type": "single",
    "english": "Two switches have been implemented and all interfaces are at\nthe default configuration level. A trunk link must be implemented\nbetween two switches with these requirements. 1. using an\nindustry-standard trunking protocol 2. permitting VLANs 1-10 and denying\nother VLANs How must the interconnecting ports be configured?",
    "thai": "ต้องตั้ง port อย่างไรให้ trunk มาตรฐานและอนุญาต VLAN 1-10 เท่านั้น?",
    "choices": {
      "A": "switchport mode dynamic desirable\nchannel-group 1 mode desirable\nswitchport trunk encapsulation is!\nswitchport trunk allowed vian except 11-4094",
      "B": "switchport mode trunk\nswitchport trunk encapsulation dot1q\nswitchport trunk allowed vians 1-10",
      "C": "switchport mode trunk\nswitchport trunk allowed vians 1-10\nswitchport trunk native vian 11",
      "D": "switchport mode dynamic\nchannel-protocol lacp\nswitchport trunk allowed vians 1-10"
    },
    "answer": [
      "B"
    ],
    "why": "802.1Q คือ trunking มาตรฐาน และ allowed list จำกัด VLAN ที่ผ่าน trunk"
  },
  {
    "id": 195,
    "type": "single",
    "english": "Refer to the exhibit. The network engineer is configuring router\nR2 as a replacement router on the network. After the initial\nconfiguration is applied, it is determined that R2 failed to show R1 as\na neighbor. Which configuration must be applied to R2 to complete the\nOSPF configuration and enable it to establish the neighbor relationship\nwith R1?",
    "thai": "ต้องแก้ R2 อย่างไรให้เป็น OSPF neighbor กับ R1?",
    "choices": {
      "A": "R2config)#router ospf 1\nR2(config-router}#network 192.168.1.0 256.255.255.0area 2",
      "B": "R2{(config)#router ospf 1\nR2(config-routererouter-id 192.168.1.2",
      "C": "R2Aconfig)#interface g0/0/0\nR2(config-if)#ip ospf hello-interval 10",
      "D": "R2(config)#interface g0/0/0\nR2(config-if)#ip ospf dead-interval 40"
    },
    "answer": [
      "D"
    ],
    "why": "OSPF hello/dead timers ต้องตรงกัน R1 ใช้ hello 15 dead 40 แต่ R2 dead\n45"
  },
  {
    "id": 196,
    "type": "single",
    "english": "Refer to the exhibit. Based on the LACP neighbor status, in which\nmode is the SW1 port channel configured?",
    "thai": "จาก LACP neighbor status SW1 port-channel อยู่ mode ใด?",
    "choices": {
      "A": "mode on",
      "B": "auto",
      "C": "passive",
      "D": "active"
    },
    "answer": [
      "D"
    ],
    "why": "flag A ใน LACP status หมายถึง Active mode"
  },
  {
    "id": 197,
    "type": "multiple",
    "english": "Which two functions are performed by the core layer in a\nthree-tier architecture? (Choose two)",
    "thai": "core layer ใน three-tier architecture ทำหน้าที่ใด?",
    "choices": {
      "A": "Provide direct connectivity for end user devices.",
      "B": "Police traffic|that is sent to the edge of the network.",
      "C": "Ensure timely data transfer between layers.",
      "D": "Inspect packet for malicious activity",
      "E": "Provide uninterrupted forwarding service"
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "Core เน้น forwarding เร็ว เสถียร และ availability สูงระหว่าง\ndistribution layers"
  },
  {
    "id": 198,
    "type": "single",
    "english": "Refer to the exhibit. An OSPF neighbor relationship must be\nconfigured using these guidelines:\n1. R1 is only permitted to establish a neighbor with R2.\n2. R1 will never participate in DR elections.\n3. R1 will use a router-id of 10.1.1.1\nWhich configuration must be used?",
    "thai": "config ใดให้ R1 neighbor ได้เฉพาะ R2, ไม่ร่วมเลือก DR และใช้\nrouter-id 10.1.1.1?",
    "choices": {
      "A": "interface Loopback\nip address 10.1.1.1-265.255.255 255\ninterface FastEthernet0/0\nip address 10-100.1.1 255.255.255.252\nip ospf priority 0\nip access-group 102 in\nrouter ospf 10\nlog-adjacency-changes\nnetwork 10.1.1.1,0.0.0.0 area 0\nnetwork 10.100.1.0 0.0.0.3 area 0\nrouter-id 10.1.1.1\naccess-list 102 permit 88 host 10.100.1.2 host 224.0.0.5\naccess-list 102 deny 88 any any\naccess-list 102 permit ip any any",
      "B": "interface FastEthemat0/0\nip address 10:100.1.1 255.255.255.262\nip ospf priority 100\nip access-group 102 in\nrouter ospf 10\nlog-adjacency-changes\nnetwork 10.1.1.1 0.0.0.0 area\nnetwork 10.100.1.0 0:0.0.3 area 0\nospf router-id 10:1.411\naccess-ist 102 permit 89 host 10.100.1.2 host 224.0.0:5\naccess-list 102 deny 89 any any\naccess-list 102 permit ip any any",
      "C": "interface Loopback\nip address 10.1.1.1 255.255.255.255\ninterface FastEthernet0/0\nip address 10:100.1.4.255.255.255.252\nip ospf priority 100\nip access-group 102 in\nrouter ospf 10\nlog-adjacency-changes\nnetwork 10.1.1.1 0.0.0.0 area 0\nnetwork 10.100.1.0 0.0.0.3 aread\nospf router-id 10.1.1.1\naccess-list 102 permit 88 host 10.100.1.2 host 224 0.0.5\naccess-list 102 deny 88 any any\naccess-list 102 permit ip any any",
      "D": "interface FastEthernet0/0\nip address 10.100.1.1 255.255.255.252\nip ospf priority 0\nip access-group 102 in\nrouter ospf 10\nlog-adjacency-changes\nnetwork 10.1.1.1 0.0.0.0 area 0\nnetwork 10.100.1.0 0.0.0.3 area 0\nrouter-id 10.1.1.1\naccess-list 102 permit 89 host 10.100.1.2 host 224.0.0.5\naccess-list.102 deny 89 any any\naccess-list 102 permit ip any any"
    },
    "answer": [
      "D"
    ],
    "why": "priority 0 กันการเป็น DR/BDR, router-id กำหนดตัวตน OSPF และ ACL จำกัด\nneighbor"
  },
  {
    "id": 199,
    "type": "single",
    "english": "Which technology is appropriate for communication between an\nSDN controller and applications running over the network?",
    "thai": "เทคโนโลยีใดใช้สื่อสารระหว่าง SDN controller กับ application?",
    "choices": {
      "A": "RESTAPI",
      "B": "OpenFlow",
      "C": "NETCONF",
      "D": "Southbound API"
    },
    "answer": [
      "A"
    ],
    "why": "Application คุยกับ controller ผ่าน northbound REST API"
  },
  {
    "id": 200,
    "type": "single",
    "english": "How does encryption protect the wireless network?",
    "thai": "Encryption ป้องกัน wireless network อย่างไร?",
    "choices": {
      "A": "via a policy to prevent unauthorized users from communicating on the\nwireless network",
      "B": "via specific-ciphers to detect and prevent zero-day network attacks",
      "C": "via integrity checks to identify wireless forgery attacks in the\nframe",
      "D": "via an algorithm to change wireless data so that only the access\npoint and client understand it"
    },
    "answer": [
      "D"
    ],
    "why": "Encryption แปลงข้อมูลด้วย cipher/key ให้คนดักจับอ่านไม่ออก"
  }
];

const exhibitImages = new Map(
  [151, 152, 154, 155, 165, 166, 169, 170, 172, 174, 175, 181, 182, 185, 186, 189, 191, 192, 195, 196, 198]
    .map((id) => [id, `assets/exhibits_clean_set4/q${String(id).padStart(3, "0")}.png`])
);
exhibitImages.set(151, "assets/exhibits_clean_set4/q151.png?v=20260628-q151");
exhibitImages.set(169, "assets/exhibits_clean_set4/q169.png?v=20260628-q169-ipv4");
exhibitImages.set(170, "assets/exhibits_clean_set4/q170.png?v=20260628-q170");

const state = {
  currentIndex: 0,
  responses: new Map(),
  marked: new Set(),
  choiceOrders: createChoiceOrders()
};

const questionGrid = document.querySelector("#questionGrid");
const finalResult = document.querySelector("#finalResult");
const itemFrame = document.querySelector(".item-frame");
const questionContent = document.querySelector("#questionContent");
const questionNumber = document.querySelector("#questionNumber");
const questionStatus = document.querySelector("#questionStatus");
const exhibitFigure = document.querySelector("#exhibitFigure");
const exhibitImage = document.querySelector("#exhibitImage");
const questionEnglish = document.querySelector("#questionEnglish");
const questionThai = document.querySelector("#questionThai");
const answerForm = document.querySelector("#answerForm");
const feedback = document.querySelector("#feedback");
const answeredCount = document.querySelector("#answeredCount");
const correctCount = document.querySelector("#correctCount");
const scorePercent = document.querySelector("#scorePercent");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const resetBtn = document.querySelector("#resetBtn");
const toggleAnswerBtn = document.querySelector("#toggleAnswerBtn");
const markQuestion = document.querySelector("#markQuestion");
const displayLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function canShowFinalPage() {
  return state.responses.size === questions.length;
}

function normaliseAnswers(values) {
  return [...values].sort();
}

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function createChoiceOrders() {
  return new Map(questions.map((question) => [question.id, shuffled(Object.keys(question.choices))]));
}

function isCorrect(selected, answer) {
  const cleanSelected = normaliseAnswers(selected);
  const cleanAnswer = normaliseAnswers(answer);
  return cleanSelected.length === cleanAnswer.length && cleanSelected.every((value, index) => value === cleanAnswer[index]);
}

function answerLabel(question) {
  const order = state.choiceOrders.get(question.id) ?? Object.keys(question.choices);
  return question.answer
    .slice()
    .sort((first, second) => order.indexOf(first) - order.indexOf(second))
    .map((letter) => `${displayLetters[order.indexOf(letter)] ?? letter}. ${question.choices[letter]}`)
    .join(" | ");
}

function buildQuestionGrid() {
  questionGrid.innerHTML = "";
  questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.className = "question-nav-button";
    button.type = "button";
    button.dataset.index = index;
    button.textContent = question.id;
    button.setAttribute("aria-label", `ข้อ ${question.id}`);
    button.addEventListener("click", () => {
      state.currentIndex = index;
      render();
    });
    questionGrid.appendChild(button);
  });

  const resultButton = document.createElement("button");
  resultButton.className = "question-nav-button result-button";
  resultButton.type = "button";
  resultButton.dataset.result = "true";
  resultButton.textContent = "ผล";
  resultButton.hidden = true;
  resultButton.setAttribute("aria-label", "ผลคะแนนรวม");
  resultButton.addEventListener("click", () => {
    if (!canShowFinalPage()) return;
    state.currentIndex = questions.length;
    render();
  });
  questionGrid.appendChild(resultButton);
}

function renderChoices(question, response) {
  answerForm.innerHTML = "";
  const inputType = question.type === "multiple" ? "checkbox" : "radio";
  const selected = response?.selected ?? [];
  const showAnswer = Boolean(response?.showAnswer);
  const choiceOrder = state.choiceOrders.get(question.id) ?? Object.keys(question.choices);

  choiceOrder.forEach((letter, index) => {
    const text = question.choices[letter];
    const displayLetter = displayLetters[index] ?? letter;
    const label = document.createElement("label");
    label.className = "choice";

    if (showAnswer && question.answer.includes(letter)) {
      label.classList.add("correct-choice");
    } else if (showAnswer && selected.includes(letter) && !question.answer.includes(letter)) {
      label.classList.add("wrong-choice");
    }

    const input = document.createElement("input");
    input.type = inputType;
    input.name = "answer";
    input.value = letter;
    input.checked = selected.includes(letter);

    const choiceText = document.createElement("span");
    choiceText.className = "choice-text";
    choiceText.innerHTML = `<span class="choice-letter">${displayLetter}.</span> ${escapeHtml(text)}`;

    label.append(input, choiceText);
    answerForm.appendChild(label);
  });
}

function renderExhibit(question) {
  const imagePath = exhibitImages.get(question.id);
  if (!imagePath) {
    exhibitFigure.hidden = true;
    exhibitImage.removeAttribute("src");
    exhibitImage.alt = "";
    return;
  }

  exhibitFigure.hidden = false;
  exhibitImage.src = imagePath;
  exhibitImage.alt = `Exhibit for question ${question.id}`;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderFeedback(question, response) {
  if (!response || !response.showAnswer) {
    feedback.hidden = true;
    feedback.className = "answer-box";
    feedback.innerHTML = "";
    return;
  }

  feedback.hidden = false;
  feedback.className = `answer-box ${response.correct ? "correct" : "incorrect"}`;
  feedback.innerHTML = `
    <h3>${response.correct ? "ถูกต้อง" : "ยังไม่ถูก"}</h3>
    <p><strong>เฉลย:</strong> ${escapeHtml(answerLabel(question))}</p>
    <p><strong>ทำไม:</strong> ${escapeHtml(question.why)}</p>
  `;
}

function renderStats() {
  const { answered, correct, percent } = scoreSummary();

  answeredCount.textContent = answered;
  correctCount.textContent = correct;
  scorePercent.textContent = `${percent}%`;
}

function scoreSummary() {
  const responses = [...state.responses.values()];
  const answered = responses.length;
  const correct = responses.filter((response) => response.correct).length;
  const percent = answered ? Math.round((correct / answered) * 100) : 0;
  return { answered, correct, percent };
}

function renderFinalResult() {
  const { answered, correct } = scoreSummary();
  if (answered < questions.length || state.currentIndex < questions.length) {
    finalResult.hidden = true;
    finalResult.innerHTML = "";
    return;
  }

  const percent = Math.round((correct / questions.length) * 100);
  const missed = questions
    .filter((question) => !state.responses.get(question.id)?.correct)
    .map((question) => question.id);

  finalResult.hidden = false;
  finalResult.className = `final-result final-page ${percent >= 80 ? "pass" : "review"}`;
  finalResult.innerHTML = `
    <div>
      <h2>คะแนนรวม</h2>
      <p>ทำครบ ${questions.length} ข้อแล้ว ถูก ${correct} ข้อ ผิด ${questions.length - correct} ข้อ</p>
    </div>
    <div class="final-score">${correct}/${questions.length}<br>${percent}%</div>
    <p class="missed-list">${missed.length ? `ข้อที่ควรทบทวน: ${missed.join(", ")}` : "ยอดเยี่ยม ถูกครบทุกข้อ"}</p>
    <div class="result-actions">
      <button class="small-button" type="button" data-result-action="back">กลับไปข้อ ${questions.at(-1).id}</button>
      <button class="small-button" type="button" data-result-action="review">ทบทวนข้อที่ผิด</button>
      <button class="small-button" type="button" data-result-action="reset">เริ่มใหม่</button>
    </div>
  `;
}

function renderNav() {
  const buttons = questionGrid.querySelectorAll(".question-nav-button[data-index]");
  buttons.forEach((button, index) => {
    const question = questions[index];
    const response = state.responses.get(question.id);
    button.classList.toggle("current", index === state.currentIndex);
    button.classList.toggle("correct", Boolean(response?.correct));
    button.classList.toggle("incorrect", Boolean(response && !response.correct));
    button.classList.toggle("marked", state.marked.has(question.id));
  });

  const resultButton = questionGrid.querySelector(".result-button");
  if (resultButton) {
    resultButton.hidden = !canShowFinalPage();
    resultButton.classList.toggle("current", state.currentIndex >= questions.length);
  }
}

function render() {
  if (state.currentIndex >= questions.length && !canShowFinalPage()) {
    state.currentIndex = questions.length - 1;
  }

  if (state.currentIndex >= questions.length) {
    itemFrame.classList.remove("answered-correct", "answered-wrong");
    questionContent.hidden = true;
    questionNumber.textContent = "Final Score";
    questionStatus.hidden = true;
    questionStatus.className = "answer-status";
    questionStatus.textContent = "";
    markQuestion.checked = false;
    markQuestion.disabled = true;
    toggleAnswerBtn.disabled = true;
    toggleAnswerBtn.textContent = "Show Answer";
    renderStats();
    renderFinalResult();
    renderNav();
    return;
  }

  const question = questions[state.currentIndex];
  const response = state.responses.get(question.id);

  questionContent.hidden = false;
  finalResult.hidden = true;
  itemFrame.classList.toggle("answered-correct", Boolean(response?.correct));
  itemFrame.classList.toggle("answered-wrong", Boolean(response && !response.correct));
  markQuestion.disabled = false;
  const choiceNote = question.type === "multiple" ? ", Choose two" : "";
  questionNumber.textContent = `Item ${state.currentIndex + 1} of ${questions.length} (Choice, Q${question.id}${choiceNote})`;
  questionStatus.hidden = !response;
  questionStatus.className = `answer-status ${response?.correct ? "correct" : "wrong"}`;
  questionStatus.textContent = response ? (response.correct ? "ถูก" : "ผิด") : "";
  questionEnglish.textContent = question.english;
  questionThai.textContent = question.thai;
  markQuestion.checked = state.marked.has(question.id);
  toggleAnswerBtn.disabled = !response;
  toggleAnswerBtn.textContent = response?.showAnswer ? "Hide Answer" : "Show Answer";

  renderExhibit(question);
  renderChoices(question, response);
  renderFeedback(question, response);
  renderStats();
  renderFinalResult();
  renderNav();

  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.disabled = state.currentIndex === questions.length - 1 && !canShowFinalPage();
  nextBtn.textContent = state.currentIndex === questions.length - 1 && canShowFinalPage() ? "Final Score" : "Next";
}

function submitCurrentQuestion() {
  const question = questions[state.currentIndex];
  const selected = [...answerForm.querySelectorAll("input:checked")].map((input) => input.value);

  if (!selected.length) {
    feedback.hidden = false;
    feedback.className = "answer-box incorrect";
    feedback.innerHTML = "<h3>ยังไม่ได้เลือกคำตอบ</h3>";
    itemFrame.classList.remove("answered-correct");
    itemFrame.classList.add("answered-wrong");
    questionStatus.hidden = false;
    questionStatus.className = "answer-status wrong";
    questionStatus.textContent = "ยังไม่ตอบ";
    return false;
  }

  const correct = isCorrect(selected, question.answer);

  state.responses.set(question.id, {
    selected,
    correct,
    showAnswer: true
  });

  render();
  return correct;
}

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitAndAdvanceIfCorrect();
});

prevBtn.addEventListener("click", () => {
  state.currentIndex = Math.max(0, state.currentIndex - 1);
  render();
});

nextBtn.addEventListener("click", () => {
  if (state.currentIndex < questions.length && !state.responses.has(questions[state.currentIndex].id)) {
    const wasCorrect = submitCurrentQuestion();
    if (!wasCorrect) return;
  }

  advanceToNextQuestion();
});

function submitAndAdvanceIfCorrect() {
  const question = questions[state.currentIndex];
  const wasCorrect = submitCurrentQuestion();
  if (!wasCorrect || !question) return;

  window.setTimeout(() => {
    const stillOnQuestion = state.currentIndex < questions.length && questions[state.currentIndex]?.id === question.id;
    const response = state.responses.get(question.id);
    if (stillOnQuestion && response?.correct) {
      advanceToNextQuestion();
    }
  }, 450);
}

function advanceToNextQuestion() {
  if (state.currentIndex === questions.length - 1 && canShowFinalPage()) {
    state.currentIndex = questions.length;
  } else {
    state.currentIndex = Math.min(questions.length - 1, state.currentIndex + 1);
  }
  render();
}

resetBtn.addEventListener("click", () => {
  state.responses.clear();
  state.marked.clear();
  state.choiceOrders = createChoiceOrders();
  state.currentIndex = 0;
  render();
});

finalResult.addEventListener("click", (event) => {
  const action = event.target?.dataset?.resultAction;
  if (!action) return;

  if (action === "back") {
    state.currentIndex = questions.length - 1;
  } else if (action === "review") {
    const missedIndex = questions.findIndex((question) => !state.responses.get(question.id)?.correct);
    state.currentIndex = missedIndex >= 0 ? missedIndex : 0;
  } else if (action === "reset") {
    state.responses.clear();
    state.marked.clear();
    state.choiceOrders = createChoiceOrders();
    state.currentIndex = 0;
  }

  render();
});

toggleAnswerBtn.addEventListener("click", () => {
  const question = questions[state.currentIndex];
  const response = state.responses.get(question.id);
  if (!response) return;
  response.showAnswer = !response.showAnswer;
  render();
});

markQuestion.addEventListener("change", () => {
  const question = questions[state.currentIndex];
  if (markQuestion.checked) {
    state.marked.add(question.id);
  } else {
    state.marked.delete(question.id);
  }
  renderNav();
});

buildQuestionGrid();
render();
