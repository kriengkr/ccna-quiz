const questions = [
  {
    "id": 301,
    "type": "single",
    "english": "Refer to the exhibit. All routers in the network are configured. R2 must be the DR. After the engineer connected the devices, R1 was elected as the DR. Which command sequence must be configured on R2 to be elected as the DR in the network?",
    "thai": "จากรูป ต้องการให้ R2 เป็น OSPF DR แต่หลังต่ออุปกรณ์ R1 ถูกเลือกเป็น DR\nต้องตั้งคำสั่งใดบน R2?",
    "choices": {
      "A": "R2(config)# router ospf 1\nR2(config-router)# router-id 192.168.2.7",
      "B": "R2(config)# router ospf 1\nR2(config-router)# router-id 10.100.100.100",
      "C": "R2(config)# interface gi0/0\nR2(config-if)# ip ospf priority 1",
      "D": "R2(config)# interface gi0/0\nR2(config-if)# ip ospf priority 100"
    },
    "answer": [
      "D"
    ],
    "why": "OSPF DR เลือกจาก interface priority ก่อน router ID การตั้ง priority\nของ R2 ให้สูงกว่า R1 ทำให้ R2 ชนะการเลือกตั้ง DR"
  },
  {
    "id": 302,
    "type": "single",
    "english": "Refer to the exhibit. How must OSPF be configured on the GigabitEthernet0/0 interface of the neighbor device to achieve the desired neighbor relationship?",
    "thai": "จากรูป ต้องตั้งค่า OSPF บน interface GigabitEthernet0/0 ของ neighbor\nอย่างไรให้ neighbor relationship เป็นแบบที่ต้องการ?",
    "choices": {
      "A": "Router(config)# interface GigabitEthernet 0/0\nRouter(config-if)# ip ospf cost 5",
      "B": "Router(config)# interface GigabitEthernet 0/0\nRouter(config-if)# ip ospf 1 area 2",
      "C": "Router(config)# interface GigabitEthernet 0/0\nRouter(config-if)# ip ospf priority 1",
      "D": "Router(config)# interface GigabitEthernet 0/0\nRouter(config-if)# ip ospf network point-to-point"
    },
    "answer": [
      "D"
    ],
    "why": "ต้องตั้ง OSPF network type เป็น point-to-point บน interface เพื่อให้\nadjacency เป็นไปตาม topology ที่ต้องการ"
  },
  {
    "id": 303,
    "type": "single",
    "english": "What is a function of Layer 3 switches?",
    "thai": "Layer 3 switch มีหน้าที่อะไร?",
    "choices": {
      "A": "They route traffic between devices in different VLANs.",
      "B": "They forward Ethernet frames between VLANs using only MAC addresses.",
      "C": "They move frames between endpoints limited to IP addresses.",
      "D": "They transmit broadcast traffic when operating in Layer 3 mode\nexclusively."
    },
    "answer": [
      "A"
    ],
    "why": "Layer 3 switch ทำ routing ระหว่าง VLAN/subnet ได้ ไม่ได้แค่ส่ง frame ด้วย\nMAC address แบบ Layer 2"
  },
  {
    "id": 304,
    "type": "single",
    "english": "What is a benefit of a point-to-point leased line?",
    "thai": "ข้อดีของ point-to-point leased line คืออะไร?",
    "choices": {
      "A": "full-mesh capability",
      "B": "low cost",
      "C": "simplicity of configuration",
      "D": "flexibility of design"
    },
    "answer": [
      "C"
    ],
    "why": "leased line แบบ point-to-point มีปลายทางชัดเจนและ config\nง่ายกว่าการออกแบบแบบ mesh หรือหลายเส้นทาง"
  },
  {
    "id": 305,
    "type": "multiple",
    "english": "Which two northbound APIs are found in a software-defined\nnetwork? (Choose two.)",
    "thai": "northbound API สองแบบใดพบได้ใน software-defined network?",
    "choices": {
      "A": "NETCONF",
      "B": "REST",
      "C": "OpFlex",
      "D": "SOAP",
      "E": "OpenFlow"
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "northbound API ใช้ให้ application คุยกับ controller โดยทั่วไปพบ REST และ\nSOAP ส่วน OpenFlow/NETCONF/OpFlex มักอยู่ฝั่ง southbound"
  },
  {
    "id": 306,
    "type": "single",
    "english": "The address block 192.168.32.0/24 must be subnetted into smaller networks. The engineer must meet these requirements: 1. Create 8 new subnets. 2. Each subnet must accommodate 30 hosts. 3. Interface VLAN 10 must use the last usable IP in the first new subnet. 4. A Layer 3 interface is. used. Which configuration must be applied to the interface?",
    "thai": "ต้องแบ่ง 192.168.32.0/24 เป็น 8 subnet รองรับ 30 host และให้ VLAN 10 ใช้\nIP สุดท้ายของ subnet แรก ต้องตั้งค่า interface อย่างไร?",
    "choices": {
      "A": "switchport\nip address 192.168.32.65 255.255.255.240",
      "B": "no switchport\nip address 192.168.32.30 255.255.255.224",
      "C": "no switchport mode trunk\nip address 192.168.32.97 255.255.255.224",
      "D": "no switchport mode access\nip address 192.168.3262 255.255.255.240"
    },
    "answer": [
      "B"
    ],
    "why": "8 subnet จาก /24 ต้องใช้ /27 และ subnet แรกคือ 192.168.32.0/27 โดย\nlast usable คือ 192.168.32.30 พร้อม no switchport สำหรับ L3 interface"
  },
  {
    "id": 307,
    "type": "single",
    "english": "Why implement VRRP?",
    "thai": "ทำไมจึงใช้ VRRP?",
    "choices": {
      "A": "to hand over to end users the autodiscovery of virtual gateways",
      "B": "to provide end users with a virtual gateway in a multivendor network",
      "C": "to detect link failures without the overhead of Bidirection al\nForwarding Detection",
      "D": "to leverage a weighting scheme to provide uninterupted service"
    },
    "answer": [
      "B"
    ],
    "why": "VRRP เป็น FHRP แบบมาตรฐานเปิด ใช้สร้าง virtual gateway ที่ทำงานข้าม\nvendor ได้"
  },
  {
    "id": 308,
    "type": "single",
    "english": "Refer to the exhibit. VLAN 23 is being implemented between\nSW1 and SW2.The command show interface ethernet0/0 switchport has been\nissued on SW1. Ethernet0/0 on SW1 is the uplink to SW2. Which command\nwhen entered on the uplink interface allows PC 1 and PC2 to communicate\nwithout impact to the communication between PC 11 and PC 12?",
    "thai": "จากรูป ต้องใส่คำสั่งใดบน uplink เพื่อให้ VLAN 23 ผ่านได้โดยไม่กระทบ VLAN เดิม?",
    "choices": {
      "A": "switchport trunk allowed vlan 23.",
      "B": "switchport trunk allowed vlan 2-1001",
      "C": "switchport trunk allowed vlan add 23",
      "D": "switchport trunk allowed vlan 22-23"
    },
    "answer": [
      "C"
    ],
    "why": "คำสั่ง allowed vlan add 23 จะเพิ่ม VLAN 23 เข้า trunk โดยไม่ลบ VLAN ที่\nallowed อยู่เดิม"
  },
  {
    "id": 309,
    "type": "single",
    "english": "Which interface is used for out-of-band management on a\nWLC?",
    "thai": "interface ใดใช้สำหรับ out-of-band management บน WLC?",
    "choices": {
      "A": "service port",
      "B": "Management",
      "C": "Virtual",
      "D": "dynamic"
    },
    "answer": [
      "A"
    ],
    "why": "service port บน WLC ใช้สำหรับ out-of-band management แยกจาก\ndata/client traffic"
  },
  {
    "id": 310,
    "type": "single",
    "english": "Which fact must the engineer consider when implementing\nsyslog on a new network?",
    "thai": "ต้องพิจารณาข้อเท็จจริงใดเมื่อเริ่มใช้ syslog ใน network ใหม่?",
    "choices": {
      "A": "The logging level defines the severity of a particular message.",
      "B": "Syslog defines the software or hardware component that triggered the\nmessage.",
      "C": "By default, all message levels are sent to the syslog server.",
      "D": "There are 16 different logging levels (0-15)"
    },
    "answer": [
      "A"
    ],
    "why": "syslog logging level ใช้ระบุ severity ของ message เช่น warning, error\nหรือ informational"
  },
  {
    "id": 311,
    "type": "single",
    "english": "What should a network administrator consider when deciding\nto implement automation?",
    "thai": "ผู้ดูแล network ควรพิจารณาอะไรเมื่อตัดสินใจใช้ automation?",
    "choices": {
      "A": "Manual changes frequently lead to configuration errors and\ninconsistencies.",
      "B": "Network automation typically increases enterprise management\noperating costs:",
      "C": "Automated systems may have difficulty expanding network changes at\nscale.",
      "D": "Network automation typically is limited to the configuration and\nmanagement of virtual devices within a network."
    },
    "answer": [
      "A"
    ],
    "why": "automation ช่วยลด manual changes ที่มักทำให้เกิด config error และ\ninconsistency"
  },
  {
    "id": 312,
    "type": "single",
    "english": "Which mechanism allows WPA3 to provide a higher degree of\nsecurity than its predecessors?",
    "thai": "กลไกใดทำให้ WPA3 มีความปลอดภัยสูงกว่ามาตรฐานก่อนหน้า?",
    "choices": {
      "A": "special-character support in preshared keys",
      "B": "certificate-based authentication",
      "C": "SAE password-based key exchange",
      "D": "automatic device pairing"
    },
    "answer": [
      "C"
    ],
    "why": "WPA3 ใช้ SAE แทน PSK exchange แบบเดิม\nช่วยป้องกันการเดารหัสผ่านและเพิ่มความปลอดภัย"
  },
  {
    "id": 313,
    "type": "multiple",
    "english": "Refer to the exhibit. A network engineer is configuring a\nWLAN to use a WPA2 PSK and allow only specific clients to join. Which\ntwo actions must be taken to complete the process? (Choose two.)",
    "thai": "จากรูป ถ้าต้องตั้ง WLAN เป็น WPA2 PSK และอนุญาตเฉพาะ client บางเครื่อง\nต้องเปิดสองตัวเลือกใด?",
    "choices": {
      "A": "Enable the OSEN Policy option.",
      "B": "Enable the CCKM option for Authentication Key Management.",
      "C": "Enable the 802.1X option for Authentication Key Management.",
      "D": "Enable the WPA2 Policy option.",
      "E": "Enable the MAC Filtering option."
    },
    "answer": [
      "D",
      "E"
    ],
    "why": "โจทย์ต้องการ WPA2 PSK และจำกัดเฉพาะ client บางเครื่อง จึงต้องเปิด WPA2\nPolicy และ MAC Filtering"
  },
  {
    "id": 314,
    "type": "multiple",
    "english": "Refer to the exhibit. An engineer is using the Cisco WLC\nGUI to configure a WLAN for WPA2 encryption with AES and preshared key\nCisc0123456. After the engineer selects the WPA WPA2 option from the\nLayer 2 Security drop-down list, which two tasks must they perform to\ncomplete the process? (Choose two.)",
    "thai": "จากรูป ต้องทำสองอย่างใดเพื่อให้ WLAN ใช้ WPA2 AES และ preshared key\nที่กำหนด?",
    "choices": {
      "A": "Select ASCII from the PSK Format drop-down list, enter the key, and\nleave the Authentication Key Mgmt setting blank.",
      "B": "Select PSK from the Authentication Key Mgmt drop-down list, set the\nPSK Format to ASCII, and enter the key.",
      "C": "Select the WPA2 Policy and AES check boxes.",
      "D": "Select the WPA2 Policy, AES, and TKIP check boxes.",
      "E": "Select CCKM from the Authentication Key Mgmt drop-down list, set the\nPSK Format to Hex, and enter the key."
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "WPA2 PSK ต้องเลือก PSK ใน Authentication Key Management และใช้ WPA2\nPolicy กับ AES ตามเงื่อนไขโจทย์"
  },
  {
    "id": 315,
    "type": "single",
    "english": "Refer to the exhibit. The loopback IP of R3 has been\nlearned via the two interfaces on R1.R1 is configured with a reference\nbandwidth of 10 Gbps. Based on the metric calculations, which next hop\nIP would be used for outgoing routing?",
    "thai": "จากรูป R1 เรียน loopback ของ R3 ผ่านสอง interface เมื่อคำนวณ metric\nแล้วจะใช้ next hop ใด?",
    "choices": {
      "A": "10.12.01",
      "B": "10.12.05",
      "C": "10.12.06",
      "D": "10.12.0.2"
    },
    "answer": [
      "C"
    ],
    "why": "OSPF เลือกเส้นทางที่ cost รวมต่ำที่สุดหลังคำนวณจาก reference bandwidth และ\ninterface cost"
  },
  {
    "id": 316,
    "type": "single",
    "english": "Refer to the exhibit. Which type of JSON data is shown?",
    "thai": "จากรูป JSON data ที่แสดงเป็นชนิดใด?",
    "choices": {
      "A": "Boolean",
      "B": "array",
      "C": "object",
      "D": "string"
    },
    "answer": [
      "C"
    ],
    "why": "JSON object ใช้วงเล็บปีกกาและเก็บข้อมูลแบบ key-value จึงตรงกับ object"
  },
  {
    "id": 317,
    "type": "single",
    "english": "Which feature of Digest Authentication prevents credentials\nfrom being sent in plaintext?",
    "thai": "Digest Authentication ใช้ feature ใดเพื่อไม่ส่ง credential แบบ\nplaintext?",
    "choices": {
      "A": "token-based authorization",
      "B": "public key infrastructure",
      "C": "SSL/TLS encryption",
      "D": "challenge-response mechanism"
    },
    "answer": [
      "D"
    ],
    "why": "Digest Authentication ใช้ challenge-response\nทำให้ไม่ต้องส่งรหัสผ่านจริงเป็น plaintext"
  },
  {
    "id": 318,
    "type": "single",
    "english": "What is a characteristic of private IPv4 addressing?",
    "thai": "คุณสมบัติของ private IPv4 addressing คืออะไร?",
    "choices": {
      "A": "reduces the forwarding table on network routers",
      "B": "used by ISP's when only one IP is needed to connect to the internet",
      "C": "address space which is isolated from the internet",
      "D": "used on the external interface of a firewall"
    },
    "answer": [
      "C"
    ],
    "why": "private IPv4 ใช้ภายใน network และไม่ถูก route บน public Internet\nโดยตรง"
  },
  {
    "id": 319,
    "type": "single",
    "english": "Which statement describes virtual machines?",
    "thai": "ข้อความใดอธิบาย virtual machines ได้ถูกต้อง?",
    "choices": {
      "A": "They include a guest OS and the service.",
      "B": "They use a supervisor to provide management for services.",
      "C": "They enable the network to become agile and hardware-centric.",
      "D": "They facilitate local management of infrastructure devices."
    },
    "answer": [
      "A"
    ],
    "why": "VM มี guest OS ของตัวเองและรัน service/application ภายในเครื่องเสมือนนั้น"
  },
  {
    "id": 320,
    "type": "single",
    "english": "Which AP mode serves as the primary hub in a\npoint-to-multipoint network topology?",
    "thai": "AP mode ใดทำหน้าที่เป็น primary hub ใน point-to-multipoint topology?",
    "choices": {
      "A": "FlexConnect",
      "B": "local",
      "C": "SE-Connect",
      "D": "bridge"
    },
    "answer": [
      "D"
    ],
    "why": "bridge mode ใช้เชื่อม wireless segment แบบ point-to-multipoint\nจึงทำหน้าที่เป็น hub ของ topology ได้"
  },
  {
    "id": 321,
    "type": "single",
    "english": "What is a characteristic of a Layer 2 switch?",
    "thai": "คุณสมบัติของ Layer 2 switch คืออะไร?",
    "choices": {
      "A": "maintains stateful transaction information",
      "B": "makes forwarding decisions based on MAC addresses",
      "C": "responsible for sending data in a particular sequence",
      "D": "filters based on a transport layer protocol"
    },
    "answer": [
      "B"
    ],
    "why": "Layer 2 switch ตัดสินใจ forward frame จาก MAC address table"
  },
  {
    "id": 322,
    "type": "single",
    "english": "What is the main capability of multifactor authentication?",
    "thai": "ความสามารถหลักของ multifactor authentication คืออะไร?",
    "choices": {
      "A": "authenticating and authorizing end users using two authentication\nfactors",
      "B": "identifying permissions for end users using three authentication\nfactors",
      "C": "confirming end-user identity using two or more authentication factors",
      "D": "verifying end-user access permissions using two authentication\nfactors"
    },
    "answer": [
      "C"
    ],
    "why": "MFA ยืนยันตัวตนด้วยปัจจัยตั้งแต่สองอย่างขึ้นไป เช่น password ร่วมกับ OTP\nหรืออุปกรณ์ยืนยันตัวตน"
  },
  {
    "id": 323,
    "type": "single",
    "english": "Refer to the exhibit. An engineer built a new L2 LACP\nEtherChannel between SW11 and SW2 and executed these show commands to\nverify the work. Which additional task allows the two switches to\nestablish an LACP port channel?",
    "thai": "จากรูป ต้องทำงานเพิ่มใดเพื่อให้สอง switch สร้าง LACP EtherChannel ได้?",
    "choices": {
      "A": "Change the channel-group mode on SW1 to desirable.",
      "B": "Change the channel-group mode on SW2 to auto.",
      "C": "Configure the interface port-channel 1 command on both switches.",
      "D": "Change the channel-group mode on SW1 to active or passive."
    },
    "answer": [
      "D"
    ],
    "why": "LACP ต้องมีอย่างน้อยหนึ่งฝั่งเป็น active หรือ passive ที่เข้ากันได้ จึงต้องเปลี่ยน\nmode ตามตัวเลือกที่ถูก"
  },
  {
    "id": 324,
    "type": "single",
    "english": "Refer to the exhibit: Four load-balancing servers are\nreachable through this router; however, the company is removing all\nstatic and default routes on the router.\n1. Server 1-10.12.14:14\n2. Server 2-192.168.4.4\n3. Server 3-209.165.200.5\n4. Server 4-209.165.201.26\nWhich server will handle all traffic after the policy changes take\neffect?",
    "thai": "จากรูป เมื่อเอา static/default routes ออก server ใดจะรับ traffic ทั้งหมด?",
    "choices": {
      "A": "Server 1-10.12.14.14",
      "B": "Server 4-209.165.201.26",
      "C": "Server 2-192.168.4.4",
      "D": "Server 3-209.165.200.5"
    },
    "answer": [
      "A"
    ],
    "why": "เมื่อเอา static/default routes ออก traffic จะไปตาม route ที่ยังเหลือใน\nrouting table และ match ปลายทางได้ดีที่สุด"
  },
  {
    "id": 325,
    "type": "single",
    "english": "A router running EIGRP has learned the same route from two\ndifferent paths. Which parameter does the router use to select the best\npath?",
    "thai": "router ที่ใช้ EIGRP เลือก best path จาก parameter ใดเมื่อเรียน route\nเดียวกันจากหลาย path?",
    "choices": {
      "A": "administrative distance",
      "B": "cost",
      "C": "metric",
      "D": "as-path"
    },
    "answer": [
      "C"
    ],
    "why": "EIGRP ใช้ metric เพื่อเลือก best path ไม่ใช่ administrative distance หรือ\ncost แบบ OSPF"
  },
  {
    "id": 326,
    "type": "single",
    "english": "Refer to the exhibit. An engineer configured the New York\nrouter with static routes that point to the Atlanta and Washington\nsites. Which command must be configured on the Atlanta and Washington\nrouters so that both sites are able to reach the loopback2 interface on\nthe New York router?.",
    "thai": "จากรูป ต้องตั้งคำสั่งใดบน Atlanta และ Washington เพื่อให้ไปถึง loopback2 ของ\nNew York ได้?",
    "choices": {
      "A": "ipv6 route 0/0 Serial 0/0/0",
      "B": "ipv6 route =/0 2000::2",
      "C": "ipv6 route ::/0 Serial 0/0/1",
      "D": "ipv6 route ::/0 Serial 0/0/0",
      "E": "ip route 0.0.0.0.0.0.0.0 Serial 0/0/0"
    },
    "answer": [
      "D"
    ],
    "why": "ทั้ง Atlanta และ Washington ต้องมี IPv6 default route ชี้ออก serial ไป\nNew York เพื่อกลับไปถึง loopback2"
  },
  {
    "id": 327,
    "type": "single",
    "english": "Which network plane is centralized and manages routing\ndecisions?",
    "thai": "network plane ใดถูกรวมศูนย์และจัดการ routing decisions?",
    "choices": {
      "A": "data plane",
      "B": "management plane",
      "C": "policy plane",
      "D": "control plane"
    },
    "answer": [
      "D"
    ],
    "why": "control plane เป็นส่วนที่คำนวณและจัดการ routing decisions ส่วน data\nplane ใช้ส่ง packet จริง"
  },
  {
    "id": 328,
    "type": "single",
    "english": "What uses HTTP messages to transfer data to applications\nresiding on different hosts?",
    "thai": "อะไรใช้ HTTP messages เพื่อส่งข้อมูลไปยัง application บน host อื่น?",
    "choices": {
      "A": "OpenFlow",
      "B": "OpenStack",
      "C": "REST",
      "D": "OpFlex"
    },
    "answer": [
      "C"
    ],
    "why": "REST ใช้ HTTP methods/messages เช่น GET, POST, PUT, DELETE\nเพื่อแลกเปลี่ยนข้อมูลกับ application"
  },
  {
    "id": 329,
    "type": "single",
    "english": "What is a characteristic of RSA?",
    "thai": "คุณสมบัติของ RSA คืออะไร?",
    "choices": {
      "A": "It requires both sides to have identical keys.",
      "B": "It uses preshared keys for encryption.",
      "C": "It is.a private-key encryption algorithm.",
      "D": "It is a public-key cryptosystem."
    },
    "answer": [
      "D"
    ],
    "why": "RSA เป็น public-key cryptosystem ใช้ key pair ไม่ใช่ symmetric/private\nkey เดียวกันทั้งสองฝั่ง"
  },
  {
    "id": 330,
    "type": "multiple",
    "english": "Refer to the exhibit. Which two commands, when configured\non router R1, fulfill these requirements? (Choose two.) 1. Packets\ntoward the entire network 2001:db8:23::/64 must be forwarded through\nrouter R2. 2. Packets toward host 2001:db8:23::14 preferably must be\nforwarded through R3.",
    "thai": "จากรูป ต้องใส่คำสั่ง IPv6 route สองคำสั่งใดบน R1 เพื่อส่ง network ทั้งวงผ่าน R2\nและส่ง host 2001:db8:23::14 ผ่าน R3 เป็นหลัก?",
    "choices": {
      "A": "ipv6 route 2001:db8:23::/64 fd00:12::2",
      "B": "ipv6 route 2001:db8:23::14/64 fd00:12::2 200",
      "C": "ipv6 route 2001:db8:23::14/128 fd00:13::3",
      "D": "ipv6 route 2001:db8:23::/128 fd00:12::2",
      "E": "ipv6 route 2001:db8:23::14/64 fd00:12::2"
    },
    "answer": [
      "A",
      "C"
    ],
    "why": "route /64 ไปทั้ง network ต้องชี้ไป R2 ส่วน host เฉพาะตัวต้องใช้ /128 ชี้ไป R3\nเพื่อให้ longest prefix match ชนะ"
  },
  {
    "id": 331,
    "type": "single",
    "english": "Refer to the exhibit. Which change to the configuration on\nSwitch2 allows the two switches to establish an EtherChannel?",
    "thai": "จากรูป ต้องเปลี่ยน config ใดบน Switch2 เพื่อให้สอง switch สร้าง\nEtherChannel ได้?",
    "choices": {
      "A": "Change the LACP mode to desirable.",
      "B": "Change the LACP mode to active.",
      "C": "Change the protocol to EtherChannel mode on.",
      "D": "Change the protocol to PAgP and use auto mode."
    },
    "answer": [
      "B"
    ],
    "why": "LACP ต้องมีอย่างน้อยหนึ่งฝั่งเป็น active ถ้าทั้งสองฝั่ง passive จะไม่เริ่มสร้าง\nEtherChannel"
  },
  {
    "id": 332,
    "type": "single",
    "english": "Refer to the exhibit. With which metric does router R1\nlearn the route to host 172.16.0.202?",
    "thai": "จากรูป R1 เรียน route ไป host 172.16.0.202 ด้วย metric เท่าไร?",
    "choices": {
      "A": "32445",
      "B": "90",
      "C": "3184439",
      "D": "110"
    },
    "answer": [
      "A"
    ],
    "why": "ใน routing table ค่า metric ของ route อยู่ในวงเล็บหลัง administrative\ndistance เช่น [110/32445]"
  },
  {
    "id": 333,
    "type": "single",
    "english": "A network engineer is upgrading a small data center to host\nseveral new applications, including server backups that are expected to\naccount for up to 90% of the bandwidth during peak times. The data\ncenter connects to the MPLS network provider via a primary circuit and a\nsecondary circuit. How does the engineer inexpensively update the data\ncenter to avoid saturation of the primary circuit by traffic associated\nwith the backups?",
    "thai": "จะลดปัญหา backup traffic ทำให้ primary circuit เต็มแบบประหยัดได้อย่างไร?",
    "choices": {
      "A": "Configure a dedicated circuit for the backup traffic.",
      "B": "Assign traffic from the backup servers to a dedicated switch.",
      "C": "Place the backup servers in a dedicated VLAN.",
      "D": "Advertise a more specific route for the backup traffic via the\nsecondary circuit."
    },
    "answer": [
      "D"
    ],
    "why": "การ advertise more specific route ผ่าน secondary circuit ทำให้\nbackup traffic ถูกส่งไปเส้นทางรองโดยไม่ต้องเพิ่ม circuit ใหม่"
  },
  {
    "id": 334,
    "type": "single",
    "english": "Refer to the exhibit. Which set of commands must be applied to the two switches to configure an LACP Layer 2 EtherChannel?",
    "thai": "จากรูป ต้องใช้ command set ใดเพื่อสร้าง LACP Layer 2 EtherChannel?",
    "choices": {
      "A": "SW1(config)#interface range f0/13-14\nSW1(config-if-range}#channel-group 1 mode auto\nSW2(config)#interface range f0/13-14\nSW2(config-if-range}#channel-group 1 mode passive",
      "B": "SW1(config)#interface range f0/13-14\nSW1(config-if-range}#channel-group 1 mode on\nSW2(config)#interface range f0/13-14\nSW/2(config-if-range}#channel-group 1 mode passive",
      "C": "SW1(config)#interface range f0/13-14\nSW/1(config-if-range}#channel-group 1 mode active\nSW2(config)#interface range f0/13 -14\nSW2(config-if-range}#channel-group 1. mode passive",
      "D": "SW1(config)#interface range f0/13-14\nSW/1(config-if-range}#channel-group 1 mode desirable\nSW/2(config)#interface range f0/13-14\nSW/2(config-if-range}#channel-group 1 mode passive"
    },
    "answer": [
      "C"
    ],
    "why": "LACP ใช้ mode active/passive ได้ ส่วน auto/desirable เป็นของ PAgP และ\nmode on ไม่ใช้ negotiation"
  },
  {
    "id": 335,
    "type": "single",
    "english": "Which standard is required when more than one distribution\nsystem port and only one IP address are configured for a Cisco WLC?",
    "thai": "ถ้า WLC ใช้ distribution system ports มากกว่าหนึ่งพอร์ตแต่มี IP เดียว\nต้องใช้มาตรฐานใด?",
    "choices": {
      "A": "802.1d",
      "B": "802.3ad",
      "C": "802.1af",
      "D": "802.1q"
    },
    "answer": [
      "B"
    ],
    "why": "802.3ad คือมาตรฐาน Link Aggregation ใช้รวมหลาย distribution ports\nของ WLC เป็นกลุ่มเดียว"
  },
  {
    "id": 336,
    "type": "single",
    "english": "What is the primary purpose of the HSRP protocol?",
    "thai": "จุดประสงค์หลักของ HSRP คืออะไร?",
    "choices": {
      "A": "to discover the link-layer address associated with a given\ninternet-layer address",
      "B": "to establish a fault-tolerant default gateway when a router group\nloses a member.",
      "C": "to exchange MAC and ARP tables between two routers that are acting\nas.a single default gateway",
      "D": "to synchronize the routing table of two routers that are acting as a\nsingle default gateway"
    },
    "answer": [
      "B"
    ],
    "why": "HSRP สร้าง default gateway แบบ fault tolerant ให้ router group\nรับช่วงต่อเมื่อสมาชิกมีปัญหา"
  },
  {
    "id": 337,
    "type": "single",
    "english": "Which statement best describes the IPsec site-to-site VPN?",
    "thai": "ข้อความใดอธิบาย IPsec site-to-site VPN ได้ดีที่สุด?",
    "choices": {
      "A": "The VPN gateway performs Network Address Translation and then\ntransmits outbound traffic destined for the internet through a VPN\ntunnel.",
      "B": "The VPN provides remote access and connects individual users to the\nheadquarter network.",
      "C": "The VPN provides access to roaming users and establishes connection\nwith corporate IT resources.",
      "D": "The VPN gateway encapsulates and encrypts outbound traffic and\ntransmits it through a VPN tunnel over the internet to other end\ndevices."
    },
    "answer": [
      "D"
    ],
    "why": "site-to-site VPN เข้ารหัสและ encapsulate traffic ระหว่าง VPN gateway\nของแต่ละ site ผ่าน Internet"
  },
  {
    "id": 338,
    "type": "single",
    "english": "What is a characteristic of an SSID in wireless networks?",
    "thai": "คุณสมบัติของ SSID ใน wireless network คืออะไร?",
    "choices": {
      "A": "requires the use of PoE for functionality",
      "B": "may contain letters, numbers, and special characters",
      "C": "prevents network sniffing tools from obtaining data",
      "D": "allows easy file sharing between endpoints"
    },
    "answer": [
      "B"
    ],
    "why": "SSID เป็นชื่อ wireless network และสามารถมีตัวอักษร ตัวเลข หรืออักขระพิเศษได้"
  },
  {
    "id": 339,
    "type": "single",
    "english": "Which management-access connection allows the Cisco WLC to\ngenerate an SSL certificate for the GUI interface?",
    "thai": "การเชื่อมต่อ management แบบใดทำให้ Cisco WLC สร้าง SSL certificate สำหรับ\nGUI ได้?",
    "choices": {
      "A": "Secure Web Mode",
      "B": "HTTP",
      "C": "Telnet",
      "D": "Web Mode"
    },
    "answer": [
      "A"
    ],
    "why": "Secure Web Mode ใช้ HTTPS/SSL สำหรับ GUI จึงเกี่ยวกับการสร้าง SSL\ncertificate"
  },
  {
    "id": 340,
    "type": "single",
    "english": "Refer to the exhibit. If configuring a static default route\non the router with the ip route 0.0.0.0 0.0.0.0 10.13.0.1 120 command,\nhow does the router respond?",
    "thai": "จากรูป ถ้าเพิ่ม static default route ด้วย AD 120 router จะตอบสนองอย่างไร?",
    "choices": {
      "A": "It immediately replaces the existing OSPF route in the routing table\nwith the newly configured static route.",
      "B": "It ignores the new static route until the existing OSPF default route\nis removed.",
      "C": "It starts load-balancing traffic between the two default routes.",
      "D": "It starts sending traffic without a specific matching entry in the\nrouting table to GigabitEthernet0/1"
    },
    "answer": [
      "B"
    ],
    "why": "OSPF default route มี AD 110 ต่ำกว่า static route ที่ตั้ง AD 120 ดังนั้น\nrouter จะยังใช้ OSPF จนกว่า route นั้นหายไป"
  },
  {
    "id": 341,
    "type": "multiple",
    "english": "Which two command sequences must be configured on a switch to establish a Layer 3 EtherChannel with an open-standard protocol? (Choose two.)",
    "thai": "ต้องใช้ command sequence สองชุดใดเพื่อสร้าง Layer 3 EtherChannel ด้วย\nprotocol มาตรฐานเปิด?",
    "choices": {
      "A": "interface GigabitEthernet0/0/1\nchannel-group 10 mode auto",
      "B": "interface GigabitEthernet0/0/1\nchannel-group 10 mode on",
      "C": "interface port-channel 10\nno switchport\nip address 172.16.0.1 255.255.255.0",
      "D": "interface GigabitEthernet0/0/1\nchannel-group 10 mode active",
      "E": "interface port-channel 10\nswitchport\nswitchport mode trunk"
    },
    "answer": [
      "C",
      "D"
    ],
    "why": "Layer 3 EtherChannel ต้องสร้าง port-channel แบบ no switchport ใส่ IP\nและใช้ LACP mode active/passive ตามมาตรฐานเปิด"
  },
  {
    "id": 342,
    "type": "single",
    "english": "Refer to the exhibit. Shortly after SiteA was connected to\nSiteB over a new single-mode fiber path, users at SiteA report\nintermittent connectivity issues with applications hosted at SiteB. What\nis the cause of the intermittent connectivity issue?",
    "thai": "จากรูป หลังเชื่อม SiteA กับ SiteB ด้วย single-mode fiber แล้วเกิด\nintermittent connectivity สาเหตุคืออะไร?",
    "choices": {
      "A": "The sites were connected with the wrong cable type.",
      "B": "Interface errors are incrementing",
      "C": "An incorrect SFP media type was used at SiteA",
      "D": "High usage is causing high latency"
    },
    "answer": [
      "B"
    ],
    "why": "ค่า reliability ต่ำและอาการ intermittent ชี้ว่า interface errors\nกำลังเพิ่มขึ้น ไม่ใช่แค่ใช้ bandwidth สูง"
  },
  {
    "id": 343,
    "type": "single",
    "english": "In QoS, which prioritization method is appropriate for\ninteractive voice and video?",
    "thai": "ใน QoS วิธี prioritization ใดเหมาะกับ interactive voice และ video?",
    "choices": {
      "A": "expedited forwarding",
      "B": "round-robin scheduling",
      "C": "low-latency queuing",
      "D": "traffic policing"
    },
    "answer": [
      "C"
    ],
    "why": "low-latency queuing ให้ priority queue สำหรับ voice/video ที่ไวต่อ\ndelay และ jitter"
  },
  {
    "id": 344,
    "type": "single",
    "english": "Which HTTP status code is returned after a successful REST\nAPI request?",
    "thai": "หลัง REST API request สำเร็จ จะได้ HTTP status code ใด?",
    "choices": {
      "A": "301",
      "B": "404",
      "C": "500",
      "D": "200"
    },
    "answer": [
      "D"
    ],
    "why": "HTTP 200 หมายถึง request สำเร็จ ส่วน 301 redirect, 404 not found, 500\nserver error"
  },
  {
    "id": 345,
    "type": "single",
    "english": "Refer to the exhibit. Which route must be configured on R1\nso that OSPF routing is used when OSPF is up, but the server is still\nreachable when OSPF goes down?",
    "thai": "จากรูป ต้องตั้ง route ใดบน R1 ให้ใช้ OSPF เมื่อ OSPF ทำงาน และยังไปถึง server\nได้เมื่อ OSPF ล่ม?",
    "choices": {
      "A": "ip route 10:1.1.10.255.255.255.255 gi0/0 125",
      "B": "ip route 10.1.1.10 255.255.255.255 172.16.2.2 100",
      "C": "ip route 10.1.1.0 255.255.255.0 172.16.2.2 100",
      "D": "ip route 10.1.1.0 255.255.255.0 gi0/1 125"
    },
    "answer": [
      "D"
    ],
    "why": "ต้องใช้ floating static route ที่มี AD สูงกว่า OSPF เพื่อเป็น backup\nและชี้ออกลิงก์สำรองเมื่อ OSPF หายไป"
  },
  {
    "id": 346,
    "type": "single",
    "english": "Which communication interaction takes place when a\nsouthbound API is used?",
    "thai": "เมื่อใช้ southbound API การสื่อสารเกิดระหว่างส่วนใด?",
    "choices": {
      "A": "between the SDN controller and switches and routers on the network",
      "B": "between network applications and switches and routers on the network",
      "C": "between the SDN controller and PCs on the network",
      "D": "between the SDN controller and services and applications on the\nnetwork"
    },
    "answer": [
      "A"
    ],
    "why": "southbound API ใช้เชื่อม SDN controller ลงไปยัง network devices เช่น\nswitch/router"
  },
  {
    "id": 347,
    "type": "single",
    "english": "Refer to the exhibit. Which prefix does Router1 use for\ntraffic to Host A?",
    "thai": "จากรูป Router1 ใช้ prefix ใดสำหรับ traffic ไป Host A?",
    "choices": {
      "A": "10.10.10.0/28",
      "B": "10.10.13.144/28",
      "C": "10.10.13.208/29",
      "D": "10.10.30.0/25"
    },
    "answer": [
      "C"
    ],
    "why": "Host A อยู่ในช่วง 10.10.13.208/29 และ router เลือก longest prefix\nmatch ที่เฉพาะที่สุด"
  },
  {
    "id": 348,
    "type": "single",
    "english": "Refer to the exhibit. Router R1 currently is configured to\nuse R3 as the primary route to the Internet, and the route uses the\ndefault administrative distance settings. A network engineer must\nconfigure R1 so that it uses R2 as a backup, but only if R3 goes down.\nWhich command must the engineer configure on R1 so that it correctly\nuses R2 as a backup route, without changing the administrative distance\nconfiguration on the link to R3?",
    "thai": "จากรูป ต้องตั้งคำสั่งใดให้ R1 ใช้ R2 เป็น backup route เฉพาะตอน R3 ล่ม?",
    "choices": {
      "A": "ip route 0.0.0.0 0.0.0.0 209.165.200.226 1",
      "B": "ip route 0.0.0.0 0.0.0.0 g0/1 6",
      "C": "ip route 0.0.0.0 0.0.0.0 g0/1 1",
      "D": "ip route 0.0.0.0 0.0.0.0 209.165.201.5 10"
    },
    "answer": [
      "B"
    ],
    "why": "ต้องตั้ง floating static route ไปทาง R2 ด้วย AD สูงกว่าเส้นทางหลัก\nเพื่อใช้เป็น backup เมื่อ R3 ใช้ไม่ได้"
  },
  {
    "id": 349,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer is in the process\nof establishing IP connectivity between two sites. Routers R1 and R2 are\npartially configured with IP addressing. Both routers have the ability\nto access devices on their respective LANs. Which command set configures\nthe IP connectivity between devices located on both LANs in each site?",
    "thai": "จากรูป ต้องใช้ command set ใดเพื่อให้ LAN ของสอง site เชื่อมต่อกันได้?",
    "choices": {
      "A": "R1: ip route 0.0.0.0 0.0.0.0 209.165.200.226\nR2: ip route 0.0.0.0 0.0.0.0 209.165.200.225",
      "B": "R1: ip route 192.168.1.1 255.255.255.0 GigabitEthernet0/1\nR2: ip route 10.1.1.1 255.255.255.0 GigabitEthernet0/1",
      "C": "R1: ip route 192.168.1.0 255.255.255.0 GigabitEthernet0/0\nR2: ip route 10.1.1.1 255.255.255.0 GigabitEthernet0/0",
      "D": "R1: ip route 0.0.0.0 0.0.0.0 209.165.200.225\nR2: ip route 0.0.0.0 0.0.0.0 209.165.200.226"
    },
    "answer": [
      "A"
    ],
    "why": "แต่ละ router ต้องชี้ default route ไป next-hop ฝั่งตรงข้ามบน WAN จึงส่ง\ntraffic ข้าม site ได้"
  },
  {
    "id": 350,
    "type": "single",
    "english": "Refer to the exhibit. How does router R1 handle traffic to\nthe 172.16.1.4/30 subnet?",
    "thai": "จากรูป R1 จัดการ traffic ไป subnet 172.16.1.4/30 อย่างไร?",
    "choices": {
      "A": "It load-balances traffic over 172.16.9.5 and 172.16.4.4",
      "B": "It sends all traffic over the path via 172.16.4.4.",
      "C": "It sends all traffic over the path via 10.0.1.100.",
      "D": "It sends all traffic over the path via 172.16.9.5 using 172.16.4.4 as\na backup."
    },
    "answer": [
      "A"
    ],
    "why": "R1 มีเส้นทางไป subnet เดียวกันผ่าน next hop หลายตัวที่มีค่าเท่ากัน จึงทำ\nequal-cost load balancing"
  }
];

const exhibitImages = new Map(
  [301, 302, 308, 313, 314, 315, 316, 323, 324, 326, 330, 331, 332, 334, 340, 342, 345, 347, 348, 349, 350]
    .map((id) => [id, `assets/exhibits_clean_set7/q${String(id).padStart(3, "0")}.png`])
);
exhibitImages.set(316, "assets/exhibits_clean_set7/q316.png?v=20260701-json");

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
