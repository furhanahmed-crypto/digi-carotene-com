import { siteContact } from "@/constants/site/contact"

type FormSendErrorProps = {
  message: string
  whatsappHref?: string
}

/** Inline error after a failed form send, with WhatsApp as the fallback. */
export function FormSendError({
  message,
  whatsappHref = siteContact.whatsappHref,
}: FormSendErrorProps) {
  if (!message) return null
  return (
    <p className="text-sm text-red-600" role="alert">
      {message}{" "}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline"
      >
        Message us on WhatsApp
      </a>{" "}
      instead.
    </p>
  )
}
