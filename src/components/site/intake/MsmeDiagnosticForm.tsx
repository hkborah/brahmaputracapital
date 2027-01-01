import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitMsmeApplication } from "@/lib/intake.functions";
import {
  ANNUAL_TURNOVER_BANDS,
  COLLATERAL_TYPES,
  ENTITY_TYPES,
  EXISTING_DEBT_BANDS,
  FUNDING_TYPES,
  MSME_SECTORS,
  PROFITABILITY_PROFILES,
  TICKET_BANDS,
  URGENCY_OPTIONS,
  VINTAGE_BANDS,
  msmeApplicationSchema,
  type MsmeApplicationInput,
} from "@/lib/intake.schemas";
import { FieldError } from "./FieldError";
import { PillGroup } from "./PillGroup";
import { ReceiptCard } from "./ReceiptCard";

const STEP_FIELDS: Record<1 | 2 | 3, Array<keyof MsmeApplicationInput>> = {
  1: ["fundingType", "ticketBand", "urgency"],
  2: [
    "entityType",
    "sector",
    "vintage",
    "annualTurnover",
    "profitability",
    "existingDebt",
    "collateral",
    "gstUdyamRegistered",
  ],
  3: [
    "companyName",
    "cityState",
    "useOfFunds",
    "deckUrl",
    "contactName",
    "designation",
    "phoneWhatsApp",
    "email",
  ],
};

const STEPS = [
  { id: 1, index: "01", label: "Capital Need" },
  { id: 2, index: "02", label: "Business & Credit Pre-Screen" },
  { id: 3, index: "03", label: "Context & Contact" },
] as const;

export function MsmeDiagnosticForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [receipt, setReceipt] = useState<{
    refId: string;
    submittedAt: string;
    mode: "live" | "dry-run";
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const submit = useServerFn(submitMsmeApplication);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MsmeApplicationInput>({
    resolver: zodResolver(msmeApplicationSchema),
    mode: "onTouched",
    defaultValues: { deckUrl: "", useOfFunds: "" },
  });

  const gstRegistered = watch("gstUdyamRegistered");
  const gstValue = gstRegistered === true ? "Yes" : gstRegistered === false ? "No" : undefined;
  const useOfFundsLength = (watch("useOfFunds") ?? "").length;

  async function handleNext() {
    const valid = await trigger(STEP_FIELDS[step]);
    if (valid) {
      setStep((current) => (current === 1 ? 2 : 3));
    }
  }

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const result = await submit({ data: values });
      setReceipt({
        refId: result.refId,
        submittedAt: result.submittedAt,
        mode: result.mode,
      });
    } catch (error) {
      console.error(error);
      setSubmitError(
        "We could not log your application. Please try again or email hello@brahmaputracapital.in.",
      );
    }
  });

  if (receipt) {
    return (
      <ReceiptCard
        kind="msme"
        refId={receipt.refId}
        submittedAt={receipt.submittedAt}
        mode={receipt.mode}
        onReset={() => {
          reset();
          setStep(1);
          setReceipt(null);
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="panel p-6 md:p-8">
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-3">
        {STEPS.map((item) => (
          <li
            key={item.id}
            className={`bg-surface p-4 ${step === item.id ? "border-t-2 border-accent" : ""}`}
          >
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                step === item.id ? "text-accent" : "text-muted"
              }`}
            >
              {item.index}
            </p>
            <p className="mt-1 text-sm font-medium text-ink">{item.label}</p>
          </li>
        ))}
      </ol>

      <div className="mt-7">
        {step === 1 && (
          <div className="space-y-6">
            <PillGroup
              label="Capital requirement"
              options={FUNDING_TYPES}
              value={watch("fundingType")}
              onChange={(value) =>
                setValue("fundingType", value as MsmeApplicationInput["fundingType"], {
                  shouldValidate: true,
                })
              }
              error={errors.fundingType?.message}
            />
            <PillGroup
              label="Ticket band"
              options={TICKET_BANDS}
              value={watch("ticketBand")}
              onChange={(value) =>
                setValue("ticketBand", value as MsmeApplicationInput["ticketBand"], {
                  shouldValidate: true,
                })
              }
              error={errors.ticketBand?.message}
            />
            <PillGroup
              label="Timeline"
              options={URGENCY_OPTIONS}
              value={watch("urgency")}
              onChange={(value) =>
                setValue("urgency", value as MsmeApplicationInput["urgency"], {
                  shouldValidate: true,
                })
              }
              error={errors.urgency?.message}
            />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="entityType">Entity Type</Label>
              <Select id="entityType" defaultValue="" {...register("entityType")}>
                <option value="">Select entity type</option>
                {ENTITY_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.entityType?.message} />
            </div>
            <div>
              <Label htmlFor="sector">Sector</Label>
              <Select id="sector" defaultValue="" {...register("sector")}>
                <option value="">Select sector</option>
                {MSME_SECTORS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.sector?.message} />
            </div>
            <div>
              <Label htmlFor="vintage">Business Vintage</Label>
              <Select id="vintage" defaultValue="" {...register("vintage")}>
                <option value="">Select vintage</option>
                {VINTAGE_BANDS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.vintage?.message} />
            </div>
            <div>
              <Label htmlFor="annualTurnover">Annual Turnover</Label>
              <Select id="annualTurnover" defaultValue="" {...register("annualTurnover")}>
                <option value="">Select turnover</option>
                {ANNUAL_TURNOVER_BANDS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.annualTurnover?.message} />
            </div>
            <div>
              <Label htmlFor="profitability">Profitability</Label>
              <Select id="profitability" defaultValue="" {...register("profitability")}>
                <option value="">Select profitability</option>
                {PROFITABILITY_PROFILES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.profitability?.message} />
            </div>
            <div>
              <Label htmlFor="existingDebt">Existing Debt</Label>
              <Select id="existingDebt" defaultValue="" {...register("existingDebt")}>
                <option value="">Select existing debt</option>
                {EXISTING_DEBT_BANDS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.existingDebt?.message} />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="collateral">Available Collateral</Label>
              <Select id="collateral" defaultValue="" {...register("collateral")}>
                <option value="">Select collateral</option>
                {COLLATERAL_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.collateral?.message} />
            </div>
            <div className="md:col-span-2">
              <PillGroup
                label="GST & Udyam registered?"
                options={["Yes", "No"]}
                value={gstValue}
                onChange={(value) =>
                  setValue("gstUdyamRegistered", value === "Yes", { shouldValidate: true })
                }
                error={errors.gstUdyamRegistered?.message}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input id="companyName" autoComplete="organization" {...register("companyName")} />
              <FieldError message={errors.companyName?.message} />
            </div>
            <div>
              <Label htmlFor="cityState">City & State</Label>
              <Input id="cityState" autoComplete="address-level2" {...register("cityState")} />
              <FieldError message={errors.cityState?.message} />
            </div>
            <div>
              <Label htmlFor="contactName">Contact Name</Label>
              <Input id="contactName" autoComplete="name" {...register("contactName")} />
              <FieldError message={errors.contactName?.message} />
            </div>
            <div>
              <Label htmlFor="designation">Designation</Label>
              <Input
                id="designation"
                autoComplete="organization-title"
                {...register("designation")}
              />
              <FieldError message={errors.designation?.message} />
            </div>
            <div>
              <Label htmlFor="phoneWhatsApp">Phone / WhatsApp</Label>
              <Input
                id="phoneWhatsApp"
                type="tel"
                autoComplete="tel"
                {...register("phoneWhatsApp")}
              />
              <FieldError message={errors.phoneWhatsApp?.message} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" {...register("email")} />
              <FieldError message={errors.email?.message} />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="deckUrl">Optional: Company Profile or Financial Summary</Label>
              <Input id="deckUrl" type="url" placeholder="https://..." {...register("deckUrl")} />
              <FieldError message={errors.deckUrl?.message} />
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="useOfFunds">Use of Funds</Label>
                <span className="mb-2 font-mono text-[11px] text-muted">
                  {useOfFundsLength}/200
                </span>
              </div>
              <Textarea id="useOfFunds" rows={4} maxLength={200} {...register("useOfFunds")} />
              <FieldError message={errors.useOfFunds?.message} />
            </div>
          </div>
        )}
      </div>

      {step === 3 && (
        <p className="mt-7 border border-line bg-surface-2 p-4 text-xs leading-relaxed text-muted">
          Confidentiality: this information is used only for a preliminary capital diagnostic by the
          Brahmaputra Capital Private Desk. Please do not submit PAN, Aadhaar, CIBIL or bank account
          numbers through this form; they are not required at this stage.
        </p>
      )}

      {submitError && (
        <p className="mt-4 border border-alert/40 px-4 py-3 text-sm text-alert">{submitError}</p>
      )}

      <div className="mt-7 flex items-center justify-between gap-3">
        {step > 1 ? (
          <Button
            onClick={() => setStep((current) => (current === 3 ? 2 : 1))}
            disabled={isSubmitting}
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <Button variant="primary" onClick={handleNext}>
            Continue <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button variant="primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit diagnostic"} <Check className="h-4 w-4" />
          </Button>
        )}
      </div>
    </form>
  );
}
