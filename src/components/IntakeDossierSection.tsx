import { useState, useEffect, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, Edit3 } from 'lucide-react';
import {
  siteConfig,
  ProcedureId,
  formatUsd,
  buildWhatsAppUrl,
  computeProcedureMetrics,
} from '../config/siteConfig';
import type { LegalDocumentKey } from './LegalDocumentModal';

interface IntakeDossierSectionProps {
  selectedProcedure: ProcedureId;
  onSelectProcedure: (procedure: ProcedureId) => void;
  onOpenDocument: (key: LegalDocumentKey) => void;
}

type ProcedureSelectionValue = ProcedureId | 'other';

interface SubmittedDossier {
  referenceId: string;
  procedureLabel: string;
  estimatedSavingsText: string | null;
  patientLocation: string;
  patientRelation: string;
  companionCount: string;
  preferredTimeline: string;
  contactName: string;
  whatsappNumber: string;
  createdDate: string;
}

function generateReferenceId(name: string, city: string): string {
  const seed = `${name.trim().toLowerCase()}|${city.trim().toLowerCase()}|${Date.now()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 900;
  }
  const suffix = String(100 + Math.abs(hash)).padStart(3, '0');
  return `${siteConfig.brand.casePrefix}-${suffix}`;
}

export function IntakeDossierSection({
  selectedProcedure,
  onSelectProcedure,
  onOpenDocument,
}: IntakeDossierSectionProps) {
  const [procedureValue, setProcedureValue] = useState<ProcedureSelectionValue>(selectedProcedure);
  const [patientLocation, setPatientLocation] = useState('');
  const [patientRelation, setPatientRelation] = useState<string>(
    siteConfig.intakeForm.patientRelations[0]
  );
  const [companionCount, setCompanionCount] = useState<string>(
    siteConfig.intakeForm.companionCounts[1]
  );
  const [preferredTimeline, setPreferredTimeline] = useState<string>(
    siteConfig.intakeForm.travelWindows[1]
  );
  const [contactName, setContactName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedDossier, setSubmittedDossier] = useState<SubmittedDossier | null>(null);
  const [readyDocs, setReadyDocs] = useState<Record<string, boolean>>({
    passport: false,
    imaging: true,
    meds: false,
  });
  const [copied, setCopied] = useState(false);

  // Sync procedure dropdown when user clicks from the Cost Comparison or Hospital Estimates table
  useEffect(() => {
    setProcedureValue(selectedProcedure);
  }, [selectedProcedure]);

  const handleProcedureChange = (value: ProcedureSelectionValue) => {
    setProcedureValue(value);
    if (value !== 'other') {
      onSelectProcedure(value);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = contactName.trim();
    const trimmedLocation = patientLocation.trim();
    const trimmedPhone = whatsappNumber.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (!trimmedLocation) {
      setFormError(
        'Please enter the patient location (e.g., Nairobi, Kenya · Muscat, Oman · London, UK · Seattle, USA).'
      );
      return;
    }
    if (!trimmedName) {
      setFormError('Please enter the patient or family contact name.');
      return;
    }
    if (digitsOnly.length < 7) {
      setFormError(
        'Please enter a valid WhatsApp number including country code (e.g., +254 712 345678 or +1 206 555 0148).'
      );
      return;
    }

    setFormError(null);

    const matchedProfile = siteConfig.procedures.find((p) => p.id === procedureValue);
    const procedureLabel = matchedProfile
      ? matchedProfile.fullName
      : 'Other Surgical / Medical Specialty';
    const estimatedSavingsText = matchedProfile
      ? `${formatUsd(computeProcedureMetrics(matchedProfile).netCashSaved)} indicative net difference vs. US hospital benchmark`
      : null;

    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });

    setSubmittedDossier({
      referenceId: generateReferenceId(trimmedName, trimmedLocation),
      procedureLabel,
      estimatedSavingsText,
      patientLocation: trimmedLocation,
      patientRelation,
      companionCount,
      preferredTimeline,
      contactName: trimmedName,
      whatsappNumber: trimmedPhone,
      createdDate: today,
    });
    setCopied(false);
  };

  const buildDossierMessage = (dossier: SubmittedDossier): string => {
    const docsReadyList = siteConfig.intakeForm.requiredDocuments
      .filter((doc) => readyDocs[doc.id])
      .map((doc) => doc.title);

    return [
      `Hello ${siteConfig.brand.advisorName} at ${siteConfig.brand.name} Bengaluru,`,
      ``,
      `I am sharing my intake details to request hospital-issued billing desk estimates (within 24–48 hours) and a surgeon video consult before booking any flight.`,
      ``,
      `Case Reference: ${dossier.referenceId}`,
      `Procedure Category: ${dossier.procedureLabel}`,
      `Patient Location: ${dossier.patientLocation}`,
      `Patient: ${dossier.patientRelation}`,
      `Companion Count: ${dossier.companionCount}`,
      `Preferred Timeline: ${dossier.preferredTimeline}`,
      `Contact Name: ${dossier.contactName}`,
      `WhatsApp Number: ${dossier.whatsappNumber}`,
      `Documents Ready: ${
        docsReadyList.length > 0 ? docsReadyList.join('; ') : 'Will share scans securely shortly'
      }`,
    ].join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedDossier) return;
    try {
      await navigator.clipboard.writeText(buildDossierMessage(submittedDossier));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="request-estimate" className="scroll-mt-20 border-b border-[#E5E2DC] bg-[#FFFFFF]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Intake Context + 24–48 Hour Summary + Desk Hours by Time Zone + 3-Document Checklist */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#9A3412] font-medium">
              24–48 HOUR ESTIMATE DESK · ₹0 PATIENT FEE
            </p>

            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.02em] font-normal text-[#111827] mt-3">
              Start your Bengaluru case dossier with Alok.
            </h2>

            <p className="text-[15px] leading-[1.68] text-[#4B5563] mt-4">
              Share your procedure category, location, companion count, and preferred timeline. We generate a reference ID and prepare a pre-filled WhatsApp message directly to Alok at BanyanSutra Bengaluru ({siteConfig.brand.whatsappDisplay}).
            </p>

            {/* Soft Moss Tint Turnaround Summary */}
            <div className="mt-6 bg-[#ECFDF5] border border-[#14532D]/20 rounded-[6px] p-4">
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#14532D]">
                WHAT HAPPENS NEXT (24–48 HOURS)
              </p>
              <p className="text-[13px] leading-relaxed text-[#111827] mt-1.5">
                Hospital-issued billing desk estimates from 3 NABH/JCI Bengaluru hospitals are typically shared within 24–48 hours after scans are received, followed by a surgeon video consult before you book a flight.
              </p>
            </div>

            {/* Computed Regional Desk Hours */}
            <div className="mt-6 bg-[#FAF9F6] border border-[#E5E2DC] rounded-[6px] p-4">
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#111827]">
                DESK HOURS ({siteConfig.brand.deskDays.toUpperCase()}) BY REGION
              </p>
              <dl className="mt-2.5 space-y-1.5 text-[12px]">
                {siteConfig.brand.regionalDeskHours.map((entry) => (
                  <div
                    key={entry.region}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E2DC]/60 last:border-b-0 pb-1 last:pb-0"
                  >
                    <dt className="text-[#4B5563]">{entry.region}</dt>
                    <dd className="font-mono text-[11px] text-[#111827] tabular-nums">
                      {entry.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 3 Documents Needed Next */}
            <div className="mt-7 pt-6 border-t border-[#E5E2DC]">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.07em] text-[#111827]">
                3 DOCUMENTS HELPFUL AFTER HANDOFF
              </h3>
              <ol className="mt-4 space-y-4">
                {siteConfig.intakeForm.requiredDocuments.map((doc, idx) => (
                  <li key={doc.id} className="flex items-start gap-3">
                    <span className="font-mono text-[12px] font-semibold text-[#9A3412] tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <div>
                      <div className="text-[14px] font-medium text-[#111827] leading-snug">
                        {doc.title}
                      </div>
                      <p className="text-[12.5px] text-[#4B5563] mt-0.5 leading-relaxed">
                        {doc.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Tactile Intake Dossier Card OR Generated Case Dossier Summary */}
          <div className="lg:col-span-7">
            {!submittedDossier ? (
              <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-[6px] overflow-hidden">
                <div className="bg-[#FFFFFF] border-b border-[#E5E2DC] px-6 py-3.5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#111827]">
                    PATIENT INTAKE DOSSIER · BANYANSUTRA DESK
                  </span>
                  <span className="font-mono text-[10.5px] text-[#14532D] tracking-[0.05em]">
                    24–48 HR ESTIMATES
                  </span>
                </div>

                <div className="bg-[#ECFDF5]/60 border-b border-[#E5E2DC] px-6 py-3">
                  <p className="text-[13px] font-medium text-[#14532D] leading-snug">
                    {siteConfig.intakeForm.reassuranceAboveForm}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
                  {/* Field 1: Procedure Category */}
                  <div>
                    <label
                      htmlFor="intake-procedure"
                      className="block text-[13px] font-medium text-[#111827]"
                    >
                      Procedure Category
                    </label>
                    <select
                      id="intake-procedure"
                      value={procedureValue}
                      onChange={(e) =>
                        handleProcedureChange(e.target.value as ProcedureSelectionValue)
                      }
                      className="mt-2 w-full bg-[#FFFFFF] border border-[#D6D2C9] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 rounded-[6px] px-3.5 py-2.5 text-[14.5px] text-[#111827]"
                    >
                      {siteConfig.procedures.map((proc) => (
                        <option key={proc.id} value={proc.id}>
                          {proc.fullName}
                        </option>
                      ))}
                      <option value="other">
                        Other Specialty (Spine, Oncology, Hip, Bariatric, Ophthalmology)
                      </option>
                    </select>
                  </div>

                  {/* Field 2: Patient Location */}
                  <div>
                    <label
                      htmlFor="intake-location"
                      className="block text-[13px] font-medium text-[#111827]"
                    >
                      Patient Location (City &amp; Country)
                    </label>
                    <input
                      id="intake-location"
                      type="text"
                      value={patientLocation}
                      onChange={(e) => setPatientLocation(e.target.value)}
                      placeholder="e.g., Nairobi, Kenya · Muscat, Oman · London, UK · Seattle, USA"
                      required
                      className="mt-2 w-full bg-[#FFFFFF] border border-[#D6D2C9] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 rounded-[6px] px-3.5 py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9CA3AF]"
                    />
                  </div>

                  {/* Field 3: Who is the patient? */}
                  <fieldset>
                    <legend className="text-[13px] font-medium text-[#111827]">
                      Who is the patient?
                    </legend>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {siteConfig.intakeForm.patientRelations.map((relation) => {
                        const isSelected = patientRelation === relation;
                        return (
                          <button
                            key={relation}
                            type="button"
                            onClick={() => setPatientRelation(relation)}
                            aria-pressed={isSelected}
                            className={`px-3.5 py-2.5 text-[13px] font-medium rounded-[6px] border text-left sm:text-center transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                              isSelected
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#FFFFFF] text-[#4B5563] border-[#D6D2C9] hover:text-[#111827] hover:border-[#A8A29E]'
                            }`}
                          >
                            {relation}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Field 4: Companion Count */}
                  <fieldset>
                    <legend className="text-[13px] font-medium text-[#111827]">
                      Companion Count{' '}
                      <span className="font-normal text-[#4B5563]">
                        (helps size your visa letter &amp; recovery stay)
                      </span>
                    </legend>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {siteConfig.intakeForm.companionCounts.map((countLabel) => {
                        const isSelected = companionCount === countLabel;
                        return (
                          <button
                            key={countLabel}
                            type="button"
                            onClick={() => setCompanionCount(countLabel)}
                            aria-pressed={isSelected}
                            className={`px-3.5 py-2.5 text-[13px] font-medium rounded-[6px] border text-left sm:text-center transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                              isSelected
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#FFFFFF] text-[#4B5563] border-[#D6D2C9] hover:text-[#111827] hover:border-[#A8A29E]'
                            }`}
                          >
                            {countLabel}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Field 5: Preferred Timeline */}
                  <fieldset>
                    <legend className="text-[13px] font-medium text-[#111827]">
                      Preferred Timeline
                    </legend>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {siteConfig.intakeForm.travelWindows.map((windowLabel) => {
                        const isSelected = preferredTimeline === windowLabel;
                        return (
                          <button
                            key={windowLabel}
                            type="button"
                            onClick={() => setPreferredTimeline(windowLabel)}
                            aria-pressed={isSelected}
                            className={`px-3.5 py-2.5 text-[13px] font-medium rounded-[6px] border text-left sm:text-center transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                              isSelected
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#FFFFFF] text-[#4B5563] border-[#D6D2C9] hover:text-[#111827] hover:border-[#A8A29E]'
                            }`}
                          >
                            {windowLabel}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Fields 6 & 7: Patient Name & WhatsApp Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="intake-name"
                        className="block text-[13px] font-medium text-[#111827]"
                      >
                        Patient / Family Contact Name
                      </label>
                      <input
                        id="intake-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name"
                        required
                        className="mt-2 w-full bg-[#FFFFFF] border border-[#D6D2C9] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 rounded-[6px] px-3.5 py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9CA3AF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="intake-whatsapp"
                        className="block text-[13px] font-medium text-[#111827]"
                      >
                        WhatsApp Number (with country code)
                      </label>
                      <input
                        id="intake-whatsapp"
                        type="tel"
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        placeholder="+254 712 345678 / +1 206 555 0148"
                        required
                        className="mt-2 w-full bg-[#FFFFFF] border border-[#D6D2C9] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 rounded-[6px] px-3.5 py-2.5 font-mono text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF]"
                      />
                    </div>
                  </div>

                  {/* Validation Error */}
                  {formError && (
                    <div
                      role="alert"
                      className="border border-[#9A3412]/35 bg-[#FEF2F2] text-[#9A3412] px-4 py-3 rounded-[4px] text-[13px]"
                    >
                      {formError}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-3 space-y-3 border-t border-[#E5E2DC]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-[12px] text-[#4B5563]">
                        Hospital-issued estimates typically shared within 24–48 hours. ₹0 patient fee.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-[#14532D] hover:bg-[#0F3F22] text-white text-[14px] font-medium px-6 py-3 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
                      >
                        <span>Prepare WhatsApp Dossier</span>
                        <ArrowRight size={16} strokeWidth={1.75} />
                      </button>
                    </div>

                    {/* Privacy Notice & Policy Link directly beneath Prepare WhatsApp Dossier button */}
                    <div className="pt-2 space-y-2 text-[12px] leading-relaxed text-[#4B5563]">
                      <p>
                        {siteConfig.intakeForm.privacyNotice}{' '}
                        <button
                          type="button"
                          onClick={() => onOpenDocument('privacy')}
                          className="font-medium text-[#14532D] hover:text-[#9A3412] underline underline-offset-4 cursor-pointer"
                        >
                          Privacy &amp; Medical Data Policy
                        </button>
                      </p>
                      <p className="text-[11.5px] text-[#4B5563] border-t border-[#E5E2DC] pt-2">
                        <span className="font-mono text-[10.5px] font-semibold text-[#9A3412]">
                          NON-CLINICAL DISCLOSURE:{' '}
                        </span>
                        {siteConfig.footer.legalDisclaimer}
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            ) : (
              /* Stamped Case Dossier Summary on Submit */
              <div className="bg-[#FFFFFF] border border-[#14532D]/40 rounded-[6px] overflow-hidden">
                {/* Stamped Dossier Header */}
                <div className="bg-[#ECFDF5] border-b border-[#14532D]/20 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10.5px] tracking-[0.07em] text-[#14532D]">
                      CASE DOSSIER SUMMARY · {submittedDossier.createdDate.toUpperCase()}
                    </div>
                    <div className="font-mono text-[20px] font-semibold text-[#111827] mt-0.5 tabular-nums">
                      {submittedDossier.referenceId}
                    </div>
                  </div>
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[#9A3412] border border-[#9A3412]/45 bg-[#FFFFFF] px-2.5 py-1 rounded-[2px]">
                    READY FOR WHATSAPP HANDOFF
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Reassurance Note */}
                  <p className="text-[13.5px] leading-relaxed text-[#4B5563] pb-5 border-b border-[#E5E2DC]">
                    Tap below to send this pre-filled dossier to{' '}
                    <span className="font-semibold text-[#111827]">
                      Alok at BanyanSutra Bengaluru ({siteConfig.brand.whatsappDisplay})
                    </span>
                    . Once you share your scans securely on WhatsApp, hospital-issued billing desk estimates are typically shared within{' '}
                    <span className="font-semibold text-[#14532D]">24–48 hours</span>.
                  </p>

                  {/* Structured Dossier Key-Value Table */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-6 border-b border-[#E5E2DC] text-[13.5px]">
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                        PROCEDURE CATEGORY
                      </dt>
                      <dd className="font-serif text-[19px] text-[#111827] mt-0.5">
                        {submittedDossier.procedureLabel}
                      </dd>
                      {submittedDossier.estimatedSavingsText && (
                        <dd className="font-mono text-[11.5px] text-[#14532D] mt-0.5">
                          {submittedDossier.estimatedSavingsText}
                        </dd>
                      )}
                    </div>

                    <div>
                      <dt className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                        PATIENT
                      </dt>
                      <dd className="text-[#111827] font-medium mt-0.5">
                        {submittedDossier.contactName} ({submittedDossier.patientRelation})
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                        PATIENT LOCATION
                      </dt>
                      <dd className="text-[#111827] font-medium mt-0.5">
                        {submittedDossier.patientLocation}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                        COMPANION COUNT
                      </dt>
                      <dd className="text-[#111827] font-medium mt-0.5">
                        {submittedDossier.companionCount}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                        PREFERRED TIMELINE
                      </dt>
                      <dd className="text-[#111827] mt-0.5">{submittedDossier.preferredTimeline}</dd>
                    </div>

                    <div className="sm:col-span-2">
                      <dt className="font-mono text-[10.5px] tracking-[0.06em] text-[#4B5563]">
                        WHATSAPP CONTACT
                      </dt>
                      <dd className="font-mono text-[#111827] mt-0.5 tabular-nums">
                        {submittedDossier.whatsappNumber}
                      </dd>
                    </div>
                  </dl>

                  {/* Interactive 3-Document Next-Steps Checklist */}
                  <div className="py-6 border-b border-[#E5E2DC]">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#111827]">
                        CHECK DOCUMENTS READY TO SHARE ON WHATSAPP
                      </h3>
                      <span className="font-mono text-[10.5px] text-[#9A3412]">
                        SYNCED TO MESSAGE
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-2.5">
                      {siteConfig.intakeForm.requiredDocuments.map((doc) => {
                        const checked = Boolean(readyDocs[doc.id]);
                        return (
                          <label
                            key={doc.id}
                            className="flex items-start gap-3 p-3 rounded-[4px] border border-[#E5E2DC] bg-[#FAF9F6]/60 hover:bg-[#FAF9F6] cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setReadyDocs((prev) => ({
                                  ...prev,
                                  [doc.id]: !prev[doc.id],
                                }))
                              }
                              className="mt-0.5 h-4 w-4 accent-[#14532D] rounded-[2px] cursor-pointer"
                            />
                            <div>
                              <div className="text-[13.5px] font-medium text-[#111827] leading-snug">
                                {doc.title}
                              </div>
                              <div className="text-[12px] text-[#4B5563] mt-0.5">{doc.detail}</div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary WhatsApp Handoff Action + Utility Controls */}
                  <div className="mt-6 space-y-3">
                    <a
                      href={buildWhatsAppUrl(buildDossierMessage(submittedDossier))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-[#14532D] hover:bg-[#0F3F22] text-white text-[14.5px] font-medium px-6 py-3.5 rounded-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D]"
                    >
                      <span>Message Alok at BanyanSutra Bengaluru on WhatsApp</span>
                      <ArrowRight size={16} strokeWidth={1.75} className="shrink-0" />
                    </a>

                    <p className="text-[12px] text-[#4B5563]">
                      {siteConfig.intakeForm.privacyNotice}{' '}
                      <button
                        type="button"
                        onClick={() => onOpenDocument('privacy')}
                        className="font-medium text-[#14532D] hover:text-[#9A3412] underline underline-offset-4 cursor-pointer"
                      >
                        Privacy &amp; Medical Data Policy
                      </button>
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check size={15} strokeWidth={2} className="text-[#14532D]" />
                            <span className="text-[#14532D]">Dossier message copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={15} strokeWidth={1.75} />
                            <span>Copy pre-filled message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedDossier(null)}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer transition-colors"
                      >
                        <Edit3 size={15} strokeWidth={1.75} />
                        <span>Edit dossier details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
