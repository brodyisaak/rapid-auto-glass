"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { submitAppointment } from "@/app/book/actions";
import { initialBookingState } from "@/app/book/state";
import { services } from "@/config/services";

const fieldStep: Record<string, number> = {
  name: 1, preferredReply: 1, phone: 1, email: 1,
  vehicleYear: 2, vehicleMake: 2, vehicleModel: 2, affectedGlass: 2, damageDescription: 2,
  desiredService: 3, insurancePath: 3,
  preferredDate: 4, timingMode: 4, timePreference: 4, notes: 4, privacyAccepted: 4,
};

const subscribeToHydration = () => () => {};

function FieldError({ id, errors }: { id: string; errors?: Record<string, string> }) {
  const error = errors?.[id];
  return error ? <p className="field-error" id={`${id}-error`}>{error}</p> : null;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button className="button button-primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Send appointment request"}</button>;
}

export function AppointmentForm({ initialService, initialInsurance }: { initialService?: string; initialInsurance?: string }) {
  const [state, action] = useActionState(submitAppointment, initialBookingState);
  const enhanced = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [step, setStep] = useState(1);
  const [preferredReply, setPreferredReply] = useState(String(state.values?.preferredReply ?? "phone"));
  const [vehicleUnknown, setVehicleUnknown] = useState(Boolean(state.values?.vehicleUnknown));
  const [timingMode, setTimingMode] = useState(String(state.values?.timingMode ?? "contact-me"));
  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "error") return;
    const first = Object.keys(state.errors ?? {})[0];
    const frame = requestAnimationFrame(() => {
      if (first) setStep(fieldStep[first] ?? 1);
      errorSummaryRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [state]);

  function captureStartedAt() {
    if (startedAtRef.current && !startedAtRef.current.value) {
      startedAtRef.current.value = String(Date.now());
    }
  }

  function nextStep() {
    const fieldset = formRef.current?.querySelector<HTMLFieldSetElement>(`fieldset[data-step="${step}"]`);
    const invalid = Array.from(fieldset?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea") ?? []).find((control) => !control.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      invalid.focus();
      return;
    }
    setStep((current) => Math.min(4, current + 1));
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLHeadingElement>(`#step-${step + 1}-title`)?.focus());
  }

  const value = (name: string, fallback = "") => String(state.values?.[name] ?? fallback);
  const describedBy = (name: string) => state.errors?.[name] ? `${name}-error` : undefined;

  return (
    <form ref={formRef} action={action} className="appointment-form" onFocusCapture={captureStartedAt} onPointerDownCapture={captureStartedAt}>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field blank</label>
        <input id="companyWebsite" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-progress" aria-label="Appointment request progress">
        <p>Step {enhanced ? step : "1–4"} of 4</p>
        <ol>
          {["Contact", "Vehicle & damage", "Claim path", "Timing & review"].map((label, index) => (
            <li key={label} className={enhanced && step === index + 1 ? "current" : enhanced && step > index + 1 ? "complete" : ""} aria-current={enhanced && step === index + 1 ? "step" : undefined}>
              <span>{index + 1}</span>{label}
            </li>
          ))}
        </ol>
      </div>

      {state.status === "error" && (
        <div className="error-summary" ref={errorSummaryRef} tabIndex={-1} role="alert">
          <h2>We could not send the request</h2>
          <p>{state.message}</p>
          {state.errors && <ul>{Object.entries(state.errors).map(([name, message]) => <li key={name}><a href={`#${name}`}>{message}</a></li>)}</ul>}
        </div>
      )}

      <fieldset data-step="1" hidden={enhanced && step !== 1}>
        <legend className="sr-only">Your contact details</legend>
        <div className="form-step-heading">
          <span>01</span><div><h2 id="step-1-title" tabIndex={-1}>Your contact details</h2><p>Use the details where the service team can reach you about this request.</p></div>
        </div>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="name">Name <span>required</span></label>
            <input id="name" name="name" autoComplete="name" required maxLength={100} defaultValue={value("name")} aria-invalid={Boolean(state.errors?.name)} aria-describedby={describedBy("name")} />
            <FieldError id="name" errors={state.errors} />
          </div>
          <fieldset className="choice-group field-wide">
            <legend>Preferred reply <span>required</span></legend>
            <label><input type="radio" name="preferredReply" value="phone" checked={preferredReply === "phone"} onChange={() => setPreferredReply("phone")} /> Phone</label>
            <label><input type="radio" name="preferredReply" value="email" checked={preferredReply === "email"} onChange={() => setPreferredReply("email")} /> Email</label>
          </fieldset>
          <div className="field">
            <label htmlFor="phone">Phone {preferredReply === "phone" && <span>required</span>}</label>
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required={preferredReply === "phone"} maxLength={30} defaultValue={value("phone")} aria-invalid={Boolean(state.errors?.phone)} aria-describedby={describedBy("phone")} />
            <FieldError id="phone" errors={state.errors} />
          </div>
          <div className="field">
            <label htmlFor="email">Email {preferredReply === "email" && <span>required</span>}</label>
            <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required={preferredReply === "email"} maxLength={254} defaultValue={value("email")} aria-invalid={Boolean(state.errors?.email)} aria-describedby={describedBy("email")} />
            <FieldError id="email" errors={state.errors} />
          </div>
        </div>
        {enhanced && <div className="step-actions"><button className="button button-primary" type="button" onClick={nextStep}>Continue to vehicle details</button></div>}
      </fieldset>

      <fieldset data-step="2" hidden={enhanced && step !== 2}>
        <legend className="sr-only">Vehicle and damage</legend>
        <div className="form-step-heading">
          <span>02</span><div><h2 id="step-2-title" tabIndex={-1}>Vehicle and damage</h2><p>Start with what you know. Select “not sure” when that is the honest answer.</p></div>
        </div>
        <label className="check-row"><input type="checkbox" name="vehicleUnknown" checked={vehicleUnknown} onChange={(event) => setVehicleUnknown(event.target.checked)} /> I am not sure of the vehicle details</label>
        <div className="form-grid three">
          <div className="field"><label htmlFor="vehicleYear">Year {!vehicleUnknown && <span>required</span>}</label><input id="vehicleYear" name="vehicleYear" inputMode="numeric" autoComplete="off" required={!vehicleUnknown} pattern="[0-9]{4}" maxLength={4} defaultValue={value("vehicleYear")} aria-invalid={Boolean(state.errors?.vehicleYear)} aria-describedby={describedBy("vehicleYear")} /><FieldError id="vehicleYear" errors={state.errors} /></div>
          <div className="field"><label htmlFor="vehicleMake">Make {!vehicleUnknown && <span>required</span>}</label><input id="vehicleMake" name="vehicleMake" autoComplete="off" required={!vehicleUnknown} maxLength={60} defaultValue={value("vehicleMake")} aria-invalid={Boolean(state.errors?.vehicleMake)} aria-describedby={describedBy("vehicleMake")} /><FieldError id="vehicleMake" errors={state.errors} /></div>
          <div className="field"><label htmlFor="vehicleModel">Model {!vehicleUnknown && <span>required</span>}</label><input id="vehicleModel" name="vehicleModel" autoComplete="off" required={!vehicleUnknown} maxLength={80} defaultValue={value("vehicleModel")} aria-invalid={Boolean(state.errors?.vehicleModel)} aria-describedby={describedBy("vehicleModel")} /><FieldError id="vehicleModel" errors={state.errors} /></div>
          <div className="field field-wide"><label htmlFor="affectedGlass">Which glass is damaged? <span>required</span></label><select id="affectedGlass" name="affectedGlass" required defaultValue={value("affectedGlass")} aria-invalid={Boolean(state.errors?.affectedGlass)}><option value="" disabled>Select the closest description</option><option value="windshield">Windshield / front glass</option><option value="door-side-glass">Door or side glass</option><option value="rear-back-glass">Rear or back glass</option><option value="vent-quarter-glass">Small vent or quarter glass</option><option value="not-sure">Not sure</option></select><FieldError id="affectedGlass" errors={state.errors} /></div>
          <div className="field field-wide"><label htmlFor="damageDescription">What can you see? <span>required</span></label><textarea id="damageDescription" name="damageDescription" rows={4} required minLength={5} maxLength={600} defaultValue={value("damageDescription")} aria-invalid={Boolean(state.errors?.damageDescription)} aria-describedby={`damage-help ${describedBy("damageDescription") ?? ""}`.trim()} /><p className="field-help" id="damage-help">Describe the chip, crack, shattered panel, movement fault or other visible issue. Do not include claim, identity or payment details.</p><FieldError id="damageDescription" errors={state.errors} /></div>
        </div>
        {enhanced && <div className="step-actions"><button className="button button-ghost" type="button" onClick={() => setStep(1)}>Back</button><button className="button button-primary" type="button" onClick={nextStep}>Continue to claim path</button></div>}
      </fieldset>

      <fieldset data-step="3" hidden={enhanced && step !== 3}>
        <legend className="sr-only">Claim and service path</legend>
        <div className="form-step-heading">
          <span>03</span><div><h2 id="step-3-title" tabIndex={-1}>Claim and service path</h2><p>Coverage and authorization are confirmed through the applicable claim process.</p></div>
        </div>
        <div className="form-grid">
          <div className="field"><label htmlFor="desiredService">Service, if known <span>required</span></label><select id="desiredService" name="desiredService" required defaultValue={value("desiredService", initialService && services.some((service) => service.id === initialService) ? initialService : "not-sure")}><option value="not-sure">Not sure—please assess</option>{services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}</select></div>
          <div className="field"><label htmlFor="insurancePath">Insurance or payment path <span>required</span></label><select id="insurancePath" name="insurancePath" required defaultValue={value("insurancePath", initialInsurance === "icbc" ? "icbc" : "not-sure")}><option value="not-sure">Not sure</option><option value="icbc">ICBC</option><option value="other">Other insurer</option><option value="direct-pay">Paying directly</option></select></div>
        </div>
        <div className="privacy-callout"><strong>Leave sensitive documents out of this form.</strong><p>Do not send a driver&apos;s licence, policy document, payment card, claim file or readable VIN. Staff can request approved private details later if needed.</p></div>
        {enhanced && <div className="step-actions"><button className="button button-ghost" type="button" onClick={() => setStep(2)}>Back</button><button className="button button-primary" type="button" onClick={nextStep}>Continue to timing</button></div>}
      </fieldset>

      <fieldset data-step="4" hidden={enhanced && step !== 4}>
        <legend className="sr-only">Timing and review</legend>
        <div className="form-step-heading">
          <span>04</span><div><h2 id="step-4-title" tabIndex={-1}>Timing and review</h2><p>Your date is a preference until the service, part and schedule are confirmed by a person.</p></div>
        </div>
        <fieldset className="choice-group field-wide">
          <legend>Timing preference <span>required</span></legend>
          <label><input type="radio" name="timingMode" value="contact-me" checked={timingMode === "contact-me"} onChange={() => setTimingMode("contact-me")} /> Contact me to discuss timing</label>
          <label><input type="radio" name="timingMode" value="preferred-date" checked={timingMode === "preferred-date"} onChange={() => setTimingMode("preferred-date")} /> I have a preferred date</label>
        </fieldset>
        <div className="form-grid">
          <div className="field"><label htmlFor="preferredDate">Preferred date {timingMode === "preferred-date" && <span>required</span>}</label><input id="preferredDate" name="preferredDate" type="date" required={timingMode === "preferred-date"} defaultValue={value("preferredDate")} aria-invalid={Boolean(state.errors?.preferredDate)} aria-describedby={describedBy("preferredDate")} /><FieldError id="preferredDate" errors={state.errors} /></div>
          <div className="field"><label htmlFor="timePreference">Broad time preference</label><select id="timePreference" name="timePreference" defaultValue={value("timePreference", "any")}><option value="any">Any time</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option></select></div>
          <div className="field field-wide"><label htmlFor="notes">Additional information <span>optional</span></label><textarea id="notes" name="notes" rows={4} maxLength={1000} defaultValue={value("notes")} /><p className="field-help">Keep this relevant to the vehicle-glass request. Do not include sensitive documents or account details.</p></div>
        </div>
        <label className="check-row consent"><input id="privacyAccepted" name="privacyAccepted" type="checkbox" required defaultChecked={Boolean(state.values?.privacyAccepted)} aria-invalid={Boolean(state.errors?.privacyAccepted)} aria-describedby={describedBy("privacyAccepted")} /> <span>I have read the <a href="/privacy" target="_blank">privacy notice</a> and understand this is an appointment request, not a confirmed booking. <strong>Required.</strong></span></label>
        <FieldError id="privacyAccepted" errors={state.errors} />
        <div className="confirmation-callout"><strong>Before you send</strong><p>A person still needs to confirm the correct service or part, availability, date and time. No pickup, mobile or courtesy option is included in this online request.</p></div>
        <div className="step-actions">{enhanced && <button className="button button-ghost" type="button" onClick={() => setStep(3)}>Back</button>}<SubmitButton /></div>
      </fieldset>
    </form>
  );
}
