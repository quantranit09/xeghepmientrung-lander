"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as Dialog from "@radix-ui/react-dialog";
import { Car, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { site } from "@/lib/site";

function normalizeContactPhone(value: string) {
  return value.replace(/[\s().-]/g, "");
}

function isValidVietnamPhone(value: string) {
  return /^(?:\+?84|0)\d{8,10}$/.test(normalizeContactPhone(value));
}

const tripRequestSchema = z.object({
  contactPhone: z
    .string()
    .trim()
    .min(9, "Vui lòng nhập SĐT/Zalo")
    .refine(isValidVietnamPhone, "SĐT/Zalo chưa đúng định dạng"),
  tripNote: z.string().trim().max(300).optional(),
  _gotcha: z.string().optional(),
});

type TripRequestFormValues = z.infer<typeof tripRequestSchema>;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

type BookingApiResponse = {
  success?: boolean;
  error?: string;
  fields?: Record<string, string>;
};

type TripRequestFormProps = {
  title?: string;
  description?: string;
  submitLabel?: string;
  serviceType?: string;
  formName?: string;
  submittingMessage?: string;
  successMessage?: string;
  dialogTitle?: string;
  dialogDescription?: string;
};

const defaultFormCopy = {
  title: "Đặt xe nhanh",
  description: "Để lại số điện thoại, bên mình gọi lại báo giá trong ít phút.",
  submitLabel: "Gửi, gọi lại cho tôi",
  serviceType: "Xe riêng / xe hợp đồng / transfer",
  formName: "trip_request",
  submittingMessage: "Đang gửi, chờ một chút nhé.",
  successMessage: "Bảo Trang đã nhận số của bạn và sẽ gọi hoặc nhắn Zalo lại sớm.",
  dialogTitle: "Đã nhận thông tin",
  dialogDescription: "Bảo Trang sẽ gọi hoặc nhắn Zalo cho bạn để hỏi lịch trình và báo giá.",
};

const defaultValues: TripRequestFormValues = {
  contactPhone: "",
  tripNote: "",
  _gotcha: "",
};

const NOT_PROVIDED = "Chưa ghi";

function getBookingApiErrorMessage(result: BookingApiResponse | null) {
  const firstFieldError = Object.values(result?.fields || {})[0];
  return (
    result?.error ||
    firstFieldError ||
    "Chưa gửi được. Bạn thử lại hoặc gọi/nhắn Zalo trực tiếp để Bảo Trang hỗ trợ ngay."
  );
}

function pushTripFormEvent(eventName: string, eventData: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.pushEvent?.(eventName, {
    form_id: "trip-request-form",
    form_name: "trip_request",
    ...eventData,
  });
}

function getCurrentPageSource() {
  if (typeof window === "undefined") return site.url;
  return window.location.href || site.url;
}

export function TripRequestForm({
  title = defaultFormCopy.title,
  description = defaultFormCopy.description,
  submitLabel = defaultFormCopy.submitLabel,
  serviceType = defaultFormCopy.serviceType,
  formName = defaultFormCopy.formName,
  submittingMessage = defaultFormCopy.submittingMessage,
  successMessage = defaultFormCopy.successMessage,
  dialogTitle = defaultFormCopy.dialogTitle,
  dialogDescription = defaultFormCopy.dialogDescription,
}: TripRequestFormProps = {}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const submitting = submitStatus === "submitting";

  const {
    formState: { errors },
    getValues,
    handleSubmit,
    register,
    reset,
    setValue,
  } = useForm<TripRequestFormValues>({
    resolver: zodResolver(tripRequestSchema),
    defaultValues,
  });

  useEffect(() => {
    const onVehicleSelect = (event: Event) => {
      const selected = (event as CustomEvent<string>).detail;
      if (!selected) return;
      const currentNote = getValues("tripNote")?.trim();
      if (!currentNote?.includes(selected)) {
        setValue("tripNote", currentNote ? `${currentNote}, ${selected}` : selected, { shouldDirty: true });
      }
      document.getElementById("yeu-cau-chuyen-di")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.addEventListener("bao-trang:select-vehicle", onVehicleSelect);
    return () => window.removeEventListener("bao-trang:select-vehicle", onVehicleSelect);
  }, [getValues, setValue]);

  const onSubmit = async (values: TripRequestFormValues) => {
    if (values._gotcha?.trim()) {
      reset(defaultValues);
      return;
    }

    if (!site.bookingApiUrl) {
      setSubmitStatus("error");
      setSubmitMessage("Form chưa có endpoint nhận yêu cầu. Thêm NEXT_PUBLIC_BOOKING_API_URL rồi build lại website.");
      pushTripFormEvent("trip_form_submit_error", { reason: "missing_booking_api_url" });
      return;
    }

    setSubmitStatus("submitting");
    setSubmitMessage(submittingMessage);

    const contactPhone = normalizeContactPhone(values.contactPhone);
    const tripNote = values.tripNote?.trim() || "";
    const tripMessage = `YÊU CẦU ĐẶT XE - ${site.name}
Dịch vụ: ${serviceType}
SĐT/Zalo: ${contactPhone}
Lịch trình khách ghi: ${tripNote || NOT_PROVIDED}`;

    pushTripFormEvent("trip_form_submit_start", { service_type: serviceType, has_trip_note: Boolean(tripNote) });

    try {
      const response = await fetch(site.bookingApiUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _hp: values._gotcha || "",
          _gotcha: values._gotcha || "",
          source: getCurrentPageSource(),
          service_type: serviceType,
          form_name: formName,
          contactPhone,
          phone: contactPhone,
          note: tripNote,
          // The email API still expects pickup/dropoff; the trip details live in `note`.
          pickup: NOT_PROVIDED,
          destination: NOT_PROVIDED,
          dropoff: NOT_PROVIDED,
          message: tripMessage,
          order_info: tripMessage,
        }),
      });

      const result = (await response.json().catch(() => null)) as BookingApiResponse | null;
      if (!response.ok || !result?.success) {
        throw new Error(getBookingApiErrorMessage(result));
      }

      setSubmitStatus("success");
      setSubmitMessage(successMessage);
      pushTripFormEvent("lead_submit", { service_type: serviceType, has_trip_note: Boolean(tripNote) });
      window.trackConversion?.("booking");
      setDialogOpen(true);
      reset(defaultValues);
    } catch (error) {
      console.error("Trip request submit failed:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Chưa gửi được. Bạn thử lại hoặc gọi/nhắn Zalo trực tiếp để Bảo Trang hỗ trợ ngay.";
      setSubmitStatus("error");
      setSubmitMessage(message);
      pushTripFormEvent("trip_form_submit_error", { reason: message });
    }
  };

  return (
    <>
      <form
        id="yeu-cau-chuyen-di"
        className="trip-form trip-form--quick"
        action={site.bookingApiUrl || undefined}
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
        aria-busy={submitting}
        aria-describedby={submitMessage ? "trip-form-status" : undefined}
        noValidate
      >
        <div className="honeypot-field" aria-hidden="true">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
          </label>
        </div>

        <div className="trip-form__heading">
          <div className="form-title-icon">
            <Car size={22} aria-hidden="true" />
          </div>
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </div>

        {submitMessage ? (
          <div
            id="trip-form-status"
            className={`form-status form-status--${submitStatus}`}
            role={submitStatus === "error" ? "alert" : "status"}
          >
            <span>{submitMessage}</span>
            {submitStatus === "error" ? (
              <a href={site.zaloUrl} target="_blank" rel="nofollow noopener">
                Nhắn Zalo
              </a>
            ) : null}
          </div>
        ) : null}

        <div className="quick-form-fields">
          <label className="field">
            <span>Số điện thoại / Zalo</span>
            <span className="input-shell">
              <Phone size={17} aria-hidden="true" className="input-icon" />
              <input
                placeholder="VD: 0905 123 456"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                {...register("contactPhone")}
              />
            </span>
            {errors.contactPhone?.message ? <p className="field-error">{errors.contactPhone.message}</p> : null}
          </label>

          <label className="field">
            <span>
              Đi đâu, khi nào? <em className="field-optional">(không bắt buộc)</em>
            </span>
            <span className="input-shell">
              <MapPin size={17} aria-hidden="true" className="input-icon" />
              <input
                placeholder="VD: Sân bay đi Đông Hà, 8h mai"
                autoComplete="off"
                {...register("tripNote")}
              />
            </span>
          </label>
        </div>

        <button className="submit-button" type="submit" disabled={submitting} aria-live="polite">
          {submitting ? "Đang gửi..." : submitLabel}
        </button>

        <p className="form-direct__divider">
          <span>hoặc liên hệ ngay</span>
        </p>

        <div className="form-direct">
          <a className="form-direct__call" href={site.phoneHref}>
            <Phone size={18} aria-hidden="true" />
            Gọi {site.phoneDisplay}
          </a>
          <a className="form-direct__zalo" href={site.zaloUrl} target="_blank" rel="nofollow noopener">
            <MessageCircle size={18} aria-hidden="true" />
            Nhắn Zalo
          </a>
        </div>
      </form>

      <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="success-dialog">
            <Dialog.Close className="dialog-close" aria-label="Đóng">
              <X size={18} aria-hidden="true" />
            </Dialog.Close>
            <Dialog.Title>{dialogTitle}</Dialog.Title>
            <Dialog.Description>{dialogDescription}</Dialog.Description>
            <div className="dialog-actions">
              <a className="btn btn-primary" href={site.zaloUrl} target="_blank" rel="nofollow noopener">
                Liên hệ Zalo
              </a>
              <Dialog.Close className="btn btn-secondary">Đóng</Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
