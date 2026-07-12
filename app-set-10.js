const questions = [
  {
    "id": 451,
    "type": "single",
    "english": "Refer to the exhibit. All VLANs are present in the VLAN database. Which command sequence must be applied to complete the configuration?",
    "thai": "จากรูป VLAN ทุกตัวมีอยู่ใน database แล้ว ต้องใช้ command sequence ใดเพื่อ\nconfig ให้ครบ?",
    "choices": {
      "A": "interface FastEthernet0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 10,15",
      "B": "interface FastEthernet0/1\nswitchport mode access\nswitchport voice vlan 10",
      "C": "interface FastEthernet0/1\nswitchport trunk allowed vlan add 10\nvlan 10; private-vlan isolated",
      "D": "interface FastEthernet0/1\nswitchport trunk native vlan 10\nswitchport trunk allowed vlan 10,15"
    },
    "answer": [
      "B"
    ],
    "why": "พอร์ตเป็น access อยู่แล้วและต้องเพิ่ม voice VLAN 10 ให้ IP phone จึงใช้\nswitchport voice vlan 10"
  },
  {
    "id": 452,
    "type": "single",
    "english": "Which WAN topology has the highest degree of reliability?",
    "thai": "WAN topology แบบใดมีความน่าเชื่อถือสูงที่สุด?",
    "choices": {
      "A": "router-on-a-stick",
      "B": "point-to-point",
      "C": "hub-and-spoke",
      "D": "full mesh"
    },
    "answer": [
      "D"
    ],
    "why": "full mesh มีเส้นทางเชื่อมต่อหลายทางระหว่าง site ทำให้ทนต่อ link failure\nได้ดีที่สุด"
  },
  {
    "id": 453,
    "type": "single",
    "english": "What is a function of a southbound API?",
    "thai": "หน้าที่ของ southbound API คืออะไร?",
    "choices": {
      "A": "Manage flow control between an SDN controller and a switching fabric.",
      "B": "Use orchestration to provision a virtual server. configuration froma\nweb server.",
      "C": "Automate configuration changes between a server and a switching\nfabric.",
      "D": "Facilitate the information exchange between an SDN controller and\napplication."
    },
    "answer": [
      "A"
    ],
    "why": "southbound API ใช้สื่อสาร/ควบคุม flow ระหว่าง SDN controller กับ\nswitching fabric"
  },
  {
    "id": 454,
    "type": "single",
    "english": "Refer to the exhibit. Routers R1, R2, and R3 use a protocol\nto identify their neighbors IP addresses, hardware platforms, and\nsoftware versions. A network engineer must configure R2 to avoid sharing\nany neighbor information with R3, and maintain its relationship with R1.\nWhat action meets this requirement?",
    "thai": "จากรูป R2 ต้องไม่แชร์ข้อมูล neighbor กับ R3 แต่ยังคงความสัมพันธ์กับ R1\nต้องทำอย่างไร?",
    "choices": {
      "A": "Configure the no cdp enable command on g0/2.",
      "B": "Configure the no lldp run command globally.",
      "C": "Configure the no cdp run command globally.",
      "D": "Configure the no lldp receive command on g0/1."
    },
    "answer": [
      "A"
    ],
    "why": "CDP เป็น protocol ที่แสดงข้อมูล neighbor จึงปิด CDP เฉพาะ interface ไป R3\nเพื่อยังคง CDP กับ R1"
  },
  {
    "id": 455,
    "type": "single",
    "english": "How is noise defined in Wi-Fi?",
    "thai": "noise ใน Wi-Fi หมายถึงอะไร?",
    "choices": {
      "A": "measured difference between the desired Wi-Fi signal and an\ninterfering Wi-Fi signal",
      "B": "any interference that is not Wi-Fi traffic that degrades the desired\nsignal",
      "C": "signals from other Wi-Fi networks that interfere with the local\nsignal",
      "D": "ratio of signal-to-noise rating supplied by the wireless device"
    },
    "answer": [
      "B"
    ],
    "why": "noise คือสัญญาณรบกวนที่ไม่ใช่ Wi-Fi traffic และทำให้สัญญาณที่ต้องการแย่ลง"
  },
  {
    "id": 456,
    "type": "single",
    "english": "Refer to the exhibit. The engineer configured the VLANs on\nthe new AccSw2 switch. A router-on-a-stick is connected to both\nswitches. How must the ports be configured on AccSw2 to establish full\nconnectivity between the two switches and for Server1?",
    "thai": "จากรูป ต้อง config port บน AccSw2 อย่างไรให้ switch ทั้งสองและ Server1\nเชื่อมต่อกันครบ?",
    "choices": {
      "A": "interface GigabitEthernet1/1\nswitchport mode access\nswitchport access vlan 11\n!\ninterface GigabitEthernet1/24\nswitchport mode trunk",
      "B": "interface GigabitEthernet1/3\nswitchport mode access;\nswitchport access vlan 10\n!\ninterface GigabitEthernet1/24\nswitchport mode trunk\nswitchport trunk allowed vlan 2,10",
      "C": "interface GigabitEthernet1/1;\nswitchport access vlan 11;\n!\ninterface GigabitEthernet1/24\nswitchport mode trunk\nswitchport trunk allowed vlan 10,11",
      "D": "interface GigabitEthernet1/3\nswitchport mode access\n!\nswitchport access vlan 10\ninterface GigabitEthernet1/24\nswitchport mode trunk"
    },
    "answer": [
      "D"
    ],
    "why": "Server1 อยู่ VLAN 10 บน Gi1/3 และ uplink ไปอีก switch ต้องเป็น trunk\nเพื่อส่ง VLAN ข้าม switch"
  },
  {
    "id": 457,
    "type": "single",
    "english": "Which IPsec encryption mode is appropriate when the\ndestination of a packet differs from the security termination point?",
    "thai": "IPsec encryption mode ใดเหมาะเมื่อปลายทาง packet ต่างจากจุดสิ้นสุด\nsecurity?",
    "choices": {
      "A": "transport",
      "B": "main",
      "C": "tunnel",
      "D": "aggressive"
    },
    "answer": [
      "C"
    ],
    "why": "IPsec tunnel mode ใช้เมื่อปลายทาง traffic ไม่ใช่ security endpoint\nเพราะห่อ IP packet เดิมทั้งก้อน"
  },
  {
    "id": 458,
    "type": "single",
    "english": "Refer to the exhibit. Which switch becomes the root bridge?",
    "thai": "จากรูป switch ตัวใดจะเป็น root bridge?",
    "choices": {
      "A": "SW3\nbridge priority 53248\nMAC 02:aa:xx:xx:xx:xx",
      "B": "SW4\nbridge priority 32768\nMAC 07:20:00:00:xx:xx",
      "C": "SW2\nbridge priority 53248\nMAC 02:32:xx:xx:xx:xx",
      "D": "SW1\nbridge priority 32768\nMAC 0d:xx:xx:xx:xx:xx"
    },
    "answer": [
      "B"
    ],
    "why": "root bridge เลือกจาก priority ต่ำสุดก่อน ถ้าเท่ากันดู MAC ต่ำสุด SW4\nชนะในตัวเลือก"
  },
  {
    "id": 459,
    "type": "single",
    "english": "How does frame switching function on a switch?",
    "thai": "frame switching บน switch ทำงานอย่างไร?",
    "choices": {
      "A": "performs a lookup to learn the destination interface",
      "B": "inspects and drops frames from unknown destinations",
      "C": "populates the ARP table with the egress port",
      "D": "modifies frames that contain a known source VLAN"
    },
    "answer": [
      "A"
    ],
    "why": "switch ใช้ MAC table lookup เพื่อหา destination interface แล้วส่ง frame\nออกพอร์ตนั้น"
  },
  {
    "id": 460,
    "type": "multiple",
    "english": "Which two HTTP verbs does a REST-based API call use to\nupdate a resource? (Choose two.)",
    "thai": "HTTP verbs สองตัวใดใช้ update resource ใน REST API?",
    "choices": {
      "A": "PATCH",
      "B": "PUT",
      "C": "GET",
      "D": "POST",
      "E": "DELETE"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "PATCH ใช้แก้บางส่วน และ PUT ใช้ update/replace resource ใน REST API"
  },
  {
    "id": 461,
    "type": "single",
    "english": "How does WPA3 improve security?",
    "thai": "WPA3 ปรับปรุง security อย่างไร?",
    "choices": {
      "A": "It uses a 4-way handshake for authentication.",
      "B": "It uses SAE for authentication",
      "C": "It uses TKIP for encryption.",
      "D": "It uses RC4 for encryption."
    },
    "answer": [
      "B"
    ],
    "why": "WPA3 ใช้ SAE แทน PSK exchange แบบเดิม เพิ่มความปลอดภัยต่อการเดารหัสผ่าน"
  },
  {
    "id": 462,
    "type": "single",
    "english": "Refer to the exhibit. Which routes are configured with\ntheir default administrative distances?",
    "thai": "จากรูป route ใดถูก config ด้วย administrative distance ค่า default?",
    "choices": {
      "A": "EIGRP",
      "B": "Local",
      "C": "OSPF",
      "D": "RIP"
    },
    "answer": [
      "C"
    ],
    "why": "OSPF default administrative distance คือ 110 ซึ่งตรงกับ route OSPF ใน\noutput"
  },
  {
    "id": 463,
    "type": "single",
    "english": "Refer to the exhibit. Considering default routing protocol\nconfigurations were used, which routing protocol is used to learn the\n10.255.2.2/32 route?",
    "thai": "จากรูป ถ้าใช้ default routing protocol configuration route\n10.255.2.2/32 เรียนรู้จาก protocol ใด?",
    "choices": {
      "A": "OSPF",
      "B": "BGP",
      "C": "RIP",
      "D": "EIGRP"
    },
    "answer": [
      "D"
    ],
    "why": "route 10.255.2.2/32 แสดงค่า AD 90 ซึ่งเป็นค่า default ของ EIGRP\ninternal"
  },
  {
    "id": 464,
    "type": "single",
    "english": "Which AP mode is used in a wireless mesh deployment?",
    "thai": "AP mode ใดใช้ใน wireless mesh deployment?",
    "choices": {
      "A": "Monitor",
      "B": "Local",
      "C": "Bridge",
      "D": "FlexConnect"
    },
    "answer": [
      "C"
    ],
    "why": "wireless mesh ใช้ bridge mode เพื่อเชื่อม AP แบบ mesh/bridge"
  },
  {
    "id": 465,
    "type": "single",
    "english": "Refer to the exhibit. An engineer must configure\nGigabitEthernet1/1 to accommodate voice and data traffic. Which\nconfiguration accomplishes this?",
    "thai": "จากรูป ต้อง config Gi1/1 อย่างไรให้รองรับ voice และ data traffic?",
    "choices": {
      "A": "interface gigabitethernet1/1\nswitchport mode access\nswitchport voice vlan 300\nswitchport access vlan 400",
      "B": "interface gigabitethernet1/1\nswitchport mode trunk\nswitchport trunk vlan 300\nswitchport trunk vlan 400",
      "C": "interface gigabitethernet1/1\nswitchport mode access\nswitchport access vlan 300\nswitchport voice vlan 400",
      "D": "interface gigabitethernet1/1\nswitchport mode trunk\nswitchport trunk vlan 300\nswitchport voice vlan 400"
    },
    "answer": [
      "C"
    ],
    "why": "data VLAN คือ 300 และ voice VLAN คือ 400 บน access port เดียวกัน จึงใช้\naccess vlan 300 กับ voice vlan 400"
  },
  {
    "id": 466,
    "type": "single",
    "english": "What is the benefit of configuring PortFast on an\ninterface?",
    "thai": "ประโยชน์ของการตั้ง PortFast บน interface คืออะไร?",
    "choices": {
      "A": "The frames entering the interface are marked with higher priority and\nthen processed faster by a switch",
      "B": "After the cable is connected, the interface uses the fastest speed\nsetting available for that cable type.",
      "C": "Real-time voice and video frames entering the interface are processed\nfaster.",
      "D": "After the cable is connected, the interface is available faster to\nsend and receive user data."
    },
    "answer": [
      "D"
    ],
    "why": "PortFast ทำให้ access port เข้าสู่ forwarding เร็วขึ้นหลังเสียบสาย ลดเวลารอ\nSTP"
  },
  {
    "id": 467,
    "type": "single",
    "english": "Refer to the exhibit. A packet sourced from 10.10.10.32 is\ndestined for the Internet. What is the administrative distance for the\ndestination route?",
    "thai": "จากรูป packet จาก 10.10.10.32 ไป Internet ใช้ route ที่มี administrative\ndistance เท่าไร?",
    "choices": {
      "A": "0",
      "B": "1",
      "C": "32",
      "D": "2"
    },
    "answer": [
      "B"
    ],
    "why": "default route แสดง [1/0] ดังนั้น administrative distance คือ 1"
  },
  {
    "id": 468,
    "type": "single",
    "english": "Which action implements physical access control as part of\nthe security program of an organization?",
    "thai": "action ใดเป็น physical access control ใน security program?",
    "choices": {
      "A": "setting up IP cameras to monitor key infrastructure",
      "B": "configuringa password forthe console port",
      "C": "configuring enable passwords on network devices",
      "D": "backing up syslogs at a remote location"
    },
    "answer": [
      "A"
    ],
    "why": "IP camera ใช้ควบคุม/เฝ้าระวังการเข้าถึงพื้นที่จริง จัดเป็น physical access\ncontrol"
  },
  {
    "id": 469,
    "type": "single",
    "english": "Refer to the exhibit. Network services must be enabled on\ninterface Gi1/0/34. Which configuration meets the needs for this\nimplementation?",
    "thai": "จากรูป ต้องเปิดบริการ network บน Gi1/0/34 ด้วย config ใด?",
    "choices": {
      "A": "interface Gi1/0/34\nswitchport mode access\nswitchport access vlan 400\nswitchport voice vlan 4041",
      "B": "interface Gi1/0/34\nswitchport mode trunk\nswitchport trunk allowed native vlan 400\nswitchport voice vlan 4041",
      "C": "interface Gi1/0/34;\nswitchport mode access;\nswitchport access vlan 4041\nswitchport voice vlan 400",
      "D": "interface Gi1/0/34\nswitchport mode trunk\nswitchport trunk allowed vlan 400,4041\nswitchport voice vlan 4041"
    },
    "answer": [
      "A"
    ],
    "why": "data VLAN 400 และ voice VLAN 4041 ต้องตั้งบน access port\nเดียวกันตามโจทย์"
  },
  {
    "id": 470,
    "type": "single",
    "english": "An engineer needs to configure LLDP to send the port\ndescription type length value (TLV). What command sequence must be\nimplemented?",
    "thai": "ต้องใช้ command sequence ใดให้ LLDP ส่ง port description TLV?",
    "choices": {
      "A": "switch(config-if}#lldp port description",
      "B": "switch(config}#lldp port-description",
      "C": "switch(config-line}#lldp port-description",
      "D": "switch#lldp port-description"
    },
    "answer": [
      "B"
    ],
    "why": "port description TLV เป็น global LLDP TLV selection จึงใช้ lldp\nport-description"
  },
  {
    "id": 471,
    "type": "single",
    "english": "Awireless administrator has configured a WLAN, however, the\nclients need access to a less congested 5-GHz network for their voice\nquality. What action must be taken to meet the requirement?",
    "thai": "WLAN ต้องการให้ client ใช้ 5-GHz ที่แออัดน้อยกว่าเพื่อคุณภาพเสียง ต้องทำอะไร?",
    "choices": {
      "A": "enable RX-SOP",
      "B": "enable Band Select",
      "C": "enable AAA override",
      "D": "enable DTIM"
    },
    "answer": [
      "B"
    ],
    "why": "Band Select ช่วยผลัก client ที่รองรับไปใช้ย่าน 5 GHz ซึ่งมักแออัดน้อยกว่า"
  },
  {
    "id": 472,
    "type": "single",
    "english": "When deploying syslog, which severity level logs\ninformational messages?",
    "thai": "เมื่อ deploy syslog severity level ใด log informational messages?",
    "choices": {
      "A": "6",
      "B": "4",
      "C": "2",
      "D": "0"
    },
    "answer": [
      "A"
    ],
    "why": "syslog informational คือ severity level 6"
  },
  {
    "id": 473,
    "type": "single",
    "english": "Which type of hypervisor operates without an underlying OS\nto host virtual machines?",
    "thai": "hypervisor แบบใดทำงานโดยไม่มี OS อยู่ข้างใต้?",
    "choices": {
      "A": "Type3",
      "B": "Type 2",
      "C": "Type 12",
      "D": "Type 1"
    },
    "answer": [
      "D"
    ],
    "why": "Type 1 hypervisor ทำงานบน hardware โดยตรง ไม่ต้องมี host OS"
  },
  {
    "id": 474,
    "type": "single",
    "english": "Which port type supports the spanning-tree portfast command\nwithout additional configuration?",
    "thai": "port type ใดรองรับ spanning-tree portfast โดยไม่ต้อง config เพิ่ม?",
    "choices": {
      "A": "trunk ports",
      "B": "Layer 3 main Interfaces",
      "C": "Layer 3 subinterfaces",
      "D": "access ports"
    },
    "answer": [
      "D"
    ],
    "why": "PortFast ใช้กับ access ports โดยตรง ไม่ใช่ trunk หรือ Layer 3 port"
  },
  {
    "id": 475,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must update the\nconfiguration on Switch2 so that it sends LLDP packets every minute and\nthe information sent via LLDP is refreshed every 3 minutes. Which\nconfiguration must the engineer apply?",
    "thai": "จากรูป ต้องตั้ง Switch2 ให้ส่ง LLDP ทุก 1 นาที และ refresh ทุก 3 นาที ต้องใช้\nconfig ใด?",
    "choices": {
      "A": "Switch2(config)#lldp timer 1\nSwitch2(config)#lldp tlv-select 3",
      "B": "Switch2(config)# lldp timer 1\nSwitch2(config)#lldp holdtime 3",
      "C": "Switch2(config)# lldp timer 60\nSwitch2(config)#lldp tlv-select 180",
      "D": "Switch2(config)# lldp timer 60\nSwitch2(config)#lldp holdtime 180"
    },
    "answer": [
      "D"
    ],
    "why": "timer 60 คือส่งทุก 60 วินาที และ holdtime 180 คือ refresh/hold 3 นาที"
  },
  {
    "id": 476,
    "type": "single",
    "english": "Refer to the exhibit. A packet sourced from 10.10.10.1 is\ndestined for 10.10.8.14. What is the subnet mask of the destination\nroute?",
    "thai": "จากรูป packet ไป 10.10.8.14 ใช้ subnet mask ของ destination route\nอะไร?",
    "choices": {
      "A": "255.255.255.240",
      "B": "255.255.255.252",
      "C": "255.255.255.248",
      "D": "255.255.254.0"
    },
    "answer": [
      "A"
    ],
    "why": "10.10.8.14 อยู่ใน 10.10.8.0/28 ดังนั้น mask คือ 255.255.255.240"
  },
  {
    "id": 477,
    "type": "single",
    "english": "Which interface on the WLC is limited to one when LAG is in\nuse?",
    "thai": "เมื่อใช้ LAG บน WLC interface ใดถูกจำกัดให้มีได้หนึ่งตัว?",
    "choices": {
      "A": "virtual",
      "B": "trunk",
      "C": "AP-manager",
      "D": "service"
    },
    "answer": [
      "C"
    ],
    "why": "เมื่อใช้ LAG บน WLC จะมี AP-manager interface ได้จำกัดเพียงหนึ่งตัว"
  },
  {
    "id": 478,
    "type": "single",
    "english": "Refer to the exhibit. An administrator must configure\ninterfaces Gi1/1 and Gi1/3 on switch SW11. PC-1 and PC-2 must be placed\nin the Data VLAN, and Phone-1 must be placed in the Voice VLAN. Which\nconfiguration meets these requirements?",
    "thai": "จากรูป ต้อง config Gi1/1 และ Gi1/3 ให้ PC อยู่ Data VLAN และ Phone อยู่\nVoice VLAN อย่างไร?",
    "choices": {
      "A": "interface qicqabitethernet1/1\nswitchport mode access\nswitchport access vlan 8\n!\ninterface gigabitethernet1/3\nswitchport mode trunk\nswitchport trunk vlan 8\nswitchport voice vlan 9",
      "B": "interface gigabitethernet1/1\nswitchport mode access\nswitchport access vlan 8\n!\ninterface gigabitethernet1/3\nswitchport mode access\nswitchport voice vlan 8\nswitchport access vlan 9",
      "C": "interface gigabitethernet1/1\nswitchport mode access\nswitchport access vlan 8\n!\ninterface qiqabitethernet1/3\nswitchport mode access\nswitchport access vlan 8\nswitchport voice vlan 9",
      "D": "interface qiqabitethernet1/1\nL.switchport mode access\nswitchport access vlan 9\n!\ninterface gigabitethernet1/3\nswitchport mode trunk\nswitchport trunk vlan 8\nswitchport trunk vlan 9"
    },
    "answer": [
      "C"
    ],
    "why": "PC ทั้งสองอยู่ data VLAN 8 และ phone อยู่ voice VLAN 9 บนพอร์ต access"
  },
  {
    "id": 479,
    "type": "single",
    "english": "Refer to the exhibit. Site A was recently connected to-site\nB over a new single-mode fiber path. Users at site A report intermittent\nconnectivity issues with app",
    "thai": "จากรูป Site A ต่อ Site B ด้วย single-mode fiber ใหม่ แต่มี intermittent\nconnectivity สาเหตุคืออะไร?",
    "choices": {
      "A": "Physical network errors are being transmitted between the two sites.",
      "B": "Heavy usage is causing high latency.",
      "C": "An incorrect type of transceiver has been inserted into a device on\nthe lllink.",
      "D": "The wrong cable type was used to make the connection."
    },
    "answer": [
      "C"
    ],
    "why": "ใช้ single-mode path แต่เห็นอาการ intermittent หลังติดตั้งใหม่ สอดคล้องกับ\ntransceiver type ไม่ถูกต้อง"
  },
  {
    "id": 480,
    "type": "single",
    "english": "Refer to the exhibit. Switch A is newly configured. All\nVLANs are present in the VLAN database. The IP phone and PC A on Gi0/1\nmust be configured for the appropriate VLANs. Which command meets the\nrequirement?",
    "thai": "จากรูป Switch A ต้อง config IP phone และ PC A บน Gi0/1 ให้อยู่ VLAN\nที่ถูกต้องด้วยคำสั่งใด?",
    "choices": {
      "A": "SwitchA(config-if)#switchport mode access\nSwitchA(config-if)#switchport access vlan 50\nSwitchA(config-if)#switchport voice vlan 51",
      "B": "SwitchA(config-if)#switchport mode trunk\nSwitchA(config-if)#switchport trunk allowed vlan add 50,51\nSwitchA(config-if)#switchport voice vlan dot1p",
      "C": "SwitchA(config-if)#switchport mode access\nSwitchA(config-if)#switchport access vlan 50\nSwitchA(config-if)#switchport voice vlan untagged",
      "D": "SwitchA(config-if)#switchport mode trunk\nSwitchA(config-if)#switchport trunk allowed vlan 50,51\nSwitchA(config-if)#mls qos trust cos"
    },
    "answer": [
      "A"
    ],
    "why": "PC A ใช้ access VLAN 50 และ IP phone ใช้ voice VLAN 51 บนพอร์ต access"
  },
  {
    "id": 481,
    "type": "single",
    "english": "Refer to the exhibit. What is the next-hop IP address for\nR2 so that PC2 reaches the application server via EIGRP?",
    "thai": "จากรูป R2 ต้องใช้ next-hop IP ใดให้ PC2 ไปถึง application server ผ่าน\nEIGRP?",
    "choices": {
      "A": "10.10.10.5",
      "B": "10.10.10.6",
      "C": "192.168.20.1",
      "D": "192.168.30.1"
    },
    "answer": [
      "B"
    ],
    "why": "route ไป network ของ application server บน R2 ชี้ next-hop\n10.10.10.6 ผ่าน EIGRP"
  },
  {
    "id": 482,
    "type": "multiple",
    "english": "What are two reasons to configure PortFast on a switch port\nattached to an end host? (Choose two.)",
    "thai": "เหตุผลสองข้อในการตั้ง PortFast บน port ที่ต่อ end host คืออะไร?",
    "choices": {
      "A": "to limit the number of MAC addresses learned on the port to 1",
      "B": "to block another switch or host from communicating through the port",
      "C": "to protect the operation of the port from topology change processes",
      "D": "to enable the port to enter the forwarding state immediately when the\nhost boots up",
      "E": "to prevent the port from participating in Spanning Tree Protocol\noperations"
    },
    "answer": [
      "C",
      "D"
    ],
    "why": "PortFast ลดผลกระทบจาก topology change กับ end host และทำให้พอร์ตเข้า\nforwarding ทันที"
  },
  {
    "id": 483,
    "type": "single",
    "english": "Which WLC management connection type is vulnerable to\nman-in-the-middle attacks?",
    "thai": "WLC management connection type ใดเสี่ยงต่อ man-in-the-middle attack?",
    "choices": {
      "A": "Console",
      "B": "SSH",
      "C": "Telnet",
      "D": "HTTPS."
    },
    "answer": [
      "C"
    ],
    "why": "Telnet ส่งข้อมูลแบบไม่เข้ารหัส จึงเสี่ยง man-in-the-middle มากกว่า SSH/HTTPS"
  },
  {
    "id": 484,
    "type": "single",
    "english": "Refer to the exhibit. What is the metric of the route to\nthe 192.168.10.33 host?",
    "thai": "จากรูป metric ของ route ไป host 192.168.10.33 คือเท่าไร?",
    "choices": {
      "A": "110",
      "B": "193",
      "C": "192",
      "D": "84"
    },
    "answer": [
      "B"
    ],
    "why": "host 192.168.10.33 อยู่ใน route 192.168.10.32/28 ที่มี metric 193"
  },
  {
    "id": 485,
    "type": "single",
    "english": "What is represented in line 2 within this JSON schema?\n1 [\n2 {\"firewall\": \"FWmiami\", \"interface\": \"te0/0\"},\n3 {\"load balancer\": \"LBlondon\", \"interface\": \"fe0/0\"},\n4 {\"router\": \"R_atlanta\", \"interface\": \"e0/0\"}\n5 ]",
    "thai": "ใน JSON schema บรรทัดที่ 2 แทนสิ่งใด?",
    "choices": {
      "A": "object",
      "B": "key",
      "C": "array",
      "D": "value"
    },
    "answer": [
      "A"
    ],
    "why": "บรรทัดที่ 2 อยู่ในวงเล็บปีกกาและมี key-value หลายคู่ จึงเป็น JSON object"
  },
  {
    "id": 486,
    "type": "single",
    "english": "Which combination of methods satisfies the minimum security\nrequirements when a new multifactor authentication solution is deployed?",
    "thai": "วิธีใดเป็น minimum security สำหรับ multifactor authentication ใหม่?",
    "choices": {
      "A": "authorized USB dongle and mobile phone",
      "B": "fingerprint scanning and facial recognition",
      "C": "complex password and time-based one-time password",
      "D": "password of 8 to 15 characters and person al 12-digit PIN"
    },
    "answer": [
      "C"
    ],
    "why": "MFA ต้องใช้คนละ factor เช่น password ร่วมกับ time-based OTP"
  },
  {
    "id": 487,
    "type": "single",
    "english": "Which switch port configuration must be configured when\nconnected to an AP running in FlexConnect mode, and the WLANs use flex\nlocal switching?",
    "thai": "ถ้า AP ใช้ FlexConnect และ WLAN ใช้ local switching ต้อง config switch\nport แบบใด?",
    "choices": {
      "A": "trunk port with pruned VLANs.",
      "B": "access port with one VLAN",
      "C": "tagged port with MAC Filtering enable",
      "D": "Layer 3 port with an IP address"
    },
    "answer": [
      "A"
    ],
    "why": "FlexConnect local switching ต้องใช้ trunk/pruned VLANs เพื่อส่งหลาย\nWLAN/VLAN ผ่าน AP"
  },
  {
    "id": 488,
    "type": "single",
    "english": "What is the purpose of using First Hop Redundancy Protocol\non a specific subnet?",
    "thai": "จุดประสงค์ของ First Hop Redundancy Protocol บน subnet คืออะไร?",
    "choices": {
      "A": "sends the default route to the hosts on a network",
      "B": "ensures a loop-free physical topology",
      "C": "forwards multicast hello messages between routers",
      "D": "filters traffic based on destination IP addressing"
    },
    "answer": [
      "C"
    ],
    "why": "FHRP ใช้ hello/multicast ระหว่าง router เพื่อประสาน default gateway\nredundancy"
  },
  {
    "id": 489,
    "type": "single",
    "english": "What is the function of a controller in controller-based\nnetworking?",
    "thai": "controller ใน controller-based networking ทำหน้าที่อะไร?",
    "choices": {
      "A": "It serves as the centralized management point of an SDN architecture.",
      "B": "It centralizes the data plane for the network.",
      "C": "It is the card on a core router that maintains all routing decisions\nfor a campus.",
      "D": "It is a pair of core routers that maintain all routing decisions for\na campus."
    },
    "answer": [
      "A"
    ],
    "why": "controller เป็นจุดบริหารกลางของ SDN/controller-based architecture"
  },
  {
    "id": 490,
    "type": "single",
    "english": "Refer to the exhibit. What is the prefix length for the\nroute that Router1 will use to reach Host A?",
    "thai": "จากรูป Router1 จะใช้ prefix length ใดเพื่อไปถึง Host A?",
    "choices": {
      "A": "/27",
      "B": "/25",
      "C": "/28",
      "D": "/29"
    },
    "answer": [
      "D"
    ],
    "why": "Host A 10.10.13.214 match กับ 10.10.13.208/29 ซึ่งเป็น longest prefix"
  },
  {
    "id": 491,
    "type": "single",
    "english": "Which IP header field is changed by a Cisco device when QoS\nmarking is enabled?",
    "thai": "เมื่อเปิด QoS marking Cisco device เปลี่ยน field ใดใน IP header?",
    "choices": {
      "A": "Type of Service",
      "B": "ECN",
      "C": "DSCP",
      "D": "Header Checksum"
    },
    "answer": [
      "C"
    ],
    "why": "QoS marking เปลี่ยน DSCP/ToS field เพื่อจัดลำดับ traffic"
  },
  {
    "id": 492,
    "type": "multiple",
    "english": "Which two HTTP verbs does a REST-based API call use to\ncreate a resource? (Choose two.)",
    "thai": "HTTP verbs สองตัวใดใช้ create resource ใน REST API?",
    "choices": {
      "A": "GET",
      "B": "POST",
      "C": "DELETE",
      "D": "PATCH",
      "E": "PUT"
    },
    "answer": [
      "B",
      "E"
    ],
    "why": "POST ใช้สร้าง resource และ PUT สามารถสร้างหรือแทนที่ resource ตาม URI ได้"
  },
  {
    "id": 493,
    "type": "single",
    "english": "Which factor must be considered during the implementation\nof an IPsec VPN?",
    "thai": "ปัจจัยใดต้องพิจารณาเมื่อติดตั้ง IPsec VPN?",
    "choices": {
      "A": "|Psec transport mode leaves the Layer 4 header unencrypted for\ninspection.",
      "B": "In IPsec tunnel mode, the entire original IP datagram is encrypted.",
      "C": "In |Psec tunnel mode, only the IP payload is encrypted.",
      "D": "IPsec transport mode increases GRE tunnel security over tunnel mode."
    },
    "answer": [
      "B"
    ],
    "why": "IPsec tunnel mode เข้ารหัส original IP datagram ทั้งก้อน"
  },
  {
    "id": 494,
    "type": "single",
    "english": "What does the term \"split MAC\" refer to in a wireless\narchitecture?",
    "thai": "คำว่า split MAC ใน wireless architecture หมายถึงอะไร?",
    "choices": {
      "A": "divides data lllink layer functions between the AP and WLC",
      "B": "leverages two APs to handle control and data traffic",
      "C": "combines the management and control functions from the\ndata-forwarding functions",
      "D": "uses different MAC addresses for 2.4 GHz and 5 GHz bands on the same\nAP"
    },
    "answer": [
      "A"
    ],
    "why": "split MAC แบ่งหน้าที่ data-link ระหว่าง AP กับ WLC"
  },
  {
    "id": 495,
    "type": "single",
    "english": "Refer to the exhibit. What is the effect of this\nconfiguration?",
    "thai": "จากรูป config นี้มีผลอย่างไร?",
    "choices": {
      "A": "Egress traffic is passed only if the destination is a DHCP server.",
      "B": "The switch discards all ingress ARP traffic with invalid MAC-to-IP\naddress bindings",
      "C": "All ARP packets are dropped by the switch",
      "D": "Allingress and egress traffic is dropped because the interface is\nuntrusted."
    },
    "answer": [
      "B"
    ],
    "why": "Dynamic ARP Inspection จะ drop ARP ingress ที่ MAC-to-IP binding\nไม่ถูกต้อง"
  },
  {
    "id": 496,
    "type": "single",
    "english": "Refer to the exhibit. An engineer booted a new switch and\napplied this configuration via the console port. Which additional\nconfiguration must be applied to allow administrators to authenticate\ndirectly to enable privilege mode via Telnet using a local username and\npassword?",
    "thai": "จากรูป ต้องเพิ่ม config ใดให้ admin ใช้ local username/password เพื่อเข้า\nenable privilege ผ่าน Telnet ได้?",
    "choices": {
      "A": "R1(config)#username admin\nR1(config)#line vty 0 4\nR1(config)#password p@ss1234",
      "B": "username admin secret p@ss1234\nR1(config)#line vty 0 4\nR1(config)#login local\nR1(config)#enable secret p@ss1234",
      "C": "username admin privilege 15 secret p@ss1234\nline vty 0 4\nlogin local",
      "D": "R1(config)#username admin\nR1(config)#line vty 0 4\nR1(config)#password p@ss1234\nR1(config)#transport input telnet"
    },
    "answer": [
      "C"
    ],
    "why": "ต้องมี username privilege 15 พร้อม secret และให้ VTY ใช้ login local"
  },
  {
    "id": 497,
    "type": "single",
    "english": "Which technology must be implemented to configure network\ndevice monitoring with the highest security?",
    "thai": "เทคโนโลยีใดควรใช้สำหรับ monitor network device ด้วยความปลอดภัยสูงสุด?",
    "choices": {
      "A": "IPSLA",
      "B": "NetFlow",
      "C": "SNMPv3",
      "D": "Syslog"
    },
    "answer": [
      "C"
    ],
    "why": "SNMPv3 มี authentication/encryption จึงปลอดภัยที่สุดในตัวเลือกสำหรับ\nmonitoring"
  },
  {
    "id": 498,
    "type": "single",
    "english": "Which cipher is supported for wireless encryption only with\nthe WPA2 standard?",
    "thai": "cipher ใดรองรับ wireless encryption เฉพาะใน WPA2 standard?",
    "choices": {
      "A": "RC4",
      "B": "SHA",
      "C": "AES",
      "D": "AES256"
    },
    "answer": [
      "C"
    ],
    "why": "WPA2 ใช้ AES/CCMP เป็น cipher หลักสำหรับ wireless encryption"
  },
  {
    "id": 499,
    "type": "multiple",
    "english": "Refer to the exhibit. A network engineer started to\nconfigure port security on a new switch. These requirements must be\nmet: 1. MAC addresses must be learned dynamically. 2. Log messages must\nbe generated without disabling the interface when unwanted traffic is\nseen. Which two commands must be configured to complete this task?\n(Choose two.)",
    "thai": "จากรูป ต้องเพิ่มคำสั่งสองคำสั่งใดเพื่อให้ port security เรียน MAC แบบ dynamic\nและ log โดยไม่ปิด interface?",
    "choices": {
      "A": "SW(config-if}#switchport port-security mac-address sticky",
      "B": "SW(config-if}#switchport port-security violation restrict",
      "C": "SW(config-if}#switchport port-security mac-address 0010.00 XXX",
      "D": "SW(config-if}#switchport port-security maximum 2",
      "E": "SW(config-if}#switchport port-security violation shutdown,"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "sticky ให้เรียน MAC แบบ dynamic แล้วเก็บไว้ และ restrict จะ log/drop\nโดยไม่ shutdown port"
  },
  {
    "id": 500,
    "type": "single",
    "english": "Refer to the exhibit. Which router or router group are NTP\nclients?",
    "thai": "จากรูป router หรือกลุ่ม router ใดเป็น NTP clients?",
    "choices": {
      "A": "R1",
      "B": "R2 and R3",
      "C": "R1, R2, and R3",
      "D": "R1, R3, and R4"
    },
    "answer": [
      "C"
    ],
    "why": "R1, R2 และ R3 มีคำสั่ง ntp server จึงเป็น NTP clients ส่วน R4 เป็น ntp\nmaster"
  }
];

const exhibitImages = new Map(
  [451, 454, 456, 458, 462, 463, 465, 467, 469, 475, 476, 478, 479, 480, 481, 484, 490, 495, 496, 499, 500]
    .map((id) => [id, `assets/exhibits_clean_set10/q${String(id).padStart(3, "0")}.png`])
);
exhibitImages.set(451, "assets/exhibits_clean_set10/q451.png?v=20260705-crop");
exhibitImages.set(454, "assets/exhibits_clean_set10/q454.png?v=20260705-crop");
exhibitImages.set(456, "assets/exhibits_clean_set10/q456.png?v=20260705-crop");
exhibitImages.set(490, "assets/exhibits_clean_set10/q490.png?v=20260705-combined");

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
