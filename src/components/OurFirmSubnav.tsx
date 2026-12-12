import { FIRM_PAGE_LINKS, type FirmPageId } from '../utils/firmRouting';

interface OurFirmSubnavProps {
  activePage: FirmPageId;
  onNavigateFirmPage: (id: FirmPageId) => void;
}

export function OurFirmSubnav({ activePage, onNavigateFirmPage }: OurFirmSubnavProps) {
  return (
    <nav
      aria-label="Our Firm pages"
      className="border-b border-[#E5E1D8] bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-3.5 lg:px-10">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
            Our Firm · Dubai, UAE
          </p>
          <div className="flex flex-wrap gap-1.5">
            {FIRM_PAGE_LINKS.map((item) => {
              const isCurrent = item.id === activePage;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    if (!isCurrent) onNavigateFirmPage(item.id);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isCurrent
                      ? 'bg-[#071D3B] text-white'
                      : 'bg-[#F5F2EB] text-[#24364E] hover:bg-[#ECE6D8] hover:text-[#071D3B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
