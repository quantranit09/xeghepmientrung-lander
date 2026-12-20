/**
 * Trang xe ghép theo từng điểm ở Quảng Trị, mỗi điểm 2 chiều.
 * Giá ghế lấy từ bảng giá đã duyệt (seatPrices trong src/data/landing.ts).
 * Quãng đường là số làm tròn theo quốc lộ 1 qua Huế, chỉ để khách hình dung.
 */

export type XeGhepDirection = "di" | "ve";

export type XeGhepQa = {
  question: string;
  answer: string;
};

export type XeGhepPhoto = {
  src: string;
  alt: string;
  credit: {
    author: string;
    license: string;
    licenseUrl: string;
    sourceUrl: string;
  };
};

/** Ảnh mặc định khi điểm chưa có ảnh riêng. */
export const defaultXeGhepPhoto = {
  src: "/assets/bao-trang/journey-quang-tri.webp",
  alt: "Thành Cổ Quảng Trị",
};

export type XeGhepDestination = {
  id: string;
  /** Phần tên trong URL: /xe-ghep-da-nang-di-{slug}, /xe-ghep-{slug}-di-da-nang */
  slug: string;
  /** Tên dùng trong H1, title */
  name: string;
  /** Giá ghế, nghìn đồng */
  price: number;
  /** Quãng đường từ trung tâm Đà Nẵng, km, làm tròn */
  km: string;
  /** id trong seatPrices */
  seatPriceId: string;
  /** id trong routePrices nếu có giá bao xe cho điểm này */
  baoXePriceId?: string;
  intro: string;
  places: string[];
  notes: string[];
  qa: XeGhepQa[];
  nearby: string[];
  /** Ảnh Wikimedia Commons, bắt buộc hiện dòng ghi nguồn */
  photo?: XeGhepPhoto;
};

const CC_BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";

export const xeGhepDestinations: XeGhepDestination[] = [
  {
    id: "dongHa",
    slug: "dong-ha",
    name: "Đông Hà",
    price: 400,
    km: "170",
    seatPriceId: "ghep-dongha",
    baoXePriceId: "danang-dongha",
    intro:
      "Đông Hà là trung tâm của Quảng Trị, nằm ở chỗ quốc lộ 1 gặp quốc lộ 9, cách Đà Nẵng khoảng 170 km.",
    places: [
      "Ga Đông Hà, bến xe Đông Hà",
      "Bệnh viện Đa khoa tỉnh Quảng Trị",
      "Chợ Đông Hà và các phường trung tâm",
      "Nhà riêng dọc Lê Duẩn, Hùng Vương, quốc lộ 9",
    ],
    notes: [
      "Đông Hà có nhiều khách đi lại nên dễ ghép được người cùng chiều.",
      "Đi khám hay tái khám ở bệnh viện thì báo giờ hẹn khám để bên mình tính giờ đón.",
      "Từ Đông Hà đi tiếp Cam Lộ, Gio Linh, Cửa Việt chỉ thêm một đoạn ngắn, giá từng điểm có ở bảng bên dưới.",
    ],
    qa: [
      {
        question: "Xe ghép Đà Nẵng - Đông Hà đi mất bao lâu?",
        answer:
          "Khoảng 3-4 tiếng, tùy xe ghé đón mấy khách và chỗ đón, chỗ trả của bạn ở đâu.",
      },
      {
        question: "Có trả ở ga hay bến xe Đông Hà không?",
        answer:
          "Có, nhưng xe đã trả tận nơi thì cứ ghi địa chỉ nhà, cơ quan hay bệnh viện, không cần ra ga hay bến xe.",
      },
    ],
    nearby: ["thiXaQuangTri", "camLo", "gioLinh", "cuaViet"],
    photo: {
      src: "/assets/bao-trang/place-dong-ha.webp",
      alt: "Chợ Đông Hà, Quảng Trị",
      credit: {
        author: "Linhcandng",
        license: "CC BY-SA 3.0",
        licenseUrl: CC_BY_SA_3,
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ch%E1%BB%A3_%C4%90%C3%B4ng_H%C3%A0,_Qu%E1%BA%A3ng_Tr%E1%BB%8B.jpeg",
      },
    },
  },
  {
    id: "haiLang",
    slug: "hai-lang",
    name: "Hải Lăng",
    price: 350,
    km: "140",
    seatPriceId: "ghep-hailang",
    baoXePriceId: "danang-hailang",
    intro:
      "Hải Lăng là huyện phía nam Quảng Trị, giáp Huế, cách Đà Nẵng khoảng 140 km. Đây là đoạn đầu tiên của Quảng Trị trên đường từ Đà Nẵng ra.",
    places: [
      "Thị trấn Diên Sanh",
      "Mỹ Chánh và các xã giáp ranh Huế",
      "Các xã dọc quốc lộ 1 và đường ven biển",
    ],
    notes: [
      "Hải Lăng nằm ngay trên đường ra Đông Hà nên dễ ghép chung với khách đi các điểm xa hơn.",
      "Nhà ở các xã ven biển, xa quốc lộ 1 thì gửi vị trí Zalo để tài xế tới đúng chỗ.",
      "Muốn ghé La Vang hoặc TX Quảng Trị trên đường thì báo khi đặt để tính giá.",
    ],
    qa: [
      {
        question: "Xe ghép có vào tận xã ở Hải Lăng không?",
        answer:
          "Có, xe trả tận địa chỉ. Xã xa quốc lộ thì ghi rõ thôn, xã hoặc gửi định vị khi đặt.",
      },
      {
        question: "Hải Lăng và La Vang có cùng giá không?",
        answer: "Không. Hải Lăng 350.000đ, La Vang 400.000đ một khách.",
      },
    ],
    nearby: ["laVang", "thiXaQuangTri", "dongHa", "trieuPhong"],
  },
  {
    id: "laVang",
    slug: "la-vang",
    name: "La Vang",
    price: 400,
    km: "150",
    seatPriceId: "ghep-lavang",
    intro:
      "La Vang thuộc Hải Lăng, cách TX Quảng Trị vài cây số, là nơi có Trung tâm hành hương Đức Mẹ La Vang.",
    places: [
      "Trung tâm hành hương Đức Mẹ La Vang",
      "Nhà khách, nhà nghỉ quanh khu hành hương",
      "Nhà riêng ở Hải Phú và các xã lân cận",
    ],
    notes: [
      "Dịp lễ và hành hương, nhất là tháng 8, khách đi La Vang đông hơn ngày thường. Đặt sớm vài ngày để dễ xếp chỗ.",
      "Đi theo đoàn từ 4 người trở lên thì hỏi giá bao xe 7 chỗ hoặc 16 chỗ, nhiều khi tiện hơn đi ghép.",
      "Cần ghé Huế hay Thành Cổ Quảng Trị trên đường thì báo trước để tính lịch.",
    ],
    qa: [
      {
        question: "Xe có trả tận khu hành hương La Vang không?",
        answer: "Có. Bạn ghi tên nhà khách hoặc khu bạn ở, xe trả đúng chỗ.",
      },
      {
        question: "Đi La Vang về trong ngày được không?",
        answer:
          "Đi ghép thì chiều về là một chuyến ghép khác, giờ về phụ thuộc khách cùng chiều. Muốn về đúng giờ trong ngày, có xe chờ, thì nên bao xe.",
      },
    ],
    nearby: ["haiLang", "thiXaQuangTri", "dongHa", "trieuPhong"],
    photo: {
      src: "/assets/bao-trang/place-la-vang.webp",
      alt: "Tháp chuông nhà thờ La Vang",
      credit: {
        author: "Hoangvantoanajc",
        license: "CC BY-SA 3.0",
        licenseUrl: CC_BY_SA_3,
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Th%C3%A1p_chu%C3%B4ng_nh%C3%A0_th%E1%BB%9D_La_Vang.JPG",
      },
    },
  },
  {
    id: "thiXaQuangTri",
    slug: "thi-xa-quang-tri",
    name: "TX Quảng Trị",
    price: 400,
    km: "155",
    seatPriceId: "ghep-txquangtri",
    baoXePriceId: "danang-quangtri",
    intro:
      "Thị xã Quảng Trị nằm bên sông Thạch Hãn, cách Đông Hà khoảng 12 km về phía nam, là nơi có Thành Cổ Quảng Trị.",
    places: [
      "Thành Cổ Quảng Trị và khu trung tâm thị xã",
      "Các phường, xã hai bên quốc lộ 1",
      "Nhà riêng gần sông Thạch Hãn",
    ],
    notes: [
      "Đi viếng Thành Cổ thì ghi điểm xuống là Thành Cổ, xe trả ngay cổng.",
      "TX Quảng Trị nằm giữa Hải Lăng và Đông Hà nên dễ có khách đi cùng chiều.",
      "Cuối tháng 7 nhiều đoàn về viếng Thành Cổ, nên đặt sớm hơn ngày thường.",
    ],
    qa: [
      {
        question: "Xe ghép đi TX Quảng Trị có trả ở Thành Cổ không?",
        answer: "Có. Thành Cổ, nhà riêng hay khách sạn trong thị xã đều trả tận nơi.",
      },
      {
        question: "Giá đi TX Quảng Trị có khác Đông Hà không?",
        answer: "Không, cùng 400.000đ một khách.",
      },
    ],
    nearby: ["laVang", "haiLang", "trieuPhong", "dongHa"],
  },
  {
    id: "trieuPhong",
    slug: "trieu-phong",
    name: "Triệu Phong",
    price: 400,
    km: "160",
    seatPriceId: "ghep-trieuphong",
    intro:
      "Triệu Phong nằm giữa TX Quảng Trị và Đông Hà, trải từ quốc lộ 1 ra tới biển, trung tâm là thị trấn Ái Tử.",
    places: [
      "Thị trấn Ái Tử",
      "Các xã dọc quốc lộ 1",
      "Các xã ven biển như Triệu An, Triệu Vân",
    ],
    notes: [
      "Nhà gần Ái Tử, sát quốc lộ 1 thì dễ ghép chung với khách đi Đông Hà.",
      "Ở các xã ven biển thì ghi rõ thôn hoặc gửi định vị để tài xế vào đúng nhà.",
      "Đi nhóm 3 người trở lên thì so thêm giá bao xe.",
    ],
    qa: [
      {
        question: "Xe có vào tận các xã ven biển Triệu Phong không?",
        answer: "Có, xe trả tận nhà. Ghi rõ thôn, xã khi đặt để bên mình tính đường.",
      },
      {
        question: "Nên đặt xe ghép đi Triệu Phong trước bao lâu?",
        answer:
          "Càng sớm càng dễ ghép. Cần đi trong ngày thì gọi để bên mình xem xe nào đang chạy cùng chiều.",
      },
    ],
    nearby: ["thiXaQuangTri", "dongHa", "cuaViet", "laVang"],
  },
  {
    id: "camLo",
    slug: "cam-lo",
    name: "Cam Lộ",
    price: 450,
    km: "180",
    seatPriceId: "ghep-camlo",
    intro:
      "Cam Lộ nằm trên quốc lộ 9, cách Đông Hà khoảng 12 km về phía tây, trên đường lên Khe Sanh, Lao Bảo.",
    places: [
      "Thị trấn Cam Lộ",
      "Các xã dọc quốc lộ 9",
      "Cam Hiếu, Cam Thành và các xã lân cận",
    ],
    notes: [
      "Cam Lộ nằm trên đường lên Lao Bảo nên có thể ghép chung với khách đi Khe Sanh, Lao Bảo.",
      "Nhà xa quốc lộ 9 thì gửi định vị khi đặt.",
      "Muốn ghé Đông Hà làm việc trước khi về Cam Lộ thì báo khi đặt để tính lịch.",
    ],
    qa: [
      {
        question: "Xe ghép Đà Nẵng đi Cam Lộ có đi qua Đông Hà không?",
        answer:
          "Có, Cam Lộ nằm sau Đông Hà theo quốc lộ 9, nên xe đi qua Đông Hà rồi rẽ lên.",
      },
      {
        question: "Đi Cam Lộ giá bao nhiêu?",
        answer: "450.000đ một khách, đón trả tận nơi, áp dụng cả hai chiều.",
      },
    ],
    nearby: ["dongHa", "laoBao", "gioLinh", "trieuPhong"],
  },
  {
    id: "gioLinh",
    slug: "gio-linh",
    name: "Gio Linh",
    price: 450,
    km: "185",
    seatPriceId: "ghep-giolinh",
    baoXePriceId: "danang-giolinh",
    intro:
      "Gio Linh nằm phía bắc Đông Hà theo quốc lộ 1, trải ra tới biển, giáp Vĩnh Linh ở cầu Hiền Lương.",
    places: [
      "Thị trấn Gio Linh",
      "Các xã dọc quốc lộ 1",
      "Vùng biển Gio Hải",
      "Nghĩa trang liệt sĩ quốc gia Trường Sơn",
    ],
    notes: [
      "Đi viếng Nghĩa trang Trường Sơn thì báo trước, vì nghĩa trang nằm cách xa quốc lộ 1.",
      "Đi tiếp ra Vĩnh Linh, Cửa Tùng thì xem giá Vĩnh Linh.",
      "Nhà ở các xã biển thì gửi định vị để tài xế tới đúng chỗ.",
    ],
    qa: [
      {
        question: "Xe ghép có chở tới Nghĩa trang Trường Sơn không?",
        answer:
          "Có, xe trả tận nơi. Báo khi đặt để bên mình tính thêm đoạn đường từ quốc lộ 1 vào.",
      },
      {
        question: "Đi Gio Linh giá bao nhiêu?",
        answer: "450.000đ một khách, cả chiều đi và chiều về Đà Nẵng.",
      },
    ],
    nearby: ["vinhLinh", "cuaViet", "dongHa", "camLo"],
    photo: {
      src: "/assets/bao-trang/place-gio-linh.webp",
      alt: "Sông Bến Hải và cầu Hiền Lương",
      credit: {
        author: "Rolf Müller",
        license: "CC BY-SA 3.0",
        licenseUrl: CC_BY_SA_3,
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Benhairiver1.jpg",
      },
    },
  },
  {
    id: "cuaViet",
    slug: "cua-viet",
    name: "Cửa Việt",
    price: 450,
    km: "185",
    seatPriceId: "ghep-cuaviet",
    intro:
      "Cửa Việt là thị trấn biển ở cửa sông Thạch Hãn, cách Đông Hà khoảng 15 km về phía đông.",
    places: [
      "Thị trấn Cửa Việt",
      "Bãi biển Cửa Việt và các khu nghỉ ven biển",
      "Khu vực cảng Cửa Việt",
    ],
    notes: [
      "Mùa hè khách đi biển Cửa Việt đông hơn, đặt sớm để dễ xếp chỗ.",
      "Ở resort hay nhà nghỉ ven biển thì ghi tên nơi ở, xe trả tận cửa.",
      "Cả nhà đi biển thì hỏi giá bao xe 7 chỗ để so với đi ghép.",
    ],
    qa: [
      {
        question: "Xe có trả tận khu nghỉ ở biển Cửa Việt không?",
        answer: "Có. Ghi tên resort hoặc nhà nghỉ, xe trả tận cửa.",
      },
      {
        question: "Đi Cửa Việt giá bao nhiêu?",
        answer: "450.000đ một khách, đón trả tận nơi, giá như nhau cả hai chiều.",
      },
    ],
    nearby: ["gioLinh", "dongHa", "trieuPhong", "vinhLinh"],
    photo: {
      src: "/assets/bao-trang/place-cua-viet.webp",
      alt: "Bãi biển Cửa Việt buổi sáng",
      credit: {
        author: "AsaHiguitaMizu",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Morning_-_Cua_Viet_beach.jpg",
      },
    },
  },
  {
    id: "vinhLinh",
    slug: "vinh-linh",
    name: "Vĩnh Linh",
    price: 500,
    km: "205",
    seatPriceId: "ghep-vinhlinh",
    baoXePriceId: "danang-vinhlinh",
    intro:
      "Vĩnh Linh nằm phía bắc sông Bến Hải, trung tâm là thị trấn Hồ Xá; có biển Cửa Tùng và địa đạo Vịnh Mốc.",
    places: [
      "Thị trấn Hồ Xá",
      "Biển Cửa Tùng",
      "Địa đạo Vịnh Mốc",
      "Các xã dọc quốc lộ 1",
    ],
    notes: [
      "Vĩnh Linh xa hơn Đông Hà khoảng 35 km, nên đặt sớm để bên mình xếp khách cùng chiều.",
      "Đi biển Cửa Tùng hay địa đạo Vịnh Mốc thì ghi rõ điểm xuống.",
      "Đi nhóm 4 người thì so thêm giá bao xe, chênh lệch không nhiều.",
    ],
    qa: [
      {
        question: "Xe ghép có trả ở biển Cửa Tùng không?",
        answer: "Có, xe trả tận nơi, kể cả nhà nghỉ ven biển Cửa Tùng.",
      },
      {
        question: "Đi Vĩnh Linh giá bao nhiêu?",
        answer: "500.000đ một khách, áp dụng cả chiều Vĩnh Linh về Đà Nẵng.",
      },
    ],
    nearby: ["gioLinh", "cuaViet", "dongHa", "camLo"],
    photo: {
      src: "/assets/bao-trang/place-vinh-linh.webp",
      alt: "Biển Cửa Tùng, Vĩnh Linh",
      credit: {
        author: "upyernoz",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Cua_Tung_Beach.jpg",
      },
    },
  },
  {
    id: "laoBao",
    slug: "lao-bao",
    name: "Lao Bảo, Khe Sanh",
    price: 600,
    km: "235-250",
    seatPriceId: "ghep-laobao",
    baoXePriceId: "danang-laobao",
    intro:
      "Khe Sanh và Lao Bảo thuộc Hướng Hóa, nằm trên quốc lộ 9 phía tây Đông Hà. Lao Bảo có cửa khẩu quốc tế sang Lào.",
    places: [
      "Thị trấn Khe Sanh",
      "Thị trấn Lao Bảo, cửa khẩu Lao Bảo",
      "Các xã dọc quốc lộ 9 qua Đakrông",
    ],
    notes: [
      "Đoạn quốc lộ 9 từ Cam Lộ lên Khe Sanh là đường đèo, xe chạy chậm hơn đường bằng, nên tính dư thời gian.",
      "Đây là chặng xa nhất, nên đặt trước để bên mình xếp khách cùng chiều.",
      "Qua cửa khẩu sang Lào thì xe trả tới cửa khẩu Lao Bảo, giấy tờ xuất cảnh bạn tự chuẩn bị.",
    ],
    qa: [
      {
        question: "Khe Sanh và Lao Bảo có cùng giá không?",
        answer: "Cùng 600.000đ một khách.",
      },
      {
        question: "Đi nhóm lên Lao Bảo nên ghép hay bao xe?",
        answer:
          "4 khách đi ghép là 2.400.000đ, còn bao xe Đà Nẵng - Lao Bảo từ 2.300.000đ một chuyến. Đi từ 4 người thì bao xe lợi hơn.",
      },
    ],
    nearby: ["camLo", "dongHa", "gioLinh", "vinhLinh"],
    photo: {
      src: "/assets/bao-trang/place-lao-bao.webp",
      alt: "Cửa khẩu quốc tế Lao Bảo",
      credit: {
        author: "Bùi Thụy Đào Nguyên",
        license: "CC BY-SA 3.0",
        licenseUrl: CC_BY_SA_3,
        sourceUrl: "https://commons.wikimedia.org/wiki/File:C%E1%BB%ADa_kh%E1%BA%A9u_Lao_B%E1%BA%A3o.jpg",
      },
    },
  },
];

export function xeGhepPath(destination: XeGhepDestination, direction: XeGhepDirection) {
  return direction === "di"
    ? `/xe-ghep-da-nang-di-${destination.slug}`
    : `/xe-ghep-${destination.slug}-di-da-nang`;
}

export type XeGhepRoutePage = {
  pathSlug: string;
  path: string;
  direction: XeGhepDirection;
  destination: XeGhepDestination;
};

export const xeGhepRoutePages: XeGhepRoutePage[] = xeGhepDestinations.flatMap((destination) =>
  (["di", "ve"] as const).map((direction) => {
    const path = xeGhepPath(destination, direction);
    return { pathSlug: path.slice(1), path, direction, destination };
  }),
);

export function xeGhepRouteBySlug(pathSlug: string) {
  return xeGhepRoutePages.find((page) => page.pathSlug === pathSlug) ?? null;
}

export function xeGhepDestinationById(id: string) {
  return xeGhepDestinations.find((destination) => destination.id === id) ?? null;
}

export function xeGhepDestinationBySeatPriceId(seatPriceId: string) {
  return xeGhepDestinations.find((destination) => destination.seatPriceId === seatPriceId) ?? null;
}

export function xeGhepCopy({ destination, direction }: Pick<XeGhepRoutePage, "destination" | "direction">) {
  const { name, price } = destination;
  const priceText = `${price}k`;
  const from = direction === "di" ? "Đà Nẵng" : name;
  const to = direction === "di" ? name : "Đà Nẵng";
  const heading = `Xe ghép ${from} đi ${to}`;

  return {
    heading,
    title: `${heading} ${priceText}, đón trả tận nhà | Bảo Trang`,
    description:
      direction === "di"
        ? `${heading} ${price}.000đ/khách: đón ở sân bay, ga, khách sạn, nhà riêng tại Đà Nẵng, trả tận nhà ở ${name}. Giờ đi theo lịch bạn hẹn. Gọi/Zalo 0826 430 430.`
        : `${heading} ${price}.000đ/khách: đón tận nhà ở ${name}, trả ở sân bay, ga, khách sạn, nhà riêng tại Đà Nẵng. Giờ đi theo lịch bạn hẹn. Gọi/Zalo 0826 430 430.`,
    serviceType: `Xe ghép ${from} - ${to}`,
  };
}
