// src/api/product.js

import Product_1 from "../assets/image_products/1.png";
import Product_2 from "../assets/image_products/2.png";
import Product_3 from "../assets/image_products/3.png";
import Product_4 from "../assets/image_products/4.png";
import Product_5 from "../assets/image_products/5.png";
import Product_6 from "../assets/image_products/6.png";
import Product_7 from "../assets/image_products/7.png";
import Product_8 from "../assets/image_products/8.png";
import Product_9 from "../assets/image_products/9.png";

export const products = [
  {
    id: 1,
    name: "Cisco Catalyst 9200L Switch",
    brand: "Cisco Systems",
    category: "Networking",
    price: "$899",
    description:
      "Enterprise-class Layer 2 and Layer 3 switch delivering security, resiliency, and energy efficiency for branch and campus deployments.",
    image: Product_1,
  },
  {
    id: 2,
    name: "Cisco ISR 4331 Router",
    brand: "Cisco Systems",
    category: "Routing",
    price: "$1,299",
    description:
      "Integrated Services Router with advanced performance and secure WAN connectivity for branch offices.",
    image: Product_2,
  },
  {
    id: 3,
    name: "Cisco Meraki MR46 Access Point",
    brand: "Cisco Meraki",
    category: "Wireless",
    price: "$749",
    description:
      "High-performance Wi-Fi 6 indoor access point with cloud management and advanced security features.",
    image: Product_3,
  },
  {
    id: 4,
    name: "Cisco ASA 5506-X Firewall",
    brand: "Cisco Systems",
    category: "Security",
    price: "$599",
    description:
      "Next-generation firewall providing advanced threat protection and VPN support for small offices.",
    image: Product_4,
  },
  {
    id: 5,
    name: "Cisco Aironet 1832i Access Point",
    brand: "Cisco Systems",
    category: "Wireless",
    price: "$429",
    description:
      "Dual-band 802.11ac Wave 2 access point delivering enterprise-grade performance in a compact design.",
    image: Product_5,
  },
  {
    id: 6,
    name: "Cisco Nexus 9300 Switch",
    brand: "Cisco Systems",
    category: "Data Center",
    price: "$2,499",
    description:
      "High-density, low-latency 10/25/40/100-Gbps switch optimized for modern data centers and cloud environments.",
    image: Product_6,
  },
  {
    id: 7,
    name: "Cisco IP Phone 8845",
    brand: "Cisco Systems",
    category: "Collaboration",
    price: "$289",
    description:
      "Professional IP phone featuring high-definition video, wideband audio, and Bluetooth connectivity.",
    image: Product_7,
  },
  {
    id: 8,
    name: "Cisco Catalyst 2960-X Switch",
    brand: "Cisco Systems",
    category: "Networking",
    price: "$799",
    description:
      "Gigabit Ethernet switch offering enhanced security, scalability, and energy efficiency for enterprise networks.",
    image: Product_8,
  },
  {
    id: 9,
    name: "Cisco Webex Room Kit Mini",
    brand: "Cisco Systems",
    category: "Video Conferencing",
    price: "$1,999",
    description:
      "Compact collaboration device delivering premium video conferencing and intelligent meeting features for small rooms.",
    image: Product_9,
  },
];
