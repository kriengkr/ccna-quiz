const questions = [
  {
    "id": 600,
    "type": "single",
    "english": "Refer to the exhibit. What is represented by the curly\nbrackets in line 2 within this JSON schema?",
    "thai": "จากรูป curly brackets ใน line 2 ของ JSON schema แทนอะไร?",
    "choices": {
      "A": "value",
      "B": "object",
      "C": "array",
      "D": "key"
    },
    "answer": [
      "B"
    ],
    "why": "curly brackets แทน JSON object ที่เก็บ key-value pairs"
  },
  {
    "id": 601,
    "type": "single",
    "english": "Which technology allows multiple operating systems to run\non a single physical server?",
    "thai": "เทคโนโลยีใดทำให้ระบบปฏิบัติการหลายตัวรันบน physical server เครื่องเดียวได้?",
    "choices": {
      "A": "application hosting",
      "B": "virtualization",
      "C": "cloud computing",
      "D": "containers"
    },
    "answer": [
      "B"
    ],
    "why": "Virtualization ทำให้ server เครื่องเดียวแบ่งเป็นหลาย virtual machine\nและแต่ละ VM รัน OS แยกกันได้"
  },
  {
    "id": 602,
    "type": "single",
    "english": "Which physical component is distributed among multiple virtual machines running on the same hypervisor?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "external storage",
      "B": "hardware resources",
      "C": "network interfaces",
      "D": "backplane network"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 603,
    "type": "single",
    "english": "Refer to the exhibit. Routers R1 and R2 are configured with RIP as the dynamic routing protocol. A network engineer must configure R1 with a floating static route to serve as a backup route to network 192.168.23.0. Which command must the engineer configure on R1?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ip route 192.168.23.0 255.255.255.255 192.168.13.3 121",
      "B": "ip route 192.168.23.0 255.255.255.0 192.168.13.3 100",
      "C": "ip route 192.168.23.0 265.255.255.0 192.168.13.3 121",
      "D": "ip route 192.168.23.0 255.255.255.0 192.168.13.3"
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 604,
    "type": "multiple",
    "english": "Which two VPN technologies are recommended by Cisco for multiple branch offices and large-scale deployments? (Choose two.)",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "site-to-site VPN",
      "B": "DMVPN",
      "C": "GETVPN",
      "D": "IPsec remote access",
      "E": "clientless VPN"
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 605,
    "type": "single",
    "english": "Which type of encryption does WPA1 use for data protection?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "AES",
      "B": "TKIP",
      "C": "PEAP",
      "D": "EAP"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 606,
    "type": "single",
    "english": "Refer to the exhibit. R1 has taken the DROTHER role in the OSPF DR/BDR election process. Which configuration must an engineer implement so that R1 is elected as the DR?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Option A",
      "B": "Option B",
      "C": "Option C",
      "D": "Option D"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 607,
    "type": "single",
    "english": "Refer to the exhibit. After configuring a new static route on the CPE. the engineer entered this series of commands to verify that the new configuration is operating normally When is the static default route installed into the routing table?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "when 203 0 113.1 is no longer reachable as a next hop",
      "B": "when the default route learned over external BGP becomes invalid",
      "C": "when a route to 203.0 113 1 is learned via BGP",
      "D": "when the default route over external BGP changes its next hop"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 608,
    "type": "single",
    "english": "How does frame switching function on a switch?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "forwards frames to a neighbor port using CDP",
      "B": "modifies frames that contain a known source VLAN",
      "C": "inspects and drops frames from unknown destinations",
      "D": "forwards known destinations to the destination port"
    },
    "answer": [
      "D"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 609,
    "type": "single",
    "english": "Exhibit. The switches are connected via a Cat5 Ethernet cable that was successfully tested. The Interfaces are configured as access ports and are both in a 'down\" status. What is the cause of this issue?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "The switches are configured with incompatible duplex settings.",
      "B": "The distance between the two switches is not supported by Cut5.",
      "C": "The speed settings on the switches are mismatched.",
      "D": "The portfast command is missing from the configuration."
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 610,
    "type": "multiple",
    "english": "Refer to the exhibit. A Cisco engineer creates a new WLAN called lantest. Which two actions must be performed so that only high-speed 2.4-Ghz clients connect? (Choose two.)",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Enable the Broadcast SSID option",
      "B": "Enable the Status option.",
      "C": "Set the Radio Policy option to 802 11g Only.",
      "D": "Set the Radio Policy option to 802.11a Only.",
      "E": "Set the Interface/Interface Group(G) to an interface other than guest"
    },
    "answer": [
      "A",
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 611,
    "type": "single",
    "english": "Refer to the exhibit. A network administrator is configuring a router for user access via SSH. The service-password encryption command has been issued. The configuration must meet these requirements: • Create the username as CCUser. • Create the password as NA!2Scc. • Encrypt the user password. What must be configured to meet the requirements?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "username CCUser privies 10 password NA!2Scc",
      "B": "username CCUser password NA!2Scc enable password level 5 NA!2$cc",
      "C": "username CCUser secret NA!2Scc",
      "D": "username CCUser privilege 15 password NA!2Scc enable secret 0 NA!2$cc"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 612,
    "type": "single",
    "english": "Refer to the exhibit. A) B) C) D)",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Option A",
      "B": "Option B",
      "C": "Option C",
      "D": "Option D"
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 613,
    "type": "single",
    "english": "What is a function of a southbound API?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Automate configuration changes between a server and a switching fabric.",
      "B": "Use orchestration to provision a virtual server configuration from a web server.",
      "C": "Manage flow control between an SDN controller and a switching fabric.",
      "D": "Facilitate the information exchange between an SDN controller and application."
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 614,
    "type": "single",
    "english": "What is the difference between SNMP traps and SNMP polling?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "SNMP traps are used for proactive monitoring, and SNMP polling is used for reactive monitoring.",
      "B": "SNMP traps send periodic updates via the MIB, and SNMP polling sends data on demand.",
      "C": "SNMP traps are initiated by the network management system, and network devices initiate SNMP polling.",
      "D": "SNMP traps are initiated using a push model at the network device, and SNMP polling is initiated at the server."
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 615,
    "type": "single",
    "english": "Refer to the exhibit. The user has connectivity to devices on network 192.168.3 0/24 but cannot reach users on the network 10.10.1.0724. What is the first step to verify connectivity?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Is the internet reachable?",
      "B": "Is the default gateway reachable?",
      "C": "Is the DNS server reachable?"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 616,
    "type": "single",
    "english": "What is a function of MAC address learning?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "It is enabled by default on all VLANs and interfaces",
      "B": "It increases the potential for MAC address flooding.",
      "C": "It is disabled by default on all interfaces connected to trunks",
      "D": "lt increases security on the management VLAN"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 617,
    "type": "single",
    "english": "Refer to the exhibit. How will the device handle a packet destined to IP address 100.100.100.100?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "If will choose the route with the longest match.O 100.100.100.100'32 (110/21) via 192.168.1.1. 00:05:57. EmernetO/1.",
      "B": "It will always prefer the static route over dynamic routes and choose the routeS 100.100.0.0/16(1/0] via 192.168.4.1.",
      "C": "It will choose the route with the highest metric.D 100.100.100.0/24 (90/435200) via 192.168.2.1. 00:00:13. EthernetO/2.",
      "D": "It will choose the route with the lowest metric,R 100.0.0.0/8 [120/2] via 192.168.3.1. 00:00:13. EthernetO/3."
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 618,
    "type": "single",
    "english": "Which cipher is supported for wireless encryption only with the WPA2 standard?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "AES256",
      "B": "AES",
      "C": "RC4",
      "D": "SHA"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 619,
    "type": "single",
    "english": "Which WLC interface provides out-of-band management in the Cisco Unified Wireless Network Architecture?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "service port",
      "B": "virtual",
      "C": "AP-Manager",
      "D": "dynamic"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 620,
    "type": "single",
    "english": "Which mechanism allows WPA3 to provide a higher degree of security than its predecessors?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "special-character support in preshared Keys",
      "B": "SAE password-based key exchange",
      "C": "automatic device pairing",
      "D": "certificate-based authentication"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 621,
    "type": "single",
    "english": "Refer the exhibit. What is the cause of poor performance on router R19?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "excessive collisions",
      "B": "speed and duplex mismatch",
      "C": "port oversubscription",
      "D": "excessive CRC errors"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 622,
    "type": "single",
    "english": "What is the primary purpose of a console port on a Cisco WLC?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "In-band management via an asynchronous transport",
      "B": "out-of-band management via an IP transport",
      "C": "in-band management via an IP transport",
      "D": "out-of-band management via an asynchronous transport"
    },
    "answer": [
      "D"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 623,
    "type": "multiple",
    "english": "Refer to the exhibit. An engineer is updating the management access configuration of switch SW1 to allow secured, encrypted remote configuration. Which two commands or command sequences must the engineer apply to the switch? (Choose two.)",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "SW1(config)#enable secret ccnaTest123",
      "B": "SW1(config)#username NEW secret R3mote123",
      "C": "SW1(config)#line vty 0 15 SW1(config-line)#transport input ssh",
      "D": "SW1(config)# crypto key generate rsa",
      "E": "SW1(config)# interface f0/1 SW1(confif-if)# switchport mode trunk"
    },
    "answer": [
      "A",
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 624,
    "type": "single",
    "english": "Refer to the exhibit. Which entry is the longest prefix match for host IP address 192.168.10.5?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 625,
    "type": "single",
    "english": "Which selections must be used on the WLC when implementing a RADIUS server for wireless authentication?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Client Exclusion and SSH",
      "B": "802.1x and the MAC address of the server",
      "C": "Network Access Control State and SSH",
      "D": "AAA Override and the IP address of the server"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 626,
    "type": "single",
    "english": "What does the term \"spirt MAC” refer to in a wireless architecture?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "divides data link layer functions between the AP and WLC",
      "B": "combines the management and control functions from the data-forwarding functions",
      "C": "uses different MAC addresses for 2.4 GHz and 5 GHz bands on the same AP",
      "D": "leverages two APs to handle control and data traffic"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 627,
    "type": "single",
    "english": "Refer to the exhibit. How does router R1 handle traffic to the 172.16.1.4/30 subnet?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "It sends all traffic over the path via 172.16.9.5 using 172.16.4.4 as a backup.",
      "B": "It sends all traffic over the path via 10.0.1.100.",
      "C": "It load-balances traffic over 172.16.9.5 and 172.16.4.4.",
      "D": "It sends all traffic over the path via 172.16.4.4."
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 628,
    "type": "single",
    "english": "Under which condition is TCP preferred over UDP?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "UDP is used when low latency is optimal, and TCP is used when latency is tolerable.",
      "B": "TCP is used when dropped data is more acceptable, and UDP is used when data is accepted out- of-order.",
      "C": "TCP is used when data reliability is critical, and UDP is used when missing packets are acceptable.",
      "D": "UDP is used when data is highly interactive, and TCP is used when data is time- sensitive."
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 629,
    "type": "single",
    "english": "Drag and drop the Ansible terms from the left onto the right.",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ดูเฉลย / Drag-and-drop"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 630,
    "type": "single",
    "english": "Drag and drop the SNMP components from the left onto the description on the right.",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ดูเฉลย / Drag-and-drop"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 631,
    "type": "single",
    "english": "What is a reason to implement LAG on a Cisco WLC?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Increase the available throughput on the link.",
      "B": "Increase security by encrypting management frames",
      "C": "Allow for stateful failover between WLCs",
      "D": "Enable the connected switch ports to use different Layer 2 configurations"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 632,
    "type": "single",
    "english": "Refer to the exhibit. Packets are flowing from 192.168 10.1 to the destination at IP address 192.168.20 75. Which next hop will the router select for the packet?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "10.10101",
      "B": "10.10.10.11",
      "C": "10.10.10.12",
      "D": "10.101014"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 633,
    "type": "single",
    "english": "An engineer is configuring a switch port that is connected to a VoIP handset. Which command must the engineer configure to enable port security with a manually assigned MAC address of abod-bod on voice VLAN 4?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "switchport port-security mac-address abcd.abcd.abcd",
      "B": "switchport port-security mac-address abed.abed.abed vlan 4",
      "C": "switchport port-security mac-address sticky abcd.abcd.abcd vlan 4",
      "D": "switchport port-security mac-address abcd.abcd.abcd vlan voice"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 634,
    "type": "single",
    "english": "How do TCP and UDP fit into a query-response model?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "TCP establishes a connection prior to sending data, and UDP sends immediately.",
      "B": "TCP uses error detection for packets, and UDP uses error recovery.",
      "C": "TCP avoids using sequencing, and UDP avoids using acknowledgments.",
      "D": "TCP encourages out-of-order packet delivery, and UDP prevents re-ordering."
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 635,
    "type": "single",
    "english": "Which event has occurred if a router sends a notice level message to a syslog server?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "An ICMP connection has been built",
      "B": "A certificate has expired",
      "C": "An interface line has changed status",
      "D": "A TCP connection has been torn down"
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 636,
    "type": "single",
    "english": "What must be considered for a locally switched FlexConnect AP if the VLANs that are used by the AP and client access are different?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "The APs must be connected to the switch with multiple links in LAG mode",
      "B": "The switch port mode must be set to trunk",
      "C": "The native VLAN must match the management VLAN of the AP",
      "D": "IEEE 802.10 trunking must be disabled on the switch port."
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 637,
    "type": "single",
    "english": "Drag and drop the wireless architecture benefits from the left onto the architecture types on the right.",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ดูเฉลย / Drag-and-drop"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 638,
    "type": "single",
    "english": "Drag and drop the IPv6 address details from the left onto the corresponding types on the right.",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ดูเฉลย / Drag-and-drop"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 639,
    "type": "single",
    "english": "A network engineer is configuring a switch so that it is remotely reachable via SSH. The engineer has already configured the host name. Which additional command must the engineer configure before entering the command to generate the RSA key?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ip domain-name domain",
      "B": "password password",
      "C": "crypto key generate rsa modulus 1024",
      "D": "ip ssh authentication-retries 2"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 640,
    "type": "single",
    "english": "What does a switch search for in the CAM table when forwarding a frame?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "source MAC address and aging time",
      "B": "destination MAC address and flush time",
      "C": "source MAC address and source port",
      "D": "destination MAC address and destination port"
    },
    "answer": [
      "D"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 641,
    "type": "single",
    "english": "Refer to the exhibit. Which action by the router when a packet is sourced from 10.10.10.2 and destined 10.10.10.16?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "It queues the packets waiting for the route to be learned.",
      "B": "It floods packets to all learned next hops.",
      "C": "It discards the packets.",
      "D": "It uses a route that is similar to the destination address."
    },
    "answer": [
      "D"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 642,
    "type": "single",
    "english": "What is the purpose of the URI string in a REST request?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "To identify a resource on a target server.",
      "B": "To transport data or payload to a remote resource.",
      "C": "To specify the way in which a remote resource is modified.",
      "D": "To respond with the data content encoding for a request."
    },
    "answer": [
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 643,
    "type": "single",
    "english": "Refer to the exhibit. Drag and drop the learned prefixes from the left onto the preferred route methods from      which they were learned on the right.",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ดูเฉลย / Drag-and-drop"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 644,
    "type": "multiple",
    "english": "What are two functions of DHCP servers? (Choose two.)",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "prevent users from assigning their own IP addresses to hosts",
      "B": "assign dynamic IP configurations to hosts in a network",
      "C": "support centralized IP management",
      "D": "issue DHCPDISCOVER messages when added to the network",
      "E": "respond to client DHCPOFFER requests by issuing an IP address"
    },
    "answer": [
      "B",
      "C"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 645,
    "type": "single",
    "english": "What is the collapsed layer in collapsed core architectures?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "core and WAN",
      "B": "access and WAN",
      "C": "distribution and access",
      "D": "core and distribution"
    },
    "answer": [
      "D"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 646,
    "type": "single",
    "english": "Refer to the exhibit. Which configuration establishes a Layer 2 LACP EtherChannel when applied to both switches?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Interface range G1/1 – 1/3 switchport mode trunk channel-group 1 mode active no shutdown",
      "B": "Interface range G1/1 – 1/3 switchport mode access channel-group 1 mode passive no shutdown",
      "C": "Interface range G1/1 – 1/3 switchport mode trunkchannel-group 1 mode desirableno shutdown",
      "D": "Interface range G1/1 – 1/3 switchport mode access channel-group 1 mode on no shutdown"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 647,
    "type": "single",
    "english": "Refer to the exhibit. What is the prefix length for the route that router1 will use to reach host A?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "/25",
      "B": "/27",
      "C": "/28",
      "D": "/29"
    },
    "answer": [
      "D"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 648,
    "type": "single",
    "english": "A network engineer must configure the router R1 GigabitEthernet1/1 interface to connect to the router R2 GigabitEthernet1/1 interface. For the configuration to be applied, the engineer must compress the address 2001:0db8:0000:0000:0500:000a:400F:583B. Which command must be issued on the interface?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "ipv6 address 2001:db8 :: 500:a:400F:583B",
      "B": "ipv6 address 2001:0db8 :: 5:a:4F:583B",
      "C": "ipv6 address 2001 :: db8:0000 :: 500:a:400F:583B",
      "D": "ipv6 address 2001:db8:0 :: 500:a:4F:583B"
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 649,
    "type": "single",
    "english": "An engineer must configure neighbor discovery between the company router and an ISP What is the next step to complete the configuration if the ISP uses a third-party router?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Enable LLDP globally.",
      "B": "Disable CDP on gi0/0.",
      "C": "Enable LLDP TLVs on the ISP router.",
      "D": "Disable auto-negotiation."
    },
    "answer": [
      "A"
    ],
    "why": "เฉลยตามต้นฉบับ"
  },
  {
    "id": 650,
    "type": "single",
    "english": "Refer to the exhibit. A network engineer must configure NETCONF. After creating the configuration, the engineer gets output from the command show line but not from show running- config. Which command completes the configuration?",
    "thai": "ดูโจทย์อังกฤษด้านซ้าย",
    "choices": {
      "A": "Device(config)# netconf lock-time 500",
      "B": "Device(config)# netconf max-message 1000",
      "C": "Device(config)# no netconf ssh acl 1",
      "D": "Device(config)# netconf max-sessions 100"
    },
    "answer": [
      "B"
    ],
    "why": "เฉลยตามต้นฉบับ"
  }
];

const exhibitImages = new Map(
  [600, 629, 630, 637, 638, 643]
    .map((id) => [id, `assets/exhibits_clean_set13/q${String(id).padStart(3, "0")}.png`])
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
