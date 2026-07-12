const questions = [
  {
    "id": 201,
    "type": "single",
    "english": "What is an enhancement implemented in WPA3?",
    "thai": "WPA3 มีการปรับปรุงด้านใดเพิ่มขึ้นจากมาตรฐานเดิม?",
    "choices": {
      "A": "defends against deauthentication and disassociation attacks",
      "B": "employs PKI and RADIUS to identify access points",
      "C": "uses TKIP and per-packet keying",
      "D": "applies 802.1x authentication and AES-128 encryption"
    },
    "answer": [
      "A"
    ],
    "why": "WPA3 เพิ่มการป้องกัน deauthentication/disassociation attacks ทำให้\nwireless ปลอดภัยขึ้น"
  },
  {
    "id": 202,
    "type": "single",
    "english": "Which DSCP per-hop forwarding behavior is divided into\nsubclasses based on drop probability?",
    "thai": "DSCP per-hop forwarding behavior แบบใดถูกแบ่งย่อยตามโอกาสที่ packet จะถูก\ndrop?",
    "choices": {
      "A": "default",
      "B": "assured",
      "C": "expedited",
      "D": "class-selector"
    },
    "answer": [
      "B"
    ],
    "why": "Assured Forwarding แบ่งเป็น subclass ตาม drop precedence\nจึงเกี่ยวกับโอกาสถูก drop"
  },
  {
    "id": 203,
    "type": "single",
    "english": "Refer to the exhibit. A packet sourced from 10.10.10.1 is\ndestined for 172.16.3.254. What is the subnet mask of the destination\nroute?",
    "thai": "จากรูป packet จาก 10.10.10.1 ไป 172.16.3.254 ต้องใช้ subnet mask ของ route\nปลายทางค่าใด?",
    "choices": {
      "A": "255.255.255.255",
      "B": "255.255.255.0",
      "C": "0.0.0.0",
      "D": "255.255.254.0"
    },
    "answer": [
      "D"
    ],
    "why": "ต้องดู route ที่ match ปลายทาง 172.16.3.254 ใน routing table แล้วตอบ\nsubnet mask ของ route นั้น"
  },
  {
    "id": 204,
    "type": "single",
    "english": "Which benefit does network automation provide for IT\nadministrators?",
    "thai": "Network automation ช่วยผู้ดูแลระบบ IT ในเรื่องใด?",
    "choices": {
      "A": "It reduces network-management overhead by avoiding the need for\nnetwork segmentation.",
      "B": "It provides a set of tools that simplify endpoint virtualization.",
      "C": "It defines a framework for user authentication, authorization, and\naccounting on the network.",
      "D": "it simplifies network management by generating a logical view of the\nnetwork."
    },
    "answer": [
      "D"
    ],
    "why": "Automation ช่วยลดงาน manual และทำให้การจัดการ network เป็นมาตรฐานมากขึ้น"
  },
  {
    "id": 205,
    "type": "single",
    "english": "What is the purpose of the logging facility?",
    "thai": "logging facility มีไว้เพื่ออะไร?",
    "choices": {
      "A": "It represents the timestamp of the syslog event.",
      "B": "It defines the severity of the syslog event.",
      "C": "It represents the source that generated the syslog event.",
      "D": "It contains the text message that describes the syslog event."
    },
    "answer": [
      "C"
    ],
    "why": "facility ใช้ระบุแหล่งที่มาหรือหมวดของ syslog message"
  },
  {
    "id": 206,
    "type": "single",
    "english": "An organization developed new security policies and decided\nto print the policies and distribute them to all personnel so that\nemployees review and apply the policies. Which element of a security\nprogram is the organization implementing?",
    "thai": "องค์กรพิมพ์และแจกนโยบายความปลอดภัยให้พนักงานอ่านและนำไปใช้ กำลังทำองค์ประกอบใดของ\nsecurity program?",
    "choices": {
      "A": "user training",
      "B": "asset identification",
      "C": "vulnerability control",
      "D": "physical access control"
    },
    "answer": [
      "A"
    ],
    "why": "การแจกนโยบายให้พนักงานอ่านและปฏิบัติเป็น security awareness/training และ\npolicy communication"
  },
  {
    "id": 207,
    "type": "single",
    "english": "Which type of wired port is required when an AP offers one\nunique SSID, passes client data and management traffic, and is in\nautonomous mode",
    "thai": "ถ้า AP แบบ autonomous มี SSID เดียว และส่งทั้ง client data กับ management\ntraffic ต้องใช้ wired port แบบใด?",
    "choices": {
      "A": "trunk",
      "B": "access",
      "C": "default",
      "D": "LAG"
    },
    "answer": [
      "A"
    ],
    "why": "AP autonomous ที่ส่งหลาย traffic ผ่านสายเดียวต้องใช้ trunk เพื่อพา\nVLAN/management traffic"
  },
  {
    "id": 208,
    "type": "single",
    "english": "Refer to the exhibit. What must be configured to enable WPA2\nwith AES encryption and fast roaming with a preshared key length of 64\ncharacters?",
    "thai": "จากรูป ต้องตั้งค่าอะไรเพื่อเปิด WPA2 แบบ AES encryption และ fast roaming โดยใช้\npreshared key ยาว 64 ตัว?",
    "choices": {
      "A": "Enable CCMP256 encryption, PSK format HEX, and enable fast transition\nwith FT PSK management.",
      "B": "Enable AES encryption, PSK format ASCIl, and enable fast transition\nwith FT 802. 1x key management.",
      "C": "Enable GCMP256 encryption, PSK format HEX, and enable fast transition\nwith CCKM key management.",
      "D": "Enable TKIP encryption, PSK format ASCII, and enable fast transition\nwith FT PSK management."
    },
    "answer": [
      "A"
    ],
    "why": "key ยาว 64 ตัวต้องใช้ PSK format HEX และ fast roaming ใช้ FT PSK พร้อม\nAES/CCMP"
  },
  {
    "id": 209,
    "type": "single",
    "english": "Refer to the exhibit. The route for 10.227.150.160/27 has been\nvery unstable. The same route has four backups to routers A, B, C, and D\nvia the respective methods. The routing protocol defaults for router Y\nhave not been changed. When the current route for 10.227.150.160/27\nbecomes unavailable, which router will router Y use to route traffic to\n10.227.150.160/27?",
    "thai": "ถ้าเส้นทางหลักไป 10.227.150.160/27 ใช้งานไม่ได้ Router Y จะเลือก backup router\nตัวไหน?",
    "choices": {
      "A": "router B",
      "B": "router D",
      "C": "router C",
      "D": "router A"
    },
    "answer": [
      "A"
    ],
    "why": "ถ้า route หลักล่ม Router Y จะเลือก backup route ที่มี Administrative\nDistance (AD) ต่ำที่สุดก่อน"
  },
  {
    "id": 210,
    "type": "single",
    "english": "Refer to the exhibit. After a recent internal security audit,\nthe network administrator decided to block all P2P-capable devices from\nthe selected SSID. Which configuration setting must the administrator\napply?",
    "thai": "จากรูป ถ้าผู้ดูแลต้องบล็อกอุปกรณ์ที่รองรับ P2P ใน SSID ที่เลือก ต้องตั้งค่าใด?",
    "choices": {
      "A": "Set the P2P Block Action to Drop.",
      "B": "Set the Wi-Fi Direct Client Policy to Not-Allow.",
      "C": "Set the MFP\nClient Protection to Required.",
      "D": "Select a correctly configured Layer 2 ACL."
    },
    "answer": [
      "A"
    ],
    "why": "การ block P2P-capable devices ทำผ่าน policy/profiling ของ WLAN/SSID\nตามรูป"
  },
  {
    "id": 211,
    "type": "single",
    "english": "Refer to the exhibit. What is the metric associated with the route used to forward a packet received by the router destined for the IP address 172.20.0.222?",
    "thai": "จากรูป route ที่ router ใช้ส่ง packet ไป 172.20.0.222 มี metric เท่าไร?",
    "choices": {
      "A": "101",
      "B": "20",
      "C": "110",
      "D": "100"
    },
    "answer": [
      "D"
    ],
    "why": "metric ต้องอ่านจาก route ที่ถูกเลือกสำหรับปลายทางนั้น ไม่ใช่ค่า AD"
  },
  {
    "id": 212,
    "type": "single",
    "english": "Refer to the exhibit. What is the correct next hop for router\nR1 to reach IP addresses 192.168.2.86 and 10.20.1.50?",
    "thai": "จากรูป R1 ต้องใช้ next hop ใดเพื่อไปถึง 192.168.2.86 และ 10.20.1.50?",
    "choices": {
      "A": "172.16.1.1",
      "B": "172.16.1.3",
      "C": "172.16.1.2",
      "D": "172.16.1.4"
    },
    "answer": [
      "B"
    ],
    "why": "เลือก next hop ที่ route table ใช้ไปยังทั้งสองปลายทางตาม longest prefix\nmatch"
  },
  {
    "id": 213,
    "type": "single",
    "english": "Refer to the exhibit. Which next hop is used to route packets\nto the application server at 152.168.32.85?",
    "thai": "จากรูป packet ที่ไป application server 152.168.32.85 จะใช้ next hop ใด?",
    "choices": {
      "A": "10.10.1.2",
      "B": "10.10.3.2",
      "C": "10.10.4.2",
      "D": "10.10.2.2"
    },
    "answer": [
      "D"
    ],
    "why": "next hop ถูกเลือกจาก prefix ที่ match กับปลายทาง 152.168.32.85 มากที่สุด"
  },
  {
    "id": 214,
    "type": "single",
    "english": "Refer to the exhibit. Which configuration is needed to\nconfigure a WLAN with WPA2 only and with a password that is 63\ncharacters long?",
    "thai": "จากรูป ถ้าต้องสร้าง WLAN แบบ WPA2 only และ password ยาว 63 ตัว ต้องใช้\nconfiguration ใด?",
    "choices": {
      "A": "Disable WPA Policy and WPA Encryption and then enable PSK using ASCII",
      "B": "Enable PSK using Hex format and then disable WPA Policy.",
      "C": "Enable PSK and FT PSK and then disable WPA Policy.",
      "D": "Disable WPA Encryption and then enable FT PSK."
    },
    "answer": [
      "A"
    ],
    "why": "password 63 ตัวเป็น ASCII passphrase และ WPA2-only ใช้ AES/PSK\nตามเงื่อนไข"
  },
  {
    "id": 215,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must configure the WLC\nto allow only DHCP and DNS packets for User1 and User2. Which\nconfiguration must be used?",
    "thai": "จากรูป ถ้าต้องให้ WLC อนุญาตเฉพาะ DHCP และ DNS packets สำหรับ User1/User2\nต้องใช้ configuration ใด?",
    "choices": {
      "A": "Enable Web Authentication under the AAA Server configuration on the\nWLAN.",
      "B": "Enable Web policy and Authentication in the Layer 3 Security\nconfiguration.",
      "C": "Enable Web Authentication for 802.1X standard in the Layer 2 Security\nconfiguration.",
      "D": "Enable Fallback Policy with MAC filtering under the Layer 3 Security\nconfiguration."
    },
    "answer": [
      "B"
    ],
    "why": "ต้องใช้ ACL/policy บน WLC ที่ permit เฉพาะ DHCP และ DNS สำหรับ user\nที่ระบุ"
  },
  {
    "id": 216,
    "type": "single",
    "english": "Refer to the exhibit. What is the next hop for a packet\ndestined for 10.1.1.1?",
    "thai": "จากรูป packet ที่ปลายทาง 10.1.1.1 จะใช้ next hop ใด?",
    "choices": {
      "A": "172.17.0.2",
      "B": "Vian/72",
      "C": "10.3.25.1",
      "D": "Vian82"
    },
    "answer": [
      "A"
    ],
    "why": "router เลือก next hop จาก route ที่ match กับ 10.1.1.1 ใน routing\ntable"
  },
  {
    "id": 217,
    "type": "single",
    "english": "When a 5 GHz wireless network is implemented using 20 MHz\nchannels with no DFS, how many nonoverlapping channels are available? A\n9",
    "thai": "ถ้าใช้ wireless 5 GHz ช่องกว้าง 20 MHz และไม่ใช้ DFS จะมี channel ที่ไม่ทับกันกี่ช่อง?",
    "choices": {
      "A": "9",
      "B": "4",
      "C": "8",
      "D": "6"
    },
    "answer": [
      "C"
    ],
    "why": "5 GHz 20 MHz แบบไม่ใช้ DFS มีจำนวน channel nonoverlap ตาม channel set\nที่อนุญาต"
  },
  {
    "id": 218,
    "type": "single",
    "english": "Which components are contained within a virtual machine?",
    "thai": "ภายใน virtual machine มีส่วนประกอบใดอยู่บ้าง?",
    "choices": {
      "A": "configuration files backed by physical resources from the Hypervisor",
      "B": "applications running on the Hypervisor",
      "C": "processes running on the Hypervisor and a guest OS",
      "D": "physical resources, including the NIC, RAM, disk, and CPU"
    },
    "answer": [
      "A"
    ],
    "why": "VM ประกอบด้วย resource ที่ hypervisor จัดสรร เช่น CPU, RAM, disk และ\nNIC"
  },
  {
    "id": 219,
    "type": "single",
    "english": "What is a characteristic of private IPv4 addressing?",
    "thai": "คุณสมบัติของ private IPv4 addressing คืออะไร?",
    "choices": {
      "A": "provides an added level of protection against internet threats",
      "B": "eliminates the need for routing between devices",
      "C": "enables secure connectivity over the internet",
      "D": "shared address space between an ISP and subscriber"
    },
    "answer": [
      "A"
    ],
    "why": "private IPv4 ใช้ภายในองค์กรและไม่ถูก route บน public internet"
  },
  {
    "id": 220,
    "type": "single",
    "english": "How does AI contribute to network traffic analysis?",
    "thai": "AI ช่วยวิเคราะห์ network traffic ได้อย่างไร?",
    "choices": {
      "A": "It eliminates network threats",
      "B": "ft analyzes patterns for anomaly detection.",
      "C": "it simplifies traffic route mapping.",
      "D": "It enhances data packet delivery speeds."
    },
    "answer": [
      "B"
    ],
    "why": "AI วิเคราะห์ pattern ของ traffic เพื่อหา anomaly หรือพฤติกรรมผิดปกติ"
  },
  {
    "id": 221,
    "type": "single",
    "english": "Which benefit does automation provide in network\nmanagement?",
    "thai": "Automation ให้ประโยชน์อะไรในการจัดการ network?",
    "choices": {
      "A": "It decreases CPU and memory load on networking devices.",
      "B": "ft increases the performance of networking devices.",
      "C": "It reduces the complexity of network management systems.",
      "D": "It reduces network failures due to human error."
    },
    "answer": [
      "D"
    ],
    "why": "Automation ลดความผิดพลาดจากคนและทำงานซ้ำ ๆ ได้เร็วขึ้น"
  },
  {
    "id": 222,
    "type": "single",
    "english": "Which REST-based authentication type remains valid until\nthe service endpoint provider or the client manually revokes it?",
    "thai": "authentication แบบ REST ใดจะยังใช้ได้จนกว่าฝั่ง service หรือ client จะ revoke\nเอง?",
    "choices": {
      "A": "session cookies",
      "B": "API keys",
      "C": "client certificates",
      "D": "access tokens"
    },
    "answer": [
      "B"
    ],
    "why": "API key/access token จะใช้ได้จนกว่าจะถูก revoke หรือหมดอายุตาม policy"
  },
  {
    "id": 223,
    "type": "single",
    "english": "How do predictive AI models enhance network resource\nallocation?",
    "thai": "predictive AI models ช่วยจัดสรรทรัพยากร network อย่างไร?",
    "choices": {
      "A": "They solely monitor historical traffic volumes.",
      "B": "They select correct cabling types for deployment.",
      "C": "They anticipate future traffic spikes.",
      "D": "They assign IP addresses to devices."
    },
    "answer": [
      "C"
    ],
    "why": "predictive AI คาดการณ์ traffic spike ล่วงหน้า ทำให้จัดสรร resource\nได้เหมาะขึ้น"
  },
  {
    "id": 224,
    "type": "single",
    "english": "What is the difference between the TCP and UDP protocols?",
    "thai": "TCP และ UDP ต่างกันอย่างไร?",
    "choices": {
      "A": "TCP has an inherent order for packet assembly, and UDP reassembles\npackets in a specific order.",
      "B": "TCP has a 20-byte minimal header size, and UDP has an 8-byte header\nsize.",
      "C": "TCP requires five packets to set up a connection, and UDP requires\nonly three packets.",
      "D": "TCP uses only a checksum, and UDP has an acknowledgment mechanism."
    },
    "answer": [
      "B"
    ],
    "why": "TCP header ขั้นต่ำ 20 bytes ส่วน UDP header 8 bytes และ TCP มีการควบคุม\nconnection มากกว่า"
  },
  {
    "id": 225,
    "type": "single",
    "english": "Why are API keys used to enforce rate limiting?",
    "thai": "API keys ใช้ enforce rate limiting เพราะอะไร?",
    "choices": {
      "A": "to track the geographical location of each request",
      "B": "to encrypt data to prevent excessive usage",
      "C": "to contain embedded permissions that automatically expire",
      "D": "to uniquely identify clients to monitor their usage patterns"
    },
    "answer": [
      "D"
    ],
    "why": "API key ใช้ระบุตัว client เพื่อวัดและจำกัดจำนวน request ของแต่ละรายได้"
  },
  {
    "id": 226,
    "type": "single",
    "english": "What is a characteristic of a Layer 2 switch?",
    "thai": "คุณสมบัติของ Layer 2 switch คืออะไร?",
    "choices": {
      "A": "transmits exclusively at half duplex",
      "B": "tracks the number of active TCP connections",
      "C": "uses routers to create collision domains",
      "D": "offers link bundling to servers"
    },
    "answer": [
      "D"
    ],
    "why": "Layer 2 switch ใช้ MAC address table เพื่อตัดสินใจส่ง frame"
  },
  {
    "id": 227,
    "type": "single",
    "english": "What is a characteristic of private IPv4 addressing?",
    "thai": "คุณสมบัติของ private IPv4 addressing คืออะไร?",
    "choices": {
      "A": "used without allocation from a region al internet authority",
      "B": "traverses the internet when an outbound ACL is applied",
      "C": "reduces the forwarding table on network routers",
      "D": "enables secure connectivity over the internet"
    },
    "answer": [
      "A"
    ],
    "why": "private IPv4 ใช้ได้โดยไม่ต้องขอจาก regional internet authority\nและใช้ภายในเครือข่าย"
  },
  {
    "id": 228,
    "type": "single",
    "english": "An engineer just installed network 10.120.10.0/24. Which\nconfiguration must be applied to the R14 router to add the new network\nto its OSPF routing table?",
    "thai": "เพิ่งเพิ่ม network 10.120.10.0/24 ต้องใส่ config อะไรบน R14 เพื่อเพิ่ม network\nนี้เข้า OSPF routing table?",
    "choices": {
      "A": "router ospf 100 network 10.120.10.0 0.0.0.255 area 0",
      "B": "router ospf 120 network 10.120.10.0 255.255.255.0 area 0 ip route\n10.120.10.0 255.255.255.0 fa0/1",
      "C": "router ospf 100 area 0 network 10.120.10.0 0.0.0.255",
      "D": "router ospf 100 network 10.120.10.0 255.255.255.0 area 0"
    },
    "answer": [
      "A"
    ],
    "why": "OSPF ใช้ wildcard mask และต้องประกาศ network 10.120.10.0/24 เข้า\nprocess/area ที่ถูกต้อง"
  },
  {
    "id": 229,
    "type": "single",
    "english": "An engineer configured an OSPF neighbor as a designated\nrouter. Which state verifies the designated router is in the proper\nmode?",
    "thai": "ถ้าตั้ง OSPF neighbor ให้เป็น designated router แล้ว state ใดบอกว่า DR\nทำงานถูกต้อง?",
    "choices": {
      "A": "Exchange",
      "B": "Full",
      "C": "2-way",
      "D": "Init"
    },
    "answer": [
      "B"
    ],
    "why": "OSPF neighbor state ที่สมบูรณ์กับ DR/BDR คือ Full"
  },
  {
    "id": 230,
    "type": "single",
    "english": "Refer to the exhibit. After the configuration is applied, the\ntwo routers fail to establish an OSPF neighbor relationship. What is the\nreason for the problem?",
    "thai": "จากรูป หลัง apply config แล้ว router สองตัวไม่เป็น OSPF neighbor กัน\nสาเหตุคืออะไร?",
    "choices": {
      "A": "The OSPF process IDs are mismatched.",
      "B": "The OSPF router IDs are mismatched.",
      "C": "Router2 is using the default hello timer.",
      "D": "The network statement on Router1 is misconfigured."
    },
    "answer": [
      "C"
    ],
    "why": "OSPF neighbor ต้องมี hello/dead timer ตรงกัน ถ้า timer ไม่ตรงจะไม่จับ\nneighbor"
  },
  {
    "id": 231,
    "type": "single",
    "english": "Refer to the exhibit Which configuration issue is preventing\nthe OSPF neighbor relationship from being established between the two\nrouters?",
    "thai": "จากรูป ปัญหา config ใดทำให้ OSPF neighbor relationship ไม่เกิดขึ้น?",
    "choices": {
      "A": "R1 has an incorrect network command for interface Gi1/0.",
      "B": "R2 is using the passive-interface default command.",
      "C": "R1 interface Gi1/0 has a larger MTU size.",
      "D": "R2 should have its network command in area 1. '"
    },
    "answer": [
      "C"
    ],
    "why": "OSPF neighbor ไม่เกิดเพราะค่าที่จำเป็นระหว่างสองฝั่งไม่ตรงกันตาม config ในรูป"
  },
  {
    "id": 232,
    "type": "single",
    "english": "What is the purpose of classifying network traffic in QoS?",
    "thai": "การ classify network traffic ใน QoS มีวัตถุประสงค์อะไร?",
    "choices": {
      "A": "identifies the type of traffic that will receive a particular\ntreatment",
      "B": "services traffic according to its class",
      "C": "configures traffic-matching rules on network devices",
      "D": "writes the class identifier of a packet to a dedicated field in the\npacket header"
    },
    "answer": [
      "A"
    ],
    "why": "classify traffic คือการระบุชนิด traffic เพื่อกำหนด treatment เช่น queue,\nshaping, policing หรือ priority"
  },
  {
    "id": 233,
    "type": "single",
    "english": "What is a function of Opportunistic Wireless Encryption in\nan environment?",
    "thai": "Opportunistic Wireless Encryption ทำหน้าที่อะไรในสภาพแวดล้อม wireless?",
    "choices": {
      "A": "provide authentication",
      "B": "increase security by using a WEP connection",
      "C": "offer compression",
      "D": "protect traffic on open networks"
    },
    "answer": [
      "D"
    ],
    "why": "OWE ช่วยเข้ารหัส traffic บน open wireless network โดยไม่ต้องใช้ shared\npassword"
  },
  {
    "id": 234,
    "type": "single",
    "english": "Refer to the exhibit. How will the device handle a packet destined to IP address 100.100.100.100?",
    "thai": "จากรูป อุปกรณ์จะจัดการ packet ที่ปลายทาง 100.100.100.100 อย่างไร?",
    "choices": {
      "A": "It will always prefer the static route over dynamic routes and choose the route S 100.100.0.0/16 [1/0] via 192.168.4.1.",
      "B": "it will choose the route with the longest match. O 100.100. 100.100/32 [110/21] via 192.168.1.1,00:05:57, Ethernet0/1.",
      "C": "It will choose the route with the lowest metric, R 100.0.0.0/8 [120/2] via 192.168.3.1, 00:00:13, Ethernet0/3.",
      "D": "It will choose the route with the highest metric, D 100.100.100.0/24 (90/435200] via 192.168.2.1.00:00:13. Ethenet0/2."
    },
    "answer": [
      "B"
    ],
    "why": "router ใช้ longest prefix match ก่อน จึงเลือก route /32 ที่ตรงกับ\n100.100.100.100 มากที่สุด"
  },
  {
    "id": 235,
    "type": "single",
    "english": "Refer to the exhibit. If the default gateway is the first\nusable IP address in the subnet, what is the default gateway?",
    "thai": "จากรูป ถ้า default gateway คือ IP แรกที่ใช้งานได้ใน subnet ค่า default gateway\nคืออะไร?",
    "choices": {
      "A": "10.8.138.1",
      "B": "10.8.132.1",
      "C": "10.8.128.1",
      "D": "10.8.144.1"
    },
    "answer": [
      "C"
    ],
    "why": "default gateway คือ IP แรกที่ใช้งานได้ใน subnet นั้น จึงเลือก 10.8.128.1"
  },
  {
    "id": 236,
    "type": "single",
    "english": "Which advantage does machine learning offer for network\nsecurity?",
    "thai": "machine learning ให้ข้อดีอะไรกับ network security?",
    "choices": {
      "A": "It improves real-time threat detection.",
      "B": "tt manages firewall rule sets.",
      "C": "It controls VPN access permissions.",
      "D": "It enforces password complexity requirements."
    },
    "answer": [
      "A"
    ],
    "why": "machine learning ช่วยตรวจจับ threat แบบ real-time จาก pattern ที่ผิดปกติ"
  },
  {
    "id": 237,
    "type": "single",
    "english": "Which IPsec mode encapsulates the entire IP packet?",
    "thai": "IPsec mode ใด encapsulate ทั้ง IP packet?",
    "choices": {
      "A": "tunnel",
      "B": "transport",
      "C": "SSL VPN",
      "D": "Q-in-Q"
    },
    "answer": [
      "A"
    ],
    "why": "IPsec tunnel mode encapsulate ทั้ง original IP packet"
  },
  {
    "id": 238,
    "type": "single",
    "english": "Which AP mode provides a wireless connection between two\nnetwork segments?",
    "thai": "AP mode ใดใช้เชื่อม wireless ระหว่าง network segment สองฝั่ง?",
    "choices": {
      "A": "FlexConnect",
      "B": "root",
      "C": "bridge",
      "D": "local"
    },
    "answer": [
      "C"
    ],
    "why": "bridge mode ใช้เชื่อม wireless ระหว่าง network segment สองฝั่ง"
  },
  {
    "id": 239,
    "type": "single",
    "english": "What is the primary purpose of a First Hop Redundancy\nProtocol?",
    "thai": "First Hop Redundancy Protocol มีจุดประสงค์หลักอะไร?",
    "choices": {
      "A": "Kt allows directly connected neighbors to share configuration\ninformation.",
      "B": "tt reduces routing failures by allowing Layer 3 load balancing\nbetween OSPF neighbors that have the same link metric.",
      "C": "It allows a router to use bridge priorities to create multiple\nloop-free paths to a single destination.",
      "D": "It reduces routing failures by allowing more than one router to\nrepresent itself as the default gateway of a network."
    },
    "answer": [
      "D"
    ],
    "why": "FHRP ให้ router หลายตัวแทน default gateway เดียวกันเพื่อเพิ่ม availability"
  },
  {
    "id": 240,
    "type": "multiple",
    "english": "A network engineer must configure two new subnets using the\naddress block 10.70.128.0/19 to meet these requirements:\n1. The first subnet must support 24 hosts.\n2. The second subnet must support 472 hosts.\n3. Both subnets must use the longest subnet mask possible from the\naddress block.\nWhich two configurations must be used to configure the new subnets and\nmeet a requirement to use the first available address in each subnet for\nthe router interfaces? (Choose two.)",
    "thai": "ต้องแบ่ง subnet ใหม่จาก 10.70.128.0/19 ให้รองรับ 24 hosts และ 472 hosts โดยใช้\nmask ยาวที่สุด และใช้ IP แรกเป็น router interface ต้องเลือก config ใดสองข้อ?",
    "choices": {
      "A": "interface vlan XXX ip address 10.70.147.17 255.255.255.224",
      "B": "interface vlan XXX ip address 10.70.159.1 255.255.254.0",
      "C": "interface vlan XXX ip address 10.70.148.1 255.255.254.0",
      "D": "interface vlan XXX ip address 10.70.155.65 255.255.255.224",
      "E": "interface vlan XXX ip address 10.70.133.17 255.255.255.192"
    },
    "answer": [
      "C",
      "D"
    ],
    "why": "ต้องเลือก subnet ที่รองรับจำนวน host ได้พอดีที่สุดและใช้ first usable IP\nของแต่ละ subnet"
  },
  {
    "id": 241,
    "type": "single",
    "english": "What is a function of an endpoint on a network?",
    "thai": "endpoint บน network ทำหน้าที่อะไร?",
    "choices": {
      "A": "provides wireless services to users in a building",
      "B": "allows users to record data and transmit to a file server",
      "C": "forwards traffic between VLANs on a network",
      "D": "connects server and client devices to a network"
    },
    "answer": [
      "B"
    ],
    "why": "endpoint คืออุปกรณ์ปลายทางที่ผู้ใช้ใช้ส่ง/รับข้อมูลบน network"
  },
  {
    "id": 242,
    "type": "single",
    "english": "Which type of organization should use a collapsed-core\narchitecture?",
    "thai": "องค์กรแบบใดเหมาะกับ collapsed-core architecture?",
    "choices": {
      "A": "large and requires a flexible, scalable network design",
      "B": "small and needs to reduce networking costs",
      "C": "currently small but is expected to grow dramatically in the near\nfuture",
      "D": "large and must minimize downtime when hardware fails"
    },
    "answer": [
      "B"
    ],
    "why": "collapsed-core เหมาะกับองค์กรขนาดเล็กที่ต้องลดอุปกรณ์และความซับซ้อน"
  },
  {
    "id": 243,
    "type": "single",
    "english": "Refer to the exhibit. Which command must be executed for Gi1/1\non SW1 to passively become a trunk port if Gi1/1 on SW2 is configured in\ndesirable or trunk mode?",
    "thai": "จากรูป ต้องใช้คำสั่งใดบน Gi1/1 ของ SW1 เพื่อให้กลายเป็น trunk แบบ passive เมื่อฝั่ง\nSW2 เป็น desirable หรือ trunk?",
    "choices": {
      "A": "switchport mode dynamic auto",
      "B": "switchport mode dot1-tunnel",
      "C": "switchport mode trunk",
      "D": "switchport mode dynamic desirable"
    },
    "answer": [
      "A"
    ],
    "why": "dynamic auto เป็น passive รออีกฝั่งที่เป็น desirable/trunk มา negotiate\nเป็น trunk"
  },
  {
    "id": 244,
    "type": "single",
    "english": "What EtherChannel mode must be configured when using LAG on a\nWLC?",
    "thai": "เมื่อใช้ LAG บน WLC ต้องตั้ง EtherChannel mode แบบใด?",
    "choices": {
      "A": "Passive",
      "B": "Auto",
      "C": "Active",
      "D": "On"
    },
    "answer": [
      "D"
    ],
    "why": "WLC LAG ใช้ mode on เพราะไม่ใช้ PAgP/LACP negotiation"
  },
  {
    "id": 245,
    "type": "single",
    "english": "Refer to the exhibit. A Cisco engineer is asked to update the\nconfiguration on switch 1 so that the EtherChannel stays up when one of\nthe links fails. Which configuration meets this requirement?",
    "thai": "จากรูป ต้องแก้ config ใดให้ EtherChannel ยัง up อยู่เมื่อ link หนึ่งเส้นล่ม?",
    "choices": {
      "A": "Switch (config}# interface Fa0/0 Switch1 (config}# lacp port-priority\n100 Switch (config}# interface Fa0/1 Switch1 (config-if}# lacp\nport-priority 200",
      "B": "Switch1(config}# interface port-channel1 Switch1(config-if}#\nport-channel min-links 4",
      "C": "Switch1(config}# interface Fa0/0 Switch1(config}# lacp port-priority\n200 Switch (config}# interface Fa0/1 Switch1 (config-if}# lacp\nport-pnonty 100",
      "D": "Switch1(config}# interface port-channe! 1 Switch1 (config-if}# lacp\nmax-bundle 1"
    },
    "answer": [
      "B"
    ],
    "why": "port-channel min-links กำหนดจำนวน link ขั้นต่ำเพื่อให้ EtherChannel\nยังทำงานตามเงื่อนไข"
  },
  {
    "id": 246,
    "type": "single",
    "english": "Which physical component is distributed among multiple\nvirtual machines running on the same hypervisor?",
    "thai": "component ทางกายภาพใดถูกแบ่งใช้ร่วมกันระหว่าง VM หลายตัวบน hypervisor เดียวกัน?",
    "choices": {
      "A": "hardware resources",
      "B": "external storage",
      "C": "network interfaces",
      "D": "backplane network"
    },
    "answer": [
      "A"
    ],
    "why": "hypervisor แบ่ง hardware resource เช่น CPU/RAM/disk ให้ VM\nหลายเครื่องใช้ร่วมกัน"
  },
  {
    "id": 247,
    "type": "single",
    "english": "What is the purpose of configuring different levels of\nsyslog for different devices on the network?",
    "thai": "การตั้ง syslog หลายระดับให้ device ต่าง ๆ มีจุดประสงค์อะไร?",
    "choices": {
      "A": "to set the severity of syslog messages from each device",
      "B": "to rate-limit messages for different severity levels from each device",
      "C": "to identify the source from which each syslog message originated",
      "D": "to control the number of syslog messages from different devices that\nare stored locally"
    },
    "answer": [
      "D"
    ],
    "why": "syslog severity ช่วยเลือกเก็บ/ส่ง log ตามความรุนแรงที่เหมาะกับแต่ละ device"
  },
  {
    "id": 248,
    "type": "single",
    "english": "Which switching feature removes unused MAC addresses from\nthe MAC address table,which allows new MAC addresses to be added?",
    "thai": "switching feature ใดลบ MAC address ที่ไม่ได้ใช้ออกจาก MAC address table\nเพื่อให้เพิ่ม MAC ใหม่ได้?",
    "choices": {
      "A": "dynamic MAC address learning",
      "B": "MAC address auto purge",
      "C": "MAC move",
      "D": "MAC address aging"
    },
    "answer": [
      "D"
    ],
    "why": "MAC address aging ลบ entry เก่าที่ไม่ใช้งานออกจาก MAC table"
  },
  {
    "id": 249,
    "type": "single",
    "english": "Refer to the exhibit. The network engineer is configuring router R2 as a replacement router on the network. After the initial configuration is applied, it is determined that R2 failed to show R1 as a neighbor. Which configuration must be applied to R2 to complete the OSPF configuration and enable it to establish the neighbor relationship with R1?",
    "thai": "จากรูป R2 ถูกเปลี่ยนเข้ามาแทน router เดิม แต่ไม่เห็น R1 เป็น neighbor ต้อง config\nอะไรบน R2 เพื่อให้ OSPF neighbor เกิดขึ้น?",
    "choices": {
      "A": "R2(config)#interface g0/0/0\nR2(config-if)#ip ospf hello-interval 10",
      "B": "R2(config)#router ospf 1\nR2(config-router)#network 192.168.1.0 255.255.255.0 area 2",
      "C": "R2(config)#router ospf 1\nR2(config-router)#router-id 192.168.1.1",
      "D": "R2(config)#interface g0/0/0\nR2(config-if)#ip ospf dead-interval 45"
    },
    "answer": [
      "A"
    ],
    "why": "จากรูป R1 ใช้ hello 10 แต่ R2 ใช้ hello 15 จึงต้องตั้ง hello-interval บน\nR2 เป็น 10"
  },
  {
    "id": 250,
    "type": "single",
    "english": "What is a similarity between global and unique local IPv6\naddresses?",
    "thai": "global IPv6 address และ unique local IPv6 address เหมือนกันตรงไหน?",
    "choices": {
      "A": "They use the same process for subnetting.",
      "B": "They are routable on the global internet.",
      "C": "They are allocated by the same organization.",
      "D": "They are part of the multicast IPv6 group type."
    },
    "answer": [
      "A"
    ],
    "why": "ทั้ง global และ unique local IPv6 ใช้หลักการ subnetting แบบเดียวกัน"
  }
];

const exhibitImages = new Map(
  [203, 208, 209, 210, 211, 212, 213, 214, 215, 216, 228, 230, 231, 234, 235, 243, 245, 249]
    .map((id) => [id, `assets/exhibits_clean_set5/q${String(id).padStart(3, "0")}.png`])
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
