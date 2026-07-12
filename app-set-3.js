const questions = [
  {
    "id": 101,
    "type": "single",
    "english": "Refer to the exhibit. An engineer must configure router R2 so it\nis elected as the DR on the WAN subnet. Which command sequence must be\nconfigured?",
    "thai": "คำสั่งใดตั้ง R2 ให้ถูกเลือกเป็น DR บน WAN subnet?",
    "choices": {
      "A": "interface gigabitethernet0/0\nip address 10.0.0.34 255.255.255.224\nip ospf priority 100",
      "B": "interface gigabitethernet0/0\nip address 10:0.1.1 255.255.255.0\nip ospf priority: 255",
      "C": "interface gigabitethernet0/0\nip address 10.0.1.1 255.255.255.224\nip ospf priority 98",
      "D": "interface gigabitethernet0/0\nip address 10.0.0.34 255.255.255.248\nip ospf priority 0"
    },
    "answer": [
      "A"
    ],
    "why": "DR election ใช้ OSPF priority สูงกว่าเป็นหลัก และ IP ต้องอยู่ใน subnet WAN\nเดียวกัน"
  },
  {
    "id": 102,
    "type": "single",
    "english": "A Cisco engineer notices that two OSPF neighbors are connected\nusing a crossover Ethernet cable. The neighbors are taking too long to\nbecome fully adjacent. Which command must be issued under the interface\nconfiguration on each router to reduce the time required for the\nadjacency to reach the FULL state?",
    "thai": "คำสั่งใดช่วยลดเวลาที่ OSPF ใช้จน neighbor เป็น FULL บน Ethernet\npoint-to-point?",
    "choices": {
      "A": "ip ospf priority 0",
      "B": "ip ospf network broadcast",
      "C": "ip ospf network point-to-point",
      "D": "ip ospf dead-interval 40"
    },
    "answer": [
      "C"
    ],
    "why": "Point-to-point network type ไม่ต้องเลือก DR/BDR จึงขึ้น adjacency\nได้เร็วกว่า broadcast"
  },
  {
    "id": 103,
    "type": "single",
    "english": "Which WPA mode uses PSK authentication?",
    "thai": "WPA mode ใดใช้ PSK authentication?",
    "choices": {
      "A": "Local",
      "B": "Enterprise",
      "C": "Client",
      "D": "Personal"
    },
    "answer": [
      "D"
    ],
    "why": "WPA/WPA2/WPA3 Personal ใช้ pre-shared key ส่วน Enterprise ใช้\n802.1X/RADIUS"
  },
  {
    "id": 104,
    "type": "multiple",
    "english": "Refer to the exhibit. Which two configurations must the engineer\napply on this network so that R1 becomes the DR? (Choose two.)",
    "thai": "config สองอย่างใดทำให้ R1 เป็น OSPF DR?",
    "choices": {
      "A": "R1(config}# interface fastethernet 0/0\nR1(config-if}# ip ospf priority 0",
      "B": "R3{(config}# interface fastethernet 0/0\nR3(config-iff# ip. ospf priority 0",
      "C": "Ri(config}# interface fastethernet 0/0\nR1(config-iff# ip ospf priority 200",
      "D": "R3{(config}# interface fastethernet 0/0\nR3(config-if}# ip ospf priority 200",
      "E": "R1(config}# router ospf 1\nR1(config-router}# router-id 192.168.100.1"
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "Priority 0 ทำให้ R3 ไม่ลงเลือก DR และ R1 priority สูงสุดจึงถูกเลือกเป็น DR"
  },
  {
    "id": 105,
    "type": "multiple",
    "english": "Refer to the exhibit. An engineer is creating a secure preshared\nkey-based SSID using WPA2 for a wireless network running on 2.4 GHz and\n5 GHz. Which two tasks must the engineer perform to complete the\nprocess? (Choose two.)",
    "thai": "งานสองอย่างใดทำให้ SSID แบบ PSK ปลอดภัยครบถ้วนบน 2.4/5 GHz?",
    "choices": {
      "A": "Select the AES option for Auth Key Management.",
      "B": "Select the AES (CCMP128) option for WPA2/WPA3 Encryption.",
      "C": "Select the WPA Policy option.",
      "D": "Select the PSK option for Auth Key Management."
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "PSK ต้องเลือก key management แบบ PSK และใช้ AES/CCMP เป็น encryption\nที่ปลอดภัย"
  },
  {
    "id": 106,
    "type": "single",
    "english": "Refer to the exhibit. The network engineer is configuring router\nR2 as a replacement router on the network. After the initial\nconfiguration is applied, it is determined that R2 failed to show R11 as\na neighbor. Which configuration must be applied to R2 to complete the\nOSPF configuration and enable it to establish the neighbor relationship\nwith R1?",
    "thai": "ต้องตั้งค่า OSPF ใดบน R2 ให้เป็น neighbor กับ R1?",
    "choices": {
      "A": "R2(configi# router ospf 1\nR2(config-router}# network 192.168.1.0 255.255.255.0 area 2\nR2(config-router)# network 10.1.1.0 255.255.255.255 area 2",
      "B": "R2(config)# interface g0/0/0\nR2(Config-if# ip ospf dead-interval 20",
      "C": "R2(config)# interface g0/0/0\nR2(config-if## ip ospf hello-interval 15\nR2(config-f}# ip ospf dead-interval 20",
      "D": "R2{config)# router ospf 1\nR2(config-router}# router-id 192.168.1.2"
    },
    "answer": [
      "C"
    ],
    "why": "OSPF neighbor ต้องมี hello/dead timers ตรงกัน ไม่งั้นไม่ขึ้น adjacency"
  },
  {
    "id": 107,
    "type": "single",
    "english": "An administrator must secure the WLC from receiving spoofed\nassociation requests. Which steps must be taken to configure the WLC to\nrestrict the requests and force the user to wait 10 ms to retry an\nassociation request?",
    "thai": "จะป้องกัน spoofed association request บน WLC และให้รอ retry 10\nms อย่างไร?",
    "choices": {
      "A": "Enable 802.1x Layer 2 security and set the Comeback timer to 10.",
      "B": "Enable MAC filtering and set the SA Query timeout to 10.",
      "C": "Enable the Protected Management Frame service and set the Comeback\ntimer to.10.",
      "D": "Enable Security Association Teardown Protection and set the SA Query\ntimeout to 10."
    },
    "answer": [
      "D"
    ],
    "why": "SA Query/teardown protection ใช้ป้องกัน management-frame spoofing\nและกำหนดเวลารอ retry ได้"
  },
  {
    "id": 108,
    "type": "single",
    "english": "Refer to the exhibit. What is the cause of poor performance on\nrouter R19?",
    "thai": "สาเหตุ performance แย่บน router R19 คืออะไร?",
    "choices": {
      "A": "speed and duplex mismatch",
      "B": "port oversubscription",
      "C": "excessive collisions",
      "D": "excessive CRC errors"
    },
    "answer": [
      "A"
    ],
    "why": "อาการ collision/CRC บน Ethernet มักชี้ไปที่ speed หรือ duplex mismatch"
  },
  {
    "id": 109,
    "type": "single",
    "english": "Which Cisco proprietary protocol ensures traffic recovers\nautomatically when the active gateway fails?",
    "thai": "protocol ของ Cisco ใดกู้ traffic อัตโนมัติเมื่อ active gateway ล่ม?",
    "choices": {
      "A": "HSRP.",
      "B": "FHRP.",
      "C": "SLB",
      "D": "VRRP"
    },
    "answer": [
      "A"
    ],
    "why": "HSRP เป็น Cisco proprietary FHRP ที่มี active/standby gateway"
  },
  {
    "id": 110,
    "type": "single",
    "english": "Refer to the exhibit All traffic enters the GPE router fom\ninterface Seral0/3 with an IP addrecs of 192.168.50.1. Web Waffc fom the\nWAN is destined for a LAN network where Seners are load-balanced. An IP\npacket with a destination address of the HTTP Virtual IP of\n192.168.1.260 must be forwarded. Which routing table entry does the\nrouter use?",
    "thai": "Router ใช้ routing entry ใดสำหรับ web traffic ไป virtual IP ใน\n192.168.1.x?",
    "choices": {
      "A": "192.168.1.224/27 via 192.168.15.5",
      "B": "192.168.1.128/25 via 192.168.13.3",
      "C": "192.168.1.192/26 via 192.168.14.4",
      "D": "192.168.1.0/24.via 192.168.12.2"
    },
    "answer": [
      "A"
    ],
    "why": "Router เลือก longest prefix match ที่ครอบคลุม destination มากที่สุด"
  },
  {
    "id": 111,
    "type": "single",
    "english": "What is the advantage of separating the control plane from the\ndata plane within an SDN network?",
    "thai": "ข้อดีของการแยก control plane กับ data plane ใน SDN คืออะไร?",
    "choices": {
      "A": "reduces cost",
      "B": "decreases overall network complexity",
      "C": "offloads the creation of virtual machines tothe data plane",
      "D": "limits data queries to the control plane"
    },
    "answer": [
      "B"
    ],
    "why": "SDN รวม control plane ไว้ที่ controller ทำให้บริหาร policy\nง่ายและลดความซับซ้อน"
  },
  {
    "id": 112,
    "type": "multiple",
    "english": "Refer to the exhibit. PV6 must be implemented on R1 to the ISP.\nThe uplink between R1 and the ISP must be configured with a manual\nassignment, and the LAN interface must be self provisioned. Both\nconnections must use the applicable IPV6 networks. Which two\nconfigurations must be applied to R1? (Choose two.)",
    "thai": "IPv6 config สองข้อใดใช้กับ WAN และ LAN ของ R1?",
    "choices": {
      "A": "interface Gi0/1\nipv6 address 2001:db8:0F 1B:FCCB:ACCE:FCED:ABCD:FA02:/127",
      "B": "interface Gi0/0\nipv6 address 2001:db8:0F1B:FCCB:ACCE:FCED:ABCD:FA03:/127",
      "C": "interface Gi0/0\nipv6 address 2001:db8:1:AFFF::/64 eui-64",
      "D": "interface Gi0/1\nipv6 address 2001:db8:0F 1B:FCCB:ACCE:FCED:ABCD:FA00:/127",
      "E": "interface Gi0/0\nipv6 address 2001:db8:0:AFFF-:/64 eui-64"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "WAN ต้องกำหนด IPv6 เองบน /127 ส่วน LAN ใช้ eui-64 เพื่อ self-provision\ninterface ID"
  },
  {
    "id": 113,
    "type": "single",
    "english": "Refer to the exhibit. The route for 10.220. 100.96/27 has been very unstable. The same route has four backups to routers A, B, C, and D via the respective methods. The routing protocol defaults for router Y have not been changed. When the current route for 10.220.100.96/27 becomes unavailable, which router will router Y use to route traffic to 10.220.100.96/27?",
    "thai": "ถ้า route 10.220.100.96/27 ใช้ไม่ได้ จะใช้ router สำรองใด?",
    "choices": {
      "A": "router B",
      "B": "router C",
      "C": "router D",
      "D": "router A"
    },
    "answer": [
      "A"
    ],
    "why": "หลังเส้นปัจจุบันหาย router จะเลือกเส้นสำรองที่มีค่า AD/metric ดีที่สุดตาม routing\ndefaults"
  },
  {
    "id": 114,
    "type": "single",
    "english": "Refer to the exhibit. What action establishes the OSPF neighbor relationship without forming an adjacency?",
    "thai": "ต้องทำอะไรให้ OSPF เป็น neighbor แต่ไม่ต้อง form adjacency?",
    "choices": {
      "A": "modify priority",
      "B": "modify network type",
      "C": "modify hello interval",
      "D": "modify process ID"
    },
    "answer": [
      "C"
    ],
    "why": "Hello/dead timer ต้องตรงกันก่อนจึงจะเป็น neighbor ได้ ส่วน network\nbroadcast อาจยังไม่ต้อง FULL ทุกตัวถ้าไม่ใช่ DR/BDR"
  },
  {
    "id": 115,
    "type": "single",
    "english": "An engineer requires a scratch interface to actively attempt\nto establish a trunk link with a neighbor switch. What command must be\nconfigured?",
    "thai": "คำสั่งใดให้ switch พยายามสร้าง trunk กับ neighbor แบบ active?",
    "choices": {
      "A": "switchport mode trunk",
      "B": "switchport mode dynamic auto",
      "C": "switchport mode dynamic desirable",
      "D": "switchport nonegotiate"
    },
    "answer": [
      "C"
    ],
    "why": "dynamic desirable จะเริ่ม DTP negotiation เพื่อสร้าง trunk"
  },
  {
    "id": 116,
    "type": "single",
    "english": "Which action does the router take as it forwards a packet through the network?",
    "thai": "Router เปลี่ยนค่าอะไรตอน forward packet?",
    "choices": {
      "A": "The router replaces the source and destination labels with the sending router interface label as a source and the next hop router label as a destination.",
      "B": "The router encapsulates the original packet and then includes a tag that identifies the source router MAC address and transmit transparently to the destination.",
      "C": "The router encapsulates the source and destination IP addresses with the sending router P address as the source and the neighbor IP address as the destination",
      "D": "The router replaces the original source and destination MAC addresses with the sending router MAC address as the source and neighbor MAC address. as the destination."
    },
    "answer": [
      "D"
    ],
    "why": "IP เดิมคงอยู่ แต่ Layer 2 frame จะถูก encapsulate ใหม่ด้วย MAC ของ\ninterface/next hop"
  },
  {
    "id": 117,
    "type": "single",
    "english": "A network engineer must implement an IPv6 configuration on the\nvian 2000 interface to create a routable locally-unique unicast address\nthat is blocked from being advertised to the internet. Which\nconfiguration must the engineer apply?",
    "thai": "IPv6 ใดเป็น unique local address ใช้ภายในและไม่ advertise\ninternet?",
    "choices": {
      "A": "interface vian 2000\nipv6 address #f00:0000:aaaa:.1234:2343/64",
      "B": "interface vian 2000\nipv6-address fc00:0000:aaaa:1234:1234:2343:1234/64",
      "C": "interface vian 2000\nipv6 address fd00::1234:2343/64",
      "D": "interface vian 2000\nipv6 address fe80:0000:aaaa::1234:2343/64"
    },
    "answer": [
      "C"
    ],
    "why": "Unique local IPv6 ใช้ prefix FC00::/7 โดยมักใช้ FD00::/8"
  },
  {
    "id": 118,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer started to configure two directly-connected routers as shown. Which command sequence must the engineer configure on R2 so that the two routers become OSPF neighbors?",
    "thai": "คำสั่งใดบน R2 ทำให้ router ที่ต่อกันตรง ๆ เป็น OSPF neighbor?",
    "choices": {
      "A": "router ospf 1\nnetwork 192.168.12.0 0.0.0.127 area 0",
      "B": "interface GigabitEthernet0/1\nip ospf 1 area 1",
      "C": "interface GigabitEthernet0/1\nip ospf 1 area 0",
      "D": "router ospf 1\nnetwork 192.168.12.10.0.0.0 area 1"
    },
    "answer": [
      "B"
    ],
    "why": "R1 ใช้ area 1 บน subnet เดียวกัน ดังนั้น R2 interface ต้องเข้า OSPF area 1\nด้วย"
  },
  {
    "id": 119,
    "type": "single",
    "english": "What is a practice that protects a network from VLAN hopping\nattacks?",
    "thai": "แนวทางใดช่วยป้องกัน VLAN hopping?",
    "choices": {
      "A": "Enable dynamic ARP inspection",
      "B": "Configure an ACL to prevent traffic from changing VLANs",
      "C": "Implement port security on intemet-facing VLANS",
      "D": "Assign all access ports to VLANs other than the native VLAN."
    },
    "answer": [
      "D"
    ],
    "why": "ไม่ใช้ native VLAN กับ access/user ports ช่วยลด double-tagging/VLAN\nhopping risk"
  },
  {
    "id": 120,
    "type": "single",
    "english": "What is the difference between 1000BASE-LX/LH and 1000BASE-ZX\ninterfaces?",
    "thai": "1000BASE-LX/LH ต่างจาก 1000BASE-ZX อย่างไร?",
    "choices": {
      "A": "1000BASE-LX/LH interoperates with multimode and single-mode fiber,\nand 1000BASE-ZX needs a conditioning patch cable with a multimode.",
      "B": "1000BASE-ZX interoperates with dual-rate 100M/1G.10Km SFP over\nmultimode fiber, and. 1000BASE-LX/LH supports only single-rate.",
      "C": "1000BASE-ZX is supported on links up to 1000km, and 1000BASE-LX/LH\noperates over links up to 70 km.",
      "D": "1000BASE-LX/LH is supported on links up to 10km, and 1000BASE-ZX\noperates over links up to 70 km."
    },
    "answer": [
      "D"
    ],
    "why": "ZX ออกแบบสำหรับระยะไกลกว่า LX/LH บน fiber"
  },
  {
    "id": 121,
    "type": "single",
    "english": "Refer to the exhibit. An engineer assigns IP addressing to the\ncurrent VLAN with three PCs. The configuration must also account for the\nexpansion of 30 addition al VLANs using the same Class C subnet for\nsubnetting and host count. Which command set fulfills the request while\nreserving address space for the expected growth?",
    "thai": "SVI IP config ใดเผื่อ subnet สำหรับ VLAN เพิ่มในอนาคต?",
    "choices": {
      "A": "Switch(config-interface)# vlan 10\nSwitch(config:if)# ip address 192.168.0.1 256.255.285.0",
      "B": "Switch(config)# interface vlan 10\nSwitch(config.if ) ip address 192.168.0.1255 256.266 252",
      "C": "Switch(config)# interface vlan 10\nSwitch(config-if}# ip address 192.168.0.1 255.255.255.128",
      "D": "Switch(config)# interface vlan 10\nSwitch(config-if)# ip address 192.168.0.1255.255.255.248"
    },
    "answer": [
      "D"
    ],
    "why": "/29 รองรับจำนวน host เล็ก ๆ ต่อ VLAN และแบ่ง /24 ออกได้หลาย subnet\nสำหรับ VLAN เพิ่ม"
  },
  {
    "id": 122,
    "type": "single",
    "english": "What is a function of the core and distribution layers in a\ncollapsed-core architecture?",
    "thai": "collapsed-core รวม core/distribution มีลักษณะอย่างไร?",
    "choices": {
      "A": "The router can support HSRP for Layer 2 redundancy in an IPv6\nnetwork.",
      "B": "The router must use IPv4 and IPv6 addresses at Layer 3.",
      "C": "The router operates on a single device or a redundant pair.",
      "D": "The core and distribution layers are deployed on two different\ndevices to enable failover."
    },
    "answer": [
      "A"
    ],
    "why": "collapsed-core ต้องรองรับ redundancy/failover ได้ และในโจทย์นี้เฉลยชี้ไปที่\nHSRP สำหรับทำ gateway redundancy"
  },
  {
    "id": 123,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer is adding another\nphysical interface as a new member to the existing Port-Channel1 bundle.\nWhich command set must be configured on the new interface to complete\nthe process?",
    "thai": "คำสั่งใดเพิ่ม physical interface เข้า Port-Channel1 แบบ Layer 3\nLACP?",
    "choices": {
      "A": "switchport mode trunk\nchannel-group mode active",
      "B": "no switchport\nchannel-group 1 mode on",
      "C": "no switchport\nchannel-group 1 mode active",
      "D": "switchport\nswitchport mode trunk"
    },
    "answer": [
      "C"
    ],
    "why": "Port-channel เป็น Layer 3 จึงต้อง no switchport และใช้ LACP active\nให้เข้ากลุ่ม 1"
  },
  {
    "id": 124,
    "type": "single",
    "english": "Refer to the exhibit. The SW1 and SW2 Gi0/0 ports have been\npreconfigured. An engineer is given these requirements:\n\n1. Allow all PCs to communicate with each other at Layer 3.\n\n2. Configure untagged traffic to use VLAN 5.\n\n3. Disable VLAN 1 from being used Which configuration set meets these\nrequirements?\n\nWhich configuration set meets these requirements?",
    "thai": "config ใดให้ PC คุยกัน Layer 3, untagged ใช้ VLAN 5 และไม่ใช้ VLAN\n1?",
    "choices": {
      "A": "SW1#\ninterface Gi0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\nswitchport trunk native vlan 5\ninterface Gi0/2\nswitchport mode access\nswitchport trunk allowed vlan 7,9,108\nSW2#\ninterface Gi0/1\nswitchport mode access\nno switchport access vlan 1\nswitchport access vlan 7\ninterface Gi0/7\nswitchport mode trunk\nswitchport trunk allowed vlan 7,9,108\nswitchport trunk native vlan 5",
      "B": "SW1#\ninterface Gi0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\ninterface Gi0/2\nswitchport mode trunk\nswitchport trunk allowed vlan 7,9,108\nSW2#\ninterface Gi0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 7\ninterface Gi0/7\nswitchport mode trunk.\nswitchport trunk allowed vlan 5,7,9,108",
      "C": "SW1#\ninterface Gi0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\nswitchport trunk native vlan 5\ninterface Gi0/2\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\nSW2#\ninterface Gi0/1\nswitchport mode access\nswitchport access vlan 7\ninterface Gi0/7\nswitchport made trunk\nswitchport trunk. allowed vlan 7,9,108",
      "D": "SW1#\ninterface Gi0/1\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\nswitchport trunk native vlan 5\ninterface Gi0/2\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\nSw2#\ninterface Gi0/1\nswitchport mode access\nswitchport access vlan 7\ninterface Gi0/7\nswitchport mode trunk\nswitchport trunk allowed vlan 5,7,9,108\nswitchport trunk native vlan 5"
    },
    "answer": [
      "D"
    ],
    "why": "ต้อง trunk VLAN ที่ใช้ทั้งหมดและตั้ง native VLAN เป็น 5 แทน VLAN 1"
  },
  {
    "id": 125,
    "type": "single",
    "english": "Which security program element helps protect against employees\nunintention ally leaking sensitive information via email?",
    "thai": "security program ใดช่วยกันพนักงานเผลอส่งข้อมูลลับทาง email?",
    "choices": {
      "A": "controlled internet access",
      "B": "workstation screen recordings",
      "C": "physical access controls",
      "D": "user awareness campaigns"
    },
    "answer": [
      "D"
    ],
    "why": "ปัญหานี้เกิดจากพฤติกรรมผู้ใช้ จึงต้องสร้าง awareness ให้รู้วิธีจัดการข้อมูลลับ"
  },
  {
    "id": 126,
    "type": "single",
    "english": "Refer to the exhibit. A TCP connection has been initiated and\nsourced from 10.54.21.20 to a server with a destination address of\n172.20.21.43. To which interface will the traffic be forwarded?",
    "thai": "Traffic ไป 172.20.21.43 จะออก interface ใด?",
    "choices": {
      "A": "Ethernet2/1/1",
      "B": "Ethernet2/0/0",
      "C": "Ethernet2/1/0",
      "D": "Ethernet1/0/0"
    },
    "answer": [
      "C"
    ],
    "why": "Destination 172.20.21.43 match route 172.20.20.0/23 จึงออก\nEthernet2/1/0"
  },
  {
    "id": 127,
    "type": "single",
    "english": "Refer to the exhibit. How was the prefix 192.168.0.0/30\nlearned by the router?",
    "thai": "prefix 192.168.0.0/30 ถูกเรียนรู้มาอย่างไร?",
    "choices": {
      "A": "via a directly connected route",
      "B": "via external EIGRP",
      "C": "via external OSPF type 1",
      "D": "via external OSPF type 2"
    },
    "answer": [
      "B"
    ],
    "why": "Routing table แสดง D EX ซึ่งหมายถึง EIGRP external"
  },
  {
    "id": 128,
    "type": "single",
    "english": "Refer to the exhibit. Inter-VLAN routing is configured on SW1. Client A is running Linux as an OS in VLAN 10 with a default gateway IP 10.0.0.1 but cannot ping client B in VLAN 20 running Windows. What action must be taken to verify that client A has the. correct IP settings?",
    "thai": "Client A ที่ใช้ Linux ตรวจ IP setting ได้อย่างไร?",
    "choices": {
      "A": "Run the ipconfig command on client A to confirm that its IP and subnet mask fall. within 255.254.0.0.",
      "B": "Run the ipconfig command on client A and ensure that the IP address is within the host range of 10.0.0.1-10.0.255.254.",
      "C": "Run the ipconfig command on client A to confirm that the subnet mask is set to 255.255.128.0.",
      "D": "Run the ipconfig command on client A to confirm that the correct 10.0.0.1 default gateway is used."
    },
    "answer": [
      "A"
    ],
    "why": "Linux ใช้ ifconfig/ip addr และ VLAN 10 ต้องมี IP/mask อยู่ใน subnet\nที่ถูกต้อง"
  },
  {
    "id": 129,
    "type": "single",
    "english": "Refer to the exhibit. Of the routes learned with dynamic\nrouting protocols, which has the least preferred metric?",
    "thai": "Protocol ใดมี metric ที่ least preferred?",
    "choices": {
      "A": "EIGRP",
      "B": "Local",
      "C": "RIP",
      "D": "OSPF"
    },
    "answer": [
      "C"
    ],
    "why": "ในตาราง RIP มีค่า metric/hop count สูงสุดเชิง preference เมื่อเทียบ\ndynamic routes ที่โจทย์ถาม"
  },
  {
    "id": 130,
    "type": "single",
    "english": "Refer to the exhibit. What is the value of the administrative\ndistance for the default gateway?",
    "thai": "ค่า AD ของ default gateway คือเท่าไร?",
    "choices": {
      "A": "0",
      "B": "10",
      "C": "1",
      "D": "110"
    },
    "answer": [
      "C"
    ],
    "why": "บรรทัด S* 0.0.0.0/0 [1/0] ตัวเลขแรกในวงเล็บคือ administrative distance"
  },
  {
    "id": 131,
    "type": "single",
    "english": "Refer to the exhibit. What is the administrative distance for\nthe advertised prefix that includes the host IP address 10.30.0.1?",
    "thai": "AD ของ prefix ที่ครอบคลุม host 10.30.0.1 คือเท่าไร?",
    "choices": {
      "A": "10.0.0.2",
      "B": "2",
      "C": "3",
      "D": "110"
    },
    "answer": [
      "D"
    ],
    "why": "Route 10.30.0.0/30 เป็น OSPF และใน [110/2] ค่า 110 คือ AD"
  },
  {
    "id": 132,
    "type": "single",
    "english": "Refer to the exhibit. Which interface does a packet take to\nreach the host address of 192. 168.18.16?",
    "thai": "Packet ไป 192.168.18.16 จะออก interface ใด?",
    "choices": {
      "A": "GigabitEthernet0/0",
      "B": "null 0",
      "C": "GigabitEthernet1/0",
      "D": "GigabitEthernet2/0"
    },
    "answer": [
      "C"
    ],
    "why": "192.168.18.16 อยู่ใน 192.168.18.0/27 ซึ่งเป็น prefix ที่เจาะจงสุดในตัวเลือก"
  },
  {
    "id": 133,
    "type": "single",
    "english": "Refer to the exhibit. The static routes were implemented on the border router. What is the next hop IP address for a ping sent to 172.16.153.154 from the border router?",
    "thai": "Next hop สำหรับ ping ไป 172.16.153.154 คืออะไร?",
    "choices": {
      "A": "10.65.65.56",
      "B": "1056.65.56",
      "C": "10.65.5665",
      "D": "10.65.6565"
    },
    "answer": [
      "A"
    ],
    "why": "Longest prefix match คือ route 172.16.153.0/24 ซึ่งชี้ next hop\n10.65.65.56"
  },
  {
    "id": 134,
    "type": "single",
    "english": "Refer to the exhibit An LACP EtherChannel between two directly\nconnected switches is in the configuration process. Which command must\nbe configured on switch SW2s Gi0/1-2 interfaces to establish the channel\nto SW1?",
    "thai": "คำสั่งใดบน SW2 Gi0/1-2 สร้าง LACP EtherChannel กับ SW1?",
    "choices": {
      "A": "channel-group 1 mode active",
      "B": "channel-group 1 mode desirable",
      "C": "channel-group 1 mode auto",
      "D": "channel-group 1 mode-on"
    },
    "answer": [
      "A"
    ],
    "why": "SW1 ใช้ LACP active แล้ว SW2 ใช้ active ได้เพื่อ negotiate channel"
  },
  {
    "id": 135,
    "type": "single",
    "english": "What is a characteristic of encryption in wireless networks?",
    "thai": "คุณสมบัติของ wireless encryption คืออะไร?",
    "choices": {
      "A": "uses integrity checks to identify forgery attacks",
      "B": "uses a unidirection al handshake for authentication",
      "C": "prevents intercepted data from being easily read",
      "D": "intercepts data threats before they attack a network"
    },
    "answer": [
      "C"
    ],
    "why": "Encryption ทำให้ข้อมูลที่ถูกดักจับอ่านไม่ได้หากไม่มี key"
  },
  {
    "id": 136,
    "type": "single",
    "english": "How does MAC learning function?",
    "thai": "MAC learning ทำงานอย่างไร?",
    "choices": {
      "A": "increases security on the management VLAN",
      "B": "restricts ports to a maximum of 10 dynamically-leamed addresses",
      "C": "associates the MAC address with the port.on which it is received",
      "D": "drops received MAC addresses not listed in the address table"
    },
    "answer": [
      "C"
    ],
    "why": "Switch เรียนรู้ source MAC แล้วผูกกับพอร์ตที่รับ frame เข้ามา"
  },
  {
    "id": 137,
    "type": "single",
    "english": "What is the primary purpose of the FlexConnect AP Mode?",
    "thai": "จุดประสงค์หลักของ FlexConnect AP mode คืออะไร?",
    "choices": {
      "A": "to enable fast transition for the authenticated clients",
      "B": "to enable local switching between VLAN and SSID.",
      "C": "to enable central switching per SSID basis via 802.60 trunking",
      "D": "to enable local authentication only for a locally switched SSID"
    },
    "answer": [
      "B"
    ],
    "why": "FlexConnect ให้ AP ที่สาขา switch traffic local ได้ตาม SSID/VLAN"
  },
  {
    "id": 138,
    "type": "single",
    "english": "Which interface configuration type is needed for a FlexConnect\nAP to support multiple WLANs using local switching?",
    "thai": "FlexConnect AP ที่ local switching หลาย WLAN ต้องใช้พอร์ตแบบใด?",
    "choices": {
      "A": "LAG port",
      "B": "default port",
      "C": "access port",
      "D": "trunk port"
    },
    "answer": [
      "D"
    ],
    "why": "หลาย WLAN/VLAN ต้องส่งหลาย VLAN ผ่านพอร์ตเดียว จึงใช้ trunk"
  },
  {
    "id": 139,
    "type": "single",
    "english": "Which role does Al play in monitoring network data flow?",
    "thai": "AI มีบทบาทอะไรในการ monitor network data flow?",
    "choices": {
      "A": "It simplifies traffic route mapping.",
      "B": "It enhances data packet delivery speeds.",
      "C": "It exclusively predicts device malfunctions",
      "D": "It analyzes patterns for anomaly detection"
    },
    "answer": [
      "D"
    ],
    "why": "AI/ML ตรวจ pattern ผิดปกติใน traffic เพื่อหา anomaly"
  },
  {
    "id": 140,
    "type": "single",
    "english": "Why are Al predictive models essential for network performance\ntuning?",
    "thai": "ทำไม predictive AI model สำคัญต่อ performance tuning?",
    "choices": {
      "A": "They project data storage metrics",
      "B": "They anticipate future traffic spikes.",
      "C": "They forecast standalone system optimization.",
      "D": "They estimate equipment refresh timelines"
    },
    "answer": [
      "B"
    ],
    "why": "การคาดการณ์ traffic spike ช่วยเตรียม capacity และปรับ performance\nล่วงหน้า"
  },
  {
    "id": 141,
    "type": "single",
    "english": "What is a characteristic of private IPv4 addressing?",
    "thai": "คุณสมบัติของ private IPv4 คืออะไร?",
    "choices": {
      "A": "used as the NAT outside global IP address",
      "B": "alleviates the shortage of IPv4-addresses",
      "C": "reduces the forwarding table on network routers",
      "D": "enables secure connectivity over the internet"
    },
    "answer": [
      "B"
    ],
    "why": "Private IPv4 ใช้ซ้ำภายในองค์กรได้ จึงช่วยลดความต้องการ public IPv4"
  },
  {
    "id": 142,
    "type": "single",
    "english": "How does network automation help reduce network downtime?",
    "thai": "Automation ช่วยลด downtime อย่างไร?",
    "choices": {
      "A": "Changes can be implemented in parallel across multiple devices at\nonce, which increases the speed of the change rate.",
      "B": "Configuration templates and testing can be built into implementation,\nwhich increases the success rate of a network change",
      "C": "By-using automation platforms with intent-based configuration, all\nchanges are checked for possible outages before being implemented",
      "D": "Emails can be generated based on when a network admin performs a\nnetwork change, which increases visibility"
    },
    "answer": [
      "B"
    ],
    "why": "Template และการทดสอบก่อน deploy ลด config ผิดและลด downtime จาก\nchange"
  },
  {
    "id": 143,
    "type": "single",
    "english": "Which AP mode wirelessly connects two separate network\nsegments each set up within a different campus building?",
    "thai": "AP mode ใดเชื่อม network สอง segment คนละอาคารแบบไร้สาย?",
    "choices": {
      "A": "bridge",
      "B": "point-to-point",
      "C": "mesh",
      "D": "local"
    },
    "answer": [
      "A"
    ],
    "why": "Bridge mode ใช้เชื่อมสอง LAN/network segment เข้าหากันผ่าน wireless"
  },
  {
    "id": 144,
    "type": "single",
    "english": "Which addition al component does Digest Authentication use\nwith credentials to form the response hash?",
    "thai": "Digest Authentication ใช้อะไรเพิ่มร่วมกับ credentials เพื่อสร้าง\nhash?",
    "choices": {
      "A": "client IP address",
      "B": "client user agent string",
      "C": "semer-generated nonce",
      "D": "seer SSL certificate"
    },
    "answer": [
      "C"
    ],
    "why": "Digest auth ใช้ nonce จาก server ร่วมกับ credential เพื่อสร้าง response\nhash"
  },
  {
    "id": 145,
    "type": "single",
    "english": "What is a characteristic of a Layer 2 switch?",
    "thai": "คุณสมบัติของ Layer 2 switch คืออะไร?",
    "choices": {
      "A": "uses routers to create collision domains",
      "B": "filters basedion a transport layer protocol",
      "C": "offers link bundling to servers",
      "D": "transfers all frames received to every connected device"
    },
    "answer": [
      "C"
    ],
    "why": "Layer 2 switch รองรับ EtherChannel/link aggregation ไปยัง server ได้"
  },
  {
    "id": 146,
    "type": "single",
    "english": "Which technology allows multiple operating systems to run a\nsingle physical server?",
    "thai": "เทคโนโลยีใดให้หลาย OS รันบน server เครื่องเดียว?",
    "choices": {
      "A": "cloud computing",
      "B": "virtualization",
      "C": "application hosting",
      "D": "containers"
    },
    "answer": [
      "B"
    ],
    "why": "Virtualization ใช้ hypervisor แบ่ง hardware ให้หลาย VM/OS"
  },
  {
    "id": 147,
    "type": "single",
    "english": "Anew DHCP server has been deployed in a corporate environment\nwith lease time set to eight hours. Which CMD command on a Windows-based\ndevice allows the engineer to verify the DHCP lease expiration?",
    "thai": "คำสั่ง Windows ใดดู DHCP lease expiration?",
    "choices": {
      "A": "ipconfig /all",
      "B": "ipconfig",
      "C": "ipconfig /displaydns",
      "D": "ipconfig /renew"
    },
    "answer": [
      "A"
    ],
    "why": "ipconfig /all แสดงรายละเอียด DHCP lease obtained/expires"
  },
  {
    "id": 148,
    "type": "single",
    "english": "Which security element uses a combination of one-time\npasswords, a login name, and a person al smartphone?",
    "thai": "security element ใดใช้ OTP, login name และ smartphone?",
    "choices": {
      "A": "attribute-based access control",
      "B": "multifactor authentication",
      "C": "software-definéd segmentation",
      "D": "rule-based access control"
    },
    "answer": [
      "B"
    ],
    "why": "มีหลาย factor เช่น something you know และ something you have"
  },
  {
    "id": 149,
    "type": "single",
    "english": "What is the total number of users permitted to simultaneously\nbrowse the controller management pages when using the Aireos GUI?",
    "thai": "AireOS GUI อนุญาตให้ผู้ใช้ browse management pages พร้อมกันได้กี่คน?",
    "choices": {
      "A": "2",
      "B": "8",
      "C": "5",
      "D": "9"
    },
    "answer": [
      "C"
    ],
    "why": "AireOS GUI จำกัดจำนวน session ผู้ดูแลพร้อมกันตามค่าที่โจทย์ให้"
  },
  {
    "id": 150,
    "type": "single",
    "english": "What is a characteristic of encryption in wireless networks?",
    "thai": "คุณสมบัติของ encryption ใน wireless network คืออะไร?",
    "choices": {
      "A": "uses policies to prevent unauthorized users",
      "B": "uses a dynamic password to connect to an Access Point",
      "C": "encodes data for authorized users",
      "D": "only works withthe 5Ghz frequency"
    },
    "answer": [
      "C"
    ],
    "why": "Encryption แปลงข้อมูลให้อ่านได้เฉพาะผู้มี key/สิทธิ์ที่ถูกต้อง"
  }
];

const exhibitImages = new Map(
  [101, 104, 105, 106, 108, 110, 112, 113, 114, 118, 121, 123, 124, 126, 127, 128, 129, 130, 131, 132, 133, 134]
    .map((id) => [id, `assets/exhibits_clean_set3/q${String(id).padStart(3, "0")}.png`])
);
exhibitImages.set(134, "assets/exhibits_clean_set3/q134.png?v=20260628-crop");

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
