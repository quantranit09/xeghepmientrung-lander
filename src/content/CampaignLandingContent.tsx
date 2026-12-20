import {
  ArrowRight,
  Car,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  WalletCards,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TripRequestForm } from "@/components/landing/TripRequestForm";
import { VehicleCard } from "@/components/landing/VehicleCard";
import { JourneyCard } from "@/components/landing/JourneyCard";
import { journeys, routePrices, seatPrices, vehicles } from "@/data/landing";
import { site } from "@/lib/site";
import { PageShell } from "@/components/landing/PageShell";
import { campaignPages, type CampaignPage } from "./campaign-pages";
import { xeGhepDestinationBySeatPriceId, xeGhepPath } from "./xe-ghep-routes";

function CampaignShowcase({ page }: { page: CampaignPage }) {
  if (page.id === "serviceArea") {
    return (
      <section className="campaign-section">
        <div className="site-container section-heading-row">
          <div>
            <span className="section-kicker">
              <MapPin size={22} aria-hidden="true" />
              Điểm đón/trả nổi bật
            </span>
            <h2>Các chặng khách thường hỏi trước khi đặt xe</h2>
          </div>
          <Link className="section-link" href={campaignPages.pricing.route}>
            Xem giá
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="site-container journey-grid">
          {journeys.map((journey) => (
            <JourneyCard journey={journey} key={journey.id} />
          ))}
        </div>
      </section>
    );
  }

  if (page.id === "fleet") {
    return (
      <section className="campaign-section">
        <div className="site-container section-heading-row">
          <div>
            <span className="section-kicker section-kicker--fleet">
              <Car size={22} aria-hidden="true" />
              Xe đang phục vụ
            </span>
          <h2>Chọn xe theo số khách, hành lý và lịch trình</h2>
          </div>
          <Link className="section-link" href={campaignPages.pricing.route}>
            Xem giá
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="site-container vehicle-grid">
          {vehicles.map((vehicle) => (
            <VehicleCard vehicle={vehicle} key={vehicle.id} />
          ))}
        </div>
      </section>
    );
  }

  if (page.id === "contact") {
    return (
      <section className="campaign-section">
        <div className="site-container campaign-contact-grid">
          <a className="campaign-contact-card" href={site.phoneHref}>
            <Phone size={22} aria-hidden="true" />
            <span>Gọi hotline</span>
            <strong>{site.phoneDisplay}</strong>
          </a>
          <a className="campaign-contact-card" href={site.zaloUrl} target="_blank" rel="nofollow noopener">
            <MessageCircle size={22} aria-hidden="true" />
            <span>Nhắn Zalo</span>
            <strong>{site.phoneDisplay}</strong>
          </a>
          <a className="campaign-contact-card" href={`mailto:${site.email}`}>
            <Mail size={22} aria-hidden="true" />
            <span>Email</span>
            <strong>{site.email}</strong>
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="campaign-section">
      <div className="site-container section-heading-row">
        <div>
          <span className="section-kicker section-kicker--price">
            <WalletCards size={22} aria-hidden="true" />
            {page.id === "pricing" ? "Bảng giá xe riêng" : "Giá tuyến phổ biến"}
          </span>
          <h2>{page.id === "pricing" ? "Xe riêng / bao xe 4-7 chỗ, giá mỗi chuyến" : "Xem nhanh giá bao xe để so trước khi đặt"}</h2>
        </div>
        {page.id === "pricing" ? (
          <Link className="section-link" href={campaignPages.fleet.route}>
            Chọn xe
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        ) : (
          <Link className="section-link" href={campaignPages.pricing.route}>
            Xem bảng giá
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="site-container price-grid">
        {(page.id === "pricing" ? routePrices : routePrices.slice(0, 4)).map((item) => (
          <article className="price-card" key={item.id}>
            <span>{item.route}</span>
            <strong>{item.price}</strong>
          </article>
        ))}
      </div>
      <p className="site-container price-note">
        Đây là khung giá xe riêng / bao chuyến để bạn tham khảo trước. Giá cuối sẽ được báo lại theo điểm đón, điểm
        trả, giờ đi, số khách và hành lý thực tế.
      </p>
    </section>
  );
}

export function CampaignLandingContent({ page }: { page: CampaignPage }) {
  const relatedPages = Object.values(campaignPages).filter((item) => item.id !== page.id);
  const isReverseXeGhep = page.id === "xeGhepQuangTriDaNang";
  const isXeGhepPage = page.id === "xeGhep" || isReverseXeGhep;
  const isPricing = page.id === "pricing";
  const showSeatPrices = isXeGhepPage || isPricing;
  const xeGhepFormCopy = {
    title: "Đặt chỗ xe ghép",
    description: "Để lại số điện thoại, bên mình gọi lại xếp chuyến và báo giá.",
    submitLabel: "Gửi, gọi lại cho tôi",
    serviceType: isReverseXeGhep ? "Xe ghép Quảng Trị - Đà Nẵng" : "Xe ghép Đà Nẵng - Quảng Trị",
    formName: isReverseXeGhep ? "xe_ghep_qt_dn_trip_request" : "xe_ghep_trip_request",
    submittingMessage: "Đang gửi thông tin chuyến đi, chờ một chút nhé.",
    successMessage: "Bảo Trang đã nhận thông tin. Bên em sẽ gọi hoặc nhắn Zalo lại sớm.",
    dialogTitle: "Đã nhận thông tin",
    dialogDescription:
      "Bảo Trang sẽ liên hệ qua SĐT/Zalo để báo chỗ xe ghép, giờ đón dự kiến hoặc giá bao xe nếu chuyến ghép chưa phù hợp.",
  };

  return (
    <PageShell>
      <main>
        <section className="campaign-hero">
          <div className="site-container campaign-hero__grid">
            <div className="campaign-hero__copy">
              <nav aria-label="Breadcrumb" className="breadcrumb">
                <Link href="/">Trang chủ</Link>
                <span>/</span>
                <span>{page.navLabel}</span>
              </nav>
              <span className="section-kicker">{page.kicker}</span>
              <h1>{page.headline}</h1>
              <p>{page.summary}</p>
              <div className="campaign-actions">
                <a className="btn btn-primary" href="#yeu-cau-chuyen-di">
                  {isXeGhepPage ? "Hỏi chỗ xe ghép" : "Nhận báo giá"}
                </a>
                <a className="btn btn-outline" href={site.phoneHref}>
                  <Phone size={17} aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div className={`campaign-hero__media campaign-hero__media--${page.id}`}>
              <Image
                src={page.heroImage}
                alt={page.heroAlt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 760px) 100vw, 38vw"
              />
            </div>
          </div>
        </section>

        {isXeGhepPage ? (
          <section className="trip-request-section trip-request-section--campaign-top">
            <div className="site-container">
              <TripRequestForm {...xeGhepFormCopy} />
            </div>
          </section>
        ) : null}

        <section className="campaign-section campaign-section--facts">
          <div className="site-container campaign-facts">
            {page.facts.map((fact) => (
              <article className="campaign-fact" key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </article>
            ))}
          </div>
        </section>

        {showSeatPrices ? (
          <section className="campaign-section" id="bang-gia-xe-ghep">
            <div className="site-container section-heading-row">
              <div>
                <span className="section-kicker section-kicker--price">
                  <WalletCards size={22} aria-hidden="true" />
                  Bảng giá xe ghép
                </span>
                <h2>
                  {isReverseXeGhep
                    ? "Giá xe ghép Quảng Trị đi Đà Nẵng theo điểm đón"
                    : isPricing
                      ? "Xe ghép, giá mỗi khách theo điểm"
                      : "Giá xe ghép Đà Nẵng ⇄ Quảng Trị theo điểm"}
                </h2>
              </div>
            </div>
            <div className="site-container price-grid">
              {seatPrices.map((item) => {
                const destination = xeGhepDestinationBySeatPriceId(item.id);
                const label = isReverseXeGhep ? `${item.route.replace("Đà Nẵng ⇄ ", "")} → Đà Nẵng` : item.route;
                return destination ? (
                  <Link
                    className="price-card price-card--link"
                    href={xeGhepPath(destination, isReverseXeGhep ? "ve" : "di")}
                    key={item.id}
                  >
                    <span>{label}</span>
                    <strong>{item.price}</strong>
                  </Link>
                ) : (
                  <article className="price-card" key={item.id}>
                    <span>{label}</span>
                    <strong>{item.price}</strong>
                  </article>
                );
              })}
            </div>
            <p className="site-container price-note">
              Giá mỗi khách, đón trả tận nơi, áp dụng cả hai chiều. Tết, lễ báo giá riêng.{" "}
              {isReverseXeGhep ? (
                <Link href={campaignPages.xeGhep.route}>Xem chiều Đà Nẵng đi Quảng Trị</Link>
              ) : (
                <Link href={campaignPages.xeGhepQuangTriDaNang.route}>Xem chiều Quảng Trị về Đà Nẵng</Link>
              )}
            </p>
          </section>
        ) : null}

        {isPricing ? <CampaignShowcase page={page} /> : null}

        <section className="campaign-section campaign-section--soft">
          <div className="site-container campaign-copy-grid">
            <article className="campaign-panel campaign-panel--answer">
              <h2>{page.answerTitle}</h2>
              <p>{page.answer}</p>
            </article>
            <article className="campaign-panel">
              <h2>{page.detailsTitle}</h2>
              <ul className="campaign-list">
                {page.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="campaign-section">
          <div className="site-container campaign-copy-grid">
            <article className="campaign-panel">
              <h2>{page.planningTitle}</h2>
              <ul className="campaign-list">
                {page.planning.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <div className="campaign-section-stack">
              {page.sections.map((section) => (
                <article className="campaign-panel campaign-panel--compact" key={section.title}>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {isPricing ? null : <CampaignShowcase page={page} />}

        {page.id !== "fleet" ? (
          <section className="campaign-section campaign-section--soft">
            <div className="site-container campaign-related">
              {relatedPages.slice(0, 4).map((item) => (
                <Link className="guide-card" href={item.route} key={item.id}>
                  <h3>{item.navLabel}</h3>
                  <p>{item.cardDescription}</p>
                  <span>
                    Xem trang
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {!isXeGhepPage ? (
          <section className="trip-request-section">
            <div className="site-container">
              <TripRequestForm />
            </div>
          </section>
        ) : null}
      </main>
    </PageShell>
  );
}
