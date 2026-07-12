const questions = [
  {
    "id": 351,
    "type": "single",
    "english": "Refer to the exhibit. An engineer configures interface\nfa0/1 on SW1 and SW2 to pass traffic from two different VLANs. For\nsecurity reasons, company policy requires the native VLAN to be set to a\nnon-default value. Which configuration must be used?",
    "thai": "จากรูป ต้องตั้ง fa0/1 ของ SW1 และ SW2 ให้ส่ง VLAN 100 และ 105 และตั้ง\nnative VLAN เป็นค่าที่ไม่ใช่ค่าเริ่มต้น ต้องใช้ config ใด?",
    "choices": {
      "A": "Switch(config-if)# switchport mode access\nswitchport trunk encapsulation dot1q\nswitchport access vlan 100,105\nswitchport trunk native vlan 3",
      "B": "Switch(config-if)# switchport mode dynamic\nswitchport access vlan 100,105\nswitchport trunk native vlan 1",
      "C": "Switch(config-if)# switchport mode trunk\nswitchport trunk encapsulation isl\nswitchport trunk allowed vlan 100,105\nswitchport trunk native vlan 1",
      "D": "Switch(config-if)# switchport mode trunk\nswitchport trunk encapsulation dot1q\nswitchport trunk allowed vlan 100,105\nswitchport trunk native vlan 3"
    },
    "answer": [
      "D"
    ],
    "why": "ต้องเป็น trunk แบบ dot1q, allow VLAN 100/105 และตั้ง native VLAN เป็น 3\nซึ่งไม่ใช่ VLAN 1 ค่า default"
  },
  {
    "id": 352,
    "type": "single",
    "english": "Refer to the exhibit. User traffic originating within site\nB is failing to reach an application hosted on IP address 192.168.0.10,\nwhich is located within site",
    "thai": "จากรูป traffic จาก Site B ไป application ที่ 192.168.0.10 ใน Site A\nไม่ถึง ตาราง routing บอกปัญหาอะไร?",
    "choices": {
      "A": "The default gateway for site B is configured incorrectly.",
      "B": "The traffic to 192.168.0.10 requires a static route to be configured\nin router1",
      "C": "The lack of a default route prevents delivery of the traffic",
      "D": "The traffic is blocked by an implicit deny in an ACL on router2"
    },
    "answer": [
      "C"
    ],
    "why": "ในตาราง route ไม่มี default route จึงไม่มีทางส่ง traffic ไปเครือข่าย\n192.168.0.10 ที่อยู่นอกเส้นทางที่รู้จัก"
  },
  {
    "id": 353,
    "type": "single",
    "english": "How do UTP and STP cables compare?",
    "thai": "สาย UTP กับ STP ต่างกันอย่างไร?",
    "choices": {
      "A": "STP cables are shielded and protect against electromagnetic\ninterference and UTP lacks the same protection against electromagnetic\ninterference.",
      "B": "STP cables are cheaper to procure and easier to install and UTP\ncables are more expensive and harder to install.",
      "C": "UTP cables are less prone to crosstalk and interference and STP\ncables are more prone to crosstalk and interference.",
      "D": "UTP cables provide faster and more reliable data transfer rates and\nSTP cables are slower and less reliable."
    },
    "answer": [
      "A"
    ],
    "why": "STP มี shielding ช่วยลด EMI/crosstalk ส่วน UTP ไม่มีชั้นป้องกันแบบเดียวกัน"
  },
  {
    "id": 354,
    "type": "single",
    "english": "Which authentication method requires the user to provide a\nphysical attribute to authenticate successfully?",
    "thai": "วิธี authentication ใดต้องใช้คุณลักษณะทางกายภาพของผู้ใช้เพื่อยืนยันตัวตน?",
    "choices": {
      "A": "multifactor",
      "B": "certificate",
      "C": "password",
      "D": "biometric"
    },
    "answer": [
      "D"
    ],
    "why": "biometric ใช้สิ่งที่เป็นลักษณะทางกายภาพ เช่น fingerprint หรือ face\nจึงตรงกับโจทย์"
  },
  {
    "id": 355,
    "type": "single",
    "english": "Refer to the exhibit. An engineer was asked to update a\nwireless LAN controller configuration on a newly deployed SSID \"Office.\"\nHowever, the configuration was not well documented or commented. What\ncan the engineer determine about this configuration?",
    "thai": "จากรูป engineer ดู config SSID Office บน WLC ที่เอกสารไม่ชัด\nจะสรุปอะไรได้จาก config นี้?",
    "choices": {
      "A": "There is an extended delay that helps in minimizing the time it takes\nfor client devices to stay connected after roaming activity for Apple\nand Android devices.",
      "B": "There is a seamless transition mechanism used to expedite roaming for\ncompatible devices by authenticating them before potential roaming\noccurs.",
      "C": "There is an.additional protection level that helps secure the data\nframes exchanged between wireless clients and the access points for all\nwireless devices.",
      "D": "There is.an advanced secure algorithm put into the service to add an\nextra level of quality assurance for wireless delivery networks."
    },
    "answer": [
      "B"
    ],
    "why": "Fast Transition หรือ 802.11r ช่วยให้ client roam ได้เร็วขึ้นโดยเตรียม\nauthentication ไว้ก่อน"
  },
  {
    "id": 356,
    "type": "single",
    "english": "Which port type is used on a WLC using distribution system\nports, with heavy traffic expected, when maximum resilience is required?",
    "thai": "ถ้า WLC ใช้ distribution system ports, traffic หนัก\nและต้องการความทนทานสูงสุด ต้องใช้ port type ใด?",
    "choices": {
      "A": "LAG",
      "B": "PoE",
      "C": "QoS trust",
      "D": "trunk"
    },
    "answer": [
      "A"
    ],
    "why": "LAG รวมหลาย distribution ports เป็น link เดียว ช่วยรองรับ traffic\nสูงและเพิ่ม resiliency"
  },
  {
    "id": 357,
    "type": "single",
    "english": "What must be added to a Cisco 9800 WLC to ensure that\nsecure (HTTPS) web authentication takes place?",
    "thai": "ต้องเพิ่มอะไรใน Cisco 9800 WLC เพื่อให้ secure HTTPS web authentication\nทำงาน?",
    "choices": {
      "A": "CA certificate",
      "B": "CSR",
      "C": "system certificate",
      "D": "signed certificate"
    },
    "answer": [
      "D"
    ],
    "why": "HTTPS web authentication ต้องใช้ signed certificate เพื่อให้\nbrowser/client เชื่อถือการเชื่อมต่อ"
  },
  {
    "id": 358,
    "type": "single",
    "english": "Refer to the exhibit. Which action do the switches take on\nthe trunk llink?",
    "thai": "จากรูป switch ทั้งสองฝั่งตั้ง trunk native VLAN ไม่ตรงกัน switch\nจะทำอย่างไรกับ trunk link?",
    "choices": {
      "A": "The trunk does not form, and the ports go into an err-disabled\nstatus.",
      "B": "The trunk does not form, but VLAN 99 and VLAN 999 are allowed to\ntraverse the llink.",
      "C": "The trunk forms, but the mismatched native VLANs are merged into a\nsingle broadcast domain.",
      "D": "The trunk forms, but VLAN 99 and VLAN 999 are in a shutdown state."
    },
    "answer": [
      "C"
    ],
    "why": "native VLAN mismatch ยังทำให้ trunk form ได้ แต่ traffic untagged\nจะถูกผูกคนละ VLAN ทำให้ broadcast domain ปนกัน"
  },
  {
    "id": 359,
    "type": "single",
    "english": "Refer to the exhibit. Router R1 is running three different\nrouting protocols. Which route characteristic is used by the router to\nforward the packet that destination IP 172.16.32.1?",
    "thai": "จากรูป R1 ใช้หลาย routing protocols เมื่อต้องส่งไป 172.16.32.1 router\nใช้คุณสมบัติ route ใดตัดสินใจ?",
    "choices": {
      "A": "administrative distance",
      "B": "metric",
      "C": "longest prefix",
      "D": "cost"
    },
    "answer": [
      "C"
    ],
    "why": "router เลือก longest prefix match ก่อนค่า AD/metric เมื่อมีหลาย route ที่\nmatch destination"
  },
  {
    "id": 360,
    "type": "single",
    "english": "Which access layer threat-mitigation technique provides\nsecurity based on identity?",
    "thai": "เทคนิคใดใน access layer ช่วยลดภัยคุกคามโดยอิงตัวตนของผู้ใช้/อุปกรณ์?",
    "choices": {
      "A": "Dynamic ARP Inspection",
      "B": "using a non-default native VLAN",
      "C": "802.1x",
      "D": "DHCP snooping"
    },
    "answer": [
      "C"
    ],
    "why": "802.1X ยืนยันตัวตนก่อนให้เข้า network จึงเป็น identity-based access\ncontrol"
  },
  {
    "id": 361,
    "type": "single",
    "english": "Which plane is centralized by an SDN controller?",
    "thai": "SDN controller ทำให้ network plane ใดถูกรวมศูนย์?",
    "choices": {
      "A": "management-plane",
      "B": "data-plane.",
      "C": "control-plane",
      "D": "services-plane"
    },
    "answer": [
      "C"
    ],
    "why": "SDN controller รวมศูนย์ control plane เพื่อคำนวณ/สั่ง routing และ policy\nจากส่วนกลาง"
  },
  {
    "id": 362,
    "type": "single",
    "english": "Refer to the exhibit. Which prefix did router R1 learn from\ninternal EIGRP?",
    "thai": "จากรูป prefix ใดที่ R1 เรียนรู้มาจาก internal EIGRP?",
    "choices": {
      "A": "172.16.1.0/24",
      "B": "192.168.1.0/24",
      "C": "192.168.2.0/24",
      "D": "192.168.3.0/24"
    },
    "answer": [
      "C"
    ],
    "why": "internal EIGRP แสดงด้วย code D ใน routing table ส่วน EX คือ external\nEIGRP"
  },
  {
    "id": 363,
    "type": "single",
    "english": "What is a similarity between 1000BASE-LX and 1000BASE-T\nstandards?",
    "thai": "1000BASE-LX กับ 1000BASE-T มีความเหมือนกันเรื่องใด?",
    "choices": {
      "A": "Both use the same data-lllink header and trailer formats",
      "B": "Both cable types support RJ-45 connectors.",
      "C": "Both support up to 550 meters between nodes.",
      "D": "Both cable types support LR connectors."
    },
    "answer": [
      "A"
    ],
    "why": "ทั้งสองเป็น Ethernet standards จึงใช้ data-link header/trailer format\nเหมือนกัน แม้ media ต่างกัน"
  },
  {
    "id": 364,
    "type": "single",
    "english": "Which QoS traffic handling technique retains excess packets\nin a queue and reschedules these packets for later transmission when the\nconfigured maximum bandwidth has been surpassed?",
    "thai": "เทคนิค QoS ใดเก็บ packet ส่วนเกินไว้ใน queue แล้วส่งภายหลังเมื่อเกิน bandwidth\nที่กำหนด?",
    "choices": {
      "A": "traffic policing",
      "B": "traffic prioritization",
      "C": "traffic shaping",
      "D": "weighted random early detection"
    },
    "answer": [
      "C"
    ],
    "why": "traffic shaping จะ buffer/queue traffic ที่เกิน rate แล้วส่งภายหลัง ไม่\ndrop ทันทีแบบ policing"
  },
  {
    "id": 365,
    "type": "single",
    "english": "Refer to the exhibit. The EtherChannel is configured with a speed of 1000 and duplex as full on both ends of channel group 1. What is the next step to configure the channel on switch A to respond to but not initiate LACP communication?",
    "thai": "จากรูป EtherChannel ตั้ง speed/duplex แล้ว ต้องตั้ง Switch A อย่างไรให้ตอบรับ\nLACP แต่ไม่เริ่มส่ง LACP เอง?",
    "choices": {
      "A": "interface range gigabitethernet0/0/0-15\nchannel-group 1 mode on",
      "B": "interface range gigabitethernet0/0/0-15\nchannel-group 1 mode desirable",
      "C": "interface range gigabitethernet0/0/0-15\nchannel-group 1 mode auto",
      "D": "interface range gigabitethernet0/0/0-15\nchannel-group 1 mode passive"
    },
    "answer": [
      "D"
    ],
    "why": "LACP passive จะรอตอบรับ LACP จากอีกฝั่ง แต่ไม่ initiate เอง ตรงกับโจทย์ที่ให้\nrespond but not initiate"
  },
  {
    "id": 366,
    "type": "single",
    "english": "What is a functionality of the control plane in the\nnetwork?",
    "thai": "control plane ใน network ทำหน้าที่อะไร?",
    "choices": {
      "A": "It forwards traffic to the next hop.",
      "B": "It looks up an egress interface in the forwarding information base.",
      "C": "It exchanges topology information with other routers.",
      "D": "It provides CLI access to the network device."
    },
    "answer": [
      "C"
    ],
    "why": "control plane แลกเปลี่ยน topology/routing information\nเพื่อสร้างเส้นทางให้ data plane ใช้ส่ง packet"
  },
  {
    "id": 367,
    "type": "single",
    "english": "What is a characteristic of RSA?",
    "thai": "คุณสมบัติของ RSA คืออะไร?",
    "choices": {
      "A": "It requires both sides to have identical keys for encryption.",
      "B": "It is an asymmetric encryption algorithm.",
      "C": "It uses preshared keys for encryption:",
      "D": "It is asymmetric decryption algorithm."
    },
    "answer": [
      "B"
    ],
    "why": "RSA เป็น asymmetric encryption ใช้ public/private key ไม่ใช่ key\nเดียวกันทั้งสองฝั่ง"
  },
  {
    "id": 368,
    "type": "single",
    "english": "Refer to the exhibit. What is the subnet mask for route\n172.16.4.0?",
    "thai": "จากรูป route 172.16.4.0 ใช้ subnet mask อะไร?",
    "choices": {
      "A": "255.255.248.0",
      "B": "255.255.240.0",
      "C": "255.255.254.0",
      "D": "255.255.255.192"
    },
    "answer": [
      "A"
    ],
    "why": "172.16.4.0/21 แปลงเป็น subnet mask 255.255.248.0"
  },
  {
    "id": 369,
    "type": "single",
    "english": "Why would VRRP be implemented when configuring a new subnet\nin a multivendor environment?",
    "thai": "ทำไมถึงใช้ VRRP เมื่อสร้าง subnet ใหม่ในสภาพแวดล้อมหลาย vendor?",
    "choices": {
      "A": "to enable normal operations to continue after a member failure\nwithout requiring a change in a host ARP cache",
      "B": "when a gateway protocol is required that supports more than two Cisco\ndevices for redundancy",
      "C": "to ensure that the spanning-tree forwarding path to the gateway is\nloop-free",
      "D": "to interoperate normally with all vendors and provide additional\nsecurity features for Cisco devices"
    },
    "answer": [
      "A"
    ],
    "why": "VRRP เป็นมาตรฐานเปิด ใช้ทำ default gateway redundancy ข้าม vendor\nได้และไม่ต้องเปลี่ยน ARP cache เมื่อ failover"
  },
  {
    "id": 370,
    "type": "single",
    "english": "Which default condition must be considered when an\nencrypted mobility tunnel is used between two Cisco WLCs?",
    "thai": "เมื่อตั้ง encrypted mobility tunnel ระหว่าง Cisco WLC สองตัว ต้องคำนึงถึงค่า\ndefault ใด?",
    "choices": {
      "A": "The tunnel uses the IPsec protocol for encapsulation.",
      "B": "The tunnel.uses the EoIP protocol to transmit data traffic.",
      "C": "TCP port 443. and UDP 21 are used.",
      "D": "Control and data traffic encryption are enabled."
    },
    "answer": [
      "D"
    ],
    "why": "encrypted mobility tunnel ของ Cisco WLC เปิด encryption ทั้ง control\nและ data traffic ตามค่า default"
  },
  {
    "id": 371,
    "type": "single",
    "english": "What is the purpose of the service-set identifier?",
    "thai": "Service-set identifier หรือ SSID มีวัตถุประสงค์อะไร?",
    "choices": {
      "A": "It identifies the wireless network to which an application must\nconnect.",
      "B": "It identifies the wired network to which a user device is connected.",
      "C": "It identifies a wireless network for a mobile device to connect.",
      "D": "It identifies the wired network to which a network device is\nconnected."
    },
    "answer": [
      "C"
    ],
    "why": "SSID คือชื่อ wireless network ที่ mobile device ใช้เลือกเชื่อมต่อ"
  },
  {
    "id": 372,
    "type": "single",
    "english": "Which type of protocol is VRRP?",
    "thai": "VRRP เป็น protocol ประเภทใด?",
    "choices": {
      "A": "uses a destination IP address 224.0.0.102 for router-to-router\ncommunication",
      "B": "uses Cisco-proprietary First Hop Redundancy Protocol",
      "C": "allows two or- more routers to act as a.default gateway",
      "D": "uses dynamic IP address assignment"
    },
    "answer": [
      "C"
    ],
    "why": "VRRP เป็น First Hop Redundancy Protocol ให้ router หลายตัวทำหน้าที่\ndefault gateway ร่วมกัน"
  },
  {
    "id": 373,
    "type": "single",
    "english": "Which interface on the WLC is used exclusively as a DHCP\nrelay?",
    "thai": "interface ใดบน WLC ใช้เฉพาะเป็น DHCP relay?",
    "choices": {
      "A": "AP-manager",
      "B": "Distribution",
      "C": "Service",
      "D": "Virtual"
    },
    "answer": [
      "D"
    ],
    "why": "virtual interface ของ WLC ใช้กับงานภายใน เช่น DHCP relay/web auth\nไม่ใช่ interface ส่ง data ปกติ"
  },
  {
    "id": 374,
    "type": "multiple",
    "english": "A network architect planning a new Wi-Fi network must\ndecide between autonomous, cloud-based, and split MAC architectures.\nWhich two facts should the architect consider? (Choose two.)",
    "thai": "ถ้าจะเลือก Wi-Fi architecture ระหว่าง autonomous, cloud-based และ\nsplit MAC ต้องพิจารณาข้อเท็จจริงสองข้อใด?",
    "choices": {
      "A": "Cloud-based architectures uniquely use the CAPWAP protocol to\ncommunicate between access points and clients.",
      "B": "Lightweight access points are solely used by split MAC architectures.",
      "C": "Each of the three architectures must use WLCs to manage their access\npoints.",
      "D": "Autonomous architectures exclusively use tunneling protocols to\nmanage access points remotely.",
      "E": "All three architectures use access points to manage the wireless\ndevices connected to the wired infrastructure."
    },
    "answer": [
      "B",
      "E"
    ],
    "why": "split MAC ใช้ lightweight AP และทุก architecture ยังต้องมี AP เป็นจุดเชื่อม\nwireless device เข้าสู่ wired network"
  },
  {
    "id": 375,
    "type": "single",
    "english": "Why does an administrator choose to implement a remote\naccess IPsec VPN?",
    "thai": "ทำไมผู้ดูแลระบบจึงเลือกใช้ remote access IPsec VPN?",
    "choices": {
      "A": "to establish an encrypted tunnel between a remote user and a private\nnetwork over the internet",
      "B": "to allow access to an enterprise network using any internet-enabled\nlocation via a web browser using SSL",
      "C": "to use cryptography for authentication between a device and user over\na negotiated VPN gateway",
      "D": "to provide a secure llink between an HTTPS server, authentication\nsubsystem, and an end-user"
    },
    "answer": [
      "A"
    ],
    "why": "remote access IPsec VPN สร้าง encrypted tunnel จากผู้ใช้ระยะไกลกลับเข้า\nprivate network ผ่าน Internet"
  },
  {
    "id": 376,
    "type": "single",
    "english": "Which technology allows for logical Layer 3 separation on\nphysical network equipment?",
    "thai": "เทคโนโลยีใดทำให้แยก Layer 3 แบบ logical บนอุปกรณ์ physical เดียวกันได้?",
    "choices": {
      "A": "IPsec Transport Mode",
      "B": "Virtual Switch System",
      "C": "Virtual Route Forwarding",
      "D": "Time Division Multiplexer"
    },
    "answer": [
      "C"
    ],
    "why": "VRF แยก routing table เป็นหลายชุดบนอุปกรณ์เดียว ทำให้แยก Layer 3 แบบ\nlogical ได้"
  },
  {
    "id": 377,
    "type": "single",
    "english": "What differentiates the TCP and UDP protocols?",
    "thai": "TCP กับ UDP แตกต่างกันอย่างไร?",
    "choices": {
      "A": "TCP tracks segments being transmitted or received by assigning\nsegment numbers, and UDP adjusts data flow according to network\nconditions.",
      "B": "TCP establishes a connection with the device on the other end before\ntransferring, and UDP transfers without establishing a connection.",
      "C": "TCP immediately transmits data without waiting for a handshake, and\nUDP awaits a response from the receiver before sending additional data.",
      "D": "TCP sends data at a constant rate with error checking on upper\nprotocol layers, and UDP provides error-checking and sequencing."
    },
    "answer": [
      "B"
    ],
    "why": "TCP เป็น connection-oriented ต้อง handshake ก่อนส่งข้อมูล ส่วน UDP ส่งแบบ\nconnectionless"
  },
  {
    "id": 378,
    "type": "single",
    "english": "What is a reason to implement IPv4 private addressing?",
    "thai": "เหตุผลในการใช้ IPv4 private addressing คืออะไร?",
    "choices": {
      "A": "Comply with local law.",
      "B": "Reduce the size of the forwarding table on network routers",
      "C": "Reduce the risk of a network security breach.",
      "D": "Comply with PCI regulations."
    },
    "answer": [
      "C"
    ],
    "why": "private addressing ลดการ expose เครื่องภายในต่อ public Internet\nโดยตรง จึงช่วยลดความเสี่ยงด้าน security"
  },
  {
    "id": 379,
    "type": "single",
    "english": "What is a function of a northbound API in an SDN\nenvironment?",
    "thai": "northbound API ใน SDN ทำหน้าที่อะไร?",
    "choices": {
      "A": "It provides orchestration and network automation services",
      "B": "It upgrades software and restores files.",
      "C": "Itrelies on global provisioning and configuration.",
      "D": "It supports distributed processing for configuration."
    },
    "answer": [
      "A"
    ],
    "why": "northbound API ให้ application/orchestrator คุยกับ SDN controller\nเพื่อทำ automation และ provisioning"
  },
  {
    "id": 380,
    "type": "single",
    "english": "Which capability is unsupported by the service port on a\nCisco WLC?",
    "thai": "ความสามารถใดที่ service port บน Cisco WLC ไม่รองรับ?",
    "choices": {
      "A": "CDP",
      "B": "CAPWAP",
      "C": "RADIUS",
      "D": "TACACS+"
    },
    "answer": [
      "B"
    ],
    "why": "service port ใช้ management/out-of-band ได้ แต่ไม่รองรับ CAPWAP\ndata/control tunnel ของ AP"
  },
  {
    "id": 381,
    "type": "single",
    "english": "What does a switch search for in the CAM table when\nforwarding a frame?",
    "thai": "เมื่อ switch forward frame จะค้นหาอะไรใน CAM table?",
    "choices": {
      "A": "source MAC address and source port",
      "B": "source MAC address and aging time",
      "C": "destination MAC address and flush time",
      "D": "destination MAC address and destination port"
    },
    "answer": [
      "D"
    ],
    "why": "switch ใช้ destination MAC เพื่อค้นหา output port ใน CAM table แล้ว\nforward frame"
  },
  {
    "id": 382,
    "type": "multiple",
    "english": "Refer to the exhibit. The New York router is configured\nwith static routes pointing to the Atlanta and Washington sites. Which\ntwo tasks must be performed so that the Serial0/0/0 interfaces on the\nAtlanta and Washington routers can reach one another? (Choose two.)",
    "thai": "จากรูป router New York มี static routes ไป Atlanta และ Washington\nต้องทำสองอย่างใดให้ Serial0/0/0 ของ Atlanta และ Washington reach กันได้?",
    "choices": {
      "A": "Configure the ipv6 route 2023::/126 2012::1 command on the Atlanta\nrouter",
      "B": "Configure the ipv6 route 2012::/126 2023::2 command on the Washington\nrouter",
      "C": "Configure the ipv6 route 2023::/126 2012::2 command on the Atlanta\nrouter.",
      "D": "Configure the ipv6 route 2012::/126 2023::1 command on the Washington\nrouter.",
      "E": "Configure the ipv6 route 2012::/126 s0/0/0 command on the Atlanta\nrouter."
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "แต่ละ site ต้องมี static IPv6 route ไป subnet serial ของอีกฝั่งผ่าน\nnext-hop บน New York ให้ถูกด้าน"
  },
  {
    "id": 383,
    "type": "single",
    "english": "Refer to the exhibit. A packet is being sent across router\nR1 to host 172.16.3.14. To which destination does the router send the\npacket?",
    "thai": "จากรูป packet จาก R1 ไป host 172.16.3.14 จะถูกส่งไป destination ใด?",
    "choices": {
      "A": "207.165.200.254 via Serial0/0/1",
      "B": "207.165.200.246 via Serial0/1/0",
      "C": "207.165.200.250 via Serial0/0/0",
      "D": "207.165.200.254 via Serial0/0/0"
    },
    "answer": [
      "A"
    ],
    "why": "172.16.3.14 match กับ route 172.16.3.0/28 ยาวกว่า /24 จึงเลือก\nnext-hop 207.165.200.254 ผ่าน Serial0/0/1"
  },
  {
    "id": 384,
    "type": "single",
    "english": "What configuration management mechanism uses TCP port 22 by\ndefault when communicating with managed nodes?",
    "thai": "กลไก configuration management ใดใช้ TCP port 22 เป็นค่าเริ่มต้นเมื่อติดต่อ\nmanaged nodes?",
    "choices": {
      "A": "Chef",
      "B": "Ansible",
      "C": "Python",
      "D": "Puppet"
    },
    "answer": [
      "B"
    ],
    "why": "Ansible ใช้ SSH เป็นหลักในการติดต่อ managed nodes และ SSH ใช้ TCP port\n22"
  },
  {
    "id": 385,
    "type": "multiple",
    "english": "Which two transport layer protocols carry syslog messages?\n(Choose two.)",
    "thai": "transport layer protocols สองตัวใดใช้ส่ง syslog messages?",
    "choices": {
      "A": "ARP",
      "B": "RTP",
      "C": "IP",
      "D": "UDP",
      "E": "TCP"
    },
    "answer": [
      "D",
      "E"
    ],
    "why": "syslog สามารถส่งผ่าน UDP แบบดั้งเดิมหรือ TCP เพื่อความน่าเชื่อถือมากขึ้น"
  },
  {
    "id": 386,
    "type": "single",
    "english": "What is a characteristic of cloud-based network topology?",
    "thai": "ลักษณะของ cloud-based network topology คืออะไร?",
    "choices": {
      "A": "services are provided by a public, private, or hybrid deployment",
      "B": "onsite network services are provided with physical Layer 2 and Layer\n3 components.",
      "C": "wireless connections provide the sole access method to services",
      "D": "physical workstations are configured to share resources"
    },
    "answer": [
      "A"
    ],
    "why": "cloud-based topology ให้บริการผ่าน public, private หรือ hybrid cloud\ndeployment"
  },
  {
    "id": 387,
    "type": "single",
    "english": "Refer to the exhibit. The administrator must configure a\nfloating static default route that points to 2001:db8:1234:2::1 and\nreplaces the current default route only if it fails: Which command must\nthe engineer configure on the CPE?",
    "thai": "จากรูป ต้องตั้ง floating static IPv6 default route ไป\n2001:db8:1234:2::1 ให้ใช้แทน route เดิมเฉพาะเมื่อ route เดิมล่ม ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "ipv6 route::/0 2001:db8:1234:2::1 2",
      "B": "ipv6 route::/0 2001:db8:1234:2::1 3",
      "C": "ipv6 route::/0 2001:db8:1234:2::1 1",
      "D": "ipv6 route::/128 2001:db8:1234:2::1 3"
    },
    "answer": [
      "B"
    ],
    "why": "ต้องใช้ default route ::/0 ที่มี AD สูงกว่า route เดิม [2/0] ดังนั้น AD 3\nจะเป็น floating backup"
  },
  {
    "id": 388,
    "type": "single",
    "english": "What is the role of disaggregation in controller-based\nnetworking?",
    "thai": "disaggregation ใน controller-based networking มีบทบาทอะไร?",
    "choices": {
      "A": "It enables a network topology to quickly adjust from a ring network\nto a star network.",
      "B": "It summarizes the routes between the core and distribution layers of\nthe network topology.",
      "C": "It divides the control-plane and data-plane functions.",
      "D": "It streamlines traffic handling by assigning individual devices to\nperform either Layer 2 or Layer 3 functions."
    },
    "answer": [
      "C"
    ],
    "why": "disaggregation แยก control plane ออกจาก data plane\nซึ่งเป็นแนวคิดหลักของ controller-based networking"
  },
  {
    "id": 389,
    "type": "single",
    "english": "Which type of encryption does WPA use for data protection?",
    "thai": "WPA ใช้ encryption แบบใดสำหรับปกป้องข้อมูล?",
    "choices": {
      "A": "PEAP",
      "B": "AES",
      "C": "TKIP",
      "D": "EAP"
    },
    "answer": [
      "C"
    ],
    "why": "WPA รุ่นเดิมใช้ TKIP สำหรับ data protection ก่อนที่ WPA2 จะใช้ AES/CCMP"
  },
  {
    "id": 390,
    "type": "single",
    "english": "Refer to the exhibit. After applying this configuration to\nrouter R1, a network engineer is verifying the implementation. If all\nllinks are operating normally, and the engineer sends a series of\npackets from PC1 to PC3, how are the packets routed?",
    "thai": "จากรูป เมื่อตั้ง config บน R1 แล้ว ถ้าทุก link ปกติ packet จาก PC1 ไป PC3\nจะถูก route อย่างไร?",
    "choices": {
      "A": "They are distributed sent round robin to interfaces S0/0/0 and S0/0/1",
      "B": "They are routed to 172.16.20.2.",
      "C": "They are routed to 192.168.100.2.",
      "D": "They are routed to 10.0.0.2"
    },
    "answer": [
      "B"
    ],
    "why": "มี static default route สองเส้น แต่เส้นผ่าน 172.16.20.2 มี AD ต่ำกว่า\nจึงถูกใช้เมื่อ link ปกติ"
  },
  {
    "id": 391,
    "type": "single",
    "english": "Refer to the exhibit. An engineer must configure a floating\nstatic route on an external EIGRP network. The destination subnet is the\n/29 on the LAN interface of R86. Which command must be executed on R14?",
    "thai": "จากรูป ต้องตั้ง floating static route ไป subnet /29 บน LAN ของ R86\nต้องใช้คำสั่งใดบน R14?",
    "choices": {
      "A": "ip route 10.80.65.0 255.255.248.0 10.73.65.66 1",
      "B": "ip route 10.80.65.0 255.255.255.248 10.73.65.66 171",
      "C": "ip route 10.80.65.0 255.255.255.240 fa0/1 89.",
      "D": "ip route 10.73.65.66 0.0.0.224 10.80.65.0 255"
    },
    "answer": [
      "B"
    ],
    "why": "external EIGRP มี AD 170 ดังนั้น floating static ต้องใช้ AD สูงกว่า เช่น\n171 และ subnet /29 คือ mask 255.255.255.248"
  },
  {
    "id": 392,
    "type": "multiple",
    "english": "Which two tasks support the physical access control element\nof a security program? (Choose two.)",
    "thai": "งานสองอย่างใดสนับสนุน physical access control ใน security program?",
    "choices": {
      "A": "Disperse information about how to protect the organization's\nconfidential data.",
      "B": "Run a workshop on corporate security policies.",
      "C": "Deploy a video surveillance system.",
      "D": "Develop slideshows about new security regulations.",
      "E": "Implement badge access to critical locations."
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "video surveillance และ badge access\nเป็นการควบคุมการเข้าถึงทางกายภาพโดยตรง"
  },
  {
    "id": 393,
    "type": "single",
    "english": "Which interface is used by an administrator to access the\nWLC GUI to update configuration settings?",
    "thai": "administrator ใช้ interface ใดเพื่อเข้า WLC GUI ไปแก้ configuration?",
    "choices": {
      "A": "dynamic",
      "B": "management",
      "C": "virtual",
      "D": "service"
    },
    "answer": [
      "B"
    ],
    "why": "management interface คือ interface ที่ใช้บริหาร WLC และเข้า GUI เพื่อแก้\nconfiguration"
  },
  {
    "id": 394,
    "type": "multiple",
    "english": "Under which two circumstances is VRRP appropriate for a\nrouted network? (Choose two.)",
    "thai": "สถานการณ์สองข้อใดเหมาะกับการใช้ VRRP ใน routed network?",
    "choices": {
      "A": "when Ethernet-interface redundancy is required",
      "B": "when gateway load-balancing is required",
      "C": "when the network uses only Cisco network devices",
      "D": "when the network uses a mix of Cisco and third-party network devices",
      "E": "when the network design requires virtual gateways between two routers"
    },
    "answer": [
      "D",
      "E"
    ],
    "why": "VRRP เหมาะกับ mixed-vendor และ virtual gateway redundancy ระหว่าง\nrouter สองตัวขึ้นไป"
  },
  {
    "id": 395,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must update the\nWPA2 configuration of a WLAN to support non-802.11ac clients. What is\nthe next step in the configuration process?",
    "thai": "จากรูป ต้องปรับ WPA2 WLAN ให้รองรับ client ที่ไม่ใช่ 802.11ac\nขั้นตอนถัดไปคืออะไร?",
    "choices": {
      "A": "Disable AES",
      "B": "Enable CCMP256",
      "C": "Disable GCMP256",
      "D": "Enable GCMP128"
    },
    "answer": [
      "C"
    ],
    "why": "client ที่ไม่รองรับ 802.11ac อาจไม่รองรับ GCMP256 จึงต้องปิด GCMP256\nเพื่อให้เข้ากันได้"
  },
  {
    "id": 396,
    "type": "single",
    "english": "How does HSRP provide first hop redundancy?",
    "thai": "HSRP ให้ first hop redundancy ได้อย่างไร?",
    "choices": {
      "A": "It forwards multiple packets to the same destination over different\nrouted lllinks in the data path.",
      "B": "It uses a shared virtual MAC and a virtual IP address to a group of\nrouters that serve as the default gateway for hosts on a LAN",
      "C": "Itload-balances traffic by assigning the same metric value to more\nthan one route to the same destination inthe IP routing table.",
      "D": "It load-balances Layer 2 traffic along the path by flooding traffic\nout all interfaces configured with the same VLAN."
    },
    "answer": [
      "B"
    ],
    "why": "HSRP ใช้ virtual IP และ virtual MAC ร่วมกันให้กลุ่ม router ทำหน้าที่\ndefault gateway สำรองแทนกันได้"
  },
  {
    "id": 397,
    "type": "single",
    "english": "Which syslog severity level is considered the most severe\nand results in the system being considered unusable?",
    "thai": "syslog severity level ใดรุนแรงที่สุดและหมายถึงระบบใช้งานไม่ได้?",
    "choices": {
      "A": "Critical",
      "B": "Error",
      "C": "Alert",
      "D": "Emergency"
    },
    "answer": [
      "D"
    ],
    "why": "Emergency คือ severity 0 รุนแรงที่สุด หมายถึงระบบ unusable"
  },
  {
    "id": 398,
    "type": "single",
    "english": "What is the default port-security behavior on a trunk\nllink?",
    "thai": "ค่าเริ่มต้นของ port-security บน trunk link เป็นอย่างไร?",
    "choices": {
      "A": "It disables the native VLAN configuration as soon as port security is\nenabled.",
      "B": "It places the port in the err-disabled state if it learns more than\none MAC address.",
      "C": "It causes a network loop when a violation occurs.",
      "D": "It places the port in the err-disabled state after 10 MAC addresses\nare statically configured."
    },
    "answer": [
      "B"
    ],
    "why": "ค่า default ของ port security บน trunk จำกัด MAC ได้หนึ่ง address\nถ้าเกินจะ violation และ err-disable"
  },
  {
    "id": 399,
    "type": "single",
    "english": "Which mechanism is used to ensure that a new key exchange\ntakes place with every session within IPsec?",
    "thai": "กลไกใดทำให้ IPsec มีการแลก key ใหม่ในทุก session?",
    "choices": {
      "A": "PFS",
      "B": "SHA",
      "C": "3DES",
      "D": "AES"
    },
    "answer": [
      "A"
    ],
    "why": "PFS บังคับให้มี key exchange ใหม่ต่อ session ทำให้ key เดิมไม่กระทบ session\nอื่น"
  },
  {
    "id": 400,
    "type": "single",
    "english": "Which feature is mandatory when configuring a new SSID for\na wireless network running WPA3-Personal mode?",
    "thai": "เมื่อสร้าง SSID ใหม่สำหรับ WPA3-Personal ต้องเปิด feature ใดเป็นข้อบังคับ?",
    "choices": {
      "A": "Enhanced Open",
      "B": "Fast Transition",
      "C": "Protected Management Frame",
      "D": "Opportunistic Wireless Encryption"
    },
    "answer": [
      "C"
    ],
    "why": "WPA3-Personal บังคับใช้ Protected Management Frames เพื่อป้องกัน\nmanagement frame attack"
  }
];

const exhibitImages = new Map(
  [351, 352, 355, 358, 359, 362, 365, 368, 382, 383, 387, 390, 391, 395]
    .map((id) => [id, `assets/exhibits_clean_set8/q${String(id).padStart(3, "0")}.png`])
);
exhibitImages.set(390, "assets/exhibits_clean_set8/q390.png?v=20260705-crop");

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
