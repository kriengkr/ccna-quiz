const questions = [
  {
    "id": 401,
    "type": "single",
    "english": "Which SDN plane forwards user-generated traffic?",
    "thai": "SDN plane ใดทำหน้าที่ forward traffic ที่ผู้ใช้สร้างขึ้น?",
    "choices": {
      "A": "control plane",
      "B": "data plane.",
      "C": "policy plane",
      "D": "management plane"
    },
    "answer": [
      "B"
    ],
    "why": "data plane ทำหน้าที่ส่งต่อ user traffic จริง ส่วน control plane\nใช้ตัดสินใจเส้นทาง"
  },
  {
    "id": 402,
    "type": "single",
    "english": "What software defined architecture plane assists network\ndevices with making packet-forwarding decisions by providing Layer 2\nreachability and Layer 3 routing information?",
    "thai": "plane ใดใน software-defined architecture ช่วยอุปกรณ์ตัดสินใจส่ง packet\nโดยให้ข้อมูล Layer 2 และ Layer 3?",
    "choices": {
      "A": "management plane",
      "B": "control plane",
      "C": "policy plane,",
      "D": "data plane"
    },
    "answer": [
      "B"
    ],
    "why": "control plane ให้ข้อมูล reachability และ routing เพื่อช่วยอุปกรณ์ตัดสินใจ\nforwarding"
  },
  {
    "id": 403,
    "type": "single",
    "english": "Which role does a hypervisor provide for each virtual\nmachine in server virtualization?",
    "thai": "hypervisor มีบทบาทอะไรให้กับ virtual machine แต่ละตัวใน server\nvirtualization?",
    "choices": {
      "A": "software-as-a-service",
      "B": "services as.a hardware controller",
      "C": "infrastructure-as-a-service",
      "D": "control and distribution of physical resources"
    },
    "answer": [
      "D"
    ],
    "why": "hypervisor จัดสรรและควบคุม physical resources ให้แต่ละ VM ใช้งานได้"
  },
  {
    "id": 404,
    "type": "single",
    "english": "Refer to the exhibit. An engineer is asked to insert the\nnew VLAN into the existing trunk without modifying anything previously\nconfigured. Which command accomplishes this task?",
    "thai": "จากรูป ต้องเพิ่ม VLAN ใหม่เข้า trunk เดิมโดยไม่แก้สิ่งที่ตั้งไว้ก่อนหน้า ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "switchport trunk allowed vlan 104",
      "B": "switchport trunk allowed vlan add 104",
      "C": "switchport trunk allowed vlan 100-104",
      "D": "switchport trunk allowed vlan all"
    },
    "answer": [
      "B"
    ],
    "why": "คำสั่ง allowed vlan add จะเพิ่ม VLAN ใหม่เข้า trunk โดยไม่ลบรายการ VLAN\nเดิม"
  },
  {
    "id": 405,
    "type": "single",
    "english": "What is the recommended switch load-balancing mode for\nCisco WLCs?",
    "thai": "โหมด load-balancing บน switch ที่แนะนำสำหรับ Cisco WLC คือแบบใด?",
    "choices": {
      "A": "source-destination IP address",
      "B": "destination MAC address",
      "C": "source-destination MAC address",
      "D": "destination IP address"
    },
    "answer": [
      "A"
    ],
    "why": "Cisco แนะนำ source-destination IP load balancing สำหรับ WLC\nเพื่อกระจาย traffic ได้เหมาะกว่า"
  },
  {
    "id": 406,
    "type": "single",
    "english": "Refer to the exhibit. What is the administrative distance\nfor the advertised prefix that includes the host IP address\n192.168.20.1?",
    "thai": "จากรูป ค่า administrative distance ของ prefix ที่รวม host 192.168.20.1\nคือเท่าไร?",
    "choices": {
      "A": "192.168.10.2",
      "B": "0",
      "C": "1",
      "D": "24"
    },
    "answer": [
      "C"
    ],
    "why": "route ไป 192.168.20.0/24 เป็น static route รูปแบบ [1/0] ดังนั้น AD คือ 1"
  },
  {
    "id": 407,
    "type": "single",
    "english": "Refer to the exhibit. A packet that is sourced from\n172.16.3.254 is destined for the IP address of GigabitEthernet0/0/0.\nWhat is the subnet mask of the destination route?",
    "thai": "จากรูป packet จาก 172.16.3.254 ไปยัง IP ของ Gi0/0/0 ใช้ subnet mask\nของ route ปลายทางอะไร?",
    "choices": {
      "A": "0.0.0.0",
      "B": "255.255.254.0",
      "C": "255.255.255.0",
      "D": "255.255.255.255"
    },
    "answer": [
      "C"
    ],
    "why": "ปลายทางเป็น interface Gi0/0/0 ในเครือข่าย 10.10.10.0/24 จึงใช้ mask\n255.255.255.0"
  },
  {
    "id": 408,
    "type": "single",
    "english": "Refer to the exhibit. Which entry is the longest prefix\nmatch for host IP address 192.168.10.5?",
    "thai": "จากรูป entry ใดเป็น longest prefix match สำหรับ host 192.168.10.5?",
    "choices": {
      "A": "3",
      "B": "2",
      "C": "4",
      "D": "1"
    },
    "answer": [
      "B"
    ],
    "why": "entry 2 มี prefix ยาวที่สุดที่ยังครอบคลุม 192.168.10.5 จึงชนะตาม longest\nprefix match"
  },
  {
    "id": 409,
    "type": "single",
    "english": "What is a functionality of HSRP?",
    "thai": "หน้าที่หนึ่งของ HSRP คืออะไร?",
    "choices": {
      "A": "It provides router redundancy and route reconvergence when a router\nfails.",
      "B": "It enlists gratuitous ARP to update a client's ARP. cache when the\nactive router switches over.",
      "C": "It uses virtual MAC addressing to provide gateway redundancy on a\nLAN.",
      "D": "It requires active and standby routes to provide failover in the case\nof a router failure:"
    },
    "answer": [
      "C"
    ],
    "why": "HSRP ใช้ virtual MAC/IP เพื่อให้ default gateway มี redundancy บน LAN"
  },
  {
    "id": 410,
    "type": "single",
    "english": "An email user has been lured into clicking a llink in an\nemail sent by their company's security organization. The webpage that\nopens reports that it was safe, but the llink could have contained\nmalicious code. Which type of security program is in place?",
    "thai": "ผู้ใช้ถูกหลอกให้กดลิงก์ทดสอบจากทีม security แล้วหน้าเว็บแจ้งว่าปลอดภัย เป็น\nsecurity program แบบใด?",
    "choices": {
      "A": "user awareness",
      "B": "social engineering attack",
      "C": "physical access control",
      "D": "brute force attack"
    },
    "answer": [
      "A"
    ],
    "why": "นี่คือ user awareness training แบบ phishing simulation\nเพื่อสอนให้ผู้ใช้รู้เท่าทันลิงก์เสี่ยง"
  },
  {
    "id": 411,
    "type": "multiple",
    "english": "What are the two main capabilities of tunnel mode in IPsec\nsite-to-site VPNs? (Choose two.)",
    "thai": "ความสามารถหลักสองอย่างของ tunnel mode ใน IPsec site-to-site VPN\nคืออะไร?",
    "choices": {
      "A": "It encrypts the complete IP packet with the data field.",
      "B": "It secures only the data field in the packet.",
      "C": "It transmits with the original packet header visible.",
      "D": "It authenticates the data field in original packet.",
      "E": "It inserts a new IPsec header with new IP address."
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "IPsec tunnel mode ห่อ packet เดิมทั้งก้อนและเพิ่ม IPsec/new IP header\nสำหรับส่งระหว่าง site"
  },
  {
    "id": 412,
    "type": "single",
    "english": "In Software defined architectures, which plane is\ndistributed and responsible for traffic forwarding?",
    "thai": "ใน Software-defined architecture plane ใดกระจายอยู่ตามอุปกรณ์และรับผิดชอบ\ntraffic forwarding?",
    "choices": {
      "A": "control plane",
      "B": "management plane",
      "C": "policy plane",
      "D": "data plane"
    },
    "answer": [
      "D"
    ],
    "why": "data plane อยู่บนอุปกรณ์และทำหน้าที่ forward traffic จริง"
  },
  {
    "id": 413,
    "type": "single",
    "english": "Which protocol does a REST API use to communicate?",
    "thai": "REST API ใช้ protocol ใดในการสื่อสาร?",
    "choices": {
      "A": "SSH",
      "B": "SNMP",
      "C": "HTTP",
      "D": "STP"
    },
    "answer": [
      "C"
    ],
    "why": "REST API ใช้ HTTP methods เช่น GET, POST, PATCH, DELETE ในการสื่อสาร"
  },
  {
    "id": 414,
    "type": "single",
    "english": "Refer to the exhibit. After configuring a new static route\non the CPE, the engineer entered commands to verify the configuration.\nWhen does this route enter the routing table?",
    "thai": "จากรูป หลังตั้ง static route บน CPE route นี้จะเข้า routing table เมื่อใด?",
    "choices": {
      "A": "when the default route learned over external BGP becomes invalid",
      "B": "when a route to 203.0.113.1 is learned via BGP",
      "C": "when the default route learned over external BGP changes its next hop",
      "D": "when 203.0.113.1 is no longer reachable as a next hop"
    },
    "answer": [
      "A"
    ],
    "why": "floating static route จะถูกใช้เมื่อ default route ที่เรียนจาก external\nBGP ไม่ valid"
  },
  {
    "id": 415,
    "type": "multiple",
    "english": "Which two actions are performed by the Weighted Random\nEarly Detection mechanism? (Choose two.)",
    "thai": "Weighted Random Early Detection ทำ action สองอย่างใด?",
    "choices": {
      "A": "It can identify different flows with a high level of granularity.",
      "B": "It supports protocol discovery.",
      "C": "It drops lower-priority packets before it drops higher-priority\npackets.",
      "D": "It guarantees the delivery of high-priority packets.",
      "E": "It can mitigate congestion by preventing the queue from filling up."
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "WRED ช่วยเลี่ยง congestion โดยเริ่ม drop packet priority ต่ำก่อนและกัน\nqueue เต็ม"
  },
  {
    "id": 416,
    "type": "single",
    "english": "Which technology can prevent client devices from\narbitrarily connecting to the network without state remediation?",
    "thai": "เทคโนโลยีใดป้องกัน client เชื่อมต่อ network เองโดยไม่มี state remediation?",
    "choices": {
      "A": "IP Source Guard",
      "B": "802.11n",
      "C": "802.1x",
      "D": "MAC Authentication Bypass"
    },
    "answer": [
      "C"
    ],
    "why": "802.1X ควบคุมการเข้าถึง network ก่อนอนุญาตให้ client ใช้งาน"
  },
  {
    "id": 417,
    "type": "single",
    "english": "Refer to the exhibit. The network administrator must\nprevent the Cat9K-2 IP address from being visible in LLDP without\ndisabling the protocol. Which action must be taken to complete the task?",
    "thai": "จากรูป ต้องซ่อน IP management ของ Cat9K-2 ใน LLDP โดยไม่ปิด LLDP\nต้องทำอย่างไร?",
    "choices": {
      "A": "Configure the no lldp transmit command on interface G1/0/21 on\nCat9K-1.",
      "B": "Configure the no lldp receive command on interface G1/0/21 on\nCat9K-1.",
      "C": "Configure the no lldp tlv-select management-address command globally\non Cat9K-2.",
      "D": "Configure the no lldp mac-phy-cfg command globally on Cat9K-2."
    },
    "answer": [
      "C"
    ],
    "why": "lldp tlv-select management-address ใช้ควบคุมการส่ง management address\nTLV โดยไม่ต้องปิด LLDP ทั้งหมด"
  },
  {
    "id": 418,
    "type": "single",
    "english": "Which level of severity must be set to get informational\nsyslogs?",
    "thai": "ต้องตั้ง severity level ใดเพื่อให้ได้ informational syslogs?",
    "choices": {
      "A": "Notice",
      "B": "Critical",
      "C": "Alert",
      "D": "Debug"
    },
    "answer": [
      "D"
    ],
    "why": "ตั้งระดับ Debug จะรวม message ที่ severity ต่ำกว่า/ละเอียดกว่า เช่น\ninformational ด้วย"
  },
  {
    "id": 419,
    "type": "single",
    "english": "Which security program element involves installing badge\nreaders on data-center doors to allow workers to enter and exit based on\ntheir job roles?",
    "thai": "การติด badge reader ที่ประตู data center ตาม job role เป็น security\nprogram element ใด?",
    "choices": {
      "A": "multifactor authentication",
      "B": "physical access control",
      "C": "biometrics",
      "D": "role-based access control"
    },
    "answer": [
      "B"
    ],
    "why": "badge reader เป็น physical access control เพราะควบคุมการเข้าออกพื้นที่จริง"
  },
  {
    "id": 420,
    "type": "single",
    "english": "Refer to the exhibit. An engineer has started to configure\nreplacement switch SW1. The entry for PC2 is missing. Which change must\nbe applied to SW1 so that PC1 and PC2 communicate normally?",
    "thai": "จากรูป PC2 ไม่ปรากฏในตาราง ต้องแก้ config ใดบน SW1 ให้ PC1 และ PC2\nสื่อสารได้ปกติ?",
    "choices": {
      "A": "SW1(config)# interface fa0/1\nno switchport access vlan 2\nswitchport access vlan 3\nswitchport trunk allowed vlan 2",
      "B": "SW1(config)# interface fa0/2\nno switchport access vlan 2\nno switchport trunk allowed vlan 3\nswitchport trunk allowed vlan 2",
      "C": "SW1(config)# interface fa0/1\nno switchport access vlan 2\nswitchport trunk native vlan 2\nswitchport trunk allowed vlan 3",
      "D": "SW1(config)# interface fa0/2\nno switchport mode trunk\nno switchport trunk allowed vlan 3\nswitchport mode access"
    },
    "answer": [
      "D"
    ],
    "why": "พอร์ต fa0/2 ควรเป็น access port ปกติใน VLAN 2 จึงต้องเอา trunk config\nออก"
  },
  {
    "id": 421,
    "type": "single",
    "english": "Refer to the exhibit. Packets received by the router from BGP enter via a serial interface at 209.165.201.1. Each route is present within the routing table. Which interface is used to forward traffic with a destination IP of 10.1.1.19?",
    "thai": "จากรูป route หลายเส้นมีอยู่ในตาราง traffic ไป 10.1.1.19 จะออก interface ใด?",
    "choices": {
      "A": "F0/3",
      "B": "F0/4",
      "C": "F0/0",
      "D": "F0/1"
    },
    "answer": [
      "C"
    ],
    "why": "10.1.1.19 ตรงกับ route 10.1.1.16/28 ซึ่ง specific ที่สุดใน routing table จึงออก F0/0"
  },
  {
    "id": 422,
    "type": "single",
    "english": "Refer to the exhibit. Which next-hop IP address has the\nleast desirable metric when sourced from R1?",
    "thai": "จากรูป next-hop IP ใดมี metric ที่ least desirable เมื่อมาจาก R1?",
    "choices": {
      "A": "10.10.10.3",
      "B": "10.10.10.2",
      "C": "10.10.10.4",
      "D": "10.10.10.5"
    },
    "answer": [
      "A"
    ],
    "why": "ใน OSPF metric สูงกว่าถือว่า least desirable ดังนั้น next-hop 10.10.10.3\nมี metric แย่สุด"
  },
  {
    "id": 423,
    "type": "single",
    "english": "An engineer is configuring data and voice services to pass\nthrough the same port. The designated switch interface fastethernet0/1\nmust transmit packets using the same priority for data when they are\nreceived from the access port of the IP phone. Which configuration must\nbe used?",
    "thai": "ต้องใช้ config ใดให้ข้อมูลและเสียงผ่านพอร์ตเดียวกัน โดยส่ง data priority\nตามที่รับจาก access port ของ IP phone?",
    "choices": {
      "A": "interface fastethernet0/1\nswitchport priority extend cos 7",
      "B": "interface fastethernet0/1\nswitchport voice vlan untagged",
      "C": "interface fastethernet0/1\nswitchport voice vlan dot1p",
      "D": "interface fastethernet0/1\nswitchport priority extend trust"
    },
    "answer": [
      "A"
    ],
    "why": "คำตอบตามต้นฉบับใช้ switchport priority extend cos 7 เพื่อกำหนด priority\nของ traffic data จากฝั่ง phone access port"
  },
  {
    "id": 424,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must configure\nrouter R1 with a host route to the server. Which command must the\nengineer configure?",
    "thai": "จากรูป ต้องตั้ง host route บน R1 ไป server ด้วยคำสั่งใด?",
    "choices": {
      "A": "R1(config)# ip route 10.10.10.0 255.255.255.0 192.168.0.2",
      "B": "R1(config)# ip route 10.10.10.10 255.255.255.255 192.168.0.2",
      "C": "R1(config)# ip route 192.168.0.2 255.255.255.255 10.10.10.10",
      "D": "R1(config)# ip route 0.0.0.0 0.0.0.0 192.168.0.2"
    },
    "answer": [
      "B"
    ],
    "why": "host route ต้องใช้ /32 หรือ 255.255.255.255 ไปยัง IP server แล้วชี้\nnext-hop ไป R2"
  },
  {
    "id": 425,
    "type": "single",
    "english": "Refer to the exhibit. A multivendor network exists and the\ncompany is implementing VoIP over the network for the first time. Which\nconfiguration is needed to implement the neighbor discovery protocol on\nthe interface and allow it to remain off for the remaining interfaces?",
    "thai": "จากรูป เครือข่ายหลาย vendor ต้องใช้ VoIP และเปิด neighbor discovery เฉพาะ\ninterface นี้ ต้องใช้ config ใด?",
    "choices": {
      "A": "SW1(config)# lldp run\nSW1(config)# interface gigabitethernet1/0/1\nSW1(config)# lldp enable",
      "B": "SW1(config)# no cdp enable\nSW1(config)# interface gigabitethernet1/0/1\nSW1(config)# cdp run",
      "C": "SW1(config)# lldp enable\nSW1(config)# interface gigabitethernet1/0/1\nSW1(config)# lldp run",
      "D": "SW1(config)# no cdp run\nSW1(config)# interface gigabitethernet1/0/1\nSW1(config)# lldp transmit\nSW1(config)# lldp receive"
    },
    "answer": [
      "D"
    ],
    "why": "ใน multivendor ควรใช้ LLDP บน interface ที่ต้องการ และปิด CDP ที่เป็น\nCisco proprietary"
  },
  {
    "id": 426,
    "type": "single",
    "english": "Refer to the exhibit. How must router A be configured so that it only sends Cisco Discovery Protocol information to router C?",
    "thai": "จากรูป Router A ต้องตั้งอย่างไรให้ส่ง CDP information เฉพาะไป Router C?",
    "choices": {
      "A": "#config t\nRouterA(config)# no cdp run\nRouterA(config)# interface gi0/0/1\nRouterA(config)# cdp enable",
      "B": "#config t\nRouterA(config)# RouterA\n(config)# cdp run\nRouterA(config)# interface gi0/0/0\nRouterA(config)# cdp enable",
      "C": "#config t\nRouterA(config)# cdp run\nRouterA(config)# interface gi0/0/1\nRouterA(config)# cdp enable",
      "D": "#config t\nRouterA(config)# cdp run\nRouterA(config)# interface gi0/0/0\nRouterA(config)# no cdp enable"
    },
    "answer": [
      "D"
    ],
    "why": "เปิด CDP global แล้วปิด CDP บน interface ที่ไม่ต้องการส่ง\nทำให้เหลือส่งเฉพาะไป Router C"
  },
  {
    "id": 427,
    "type": "single",
    "english": "What must be considered when using HSRP and authentication\ntogether?",
    "thai": "เมื่อตั้ง HSRP ร่วมกับ authentication ต้องพิจารณาอะไร?",
    "choices": {
      "A": "Aninterface is permitted to have more than one key/group combination.",
      "B": "The process runs between the client and the gateway.",
      "C": "MDS is the only method available.",
      "D": "MDS is required when configuring active/active mode."
    },
    "answer": [
      "A"
    ],
    "why": "HSRP authentication อนุญาตให้ interface มี key/group combination\nได้มากกว่าหนึ่งชุด"
  },
  {
    "id": 428,
    "type": "single",
    "english": "Which architecture is best for small offices with minimal\nwireless needs and no central management?",
    "thai": "architecture ใดเหมาะกับสำนักงานเล็กที่ต้องการ wireless น้อยและไม่มี central\nmanagement?",
    "choices": {
      "A": "cloud-based AP",
      "B": "split MAC",
      "C": "autonomous AP",
      "D": "mesh network"
    },
    "answer": [
      "C"
    ],
    "why": "autonomous AP เหมาะกับสำนักงานเล็กเพราะไม่ต้องมี controller/central\nmanagement"
  },
  {
    "id": 429,
    "type": "single",
    "english": "Refer to the exhibit. What is identified in this JSON data?",
    "thai": "จากรูป JSON data นี้ระบุอะไร?",
    "choices": {
      "A": "string with three keys, each with one value",
      "B": "number object with four values",
      "C": "array with one key and two values",
      "D": "object with two keys, each with one value"
    },
    "answer": [
      "D"
    ],
    "why": "JSON ที่แสดงเป็น object มี key สองตัว แต่ละ key มี value ของตัวเอง"
  },
  {
    "id": 430,
    "type": "single",
    "english": "Refer to the exhibit. VoIP is being implemented in the\nnetwork using VLAN ID 73 and named VoIP. Each user needs a Cisco IP\nphone at their desk. Cisco Discovery Protocol is enabled globally. Which\ncommand sequence completes the configuration?",
    "thai": "จากรูป ต้องตั้ง VLAN 73 ชื่อ VoIP ให้ Cisco IP phone บนพอร์ตที่เป็น access\nport ต้องใช้คำสั่งชุดใด?",
    "choices": {
      "A": "vlan 73\nname VoIP\ne0/0\nswitchport trunk allowed vlan 72,73\nswitchport voice vlan 73",
      "B": "vlan 73\nname VoIP\ne0/0\nswitchport voice vlan 73",
      "C": "vlan 73\nname VoIP\ne0/0\nswitchport voice vlan dot1p",
      "D": "vlan 73\nname VoIP\ne0/0\nswitchport mode trunk\nchannel-group 73 mode active"
    },
    "answer": [
      "B"
    ],
    "why": "ต้องสร้าง VLAN 73 และตั้ง switchport voice vlan 73 บน access port\nสำหรับ Cisco IP phone"
  },
  {
    "id": 431,
    "type": "single",
    "english": "Refer to the exhibit. Which settings must be verified on\nworkstation 1 to establish IP connectivity to server 1 using the\nserver's fully qualified domain name?",
    "thai": "จากรูป workstation 1 ต้องตรวจค่าใดเพื่อเชื่อมต่อ server 1 ด้วย FQDN ได้?",
    "choices": {
      "A": "IP address: 10.0.71.16\nSubnet mask: 255.255.256.0\nDefault gateway: 10.0.71.0\nDHCP server: 10.0.63.8",
      "B": "IP address: 10.0.63.80\nSubnet mask: 255.255.255.0\nDefault gateway: 10.0.71.1\nDNS server: 10.0.63.5",
      "C": "IP address: 10.0.71.16\nSubnet mask: 255.255.255.224\nDefault gateway: 10.0.71.1\nDNS server: 10.0.63.5",
      "D": "IP address: 10.0.63.80\nSubnet mask: 255.255.255.224\nDefault gateway: 10.0.71.0\nDHCP server: 10.0.63.8"
    },
    "answer": [
      "C"
    ],
    "why": "workstation ต้องอยู่ VLAN 71 ใช้ /27, gateway เป็น 10.0.71.1 และ DNS\nชี้ไป 10.0.63.5 เพื่อ resolve FQDN"
  },
  {
    "id": 432,
    "type": "single",
    "english": "What does the HTTP PATCH method perform in REST-based APIs?",
    "thai": "HTTP PATCH method ใน REST API ทำอะไร?",
    "choices": {
      "A": "It creates a new response request.",
      "B": "It replaces a resource.",
      "C": "It performs a license update.",
      "D": "It partially modifies the values of a resource."
    },
    "answer": [
      "D"
    ],
    "why": "PATCH ใช้แก้ไข resource บางส่วน ไม่ได้ replace ทั้ง resource แบบ PUT"
  },
  {
    "id": 433,
    "type": "multiple",
    "english": "In which two ways does a password manager reduce the chance\nof a hacker stealing a user's password? (Choose two.)",
    "thai": "password manager ลดโอกาสที่ hacker จะขโมย password ได้สองวิธีใด?",
    "choices": {
      "A": "It uses an internal firewall to protect the password repository from\nunauthorized access.",
      "B": "It automatically provides a second authentication factor that is\nunknown to the original user.",
      "C": "It encourages users to create stronger passwords.",
      "D": "It stores the password repository on the local workstation with\nbuilt-in antivirus and anti-malware functionality.",
      "E": "It protects against keystroke logging on a compromised device or web\nsite."
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "password manager ช่วยให้สร้าง password แข็งแรงและลดความเสี่ยง\nkeylogging/การพิมพ์ password บนเว็บเสี่ยง"
  },
  {
    "id": 434,
    "type": "single",
    "english": "Which interface enables communication between a program on\nthe controller and a program on the networking device?",
    "thai": "interface ใดทำให้โปรแกรมบน controller สื่อสารกับโปรแกรมบน networking\ndevice?",
    "choices": {
      "A": "software virtual interface",
      "B": "southbound interface",
      "C": "northbound interface",
      "D": "tunnel Interface"
    },
    "answer": [
      "B"
    ],
    "why": "southbound interface เชื่อม controller ลงไปยัง networking device"
  },
  {
    "id": 435,
    "type": "single",
    "english": "Which wireless security protocol relies on Perfect Forward\nSecrecy?",
    "thai": "wireless security protocol ใดอาศัย Perfect Forward Secrecy?",
    "choices": {
      "A": "WEP",
      "B": "WPA3",
      "C": "WPA",
      "D": "WPA2"
    },
    "answer": [
      "B"
    ],
    "why": "WPA3 ใช้ SAE ซึ่งให้ Perfect Forward Secrecy ดีกว่า PSK แบบเดิม"
  },
  {
    "id": 436,
    "type": "single",
    "english": "Refer to the exhibit. Load-balanced traffic is coming in\nfrom the WAN destined to a host at 172.16.1.190. Which next-hop is used\nby the router to forward the request?",
    "thai": "จากรูป traffic แบบ load-balanced จาก WAN ไป host 172.16.1.190 จะใช้\nnext-hop ใด?",
    "choices": {
      "A": "192.168.7.40",
      "B": "192.168.7.4",
      "C": "192.168.7.7",
      "D": "192.168.7.35"
    },
    "answer": [
      "D"
    ],
    "why": "172.16.1.190 match กับ prefix ที่ specific ที่สุดผ่าน next-hop\n192.168.7.35"
  },
  {
    "id": 437,
    "type": "single",
    "english": "A router received three destination prefixes: 10.0.0.0/8, 10.0.0.0/16, and 10.0.0.0/24. When the show ip route command is executed, which output does it return?",
    "thai": "router ได้รับ prefix 10.0.0.0/8, /16 และ /24 เมื่อ show ip route\nจะแสดงผลแบบใด?",
    "choices": {
      "A": "Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/16 [110/5] via 192.168.2.1, 0:01:00, Ethernet1\nO E2 10.0.0.0/24 [110/5] via 192.168.3.1, 0:01:00, Ethernet2",
      "B": "Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/8 [110/5] via 192.168.1.1, 0:01:00, Ethernet0",
      "C": "Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/24 [110/5] via 192.168.3.1, 0:01:00, Ethernet2",
      "D": "Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/8 [110/5] via 192.168.1.1, 0:01:00, Ethernet0\nO E2 10.0.0.0/16 [110/5] via 192.168.2.1, 0:01:00, Ethernet1\nO E2 10.0.0.0/24 [110/5] via 192.168.3.1, 0:01:00, Ethernet2"
    },
    "answer": [
      "D"
    ],
    "why": "routing table เก็บทุก prefix ที่ได้รับ ไม่ได้แสดงเฉพาะ longest prefix\nที่สุดเท่านั้น"
  },
  {
    "id": 438,
    "type": "multiple",
    "english": "Which two actions are taken as the result of traffic\npolicing? (Choose two.)",
    "thai": "traffic policing ทำ action สองอย่างใด?",
    "choices": {
      "A": "dropping",
      "B": "remarking",
      "C": "bursting",
      "D": "fragmentation",
      "E": "buffering"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "policing จัดการ traffic เกิน rate โดย drop หรือ remark packet"
  },
  {
    "id": 439,
    "type": "single",
    "english": "Refer to the exhibit. According to the output, which\nparameter set is validated using the routing table of R7?",
    "thai": "จาก output parameter set ใดถูกยืนยันได้จาก routing table ของ R7?",
    "choices": {
      "A": "R7 is missing a gateway of last resort.\nR7 is receiving routes that were redistributed in EIGRP.\nR7 will forward traffic destined to 10.90.8.0/24",
      "B": "R7 is missing a gateway of last resort.\nR7 is receiving routes that were redistributed from BGP.\nR7 will forward traffic destined to 10.90.8.0/24.",
      "C": "RT has a gateway of last resort available.\nR7 is receiving routes that were redistributed in EIGRP.\nR7 will drop traffic destined to 10.90.8.0/24.",
      "D": "R7 has a gateway of last resort available.\nR7 is receiving routes that were redistributed from BGP\nR7 will drop traffic destined to 10.90.8.0/24"
    },
    "answer": [
      "A"
    ],
    "why": "ตารางแสดงว่าไม่มี gateway of last resort, มี route redistributed ใน\nEIGRP และยังมีทางไป 10.90.8.0/24"
  },
  {
    "id": 440,
    "type": "single",
    "english": "Refer to the exhibit. The image server and client A\ntransfer a high volume of data. An engineer is configuring a dedicated\ncircuit between R1 and R2. Which commands force only traffic between the\nimage server and client A to use the new circuit?",
    "thai": "จากรูป ต้องบังคับเฉพาะ traffic ระหว่าง image server กับ client A ให้ใช้\ncircuit ใหม่ ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "R1(config)# ip route 10.10.13.10 255.255.255.255 10.10.10.6\nR2(config)# ip route 192.168.0.100 255.255.255.255 10.10.10.5",
      "B": "R1(config)# ip route 10.10.13.10 255.255.255.255 10.10.10.2\nR2(config)# ip route 192.168.0.100 255.255.255.255 10.10.10.1",
      "C": "R1(config)# ip route 10.10.13.10 255.255.255.128 10.10.10.6\nR2(config)# ip route 192.168.0.100 255.255.255.0 10.10.10.5",
      "D": "R1(config)# ip route 10.10.13.10 255.255.255.252 10.10.10.6\nR2(config)# ip route 192.168.0.100 255.255.255.252 10.10.10.5"
    },
    "answer": [
      "A"
    ],
    "why": "ต้องใช้ host route /32 ทั้งสองฝั่ง เพื่อบังคับเฉพาะคู่ image server กับ client\nA ผ่าน circuit ใหม่"
  },
  {
    "id": 441,
    "type": "multiple",
    "english": "What are two capabilities provided by VRRP within a LAN\nnetwork? (Choose two.)",
    "thai": "VRRP ให้ความสามารถสองอย่างใดใน LAN?",
    "choices": {
      "A": "granular QoS",
      "B": "dynamic routing updates",
      "C": "load sharing",
      "D": "bandwidth optimization",
      "E": "redundancy"
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "VRRP ให้ redundancy ของ default gateway และรองรับ load sharing\nบางรูปแบบ"
  },
  {
    "id": 442,
    "type": "single",
    "english": "What is the function of a northbound API?",
    "thai": "northbound API ทำหน้าที่อะไร?",
    "choices": {
      "A": "It supports distributed processing for configuration.",
      "B": "It upgrades software and restores files",
      "C": "It provides a path between an SDN controller and network\napplications.",
      "D": "It relies on global provisioning and configuration."
    },
    "answer": [
      "C"
    ],
    "why": "northbound API เป็นทางให้ SDN controller สื่อสารกับ network\napplications"
  },
  {
    "id": 443,
    "type": "single",
    "english": "Which HTTP verb generates a 200 (OK) response when a\nREST-based API call is successful?",
    "thai": "HTTP verb ใดให้ 200 OK เมื่อ REST API call สำเร็จ?",
    "choices": {
      "A": "PATCH",
      "B": "POST",
      "C": "DELETE",
      "D": "GET"
    },
    "answer": [
      "D"
    ],
    "why": "GET ที่สำเร็จโดยทั่วไปคืนค่า HTTP 200 OK"
  },
  {
    "id": 444,
    "type": "single",
    "english": "What is another title for the 802.11 primary name\nassociated with a WLAN?",
    "thai": "ชื่อหลักของ WLAN ในมาตรฐาน 802.11 เรียกอีกอย่างว่าอะไร?",
    "choices": {
      "A": "PCN",
      "B": "RSSI",
      "C": "SSID",
      "D": "Wi-Fi"
    },
    "answer": [
      "C"
    ],
    "why": "SSID คือชื่อหลักของ WLAN ตาม 802.11"
  },
  {
    "id": 445,
    "type": "single",
    "english": "What is a characteristic of a Layer 2 switch?",
    "thai": "คุณสมบัติของ Layer 2 switch คืออะไร?",
    "choices": {
      "A": "maintains stateful transaction information",
      "B": "tracks the number of active TCP connections",
      "C": "filters based on a transport layer protocol",
      "D": "supports segmentation using tagging protocols"
    },
    "answer": [
      "D"
    ],
    "why": "Layer 2 switch แยก segment/VLAN ด้วย tagging protocols เช่น 802.1Q"
  },
  {
    "id": 446,
    "type": "single",
    "english": "How do generative AI models support network design testing?",
    "thai": "generative AI model ช่วยทดสอบ network design อย่างไร?",
    "choices": {
      "A": "They compute optimal data storage solutions.",
      "B": "They create synthetic network configurations.",
      "C": "They manage user access control lists.",
      "D": "They deploy network firmware updates."
    },
    "answer": [
      "B"
    ],
    "why": "generative AI สามารถสร้าง synthetic network configurations\nเพื่อใช้ทดสอบ design ได้"
  },
  {
    "id": 447,
    "type": "single",
    "english": "Refer to the exhibit. An engineer is bringing up a new\ncircuit to the MPLS provider on the Gi0/1 interface of Router1. The new\ncircuit uses eBGP and learns the route to VLAN 25 from the BGP path.\nWhat is the expected behavior for traffic flow for route 10.10.13.0/25?",
    "thai": "จากรูป เมื่อ circuit ใหม่ใช้ eBGP และเรียน route VLAN 25 จาก BGP traffic\nไป 10.10.13.0/25 จะเป็นอย่างไร?",
    "choices": {
      "A": "Traffic to 10.10.13.0/25 is asymmetrical.",
      "B": "Traffic to 10.10.13.0/25 is load balanced out of multiple interfaces.",
      "C": "Route 10.10.13.0/25 is updated in the routing table as being learned\nfrom interface Gi0/1.",
      "D": "Route 10.10.13.0/25 learned via the Gi0/0 interface remains in the\nrouting table."
    },
    "answer": [
      "C"
    ],
    "why": "eBGP มี AD 20 ต่ำกว่า OSPF 110 จึงทำให้ route เดียวกันถูกเลือกผ่าน Gi0/1"
  },
  {
    "id": 448,
    "type": "single",
    "english": "How do servers connect to the network in a virtual\nenvironment?",
    "thai": "server เชื่อมต่อ network อย่างไรใน virtual environment?",
    "choices": {
      "A": "a virtual switch that lllinks to an access point that is physically\nconnected to the network",
      "B": "wireless to an access point that is physically connected to the\nnetwork",
      "C": "a cable connected to a physical switch on the network",
      "D": "a software switch on a hypervisor that is physically connected to the\nnetwork"
    },
    "answer": [
      "D"
    ],
    "why": "VM/server เสมือนต่อ network ผ่าน virtual/software switch บน\nhypervisor ที่ผูกกับ physical NIC"
  },
  {
    "id": 449,
    "type": "single",
    "english": "Refer to the exhibit. What is the result if Gig1/11\nreceives an STP BPDU?",
    "thai": "จากรูป ถ้า Gig1/11 ได้รับ STP BPDU จะเกิดอะไรขึ้น?",
    "choices": {
      "A": "The port goes into error-disable state.",
      "B": "The port transitions to the root port.",
      "C": "The port immediately transitions to STP forwarding.",
      "D": "The port transitions to STP blocking."
    },
    "answer": [
      "A"
    ],
    "why": "BPDU Guard บน PortFast access port จะทำให้พอร์ตเข้า error-disabled\nเมื่อได้รับ BPDU"
  },
  {
    "id": 450,
    "type": "single",
    "english": "Refer to the exhibit. Which network prefix was learned via\nEIGRP?",
    "thai": "จากรูป network prefix ใดเรียนรู้ผ่าน EIGRP?",
    "choices": {
      "A": "192.168.2.0/24",
      "B": "172.16.0.0/16",
      "C": "192.168.1.0/24",
      "D": "207.165.200.0/24"
    },
    "answer": [
      "A"
    ],
    "why": "ใน routing table prefix 192.168.2.0/24 มี code D ซึ่งหมายถึงเรียนรู้ผ่าน\nEIGRP"
  }
];

const exhibitImages = new Map(
  [404, 406, 407, 408, 414, 417, 420, 421, 422, 424, 425, 426, 429, 430, 431, 436, 439, 440, 447, 449, 450]
    .map((id) => [id, `assets/exhibits_clean_set9/q${String(id).padStart(3, "0")}.png`])
);
exhibitImages.set(404, "assets/exhibits_clean_set9/q404.png?v=20260705-crop");
exhibitImages.set(421, "assets/exhibits_clean_set9/q421.png?v=20260705-crop");
exhibitImages.set(426, "assets/exhibits_clean_set9/q426.png?v=20260705-crop");
exhibitImages.set(429, "assets/exhibits_clean_set9/q429.png?v=20260705-crop");
exhibitImages.set(431, "assets/exhibits_clean_set9/q431.png?v=20260705-crop");
exhibitImages.set(440, "assets/exhibits_clean_set9/q440.png?v=20260705-crop");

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
