const questions = [
  {
    id: 1,
    type: "single",
    english: "Refer to the exhibit. If OSPF is running on this network, how does Router2 handle traffic from Site B to 10.10.13.128/25 at Site A?",
    thai: "ถ้าใช้ OSPF Router2 จะส่ง traffic จาก Site B ไป 10.10.13.128/25 ที่ Site A อย่างไร?",
    choices: {
      A: "It is unreachable and discards the traffic",
      B: "It sends packets out of interface Fa0/1",
      C: "It load-balances traffic out of Fa0/1 and Fa0/2",
      D: "It sends packets out of interface Fa0/2"
    },
    answer: ["A"],
    why: "ใน routing table มี route ไป 10.10.13.0/25 แต่โจทย์ถาม 10.10.13.128/25 ซึ่งเป็นคนละ subnet และไม่มี default route ดังนั้น Router2 จึงส่งไม่ได้และทิ้ง packet"
  },
  {
    id: 2,
    type: "single",
    english: "Which WPA3 enhancement protects against hackers viewing traffic on the Wi-Fi network?",
    thai: "WPA3 enhancement ใดช่วยป้องกัน hacker เห็น traffic บน Wi-Fi?",
    choices: {
      A: "AES encryption",
      B: "SAE encryption",
      C: "TKIP encryption",
      D: "scrambled encryption key"
    },
    answer: ["B"],
    why: "SAE เป็นกลไกของ WPA3-Personal ช่วยป้องกันการเดา key/offline attack และทำให้ session ปลอดภัยขึ้น"
  },
  {
    id: 3,
    type: "single",
    english: "Which IPv6 address block sends packets to a group address rather than a single address?",
    thai: "IPv6 block ใดส่ง packet ไปยัง group address ไม่ใช่เครื่องเดียว?",
    choices: {
      A: "FF00::/8",
      B: "2000::/3",
      C: "FC00::/7",
      D: "FE80::/10"
    },
    answer: ["A"],
    why: "IPv6 multicast ใช้ prefix FF00::/8 สำหรับส่งไปยังกลุ่มอุปกรณ์"
  },
  {
    id: 4,
    type: "single",
    english: "Which per-hop traffic-control feature does an ISP implement to mitigate the potential negative effect of a customer exceeding its committed bandwidth?",
    thai: "Feature ใดใช้ลดผลกระทบเมื่อลูกค้าใช้ bandwidth เกินที่ตกลงไว้?",
    choices: {
      A: "Marking",
      B: "Shaping",
      C: "Queuing",
      D: "Policing"
    },
    answer: ["D"],
    why: "Policing จะ drop หรือ remark traffic ที่เกิน committed rate ทันที"
  },
  {
    id: 5,
    type: "single",
    english: "Refer to the exhibit. An IP subnet must be configured on each router that provides enough addresses for the number of assigned hosts and anticipates no more than 10% growth for new hosts. Which configuration script must be used?",
    thai: "script ใดกำหนด subnet ให้พอจำนวน host และเผื่อเติบโตไม่เกิน 10%?",
    choices: {
      A: "R7#\nconfigure terminal\ninterface Fa1/0\nip address 10.1.56.1 255.255.252.0\nno shutdown\n\nR8#\nconfigure terminal\ninterface Fa0/0\nip address 10.9.32.1 255.255.255.0\nno shutdown\n\nR9#\nconfigure terminal\ninterface Fa1/1\nip address 10.23.96.1 255.255.240.0\nno shutdown",
      B: "R7#\nconfigure terminal\ninterface Fa1/0\nip address 10.1.56.1 255.255.192.0\nno shutdown\n\nR8#\nconfigure terminal\ninterface Fa0/0\nip address 10.9.32.1 255.255.224.0\nno shutdown\n\nR9#\nconfigure terminal\ninterface Fa1/1\nip address 10.23.96.1 255.255.128.0\nno shutdown",
      C: "R7#\nconfigure terminal\ninterface Fa1/0\nip address 10.1.56.1 255.255.248.0\nno shutdown\n\nR8#\nconfigure terminal\ninterface Fa0/0\nip address 10.9.32.1 255.255.254.0\nno shutdown\n\nR9#\nconfigure terminal\ninterface Fa1/1\nip address 10.23.96.1 255.255.248.0\nno shutdown",
      D: "R7#\nconfigure terminal\ninterface Fa1/0\nip address 10.1.56.1 255.255.240.0\nno shutdown\n\nR8#\nconfigure terminal\ninterface Fa0/0\nip address 10.9.32.1 255.255.224.0\nno shutdown\n\nR9#\nconfigure terminal\ninterface Fa1/1\nip address 10.23.96.1 255.255.192.0\nno shutdown"
    },
    answer: ["A"],
    why: "10.1.56.1 255.255.252.0 = /22 รองรับช่วง 10.1.56.0-10.1.59.255, 10.9.32.1 255.255.255.0 = /24 ตรง subnet 10.9.32.0, และ 10.23.96.1 255.255.240.0 = /20 รองรับช่วง 10.23.96.0-10.23.111.255"
  },
  {
    id: 6,
    type: "single",
    english: "Refer to the exhibit. An engineer is configuring a Layer 3 port-channel interface with LACP. The configuration on the first device is complete, and it is verified that both interfaces have registered the neighbor device in the CDP table. Which task on the neighbor device enables the new port channel to come up without negotiating the channel?",
    thai: "ฝั่ง neighbor ต้องทำอะไรให้ LACP port-channel ขึ้น?",
    choices: {
      A: "Change the EtherChannel mode on the neighboring interfaces to auto.",
      B: "Configure the IP address of the neighboring device.",
      C: "Modify the static EtherChannel configuration of the device to passive mode.",
      D: "Bring up the neighboring interfaces using the no shutdown command."
    },
    answer: ["C"],
    why: "อีกฝั่งเป็น LACP active แล้ว ฝั่งตรงข้ามใช้ passive ได้ เพราะ passive จะตอบสนองการ negotiate จาก active"
  },
  {
    id: 7,
    type: "single",
    english: "Refer to the exhibit. A static route must be configured on R86 to forward traffic for the 172.16.34.0/29 network, which resides on R14. Which command must be used to fulfill the request?",
    thai: "static route ใดบน R86 ส่ง traffic ไป 172.16.34.0/29 ที่อยู่ฝั่ง R14?",
    choices: {
      A: "ip route 172.16.34.0 255.255.255.224 10.73.65.66",
      B: "ip route 172.16.34.0 0.0.0.7 10.73.65.64",
      C: "ip route 10.73.65.65 255.255.255.248 172.16.34.0",
      D: "ip route 172.16.34.0 255.255.255.248 10.73.65.65"
    },
    answer: ["D"],
    why: "/29 ใช้ mask 255.255.255.248 และ next hop ต้องเป็น IP ฝั่ง R14 คือ 10.73.65.65"
  },
  {
    id: 8,
    type: "multiple",
    english: "What are two examples of multifactor authentication? (Choose two.)",
    thai: "ตัวอย่างของ multifactor authentication สองอย่างคืออะไร?",
    choices: {
      A: "passwords that expire",
      B: "shared password repository",
      C: "single sign-on",
      D: "soft tokens",
      E: "unique user knowledge"
    },
    answer: ["D", "E"],
    why: "MFA ใช้ factor ต่างชนิดกัน เช่น token/รหัสชั่วคราว และความรู้เฉพาะของผู้ใช้"
  },
  {
    id: 9,
    type: "multiple",
    english: "What are two functions of a firewall within an enterprise? (Choose two.)",
    thai: "Firewall ในองค์กรมีหน้าที่สองอย่างอะไร?",
    choices: {
      A: "It enables traffic filtering based on URLs.",
      B: "It offers Layer 2 services between hosts.",
      C: "It serves as an endpoint for a site-to-site VPN in standalone mode.",
      D: "It provides support as an endpoint for a remote access VPN in multiple context mode.",
      E: "It enables wireless devices to connect to the network."
    },
    answer: ["A", "D"],
    why: "Firewall ใช้กรอง traffic/URL และมักทำหน้าที่เป็นจุด VPN สำหรับ remote access ได้"
  },
  {
    id: 10,
    type: "single",
    english: "In which way does a spine-and-leaf architecture allow for scalability in a network when additional access ports are required?",
    thai: "Spine-leaf เพิ่ม scale อย่างไรเมื่ออยากได้ access port เพิ่ม?",
    choices: {
      A: "A spine switch and a leaf switch are added with redundant connections between them.",
      B: "A leaf switch is added with connections to every spine switch.",
      C: "A leaf switch is added with a single connection to a core spine switch.",
      D: "A spine switch is added with at least 40 GB uplinks."
    },
    answer: ["B"],
    why: "Leaf ใหม่ต้องเชื่อมกับ spine ทุกตัว เพื่อรักษา path แบบ leaf-spine ที่สม่ำเสมอ"
  },
  {
    id: 11,
    type: "single",
    english: "Refer to the exhibit. A network engineer is updating the configuration on router R1 to connect a new branch office to the company network. R2 has been configured correctly. Which command must the engineer configure so that devices at the new site communicate with the main office?",
    thai: "คำสั่งใดทำให้ site ใหม่สื่อสารกับ main office ได้?",
    choices: {
      A: "ip route 172.25.25.1 255.255.255.255 g0/2",
      B: "ip route 172.25.25.1 255.255.255.255 g0/1",
      C: "ip route 172.25.25.0 255.255.255.0 192.168.2.2",
      D: "ip route 172.25.25.0 255.255.255.0 192.168.2.1"
    },
    answer: ["C"],
    why: "ต้อง route ไป network ปลายทาง 172.25.25.0/24 ผ่าน next hop ของ R2 คือ 192.168.2.2"
  },
  {
    id: 12,
    type: "single",
    english: "Which QoS feature drops traffic that exceeds the committed access rate?",
    thai: "QoS feature ใด drop traffic ที่เกิน committed rate?",
    choices: {
      A: "shaping",
      B: "FIFO",
      C: "policing",
      D: "Weighted fair queuing"
    },
    answer: ["C"],
    why: "Policing บังคับ rate limit โดย drop/remark traffic ที่เกินอัตราที่กำหนด"
  },
  {
    id: 13,
    type: "single",
    english: "Refer to the exhibit. An engineer is building a new Layer 2 LACP EtherChannel between SW1 and SW2, and they executed the given show commands to verify the work. Which additional task must be performed so that the switches successfully bundle the second member in the LACP port-channel?",
    thai: "ต้องทำอะไรให้ member เส้นที่สองเข้า LACP bundle สำเร็จ?",
    choices: {
      A: "Configure the switchport trunk allowed vlan 300 command on interface Fa0/2 on SW1.",
      B: "Configure the switchport trunk allowed vlan add 300 command on SW1 port-channel 1.",
      C: "Configure the switchport trunk allowed vlan 300 command on SW1 port-channel 1.",
      D: "Configure the switchport trunk allowed vlan add 300 command on interface Fa0/2 on SW2."
    },
    answer: ["B"],
    why: "สมาชิก EtherChannel ต้องมี trunk/VLAN setting ตรงกัน การ add VLAN 300 ให้ port-channel ทำให้ bundle ใช้ VLAN เดียวกัน"
  },
  {
    id: 14,
    type: "single",
    english: "Refer to the exhibit. The LACP EtherChannel is configured, and the last change is to modify the interfaces on SwitchA to respond to packets received, but not to initiate negotiation. The interface range gigabitethernet0/0/0-15 commands are entered. What must be configured next?",
    thai: "ต้องตั้งค่า LACP แบบใดให้ตอบสนองแต่ไม่เริ่ม negotiate เอง?",
    choices: {
      A: "SwitchA(config-if-range)# channel-group 1 mode passive",
      B: "SwitchA(config-if-range)# channel-group 1 mode auto",
      C: "SwitchA(config-if-range)# channel-group 1 mode desirable",
      D: "SwitchA(config-if-range)# channel-group 1 mode active"
    },
    answer: ["A"],
    why: "LACP passive จะรอรับ negotiation จากฝั่ง active แล้วจึงเข้าร่วม channel"
  },
  {
    id: 15,
    type: "single",
    english: "Refer to the exhibit. Router R1 receives static routing updates from routers A, B, C, and D. The network engineer wants R1 to advertise static routes in OSPF area 1. Which summary address must be advertised in OSPF?",
    thai: "R1 ควร advertise summary address ใดเข้า OSPF area 1?",
    choices: {
      A: "10.1.40.0/23",
      B: "10.1.40.0/25",
      C: "10.1.41.0/25",
      D: "10.1.40.0/24"
    },
    answer: ["A"],
    why: "/23 สรุปช่วง network ที่ต้องการได้ครอบคลุมกว่าการประกาศ subnet ย่อยหลายเส้น"
  },
  {
    id: 16,
    type: "single",
    english: "Refer to the exhibit. A new VLAN and switch are added to the network. A remote engineer configures OldSwitch and must ensure that the configuration meets these requirements: accommodates current configured VLANs, expands the range to include VLAN 20, and allows for IEEE standard support for virtual LANs. Which configuration on the NewSwitch side of the link meets these requirements?",
    thai: "config ใดบน NewSwitch รองรับ VLAN เดิม เพิ่ม VLAN 20 และใช้มาตรฐาน IEEE สำหรับ VLAN?",
    choices: {
      A: "switchport mode dynamic\nchannel-group 1 mode active\nswitchport trunk allowed vlan 5,10,15,20",
      B: "no switchport trunk encapsulation isl\nswitchport trunk encapsulation dot1q\nswitchport trunk allowed vlan add 20",
      C: "switchport nonegotiate\nno switchport trunk allowed vlan 5,10\nswitchport trunk allowed vlan 5,10,15,20",
      D: "no switchport mode trunk\nswitchport trunk encapsulation isl\nswitchport mode access vlan 20"
    },
    answer: ["B"],
    why: "IEEE standard trunk คือ 802.1Q/dot1q และต้องเพิ่ม VLAN 20 เข้า allowed VLAN ให้รองรับ VLAN เดิมพร้อม VLAN ใหม่"
  },
  {
    id: 17,
    type: "multiple",
    english: "What are two disadvantages of a full-mesh topology? (Choose two.)",
    thai: "ข้อเสียสองอย่างของ full-mesh topology คืออะไร?",
    choices: {
      A: "It has a high implementation cost.",
      B: "It requires complex configuration.",
      C: "It must have point-to-point communication.",
      D: "It needs a high MTU between sites.",
      E: "It works only with BGP between sites."
    },
    answer: ["A", "B"],
    why: "Full mesh ต้องมี link จำนวนมาก ทำให้แพงและ config/ดูแลซับซ้อน"
  },
  {
    id: 18,
    type: "single",
    english: "Refer to the exhibit. An administrator must connect SW_1 and the printer to the network. SW_2 requires DTP to be used for the connection to SW_1. The printer is configured as an access port with VLAN 5. Which set of commands completes the connectivity?",
    thai: "ต้องใช้คำสั่งใดเมื่อ SW2 ต้องใช้ DTP และ printer อยู่ VLAN 5?",
    choices: {
      A: "switchport mode trunk\nswitchport trunk pruning vlan add 5",
      B: "switchport mode dynamic desirable\nswitchport trunk allowed vlan add 5",
      C: "switchport mode dynamic auto\nswitchport private-vlan association host 5",
      D: "switchport mode dynamic auto\nswitchport trunk encapsulation negotiate"
    },
    answer: ["B"],
    why: "dynamic desirable เริ่ม DTP เพื่อสร้าง trunk และต้อง allow VLAN 5 ให้ traffic ผ่านได้"
  },
  {
    id: 19,
    type: "single",
    english: "Refer to the exhibit. The P2P Blocking Action option is disabled on the WLC. The security team has a new requirement for each client to retain their assigned IP addressing as the clients move between locations in the campus network. Which action completes this configuration?",
    thai: "ต้องทำอะไรให้ client รักษา IP เดิมตอน roaming ใน campus?",
    choices: {
      A: "Disable the Coverage Hole Detection option.",
      B: "Set the P2P Blocking Action option to Forward-UpStream.",
      C: "Check the DHCP Addr. Assignment check box.",
      D: "Enable the Static IP Tunneling option."
    },
    answer: ["D"],
    why: "Static IP tunneling ช่วยให้ client ใช้ IP เดิมต่อได้แม้ roam ไปคนละตำแหน่ง"
  },
  {
    id: 20,
    type: "single",
    english: "What is the role of nonoverlapping channels in a wireless environment?",
    thai: "nonoverlapping channels ใน wireless มีไว้เพื่ออะไร?",
    choices: {
      A: "to allow for channel bonding",
      B: "to stabilize the RF environment",
      C: "to increase bandwidth",
      D: "to reduce interference"
    },
    answer: ["D"],
    why: "Channel ที่ไม่ทับกันช่วยลด co-channel/adjacent-channel interference"
  },
  {
    id: 21,
    type: "single",
    english: "In what way does a network supervisor reduce maintenance costs while maintaining network integrity on a traditionally managed network?",
    thai: "จะลดค่า maintenance แต่ยังรักษาความถูกต้องของ network ได้อย่างไร?",
    choices: {
      A: "They use automation to centralize network-management tasks.",
      B: "They install an automated network-monitoring system to provide early warning of network issues.",
      C: "They automate change-management processes that verify issue resolution.",
      D: "They employ additional network administrators to proactively manage the network."
    },
    answer: ["A"],
    why: "Automation ช่วยรวมศูนย์งานจัดการ ลดงานซ้ำและลดโอกาส config ผิด"
  },
  {
    id: 22,
    type: "single",
    english: "A default route must be configured to use the IP address of 192.168.1.1 until a WAN circuit is installed. The WAN circuit will use a dynamic routing protocol with an Administrative Distance of 20. Which configuration must be applied to allow the dynamic route to take precedence when it is in place?",
    thai: "default route ใดทำให้ dynamic route ที่มี AD 20 ชนะเมื่อเข้ามา?",
    choices: {
      A: "ip route 0.0.0.0 0.0.0.0 192.168.1.1 25",
      B: "ip route 0.0.0.0 0.0.0.0 192.168.1.1 20",
      C: "ip route 0.0.0.0 0.0.0.0 192.168.1.1 track 4",
      D: "ip route 0.0.0.0 0.0.0.0 192.168.1.1"
    },
    answer: ["A"],
    why: "Floating static ต้องมี AD สูงกว่า dynamic route 20 จึงใช้ AD 25"
  },
  {
    id: 23,
    type: "single",
    english: "Which connection type is used when an engineer connects to an AP without a configured IP address or dial-up number to manage the device?",
    thai: "ถ้า AP ยังไม่มี IP หรือ dial-up ต้องเชื่อมต่อแบบใดเพื่อ manage?",
    choices: {
      A: "USB",
      B: "Ethernet",
      C: "AUX",
      D: "console"
    },
    answer: ["D"],
    why: "Console ใช้จัดการอุปกรณ์โดยตรงแม้ยังไม่มี IP address"
  },
  {
    id: 24,
    type: "multiple",
    english: "Which two authentication types are used to validate user credentials for connections to a Cisco WLC? (Choose two.)",
    thai: "Cisco WLC ใช้ authentication สองแบบใดตรวจสอบ credential?",
    choices: {
      A: "Active Directory",
      B: "local",
      C: "RADIUS",
      D: "LDAP",
      E: "single sign-on"
    },
    answer: ["B", "C"],
    why: "WLC รองรับ local database และ RADIUS สำหรับตรวจสอบผู้ใช้"
  },
  {
    id: 25,
    type: "single",
    english: "Refer to the exhibit. What does route 10.0.1.3/32 represent in the routing table?",
    thai: "route 10.0.1.3/32 ใน routing table หมายถึงอะไร?",
    choices: {
      A: "the source 10.0.1.100",
      B: "all hosts in the 10.0.1.0 subnet",
      C: "a single destination address",
      D: "the 10.0.0.0 network"
    },
    answer: ["C"],
    why: "/32 คือ host route ระบุ IP ปลายทางเดียว"
  },
  {
    id: 26,
    type: "multiple",
    english: "What are two benefits of controller-based networking compared to traditional networking? (Choose two.)",
    thai: "ข้อดีสองอย่างของ controller-based networking คืออะไร?",
    choices: {
      A: "Controller-based reduces network configuration complexity, while traditional increases the potential for errors.",
      B: "Controller-based allows for fewer network failures, while traditional increases failure rates.",
      C: "Controller-based provides centralization of key IT functions, while traditional requires distributed management functions.",
      D: "Controller-based inflates software costs, while traditional decreases individual licensing costs.",
      E: "Controller-based increases network bandwidth usage, while traditional lightens the load on the network."
    },
    answer: ["A", "C"],
    why: "Controller รวมศูนย์ policy/management ทำให้ config ง่ายและลดความผิดพลาด"
  },
  {
    id: 27,
    type: "single",
    english: "Refer to the exhibit. How does router R1 handle traffic to 192.168.10.16?",
    thai: "R1 จะเลือก route ไป 192.168.10.16 อย่างไร?",
    choices: {
      A: "It selects the RIP route because it has the longest prefix inclusive of the destination address.",
      B: "It selects the OSPF route because it has the lowest cost.",
      C: "It selects the ISIS route because it has the shortest prefix inclusive of the destination address.",
      D: "It selects the EIGRP route because it has the lowest administrative distance."
    },
    answer: ["A"],
    why: "Router เลือก longest prefix match ก่อน AD ดังนั้น /27 ชนะ route อื่น"
  },
  {
    id: 28,
    type: "single",
    english: "A network engineer must migrate a router loopback interface to the IPv6 address space. If the current IPv4 address of the interface is 10.54.73.1/32, and the engineer configures IPv6 address 0:0:0:0:0:ffff:0a36:4901, which prefix length must be used?",
    thai: "loopback IPv6 นี้ควรใช้ prefix length เท่าไร?",
    choices: {
      A: "/124",
      B: "/96",
      C: "/128",
      D: "/64"
    },
    answer: ["C"],
    why: "Loopback เป็น host address เดียว จึงใช้ /128 คล้าย IPv4 /32"
  },
  {
    id: 29,
    type: "single",
    english: "What event has occurred if a router sends a notice level message to a syslog server?",
    thai: "ถ้า router ส่ง syslog ระดับ notice เกิดเหตุการณ์อะไร?",
    choices: {
      A: "An interface line has changed status.",
      B: "An ICMP connection has been built.",
      C: "A TCP connection has been torn down.",
      D: "A certificate has expired."
    },
    answer: ["A"],
    why: "Interface up/down เป็นข้อความระดับ notice ที่พบได้บ่อยใน syslog"
  },
  {
    id: 30,
    type: "single",
    english: "What is the definition of backdoor malware?",
    thai: "backdoor malware คืออะไร?",
    choices: {
      A: "malicious code with the main purpose of downloading other malicious code",
      B: "malicious code that infects a user machine and then uses that machine to send spam",
      C: "malicious code that is installed onto a computer to allow access by an unauthorized user",
      D: "malicious program that is used to launch other malicious programs"
    },
    answer: ["C"],
    why: "Backdoor เปิดช่องทางให้ผู้ไม่หวังดีเข้าถึงเครื่องโดยไม่ได้รับอนุญาต"
  },
  {
    id: 31,
    type: "single",
    english: "Refer to the exhibit. R1 learns all routes via OSPF. Which command configures a backup static route on R1 to reach the 192.168.20.0/24 network via R3?",
    thai: "คำสั่งใดตั้ง static route สำรองผ่าน R3 ไป 192.168.20.0/24?",
    choices: {
      A: "R1(config)# ip route 192.168.20.0 255.255.255.0 192.168.30.2 90",
      B: "R1(config)# ip route 192.168.20.0 255.255.255.0 192.168.30.2",
      C: "R1(config)# ip route 192.168.20.0 255.255.255.0 192.168.30.2 111",
      D: "R1(config)# ip route 192.168.20.0 255.255.0.0 192.168.30.2"
    },
    answer: ["C"],
    why: "OSPF มี AD 110 ดังนั้น floating static ต้องสูงกว่า เช่น 111"
  },
  {
    id: 32,
    type: "single",
    english: "Refer to the exhibit. Which action is expected from SW1 when the untagged frame is received on the GigabitEthernet0/1 interface?",
    thai: "SW1 จะทำอะไรกับ untagged frame ที่เข้าพอร์ต trunk Gi0/1?",
    choices: {
      A: "The frame is processed in VLAN 11.",
      B: "The frame is processed in VLAN 5.",
      C: "The frame is dropped.",
      D: "The frame is processed in VLAN 1."
    },
    answer: ["B"],
    why: "Untagged frame บน trunk จะถูกใส่เข้า native VLAN ซึ่งกำหนดไว้เป็น VLAN 5"
  },
  {
    id: 33,
    type: "single",
    english: "Refer to the exhibit. The router has been configured with a supernet to accommodate the requirement for 380 users on a subnet. The requirement already considers 30% future growth. Which configuration verifies the IP subnet on router R4?",
    thai: "subnet ใดรองรับ 380 users รวมเผื่อโต 30%?",
    choices: {
      A: "Subnet 10.7.54.0\nmask 255.255.128.0\nbroadcast 10.7.55.255\nusable 10.7.54.1 - 10.7.55.254",
      B: "Subnet 10.7.54.0\nmask 255.255.255.0\nbroadcast 10.7.54.255\nusable 10.7.54.1 - 10.7.54.254",
      C: "Subnet 10.7.54.0\nmask 255.255.254.0\nbroadcast 10.7.55.255\nusable 10.7.54.1 - 10.7.55.254",
      D: "Subnet 10.7.54.0\nmask 255.255.254.0\nbroadcast 10.7.54.255\nusable 10.7.54.1 - 10.7.55.254"
    },
    answer: ["C"],
    why: "/23 มี usable hosts 510 พอสำหรับ 380+30% และช่วง 10.7.54.1-10.7.55.254 ถูกต้อง"
  },
  {
    id: 34,
    type: "single",
    english: "Refer to the exhibit. Users need to connect to the wireless network with IEEE 802.11r-compatible devices. The connection must be maintained as users travel between floors or to other areas in the building. What must be the configuration of the connection?",
    thai: "ต้องตั้งค่าอะไรให้ client 802.11r roaming ได้ต่อเนื่อง?",
    choices: {
      A: "Disable AES encryption.",
      B: "Enable Fast Transition and select the FT 802.1X option.",
      C: "Select the WPA Policy option with the CCKM option.",
      D: "Enable Fast Transition and select the FT PSK option."
    },
    answer: ["B"],
    why: "802.11r คือ Fast Transition ช่วยให้ roaming เร็ว โดย FT 802.1X ใช้กับ enterprise authentication"
  },
  {
    id: 35,
    type: "single",
    english: "Refer to the exhibit. Which command must be issued to enable a floating static default route on router A?",
    thai: "คำสั่งใดตั้ง floating static default route บน Router A?",
    choices: {
      A: "ip route 0.0.0.0 0.0.0.0 192.168.1.2 10",
      B: "ip route 0.0.0.0 0.0.0.0 192.168.2.1 10",
      C: "ip default-gateway 192.168.2.4",
      D: "ip route 0.0.0.0 0.0.0.0 192.168.1.2"
    },
    answer: ["A"],
    why: "ต้องตั้ง default route สำรองผ่าน next hop อีกเส้นและใส่ AD สูงกว่าทางหลัก"
  },
  {
    id: 36,
    type: "single",
    english: "In which way does generative AI aid network simulations?",
    thai: "Generative AI ช่วย network simulation อย่างไร?",
    choices: {
      A: "It creates synthetic network configurations.",
      B: "It produces a greenfield network design.",
      C: "It deploys network firmware updates.",
      D: "It computes optimal data storage solutions."
    },
    answer: ["A"],
    why: "Generative AI สร้างข้อมูล/config จำลองเพื่อใช้ทดสอบหรือจำลองสถานการณ์ได้"
  },
  {
    id: 37,
    type: "single",
    english: "Refer to the exhibit. How does router R1 forward packets destined to 10.0.4.10?",
    thai: "R1 ส่ง packet ไป 10.0.4.10 อย่างไร?",
    choices: {
      A: "via FastEthernet1/1",
      B: "via FastEthernet0/1",
      C: "via 10.0.4.2",
      D: "via 10.0.0.2"
    },
    answer: ["D"],
    why: "10.0.4.10 ไม่อยู่ใน 10.0.4.0/29 จึงใช้ default route ผ่าน 10.0.0.2"
  },
  {
    id: 38,
    type: "single",
    english: "How is AI used to identify issues within network traffic?",
    thai: "AI ใช้ตรวจปัญหาใน network traffic อย่างไร?",
    choices: {
      A: "It analyzes patterns for anomaly detection.",
      B: "It exclusively predicts device malfunctions.",
      C: "It enhances data packet delivery speeds.",
      D: "It simplifies traffic route mapping."
    },
    answer: ["A"],
    why: "AI หา pattern ผิดปกติใน traffic เพื่อแจ้ง anomaly หรือปัญหา"
  },
  {
    id: 39,
    type: "single",
    english: "What is the function of a controller in a software-defined network?",
    thai: "Controller ใน SDN มีหน้าที่อะไร?",
    choices: {
      A: "setting packet-handling policies",
      B: "fragmenting and reassembling packets",
      C: "forwarding packets",
      D: "multicast replication at the hardware level"
    },
    answer: ["A"],
    why: "SDN controller อยู่ control plane ใช้กำหนด policy/flow ให้ network devices"
  },
  {
    id: 40,
    type: "single",
    english: "Refer to the exhibit. Router R1 is being configured. Routers R2 and R3 are configured correctly. Which two commands must be configured on R1 for PC1 to communicate to all PCs on the 10.10.10.0/24 network?",
    thai: "คำสั่งสองคำสั่งใดบน R1 ทำให้ PC1 คุยกับทุก PC ใน 10.10.10.0/24 ได้?",
    choices: {
      A: "ip route 10.10.10.0 255.255.255.248 192.168.2.2\nip route 10.10.2.8 255.255.255.252 g0/1",
      B: "ip route 10.10.10.0 255.255.255.0 192.168.2.2\nip route 10.10.2.2 255.255.255.255 10.10.10.10",
      C: "ip route 10.10.10.0 255.255.255.0 192.168.2.3\nip route 10.10.10.8 255.255.255.252 g0/0",
      D: "ip route 10.10.10.0 255.255.255.0 192.168.2.3\nip route 10.10.10.10 255.255.255.255 192.168.2.2"
    },
    answer: ["D"],
    why: "ต้องมี route หลักไปทั้ง subnet และ host route เฉพาะไปปลายทางที่ต้องวิ่งอีก next hop"
  },
  {
    id: 41,
    type: "single",
    english: "Refer to the exhibit. Users will be using a preconfigured secret key and SSID and must have a secured key hashing algorithm configured. The AAA server must not be used for the user authentication method. Which action completes the task?",
    thai: "ถ้าใช้ secret key/SSID และไม่ใช้ AAA ต้องตั้งค่าอะไรให้ WLAN security สมบูรณ์?",
    choices: {
      A: "Configure PSK Format HEX with key string.",
      B: "Configure PSK-SHA2.",
      C: "Enable AutoConfig iPSK.",
      D: "Set CCMP128(AES)."
    },
    answer: ["A"],
    why: "เมื่อไม่ใช้ AAA จะใช้ pre-shared key แทน จึงต้องกำหนดรูปแบบ PSK และ key string ให้ถูกต้อง"
  },
  {
    id: 42,
    type: "single",
    english: "Which networking function occurs on the data plane?",
    thai: "ฟังก์ชันใดเกิดบน data plane?",
    choices: {
      A: "facilitates spanning-tree elections",
      B: "processing inbound SSH management traffic",
      C: "sending and receiving OSPF Hello packets",
      D: "forwarding remote client/server traffic"
    },
    answer: ["D"],
    why: "Data plane ทำหน้าที่ forward packet/frame จริง ส่วน control plane คำนวณเส้นทาง"
  },
  {
    id: 43,
    type: "single",
    english: "Refer to the exhibit. PC Y is communicating with another device at IP address 10.227.150.193. Which router does router Y use to route traffic?",
    thai: "Router Y ใช้ router ใดส่ง traffic ไป 10.227.150.193?",
    choices: {
      A: "router B",
      B: "router A",
      C: "router C",
      D: "router D"
    },
    answer: ["D"],
    why: "เลือก route ที่ match ปลายทางดีที่สุดตาม longest prefix จาก routing table"
  },
  {
    id: 44,
    type: "single",
    english: "Refer to the exhibit. Which functionalities will this SSID have while being used by wireless clients?",
    thai: "SSID นี้จะมีคุณสมบัติด้านความปลอดภัยอย่างไร?",
    choices: {
      A: "increases network security against offline dictionary attacks and discourages time-consuming brute force attacks",
      B: "decreases network security against offline dictionary attacks and encourages easy access to the network",
      C: "decreases network security against air sniffing attacks and discourages the use of complex passwords",
      D: "increases network security against man in the middle attacks and discourages denial of service attacks"
    },
    answer: ["A"],
    why: "WPA3/SAE ช่วยลดความเสี่ยง offline dictionary และ brute force attack"
  },
  {
    id: 45,
    type: "single",
    english: "Refer to the exhibit. Before the server is moved to production, the network engineer must verify the network stack configuration. Which set of parameters does the engineer check to ensure basic network connectivity?",
    thai: "ต้องตรวจค่าใดเพื่อยืนยัน basic network connectivity?",
    choices: {
      A: "physical address, DHCP server address, and default gateway address",
      B: "IP address, DNS server address, and default gateway address",
      C: "IP address, DHCP server address, and DNS server address",
      D: "IP address, subnet mask, and default gateway address"
    },
    answer: ["D"],
    why: "สามค่านี้จำเป็นต่อการสื่อสารใน subnet และออกไป network อื่น"
  },
  {
    id: 46,
    type: "single",
    english: "Refer to the exhibit. The routers R1-LAB and R2-LAB are configured with link-local addresses. What command must be applied to interface Gi0/0 on R1-LAB for an automated address self-assignment on the IPv6 network?",
    thai: "คำสั่งใดให้ R1-LAB Gi0/0 สร้าง IPv6 address อัตโนมัติ?",
    choices: {
      A: "ipv6 address 2001:db8:1:0FFA:0::/64",
      B: "ipv6 address 2001:db8:0:0FFA::/64 eui-64",
      C: "ipv6 address 2001:db8:0:0FFA::/64 anycast",
      D: "ipv6 address 2001:db8:0:0FFA::1/64"
    },
    answer: ["B"],
    why: "eui-64 ใช้สร้าง interface ID อัตโนมัติจากข้อมูลของ interface"
  },
  {
    id: 47,
    type: "single",
    english: "A network security team noticed that an increasing number of employees are becoming victims of phishing attacks. Which security program should be implemented to mitigate the problem?",
    thai: "security program ใดช่วยลด phishing?",
    choices: {
      A: "physical access control",
      B: "user awareness training",
      C: "software firewall enabled on all PCs",
      D: "email system patches"
    },
    answer: ["B"],
    why: "Phishing โจมตีพฤติกรรมผู้ใช้ จึงต้องฝึกให้รู้ทันและตรวจจับได้"
  },
  {
    id: 48,
    type: "single",
    english: "What is a characteristic of a Layer 2 switch?",
    thai: "คุณสมบัติของ Layer 2 switch คืออะไร?",
    choices: {
      A: "provides a single broadcast domain for all connected devices",
      B: "filters based on a transport layer protocol",
      C: "tracks the number of active TCP connections",
      D: "uses the data link layer for communications"
    },
    answer: ["D"],
    why: "Layer 2 switch ทำงานที่ Data Link layer และใช้ MAC address ในการ forward"
  },
  {
    id: 49,
    type: "single",
    english: "Which type of VPN connection is used when an employee accesses a secure server from a public Wi-Fi?",
    thai: "พนักงานต่อจาก public Wi-Fi เข้า secure server ใช้ VPN แบบใด?",
    choices: {
      A: "remote",
      B: "open",
      C: "router-to-router",
      D: "site-to-site"
    },
    answer: ["A"],
    why: "Remote-access VPN ใช้สำหรับผู้ใช้รายคนเชื่อมจากภายนอกเข้าระบบองค์กร"
  },
  {
    id: 50,
    type: "single",
    english: "What is the primary purpose of first hop redundancy protocols?",
    thai: "จุดประสงค์หลักของ FHRP คืออะไร?",
    choices: {
      A: "to ensure high availability of the network by providing a backup route on the CEF in case of a gateway failure",
      B: "to ensure high availability of the network by providing a secondary route on the RIB at the active gateway",
      C: "to ensure high availability of the network by providing a redundant path via ARP in case of a path failure",
      D: "to ensure high availability of the network by providing a transparent fail-over at the active gateway"
    },
    answer: ["D"],
    why: "FHRP ทำ virtual/default gateway สำรองเพื่อให้ failover โดยผู้ใช้แทบไม่รู้สึก"
  }
];

const exhibitImages = new Map(
  [1, 5, 6, 7, 11, 13, 14, 15, 16, 18, 19, 25, 27, 31, 32, 33, 34, 35, 37, 40, 41, 43, 44, 45, 46]
    .map((id) => [id, `assets/exhibits_clean/q${String(id).padStart(2, "0")}.png`])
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
