import { ArrowRight, Phone, WalletCards } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/landing/PageShell";
import { TripRequestForm } from "@/components/landing/TripRequestForm";
import { routePrices } from "@/data/landing";
import { site } from "@/lib/site";
import { campaignPages } from "./campaign-pages";
import {
  defaultXeGhepPhoto,
  xeGhepCopy,
  xeGhepDestinationById,
  xeGhepPath,
  type XeGhepRoutePage,
} from "./xe-ghep-routes";

export function XeGhepRouteContent({ page }: { page: XeGhepRoutePage }) {
  const { destination, direction } = page;
  const isOutbound = direction === "di";
  const copy = xeGhepCopy(page);
  const hubPage = isOutbound ? campaignPages.xeGhep : campaignPages.xeGhepQuangTriDaNang;
  const reversePath = xeGhepPath(destination, isOutbound ? "ve" : "di");
  const reverseHeading = xeGhepCopy({ destination, direction: isOutbound ? "ve" : "di" }).heading;
  const baoXe = routePrices.find((item) => item.id === destination.baoXePriceId);
  const photo = destination.photo ?? defaultXeGhepPhoto;
  const credit = destination.photo?.credit;
  const seatPrice = `${destination.price}.000đ`;
  const nearby = destination.nearby
    .map((id) => xeGhepDestinationById(id))
    .filter((item) => item !== null);

  const summary = isOutbound
    ? `${destination.intro} Xe đón bạn ở sân bay, ga, khách sạn hay nhà riêng tại Đà Nẵng, trả tận nơi ở ${destination.name}. Giờ đi theo lịch bạn hẹn.`
    : `${destination.intro} Xe đón tận nhà ở ${destination.name}, trả ở sân bay, ga, khách sạn hay địa chỉ bạn cần ở Đà Nẵng. Giờ đi theo lịch bạn hẹn.`;

  const directionQa = isOutbound
    ? {
        question: `Xuống sân bay Đà Nẵng rồi đi ${destination.name} được không?`,
        answer:
          "Được. Gửi số hiệu chuyến bay và giờ hạ cánh khi đặt, xe đón ở sảnh đến rồi chạy thẳng ra Quảng Trị.",
      }
    : {
        question: `Đi từ ${destination.name} ra sân bay Đà Nẵng có kịp chuyến bay không?`,
        answer:
          "Kịp, nếu bạn báo giờ cất cánh khi đặt. Đi ghép thì xe ghé đón thêm khách nên bên mình hẹn giờ đón sớm hơn. Cần chắc giờ tuyệt đối thì nên bao xe.",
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
                <Link href={hubPage.route}>{hubPage.navLabel}</Link>
                <span>/</span>
                <span>{destination.name}</span>
              </nav>
              <span className="section-kicker">Xe ghép {destination.price}k/khách</span>
              <h1>{copy.heading}</h1>
              <p>{summary}</p>
              <div className="campaign-actions">
                <a className="btn btn-primary" href="#yeu-cau-chuyen-di">
                  Hỏi chỗ xe ghép
                </a>
                <a className="btn btn-outline" href={site.phoneHref}>
                  <Phone size={17} aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
            <figure className="campaign-hero__figure">
              <div className="campaign-hero__media">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 760px) 100vw, 38vw"
                />
              </div>
              {credit ? (
                <figcaption className="photo-credit">
                  {photo.alt}. Ảnh:{" "}
                  <a href={credit.sourceUrl} target="_blank" rel="nofollow noopener">
                    {credit.author}
                  </a>
                  ,{" "}
                  <a href={credit.licenseUrl} target="_blank" rel="nofollow noopener license">
                    {credit.license}
                  </a>
                  , Wikimedia Commons
                </figcaption>
              ) : null}
            </figure>
          </div>
        </section>

        <section className="trip-request-section trip-request-section--campaign-top">
          <div className="site-container">
            <TripRequestForm
              title="Đặt chỗ xe ghép"
              description="Để lại số điện thoại, bên mình gọi lại xếp chuyến và báo giờ xe tới."
              submitLabel="Gửi, gọi lại cho tôi"
              serviceType={copy.serviceType}
              formName={`xe_ghep_${destination.id}_${direction}`}
              submittingMessage="Đang gửi thông tin chuyến đi, chờ một chút nhé."
              successMessage="Bảo Trang đã nhận thông tin. Bên em sẽ gọi hoặc nhắn Zalo lại sớm."
              dialogTitle="Đã nhận thông tin"
              dialogDescription="Bảo Trang sẽ liên hệ qua SĐT/Zalo để báo chỗ xe ghép và giờ đón dự kiến."
            />
          </div>
        </section>

        <section className="campaign-section campaign-section--facts">
          <div className="site-container campaign-facts">
            <article className="campaign-fact">
              <span>Giá xe ghép</span>
              <strong>{seatPrice}/khách</strong>
            </article>
            <article className="campaign-fact">
              <span>Quãng đường</span>
              <strong>Khoảng {destination.km} km</strong>
            </article>
            <article className="campaign-fact">
              <span>Giờ chạy</span>
              <strong>Theo giờ bạn hẹn</strong>
            </article>
          </div>
        </section>

        <section className="campaign-section campaign-section--soft">
          <div className="site-container campaign-copy-grid">
            <article className="campaign-panel campaign-panel--answer">
              <h2>{copy.heading} giá bao nhiêu?</h2>
              <p>
                {seatPrice} một khách, đón trả tận nơi, chiều đi và chiều về cùng giá. Giá đã gồm đón ở{" "}
                {isOutbound ? "Đà Nẵng" : destination.name} và trả tận địa chỉ ở{" "}
                {isOutbound ? destination.name : "Đà Nẵng"}. Tết, lễ báo giá riêng.
                {baoXe ? ` Đi nhóm thì so với giá bao xe riêng: ${baoXe.price}.` : ""}
              </p>
            </article>
            <article className="campaign-panel">
              <h2>
                {isOutbound ? `Trả khách ở ${destination.name}` : `Đón khách ở ${destination.name}`}
              </h2>
              <ul className="campaign-list">
                {destination.places.map((place) => (
                  <li key={place}>{place}</li>
                ))}
                <li>Hoặc bất kỳ địa chỉ nhà riêng nào bạn gửi khi đặt</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="campaign-section">
          <div className="site-container campaign-copy-grid">
            <article className="campaign-panel">
              <h2>Đi {destination.name} cần biết</h2>
              <ul className="campaign-list">
                {destination.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
            <div className="campaign-section-stack">
              {[directionQa, ...destination.qa].map((item) => (
                <article className="campaign-panel campaign-panel--compact" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="campaign-section campaign-section--soft">
          <div className="site-container section-heading-row">
            <div>
              <span className="section-kicker section-kicker--price">
                <WalletCards size={22} aria-hidden="true" />
                Xe ghép các điểm khác
              </span>
              <h2>Đi chiều ngược hoặc điểm gần {destination.name}</h2>
            </div>
            <Link className="section-link" href={hubPage.route}>
              Bảng giá tất cả điểm
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="site-container price-grid">
            <Link className="price-card price-card--link" href={reversePath}>
              <span>{reverseHeading}</span>
              <strong>{destination.price}k/khách</strong>
            </Link>
            {nearby.map((item) => (
              <Link className="price-card price-card--link" href={xeGhepPath(item, direction)} key={item.id}>
                <span>{xeGhepCopy({ destination: item, direction }).heading}</span>
                <strong>{item.price}k/khách</strong>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}

