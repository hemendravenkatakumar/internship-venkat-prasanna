import { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/paths';
import { Button, Card, CardContent } from '@/components/common';
import type { VpeCompanyRecord } from '@/data/vpeCompanies';
import { ArrowRight, CheckCircle2, Clock, Building2 } from 'lucide-react';

export interface CompanyCardProps {
  company: VpeCompanyRecord;
  isTe: boolean;
  sectorLabel: string;
  experienceLabel: string;
  registeredBadgeLabel: string;
  showActionButton?: boolean;
  compact?: boolean;
}

export const CompanyCard: FC<CompanyCardProps> = ({
  company,
  isTe,
  sectorLabel,
  experienceLabel,
  registeredBadgeLabel,
  showActionButton = true,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const companyName = isTe ? company.nameTe : company.name;
  const sectorName = isTe ? company.sectorTe : company.sector;
  const experienceText = isTe ? company.experienceTe : company.experience;
  const isLogo = company.imageType === 'logo';

  return (
    <Card
      variant="default"
      className="group bg-white border-teal-900/10 hover:border-emerald-500 hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden rounded-xl"
    >
      {/* Top Visual Zone: White container for official logos (zero distortion), full-bleed for clearly labeled reference photos */}
      <div
        className={`relative ${compact ? 'h-36' : 'h-44'} w-full overflow-hidden border-b border-teal-900/10 ${
          isLogo ? 'bg-white' : 'bg-teal-950'
        }`}
      >
        {!imgFailed ? (
          isLogo ? (
            <div className="w-full h-full px-6 py-7 flex items-center justify-center bg-white">
              <img
                src={company.imageUrl}
                alt={company.imageAlt}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ) : (
            <>
              <img
                src={company.imageUrl}
                alt={company.imageAlt}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-teal-950/75 to-transparent pointer-events-none" />
              <span className="absolute bottom-2 left-3 inline-flex items-center gap-1 text-[10px] font-semibold text-white bg-teal-950/85 backdrop-blur-xs px-2 py-0.5 rounded border border-white/15">
                <Building2 className="w-2.5 h-2.5 text-emerald-300" aria-hidden="true" />
                {isTe ? 'పరిశ్రమ సూచన చిత్రం' : 'Industry Reference Photo'}
              </span>
            </>
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-slate-50 text-teal-900/60 px-4 text-center">
            <Building2 className="w-7 h-7 text-teal-800/40" aria-hidden="true" />
            <span className="text-xs font-semibold text-teal-900/70 line-clamp-2">
              {companyName}
            </span>
          </div>
        )}

        {/* Top-left Index Badge */}
        <span className="absolute top-2.5 left-2.5 min-w-6 h-6 px-1.5 rounded-md bg-teal-900 text-white text-xs font-bold flex items-center justify-center shadow-xs">
          {company.id}
        </span>

        {/* Top-right Vendor Registration Pill (ONLY when confirmed registered) */}
        {company.isVendorRegistered && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full shadow-xs">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" aria-hidden="true" />
            <span>{isTe ? 'వెండర్ రిజిస్ట్రేషన్' : 'Vendor Registered'}</span>
          </span>
        )}
      </div>

      {/* Card Body: Clean white background, deep teal text, emerald accents */}
      <CardContent className={`${compact ? 'p-4 space-y-2.5' : 'p-5 space-y-4'} flex-1 flex flex-col justify-between bg-white`}>
        <div className="space-y-3">
          <div>
            <h3 className={`${compact ? 'text-sm' : 'text-base'} font-bold text-teal-950 leading-snug group-hover:text-emerald-700 transition-colors`}>
              {companyName}
            </h3>
            {isLogo && !imgFailed && (
              <span className="inline-block mt-1 text-[10px] font-medium text-teal-700/75 uppercase tracking-wider">
                {isTe ? 'అధికారిక కంపెనీ లోగో' : 'Official Company Logo'}
              </span>
            )}
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-start justify-between gap-3 py-1 border-b border-slate-100">
              <span className="text-teal-800/70 font-medium shrink-0">{sectorLabel}:</span>
              <span className="font-semibold text-teal-950 text-right">{sectorName}</span>
            </div>

            {/* Experience row ONLY when existing data is supplied */}
            {company.experience && (
              <div className="flex items-center justify-between gap-3 py-1 border-b border-slate-100">
                <span className="text-teal-800/70 font-medium">{experienceLabel}:</span>
                <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                  {experienceText}
                </span>
              </div>
            )}

            {/* Vendor Status row preserving exact verified status */}
            <div className="flex items-center justify-between gap-2 py-1">
              <span className="text-teal-800/70 font-medium shrink-0">
                {isTe ? 'వెండర్ స్థితి' : 'Vendor Status'}:
              </span>
              {company.isVendorRegistered ? (
                <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-flex items-center gap-1 text-right">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>{registeredBadgeLabel}</span>
                </span>
              ) : (
                <span className="text-teal-800/65 italic text-[11px] font-medium text-right">
                  {isTe ? 'ధృవీకరించబడిన సేవా ఖాతాదారు' : 'Verified Service Client'}
                </span>
              )}
            </div>
          </div>
        </div>

        {showActionButton && (
          <div className="pt-2">
            <Link to={ROUTES.CUSTOMER.SERVICE_REQUEST}>
              <Button
                variant="outline"
                size="sm"
                fullWidth
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                className="text-xs border-teal-200 text-teal-900 hover:bg-emerald-50 hover:border-emerald-500 hover:text-emerald-800"
              >
                {isTe ? 'సేవను అభ్యర్థించండి' : 'Request Machinery Service'}
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
