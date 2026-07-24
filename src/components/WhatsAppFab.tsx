import { useI18n } from '@/i18n'

export default function WhatsAppFab() {
  const { t } = useI18n()
  return (
    <a
      href="https://wa.me/966537060245?text=Hello%20ElitePro%20—%20urgent%20booking%20inquiry"
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-24 end-4 z-50 flex items-center gap-0 rounded-full bg-[#00e6a1] p-3.5 shadow-[0_0_30px_-4px_rgba(0,230,161,0.6)] transition-all duration-300 hover:shadow-[0_0_44px_-2px_rgba(0,230,161,0.85)] sm:bottom-6 sm:end-6"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-black" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.72 9.72 0 0 1-4.96-1.36l-.36-.21-3.69.97.99-3.6-.24-.37a9.7 9.7 0 0 1-1.49-5.18c0-5.37 4.37-9.74 9.75-9.74a9.68 9.68 0 0 1 6.9 2.86 9.68 9.68 0 0 1 2.85 6.89c0 5.38-4.37 9.74-9.74 9.74zm8.29-18.03A11.67 11.67 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L.07 24l6.3-1.65a11.87 11.87 0 0 0 5.67 1.44h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.6-8.14z" />
      </svg>
      <span className="max-w-0 overflow-hidden text-sm font-bold text-black transition-all duration-300 group-hover:max-w-[180px] group-hover:ps-2">
        {t('wa.tooltip')}
      </span>
    </a>
  )
}
