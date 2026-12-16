import type { ReactNode } from "react";

interface StoreButtonsProps {
  appStore?: string;
  playStore?: string;
}

/** App Store and Google Play links. Motion lives in `.store-btn`. */
export function StoreButtons({ appStore, playStore }: StoreButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {appStore && (
        <StoreLink href={appStore} name="App Store">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-[22px] w-[22px] -translate-y-px">
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
          </svg>
        </StoreLink>
      )}
      {playStore && (
        <StoreLink href={playStore} name="Google Play">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-[22px] w-[22px]">
            <path d="M4 2.6v18.8L13.2 12z" opacity="0.75" />
            <path d="M4 2.6 13.2 12l3.2-3.2z" />
            <path d="M4 21.4 13.2 12l3.2 3.2z" opacity="0.55" />
            <path d="M16.4 8.8 22 12l-5.6 3.2L13.2 12z" opacity="0.9" />
          </svg>
        </StoreLink>
      )}
    </div>
  );
}

function StoreLink({
  href,
  name,
  children,
}: {
  href: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="store-btn"
    >
      <span aria-hidden className="store-btn-icon">
        {children}
      </span>
      {name}
    </a>
  );
}
