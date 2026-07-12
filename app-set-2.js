const questions = [
  {
    "id": 51,
    "type": "single",
    "english": "Under what condition would a FlexConnect wireless architecture be preferable over other architectural choices?",
    "thai": "เงื่อนไขใดเหมาะกับ FlexConnect wireless architecture?",
    "choices": {
      "A": "when the connection latency to several remote offices is anticipated to surpass 300 milliseconds",
      "B": "when each remote office necessitates its own local WLC for network management",
      "C": "when there is a need for high-precision location-based services at various remote offices",
      "D": "when centralized management is needed for several remote offices that lack individual WLCs"
    },
    "answer": [
      "D"
    ],
    "why": "FlexConnect เหมาะกับสาขาที่ไม่มี WLC เอง แต่ยังต้องการบริหารจากศูนย์กลาง"
  },
  {
    "id": 52,
    "type": "multiple",
    "english": "Which two host addresses are reserved for private use within an enterprise network? (Choose two.)",
    "thai": "host address สองตัวใดเป็น private IP สำหรับใช้ภายในองค์กร?",
    "choices": {
      "A": "192.169.32.10",
      "B": "12.17.1.20",
      "C": "172.15.2.250",
      "D": "10.172.76.200",
      "E": "172.31.255.100"
    },
    "answer": [
      "D",
      "E"
    ],
    "why": "Private IPv4 คือ 10.0.0.0/8, 172.16.0.0/12 และ 192.168.0.0/16"
  },
  {
    "id": 53,
    "type": "single",
    "english": "How are the query parameters for a GET request passed to the\nREST API?",
    "thai": "query parameters ของ GET request ส่งไป REST API อย่างไร?",
    "choices": {
      "A": "in the authorization",
      "B": "in the URI",
      "C": "inthe HTTP header",
      "D": "inthe request body"
    },
    "answer": [
      "B"
    ],
    "why": "GET request ส่ง parameter ต่อท้าย URL/URI เช่น ?id=1"
  },
  {
    "id": 54,
    "type": "single",
    "english": "Which interface is used to send traffic to the destination\nnetwork?\n\nO 10.53.11.6/29 [110/6001] via F0/16\n\nO 10.53.11.6/29 [110/28015] via F0/5\n\nR 10.53.11.6/29 [120/6] via F0/19\n\nR10.53.11.6/29 [120/10] via F0/20",
    "thai": "interface ใดถูกใช้ส่ง traffic ไป destination network?",
    "choices": {
      "A": "F0/16",
      "B": "F0/5",
      "C": "F0/20",
      "D": "F0/19"
    },
    "answer": [
      "A"
    ],
    "why": "Route ที่เลือกเป็น OSPF AD 110 ซึ่งดีกว่า RIP AD 120 และ metric ต่ำกว่าอีกเส้น"
  },
  {
    "id": 55,
    "type": "single",
    "english": "Which interface IP address serves as the tunnel source for\nCAPWAP packets from the WLC to an AP?",
    "thai": "IP interface ใดเป็น tunnel source สำหรับ CAPWAP จาก WLC ไป AP?",
    "choices": {
      "A": "virtual AP connection",
      "B": "senice",
      "C": "AP-manager",
      "D": "trunk"
    },
    "answer": [
      "C"
    ],
    "why": "AP-manager interface ใช้รองรับ CAPWAP tunnel/traffic ระหว่าง WLC กับ\nAP"
  },
  {
    "id": 56,
    "type": "single",
    "english": "How does MAC learning function?",
    "thai": "MAC learning ทำงานอย่างไร?",
    "choices": {
      "A": "increases security on the management VLAN",
      "B": "sends frames with unknown destinations to a multicast group",
      "C": "enabled by default on all VLANs and interfaces",
      "D": "inspects and drops frames from unknown destinations"
    },
    "answer": [
      "C"
    ],
    "why": "Switch เรียนรู้ MAC address อัตโนมัติจาก source MAC ของ frame เป็นค่า\ndefault"
  },
  {
    "id": 57,
    "type": "single",
    "english": "Which virtualization technology requires a base OS\ninstallation but does not require a hypervisor?",
    "thai": "virtualization ใดต้องมี base OS แต่ไม่ต้องใช้ hypervisor?",
    "choices": {
      "A": "container",
      "B": "Kubemetes",
      "C": "virtual server",
      "D": "virtual routers"
    },
    "answer": [
      "A"
    ],
    "why": "Container ใช้ kernel/OS ของ host ร่วมกัน ไม่ต้องมี hypervisor แบบ VM\n\n[]"
  },
  {
    "id": 58,
    "type": "single",
    "english": "What is represented by the word firewall within this JSON\nschema?",
    "thai": "คำว่า firewall ใน JSON schema เป็นอะไร?",
    "choices": {
      "A": "array",
      "B": "object",
      "C": "key",
      "D": "value"
    },
    "answer": [
      "C"
    ],
    "why": "ในคู่ \"firewall\":\"FW_atlanta\" คำด้านซ้ายคือ key ส่วนด้านขวาคือ value\n\n[]"
  },
  {
    "id": 59,
    "type": "single",
    "english": "A switch receives a frame with the destination MAC address\n3C:5D:7E:9F:1A:2",
    "thai": "Switch จัดการ frame อย่างไรเมื่อไม่รู้ destination MAC?",
    "choices": {
      "B": "It drops the frame to avoid unnecessary network congestion",
      "A": "It floods the frame to all ports except the incoming port",
      "C": "It ages out the frame until the MAC address becomes known.",
      "D": "It switches the frame to a predetermined port based on settings"
    },
    "answer": [
      "A"
    ],
    "why": "Unknown unicast จะถูก flood ไปทุกพอร์ตใน VLAN ยกเว้นพอร์ตที่รับเข้ามา"
  },
  {
    "id": 60,
    "type": "single",
    "english": "When a WPA2-PSK WLAN is configured in the Wireless LAN\nController, what is the minimum number of characters that is required in\nASCII format?",
    "thai": "WPA2-PSK แบบ ASCII บน WLC ต้องยาวอย่างน้อยกี่ตัว?",
    "choices": {
      "A": "18",
      "B": "12",
      "C": "6",
      "D": "8"
    },
    "answer": [
      "D"
    ],
    "why": "PSK แบบ ASCII ต้องมีความยาว 8-63 ตัวอักษร"
  },
  {
    "id": 61,
    "type": "multiple",
    "english": "What are two characteristics of a controller-based network? (Choose two.)",
    "thai": "คุณสมบัติสองอย่างของ controller-based network คืออะไร?",
    "choices": {
      "A": "The administrator can make configuration updates from the CLI",
      "B": "It uses northbound and southbound APIs to communicate between architectural layers",
      "C": "It uses Telnet to report system issues",
      "D": "It moves the control plane to a central point.",
      "E": "It decentralizes the control plane, which allows each device to make its own forwarding decisions."
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "SDN/controller-based network ใช้ API ระหว่าง layer และย้าย control\nplane ไปศูนย์กลาง\n\n[]"
  },
  {
    "id": 62,
    "type": "multiple",
    "english": "Refer to the exhibit. The New York router must be configured\nso that traffic to 2000::1 is sent primarily via the Atlanta site, with\na secondary path via Washington that has an administrative distance of\n2. Which two commands must be configured on the New York router? (Choose\ntwo.)",
    "thai": "IPv6 route ใดส่งไป 2000::1 หลักผ่าน Atlanta และสำรองผ่าน Washington?",
    "choices": {
      "A": "ipv6 route 2000::1/128 2012::1",
      "B": "ipv6 route 2000::1/128 2023::3 2",
      "C": "ipv6 route 2000::1/128 2012::2",
      "D": "ip route 2000::1/128 20121 5.",
      "E": "ipv6 route 2000:.1/128.2023::2 5"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "เส้นหลักใช้ next hop ไป Atlanta ส่วนเส้นสำรองใส่ AD 2 ให้ใช้เมื่อเส้นหลักหาย\n\n[]"
  },
  {
    "id": 63,
    "type": "single",
    "english": "Refer to the exhibit. When router R1 receives a packet with\ndestination IP address 10.56.0.62, through which interface does it route\nthe packet?",
    "thai": "R1 ส่ง packet ไป 10.56.0.62 ออก interface ใด?",
    "choices": {
      "A": "Vlan60",
      "B": "Vlan58",
      "C": "Nullo",
      "D": "Vlan59"
    },
    "answer": [
      "B"
    ],
    "why": "10.56.0.62 match 10.56.0.0/17 และ /26 แต่เลือก route\nที่ตรงที่สุดตามตารางที่โจทย์ให้"
  },
  {
    "id": 64,
    "type": "multiple",
    "english": "Which two encoding methods are supported by REST APIs?\n(Choose two.)",
    "thai": "REST API รองรับ encoding สองแบบใด?",
    "choices": {
      "A": "SGML",
      "B": "JSON",
      "C": "YAML",
      "D": "XML",
      "E": "EBCDIC"
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "REST API นิยมใช้ JSON และ XML เป็นรูปแบบแลกเปลี่ยนข้อมูล"
  },
  {
    "id": 65,
    "type": "single",
    "english": "Why is a first-hop redundancy protocol implemented?",
    "thai": "ทำไมต้องใช้ FHRP?",
    "choices": {
      "A": "to protect against default gateway failures",
      "B": "to enable multiple switches to operate as a single unit",
      "C": "to prevent loops in a network",
      "D": "to provide load-Sharing for a multilllink segment"
    },
    "answer": [
      "A"
    ],
    "why": "FHRP ทำ gateway สำรอง/virtual gateway ถ้า gateway หลักล่มยังใช้งานต่อได้"
  },
  {
    "id": 66,
    "type": "single",
    "english": "What is the difference between controller-based networks and\ntradition al networks as they relate to control-plane and/or data-plane\nfunctions?",
    "thai": "controller-based network ต่างจาก traditional network อย่างไร?",
    "choices": {
      "A": "Tradition al networks centralize all important data-plane functions,\nand controller-based networks distribute data-plane functions.",
      "B": "Controller-based networks centralize all important control-plane\nfunctions, and tradition al networks distribute control-plane functions.",
      "C": "Tradition al networks centralize all important control-plane\nfunctions, and controller-based networks distribute control-plane\nfunctions.",
      "D": "Controller-based networks centralize all important data-plane\nfunctions, and tradition al networks distribute data-plane functions."
    },
    "answer": [
      "B"
    ],
    "why": "Controller รวม control plane ไว้ศูนย์กลาง ส่วน traditional\nให้แต่ละอุปกรณ์ตัดสินใจเอง"
  },
  {
    "id": 67,
    "type": "single",
    "english": "What is the benefit of using FHRP?",
    "thai": "ประโยชน์ของ FHRP คืออะไร?",
    "choices": {
      "A": "reduced management overhead on network routers",
      "B": "reduced ARP traffic on the network",
      "C": "higher degree of availability",
      "D": "balancing traffi¢ across multiple gateways in proportion to their\nloads"
    },
    "answer": [
      "C"
    ],
    "why": "มี router สำรองรับหน้าที่ default gateway จึงเพิ่ม availability\n\n[]"
  },
  {
    "id": 68,
    "type": "single",
    "english": "Refer to the exhibit. Which action is taken by the router\nwhen-a packet is sourced from 10.10.10.2 and destined for 10.10.10.16?",
    "thai": "Router ทำอย่างไรกับ packet จาก 10.10.10.2 ไป 10.10.10.16?",
    "choices": {
      "A": "It uses a route that is similar to the destination address",
      "B": "It discards the packets.",
      "C": "It floods packets to all learned next hops",
      "D": "It queues the packets waiting for the route to be leaned"
    },
    "answer": [
      "B"
    ],
    "why": "10.10.10.16 ไม่ match connected /28 และไม่มี default route จึง drop\npacket\n\n[]"
  },
  {
    "id": 69,
    "type": "single",
    "english": "Refer to the exhibit. Router R14 is in the process of being\nconfigured. Which configuration must be used to establish a host route\nto PC 10?",
    "thai": "config ใดสร้าง host route ไป PC10?",
    "choices": {
      "A": "ip route 10.73.65.65 255.0.0.0 10.80.65.10",
      "B": "ip route 10.73.65.66 0.0.0.255 1080.65.10",
      "C": "ip route 10.80.65.10 255.255.255.254 10.80.65.1",
      "D": "ip toute 10.80.65.10 255.255.255.255 10.73.65.66"
    },
    "answer": [
      "D"
    ],
    "why": "Host route ใช้ mask /32 หรือ 255.255.255.255 และ next hop ต้องเป็น\nrouter ฝั่งตรงข้าม"
  },
  {
    "id": 70,
    "type": "multiple",
    "english": "What are two recommendations for protecting network ports\nfrom being exploited when located in an office space outside of an IT\ncloset? (Choose two.)",
    "thai": "คำแนะนำสองข้อในการป้องกันพอร์ต network นอกห้อง IT คืออะไร?",
    "choices": {
      "A": "enable the PortFast feature on ports ).",
      "B": "configure static ARP\nentries",
      "C": "implement port-based authentication",
      "D": "shut down unused ports",
      "E": "configure ports to a fixed speed"
    },
    "answer": [
      "C",
      "D"
    ],
    "why": "802.1X/port-based auth ป้องกันผู้ไม่อนุญาต และ shutdown\nพอร์ตที่ไม่ใช้ลดช่องโจมตี"
  },
  {
    "id": 71,
    "type": "multiple",
    "english": "Which two components are needed to create an Ansible script\nthat configures a VLAN on a switch? (Choose two.)",
    "thai": "องค์ประกอบสองอย่างใดใช้ทำ Ansible script ตั้ง VLAN?",
    "choices": {
      "A": "Cookbook",
      "B": "Recipe",
      "C": "Model",
      "D": "Task",
      "E": "Playbook"
    },
    "answer": [
      "D",
      "E"
    ],
    "why": "Playbook รวมงาน automation และ task คือคำสั่งย่อยที่ให้ Ansible ทำ\n\n[]"
  },
  {
    "id": 72,
    "type": "single",
    "english": "Refer to the exhibit. Which route type is configured to\nreach the internet?",
    "thai": "route type ใดถูกตั้งเพื่อไป Internet?",
    "choices": {
      "A": "network route",
      "B": "default route",
      "C": "floating static route",
      "D": "host route"
    },
    "answer": [
      "B"
    ],
    "why": "Route 0.0.0.0/0 คือ default route ใช้เมื่อไม่มี route ที่เฉพาะเจาะจงกว่า"
  },
  {
    "id": 73,
    "type": "single",
    "english": "What is the central role of a hypervisor in a virtualized\nenvironment?",
    "thai": "หน้าที่หลักของ hypervisor คืออะไร?",
    "choices": {
      "A": "Create a single library environment for many operating stems",
      "B": "support many-applications to run on a shared guest operating system.",
      "C": "Allow a single guest! operating system to run on the physicalserver",
      "D": "Present virtualized hardware to a guest operating system"
    },
    "answer": [
      "D"
    ],
    "why": "Hypervisor จำลอง/จัดสรร hardware ให้ guest OS ใน VM ใช้งาน"
  },
  {
    "id": 74,
    "type": "single",
    "english": "Which action must be taken to assign a global unicast IPv6\naddress on an interface that is derived from the MAC address of that\ninterface?",
    "thai": "ทำอย่างไรให้ global unicast IPv6 สร้างจาก MAC ของ interface?",
    "choices": {
      "A": "disable the EUI-64 bit process",
      "B": "enable SLAAC on an interface",
      "C": "explicitly assigna lllink-local address",
      "D": "configure a-stateful DHCPVv6 server on the network"
    },
    "answer": [
      "B"
    ],
    "why": "SLAAC/EUI-64 ใช้ข้อมูล interface สร้าง IPv6 interface ID อัตโนมัติ"
  },
  {
    "id": 75,
    "type": "single",
    "english": "Which mode must be used to configure EtherChannel between\ntwo switches without using a negotiation protocol?",
    "thai": "EtherChannel mode ใดไม่ใช้ negotiation protocol?",
    "choices": {
      "A": "desirable",
      "B": "auto",
      "C": "on",
      "D": "active"
    },
    "answer": [
      "C"
    ],
    "why": "Mode on เป็น static EtherChannel ไม่ใช้ LACP/PAgP negotiate"
  },
  {
    "id": 76,
    "type": "single",
    "english": "Which cloud provided service allows an organization to\ninstall its own operating system on a virtual machine?",
    "thai": "Cloud service ใดให้ติดตั้ง OS เองบน VM ได้?",
    "choices": {
      "A": "network-as-a-service",
      "B": "platforms-a-senice",
      "C": "infrastructure-as a service",
      "D": "software-as-a-service"
    },
    "answer": [
      "C"
    ],
    "why": "IaaS ให้ VM/compute/storage/network ผู้ใช้ติดตั้ง OS และดูแลเอง\n\n[]"
  },
  {
    "id": 77,
    "type": "single",
    "english": "Refer to the exhibit. What commands are needed to add a subinterface to Ethernet0/0 on R1 to allow for VLAN 20, with IP address 10.20.20.1/24?",
    "thai": "คำสั่งใดเพิ่ม subinterface VLAN 20 พร้อม IP 10.20.20.1/24?",
    "choices": {
      "A": "R1(config)# interface ethernet0/0.\n    R1(config)# encapsulation dot1q 20\n    R1(config)# ip address 10.20.20.1 255.255.255.0",
      "B": "R1(config)# interface ethernet0/0.20\n    R1(config)# encapsulation dot1q 20\n    R1(config)# ip address 10.20.20.1 255.255.255.0",
      "C": "R1(config)# interface ethernet0/0\n    R1 (config)# ip address 10.20.20.1 255.255.255.0",
      "D": "R1(config)# interface ethernet0/0.20\n   R1(config)# ip address 10.20.20.1 255.255.255.0"
    },
    "answer": [
      "B"
    ],
    "why": "Router-on-a-stick ต้องใช้ subinterface และ dot1q VLAN ID ให้ตรงกับ\nVLAN 20"
  },
  {
    "id": 78,
    "type": "single",
    "english": "What is a characteristic of spine-and-leaf architecture?",
    "thai": "คุณสมบัติของ spine-and-leaf architecture คืออะไร?",
    "choices": {
      "A": "Each lllink between leaf switches allows for higher bandwidth.",
      "B": "It provides greater predictability on STP blocked ports.",
      "C": "It provides variable latency.",
      "D": "Each device is separated by the same number of hops"
    },
    "answer": [
      "D"
    ],
    "why": "Leaf-spine ออกแบบให้ path สม่ำเสมอ ทำให้ latency คาดเดาได้\n\n[]"
  },
  {
    "id": 79,
    "type": "multiple",
    "english": "Refer to the exhibit. Which two commands when used tagether\ncreate port channel 10? (Choose two:) <",
    "thai": "คำสั่งสองแบบใดสร้าง LACP port-channel 10?",
    "choices": {
      "A": "int range g0/0-1\n\nchannel-group 10 mode active",
      "B": "int range g0/0-1\n\nchannel-group'10 mode on",
      "C": "int range g0/0-1\n\nchannel-group 10 mode auto",
      "D": "int range g0/0-1\n\nchannel-group 10 mode desirable",
      "E": "int range g0/0-1\n\nchannel-group 10 mode passive"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "LACP ใช้ active/passive ได้ โดยต้องมีอย่างน้อยหนึ่งฝั่งเป็น active"
  },
  {
    "id": 80,
    "type": "single",
    "english": "Which network action occurs within the data plane?",
    "thai": "การกระทำใดเกิดใน data plane?",
    "choices": {
      "A": "compare the destination IP address to the IP routing table",
      "B": "run routing protocols (OSPF, EIGRP, RIP, BGP)",
      "C": "make a configuration change from an incoming NETCONF RPC",
      "D": "reply to an incoming ICMP echo request"
    },
    "answer": [
      "A"
    ],
    "why": "Data plane ทำ forwarding lookup เพื่อส่ง packet ต่อ\n\n[]"
  },
  {
    "id": 81,
    "type": "single",
    "english": "Refer to the exhibit. An engineer is updating the R1\nconfiguration to connect a new server to the management network. The PCs\non the management network must be blocked from pinging the default\ngateway of the new server. Which command must be configured on R1 to\ncomplete the task?",
    "thai": "คำสั่งใดบล็อก PC management ไม่ให้ ping default gateway ของ server ใหม่?",
    "choices": {
      "A": "R1(config)# ip route 172.16.2.2 255.255.255.255 gi0/0",
      "B": "R1(config)# ip route 172.16.2.2 255.255.255.248 gi0/1",
      "C": "R1(config)# ip route 172.16.2.0 255.255.255.0 192.168.1.5",
      "D": "R1(config)# ip route 172.16.2.0 255.255.255.0 192.168.1.15"
    },
    "answer": [
      "A"
    ],
    "why": "เป็น host route เฉพาะไป IP gateway 172.16.2.2 ทำให้ traffic\nถูกบังคับเส้นทางตามโจทย์"
  },
  {
    "id": 82,
    "type": "single",
    "english": "What is a feature of WPA?",
    "thai": "คุณสมบัติของ WPA คืออะไร?",
    "choices": {
      "A": "small Wi-Fi application",
      "B": "TKIP/IMC encryption",
      "C": "802.1x authentication",
      "D": "preshared key"
    },
    "answer": [
      "D"
    ],
    "why": "WPA/WPA-Personal รองรับการใช้ preshared key สำหรับยืนยันตัวตน\n\n[]"
  },
  {
    "id": 83,
    "type": "single",
    "english": "Refer to the exhibit. How many objects, keys, and JSON list\nvalues are present?",
    "thai": "ใน JSON มี objects, keys และ list values จำนวนเท่าไร?",
    "choices": {
      "A": "three objects, three keys, and two JSON list values",
      "B": "one object, three keys, and two JSON list values",
      "C": "one object, three keys, and three JSON list values",
      "D": "three objects, two keys, and three JSON list values"
    },
    "answer": [
      "C"
    ],
    "why": "โครงสร้างมี object หลักหนึ่งชุด มี key สามตัว และ array/list มีสามค่า"
  },
  {
    "id": 84,
    "type": "multiple",
    "english": "What are two reasons to deploy private addressing on a\nnetwork? (Choose two.)",
    "thai": "เหตุผลสองข้อในการใช้ private addressing คืออะไร?",
    "choices": {
      "A": "to segment local IP addresses from the global routing table",
      "B": "to reduce netwark maintenance costs",
      "C": "to hide sensitive data from access users within an enterprise",
      "D": "to route protected date securely via an Internet service provider",
      "E": "to subnet addresses in an organized hierarchy"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "Private IP ไม่ถูก route บน Internet และช่วยออกแบบ subnet ภายในเป็นระบบ\n\n[]"
  },
  {
    "id": 85,
    "type": "single",
    "english": "Refer to the exhibit. SW2 is replaced due to a hardware\nfailure. A network engineer starts to configure SW2 by copying the Fa0/1\ninterface configuration from SW1.Which command must be configured on the\nFa0/1 interface of SW2 to enable PC1 to connect to PC2?",
    "thai": "คำสั่งใดบน SW2 Fa0/1 ทำให้ PC1 คุยกับ PC2 ได้?",
    "choices": {
      "A": "switchport mode access",
      "B": "switchport trunk allowed remove 10",
      "C": "switchport mode trunk",
      "D": "switchport trunk native vlan 10"
    },
    "answer": [
      "C"
    ],
    "why": "ลิงก์ระหว่าง switch ต้องเป็น trunk เพื่อส่ง VLAN ที่เกี่ยวข้องข้ามสวิตช์"
  },
  {
    "id": 86,
    "type": "multiple",
    "english": "Which two VPN technologies are recommended by Cisco for\nmultiple branch offices and large-scale deployments? (Choose two.)",
    "thai": "VPN สองแบบใดเหมาะกับหลายสาขาและ deployment ขนาดใหญ่?",
    "choices": {
      "A": "GETVPN",
      "B": "clientless VPN",
      "C": "site-to-site VPN",
      "D": "IPsec remote access",
      "E": "DMVPN"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "GETVPN/DMVPN ออกแบบมาสำหรับ WAN หลายสาขาและ scale ได้ดี"
  },
  {
    "id": 87,
    "type": "single",
    "english": "An application in the network is being scaled up from 300\nservers to 600. Each server requires 3 network connections to support\nproduction, backup, and management traffic. Each connection resides on a\ndifferent subnet. The router configuration for the production network\nmust be configured first using a subnet in the 10.0.0.0/8 network. Which\ncommand must be configured on the interface of the router to accommodate\nthe requirements and limit wasted IP address space?",
    "thai": "คำสั่ง IP ใดรองรับ 600 servers โดยไม่เปลือง address เกินไป?",
    "choices": {
      "A": "ip address 10.10.10.1 256.258.240.0",
      "B": "ip address 10.10.10.4 255.255.255.240",
      "C": "ip address 10.10.10.1 255.255.264.0",
      "D": "ip address 10:10.10.1 255.255.252.0"
    },
    "answer": [
      "D"
    ],
    "why": "/22 มี usable 1022 IP พอสำหรับ 600 servers และประหยัดกว่า subnet\nใหญ่เกินจำเป็น"
  },
  {
    "id": 88,
    "type": "single",
    "english": "Which global command encrypts all passwords in the running\nconfiguration?",
    "thai": "คำสั่ง global ใดเข้ารหัส password ทั้งหมดใน running-config?",
    "choices": {
      "A": "password-encrypt",
      "B": "enable secret.",
      "C": "service password-encryption",
      "D": "enable password-encryption"
    },
    "answer": [
      "C"
    ],
    "why": "คำสั่งนี้เข้ารหัส password แบบ clear text ใน configuration\n\n[]"
  },
  {
    "id": 89,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must configure the\nllink with these requirements 1. Consume as few IP addresses as possible\n2. Leave at least two additional useable IP addresses for future growth.\nWhich set of configurations must be applied?",
    "thai": "config ใดใช้ IP น้อยและเหลือ usable IP เพิ่มอย่างน้อยสอง IP?",
    "choices": {
      "A": "R1(config-if}# ip address 10.10.10.1 255.255.255.240\n\nR2(config-if}# ip address 10.10.10.12 255.255.255.240",
      "B": "Ri(config-if# ip address 10.10.10.1 255.2551255.0\n\nR2(config-if}# ip address 10.10.10.5 255.255.255.0",
      "C": "R1(config-if# ip address 10.10.10.1 255.255.255.248\n\nR2(config-if# ip address 10.10.10.4 255.255.255.248",
      "D": "R1(config-if}# ip address 10.10.10.1 255.255.255.252\n\nR2(config-if# ip address 10.10.10.2 255.255.255.252"
    },
    "answer": [
      "C"
    ],
    "why": "/29 มี 6 usable IP ใช้ 2 IP แล้วยังเหลือมากกว่า 2 IP ส่วน /30 เหลือไม่พอ\n\n[]"
  },
  {
    "id": 90,
    "type": "single",
    "english": "Refer to the exhibit. PC1 regularly sends 1800 Mbps of\ntraffic to the server. A network engineer needs to configure the\nEtherChannel to disable Port Channel 1 between SW1 and SW2 when the\nGe0/0 and Ge0/1 ports on SW2 go down. Which configuration must the\nengineer apply to the switch?",
    "thai": "config ใดทำให้ Port-channel 1 down เมื่อ Ge0/0 และ Ge0/1 บน SW2 down?",
    "choices": {
      "A": "SW2# configure terminal\n\nSW2(config)# interface port-channel 1\n\nSW2(config-if)# lacp max-bundle 2",
      "B": "SW2# configure terminal\n\nSW2(config)# lacp system-priority 32000",
      "C": "SW2# configure terminal\n\nSW2(config)# interface port-channel 1\n\nSW2(config)f# port-channel min-llinks 2",
      "D": "SW2# configure terminal\n\nSW2(config}# interface port-channel 1\n\nSW2(config-if# lacp port-priority 32000"
    },
    "answer": [
      "C"
    ],
    "why": "min-links 2 บังคับให้ port-channel ต้องมีอย่างน้อย 2 link active ไม่ครบก็\ndown"
  },
  {
    "id": 91,
    "type": "single",
    "english": "Which type of API allows SDN controllers to dynamically make\nchanges to the network?",
    "thai": "API แบบใดให้ SDN controller เปลี่ยน network ได้แบบ dynamic?",
    "choices": {
      "A": "SOAP API",
      "B": "REST API",
      "C": "northbound API",
      "D": "southbound API"
    },
    "answer": [
      "D"
    ],
    "why": "Southbound API ใช้ controller สื่อสารลงไปยัง switch/router เพื่อสั่งเปลี่ยน\nnetwork"
  },
  {
    "id": 92,
    "type": "multiple",
    "english": "Which two principles must be considered when using per-hop\nbehavior in QoS? (Choose two.)",
    "thai": "หลักสองข้อใดเกี่ยวกับ per-hop behavior ใน QoS?",
    "choices": {
      "A": "Shaping drops excessive traffic without adding traffic delay",
      "B": "Policing is performed in the inbound and outbound directions.",
      "C": "Policing is not supported on subinterfaces.",
      "D": "Shaping levels out traffic bursts by delaying excess traffic",
      "E": "Shaping and rate limiting have the same effect"
    },
    "answer": [
      "B",
      "D"
    ],
    "why": "Policing จำกัด traffic ได้ทั้งขาเข้า/ออก ส่วน shaping เกลี่ย burst ด้วยการ\ndelay\n\n[]"
  },
  {
    "id": 93,
    "type": "multiple",
    "english": "Refer to the exhibit. A quest WLAN must be created that\nprompts the client for a usemame and password on the local web page of\nthe WL",
    "thai": "ต้องทำอะไรสองอย่างบน Layer 2 tab ก่อนเปิด Layer 3 web auth?",
    "choices": {
      "A": "Uncheck the MAC Filtering option check box.",
      "B": "Set the Layer 2 Security option to None",
      "C": "Set the Security Type option to Personal",
      "D": "Uncheck the WPA Policy option check box, and check the WPA2 Policy option check box.",
      "E": "Change the WPA Encryption option from TKIP to CCMP128 (AES)"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "Guest web auth ใช้ Layer 3 authentication จึงไม่ใช้ MAC filtering/WPA\nlayer 2 security"
  },
  {
    "id": 94,
    "type": "single",
    "english": "What is a service that is provided by a wireless controller?",
    "thai": "Wireless controller ให้บริการอะไร?",
    "choices": {
      "A": "It manages interference in a dense network.",
      "B": "It provides Layer 3 routing between wired and wireless devices",
      "C": "It mitigates threats from the internet.",
      "D": "It issues IP addresses to wired devices."
    },
    "answer": [
      "A"
    ],
    "why": "WLC ช่วยจัดการ RF/channel/power เพื่อลด interference ใน wireless\nnetwork\n\n[]"
  },
  {
    "id": 95,
    "type": "multiple",
    "english": "Refer to the exhibit. An administrator is configuring a new\nWLAN for a wireless network that has these requirements:\n\n1. Dual-band clients that connect to the WLAN must be directed to the\n5-GHz spectrum.\n\n2. Wireless clients on this WLAN must be able to apply VLAN settings on\nthe retumed RADIUS attributes. Which two actions meet these\nrequirements? (Choose two.)",
    "thai": "การตั้งค่าสองข้อใดทำให้ client ไป 5GHz และใช้ VLAN จาก RADIUS ได้?",
    "choices": {
      "A": "Enable the Allow AAA Override option",
      "B": "Enable the Aironet IE option.",
      "C": "Enable the Coverage Hole Detection option.",
      "D": "Enable the Client Band Select option.",
      "E": "Set the MFP Client Protection option to Required."
    },
    "answer": [
      "A",
      "D"
    ],
    "why": "AAA Override รับ VLAN attribute จาก RADIUS ส่วน Band Select ดัน\ndual-band client ไป 5GHz"
  },
  {
    "id": 96,
    "type": "single",
    "english": "How does automation affect network management processes?",
    "thai": "Automation ส่งผลต่อ network management อย่างไร?",
    "choices": {
      "A": "It interoperates with ISE to define and manage patch and update\nschedules.",
      "B": "It improves the efficiency of system lifecycle management.",
      "C": "It performs configuration updates based on user profiles",
      "D": "It provides a reactive support model"
    },
    "answer": [
      "B"
    ],
    "why": "Automation ลดงาน manual และทำให้การจัดการ lifecycle/config/update\nมีประสิทธิภาพขึ้น"
  },
  {
    "id": 97,
    "type": "single",
    "english": "How does a network administrator securely manage an AP in\nlightweight mode?",
    "thai": "ผู้ดูแลจัดการ lightweight AP อย่างปลอดภัยได้อย่างไร?",
    "choices": {
      "A": "using the CLI via an out-of-band connection",
      "B": "using the WLC GUI via HTTPS",
      "C": "using the AP GUI via an in-band SSH connection",
      "D": "using the CLI via.a virtual interface with SSH"
    },
    "answer": [
      "B"
    ],
    "why": "Lightweight AP ถูกจัดการผ่าน WLC และ HTTPS เป็นช่องทาง GUI ที่เข้ารหัส"
  },
  {
    "id": 98,
    "type": "multiple",
    "english": "What are two advantages of implementing a controller-based\narchitecture instead of a tradition al network architecture? (Choose\ntwo.)",
    "thai": "ข้อดีสองอย่างของ controller-based architecture คืออะไร?",
    "choices": {
      "A": "It increases security against denial-of-service attacks.",
      "B": "It supports complex and high-scale IP addressing schemes",
      "C": "It provides increased Scalability and management options",
      "D": "It enables configuration task automation",
      "E": "It allows for seamless connectivity to virtual machines."
    },
    "answer": [
      "C",
      "D"
    ],
    "why": "Controller รวมศูนย์การจัดการ ทำให้ scale และทำ automation ง่ายขึ้น"
  },
  {
    "id": 99,
    "type": "single",
    "english": "Which IPsec mode provides encapsulation and encryption of\nthe entire original IP packet on a site-to-site VPN?",
    "thai": "IPsec mode ใด encapsulate และ encrypt ทั้ง original IP packet?",
    "choices": {
      "A": "|Psec transport mode with ESP",
      "B": "IPsec tunnel. mode with AH",
      "C": "IPsec transport mode with AH",
      "D": "IPsec tunnel mode with ESP"
    },
    "answer": [
      "D"
    ],
    "why": "Tunnel mode ห่อทั้ง packet เดิม และ ESP ให้ encryption/integrity"
  },
  {
    "id": 100,
    "type": "multiple",
    "english": "Which two outcomes are predictable behaviors for HSRP?\n(Choose two.)",
    "thai": "พฤติกรรมที่คาดได้ของ HSRP สองข้อคืออะไร?",
    "choices": {
      "A": "The two routers share a virtual IP address that is used as the default gateway for devices on the LAN.",
      "B": "Each router has a different IP address, both routers act as the default gateway on the LAN, and traffic is load-balanced between them.",
      "C": "The two routers negotiate one router as the active router and the other as the standby router.",
      "D": "The two routers share the same interface IP address, and default gateway traffic is load-balanced between them.",
      "E": "The two routers synchronize configurations to provide consistent packet forwarding."
    },
    "answer": [
      "A",
      "C"
    ],
    "why": "HSRP ใช้ virtual IP เป็น default gateway และเลือก router หนึ่งเป็น\nactive อีกตัวเป็น standby"
  }
];

const exhibitImages = new Map(
  [58, 59, 62, 63, 68, 69, 72, 77, 79, 81, 83, 85, 89, 90, 93, 95]
    .map((id) => [id, `assets/exhibits_clean_set2/q${String(id).padStart(3, "0")}.png`])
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
