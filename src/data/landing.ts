import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CalendarCheck2,
  Clock3,
  Headphones,
  MapPin,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  WalletCards,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
};

export type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "green" | "blue" | "amber" | "slate";
};

export type Journey = {
  id: string;
  from: string;
  to: string;
  image: string;
  imageAlt: string;
  priceLabel: string;
  href: string;
  linkLabel: string;
};

export type RoutePrice = {
  id: string;
  route: string;
  price: string;
};

export type Vehicle = {
  id: string;
  name: string;
  capacity: number;
  image: string;
  badge?: string;
  tags: string[];
  highlights: string[];
  suitableFor: string;
};

export type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Xe riêng", href: "/xe-rieng-da-nang-quang-tri" },
  { label: "Xe ghép", href: "/xe-ghep-da-nang-quang-tri" },
  { label: "Khu vực phục vụ", href: "/khu-vuc-phuc-vu-xe-da-nang-quang-tri" },
  { label: "Bảng giá", href: "/bang-gia-xe-da-nang-quang-tri" },
  { label: "Dòng xe", href: "/dong-xe-da-nang-quang-tri" },
  { label: "Liên hệ", href: "/lien-he-dat-xe-da-nang-quang-tri" },
];

export const heroBenefits: Benefit[] = [
  {
    title: "An toàn",
    description: "Kiểm tra xe trước chuyến, chạy theo lịch đã hẹn",
    icon: ShieldCheck,
    tone: "green",
  },
  {
    title: "Đúng giờ",
    description: "Căn theo giờ bay, giờ họp, giờ về quê",
    icon: Clock3,
    tone: "blue",
  },
  {
    title: "Đón trả tận nơi",
    description: "Sảnh sân bay, khách sạn, nhà riêng, điểm hẹn",
    icon: MapPin,
    tone: "green",
  },
  {
    title: "Thoải mái",
    description: "Đi ghép tiết kiệm hoặc bao xe riêng, tùy bạn chọn",
    icon: Users,
    tone: "slate",
  },
];

export const journeys: Journey[] = [
  {
    id: "danang-quangtri",
    from: "Đà Nẵng",
    to: "Quảng Trị",
    image: "/assets/bao-trang/journey-quang-tri.webp",
    imageAlt: "Thành Cổ Quảng Trị",
    priceLabel: "Xe ghép 350k-600k/khách",
    href: "/xe-ghep-da-nang-quang-tri",
    linkLabel: "Bảng giá xe ghép",
  },
  {
    id: "danang-dongha",
    from: "Đà Nẵng",
    to: "Đông Hà",
    image: "/assets/bao-trang/place-dong-ha.webp",
    imageAlt: "Chợ Đông Hà, Quảng Trị",
    priceLabel: "Xe ghép 400k/khách",
    href: "/xe-ghep-da-nang-di-dong-ha",
    linkLabel: "Xem tuyến",
  },
  {
    id: "danang-laobao",
    from: "Đà Nẵng",
    to: "Lao Bảo",
    image: "/assets/bao-trang/place-lao-bao.webp",
    imageAlt: "Cửa khẩu quốc tế Lao Bảo",
    priceLabel: "Xe ghép 600k/khách",
    href: "/xe-ghep-da-nang-di-lao-bao",
    linkLabel: "Xem tuyến",
  },
  {
    id: "danang-quangbinh",
    from: "Đà Nẵng",
    to: "Quảng Bình",
    image: "/assets/bao-trang/journey-quang-binh.webp",
    imageAlt: "Núi đá vôi Quảng Bình",
    priceLabel: "Xe riêng từ 2tr3/chuyến",
    href: "/bai-viet/dat-xe-rieng-da-nang-quang-binh",
    linkLabel: "Xem tuyến",
  },
];

export const seatPrices: RoutePrice[] = [
  { id: "ghep-hailang", route: "Đà Nẵng ⇄ Hải Lăng", price: "350k/khách" },
  { id: "ghep-lavang", route: "Đà Nẵng ⇄ La Vang", price: "400k/khách" },
  { id: "ghep-txquangtri", route: "Đà Nẵng ⇄ TX Quảng Trị", price: "400k/khách" },
  { id: "ghep-dongha", route: "Đà Nẵng ⇄ Đông Hà", price: "400k/khách" },
  { id: "ghep-trieuphong", route: "Đà Nẵng ⇄ Triệu Phong", price: "400k/khách" },
  { id: "ghep-camlo", route: "Đà Nẵng ⇄ Cam Lộ", price: "450k/khách" },
  { id: "ghep-giolinh", route: "Đà Nẵng ⇄ Gio Linh", price: "450k/khách" },
  { id: "ghep-cuaviet", route: "Đà Nẵng ⇄ Cửa Việt", price: "450k/khách" },
  { id: "ghep-vinhlinh", route: "Đà Nẵng ⇄ Vĩnh Linh (Hồ Xá)", price: "500k/khách" },
  { id: "ghep-laobao", route: "Đà Nẵng ⇄ Lao Bảo / Khe Sanh", price: "600k/khách" },
];

export const routePrices: RoutePrice[] = [
  {
    id: "danang-hailang",
    route: "Đà Nẵng ⇄ Hải Lăng",
    price: "từ 1tr5/chuyến",
  },
  {
    id: "danang-quangtri",
    route: "Đà Nẵng ⇄ Quảng Trị",
    price: "từ 1tr6/chuyến",
  },
  {
    id: "danang-dongha",
    route: "Đà Nẵng ⇄ Đông Hà",
    price: "từ 1tr7/chuyến",
  },
  {
    id: "danang-giolinh",
    route: "Đà Nẵng ⇄ Gio Linh",
    price: "từ 1tr8/chuyến",
  },
  {
    id: "danang-vinhlinh",
    route: "Đà Nẵng ⇄ Vĩnh Linh",
    price: "từ 2tr2/chuyến",
  },
  {
    id: "danang-laobao",
    route: "Đà Nẵng ⇄ Lao Bảo",
    price: "từ 2tr3/chuyến",
  },
  {
    id: "danang-lethuy-donghoi",
    route: "Đà Nẵng ⇄ Lệ Thủy, Đồng Hới",
    price: "từ 2tr3/chuyến",
  },
];

export const vehicles: Vehicle[] = [
  {
    id: "vf6",
    name: "VF6 (Xe điện)",
    capacity: 5,
    image: "/assets/bao-trang/vehicle-vf6.webp",
    badge: "ƯU TIÊN",
    tags: ["Yên tĩnh", "Xe điện"],
    highlights: [
      "Khoang xe yên, hợp 1-3 khách",
      "Không mùi xăng dầu",
      "Đi êm khi hành lý gọn",
    ],
    suitableFor: "1-3 khách ít vali, ưu tiên xe mới và yên tĩnh.",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    capacity: 7,
    image: "/assets/bao-trang/vehicle-innova.webp",
    tags: ["Rộng rãi", "Điều hòa"],
    highlights: [
      "Ghế ngồi dễ chịu cho chặng 3-4 giờ",
      "Cốp đựng vali tốt hơn xe nhỏ",
      "Hợp gia đình có trẻ em hoặc người lớn tuổi",
    ],
    suitableFor: "Gia đình, nhóm nhỏ và khách mang nhiều vali.",
  },
  {
    id: "xpander",
    name: "Mitsubishi Xpander",
    capacity: 7,
    image: "/assets/bao-trang/vehicle-xpander.webp",
    tags: ["Tiện nghi", "Điều hòa"],
    highlights: [
      "Dễ lên xuống khi có trẻ em hoặc người lớn tuổi",
      "Khoang xe gọn, sạch trước chuyến",
      "Hợp đón sân bay rồi đi thẳng về Quảng Trị",
    ],
    suitableFor: "Khách gia đình, công tác và chuyến cần dừng nghỉ.",
  },
  {
    id: "everest",
    name: "Ford Everest",
    capacity: 7,
    image: "/assets/bao-trang/vehicle-everest.webp",
    tags: ["Cao cấp", "Thoải mái"],
    highlights: [
      "Không gian rộng hơn cho chặng dài",
      "Ngồi chắc, hợp cung xa như Lao Bảo",
      "Giữ sự riêng tư cho khách công tác hoặc gia đình",
    ],
    suitableFor: "Khách muốn xe rộng, yên tĩnh và riêng tư hơn.",
  },
];

export const whyChooseUs: Benefit[] = [
  {
    title: "Đón trả tận nơi",
    description: "Đón ở sân bay, ga, khách sạn, nhà riêng; trả tận nhà, không phải ra bến.",
    icon: MapPin,
    tone: "green",
  },
  {
    title: "Giờ đi theo lịch bạn",
    description: "Không chờ giờ xe chạy cố định. Hẹn giờ đón khi đặt chỗ.",
    icon: Clock3,
    tone: "blue",
  },
  {
    title: "Giá rõ trước chuyến",
    description: "Xe ghép tính theo khách và điểm đến. Bao xe báo giá trước, gồm cả chờ, ghé thêm điểm.",
    icon: WalletCards,
    tone: "amber",
  },
  {
    title: "Đặt qua Zalo/SĐT",
    description: "Gửi định vị, giờ bay, số vali qua Zalo 0826 430 430.",
    icon: Headphones,
    tone: "slate",
  },
];

export const bookingSteps: ProcessStep[] = [
  {
    title: "Gửi lịch trình",
    description: "Điểm đón/trả, giờ đi hoặc giờ cần có mặt",
    icon: Route,
  },
  {
    title: "Nghe tư vấn",
    description: "Bảo Trang kiểm tra xe, chỗ và giá theo chuyến",
    icon: CalendarCheck2,
  },
  {
    title: "Chốt chuyến",
    description: "Thống nhất loại xe, số khách, hành lý, điểm hẹn",
    icon: BadgeCheck,
  },
  {
    title: "Lên xe",
    description: "Tài xế gọi trước giờ đón và chạy theo lịch đã chốt",
    icon: Sparkles,
  },
];
