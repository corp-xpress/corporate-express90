
import React, { useEffect, useMemo, useState } from "react";

type FeeMap = Record<string, { stateFee: number | null; publishingRequired: boolean; stateTaxIdRequired: boolean; }>>;

const baseFees = {
  llc: 125,
  ccorp: 125,
  scorp: 150,
  dba: 50,
};

const DBA_NOTE = "DBA county fee will be charged at time of filing; estimated between $25 and $50.";

const Pricing: React.FC = () => {
  const [fees, setFees] = useState<FeeMap>({} as FeeMap);
  const [state, setState] = useState<string>("New York");

  useEffect(() => {
    import("../data/state-fees.json")
      .then((m) => setFees(m.default as FeeMap))
      .catch(() => setFees({} as FeeMap));
  }, []);

  const stateFee = useMemo(() => (fees && state in fees ? fees[state].stateFee : null), [fees, state]);
  const publishingRequired = useMemo(() => (fees && state in fees ? fees[state].publishingRequired : false), [fees, state]);
  const stateTaxIdRequired = useMemo(() => (fees && state in fees ? fees[state].stateTaxIdRequired : false), [fees, state]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Pricing</h1>

      <div className="mb-6 p-4 rounded-xl border">
        <label className="block text-sm font-medium mb-2">Select your state</label>
        <select
          className="w-full border rounded-lg p-2"
          value={state}
          onChange={(e) => setState(e.target.value)}
        >
          {Object.keys(fees).length > 0 ? (
            Object.keys(fees).sort().map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))
          ) : (
            <option>Loading states…</option>
          )}
        </select>
        <p className="mt-3 text-sm text-gray-600">
          {stateFee !== null ? (
            <>
              Current state filing fee for <strong>{state}</strong>: <strong>${stateFee}</strong>
            </>
          ) : (
            <>State filing fee for <strong>{state}</strong> not set yet.</>
          )}
          {publishingRequired && (
            <span className="block">Publishing is required in this state.</span>
          )}
          {stateTaxIdRequired && (
            <span className="block">Separate state Tax ID is required here (+ $100).</span>
          )}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl shadow border">
          <h2 className="text-xl font-semibold mb-2">LLC</h2>
          <p className="text-sm text-gray-600 mb-4">Our fee: + $125 (state fee additional)</p>
          <ul className="text-sm space-y-1 list-disc ml-5">
            <li>State filing fee (see state selector above)</li>
            <li>Publishing (if required by state)</li>
            <li>{stateTaxIdRequired ? "State Tax ID + $100" : "State Tax ID + $100 (where required)"}</li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl shadow border">
          <h2 className="text-xl font-semibold mb-2">C‑Corp</h2>
          <p className="text-sm text-gray-600 mb-4">Our fee: + $125 (state fee additional)</p>
          <ul className="text-sm space-y-1 list-disc ml-5">
            <li>State filing fee (see state selector above)</li>
            <li>{stateTaxIdRequired ? "State Tax ID + $100" : "State Tax ID + $100 (where required)"}</li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl shadow border">
          <h2 className="text-xl font-semibold mb-2">S‑Corp</h2>
          <p className="text-sm text-gray-600 mb-4">Our fee: + $150 (state fee additional)</p>
          <ul className="text-sm space-y-1 list-disc ml-5">
            <li>State filing fee (see state selector above)</li>
            <li>{stateTaxIdRequired ? "State Tax ID + $100" : "State Tax ID + $100 (where required)"}</li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl shadow border">
          <h2 className="text-xl font-semibold mb-2">DBA</h2>
          <p className="text-sm text-gray-600 mb-2">Our fee: + $50</p>
          <p className="text-sm">{DBA_NOTE}</p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
