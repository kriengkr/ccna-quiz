const questions = [
  {
    "id": 501,
    "type": "multiple",
    "english": "Refer to the exhibit. An engineer is updating the\nmanagement access configuration of switch SW1 to allow secured,\nencrypted remote configuration. Which two commands or command sequences\nmust the engineer apply to the switch? (Choose two.)",
    "thai": "จากรูป ต้องปรับ management access ของ SW1 ให้ remote configuration\nเป็นแบบปลอดภัยและเข้ารหัส ต้องใช้คำสั่งสองชุดใด?",
    "choices": {
      "A": "SW1(config)# line vty 0 15; SW1(config-line)# transport input ssh",
      "B": "SW1(config)# crypto key generate rsa",
      "C": "SW1(config)# interface f0/1; SW1(config-if)# switchport mode trunk",
      "D": "SW1(config)# enable secret ccna Test123",
      "E": "SW1(config)# username NEW secret R3mote123"
    },
    "answer": [
      "A",
      "D"
    ],
    "why": "ตามเฉลยต้นฉบับต้องเปลี่ยน VTY ให้รับ SSH และตั้ง enable secret เพื่อป้องกัน\nprivileged mode ด้วยรหัสที่ถูกเข้ารหัส"
  },
  {
    "id": 502,
    "type": "single",
    "english": "What is a capability of FTP in network management\noperations?",
    "thai": "FTP มีความสามารถอะไรในงาน network management?",
    "choices": {
      "A": "devices are directly connected and use UDP to pass file information",
      "B": "encrypts data before sending between data resources",
      "C": "offers proprietary support at the session layer when transferring\ndata",
      "D": "uses separate control and data connections to move files between\nserver and client"
    },
    "answer": [
      "D"
    ],
    "why": "FTP ใช้ control connection และ data connection แยกกัน\nจึงเป็นคุณสมบัติหลักของ FTP"
  },
  {
    "id": 503,
    "type": "multiple",
    "english": "An administrator is configuring a Cisco Catalyst switch so\nthat it will accept management connections only from hosts in the\n203.0.113.0/24 network. Other traffic passing through the switch must\ntransit without interruption. Which two configurations must the engineer\napply to the switch? (Choose two.)",
    "thai": "ต้องตั้ง Catalyst switch ให้รับ management connection เฉพาะจากเครือข่าย\n203.0.113.0/24 แต่ traffic อื่นยังผ่าน switch ได้ ต้องตั้งค่าสองอย่างใด?",
    "choices": {
      "A": "interface range vlan 1-4094 ip access-group Management out",
      "B": "line vty0 15 access-class Management in",
      "C": "ip access-list standard Management permit 203.0.113.0 0.0.0.255",
      "D": "ip access-list extended Management permit tcp any range 22 23\n203.0.113.0 0.0.0.256",
      "E": "ip access-list standard Management permit 203.0.113.0:255.255.255.0"
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "standard ACL ระบุ subnet ที่อนุญาต และ access-class บน VTY จำกัดเฉพาะ\nmanagement access ไม่กระทบ traffic ที่ switch forward ผ่าน"
  },
  {
    "id": 504,
    "type": "single",
    "english": "Refer to the exhibit. Which configuration on RTR-1 denies\nSSH access from PC-1 to any RTR-1 interface and allows all other\ntraffic?",
    "thai": "จากรูป config ใดบน RTR-1 ที่บล็อก SSH จาก PC-1 ไปยังทุก interface ของ\nRTR-1 และยังอนุญาต traffic อื่นทั้งหมด?",
    "choices": {
      "A": "access-list 100 deny tcp host 172.16.1.33 any eq 22; access-list 100\npermit ip any any; line vty 0 15; access-class 100 in",
      "B": "access-list 100 deny tcp host 172.16.1.33 any eq 23; access-list 100\npermit ip any any; interface GigabitEthernet0/0; ip access-group 100 in",
      "C": "access-list 100 deny tcp host 172.16.1.33 any eq 22; access-list 100\npermit ip any any; interface GigabitEthernet0/0; ip access-group 100 in",
      "D": "access-list 100 deny tcp host 172.16.1.33 any eq 23; access-list 100\npermit ip any any"
    },
    "answer": [
      "A"
    ],
    "why": "ACL ถูกผูกกับ line vty จึงบล็อก SSH จาก PC-1 เข้าตัว router ทุก interface\nแต่ permit traffic อื่นไว้"
  },
  {
    "id": 505,
    "type": "single",
    "english": "What is a difference between RADIUS and TACACS+?",
    "thai": "RADIUS กับ TACACS+ แตกต่างกันอย่างไร?",
    "choices": {
      "A": "RADIUS is most appropriate for dial authentication, but TACACS+ can\nbe used for multiple types of authentication.",
      "B": "TACACS+ encrypts only password information, and RADIUS encrypts the\nentire payload.",
      "C": "TACACS+ separates authentication and authorization, and RADIUS merges\nthem.",
      "D": "RADIUS logs all commands that are entered by the administrator, but\nTACACS+ logs only start, stop, and interim commands."
    },
    "answer": [
      "C"
    ],
    "why": "TACACS+ แยก authentication/authorization ชัดเจน ส่วน RADIUS มักรวม\nauthentication กับ authorization ไว้ด้วยกัน"
  },
  {
    "id": 506,
    "type": "single",
    "english": "A network administrator must enable DHCP services between\ntwo sites. What must be configured for the router to pass DHCPDISCOVER\nmessages on to the server?",
    "thai": "ต้องเปิด DHCP ระหว่างสอง site ต้องตั้งค่าอะไรบน router เพื่อส่ง DHCPDISCOVER\nไปยัง server?",
    "choices": {
      "A": "aDHCP Relay Agent",
      "B": "DHCP Snooping",
      "C": "aDHCP Pool",
      "D": "DHCP Binding"
    },
    "answer": [
      "A"
    ],
    "why": "DHCPDISCOVER เป็น broadcast ข้าม subnet ไม่ได้ ต้องใช้ DHCP relay agent\nหรือ ip helper-address ช่วยส่งต่อไป server"
  },
  {
    "id": 507,
    "type": "single",
    "english": "Refer to the exhibit. Users on existing VLAN 100 can reach\nsites on the Internet. Which action must the administrator take to\nestablish connectivity to the Internet for users in VLAN 200?",
    "thai": "จากรูป VLAN 100 ออก Internet ได้แล้ว ต้องทำอะไรเพื่อให้ผู้ใช้ VLAN 200 ออก\nInternet ได้?",
    "choices": {
      "A": "Configure static NAT translations for VLAN 200.",
      "B": "Define a NAT pool on the router.",
      "C": "Configure the ip nat outside command on another interface for VLAN\n200.",
      "D": "Update the NAT_INSIDE_RANGES ACL."
    },
    "answer": [
      "D"
    ],
    "why": "VLAN 200 ต้องถูกเพิ่มใน ACL ที่ NAT ใช้ match inside source ไม่อย่างนั้น\ntraffic จาก VLAN 200 จะไม่ถูก NAT"
  },
  {
    "id": 508,
    "type": "multiple",
    "english": "A network engineer is replacing the switches that belong to\na managed-services client with new Cisco Catalyst switches. The new\nswitches will be configured for updated security standards, including\nreplacing Telnet services with encrypted connections and doubling the\nmodulus size from 1024. Which two commands must the engineer configure\non the new switches? (Choose two.)",
    "thai": "เปลี่ยน switch ลูกค้าเป็น Cisco Catalyst ใหม่ ต้องแทน Telnet ด้วย encrypted\nconnection และเพิ่ม modulus จาก 1024 เป็น 2048 ต้องใช้คำสั่งสองข้อใด?",
    "choices": {
      "A": "crypto key generate rsa general-keys modulus 1024",
      "B": "crypto key generate rsa usage-keys",
      "C": "transport input ssh",
      "D": "transport input all",
      "E": "crypto key generate rsa modulus 2048"
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "ต้องอนุญาตเฉพาะ SSH บน VTY และสร้าง RSA key modulus 2048 เพื่อใช้ SSH\nตามมาตรฐานใหม่"
  },
  {
    "id": 509,
    "type": "single",
    "english": "After a recent security breach and a RADIUS failure, an\nengineer must secure the console port of each enterprise router with a\nlocal username and password. Which configuration must the engineer apply\nto accomplish this task?",
    "thai": "หลังเกิด security breach และ RADIUS ล้มเหลว ต้อง secure console port\nด้วย local username/password ต้องใช้ config ใด?",
    "choices": {
      "A": "username localuser secret plaintextpassword line con 0 login\nauthentication default privilege level: 15",
      "B": "username localuser secret plaintextpassword line con 0 no login local\nprivilege level 15",
      "C": "aaa new-model aaa authorization exec default local aaa authentication\nlogin default radius username localuser privilege 15 secret\nplaintextpassword",
      "D": "aaa new-model line con 0 password plaintextpassword privilege level\n15"
    },
    "answer": [
      "C"
    ],
    "why": "โจทย์ให้มี RADIUS failure และต้องมี local account สำหรับ console\nจึงต้องเปิด AAA และมี local username เป็นทางสำรอง"
  },
  {
    "id": 510,
    "type": "single",
    "english": "An engineer must configure R1 for a new user account. The\naccount must meet these requirement: 1. It must be configured in the\nlocal database. 2. The username is engineer2. 3. It must use the\nstrongest password configurable. Which command must the engineer\nconfigure on the router?",
    "thai": "ต้องสร้าง local user ชื่อ engineer2 โดยใช้ password ที่แข็งแรงที่สุดที่ router\nตั้งได้ ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "R1(config}# username engineer2 secret 4 XXXXOOXXXX",
      "B": "R1(config)}# username engineer2 privilege 1 password 7 test2021",
      "C": "R1(config)}# username engineer2 algorithm-type scrypt secret test2021",
      "D": "R1(config)}# username engineer2 secret 5 password XXXXXXXXXX"
    },
    "answer": [
      "C"
    ],
    "why": "algorithm-type scrypt secret เป็นรูปแบบ secret ที่แข็งแรงกว่า password\ntype 7 หรือ secret type 5 แบบเก่า"
  },
  {
    "id": 511,
    "type": "multiple",
    "english": "Which two features introduced in SNMPv2 provide the ability\nto retrieve large amounts of data in one request and acknowledge a trap\nusing PDUs? (Choose two.)",
    "thai": "SNMPv2 เพิ่ม feature สองอย่างใดสำหรับดึงข้อมูลจำนวนมากใน request เดียว\nและตอบรับ trap ด้วย PDU?",
    "choices": {
      "A": "GetNext",
      "B": "GetBulk",
      "C": "Get",
      "D": "Set",
      "E": "Inform"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "ตามต้นฉบับ GetNext และ GetBulk เป็น feature ที่เลือกไว้ใน SNMPv2\nสำหรับดึงข้อมูลต่อเนื่อง/ปริมาณมาก"
  },
  {
    "id": 512,
    "type": "single",
    "english": "Refer to the exhibit. A network administrator must permit\ntraffic from the 10.10.0.0/24 subnet to the WAN on interface Serial0.\nWhat is the effect of the configuration as the administrator applies the\ncommand?",
    "thai": "จากรูป ต้อง permit traffic จาก subnet 10.10.0.0/24 ไป WAN บน Serial0\nผลของคำสั่งนี้คืออะไร?",
    "choices": {
      "A": "The router accepts all incoming traffic to Serial with the last octet\nof the source IP set to 0.",
      "B": "The sourced traffic from IP range 10.0.0.0-10.0.0.255 is allowed on\nSerial0.",
      "C": "The permit command fails and returns an error code.",
      "D": "The router fails to apply the access list to the interface."
    },
    "answer": [
      "B"
    ],
    "why": "wildcard 0.0.0.255 match เฉพาะช่วง 10.0.0.0-10.0.0.255 ที่ถูก permit\nออก Serial0"
  },
  {
    "id": 513,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must replicate the\nAccessSw1 NTP configuration on a new switch. The engineer could not\naccess privileged mode on AccessSw1 to view its configuration. Which\ncommand must be applied to the new switch to replicate the\nconfiguration?",
    "thai": "จากรูป ต้อง replicate NTP config ของ AccessSw1 ไป switch ใหม่โดยเข้า\nprivileged mode ไม่ได้ ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "ntp server 127.127.1.1",
      "B": "ntp master",
      "C": "ntp server 2001:db8:12::1",
      "D": "ntp master 3"
    },
    "answer": [
      "A"
    ],
    "why": "ntp server 127.127.1.1 ชี้ไป local clock source ตาม configuration\nที่ต้อง replicate จาก switch เดิม"
  },
  {
    "id": 514,
    "type": "single",
    "english": "Refer to the exhibit. Which minimum configuration items are\nneeded to enable Secure Shell version 2 access to R15",
    "thai": "จากรูป ต้องมี config ขั้นต่ำใดเพื่อเปิด SSH version 2 ไปยัง R15?",
    "choices": {
      "A": "Router(config)# ip domain-name cisco.com\nRouter(config}# crypto key generate rsa general-keys modulus 1024\nRouter(config}# ip ssh version 2\nRouter(config-line}# line vty 0 15\nRouter(config-line)# transport input all\nRouter(config}# ip ssh logging events",
      "B": "Router(config}# hostname R15\nR15(config}# crypto key generate rsa general-keys modulus 1024\nR&(config-line}# line vty 0 15 R15(config-line}# transport input ssh\nR15(config}# ip ssh source-interface Fa0/0\nR15(config}# ip ssh stricthostkeycheck",
      "C": "Router(config}# crypto key generate rsa general-keys modulus 1024\nRouter(config}# ip ssh version 2 Router(config-line# line vty 0 15\nRouter(config-line)# transport input ssh\nRouter(config}# ip ssh logging events\nR15(config}# ip ssh stricthastkeycheck",
      "D": "Router(config}# hostname R15.\nR15(config}# ip domain-name cisco.com\nR15(config}# crypto key generate rsa general-keys modulus 1024\nR15(config# ip ssh version 2\nR15(config-line}# line vty 0 15\nR15(config-line}# transport input ssh"
    },
    "answer": [
      "D"
    ],
    "why": "SSH v2 ต้องมี hostname, domain name, RSA key, เปิด ip ssh version 2\nและให้ VTY รับ SSH"
  },
  {
    "id": 515,
    "type": "single",
    "english": "Which protocol should be used to transfer large files on a\ncompany intranet that allows UDP 69 through the firewall?",
    "thai": "ควรใช้ protocol ใดโอนไฟล์ขนาดใหญ่ใน intranet ที่ firewall อนุญาต UDP 69?",
    "choices": {
      "A": "FTP",
      "B": "SMTP",
      "C": "REST API",
      "D": "TFTP"
    },
    "answer": [
      "D"
    ],
    "why": "TFTP ใช้ UDP port 69 จึงตรงกับ firewall ที่อนุญาต UDP 69"
  },
  {
    "id": 516,
    "type": "single",
    "english": "Refer to the exhibit. If the network environment is\noperating normally, which type of device must be connected to interface\nfastethernet 0/1?",
    "thai": "จากรูป ถ้า network ทำงานปกติ อุปกรณ์ชนิดใดต้องต่ออยู่กับ interface\nFastEthernet0/1?",
    "choices": {
      "A": "PC",
      "B": "access point",
      "C": "DHCP client",
      "D": "router"
    },
    "answer": [
      "D"
    ],
    "why": "interface ถูกตั้ง ip arp inspection trust ปกติจะใช้กับ uplink ไป router\nหรือ trusted device ไม่ใช่ client"
  },
  {
    "id": 517,
    "type": "single",
    "english": "Which is a fact related to FTP?",
    "thai": "ข้อเท็จจริงใดเกี่ยวกับ FTP ถูกต้อง?",
    "choices": {
      "A": "Itrelies on the well-known UDP port 69.",
      "B": "It always operates without user authentication.",
      "C": "It uses block numbers to identify and mitigate data-transfer errors.",
      "D": "It uses two separate connections for control and data traffic."
    },
    "answer": [
      "D"
    ],
    "why": "FTP ใช้ connection แยกสำหรับ control และ data traffic\nเป็นคุณสมบัติพื้นฐานของ protocol นี้"
  },
  {
    "id": 518,
    "type": "single",
    "english": "Refer to the exhibit.Which configuration enables DHCP\naddressing for hosts connected to interface FastEthermet0/1 on router\nR4?",
    "thai": "จากรูป config ใดทำให้ host ที่ต่อกับ FastEthernet0/1 บน R4 รับ DHCP\naddress ได้?",
    "choices": {
      "A": "interface FastEthernet0/1\nip helper-address 10.0.1.1\n!\naccess-list 100, permit udp host 10.0.1.1 eq bootps host 10.148.2.1",
      "B": "interface FastEthernet0/0\nip helper-address 10.0.1.1\n!\naccess-list 100 permit host 10.0.1.1 host 10.148.2.1 eq bootps",
      "C": "interface FastEthernet0/1\nip helper-address 10.0.1.1\n!\naccess-list 100 permit tcp host 10.0.1.1 eq 67 host-10.148.2.1",
      "D": "interface FastEthernet0/0\nip helper-address 10.0.1.1\n!\naccess-list 100 permit udp host 10.0.1.1 eq bootps host 10.148.2.1"
    },
    "answer": [
      "A"
    ],
    "why": "ต้องใส่ ip helper-address บน LAN interface ที่รับ broadcast จาก client\nและ permit UDP bootps จาก DHCP server กลับมา"
  },
  {
    "id": 519,
    "type": "single",
    "english": "Hide An An engineer is configuring a switch port that is\nconnected to a VoIP handset. Which command must the engineer configure\nto enable port security with a manually assigned MAC address of\nabcd.abcd.abcd on voice VLAN 4?",
    "thai": "ต้องตั้ง port security แบบกำหนด MAC เองสำหรับ VoIP handset บน voice\nVLAN 4 ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "switchport port-security mac-address abcd.abcd.abcd vlan voice",
      "B": "switchport.port-security mac-address abcd.abcd.abcd",
      "C": "switchport port-security mac-address abcd.abcd.abcd vlan 4",
      "D": "switchport port-security mac-address sticky abcd.abcd.abcd vlan 4"
    },
    "answer": [
      "B"
    ],
    "why": "ต้นฉบับเลือกคำสั่งกำหนด secure MAC ตรงๆ บน port โดยไม่ต้องระบุ voice VLAN\nเพิ่ม"
  },
  {
    "id": 520,
    "type": "single",
    "english": "Refer to the exhibit. An engineer must translate the PC1 IP\naddress to 10.199.77.100 and permit PC1 to ping the loopback 0 interface\non router R2. What command set must be used?",
    "thai": "จากรูป ต้องแปล IP ของ PC1 เป็น 10.199.77.100 และให้ PC1 ping loopback0\nของ R2 ได้ ต้องใช้ชุดคำสั่งใด?",
    "choices": {
      "A": "R1: set FastEthernet0/0 as ip nat outside, FastEthernet1/0 as ip nat\ninside, configure ip nat inside source static 172.16.29.78\n10.199.77.100; R2: route 10.199.77.100/32 via 10.139.91.1",
      "B": "R1: reverses NAT inside/outside and routes the inside private host\nfrom R2",
      "C": "R1: uses correct inside/outside but R2 routes the private\n172.16.29.78 address instead of the translated address",
      "D": "R1: reverses the static NAT local/global address order and uses the\nwrong route target"
    },
    "answer": [
      "A"
    ],
    "why": "ต้องกำหนด inside/outside NAT ถูกด้าน แปล 172.16.29.78 เป็น\n10.199.77.100 และให้ R2 route ไปยัง translated IP"
  },
  {
    "id": 521,
    "type": "single",
    "english": "Refer to the exhibit. Connections must be blocked from PC2 to\nthe file server while still allowing PC2 to connect to other network\nhosts and devices. Which configuration must be used to complete the\ntask?",
    "thai": "จากรูป ต้องบล็อก PC2 ไป file server แต่ยังให้ PC2 ไป host/device อื่นได้\nต้องใช้ config ใด?",
    "choices": {
      "A": "R1#\ninterface Loopback0\nip address 10.1.1.1.255.255.255.255\ninterface FastEthernet0/0\nip address 10.139.91.1 255.255,255.252\nip nat outside\nip virtual-reassembly in\ninterface FastEthernet1/0\nip address 172.16.29.1 255.255.255.0\nip nat inside\nip virtual-reassembly in\nrouter eigrp 100\nnetwork 10.1.1.1 0.0.0.0\nnetwork 10.139.91.0 0.0.0.3\nip nat inside source static 172.16.29.78 10.199.77.100\nR2#\nip route 10.199.77.100 255.255.255.255 10.139.91.1",
      "B": "R1#\n!\ninterface Loopbacko\nip address 10.1.1.1 255.255.255.255\ninterface FastEthernet0/0\nip address 10.139.91.1 255.255.255.252\nip nat inside\nip virtual-reassembly in\n!\ninterface FastEthernet1/0\nip address 172.16.29.1 255.255.255.0\nip nat outside\nip virtual-reassembly in\n!\nrouter eigrp 100\nnetwork 10.1.1.1 0.0.0.0\nnetwork 10.139.91.0 0.0.0.3\n!\nip nat inside source static 172.16.29.78 10.199.77.100\nR2#\nip route 172.16.29.78 255.255.255.255 10.139.91.1",
      "C": "R1#\n!\ninterface Loopback0\nip address 10.1.1.1 255.255.255.255\n!\ninterface FastEthernet0/0\nip address 10.139.91.1 255.255.255.252\nip nat outside\nip virtual-reassembly in\n!\ninterface FastEthernet1/0\nip address 172.16.29.1 255.255.255.0\nip nat inside\nip virtual-reassembly in\n!\nrouter eigrp 100\nnetwork 10.1.1.1 0.0.0.0\nnetwork 10.139.91.0 0.0.0.3\n!\nip nat inside source static 172.16.29.78 10.199.77.100\n!\nR2#\nip route 172.16.29.78 255.255.255.255 10.139.91.1",
      "D": "R1#\n!\ninterface Loopback0\nip address 10.1.1.1 255.255.255.255\n!\ninterface FastEthernet0/0\nip address 10.139.91.1 255.255.255.252\nip nat inside\nip virtual-reassembly in\n!\ninterface FastEthernet1/0\nip address 172.16.29.1 255.255.255.0\nip nat outside\nip virtual-reassembly in\n!\nrouter eigrp 100\nnetwork 10.1.1.1 0.0.0.0\nnetwork 10.139.91.0 0.0.0.3\n!\nip nat inside source static 10.199.77.100 172.16.29.78\n!\nR2#\nip route 10.199.77.100 255.255.255.255 10.139.91.1"
    },
    "answer": [
      "A"
    ],
    "why": "standard ACL บน R2 outbound ไป file-server side บล็อกเฉพาะ source\nPC2 ไป server path และ permit traffic อื่น"
  },
  {
    "id": 522,
    "type": "single",
    "english": "Refer to the exhibit. Which command must be used to\ncomplete the configuration of NAT using port overload for the LAN on\nrouter A to reach the internet?",
    "thai": "จากรูป ต้องเติมคำสั่งใดให้ NAT port overload บน Router A เพื่อให้ LAN ออก\nInternet ได้?",
    "choices": {
      "A": "RouterA(config)#ip nat pool PUBLIC 0.0.0.0 0.0.0.0 mask\n255.255.255.255",
      "B": "RouterA(config)#ip nat inside source static 192.168.1.0198.1.0.0",
      "C": "RouterA(config)#access-list 100 permit ip 192.168.1.00.0.0.255 any",
      "D": "RouterA(config}#access-group 100 permit ip 198.1.00.0.0.255 any"
    },
    "answer": [
      "C"
    ],
    "why": "NAT overload ต้องมี ACL ระบุ inside LAN ที่อนุญาตให้ถูกแปลออก Internet"
  },
  {
    "id": 523,
    "type": "single",
    "english": "How do predictive Al models enhance network resource\nallocation?",
    "thai": "predictive AI model ช่วยจัดสรร network resource อย่างไร?",
    "choices": {
      "A": "They assign IP addresses to devices.",
      "B": "They select correct cabling types for deployment.",
      "C": "They anticipate future traffic spikes.",
      "D": "They solely monitor historical traffic volumes."
    },
    "answer": [
      "C"
    ],
    "why": "predictive AI ใช้ pattern/ข้อมูลคาดการณ์เพื่อมองเห็น traffic spike\nล่วงหน้าแล้วช่วยจัด resource ให้เหมาะ"
  },
  {
    "id": 524,
    "type": "single",
    "english": "Which function does an iterative DNS query serve in the\ndomain name resolution process?",
    "thai": "iterative DNS query มีหน้าที่อะไรในกระบวนการ resolve domain name?",
    "choices": {
      "A": "Encrypt communication automatically between DNS clients and servers.",
      "B": "Allow a DNS client to contact several DNS servers until the correct\ninformation is found",
      "C": "Obtain information directly from all root DNS servers configured\nwithin the scope.",
      "D": "Update records dynamically across multiple DNS servers at the same\ntime."
    },
    "answer": [
      "B"
    ],
    "why": "iterative query ให้ DNS client/server ไล่ถาม DNS\nหลายชั้นจนพบคำตอบที่ถูกต้อง"
  },
  {
    "id": 525,
    "type": "single",
    "english": "How does a DNS server improve network efficiency when\nresolving domain names?",
    "thai": "DNS server ช่วยเพิ่มประสิทธิภาพ network ตอน resolve domain name อย่างไร?",
    "choices": {
      "A": "by using round-robin scheduling to balance the load across multiple\nservers",
      "B": "by permanently storing all DNS records for faster access",
      "C": "by compressing DNS records to decrease their size",
      "D": "by caching DNS records to reduce the number of external queries"
    },
    "answer": [
      "D"
    ],
    "why": "DNS cache ลดการ query ออกไปหา external DNS ซ้ำ ทำให้ resolve\nเร็วและลด traffic"
  },
  {
    "id": 526,
    "type": "single",
    "english": "What is a function of a Next-Generation IPS?",
    "thai": "Next-Generation IPS มีหน้าที่อะไร?",
    "choices": {
      "A": "correlates user activity with network events",
      "B": "serves as.a controller within a controller-based.network",
      "C": "integrates witha RADIUS server to enforce Layer 2 device\nauthentication rules",
      "D": "makes forwarding decisions based on learned MAC addresses"
    },
    "answer": [
      "A"
    ],
    "why": "NGIPS วิเคราะห์และ correlate user activity กับ network events\nเพื่อช่วยตรวจจับภัยคุกคาม"
  },
  {
    "id": 527,
    "type": "single",
    "english": "When deploying a new network that includes both Cisco and\nthird-party network devices, which redundancy protocol avoids the\ninterruption of network traffic if the default gateway router fails?",
    "thai": "เมื่อติดตั้ง network ที่มีทั้ง Cisco และ third-party device redundancy\nprotocol ใดช่วยไม่ให้ traffic สะดุดเมื่อ default gateway router ล้ม?",
    "choices": {
      "A": "VRRP",
      "B": "HSRP",
      "C": "GLBP",
      "D": "FHRP"
    },
    "answer": [
      "A"
    ],
    "why": "VRRP เป็นมาตรฐานเปิด ใช้กับหลาย vendor ได้ ต่างจาก HSRP ที่เป็น Cisco\nproprietary"
  },
  {
    "id": 528,
    "type": "multiple",
    "english": "Refer to the exhibit. A Cisco engineer creates a new WLAN\ncalled lantest. Which two actions must be performed so that only\nhigh-speed 2.4-Ghz clients connect? (Choose two.)",
    "thai": "จากรูป สร้าง WLAN ชื่อ lantest ต้องทำสองอย่างใดเพื่อให้เฉพาะ client 2.4 GHz\nความเร็วสูงเชื่อมต่อได้?",
    "choices": {
      "A": "Enable the Status option",
      "B": "Set the Interface/interface Group(G) to an interface other than\nguest.",
      "C": "Set the Radio Policy option to 802.11g Only.",
      "D": "Enable the Broadcast SSID option.",
      "E": "Set the Radio Policy option to 802. 11a Only. a is 5 >"
    },
    "answer": [
      "A",
      "C"
    ],
    "why": "ต้องเปิด WLAN status และตั้ง Radio Policy เป็น 802.11g Only\nเพื่อจำกัดเฉพาะ client 2.4 GHz แบบ high-speed"
  },
  {
    "id": 529,
    "type": "single",
    "english": "Refer to the exhibit. What is represented beginning with\nline 1 and ending with line 5 within this JSON schema?",
    "thai": "จากรูป บรรทัด 1 ถึง 5 ใน JSON schema แทนสิ่งใด?",
    "choices": {
      "A": "object",
      "B": "key",
      "C": "value",
      "D": "array"
    },
    "answer": [
      "D"
    ],
    "why": "บรรทัด 1-5 อยู่ในวงเล็บเหลี่ยมและมีหลาย object จึงแทน JSON array"
  },
  {
    "id": 530,
    "type": "single",
    "english": "Refer to the exhibit. A VTY password has been set to\nLabtest32! for remote access. Which commands are required to allow only\nSSH access and to hide passwords in the running configuration?",
    "thai": "จากรูป ตั้ง VTY password แล้ว ต้องใช้คำสั่งใดเพื่อให้เข้าได้เฉพาะ SSH และซ่อน\npassword ใน running configuration?",
    "choices": {
      "A": "SW1#(config-line)#transport input ssh SW1#(config-line}#exit\nSW1(config}#service password-encryption",
      "B": "SW1(config-line}#login local SW14(config-line}#exit\nSW1(config)#enable secret test!2E",
      "C": "SW1#(config-ine}#exit SW (config)}#aaa new-model",
      "D": "SW14(config-line}#login local SW14(config-line)#exit\nSW/(config)#crypto key generate rsa"
    },
    "answer": [
      "A"
    ],
    "why": "transport input ssh จำกัด VTY ให้รับเฉพาะ SSH และ service\npassword-encryption ซ่อน password ใน running config"
  },
  {
    "id": 531,
    "type": "single",
    "english": "Refer to the exhibit. What is the effect of the\nconfiguration?",
    "thai": "จากรูป config นี้มีผลอย่างไร?",
    "choices": {
      "A": "Traffic initiated from IP range 10.0.0.0 - 10.255.255.255 is\ntranslated on Serial0.",
      "B": "The configuration will only permit traffic that is already\nestablished from the 10.0.0.0/24 subnet.",
      "C": "Traffic sourced from IP range 10.0.0.0 - 10.0.0.255 is allowed on\nSerial0.",
      "D": "The router will automatically create a corresponding outbound ACL to\npermit return traffic."
    },
    "answer": [
      "C"
    ],
    "why": "ACL wildcard /24 ทำให้ permit เฉพาะ traffic ที่ source อยู่ใน\n10.0.0.0-10.0.0.255 บน Serial0"
  },
  {
    "id": 532,
    "type": "single",
    "english": "Refer to the exhibit The static routes were implemented on\nthe border router. What is the next hop IP address for a ping sent to\n172.16.153.154 from the border router?",
    "thai": "จากรูป static route บน border router ถ้า ping ไป 172.16.153.154\nnext-hop IP คืออะไร?",
    "choices": {
      "A": "10.65.34.19",
      "B": "10.35.47.17",
      "C": "10.56.22.23",
      "D": "10.12.13.14"
    },
    "answer": [
      "C"
    ],
    "why": "172.16.153.154 match เส้นทาง 172.16.0.0/16 มากกว่า /8 และไม่ match\nhost route .153 จึงใช้ next-hop 10.56.22.23"
  },
  {
    "id": 533,
    "type": "single",
    "english": "Which command must be configured to enable port security\nwith a manually assigned MAC address of aabb.cc00.1234 for a VoIP\nhandset on VLAN 4?",
    "thai": "ต้องเปิด port security โดยกำหนด MAC aabb.cc00.1234 เองสำหรับ VoIP\nhandset บน VLAN 4 ต้องใช้คำสั่งใด?",
    "choices": {
      "A": "switchport port-security mac-address sticky",
      "B": "switchport port-security mac-address aabb.cc00.1234 vlan 4",
      "C": "mac-address-table static aabb.cc00.1234 vlan 4 interface fa0/1",
      "D": "switchport port-security mac-address aabb.cc00.1234"
    },
    "answer": [
      "D"
    ],
    "why": "คำสั่ง port-security mac-address ระบุ MAC แบบ manual บนพอร์ตที่ใช้กับ\nhandset ตามต้นฉบับ"
  },
  {
    "id": 534,
    "type": "multiple",
    "english": "An engineer is updating the configuration on a switch. To\nmeet updated security standards, Telnet must be replaced with encrypted\nconnections, and the modulus size must be increased to 2048 bits. Which\ntwo commands must the engineer configure on the switch? (Choose two.)",
    "thai": "ต้องปรับ switch ให้เลิก Telnet ใช้ encrypted connection และเพิ่ม modulus\nเป็น 2048 bits ต้องใช้คำสั่งสองข้อใด?",
    "choices": {
      "A": "transport input ssh",
      "B": "crypto key generate rsa general-keys modulus 1024",
      "C": "crypto key generate rsa modulus 2048",
      "D": "crypto key generate rsa usage-keys",
      "E": "transport input all"
    },
    "answer": [
      "A",
      "C"
    ],
    "why": "ต้องเปลี่ยน VTY ให้รับ SSH และสร้าง RSA key modulus 2048 เพื่อแทน Telnet\nและเพิ่มความแข็งแรงของ key"
  },
  {
    "id": 535,
    "type": "single",
    "english": "What is an advantage of using SDN versus tradition al\nnetworking when it comes to security?",
    "thai": "ข้อดีของ SDN เมื่อเทียบกับ traditional networking ด้าน security คืออะไร?",
    "choices": {
      "A": "Devices communicate with each other to establish a security policy.",
      "B": "It creates a unified control point making security policies\nconsistent across all devices.",
      "C": "Security is managed near the perimeter of the network with firewalls,\nVPNs, and IPS»",
      "D": "It exposes an API to configure locally per device for security\npolicies."
    },
    "answer": [
      "B"
    ],
    "why": "SDN รวม control/policy ไว้ที่ controller ทำให้ security policy\nถูกบังคับใช้สม่ำเสมอทั่ว network"
  },
  {
    "id": 536,
    "type": "single",
    "english": "Refer to the exhibit.A network administrator is configuring\na router for user access via SSH. The service-password encryption\ncommand has been issued. The configuration must meet these\nrequirements: 1. Create the username as CCUser. 2. Create the password\nas NAI2$cc. 3. Encrypt the user password. What must be configured to\nmeet the requirements?",
    "thai": "จากรูป ต้องสร้าง username CCUser password NAI2$cc และ encrypt user\npassword ต้อง config อะไร?",
    "choices": {
      "A": "username CCUser privilege 10 password NA!2Scc",
      "B": "username CCUser privilege 15 password NA!2Scc enable secret 0 NA!2Scc",
      "C": "username CCUser secret NAI2Scc",
      "D": "username CCUser password NAI2Scc enable password level 5 NAI2Scc"
    },
    "answer": [
      "C"
    ],
    "why": "username ... secret จะเก็บ password แบบเข้ารหัส/hashed ต่างจาก\nusername ... password ที่อ่อนกว่า"
  },
  {
    "id": 537,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must configure the\nCPE router to allow computers in the 172.20.1.0/24 network to obtain\ntheir IP configurations from the central DHCP server. Which\nconfiguration must the engineer apply to. the CPE?",
    "thai": "จากรูป ต้องตั้ง CPE router ให้เครื่องใน 172.20.1.0/24 ขอ IP จาก central\nDHCP server ได้ ต้องใช้ config ใด?",
    "choices": {
      "A": "interface GigabitEthernet0/0 ip helper-address 172.20.1.1",
      "B": "interface GigabitEthernet0/O ip helper-address 172.20.255.1",
      "C": "interface GigabitEthernet0/1 ip helper-address 172.20.255.11",
      "D": "interface GigabitEthernet0/1 ip helper-address 172.20.254.1"
    },
    "answer": [
      "C"
    ],
    "why": "DHCP relay ต้องอยู่บน interface ฝั่ง client และชี้ไป DHCP server\n172.20.255.11"
  },
  {
    "id": 538,
    "type": "single",
    "english": "A Cisco engineer is configuring a factory-default router\nwith these three passwords: 1. The user EXEC password for console access\nis p4ssw0rd1. 2. The user EXEC password for Telnet access is s3cr3t2. 3.\nThe password for privileged EXEC mode is priv4t3p4ss. Which command\nsequence must the engineer configure?",
    "thai": "ต้องตั้ง password 3 ตัวบน factory-default router: console, Telnet, และ\nprivileged EXEC ต้องใช้ sequence ใด?",
    "choices": {
      "A": "enable secret priv4t3p4ss\n!\nline con 0; password p4ssw0rd1\n!\nline vty 0 15; password s3cr3t2",
      "B": "enable secret privilege 15 priv4t3p4ss\n!\nline con 0\npassword p4ssw0rd1\nlogin\n!\nline vty 0 15\npassword s3cr3t2\nlogin",
      "C": "enable secret priv4t3p4ss\n!\nline con 0\npassword login p4ssw0rd1\n!\nline vty 0 15\npassword login s3cr3t2\nlogin",
      "D": "enable secret priv4t3p4ssZ\n!\nline con 0\npassword p4ssw0rd1\nlogin\n!\nline vty 0 15\npassword s3cr3t2\nlogin"
    },
    "answer": [
      "D"
    ],
    "why": "sequence D มี enable secret, ตั้ง password บน console/VTY และมี login\nครบ จึงใช้งาน password ทั้งสามระดับได้"
  },
  {
    "id": 539,
    "type": "multiple",
    "english": "If Port-channel1 is the upllink interface of the access-layer\nswitch toward the distribution-layer switch, which two configurations\nmust be configured on the access-layer switch to provide protection from\nan ARP spoofing attack? (Choose two.)",
    "thai": "ถ้า Port-channel1 เป็น uplink ไป distribution switch ต้องตั้งสอง config\nใดบน access switch เพื่อกัน ARP spoofing?",
    "choices": {
      "A": "ip dhep snocping\nintertace Port charnel!\nswtchport port-soounty maximum 1\nswechport pert-secunty",
      "B": "ip dhep sngoping vian 1-4094\nintertace Port-channel!\nswtchport prolected\nswitchport port-secunty mamum 1",
      "C": "ip arp inspection vian 1-4094\nintertace Port channell\nip arp inspection trust",
      "D": "ip arp inspection trust\ninterface Port-channel!\nswichport port-secunty murdmum 4094\nswichport port-secunty\nip venty source mac-check",
      "E": "ip dhep snooping vlan 1-4094\nip dhcp snooping\ninterface Port-channel1\nip dhcp snooping trust"
    },
    "answer": [
      "C",
      "E"
    ],
    "why": "Dynamic ARP Inspection ต้องเปิด ip arp inspection บน VLAN และ trust\nuplink; DHCP snooping trust ช่วยให้ binding ใช้ตรวจ ARP ได้ถูกต้อง"
  },
  {
    "id": 540,
    "type": "single",
    "english": "Which characteristic differentiates the concept of\nauthentication from authorization and accounting?",
    "thai": "คุณสมบัติใดแยก authentication ออกจาก authorization และ accounting?",
    "choices": {
      "A": "service limitations",
      "B": "consumption-based billing",
      "C": "identity verification",
      "D": "user-activity logging"
    },
    "answer": [
      "C"
    ],
    "why": "authentication คือการยืนยันตัวตน จึงต่างจาก authorization ที่กำหนดสิทธิ์และ\naccounting ที่บันทึกการใช้งาน"
  },
  {
    "id": 541,
    "type": "multiple",
    "english": "Refer to the exhibit. An engineer executed the script and\nadded commands that were not necessary for SSH and now must remove the\ncommands. Which two commands must be executed to correct the\nconfiguration? (Choose two.)",
    "thai": "จากรูป engineer เพิ่มคำสั่งที่ไม่จำเป็นสำหรับ SSH ต้องลบคำสั่งสองข้อใดเพื่อแก้\nconfig?",
    "choices": {
      "A": "no login local",
      "B": "no hostname CPE",
      "C": "no service password-encryption",
      "D": "no ip name-server 198.51.100.210",
      "E": "no ip domain name ccna.cisco.com"
    },
    "answer": [
      "C",
      "D"
    ],
    "why": "สำหรับ SSH ไม่จำเป็นต้องเปิด service password-encryption หรือระบุ DNS\nname-server จึงลบสองคำสั่งนี้ตามเฉลย"
  },
  {
    "id": 542,
    "type": "single",
    "english": "What is the function of a northbound API in a network\narchitecture that separates the control and application layers?",
    "thai": "northbound API ทำหน้าที่อะไรในสถาปัตยกรรมที่แยก control layer กับ\napplication layer?",
    "choices": {
      "A": "It provides a path between an SDN controller and network\napplications.",
      "B": "It upgrades software and restores files",
      "C": "It supports distributed processing for configuration.",
      "D": "It relies on global provisioning and configuration."
    },
    "answer": [
      "A"
    ],
    "why": "northbound API เป็นช่องทางให้ network applications คุยกับ SDN\ncontroller"
  },
  {
    "id": 543,
    "type": "single",
    "english": "Refer to the exhibit. An access list is created to deny\nTelnet access from host PC-1 to RTR-1 and allow access from all other\nhosts.A Telnet attempt from PC-2 gives this message: \"% Connection\nrefused by remote host. Without allowing Telnet access from PC-1, which\naction must be taken to permit the traffic?",
    "thai": "จากรูป ACL deny Telnet จาก PC-1 แล้ว PC-2 Telnet ไม่ได้ ต้องทำอะไรเพื่อให้\nPC-2 เข้าได้โดยยังไม่ให้ PC-1 เข้า?",
    "choices": {
      "A": "Add the access-list 10 permit any command to the configuration.",
      "B": "Remove the password command from line vty 0 4.",
      "C": "Add the ip access-group 10 out command to interface g0/0.",
      "D": "Remove the access-class 10 in command from line vty 0 4."
    },
    "answer": [
      "A"
    ],
    "why": "ACL มี deny อย่างเดียวจึงมี implicit deny ทำให้ PC-2 ถูกบล็อก ต้องเพิ่ม\naccess-list 10 permit any"
  },
  {
    "id": 544,
    "type": "single",
    "english": "Which file transfer protocol omits a username or password\nrequirement and acknowledges all data sent?",
    "thai": "file transfer protocol ใดไม่ต้องใช้ username/password และ acknowledge\nข้อมูลที่ส่งทั้งหมด?",
    "choices": {
      "A": "SCP",
      "B": "SFTP",
      "C": "TFTP",
      "D": "FTP"
    },
    "answer": [
      "C"
    ],
    "why": "TFTP ไม่ใช้ username/password และมีกลไก ACK สำหรับ block data ที่ส่ง"
  },
  {
    "id": 545,
    "type": "single",
    "english": "What is the purpose of a CNAME record?",
    "thai": "CNAME record มีวัตถุประสงค์อะไร?",
    "choices": {
      "A": "to identify the authoritative name server for a domain",
      "B": "to associate an alias to a canonical domain name",
      "C": "to direct. email to a mail server",
      "D": "to map a domain name to an IP address"
    },
    "answer": [
      "B"
    ],
    "why": "CNAME ใช้ผูก alias name ให้ชี้ไป canonical domain name"
  },
  {
    "id": 546,
    "type": "single",
    "english": "Which SNMP message type is reliable and precedes an\nacknowledgment response from the SNMP manager?",
    "thai": "SNMP message type ใดเป็นแบบ reliable และมาก่อน acknowledgment\nresponse จาก SNMP manager?",
    "choices": {
      "A": "Get",
      "B": "Traps",
      "C": "Inform",
      "D": "Set"
    },
    "answer": [
      "C"
    ],
    "why": "Inform เป็น SNMP notification ที่ต้องมีการตอบรับจาก manager จึง reliable\nกว่า trap"
  },
  {
    "id": 547,
    "type": "single",
    "english": "How do AAA operations compare regarding user\nidentification, user services, and access control?",
    "thai": "AAA operations เปรียบเทียบกันอย่างไรในเรื่อง user identification, user\nservices และ access control?",
    "choices": {
      "A": "Authorization identifies users, and authentication provides access\ncontrol.",
      "B": "Accounting tracks user services, and authentication provides access\ncontrol.",
      "C": "Authorization provides access control, and authentication tracks user\nservices.",
      "D": "Authentication identifies users, and accounting tracks user services."
    },
    "answer": [
      "D"
    ],
    "why": "authentication ระบุตัวตนผู้ใช้ ส่วน accounting\nติดตาม/บันทึกบริการหรือกิจกรรมที่ผู้ใช้ทำ"
  },
  {
    "id": 548,
    "type": "single",
    "english": "Refer to the exhibit. The Wi-Fi SSID \"Office_WLan\" has\nLayer 2 Security configured with MAC filtering enabled. What additional\nsecurity is provided by this specific feature?",
    "thai": "จากรูป SSID Office_WLan เปิด MAC filtering อยู่ feature\nนี้เพิ่มความปลอดภัยอะไร?",
    "choices": {
      "A": "There is a strong mutual authentication used between NAC and the\nnetwork devices using x.509 standard.",
      "B": "There is an extra layer of security that ensures only authorized\ndevices with known MAC addresses connect to the network.",
      "C": "All data frames exchanged between the client and the access point are\nencrypted",
      "D": "There is Galois cache algorithm configured that provides strong\nencryption and authentication."
    },
    "answer": [
      "B"
    ],
    "why": "MAC filtering เพิ่มชั้นควบคุมให้เฉพาะ device ที่มี MAC address\nอยู่ในรายการที่อนุญาตเชื่อมต่อได้"
  },
  {
    "id": 549,
    "type": "single",
    "english": "What is the primary purpose of a console port on a Cisco\nWLC?",
    "thai": "console port บน Cisco WLC มีวัตถุประสงค์หลักอะไร?",
    "choices": {
      "A": "in-band management via an IP transport",
      "B": "in-band management via an asynchronous transport",
      "C": "out-of-band management via an asynchronous transport",
      "D": "out-of-band management via an IP transport"
    },
    "answer": [
      "C"
    ],
    "why": "console port ใช้บริหารแบบ out-of-band ผ่าน asynchronous serial\nไม่ต้องพึ่ง IP network"
  },
  {
    "id": 550,
    "type": "single",
    "english": "Refer to the exhibit. HQC needs to use a configuration that\nhandles up to 150,000 concurrent connections and minimizes consumption\nof public IP addresses. Which configuration meets the requirements?",
    "thai": "จากรูป HQC ต้องรองรับ concurrent connections ถึง 150,000 และใช้ public\nIP ให้น้อยที่สุด config ใดตรง requirement?",
    "choices": {
      "A": "ip nat pool NATPOOL 209.165.201.1 209.165.201.248 netmask\n255.255.255.248\nip nat outside source list HQC pool NATPOOL overload",
      "B": "ip nat pool NATPOOL 209.165.200.225 209.165.200.226 netmask\n255.255.255.252\nip nat outside source list HQC pool NATPOOL overload",
      "C": "ip nat pool NATPOOL 209.165.201.1 209.165.201.3 netmask\n255.255.255.248\nip nat inside source list HQC pool NATPOOL overload",
      "D": "ip nat pool NATPOOL 209.165.201.1 209.165.201.5 netmask\n255.255.255.248\nip nat inside source list HQC interface gigabitEthernet0/0 overload"
    },
    "answer": [
      "C"
    ],
    "why": "PAT/overload แบบ inside source ใช้ public IP pool น้อยแต่รองรับหลาย\nconnection ด้วย port translation"
  }
];

const exhibitImages = new Map(
  [501, 504, 507, 512, 513, 514, 516, 518, 522, 528, 529, 530, 531, 532, 536, 537, 541, 543, 548, 550]
    .map((id) => [id, `assets/exhibits_clean_set11/q${String(id).padStart(3, "0")}.png`])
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
