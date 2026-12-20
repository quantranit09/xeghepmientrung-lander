import {
  ArrowRight,
  Car,
  ChevronRight,
  Route,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import Image from "next/image";
import { PageShell } from "@/components/landing/PageShell";
import { TripRequestForm } from "@/components/landing/TripRequestForm";
import { JourneyCard } from "@/components/landing/JourneyCard";
import { VehicleCard } from "@/components/landing/VehicleCard";
import { campaignPages } from "@/content/campaign-pages";
import { xeGhepDestinationBySeatPriceId, xeGhepPath } from "@/content/xe-ghep-routes";
import {
  bookingSteps,
  heroBenefits,
  journeys,
  routePrices,
  seatPrices,
  vehicles,
  whyChooseUs,
} from "@/data/landing";
import { site } from "@/lib/site";

const homeGuides = [
  {
    href: "/bai-viet/tim-xe-ghep-da-nang-quang-tri",
    title: "Kinh nghiệm đi xe ghép Đà Nẵng - Quảng Trị",
    description: "Hỏi gì trước khi đặt, mang hành lý thế nào, khi nào nên chuyển sang bao xe.",
  },
  {
    href: "/bai-viet/xe-san-bay-da-nang-di-quang-tri",
    title: "Xe sân bay Đà Nẵng đi Quảng Trị",
    description: "Gửi giờ hạ cánh, số khách và vali để xe đón đúng lúc ở sân bay.",
  },
  {
    href: "/bai-viet/xe-da-nang-di-dong-ha",
    title: "Xe Đà Nẵng đi Đông Hà",
    description: "Đi công tác, khám bệnh, về quê: chọn xe ghép hay xe riêng cho chặng Đông Hà.",
  },
  {
    href: "/bai-viet/so-sanh-xe-khach-va-xe-rieng",
    title: "So sánh xe khách và xe riêng",
    description: "Khác nhau ở giờ đi, chỗ đón trả và tổng chi phí khi đi nhóm.",
  },
];

export function HomeContent() {
  return (
    <PageShell>
      <main>
        <section className="hero-section">
          <Image
            className="hero-background"
            src="/assets/bao-trang/hero-dragon-bridge-transfer.webp"
            alt="Xe ghép và xe riêng Đà Nẵng - Quảng Trị"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="hero-wash" aria-hidden="true" />
          <div className="site-container hero-layout">
            <div className="hero-copy">
              <h1>
                <span>Xe Đà Nẵng ⇄ Quảng Trị</span>
                <strong>Đón, trả tận nơi, đi theo lịch của bạn</strong>
              </h1>
              <p className="hero-copy__desktop">
                Xe ghép từ 350k/khách hoặc xe riêng 4-7 chỗ · Sân bay, khách sạn, nhà riêng · Về Hải Lăng, Đông Hà,
                La Vang, Lao Bảo
              </p>
              <p className="hero-copy__mobile">Xe ghép từ 350k · Xe riêng 4-7 chỗ</p>
            </div>
          </div>

          <h2 className="sr-only">Lợi ích chính khi đặt xe</h2>
          <div className="site-container benefit-strip">
            {heroBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article className={`benefit-card benefit-card--${benefit.tone}`} key={benefit.title}>
                  <span>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="trip-request-section motion-reveal">
          <div className="site-container">
            <TripRequestForm
              title="Đặt xe ghép / xe riêng"
              description="Để lại số điện thoại, bên mình gọi lại báo giá trong ít phút."
              serviceType="Xe ghép / xe riêng Đà Nẵng - Quảng Trị"
            />
          </div>
        </section>

        <section className="geo-answer-section">
          <div className="site-container geo-answer">
            <div>
              <span className="section-kicker section-kicker--plain">Dịch vụ</span>
              <h2>Bảo Trang Transport cung cấp dịch vụ gì?</h2>
              <p>
                Bảo Trang Transport chạy{" "}
                <a href={campaignPages.xeGhep.route}>xe ghép Đà Nẵng - Quảng Trị</a> từ 350.000đ/khách, và nhận xe riêng,
                xe hợp đồng, transfer theo chuyến từ Đà Nẵng về Quảng Trị. Khách
                thường hỏi các điểm như Hải Lăng, Đông Hà, La Vang, Lao Bảo, hoặc ghé thêm Huế, Quảng Bình. Bạn chỉ cần
                gửi nơi đón, nơi trả, giờ cần đi hoặc giờ cần có mặt, số khách và vali; Bảo Trang sẽ nhắc loại xe nên
                đi và báo giá trước khi giữ chuyến.
              </p>
            </div>
            <dl className="geo-facts">
              <div>
                <dt>Nhận chuyến</dt>
                <dd>Xe ghép / xe riêng / bao xe</dd>
              </div>
              <div>
                <dt>Tuyến thường hỏi</dt>
                <dd>Đà Nẵng ⇄ Quảng Trị</dd>
              </div>
              <div>
                <dt>Hỏi giá nhanh</dt>
                <dd>{site.phoneDisplay} hoặc Zalo</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="hanh-trinh" className="content-section">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker section-kicker--journey">
                <Route size={22} aria-hidden="true" />
                Khu vực phục vụ
              </span>
              <h2>Các điểm đón/trả thường được yêu cầu</h2>
            </div>
            <a href={campaignPages.serviceArea.route} className="section-link">
              Xem tất cả
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="site-container journey-grid">
            {journeys.map((journey) => (
              <JourneyCard journey={journey} className="motion-reveal" key={journey.id} />
            ))}
          </div>
        </section>

        <section id="gia" className="content-section content-section--prices">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker section-kicker--price">
                <WalletCards size={22} aria-hidden="true" />
                Giá tham khảo
              </span>
              <h2>Xe ghép tính theo khách, xe riêng tính theo chuyến</h2>
            </div>
            <a href={campaignPages.contact.route} className="section-link">
              Nhận báo giá
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
          <h3 className="site-container price-subhead">
            Xe ghép <span>giá mỗi khách, đón trả tận nơi, hai chiều cùng giá</span>
          </h3>
          <div className="site-container price-grid price-grid--seats">
            {seatPrices.map((item) => {
              const destination = xeGhepDestinationBySeatPriceId(item.id);
              return destination ? (
                <a
                  className="price-card price-card--link motion-reveal"
                  href={xeGhepPath(destination, "di")}
                  key={item.id}
                >
                  <span>{item.route}</span>
                  <strong>{item.price}</strong>
                </a>
              ) : null;
            })}
          </div>
          <h3 className="site-container price-subhead">
            Xe riêng / bao xe <span>giá mỗi chuyến xe 4-7 chỗ</span>
          </h3>
          <div className="site-container price-grid">
            {routePrices.map((item) => (
              <article className="price-card motion-reveal" key={item.id}>
                <span>{item.route}</span>
                <strong>{item.price}</strong>
              </article>
            ))}
          </div>
          <p className="site-container price-note">
            Giá xe riêng là giá khởi điểm; đi sáng sớm, chờ lâu hoặc ghé thêm điểm sẽ báo lại trước chuyến. Chiều về
            xem <a href={campaignPages.xeGhepQuangTriDaNang.route}>xe ghép Quảng Trị đi Đà Nẵng</a>.
          </p>
        </section>

        <section id="cach-di-xe-ghep" className="content-section content-section--soft">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker section-kicker--plain">Cách đi</span>
              <h2>Đi xe ghép Đà Nẵng - Quảng Trị thế nào?</h2>
            </div>
          </div>
          <div className="site-container how-grid">
            <article className="how-card motion-reveal">
              <h3>1. Đặt chỗ</h3>
              <p>
                Gọi hoặc nhắn Zalo {site.phoneDisplay}, gửi điểm đón, điểm trả, ngày giờ muốn đi và số khách. Không
                tiện gọi thì để lại số điện thoại ở form trên trang, bên mình gọi lại.
              </p>
            </article>
            <article className="how-card motion-reveal">
              <h3>2. Đón trả tận nơi</h3>
              <p>
                Xe đón ở sân bay, ga, khách sạn hay nhà riêng tại Đà Nẵng và trả tận nhà ở Quảng Trị. Chiều về thì đón
                tận nhà ở Đông Hà, Hải Lăng, TX Quảng Trị và các điểm trong bảng giá, trả tận nơi ở Đà Nẵng.
              </p>
            </article>
            <article className="how-card motion-reveal">
              <h3>3. Giờ đến</h3>
              <p>
                Xe ghép ghé đón, trả thêm khách cùng chiều nên giờ đến có thể lệch so với đi thẳng. Đi Đông Hà thường
                mất khoảng 3-4 tiếng. Cần kịp chuyến bay hay giờ hẹn khám thì báo khi đặt để bên mình hẹn giờ đón sớm
                hơn.
              </p>
            </article>
            <article className="how-card motion-reveal">
              <h3>4. Khi nào nên bao xe</h3>
              <p>
                Đi 3-4 người, nhiều hành lý, có người già hay trẻ nhỏ cần dừng nghỉ, hoặc phải đến đúng giờ thì{" "}
                <a href={campaignPages.xeRieng.route}>bao xe riêng 4-7 chỗ</a> thường tiện hơn. Ví dụ đi Đông Hà: 4
                khách đi ghép là 1,6 triệu, bao xe từ 1,7 triệu.
              </p>
            </article>
          </div>
        </section>

        <section id="dich-vu" className="content-section content-section--soft">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker section-kicker--fleet">
                <Car size={22} aria-hidden="true" />
                Dòng xe phục vụ
              </span>
              <h2>Chọn xe theo số khách và số vali</h2>
            </div>
            <a href={campaignPages.fleet.route} className="section-link">
              Xem tất cả
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="site-container vehicle-grid">
            {vehicles.map((vehicle) => (
              <VehicleCard vehicle={vehicle} className="motion-reveal" key={vehicle.id} />
            ))}
          </div>
          <div className="site-container center-action">
            <a className="btn btn-outline" href={campaignPages.fleet.route}>
              Xem tất cả dòng xe
            </a>
          </div>
        </section>

        <section id="vi-sao" className="content-section">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker section-kicker--plain">Vì sao chọn {site.shortName}</span>
              <h2>Đi xe ghép, xe riêng không phải ra bến</h2>
            </div>
          </div>
          <div className="site-container why-grid">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <article className="why-card motion-reveal" key={item.title}>
                  <span>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section content-section--steps">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker">Quy trình</span>
              <h2>Đặt xe không cần vòng vo</h2>
            </div>
          </div>
          <div className="site-container stepper">
            {bookingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article className="step-card motion-reveal" key={step.title}>
                  <span className="step-card__number">{index + 1}</span>
                  <span className="step-card__icon">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < bookingSteps.length - 1 ? (
                    <ArrowRight className="step-arrow" size={18} aria-hidden="true" />
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <section id="cam-nang" className="content-section">
          <div className="site-container section-heading-row motion-reveal">
            <div>
              <span className="section-kicker section-kicker--plain">Cẩm nang</span>
              <h2>Đọc trước khi đặt xe</h2>
            </div>
            <a href="/bai-viet" className="section-link">
              Tất cả bài viết
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="site-container article-list-grid article-list-grid--home">
            {homeGuides.map((guide) => (
              <a className="guide-card motion-reveal" href={guide.href} key={guide.href}>
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>
                <span>
                  Đọc bài
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="closing-cta motion-reveal">
          <div className="site-container closing-cta__inner">
            <div>
              <ShieldCheck size={28} aria-hidden="true" />
              <h2>Cần xe Đà Nẵng ⇄ Quảng Trị?</h2>
              <p>Gửi điểm đón, điểm trả, giờ đi và số vali; {site.shortName} sẽ kiểm tra xe còn lịch và báo giá.</p>
            </div>
            <a className="btn btn-primary" href={campaignPages.contact.route}>
              Nhận giá chuyến đi
            </a>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
