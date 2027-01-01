import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAdminDashboard } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Brahmaputra Capital" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

type AdminRow = Record<string, string | number | null>;

interface AdminData {
  msmeApplications: AdminRow[];
  investorEois: AdminRow[];
  counts: { msmeApplications: number; investorEois: number };
}

const MSME_COLUMNS: Array<{ key: string; label: string }> = [
  { key: "id", label: "ID" },
  { key: "ref_id", label: "Ref ID" },
  { key: "created_at", label: "Submitted" },
  { key: "company_name", label: "Company" },
  { key: "contact_name", label: "Contact" },
  { key: "designation", label: "Designation" },
  { key: "phone_whatsapp", label: "Phone / WhatsApp" },
  { key: "email", label: "Email" },
  { key: "city_state", label: "City & State" },
  { key: "funding_type", label: "Instrument" },
  { key: "ticket_band", label: "Ticket Band" },
  { key: "urgency", label: "Timeline" },
  { key: "tier_score", label: "Tier" },
  { key: "entity_type", label: "Entity Type" },
  { key: "sector", label: "Sector" },
  { key: "vintage", label: "Vintage" },
  { key: "annual_turnover", label: "Turnover" },
  { key: "profitability", label: "Profitability" },
  { key: "existing_debt", label: "Existing Debt" },
  { key: "collateral", label: "Collateral" },
  { key: "gst_udyam_registered", label: "GST + Udyam" },
  { key: "use_of_funds", label: "Use of Funds" },
  { key: "deck_url", label: "Profile / Financials" },
];

const INVESTOR_COLUMNS: Array<{ key: string; label: string }> = [
  { key: "id", label: "ID" },
  { key: "ref_id", label: "Ref ID" },
  { key: "created_at", label: "Submitted" },
  { key: "full_name", label: "Full Name" },
  { key: "organization", label: "Organization" },
  { key: "investor_category", label: "Investor Category" },
  { key: "allocation_band", label: "Allocation Band" },
  { key: "horizon", label: "Horizon" },
  { key: "preferred_channel", label: "Preferred Channel" },
  { key: "phone_whatsapp", label: "Phone / WhatsApp" },
  { key: "email", label: "Email" },
  { key: "city", label: "City" },
  { key: "asset_interests", label: "Asset Interests" },
  { key: "mandate_notes", label: "Mandate Notes" },
  { key: "compliance_accepted", label: "Compliance Accepted" },
];

function formatValue(key: string, value: AdminRow[string]): string {
  if (value === null || value === "") return "—";
  if (key === "created_at") {
    const date = new Date(String(value));
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }).format(date);
    }
  }
  if (key === "gst_udyam_registered" || key === "compliance_accepted") {
    return Number(value) ? "Yes" : "No";
  }
  if (key === "asset_interests") {
    try {
      const parsed: unknown = JSON.parse(String(value));
      if (Array.isArray(parsed)) return parsed.join(", ");
    } catch {
      return String(value);
    }
  }
  return String(value);
}

function downloadCsv(
  rows: AdminRow[],
  columns: Array<{ key: string; label: string }>,
  filename: string,
) {
  const lines = [
    columns.map((column) => JSON.stringify(column.label)).join(","),
    ...rows.map((row) =>
      columns
        .map((column) => JSON.stringify(formatValue(column.key, row[column.key] ?? null)))
        .join(","),
    ),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function AdminPage() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"msme" | "investor">("msme");
  const fetchDashboard = useServerFn(getAdminDashboard);

  async function loadDashboard(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (!password.trim()) {
      setError("Enter the admin password.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await fetchDashboard({ data: { password } });
      if (result.ok) {
        setData({
          msmeApplications: result.msmeApplications,
          investorEois: result.investorEois,
          counts: result.counts,
        });
      } else {
        setError(result.error);
        setData(null);
      }
    } catch (err) {
      console.error(err);
      setError("Could not reach the admin service.");
    } finally {
      setLoading(false);
    }
  }

  if (!data) {
    return (
      <section className="min-h-screen bg-admiral pt-32 pb-20 text-white">
        <div className="container-x max-w-md">
          <p className="eyebrow mb-4">Internal</p>
          <h1 className="!text-white">Admin Panel</h1>
          <p className="mt-4 text-sm text-white/70">
            Private access to the Brahmaputra Capital intake database.
          </p>
          <form
            onSubmit={loadDashboard}
            className="mt-8 rounded-2xl border border-gold/40 bg-navy p-8"
          >
            <Label htmlFor="adminPassword">Admin Password</Label>
            <Input
              id="adminPassword"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="Enter admin password"
            />
            {error && (
              <p className="mt-4 border border-alert/40 px-4 py-3 text-sm text-alert">{error}</p>
            )}
            <div className="mt-6">
              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? "Checking..." : "Open Admin Panel"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  const rows = tab === "msme" ? data.msmeApplications : data.investorEois;
  const columns = tab === "msme" ? MSME_COLUMNS : INVESTOR_COLUMNS;

  return (
    <section className="min-h-screen bg-admiral pt-32 pb-20 text-white">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-4">Internal</p>
            <h1 className="!text-white">Admin Panel</h1>
            <p className="mt-3 text-sm text-white/70">
              Database view for Brahmaputra Capital intake submissions.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                void loadDashboard();
              }}
              disabled={loading}
            >
              {loading ? "Refreshing..." : "Refresh"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setData(null);
                setPassword("");
                setError(null);
              }}
            >
              Lock
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card-institutional">
            <p className="text-xs uppercase tracking-[0.14em] text-gold">MSME Applications</p>
            <p className="mt-2 font-serif text-4xl text-white">{data.counts.msmeApplications}</p>
          </div>
          <div className="card-institutional">
            <p className="text-xs uppercase tracking-[0.14em] text-gold">Investor EOIs</p>
            <p className="mt-2 font-serif text-4xl text-white">{data.counts.investorEois}</p>
          </div>
          <div className="card-institutional">
            <p className="text-xs uppercase tracking-[0.14em] text-gold">Database</p>
            <p className="mt-2 text-sm text-white/80">Connected</p>
          </div>
          <div className="card-institutional">
            <p className="text-xs uppercase tracking-[0.14em] text-gold">Session</p>
            <p className="mt-2 text-sm text-white/80">Password-protected</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setTab("msme")}
              className={
                tab === "msme"
                  ? "btn-gold !px-5 !py-2 !text-xs"
                  : "btn-outline !px-5 !py-2 !text-xs"
              }
            >
              MSME Applications ({data.counts.msmeApplications})
            </button>
            <button
              type="button"
              onClick={() => setTab("investor")}
              className={
                tab === "investor"
                  ? "btn-gold !px-5 !py-2 !text-xs"
                  : "btn-outline !px-5 !py-2 !text-xs"
              }
            >
              Investor EOIs ({data.counts.investorEois})
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsv(
                rows,
                columns,
                tab === "msme" ? "msme-applications.csv" : "investor-eois.csv",
              )
            }
            className="btn-outline !px-5 !py-2 !text-xs"
          >
            Export CSV
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-navy">
          {rows.length === 0 ? (
            <p className="p-8 text-sm text-white/60">No records yet.</p>
          ) : (
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-admiral">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className="whitespace-nowrap px-4 py-3 font-semibold uppercase tracking-[0.12em] text-gold"
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={String(row.id ?? row.ref_id ?? index)}
                    className="border-b border-white/10 align-top last:border-b-0"
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className="max-w-[280px] whitespace-pre-wrap break-words px-4 py-3 text-white/80"
                      >
                        {formatValue(column.key, row[column.key] ?? null)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
