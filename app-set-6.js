const questions = [
  {
    "id": 251,
    "type": "multiple",
    "english": "Which two features are provided by Ansible in network\nautomation? (Choose two.)",
    "thai": "Ansible มี feature สองอย่างใดในงาน network automation?",
    "choices": {
      "A": "supplying network credentials",
      "B": "role-based access control",
      "C": "manual playbook runs",
      "D": "agentless deployment",
      "E": "launching job templates using version control"
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "Ansible ใช้ RBAC ได้และทำงานแบบ agentless deployment จึงไม่ต้องติดตั้ง\nagent บนอุปกรณ์"
  },
  {
    "id": 252,
    "type": "single",
    "english": "Refer to the exhibit. How will router R1 handle packets\ndestined to 192.168.64.22?",
    "thai": "จากรูป R1 จะจัดการ packet ที่ไป 192.168.64.22 อย่างไร?",
    "choices": {
      "A": "It will use the route with the highest AD and highest destination IP.",
      "B": "It will route the packets to 10.1.1.2.",
      "C": "It will drop the packets.",
      "D": "It will use the static route to 10.1.1.1."
    },
    "answer": [
      "C"
    ],
    "why": "เส้นทาง 192.168.64.0/19 ชี้ไป Null0 และเป็น longest prefix match สำหรับ\n192.168.64.22 จึง drop packet"
  },
  {
    "id": 253,
    "type": "single",
    "english": "Refer to the exhibit. With a reference bandwidth of 100 Gb on\nall routers, which path does router Y use to get to network\n192.168.1.0/24?",
    "thai": "จากรูป ถ้า reference bandwidth เป็น 100 Gb ทุก router Router Y จะใช้ path\nใดไป network 192.168.1.0/24?",
    "choices": {
      "A": "router C > D > A > B > F",
      "B": "router C > D > A > F",
      "C": "router E > F",
      "D": "router E > B > F"
    },
    "answer": [
      "A"
    ],
    "why": "เมื่อ reference bandwidth เท่ากันทุก router จะเลือก path ที่มี OSPF cost\nรวมต่ำสุดตาม topology"
  },
  {
    "id": 254,
    "type": "single",
    "english": "Refer to the exhibit. Which tasks must be performed on the\nDownload File tab to install new software using TCP port 22?",
    "thai": "จากรูป ถ้าจะติดตั้ง software ใหม่ผ่าน TCP port 22 บน WLC ต้องตั้งค่าอะไรในหน้า\nDownload File?",
    "choices": {
      "A": "Set the File Type to Code, set the Transfer Mode to SFTP, and specify\nthe IP address of the file server.",
      "B": "Set the File Type to Configuration, set the Transfer Mode to FTP, and\nspecify the IP address of the file server.",
      "C": "Set the File Type to Configuration, set the Transfer Mode to SFTP,\nand specify the IP address of the WLC.",
      "D": "Set the File Type to Code, set the Transfer Mode to SFTP, and specify\nthe IP address of the WLC."
    },
    "answer": [
      "A"
    ],
    "why": "TCP port 22 คือ SFTP/SSH และการลง software ต้องเลือก File Type เป็น\nCode พร้อมระบุ file server"
  },
  {
    "id": 255,
    "type": "single",
    "english": "Refer to the exhibit. OSPF neighbors routers A, B, C, and D are\nsending a route for 10.227.150.160/27. When the current route for\n10.227.150.160/27 becomes unavailable, which cost will router Y use to\nroute traffic to 10.227.150.160/27?",
    "thai": "จากรูป ถ้า route ปัจจุบันไป 10.227.150.160/27 ใช้งานไม่ได้ Router Y จะใช้ cost\nใด?",
    "choices": {
      "A": "cost 50",
      "B": "cost 20",
      "C": "cost 30",
      "D": "cost 40"
    },
    "answer": [
      "B"
    ],
    "why": "OSPF ใช้ metric เป็น cost และเลือกเส้นทางที่ cost ต่ำที่สุดจาก route ที่มีให้"
  },
  {
    "id": 256,
    "type": "multiple",
    "english": "What are two benefits provided by network automation?\n(Choose two.)",
    "thai": "Network automation ให้ประโยชน์สองข้อใด?",
    "choices": {
      "A": "improvement in network perimeter security )",
      "B": "reduction of processes\nand templates",
      "C": "reduction of network complexity",
      "D": "reduction in operation cost",
      "E": "rapid deployment of services"
    },
    "answer": [
      "D",
      "E"
    ],
    "why": "Automation ช่วยลด operating cost และ deploy service ได้เร็วขึ้นจาก\ntemplate/ workflow อัตโนมัติ"
  },
  {
    "id": 257,
    "type": "multiple",
    "english": "Which two security elements support password-less\nauthentication methods in enterprise networks? (Choose two.)",
    "thai": "security elements สองอย่างใดรองรับ password-less authentication ใน\nenterprise network?",
    "choices": {
      "A": "push notifications ).",
      "B": "90-day renewal policies",
      "C": "complexity requirements",
      "D": "Active Directory authentication",
      "E": "fingerprint readers"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "push notification และ fingerprint reader เป็นปัจจัยยืนยันตัวตนที่ไม่ต้องพิมพ์\npassword"
  },
  {
    "id": 258,
    "type": "single",
    "english": "Which IP address is used when an administrator must open a\nweb-based management session with a lightweight AP?",
    "thai": "ถ้าผู้ดูแลต้องเปิด web management session กับ lightweight AP ต้องใช้ IP address\nใด?",
    "choices": {
      "A": "WLC IP",
      "B": "autonomous AP IP",
      "C": "ACS IP",
      "D": "gateway IP"
    },
    "answer": [
      "A"
    ],
    "why": "Lightweight AP ถูกควบคุมผ่าน WLC จึงใช้ WLC IP เพื่อเปิด management\nsession"
  },
  {
    "id": 259,
    "type": "single",
    "english": "What is a characteristic of encryption in wireless\nnetworks?",
    "thai": "Encryption ใน wireless network มีลักษณะอย่างไร?",
    "choices": {
      "A": "encodes plain text into cipher text",
      "B": "eliminates network piggybacking",
      "C": "uses ciphers to authenticate",
      "D": "identifies an access point on a WLAN"
    },
    "answer": [
      "A"
    ],
    "why": "Encryption แปลง plaintext เป็น ciphertext เพื่อไม่ให้ผู้อื่นอ่านข้อมูลได้ง่าย"
  },
  {
    "id": 260,
    "type": "single",
    "english": "What is a characteristic of a Layer 2 switch?",
    "thai": "Layer 2 switch มีลักษณะอย่างไร?",
    "choices": {
      "A": "transmits exclusively at half duplex",
      "B": "makes forwarding decisions based on MAC addresses",
      "C": "transfers all frames received to every connected device",
      "D": "avoids MAC address storage for faster transmission"
    },
    "answer": [
      "B"
    ],
    "why": "Layer 2 switch ใช้ MAC address table เพื่อตัดสินใจ forward frame"
  },
  {
    "id": 261,
    "type": "single",
    "english": "Which action prevents debug messages from being sent via\nsyslog while allowing other messages when an abnormally high number of\nsyslog messages are generated by a device with the debug process turned\non?",
    "thai": "ถ้ามี debug syslog จำนวนมาก จะป้องกันไม่ให้ debug message ถูกส่ง แต่ยังให้ message\nอื่นส่งได้อย่างไร?",
    "choices": {
      "A": "Set the logging trap severity level to informational.",
      "B": "Disable logging to the console.",
      "C": "Use an access list to filter out the syslog messages.",
      "D": "Turn off the logging monitor in global configuration mode."
    },
    "answer": [
      "A"
    ],
    "why": "logging trap informational จะส่งเฉพาะ severity 6 และสูงกว่า จึงไม่ส่ง\ndebug severity 7"
  },
  {
    "id": 262,
    "type": "single",
    "english": "Refer to the exhibit. Router R1 is added to the network and\nconfigured with the 10.0.0.64/26 and 10.0.20.0/24 subnets. However,\ntraffic destined for the LAN on R3 is not accessible. Which command when\nexecuted on R1 defines a static route to reach the R3 LAN?",
    "thai": "จากรูป ต้องใช้คำสั่งใดบน R1 เพื่อทำ static route ไป LAN ของ R3?",
    "choices": {
      "A": "ip route 10.0.15.0.255.255.255.0 10.0.20.3",
      "B": "ip route 10.0.15.0 255.255.255.0 10.0.20.1",
      "C": "ip route 10.0.0.64 255.255.255.192 10.0.20.3",
      "D": "ip route 10.0.15.0 255.255.255.192 10.0.20.1"
    },
    "answer": [
      "A"
    ],
    "why": "LAN R3 คือ 10.0.15.0/24 และ next hop จาก R1 ไป R3 คือ 10.0.20.3"
  },
  {
    "id": 263,
    "type": "single",
    "english": "Refer to the exhibit. A static route must be configured on R14\nto forward traffic for the 172.21.34.0/25 network that resides on R86.\nWhich command must be used to fulfill the request?",
    "thai": "จากรูป ต้องตั้ง static route บน R14 เพื่อส่ง traffic ไป network 172.21.34.0/25\nบน R86 ด้วยคำสั่งใด?",
    "choices": {
      "A": "ip route 172.21.34.0.255.255.255.192 10.73.65.65",
      "B": "ip route 172.21.34.0 255.55.255.128 10.73.65.66",
      "C": "ip route 172.21.34.0 255.255.128.0 10.73.65.64",
      "D": "ip route 172.21.34.0 255.255.255.0 10.73.65.65"
    },
    "answer": [
      "B"
    ],
    "why": "network 172.21.34.0/25 ใช้ mask 255.255.255.128 และ next hop ไป R86\nคือ 10.73.65.66"
  },
  {
    "id": 264,
    "type": "single",
    "english": "Refer to the exhibit. The primary route across Gi0/0 is\nconfigured on both routers. A secondary route must be configured to\nestablish connectivity between the workstation networks. Which command\nset must be configured to complete this task?",
    "thai": "จากรูป ต้องตั้ง secondary route ชุดใดเพื่อให้ workstation networks เชื่อมกันได้?",
    "choices": {
      "A": "R1: ip route 172.16.2.0 255.255.255.224 172.16.0.6 111;\nR2: ip route 172.16.1.0 255.255.255.0 172.16.0.5 112",
      "B": "R1: ip route 172.16.2.0 255.255.255.248 172.16.0.5 110\nR2: ip route 172.16.1.0 255.255.255.0 172.16.0.6 110",
      "C": "R1: ip route 172.16.2.0 255.255.255.240 172.16.0.5 89\nR2: ip route 172.16.1.0 255.255.255.0 172.16.0.6 89",
      "D": "R1: ip route 172.16.2.0 255.255.255.240 172.16.0.2 113\nR2: ip route 172.16.1.0 255.255.255.0 172.16.0.1 114"
    },
    "answer": [
      "A"
    ],
    "why": "ต้องใช้ floating static route ผ่าน secondary link โดย AD สูงกว่า\nprimary เพื่อเป็นเส้นทางสำรอง"
  },
  {
    "id": 265,
    "type": "single",
    "english": "Refer to the exhibit. IPv6 is being implemented within the\nenterprise. The command ipv6 unicast-routing is configured. Interface\nGig0/0 on R1 must be configured to provide dynamic assignment using the\nassigned IPv6 block. Which command accomplishes this task?",
    "thai": "จากรูป ต้องใช้คำสั่งใดเพื่อให้ R1 แจก IPv6 แบบ dynamic จาก block ที่กำหนด?",
    "choices": {
      "A": "ipv6 address 2001:DB8:FFFF:FCF3::/64 link-local",
      "B": "ipv6 address 2001:DB8:FFFF:FCF3::1/64",
      "C": "ipv6 address 2001:DB8:FFFF:FCF3::/64 eui-64",
      "D": "ipv6 address autoconfig 2001:DB8:FFFF:FCF2::/64"
    },
    "answer": [
      "C"
    ],
    "why": "eui-64 ให้ interface สร้าง IPv6 host portion อัตโนมัติจาก MAC ภายใต้\nprefix /64"
  },
  {
    "id": 266,
    "type": "single",
    "english": "Refer to the exhibit. A secondary route is required on router\nR1 to pass traffic to the LAN network on R2 if the primary link fails.\nWhich command must be entered to configure the router?",
    "thai": "จากรูป ต้องตั้ง secondary route ใดบน R1 เพื่อไป LAN ของ R2 เมื่อ primary link\nล่ม?",
    "choices": {
      "A": "ip route 10.0.2.0 255.255.255.248 10.0.0.6 91",
      "B": "ip route 10.0.2.0 255.255.255.248 null0 93",
      "C": "ip route 10.0.2.0 255.255.255.240 10.0.0.7 92",
      "D": "ip route 10.0.2.0 255.255.255.240 10.0.0.6 91"
    },
    "answer": [
      "A"
    ],
    "why": "secondary route ต้องชี้ไป LAN 10.0.2.0/29 ผ่าน next hop 10.0.0.6 และใช้\nAD สูงกว่า primary"
  },
  {
    "id": 267,
    "type": "single",
    "english": "When the active router in an HSRP group fails, what router\nassumes the role and forwards packets?",
    "thai": "เมื่อ active router ใน HSRP group ล่ม router ตัวใดจะรับหน้าที่ forward packet\nแทน?",
    "choices": {
      "A": "Standby",
      "B": "Listening",
      "C": "Forwarding",
      "D": "Backup."
    },
    "answer": [
      "A"
    ],
    "why": "ใน HSRP เมื่อ active ล่ม standby router จะขึ้นมารับหน้าที่ forward packet"
  },
  {
    "id": 268,
    "type": "multiple",
    "english": "Which two QoS tools provide congestion management? (Choose\ntwo.)",
    "thai": "QoS tools สองอย่างใดใช้จัดการ congestion?",
    "choices": {
      "A": "CBWFQ",
      "B": "PB",
      "C": "FRTS",
      "D": "PQ",
      "E": "CAR"
    },
    "answer": [
      "A",
      "D"
    ],
    "why": "CBWFQ และ PQ เป็น queueing tools สำหรับ congestion management"
  },
  {
    "id": 269,
    "type": "single",
    "english": "What is the main purpose of SSH management access?",
    "thai": "จุดประสงค์หลักของ SSH management access คืออะไร?",
    "choices": {
      "A": "to allow passwords protected with HTTPS encryption to be sent",
      "B": "to support DES 56-bit and 3DES (168-bit) ciphers",
      "C": "to validate management access with username and domain name only",
      "D": "to enable secured access to the inbound management interface"
    },
    "answer": [
      "D"
    ],
    "why": "SSH ใช้เข้าถึง management interface แบบเข้ารหัส ปลอดภัยกว่า Telnet"
  },
  {
    "id": 270,
    "type": "single",
    "english": "Which command does the implementer configure to achieve the\ndesired result?",
    "thai": "ทีมต้องการ syslog สำหรับ warning และ error conditions ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "logging trap 4",
      "B": "logging trap 5.",
      "C": "logging trap,.2",
      "D": "logging trap 3"
    },
    "answer": [
      "A"
    ],
    "why": "warning คือ severity 4 และคำสั่ง logging trap 4 จะรวม warning, error\nและ severity ที่รุนแรงกว่า"
  },
  {
    "id": 271,
    "type": "single",
    "english": "Refer to the exhibit. Traffic sourced from the loopback0 interface is trying to connect via SSH to the host at 10.0.1.15. What is the next hop to the destination address?",
    "thai": "จากรูป traffic จาก loopback0 จะ SSH ไป 10.0.1.15 ต้องใช้ next hop ใด?",
    "choices": {
      "A": "192.168.0.4",
      "B": "192.168.3.5",
      "C": "192.168.0.7",
      "D": "192.168.0.40"
    },
    "answer": [
      "C"
    ],
    "why": "ปลายทาง 10.0.1.15 match route 10.0.1.0/28 ที่มี next hop 192.168.0.7"
  },
  {
    "id": 272,
    "type": "multiple",
    "english": "Which two components comprise part of a PKI? (Choose two.)",
    "thai": "ส่วนประกอบสองอย่างใดเป็นส่วนหนึ่งของ PKI?",
    "choices": {
      "A": "one or more CRLs: )",
      "B": "preshared key that authenticates connections.",
      "C": "clear-text password that authenticates connections.",
      "D": "RSA token",
      "E": "CA that grants certificates"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "PKI ใช้ CRL เพิกถอน certificate และ CA เป็นผู้ออก certificate"
  },
  {
    "id": 273,
    "type": "single",
    "english": "Refer to the exhibit. When router R1 is sending traffic to IP\naddress 10.56.192.1, which interface or next hop address does it use to\nroute the packet?",
    "thai": "จากรูป R1 ส่ง traffic ไป 10.56.192.1 จะใช้ interface หรือ next hop ใด?",
    "choices": {
      "A": "0.0.0.0/0",
      "B": "10.56.0.1",
      "C": "Vlan57",
      "D": "10.56.128.19"
    },
    "answer": [
      "B"
    ],
    "why": "10.56.192.1 ไม่ match connected /17 หรือ /18 จึงใช้ default route ไป\nnext hop 10.56.0.1"
  },
  {
    "id": 274,
    "type": "single",
    "english": "Refer to the exhibit. Routers R1 and R2 have been configured with their respective LAN interfaces. The two circuits are operational and reachable across WAN. Which command set establishes failover redundancy if the primary circuit goes down?",
    "thai": "จากรูป ต้องใช้ command set ใดเพื่อทำ failover redundancy ถ้า primary circuit\nล่ม?",
    "choices": {
      "A": "R1: ip route 10.10.13.10 255.255.255.255 10.10.10.2\nR2: ip route 192.168.0.100 255.255.255.255 10.10.10.1",
      "B": "R1: ip route 0.0.0.0 0.0.0.0 10.10.10.6 2\nR2: ip route 0.0.0.0 0.0.0.0 10.10.10.5 2",
      "C": "R1: ip route 0.0.0.0 0.0.0.0 10.10.10.6\nR2: ip route 0.0.0.0 0.0.0.0 10.10.10.5",
      "D": "R1: ip route 10.10.13.10 255.255.255.255 10.10.10.6\nR2: ip route 192.168.0.100 255.255.255.255 10.10.10.5"
    },
    "answer": [
      "D"
    ],
    "why": "ต้องทำ host route ผ่าน secondary circuit ไปยัง host ปลายทางจริง เพื่อ\nfailover เมื่อ primary ล่ม"
  },
  {
    "id": 275,
    "type": "single",
    "english": "How does automation leverage data models to reduce the operational complexity of a managed network?",
    "thai": "Automation ใช้ data model เพื่อลด operational complexity อย่างไร?",
    "choices": {
      "A": "allows the controller to be vendor-agnostic",
      "B": "reduces the response time for specific requests to devices with many interfaces.",
      "C": "streamlines monitoring using SNMP and other polling tools",
      "D": "categorizes traffic and provides insights"
    },
    "answer": [
      "A"
    ],
    "why": "data model ทำให้ controller ไม่ผูกกับ vendor เฉพาะราย ลดความซับซ้อนในการจัดการ"
  },
  {
    "id": 276,
    "type": "single",
    "english": "Refer to the exhibit. SW_1 and SW_12 represent two companies that are merging. They use separate network vendors. The VLANs on both sides have been migrated to share IP subnets. Which command sequence must be issued on both sides to join the two companies and pass all VLANs between the companies?",
    "thai": "จากรูป SW_1 และ SW_12 เป็นสองบริษัทที่กำลังรวมกัน ใช้ network vendor ต่างกัน ต้องใช้คำสั่งใดทั้งสองฝั่งเพื่อเชื่อมต่อและส่ง VLAN ทั้งหมดระหว่างบริษัท?",
    "choices": {
      "A": "switchport mode dynamic desirable\nswitchport trunk allowed vlan all\nswitchport trunk native vlan 7",
      "B": "switchport mode trunk\nswitchport trunk allowed vlan all\nswitchport dot1q ethertype 0800",
      "C": "switchport mode trunk\nswitchport trunk encapsulation dot1q",
      "D": "switchport dynamic auto\nswitchport nonegotiate"
    },
    "answer": [
      "C"
    ],
    "why": "ต้องตั้ง trunk แบบ 802.1Q เพื่อส่ง VLAN ระหว่าง switch ต่าง vendor ได้"
  },
  {
    "id": 277,
    "type": "single",
    "english": "Refer to the exhibit. A Cisco WLC administrator is creating a\nnew wireless network with enhanced SSID security. The new network must\noperate at 2.4 GHz with 54 Mbps of throughput. Which set of tasks must\nthe administrator perform to complete the configuration?",
    "thai": "จากรูป WLC ต้องสร้าง WLAN ที่ security สูงขึ้น ใช้ 2.4 GHz และ throughput 54 Mbps\nต้องตั้งค่าอย่างไร?",
    "choices": {
      "A": "Uncheck the Broadcast SSID check box and set the Radio Policy to\n802.11a/g only.",
      "B": "Check the Broadcast SSID check box and set the Radio Policy to\n802.11g only.",
      "C": "Uncheck the Broadcast SSID check box and set the Radio Policy to\n802.11g only.",
      "D": "Check the Broadcast SSID check box and set the Radio Policy to\n802.11a only."
    },
    "answer": [
      "C"
    ],
    "why": "ต้องปิด Broadcast SSID และใช้ 802.11g only เพื่อ 2.4 GHz ที่รองรับ 54 Mbps"
  },
  {
    "id": 278,
    "type": "single",
    "english": "Why would a network administrator choose to implement RFC\n1918 address space?",
    "thai": "ทำไมผู้ดูแล network จึงเลือกใช้ RFC 1918 address space?",
    "choices": {
      "A": "to route traffic on the internet",
      "B": "to limit the number of hosts on the network",
      "C": "to provide flexibility in the IP network design",
      "D": "to provide overlapping address space with another network"
    },
    "answer": [
      "D"
    ],
    "why": "RFC 1918 ใช้ private address เพื่อลดปัญหา address overlap\nและออกแบบภายในได้ยืดหยุ่น"
  },
  {
    "id": 279,
    "type": "single",
    "english": "Refer to the exhibit. Configurations for the switch and PCs are complete. Which configuration must be applied so that VLANs 2 and 3 communicate back and forth?",
    "thai": "จากรูป ต้องใช้ configuration ใดให้ VLAN 2 และ VLAN 3 สื่อสารกันได้?",
    "choices": {
      "A": "interface GigabitEthernet0/0\nip address 10.10.2.10 255.255.252.0",
      "B": "interface GigabitEthernet0/0.3\nencapsulation dot1Q 3 native\nip address 10.10.2.10 255.255.252.0",
      "C": "interface GigabitEthernet0/0.10\nencapsulation dot1Q 3\nip address 10.10.2.10 255.255.254.0",
      "D": "interface GigabitEthernet0/0.3\nencapsulation dot1Q 10\nip address 10.10.2.10 255.255.255.252"
    },
    "answer": [
      "C"
    ],
    "why": "subinterface สำหรับ VLAN 3 ต้องใช้ dot1Q 3 และ IP อยู่ใน subnet เดียวกับ\nVLAN 3"
  },
  {
    "id": 280,
    "type": "single",
    "english": "Which enhancements were implemented as part of WPA3?",
    "thai": "WPA3 มี enhancement ใดเพิ่มเข้ามา?",
    "choices": {
      "A": "AES-64 in personal mode and AES-128 in enterprise mode",
      "B": "802.1x authentication and AES-128 encryption.",
      "C": "TKIP encryption improving WEP and per-packet keying",
      "D": "forward secrecy and SAE in personal mode for secure initial key\nexchange"
    },
    "answer": [
      "D"
    ],
    "why": "WPA3 เพิ่ม forward secrecy และ SAE สำหรับ secure initial key exchange"
  },
  {
    "id": 281,
    "type": "single",
    "english": "How does frame switching function on a switch?",
    "thai": "Frame switching บน switch ทำงานอย่างไร?",
    "choices": {
      "A": "forwards frames to a neighbor port using CDP",
      "B": "modifies frames that contain a known source VLAN",
      "C": "forwards known destinations to the destination port",
      "D": "inspects and drops frames from unknown destinations"
    },
    "answer": [
      "C"
    ],
    "why": "switch forward frame ไป port ปลายทางเมื่อรู้ MAC destination ใน MAC\ntable"
  },
  {
    "id": 282,
    "type": "single",
    "english": "Refer to the exhibit. Which configuration enables SW2 to\nestablish an LACP EtherChannel?",
    "thai": "จากรูป configuration ใดทำให้ SW2 สร้าง LACP EtherChannel ได้?",
    "choices": {
      "A": "SW2(config}interface gigabitEthernet0/1\nSW2(config-f}#channel-group 1 mode on\nSW2(config-if}#interface gigabitEthernet0/2\nSW2(config-if}#channel-group 1 mode on",
      "B": "SW2(config)#interface gigabitEthernet0/1\nSW2(config-if}#channel-group 2 mode auto\nSW/2(config-if}#interface gigabitEthernet0/2\nSW/2(config-if}#channel-group 2 mode auto",
      "C": "SW2(config}#interface gigabitEthernet0/1\nSW2(config-if}#channel-group 1 mode active\nSW2(config-f}#interface gigabitEthemet0/2\nSW/2(config-if}#channel-group 1 mode active",
      "D": "SW2(config)#interface gigabitEthernet0/1\nSW2(config-if}#channel-group 2 mode desirable\nSW2(config-if}#interface gigabitEthernet0/2\nSW/2(config-if}#channel-group 2 mode desirable"
    },
    "answer": [
      "C"
    ],
    "why": "ฝั่ง SW1 ใช้ passive ดังนั้น SW2 ต้องใช้ LACP active เพื่อ negotiate\nEtherChannel"
  },
  {
    "id": 283,
    "type": "single",
    "english": "Which key function is provided by the data plane?",
    "thai": "Data plane ทำหน้าที่หลักอะไร?",
    "choices": {
      "A": "exchanging routing table data",
      "B": "originating packets",
      "C": "forwarding traffic to the next hop",
      "D": "making routing decisions"
    },
    "answer": [
      "C"
    ],
    "why": "data plane ทำหน้าที่ forward traffic ไป next hop ตามข้อมูลที่ control\nplane เตรียมไว้"
  },
  {
    "id": 284,
    "type": "single",
    "english": "Why would a network administrator implement the HSRP\nprotocol?",
    "thai": "ทำไมผู้ดูแล network จึงใช้ HSRP protocol?",
    "choices": {
      "A": "to allow hosts in a network to use the same default gateway virtual\nIP when load-balancing traffic",
      "B": "to provide network redundancy in the case of.a router failure",
      "C": "to allow clients to be configured with multiple default gateway IPs",
      "D": "to. use an open standard protocol that is configured on Cisco and\nthird-party routers"
    },
    "answer": [
      "B"
    ],
    "why": "HSRP ให้ default gateway สำรองเมื่อ router หลักล่ม ทำให้ network มี\navailability สูงขึ้น"
  },
  {
    "id": 285,
    "type": "single",
    "english": "Which header must be included in a REST request from an\napplication that requires JSON-formatted content?",
    "thai": "REST request ที่ต้องการ JSON-formatted content ต้องใส่ header ใด?",
    "choices": {
      "A": "Accept-Encoding: application/json",
      "B": "Content-Type: application/json",
      "C": "Accept: application/json",
      "D": "Accept-Language: application/json"
    },
    "answer": [
      "B"
    ],
    "why": "Content-Type: application/json บอก server ว่า body ของ request เป็น\nJSON"
  },
  {
    "id": 286,
    "type": "single",
    "english": "What is the maximum length of characters used in an SSID?",
    "thai": "SSID ใช้จำนวนอักขระได้สูงสุดเท่าไร?",
    "choices": {
      "A": "32",
      "B": "48",
      "C": "64",
      "D": "16"
    },
    "answer": [
      "A"
    ],
    "why": "SSID มีความยาวสูงสุด 32 characters"
  },
  {
    "id": 287,
    "type": "single",
    "english": "Refer to the exhibit. During initial configuration testing, the\nWindows workstation PC1 cannot connect with the 172.16.2.0 network.\nWhich set of actions corrects the configuration?",
    "thai": "จากรูป PC1 ต่อ network 172.16.2.0 ไม่ได้ ต้องแก้ค่าใด?",
    "choices": {
      "A": "Change the IP address to 172.16.1.11 and change the default gateway\nto 172.16.1.1.",
      "B": "Change the IP address to 172.16.1.11 and change the subnet mask to\n255.255.255.248.",
      "C": "Change the IP address to 172.16.1.9 and change the DNS servers to\n172.16.2.3 and 172.16.2.4.",
      "D": "Change the IP address to 172.16.1.14 and change the default gateway\nto 172.16.1.9."
    },
    "answer": [
      "B"
    ],
    "why": "PC1 อยู่ subnet /29 จึงต้องใช้ mask 255.255.255.248 ให้ตรงกับ network"
  },
  {
    "id": 288,
    "type": "single",
    "english": "What is an advantage of using SDN versus traditional\nnetworking when it comes to security?",
    "thai": "ข้อดีของ SDN เทียบกับ traditional networking ด้าน security คืออะไร?",
    "choices": {
      "A": "SDN creates a unified control point making security policies\nconsistent across all devices, and traditional networking must be\nconfigured device by device, leaving room for error.",
      "B": "SDN devices communicate with each other to establish a security\npolicy, and in traditional networking, devices communicate upstream to a\ncentral location to establish a security policy.",
      "C": "SDN security is managed near the perimeter of the network with\nfirewalls, VPNs, and IPS, and traditional networking security policies\nare created based on telemetry data.",
      "D": "SDN exposes an API to configure locally per device for security\npolicies, and traditional networking uses northbound API for network\nadmin interface for configuring security policies."
    },
    "answer": [
      "A"
    ],
    "why": "SDN centralizes control ทำให้ policy/security\nเห็นภาพรวมและจัดการจากศูนย์กลางได้"
  },
  {
    "id": 289,
    "type": "single",
    "english": "Which role does machine learning play in identifying\nnetwork security breaches?",
    "thai": "Machine learning ช่วยระบุ network security breach อย่างไร?",
    "choices": {
      "A": "It assignsns security clearance levels.",
      "B": "It identifies patterns indicating intrusions.",
      "C": "It monitors for outdated software.",
      "D": "It dictates security policy updates."
    },
    "answer": [
      "B"
    ],
    "why": "ML วิเคราะห์ pattern เพื่อหา intrusion หรือพฤติกรรมผิดปกติใน network"
  },
  {
    "id": 290,
    "type": "single",
    "english": "Which feature when used on a WLC allows it to bundle its\ndistribution system ports into one 802.3ad group?",
    "thai": "feature ใดบน WLC ใช้รวม distribution system ports เป็น 802.3ad group?",
    "choices": {
      "A": "LAG",
      "B": "ISL",
      "C": "PAgP",
      "D": "QinQ"
    },
    "answer": [
      "A"
    ],
    "why": "LAG ใช้รวม port หลายเส้นเป็น 802.3ad group บน WLC"
  },
  {
    "id": 291,
    "type": "single",
    "english": "What is the difference between the TCP and UDP protocols?",
    "thai": "TCP และ UDP ต่างกันอย่างไร?",
    "choices": {
      "A": "TCP manages multicast and broadcast data transfers, and UDP only\nhandles unicast communications.",
      "B": "TCP ensures ordered, reliable data delivery, and UDP offers low\nlatency and high throughput.",
      "C": "TCP is used for transmitting data over the internet, and UDP is used\nfor transmitting data over a local network.",
      "D": "TCP is used to ensure data integrity in a file transfer, and UDP is\nused to broadcast a message to multiple recipients."
    },
    "answer": [
      "B"
    ],
    "why": "TCP มี reliable delivery/ordering ส่วน UDP latency ต่ำกว่าและ overhead\nน้อยกว่า"
  },
  {
    "id": 292,
    "type": "single",
    "english": "Where are the real-time control functions processed in a\nsplit MAC architecture?",
    "thai": "ใน split MAC architecture ฟังก์ชัน real-time control ถูกประมวลผลที่ไหน?",
    "choices": {
      "A": "centralized cloud management platform",
      "B": "individual AP",
      "C": "central WLC",
      "D": "client device"
    },
    "answer": [
      "B"
    ],
    "why": "ใน split MAC งาน real-time เช่น frame handling อยู่ที่ AP"
  },
  {
    "id": 293,
    "type": "single",
    "english": "Which statement describes virtualization on containers?",
    "thai": "ข้อความใดอธิบาย virtualization บน containers ได้ถูกต้อง?",
    "choices": {
      "A": "It emulates a physical computer and enables multiple machines to run\nwith many operating systems on a physical machine.",
      "B": "Itis a type of operating system virtualization that allows the host\noperating system to control the different CPU memory processes.",
      "C": "It contains a guest operating system and virtual partition of\nhardware for OS and requires application libraries.",
      "D": "It separates virtual machines from each other and,allocates memory,\nprocessors, and storage to compute."
    },
    "answer": [
      "B"
    ],
    "why": "container ใช้ OS kernel ร่วมกัน ทำให้หลาย container รันบน host\nเดียวได้เบากว่า VM"
  },
  {
    "id": 294,
    "type": "single",
    "english": "Which AP feature provides a captive portal for users to\nauthenticate, register, and accept terms before accessing the internet?",
    "thai": "AP feature ใดเป็น captive portal ให้ผู้ใช้ authenticate/register/accept terms\nก่อนเข้า internet?",
    "choices": {
      "A": "One-Click",
      "B": "Enhanced Bluetooth",
      "C": "Hotspot",
      "D": "Whole Home"
    },
    "answer": [
      "C"
    ],
    "why": "WebAuth ใช้หน้าเว็บให้ผู้ใช้ login/register/accept terms ก่อนอนุญาตใช้งาน"
  },
  {
    "id": 295,
    "type": "single",
    "english": "How does IPsec provide secure networking for applications\nwithin an organization?",
    "thai": "IPsec ช่วย secure networking ให้ application ในองค์กรอย่างไร?",
    "choices": {
      "A": "It takeses advantage of FTP to secure file transfers between nodes on\nthe network.",
      "B": "It provides GRE tunnels to transmit traffic securely between network\nnodes.",
      "C": "It enables sets of security associations between peers.",
      "D": "It leverages TFTP providing secure file transfers among peers on the\nnetwork."
    },
    "answer": [
      "C"
    ],
    "why": "IPsec ทำ secure tunnel เพื่อส่ง traffic ระหว่าง network nodes\nอย่างปลอดภัย"
  },
  {
    "id": 296,
    "type": "single",
    "english": "What is the purpose of a southbound API in a\ncontroller-based networking architecture?",
    "thai": "southbound API ใน controller-based networking architecture\nมีจุดประสงค์อะไร?",
    "choices": {
      "A": "facilitates communication between the controller and the networking\nhardware",
      "B": "facilitates communication between the controller and the applications",
      "C": "allows application developers to interact with the network",
      "D": "integrates a controller with other automation and orchestration tools"
    },
    "answer": [
      "A"
    ],
    "why": "southbound API ใช้ controller คุยกับ network hardware/device ด้านล่าง"
  },
  {
    "id": 297,
    "type": "multiple",
    "english": "What are two benefits of FHRPs? (Choose two.)",
    "thai": "FHRP มีประโยชน์สองข้อใด?",
    "choices": {
      "A": "They are able to bundle multiple ports to increase bandwidth.",
      "B": "They allow/multiple devices lo serve as a single virtual gateway for\nclients in the network.",
      "C": "They prevent loops in the Layer 2 network.",
      "D": "They enable automatic failover of the default gateway.",
      "E": "They allow encrypted traffic."
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "FHRP ให้ virtual gateway เดียวกับหลายอุปกรณ์ และ failover อัตโนมัติเมื่อ\ndefault gateway ล่ม"
  },
  {
    "id": 298,
    "type": "single",
    "english": "Refer to the exhibit. Which action must be taken to ensure that\nrouter A is elected as the DR for OSPF area 0?",
    "thai": "จากรูป ต้องทำอะไรให้ router A ถูกเลือกเป็น DR ของ OSPF area 0?",
    "choices": {
      "A": "Configure the OSPF priority on router A with the lowest value between\nthe three routers.",
      "B": "Configure router A with a fixed OSPF router ID.",
      "C": "Configure the router A interfaces with the highest OSPF priority\nvalue within the area.",
      "D": "Configure router B and router C as OSPF neighbors of router A."
    },
    "answer": [
      "C"
    ],
    "why": "OSPF DR เลือกจาก interface priority สูงสุดก่อน router ID"
  },
  {
    "id": 299,
    "type": "single",
    "english": "Refer to the exhibit. An engineer assumes a configuration task\nfrom a peer. Router A must establish an OSPF neighbor relationship with\nneighbor 172.1.1.1. The output displays the status of the adjacency\nafter 2 hours. What is the next step in the configuration process for\nthe routers to establish an adjacency?",
    "thai": "จากรูป OSPF adjacency ค้างที่ EXCHANGE หลัง 2 ชั่วโมง ต้องทำขั้นตอนถัดไปอะไร?",
    "choices": {
      "A": "Configure router A to use the same MTU size as router B.",
      "B": "Set the router B OSPF ID to the same value as its IP address.",
      "C": "Configure a point-to-point link between router A and router B.",
      "D": "Set the router B OSPF ID to a nonhost address."
    },
    "answer": [
      "A"
    ],
    "why": "OSPF ค้าง EXCHANGE มักเกิดจาก MTU mismatch จึงต้องทำ MTU ให้เท่ากัน"
  },
  {
    "id": 300,
    "type": "single",
    "english": "How are the switches in a spine-and-leaf topology\ninterconnected?",
    "thai": "switch ใน spine-and-leaf topology เชื่อมต่อกันอย่างไร?",
    "choices": {
      "A": "Each leaf switch is connected to each spine switch.",
      "B": "Each leaf switch is connected to one of the spine switches.",
      "C": "Each leaf switch is connected to two spine switches, making a loop.",
      "D": "Each leaf switch is connected to a central leaf switch, then uplinked\nto a core spine switch."
    },
    "answer": [
      "A"
    ],
    "why": "spine-and-leaf คือ leaf ทุกตัวเชื่อมไปยัง spine ทุกตัวเพื่อเส้นทางสั้นและ\npredictable"
  }
];

const exhibitImages = new Map(
  [252, 253, 254, 255, 262, 263, 264, 265, 266, 271, 273, 274, 276, 277, 279, 282, 287, 298, 299]
    .map((id) => [id, `assets/exhibits_clean_set6/q${String(id).padStart(3, "0")}.png`])
);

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
