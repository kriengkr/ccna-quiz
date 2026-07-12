const questions = [
  {
    "id": 551,
    "type": "multiple",
    "english": "What are two benefits of controller-based networking?\n(Choose two.)",
    "thai": "ประโยชน์สองอย่างของ controller-based networking คืออะไร?",
    "choices": {
      "A": "allows for fewer network failures",
      "B": "reduces network configuration complexity",
      "C": "inflates software costs",
      "D": "increases network bandwidth usage",
      "E": "provides centralization of key IT functions"
    },
    "answer": [
      "B",
      "E"
    ],
    "why": "controller-based networking รวมการจัดการไว้ส่วนกลาง ทำให้ config\nง่ายขึ้นและรวม key IT functions ได้ดีขึ้น"
  },
  {
    "id": 552,
    "type": "single",
    "english": "What is the function of the controller in a\nsoftware-defined network?",
    "thai": "controller ใน software-defined network ทำหน้าที่อะไร?",
    "choices": {
      "A": "fragmenting and reassembling packets",
      "B": "forwarding packets",
      "C": "making routing decisions",
      "D": "multicast replication at the hardware level"
    },
    "answer": [
      "C"
    ],
    "why": "ใน SDN controller เป็น control plane ที่ตัดสินใจเส้นทาง/policy แล้วสั่ง\ndevice ให้ forward ตามนั้น"
  },
  {
    "id": 553,
    "type": "single",
    "english": "What is the function of a DNS zone transfer?",
    "thai": "DNS zone transfer มีหน้าที่อะไร?",
    "choices": {
      "A": "Copy DNS database files from a primary to secondary server.",
      "B": "Transfer domain registration from one registrar to another.",
      "C": "Modify DNS resource records for load-balancing.",
      "D": "Redirect traffic from one domain to another."
    },
    "answer": [
      "A"
    ],
    "why": "zone transfer คือการ copy DNS zone database จาก primary ไป\nsecondary DNS server"
  },
  {
    "id": 554,
    "type": "single",
    "english": "An engineer is configuring remote access to a router from\nIP subnet 10.139.58.0/28. The domain name, crypto keys, and SSH have\nbeen configured. Which configuration enables the traffic on the\ndestination router?",
    "thai": "ต้องเปิด remote access เข้า router จาก subnet 10.139.58.0/28 โดยตั้ง\ndomain, key และ SSH แล้ว config ใดอนุญาต traffic ได้?",
    "choices": {
      "A": "interface FastEthernet0/0\nip address 10:122.49.1 255.255.255.252\nip access-group 105 in ip access-list standard 105\npermit tcp 10.139.58.0 0.0.0.7 eq 22 host 10.122.49.1",
      "B": "interface FastEthernet0/0\nip address 10.122.49.1 255.255.255.240\naccess-group 120 in\nip access-list extended 120\npermittcp 10.139.58.0 255.255.255.248 any eq 22",
      "C": "interface FastEthernet0/0\nip address 10.122.49.1 255.255.255.252\nip access-group 110 in\nip access-list extended 110\npermit tcp.10.139.58.0 0.0.0.15 host 10.122.49.1 eq 22",
      "D": "interface FastEthernet0/0\nip address 10.122.49.1 255.255.255.248\nip access-group 10 in ip access-list standard 10\npermit udp 10.139.58.0 0.0.0.7 host 10.122.49.1 eq 22"
    },
    "answer": [
      "C"
    ],
    "why": "ต้องใช้ extended ACL permit TCP จาก subnet /28 ไป host ปลายทาง port\n22 แล้วผูก inbound ที่ interface"
  },
  {
    "id": 555,
    "type": "single",
    "english": "A network engineer starts to implement a new wireless LAN\nby configuring the authentication server and creating the dynamic\ninterface. What must be performed next to complete the basic\nconfiguration?",
    "thai": "เริ่มสร้าง wireless LAN โดยตั้ง authentication server และ dynamic\ninterface แล้ว ขั้นตอนถัดไปเพื่อจบ basic config คืออะไร?",
    "choices": {
      "A": "Enable Telnet and RADIUS access on the management interface.",
      "B": "Configure high availability and redundancy for the access points.",
      "C": "Create the new WLAN and bind the dynamic interface to it",
      "D": "Install the management interface and add the management IP"
    },
    "answer": [
      "C"
    ],
    "why": "หลังเตรียม authentication server และ dynamic interface แล้ว ต้องสร้าง\nWLAN และ bind interface เข้ากับ WLAN"
  },
  {
    "id": 556,
    "type": "single",
    "english": "What is the primary difference between AAA authentication\nand authorization?",
    "thai": "AAA authentication กับ authorization ต่างกันหลักๆ อย่างไร?",
    "choices": {
      "A": "Authentication identifies and verifies a user who is attempting to\naccess a system, and authorization controls the tasks the user can\nperform.",
      "B": "Authentication verifies a username and password, and authorization\nhandles the communication between the authentication agent and the user\ndatabase.",
      "C": "Authentication identifies a user who is attempting to access a\nsystem, and authorization validates the user's. password.",
      "D": "Authentication controls the system processes a user can access, and\nauthorization logs the activities the user initiates."
    },
    "answer": [
      "A"
    ],
    "why": "authentication ยืนยันตัวตน ส่วน authorization กำหนดว่าผู้ใช้นั้นทำอะไรได้บ้าง"
  },
  {
    "id": 557,
    "type": "multiple",
    "english": "Which two values or settings must be entered when\nconfiguring a new WLAN in the Cisco Wireless LAN Controller GUI? (Choose\ntwo.)",
    "thai": "ตอนสร้าง WLAN ใหม่ใน Cisco WLC GUI ต้องกรอกค่าหรือ setting สองอย่างใด?",
    "choices": {
      "A": "profile name",
      "B": "SSID",
      "C": "management interface settings",
      "D": "QoS settings",
      "E": "IP address of one or more access points"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "การสร้าง WLAN ใหม่ต้องมี profile name และ SSID เป็นค่าหลักก่อนจึงสร้าง WLAN\nได้"
  },
  {
    "id": 558,
    "type": "single",
    "english": "What does traffic shaping do?",
    "thai": "traffic shaping ทำอะไร?",
    "choices": {
      "A": "It organizes traffic into classes.",
      "B": "It modifies the QoS attributes of a packet",
      "C": "It sets QoS attributes within a packet.",
      "D": "It queues excess traffic."
    },
    "answer": [
      "D"
    ],
    "why": "traffic shaping จะ queue traffic ส่วนเกินแล้วปล่อยออกตาม rate ไม่ drop\nทันทีแบบ policing"
  },
  {
    "id": 559,
    "type": "multiple",
    "english": "What are two reasons to implement DHCP in a network?\n(Choose two.)",
    "thai": "เหตุผลสองอย่างที่ควรใช้ DHCP ใน network คืออะไร?",
    "choices": {
      "A": "control the length of time an IP address is used by a network device",
      "B": "access a website by name instead of by IP address",
      "C": "dynamic control over the best path to reach an IP address",
      "D": "reduce administration time in managing IP address ranges for clients",
      "E": "manually control and configure IP addresses on network devices"
    },
    "answer": [
      "A",
      "D"
    ],
    "why": "DHCP ช่วยกำหนด lease time และลดงาน admin ในการจัดการ IP address ของ\nclient"
  },
  {
    "id": 560,
    "type": "single",
    "english": "How are API keys used to enforce rate limiting?",
    "thai": "API key ใช้ enforce rate limiting อย่างไร?",
    "choices": {
      "A": "to uniquely identify each client application",
      "B": "to define the network path the API request should take",
      "C": "to encrypt data sent in the API request",
      "D": "to specify the type of data format the client prefers to receive"
    },
    "answer": [
      "A"
    ],
    "why": "API key ระบุ client application แต่ละตัว ทำให้ระบบนับ request และจำกัด\nrate แยกตาม client ได้"
  },
  {
    "id": 561,
    "type": "multiple",
    "english": "Which two features are provided by Ansible in network\nautomation? (Choose two.)",
    "thai": "Ansible ให้ feature สองอย่างใดใน network automation?",
    "choices": {
      "A": "uses YAML language",
      "B": "launches job templates using version control",
      "C": "pushes configurations to clients",
      "D": "supplies network credentials",
      "E": "offers agentless deployment"
    },
    "answer": [
      "A",
      "E"
    ],
    "why": "Ansible ใช้ YAML playbook และเป็น agentless จึงเหมาะกับ network\nautomation"
  },
  {
    "id": 562,
    "type": "multiple",
    "english": "Refer to the exhibit. What are the two steps an engineer\nmust take to provide the highest encryption and authentication using\ndomain credentials from LDAP? (Choose two.)",
    "thai": "จากรูป ถ้าต้องการ encryption และ authentication สูงสุดโดยใช้ domain\ncredentials จาก LDAP ต้องทำสองขั้นตอนใด?",
    "choices": {
      "A": "Select WPA+WPA2 on Layer 2 Security.",
      "B": "Select Static-WEP+802.1X on Layer 2 Security.",
      "C": "Select 802.1X from under Authentication Key Management.",
      "D": "Select WPA Policy with TKIP Encryption.",
      "E": "Select PSK under Authentication Key Management."
    },
    "answer": [
      "A",
      "C"
    ],
    "why": "WPA/WPA2 ให้ encryption ที่เหมาะสม และ 802.1X ใช้ domain/RADIUS\ncredentials สำหรับ authentication"
  },
  {
    "id": 563,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer configures the\nCisco WLC to authenticate local wireless clients against a RADIUS\nserver. Which action completes this contfiguration?",
    "thai": "จากรูป WLC จะ authenticate local wireless clients กับ RADIUS server\nต้องทำ action ใดให้ config สมบูรณ์?",
    "choices": {
      "A": "Enable the Network User option.",
      "B": "Disable the Server Status option:",
      "C": "Enable the Management option.",
      "D": "Enable the support for CoA option."
    },
    "answer": [
      "A"
    ],
    "why": "Network User option เปิดให้ RADIUS server ใช้ authenticate wireless\nclients ไม่ใช่ management user"
  },
  {
    "id": 564,
    "type": "single",
    "english": "Refer to the exhibit. Which address will the client contact\nto renew their IP address when the current lease expires?",
    "thai": "จากรูป เมื่อ lease หมด client จะติดต่อ address ใดเพื่อ renew IP address?",
    "choices": {
      "A": "192.168.25.254",
      "B": "192.168.25.103",
      "C": "192.168.25.100",
      "D": "192.168.25,1 [mines Re UTNE AMERY RAMEE TAS"
    },
    "answer": [
      "C"
    ],
    "why": "ตอน renew DHCP client จะติดต่อ DHCP server ที่แจก lease เดิม ซึ่งในรูปคือ\n192.168.25.100"
  },
  {
    "id": 565,
    "type": "single",
    "english": "How must a switch interface be configured when an AP is in\nFlexConnect mode?",
    "thai": "เมื่อ AP อยู่ใน FlexConnect mode ต้อง configure switch interface แบบใด?",
    "choices": {
      "A": "access port",
      "B": "trunk port.",
      "C": "PoE port",
      "D": "EtherChannel"
    },
    "answer": [
      "B"
    ],
    "why": "FlexConnect AP มักต้องส่งหลาย VLAN จึงต่อกับ switchport แบบ trunk"
  },
  {
    "id": 566,
    "type": "single",
    "english": "Which HTTP header is used by a client to tell a web server\nwhat type of data format it can accept in the server's response?",
    "thai": "HTTP header ใดที่ client ใช้บอก web server ว่ารับ data format แบบใดได้?",
    "choices": {
      "A": "Accept",
      "B": "Content-Type",
      "C": "Authorization",
      "D": "User-Agent"
    },
    "answer": [
      "A"
    ],
    "why": "Accept header บอก server ว่า client รับ response media type/format\nอะไรได้"
  },
  {
    "id": 567,
    "type": "single",
    "english": "Refer to the exhibit. To which device does Router1 send\npackets that are destined to host 10.10.13.165?",
    "thai": "จากรูป Router1 จะส่ง packet ที่ไป host 10.10.13.165 ไปยัง device ใด?",
    "choices": {
      "A": "Router4",
      "B": "Router5",
      "C": "Router3",
      "D": "Router2 [or € me ~ oe vx oe ~~ me"
    },
    "answer": [
      "C"
    ],
    "why": "ปลายทาง 10.10.13.165 match route 10.10.13.160/29 ที่ชี้ไป Router3 ตาม\nrouting table"
  },
  {
    "id": 568,
    "type": "single",
    "english": "Which security protocol is appropriate for a WPA3\nimplementation?",
    "thai": "security protocol ใดเหมาะกับ WPA3 implementation?",
    "choices": {
      "A": "MD5",
      "B": "CCMP",
      "C": "GCMP",
      "D": "TKIP"
    },
    "answer": [
      "C"
    ],
    "why": "WPA3 ใช้ GCMP เป็น cipher หลักที่ปลอดภัยกว่า TKIP/MD5"
  },
  {
    "id": 569,
    "type": "single",
    "english": "How does network automation help reduce network downtime?",
    "thai": "network automation ช่วยลด downtime อย่างไร?",
    "choices": {
      "A": "It prevents performance degradation by using automated scripts to\nperiodically restart networking devices.",
      "B": "It disables network security features during maintenance windows to\nspeed up changes and reduce downtime.",
      "C": "Itincreases the success rate of network changes by building templates\nand testing into implementation.",
      "D": "It delays applying critical patches until off-peak hours to avoid\ndisrupting users."
    },
    "answer": [
      "C"
    ],
    "why": "automation ใช้ template และการทดสอบก่อน deploy ทำให้ change\nสำเร็จมากขึ้นและลด downtime"
  },
  {
    "id": 570,
    "type": "single",
    "english": "What is the difference between SNMP traps and SNMP polling?",
    "thai": "SNMP trap กับ SNMP polling ต่างกันอย่างไร?",
    "choices": {
      "A": "SNWP traps are initiated by the network management system, and\nnetwork devices initiate SNMP polling.",
      "B": "SNMP traps.are initiated using a push model at the network device,\nand SNMP polling is initiated at the server.",
      "C": "SNMP traps send periodic updates via the MIB, and SNMP polling sends\ndata on demand",
      "D": "SNMP traps are used for proactive monitoring, and SNMP polling is\nused for reactive monitoring."
    },
    "answer": [
      "B"
    ],
    "why": "trap เป็น push จาก network device ส่วน polling เริ่มจาก server/NMS\nไปถาม device"
  },
  {
    "id": 571,
    "type": "single",
    "english": "Drag and drop the characteristics onto the corresponding\ndevice types. Which characteristics match Access Point and Wireless LAN\nController?",
    "thai": "จับคู่คุณสมบัติกับ device type ระหว่าง Access Point และ Wireless LAN\nController อย่างไร?",
    "choices": {
      "A": "ดูเฉลย / Drag-and-drop"
    },
    "answer": [
      "A"
    ],
    "why": "AP ทำงานกับสัญญาณวิทยุและบางรุ่นทำ workgroup bridge ได้ ส่วน WLC จัดการ\ntemplate/QoS และข้อมูล client/device group"
  },
  {
    "id": 572,
    "type": "single",
    "english": "How does machine learning strengthen the security measures\nof the network?",
    "thai": "machine learning ช่วยเสริมมาตรการ security ของ network อย่างไร?",
    "choices": {
      "A": "It manages firewall rule sets.",
      "B": "It improves real-time threat detection.",
      "C": "It controls VPN access permissions.",
      "D": "It enforces password complexity requirements."
    },
    "answer": [
      "B"
    ],
    "why": "machine learning วิเคราะห์ pattern ได้เร็ว ช่วยตรวจจับ threat แบบ\nreal-time"
  },
  {
    "id": 573,
    "type": "single",
    "english": "Refer to the exhibit. Which interface condition is occurring in this output?",
    "thai": "จาก output นี้ interface condition ใดกำลังเกิดขึ้น?",
    "choices": {
      "A": "broadcast storm",
      "B": "queueing",
      "C": "bad NIC",
      "D": "duplex mismatch ["
    },
    "answer": [
      "B"
    ],
    "why": "output มี input/output queue สูงและ drop จึงชี้ไปที่ปัญหา queueing"
  },
  {
    "id": 574,
    "type": "single",
    "english": "Which IPsec encryption mode is used for site-to-site VPNs?",
    "thai": "site-to-site VPN ใช้ IPsec encryption mode ใด?",
    "choices": {
      "A": "tunnel",
      "B": "transport",
      "C": "main",
      "D": "aggressive"
    },
    "answer": [
      "A"
    ],
    "why": "site-to-site VPN ใช้ tunnel mode เพื่อห่อ original IP packet ทั้งก้อน"
  },
  {
    "id": 575,
    "type": "single",
    "english": "Refer to the exhibit. A static default route is configured\non the router using the command ip route 0.0.0.0 0.0.0.0 10.13.0.1 120.\nHow does the router respond?",
    "thai": "จากรูป ตั้ง static default route ด้วย AD 120 แล้ว router ตอบสนองอย่างไร?",
    "choices": {
      "A": "Itignores the.new static route until the existing OSPF default route\nis removed",
      "B": "It immediately replaces the existing OSPF route in the routing table\nwith the newly configured static route",
      "C": "It starts load-balancing traffic between the two default routes.",
      "D": "It starts sending traffic without a specific matching entry in the\nrouting table to GigabitEthernet0/1"
    },
    "answer": [
      "B"
    ],
    "why": "static default route มี AD 120 สูงกว่า OSPF default route จึงไม่แทน\nroute เดิมจนกว่า OSPF route หาย"
  },
  {
    "id": 576,
    "type": "single",
    "english": "What is a function of a northbound API in an SDN\nenvironment?.",
    "thai": "northbound API ใน SDN environment ทำหน้าที่อะไร?",
    "choices": {
      "A": "It supports distributed processing for configuration.",
      "B": "It facilitates communication between controllers-and orchestration\nplatforms.",
      "C": "Itupgrades software and restores files.",
      "D": "It relies on global provisioning and configuration."
    },
    "answer": [
      "B"
    ],
    "why": "northbound API เชื่อม controller กับ orchestration/application\nplatform"
  },
  {
    "id": 577,
    "type": "single",
    "english": "Refer to the exhibit. What is represented by the curly\nbrackets in line 3 within this JSON schema?",
    "thai": "จากรูป curly brackets ใน line 3 ของ JSON schema แทนอะไร?",
    "choices": {
      "A": "array",
      "B": "value",
      "C": "key",
      "D": "object"
    },
    "answer": [
      "D"
    ],
    "why": "curly brackets ใน JSON แทน object ที่มี key-value pairs"
  },
  {
    "id": 578,
    "type": "single",
    "english": "Which role do predictive Al models play in network load\nbalancing?",
    "thai": "predictive AI model มีบทบาทอะไรใน network load balancing?",
    "choices": {
      "A": "They anticipate future traffic spikes.",
      "B": "They select correct cabling types for deployment.",
      "C": "They automate the assignment of IP addresses to devices.",
      "D": "They generate real-time reports on current bandwidth usage."
    },
    "answer": [
      "A"
    ],
    "why": "predictive AI คาดการณ์ traffic spike ล่วงหน้าเพื่อช่วย load balancing"
  },
  {
    "id": 579,
    "type": "multiple",
    "english": "Refer to the exhibit. The loopback interface of the Atlanta\nrouter must reach the loopback3 interface of the Washington router.\nWhich two static host routes must be configured on the New York router?\n(Choose two.)",
    "thai": "จากรูป ต้องตั้ง static host routes สองเส้นใดบน New York router เพื่อให้\nAtlanta loopback ไปถึง Washington loopback3?",
    "choices": {
      "A": "ipv6 route 2000::1/128 s0/0/1",
      "B": "ipv6 route 2000::1/128 2012::2",
      "C": "ipv6 route 2000::1/128 2012::1",
      "D": "ipv6 route 2000::3/128 s0/0/0",
      "E": "ipv6 route 2000::3/128 2023::3"
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "ต้อง route ไป loopback ของแต่ละฝั่งผ่าน next-hop serial ที่ถูกต้องของ New\nYork ไป Atlanta และ Washington"
  },
  {
    "id": 580,
    "type": "single",
    "english": "Which IPsec mode provides encapsulation and encryption of\nthe entire original IP packet on a site-to-site VPN?",
    "thai": "IPsec mode ใด encapsulate และ encrypt original IP packet ทั้งหมดใน\nsite-to-site VPN?",
    "choices": {
      "A": "aggressive",
      "B": "transport",
      "C": "main",
      "D": "tunnel"
    },
    "answer": [
      "D"
    ],
    "why": "tunnel mode encrypt และ encapsulate original IP packet ทั้งหมด\nเหมาะกับ site-to-site VPN"
  },
  {
    "id": 581,
    "type": "single",
    "english": "Refer to the exhibit. What does the host do when the status\nof the IP address is \"Preferred\"?",
    "thai": "จากรูป เมื่อสถานะ IP address เป็น Preferred host จะทำอะไร?",
    "choices": {
      "A": "It prefers a pool of addresses when renewing the IPv4 host IP address",
      "B": "It requests the same IP address when it renews its lease.",
      "C": "It forces the DNS server to provide the same IPv4 address at each\nrenewal.",
      "D": "It continues to use a statically assigned IPv4 address."
    },
    "answer": [
      "B"
    ],
    "why": "Preferred DHCP address หมายถึง host ยังใช้ address นั้นได้และจะขอ\naddress เดิมเมื่อ renew lease"
  },
  {
    "id": 582,
    "type": "single",
    "english": "What is a characteristic of an SSID in wireless networks?",
    "thai": "SSID ใน wireless network มีคุณสมบัติอะไร?",
    "choices": {
      "A": "eliminates network piggybacking",
      "B": "requires the use of PoE for functionality",
      "C": "identifies a wireless network",
      "D": "allows easy file sharing between endpoints"
    },
    "answer": [
      "C"
    ],
    "why": "SSID คือชื่อ wireless network ที่ client ใช้เลือกเชื่อมต่อ"
  },
  {
    "id": 583,
    "type": "single",
    "english": "Which role do predictive Al models play in network load\nbalancing?",
    "thai": "predictive AI model มีบทบาทอะไรใน network load balancing?",
    "choices": {
      "A": "They anticipate future traffic spikes.",
      "B": "They select correct cabling types for deployment.",
      "C": "They generatereal-time reports on current bandwidth usage.",
      "D": "They automate the assignment of IP addresses to devices."
    },
    "answer": [
      "A"
    ],
    "why": "predictive AI คาดการณ์ traffic spike เพื่อช่วยกระจายโหลดก่อนเกิดคอขวด"
  },
  {
    "id": 584,
    "type": "single",
    "english": "What is the function of a northbound API in a network\narchitecture that separates the control and application layers?",
    "thai": "northbound API ใน architecture ที่แยก control กับ application layer\nทำหน้าที่อะไร?",
    "choices": {
      "A": "It supports distributed processing for configuration.",
      "B": "It upgrades software and restores files.",
      "C": "It provides a path between an SDN controller and network\napplications.",
      "D": "It relies on global provisioning and configuration."
    },
    "answer": [
      "C"
    ],
    "why": "northbound API เป็น path ระหว่าง SDN controller กับ network\napplications"
  },
  {
    "id": 585,
    "type": "multiple",
    "english": "Refer to the exhibit. The loopback1 interface of the\nAtlanta router must reach the loopback3 interface of the Washington\nrouter. Which two static host routes must be configured on the New York\nrouter? (Choose two.)",
    "thai": "จากรูป ต้องตั้ง static host routes สองเส้นใดบน New York router เพื่อให้\nAtlanta loopback1 ไปถึง Washington loopback3?",
    "choices": {
      "A": "ipv6 route 2000::1/128 s0/0/1",
      "B": "ipv6 route 2000::1/128 2012::1",
      "C": "ipv6 route 2000::3/128 2023::3",
      "D": "ipv6 route 2000::3/128 s0/0/0",
      "E": "ipv6 route 2000::1/128 2012::2"
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "เส้นทาง host route ต้องชี้ไป next-hop ฝั่ง Atlanta สำหรับ 2000::1 และฝั่ง\nWashington สำหรับ 2000::3"
  },
  {
    "id": 586,
    "type": "single",
    "english": "What is a characteristic of a Layer 2 switch?",
    "thai": "คุณสมบัติของ Layer 2 switch คืออะไร?",
    "choices": {
      "A": "forwards Ethernet frames using hardware-based MAC address tables",
      "B": "prioritizes traffic using deep packet inspection",
      "C": "limits MAC address learning for faster transmission",
      "D": "transfers all frames received to every connected device"
    },
    "answer": [
      "A"
    ],
    "why": "Layer 2 switch forward Ethernet frame ด้วย MAC address table\nที่ทำงานใน hardware"
  },
  {
    "id": 587,
    "type": "single",
    "english": "Refer to the exhibit. PC Ais communicating with another\ndevice at IP address 10.227.225.255. Through which router does router Y\nroute the traffic?",
    "thai": "จากรูป PC A สื่อสารไป IP 10.227.225.255 Router Y จะ route ผ่าน router\nใด?",
    "choices": {
      "A": "router D",
      "B": "router B",
      "C": "router C",
      "D": "router A"
    },
    "answer": [
      "D"
    ],
    "why": "Router Y เลือก route ที่ match ปลายทางตาม routing table และชี้ไป router\nA"
  },
  {
    "id": 588,
    "type": "multiple",
    "english": "What are two functions of a firewall within an enterprise?\n(Choose two.)",
    "thai": "firewall ใน enterprise ทำหน้าที่สองอย่างใด?",
    "choices": {
      "A": "It serves as an endpoint for a site-to-site VPN.",
      "B": "It enables wireless devices to connect to the network.",
      "C": "It resolves domain names to IP addresses.",
      "D": "It enables traffic filtering based on URLs.",
      "E": "It offers Layer 2 services between hosts."
    },
    "answer": [
      "A",
      "D"
    ],
    "why": "firewall กรอง traffic ตาม URL ได้และมักเป็น endpoint ของ site-to-site\nVPN"
  },
  {
    "id": 589,
    "type": "single",
    "english": "What is a difference between TACACS+ and RADIUS?",
    "thai": "TACACS+ กับ RADIUS แตกต่างกันอย่างไร?",
    "choices": {
      "A": "TACACS+ logs only start, stop, and interim commands, but RADIUS logs\nall commands that are entered by the administrator.",
      "B": "TACACS+ encrypts only password information, and RADIUS encrypts the\nentire payload.",
      "C": "TACACS+ separates authentication and authorization, and RADIUS merges\nthem.",
      "D": "TACACS+ is used for dial-up access, and Radius encrypts the entire\npacket for security."
    },
    "answer": [
      "C"
    ],
    "why": "TACACS+ แยก authentication กับ authorization ส่วน RADIUS\nรวมสองส่วนนี้ไว้ด้วยกันมากกว่า"
  },
  {
    "id": 590,
    "type": "single",
    "english": "What does a host do when a URL is entered in a browser?",
    "thai": "เมื่อกรอก URL ใน browser host จะทำอะไร?",
    "choices": {
      "A": "Itinitiates a ping request to the URL.",
      "B": "It continuously attempts to resolve the URL until the command is\ncancelled",
      "C": "It prompts the user to specify the desired IP address",
      "D": "It attempts to query a DNS server on the network."
    },
    "answer": [
      "D"
    ],
    "why": "host ต้อง resolve URL เป็น IP address ก่อน จึง query DNS server"
  },
  {
    "id": 591,
    "type": "multiple",
    "english": "What are two behaviors of a point-to-point WAN topology?\n(Choose two.)",
    "thai": "พฤติกรรมสองอย่างของ point-to-point WAN topology คืออะไร?",
    "choices": {
      "A": "It requires dynamic routing protocols to establish connectivity\nbetween the two endpoints.",
      "B": "It uses a single router to route traffic between sites.",
      "C": "It connects remote networks through a single line.",
      "D": "It delivers redundancy between the central office and branch offices.",
      "E": "It leverages a dedicated connection."
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "point-to-point WAN เชื่อมสอง site ผ่าน dedicated single line โดยตรง"
  },
  {
    "id": 592,
    "type": "multiple",
    "english": "What are two functions of a firewall within an enterprise?\n(Choose two.)",
    "thai": "firewall ใน enterprise ทำหน้าที่สองอย่างใด?",
    "choices": {
      "A": "It resolves domain names to IP addresses.",
      "B": "It enables wireless devices to connect to the network.",
      "C": "It enables traffic filtering based on URLs.",
      "D": "It offers Layer 2 services between hosts.",
      "E": "It serves as an endpoint for a site-to-site VPN."
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "firewall ใน enterprise ใช้กรอง traffic เช่น URL filtering และทำหน้าที่\nVPN endpoint ได้"
  },
  {
    "id": 593,
    "type": "single",
    "english": "How do generative AI models support network design testing?",
    "thai": "generative AI model ช่วยทดสอบ network design อย่างไร?",
    "choices": {
      "A": "They compute optimal data storage solutions.",
      "B": "They enhance data packet delivery speeds",
      "C": "They adapt network configurations based on test results.",
      "D": "They deploy network firmware updates."
    },
    "answer": [
      "C"
    ],
    "why": "generative AI สามารถปรับ configuration ตามผลการทดสอบ network design\nเพื่อ iterate design ได้"
  },
  {
    "id": 594,
    "type": "single",
    "english": "Refer to the exhibit. What is represented by the curly\nbrackets in line 2 within this JSON schema?",
    "thai": "จากรูป curly brackets ใน line 2 ของ JSON schema แทนอะไร?",
    "choices": {
      "A": "array",
      "B": "key",
      "C": "value",
      "D": "object"
    },
    "answer": [
      "D"
    ],
    "why": "curly brackets ครอบ key-value pairs หนึ่งชุด จึงแทน JSON object"
  },
  {
    "id": 595,
    "type": "single",
    "english": "Which interface condition is occurring in this output?",
    "thai": "จาก output นี้ interface condition ใดกำลังเกิดขึ้น?",
    "choices": {
      "A": "bad NIC",
      "B": "broadcast storm",
      "C": "high throughput",
      "D": "duplex mismatch"
    },
    "answer": [
      "C"
    ],
    "why": "input/output rate ใกล้เต็ม bandwidth และไม่มี error/drop ชัด จึงเป็น high\nthroughput"
  },
  {
    "id": 596,
    "type": "single",
    "english": "Refer to the exhibit. What data structure do the square\nbrackets in the JSON example represent?",
    "thai": "จากรูป square brackets ใน JSON example แทน data structure ใด?",
    "choices": {
      "A": "value",
      "B": "key",
      "C": "array",
      "D": "object"
    },
    "answer": [
      "C"
    ],
    "why": "square brackets ใน JSON ใช้แทน array หรือ list ของ objects/values"
  },
  {
    "id": 597,
    "type": "single",
    "english": "Refer to the exhibit. The access list denies Telnet access from\nPC-1 to RTR-1 and should allow it from other hosts. PC-2 gets \"%\nConnection refused by remote host\" when trying to Telnet. Without\npermitting Teinet from PC- 1,what must be done to allow the traffic?",
    "thai": "จากรูป ACL deny Telnet จาก PC-1 แล้ว PC-2 Telnet ไม่ได้\nต้องทำอะไรโดยยังไม่ permit PC-1?",
    "choices": {
      "A": "Remove the password command from line vty-04.",
      "B": "Remove the access-class 10 in command from line vty 04.",
      "C": "Add the access-list 10 permit any command to the existing ACL.",
      "D": "Add the ip access-group 10 out command to interface g0/0."
    },
    "answer": [
      "C"
    ],
    "why": "ACL มี deny อย่างเดียวจึง implicit deny host อื่น ต้องเพิ่ม permit any\nเพื่อให้ PC-2 ผ่านได้"
  },
  {
    "id": 598,
    "type": "single",
    "english": "Which feature is mandatory for a wireless network using\nWPA3-Personal mode?",
    "thai": "feature ใดเป็น mandatory สำหรับ wireless network ที่ใช้ WPA3-Personal\nmode?",
    "choices": {
      "A": "Fast Transition",
      "B": "Protected Management Frame.",
      "C": "Opportunistic Wireless Encryption",
      "D": "Enhanced Open"
    },
    "answer": [
      "B"
    ],
    "why": "WPA3-Personal บังคับใช้ Protected Management Frames เพื่อป้องกัน\nmanagement frame attacks"
  },
  {
    "id": 599,
    "type": "single",
    "english": "Refer to the exhibit. An engineer must translate the PC1 IP\naddress to 10.199.77.100 and permit PC1 to ping the loopback0 interface\non router R2. Which configuration must be used?",
    "thai": "จากรูป ต้องแปล IP\nของ PC1 เป็น 10.199.77.100 และให้ ping loopback0 ของ R2 ได้ ต้องใช้ config\nใด?",
    "choices": {
      "A": "R1#\n!\ninterface FastEthernet0/0\nip nat outside\n!\ninterface FastEthernet1/0\nip nat inside\n!\nip nat inside source static 172.16.29.78 10.199.77.100\n!\nR2#\nip route 172.16.29.78 255.255.255.255 10.139.91.1",
      "B": "R1#\n!\ninterface FastEthernet0/0\nip nat inside\n!\ninterface FastEthernet1/0\nip nat outside\n!\nip nat inside source static 10.199.77.100 172.16.29.78\n!\nR2#\nip route 10.199.77.100 255.255.255.255 10.139.91.1",
      "C": "R1#\n!\ninterface FastEthernet0/0\nip nat outside\n!\ninterface FastEthernet1/0\nip nat inside\n!\nip nat inside source static 172.16.29.78 10.199.77.100\n!\nR2#\nip route 10.199.77.100 255.255.255.255 10.139.91.1",
      "D": "R1#\n!\ninterface FastEthernet0/0\nip nat outside\n!\ninterface FastEthernet1/0\nip nat inside\n!\nip nat inside source static 172.16.29.78 10.139.91.1\n!\nR2#\nip route 172.16.29.78 255.255.255.255 10.199.77.100"
    },
    "answer": [
      "C"
    ],
    "why": "ต้องตั้ง NAT inside/outside ถูกด้าน แปล 172.16.29.78 เป็น 10.199.77.100\nและให้ R2 route ไป translated IP"
  }
];

const exhibitImages = new Map(
  [562, 563, 564, 567, 571, 574, 575, 577, 579, 581, 585, 587, 594, 595, 596, 598, 599]
    .map((id) => [id, `assets/exhibits_clean_set12/q${String(id).padStart(3, "0")}.png`])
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
