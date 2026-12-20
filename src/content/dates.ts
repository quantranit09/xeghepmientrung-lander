import { xeGhepRoutePages } from "@/content/xe-ghep-routes";

const publishedAt = "2026-08-21T12:00:00+07:00";
const defaultModifiedAt = "2026-08-27T12:00:00+07:00";

/**
 * Ngày sửa nội dung thật của từng trang, theo đường dẫn.
 * Khi sửa nội dung một trang, cập nhật ngày của trang đó ở đây.
 * Trang không có trong danh sách dùng defaultModifiedAt.
 */
const modifiedAtByRoute: Record<string, string> = {
  "/": "2026-12-19T12:00:00+07:00",
  "/xe-ghep-da-nang-quang-tri": "2026-12-19T12:00:00+07:00",
  "/xe-ghep-quang-tri-da-nang": "2026-12-19T12:00:00+07:00",
  "/xe-rieng-da-nang-quang-tri": "2026-09-02T12:00:00+07:00",
  "/bang-gia-xe-da-nang-quang-tri": "2026-09-02T12:00:00+07:00",
  "/bai-viet/tim-xe-ghep-da-nang-quang-tri": "2026-12-19T12:00:00+07:00",
  "/bai-viet/xe-da-nang-di-dong-ha": "2026-12-19T12:00:00+07:00",
  "/bai-viet/transfer-da-nang-hue": "2026-12-19T12:00:00+07:00",
  "/bai-viet/dat-xe-rieng-da-nang-quang-tri": "2026-09-02T12:00:00+07:00",
  "/bai-viet/dat-xe-rieng-da-nang-quang-binh": "2026-09-02T12:00:00+07:00",
  "/bai-viet/meo-dat-xe-hop-dong-tiet-kiem": "2026-09-02T12:00:00+07:00",
  "/bai-viet/so-sanh-xe-khach-va-xe-rieng": "2026-09-02T12:00:00+07:00",
};

/** Trang tạo sau ngày ra mắt site. */
const publishedAtByRoute: Record<string, string> = {
  "/xe-ghep-quang-tri-da-nang": "2026-12-19T12:00:00+07:00",
  ...Object.fromEntries(xeGhepRoutePages.map((page) => [page.path, "2026-12-19T12:00:00+07:00"])),
};

for (const page of xeGhepRoutePages) {
  modifiedAtByRoute[page.path] ??= "2026-12-19T12:00:00+07:00";
}

function toLabel(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-");
  return `${day}/${month}/${year}`;
}

export function datesForRoute(route: string) {
  const published = publishedAtByRoute[route] ?? publishedAt;
  const modified = modifiedAtByRoute[route] ?? defaultModifiedAt;
  return {
    publishedAt: published,
    modifiedAt: modified,
    publishedLabel: toLabel(published),
    modifiedLabel: toLabel(modified),
  };
}

const latestModifiedAt = [defaultModifiedAt, ...Object.values(modifiedAtByRoute)].sort().at(-1)!;

/** Ngày chung của cả site: ra mắt và lần sửa gần nhất. */
export const contentDates = {
  publishedAt,
  modifiedAt: latestModifiedAt,
  publishedLabel: toLabel(publishedAt),
  modifiedLabel: toLabel(latestModifiedAt),
};
