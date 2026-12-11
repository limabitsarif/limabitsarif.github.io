/**
 * Logo WhatsApp untuk tombol CTA.
 *
 * aria-hidden karena labelnya sudah menyebut "Chat on WhatsApp" — tanpa ini
 * pembaca layar akan membacanya dua kali.
 */
export function WhatsappIcon({ className = 'h-[22px] w-[22px]' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/assets/icons/whatsapp.png" alt="" aria-hidden="true" className={className} />
  );
}
