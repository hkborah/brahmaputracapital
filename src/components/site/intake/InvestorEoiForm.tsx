import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitInvestorEoi } from "@/lib/intake.functions";
import {
  ALLOCATION_BANDS,
  ASSET_INTERESTS,
  INVESTOR_CATEGORIES,
  INVESTMENT_HORIZONS,
  PREFERRED_CHANNELS,
  investorEoiSchema,
  type InvestorEoiFormValues,
} from "@/lib/intake.schemas";
import { FieldError } from "./FieldError";
import { PillMultiGroup } from "./PillGroup";
import { ReceiptCard } from "./ReceiptCard";

export function InvestorEoiForm() {
  const [receipt, setReceipt] = useState<{
    refId: string;
    submittedAt: string;
    mode: "live" | "dry-run";
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const submit = useServerFn(submitInvestorEoi);
  const resolver = zodResolver(investorEoiSchema) as unknown as Resolver<InvestorEoiFormValues>;
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InvestorEoiFormValues>({
    resolver,
    mode: "onTouched",
    defaultValues: {
      assetInterests: [],
      complianceAccepted: false,
      organization: "",
      mandateNotes: "",
    },
  });

  const selectedInterests = watch("assetInterests") ?? [];
  const mandateNotesLength = (watch("mandateNotes") ?? "").length;

  function toggleInterest(value: (typeof ASSET_INTERESTS)[number]) {
    const next = selectedInterests.includes(value)
      ? selectedInterests.filter((item) => item !== value)
      : [...selectedInterests, value];
    setValue("assetInterests", next, { shouldValidate: true });
  }

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const payload = investorEoiSchema.parse(values);
      const result = await submit({ data: payload });
      setReceipt({
        refId: result.refId,
        submittedAt: result.submittedAt,
        mode: result.mode,
      });
    } catch (error) {
      console.error(error);
      setSubmitError(
        "We could not register your interest. Please try again or email info@brahmaputracapital.com.",
      );
    }
  });

  if (receipt) {
    return (
      <ReceiptCard
        kind="investor"
        refId={receipt.refId}
        submittedAt={receipt.submittedAt}
        mode={receipt.mode}
        onReset={() => {
          reset();
          setReceipt(null);
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="panel p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="investorCategory">Investor Category</Label>
          <Select id="investorCategory" defaultValue="" {...register("investorCategory")}>
            <option value="">Select category</option>
            {INVESTOR_CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError message={errors.investorCategory?.message} />
        </div>
        <div>
          <Label htmlFor="allocationBand">Allocation Band</Label>
          <Select id="allocationBand" defaultValue="" {...register("allocationBand")}>
            <option value="">Select allocation band</option>
            {ALLOCATION_BANDS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError message={errors.allocationBand?.message} />
        </div>
        <div className="md:col-span-2">
          <PillMultiGroup
            label="Asset interests (select one or more)"
            options={ASSET_INTERESTS}
            values={selectedInterests}
            onToggle={toggleInterest}
            error={errors.assetInterests?.message}
          />
        </div>
        <div>
          <Label htmlFor="horizon">Investment Horizon</Label>
          <Select id="horizon" defaultValue="" {...register("horizon")}>
            <option value="">Select horizon</option>
            {INVESTMENT_HORIZONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError message={errors.horizon?.message} />
        </div>
        <div>
          <Label htmlFor="preferredChannel">Preferred Channel</Label>
          <Select id="preferredChannel" defaultValue="" {...register("preferredChannel")}>
            <option value="">Select preferred channel</option>
            {PREFERRED_CHANNELS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <FieldError message={errors.preferredChannel?.message} />
        </div>
        <div>
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" autoComplete="name" {...register("fullName")} />
          <FieldError message={errors.fullName?.message} />
        </div>
        <div>
          <Label htmlFor="organization">Organization (optional)</Label>
          <Input id="organization" autoComplete="organization" {...register("organization")} />
          <FieldError message={errors.organization?.message} />
        </div>
        <div>
          <Label htmlFor="phoneWhatsApp">Phone / WhatsApp</Label>
          <Input id="phoneWhatsApp" type="tel" autoComplete="tel" {...register("phoneWhatsApp")} />
          <FieldError message={errors.phoneWhatsApp?.message} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" autoComplete="address-level2" {...register("city")} />
          <FieldError message={errors.city?.message} />
        </div>
        <div className="md:col-span-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="mandateNotes">Mandate Notes (optional)</Label>
            <span className="mb-2 font-mono text-[11px] text-muted">{mandateNotesLength}/400</span>
          </div>
          <Textarea id="mandateNotes" rows={4} maxLength={400} {...register("mandateNotes")} />
          <FieldError message={errors.mandateNotes?.message} />
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 border border-line bg-surface-2 p-4 text-xs leading-relaxed text-muted">
        <Checkbox {...register("complianceAccepted")} />
        <span>
          I acknowledge this form is an offline Expression of Interest only and does not constitute
          a public offer, solicitation, or subscription to any security.
        </span>
      </label>
      <FieldError message={errors.complianceAccepted?.message} />

      {submitError && (
        <p className="mt-4 border border-alert/40 px-4 py-3 text-sm text-alert">{submitError}</p>
      )}

      <div className="mt-7 flex justify-end">
        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register mandate interest"}{" "}
          <Check className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
