import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG } from '../data/catalog';
import { ProductImage } from '../components/ProductImage';

type Step = 1 | 2 | 3;

export const CheckoutView: React.FC = () => {
  const {
    navigate,
    cart,
    cartSubtotal,
    cartShipping,
    cartTotal,
    checkoutForm,
    updateCheckoutField,
  } = useStore();

  const [step, setStep] = useState<Step>(1);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [confirmed, setConfirmed] = useState(false);

  const validateStep1 = () => {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutForm.email.trim());
    const nextErrors = {
      email: !emailValid,
      first: checkoutForm.first.trim().length === 0,
      last: checkoutForm.last.trim().length === 0,
    };
    setErrors((prev) => ({ ...prev, ...nextErrors }));
    return !nextErrors.email && !nextErrors.first && !nextErrors.last;
  };

  const validateStep2 = () => {
    const nextErrors = {
      addr: checkoutForm.addr.trim().length === 0,
      city: checkoutForm.city.trim().length === 0,
      zip: checkoutForm.zip.trim().length === 0,
    };
    setErrors((prev) => ({ ...prev, ...nextErrors }));
    return !nextErrors.addr && !nextErrors.city && !nextErrors.zip;
  };

  const steps: { num: Step; label: string }[] = [
    { num: 1, label: 'Contact' },
    { num: 2, label: 'Delivery' },
    { num: 3, label: 'Review' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Clearly Labeled Demo Notice */}
      <div className="bg-light-secondary-container text-light-on-secondary-container px-4 py-2 text-center border-b border-light-outline-variant">
        <p className="font-mono text-mono-sm">
          DEMO CHECKOUT · NO PAYMENT PROVIDER CONNECTED · NO REAL CHARGES ARE MADE
        </p>
      </div>

      {/* Focused Task Flow Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="min-h-[44px] inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface hover:text-light-primary cursor-pointer"
          >
            <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
            <span>Back to Shop</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="font-headline text-headline-sm text-light-on-surface cursor-pointer"
          >
            SOLEVAULT
          </button>
          <span className="px-3 py-1 rounded-full border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant">
            DEMO FLOW
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Step Indicator */}
        <ol aria-label="Checkout steps" className="grid grid-cols-3 gap-3 mb-8 pb-6 border-b border-light-outline-variant">
          {steps.map((s) => {
            const active = s.num === step;
            return (
              <li
                key={s.num}
                className={`flex items-center gap-2 font-label text-label-md ${
                  active ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-mono-sm ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  {s.num}
                </span>
                <span>{s.label}</span>
              </li>
            );
          })}
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Steps */}
          <div className="lg:col-span-7">
            {step === 1 && (
              <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-5">
                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                  Contact Information
                </h1>
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md">Email address *</span>
                    <input
                      type="email"
                      required
                      value={checkoutForm.email}
                      onChange={(e) => {
                        updateCheckoutField('email', e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
                      }}
                      aria-invalid={errors.email || undefined}
                      placeholder="elena@solevault.studio"
                      className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                    />
                    {errors.email && (
                      <span className="font-body text-body-sm text-light-error" role="alert">
                        Enter a valid email address.
                      </span>
                    )}
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md">First name *</span>
                      <input
                        type="text"
                        required
                        value={checkoutForm.first}
                        onChange={(e) => {
                          updateCheckoutField('first', e.target.value);
                          if (errors.first) setErrors((prev) => ({ ...prev, first: false }));
                        }}
                        aria-invalid={errors.first || undefined}
                        placeholder="Elena"
                        className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                      />
                      {errors.first && (
                        <span className="font-body text-body-sm text-light-error" role="alert">
                          First name is required.
                        </span>
                      )}
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md">Last name *</span>
                      <input
                        type="text"
                        required
                        value={checkoutForm.last}
                        onChange={(e) => {
                          updateCheckoutField('last', e.target.value);
                          if (errors.last) setErrors((prev) => ({ ...prev, last: false }));
                        }}
                        aria-invalid={errors.last || undefined}
                        placeholder="Vance"
                        className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                      />
                      {errors.last && (
                        <span className="font-body text-body-sm text-light-error" role="alert">
                          Last name is required.
                        </span>
                      )}
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md">Phone (for courier updates)</span>
                    <input
                      type="tel"
                      inputMode="tel"
                      value={checkoutForm.phone}
                      onChange={(e) => updateCheckoutField('phone', e.target.value)}
                      placeholder="+1 415 555 0148"
                      className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (validateStep1()) setStep(2);
                  }}
                  className="min-h-[44px] px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container self-start cursor-pointer"
                >
                  Continue to Delivery
                </button>
              </section>
            )}

            {step === 2 && (
              <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-5">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                  Delivery Address
                </h2>
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md">Street address *</span>
                    <input
                      type="text"
                      required
                      value={checkoutForm.addr}
                      onChange={(e) => {
                        updateCheckoutField('addr', e.target.value);
                        if (errors.addr) setErrors((prev) => ({ ...prev, addr: false }));
                      }}
                      aria-invalid={errors.addr || undefined}
                      placeholder="420 Mercer Street, Apt 4B"
                      className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                    />
                    {errors.addr && (
                      <span className="font-body text-body-sm text-light-error" role="alert">
                        Street address is required.
                      </span>
                    )}
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md">City *</span>
                      <input
                        type="text"
                        required
                        value={checkoutForm.city}
                        onChange={(e) => {
                          updateCheckoutField('city', e.target.value);
                          if (errors.city) setErrors((prev) => ({ ...prev, city: false }));
                        }}
                        aria-invalid={errors.city || undefined}
                        placeholder="New York"
                        className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                      />
                      {errors.city && (
                        <span className="font-body text-body-sm text-light-error" role="alert">
                          City is required.
                        </span>
                      )}
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md">Postal code *</span>
                      <input
                        type="text"
                        required
                        value={checkoutForm.zip}
                        onChange={(e) => {
                          updateCheckoutField('zip', e.target.value);
                          if (errors.zip) setErrors((prev) => ({ ...prev, zip: false }));
                        }}
                        aria-invalid={errors.zip || undefined}
                        placeholder="10013"
                        className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container"
                      />
                      {errors.zip && (
                        <span className="font-body text-body-sm text-light-error" role="alert">
                          Postal code is required.
                        </span>
                      )}
                    </label>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="min-h-[44px] px-5 py-2.5 rounded-md border border-light-outline-variant font-label text-label-md hover:border-light-on-surface cursor-pointer"
                  >
                    Back to Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep2()) {
                        setConfirmed(false);
                        setStep(3);
                      }
                    }}
                    className="min-h-[44px] px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                  >
                    Continue to Review
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-5">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                  Review Demo Order
                </h2>
                <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-2">
                  <p className="font-mono text-mono-sm text-light-primary uppercase">DEMO ENVIRONMENT NOTICE</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    No payment processor is connected in this prototype. Submitting below records a local demo summary
                    only—no payment is charged or processed.
                  </p>
                </div>
                <div className="rounded-md border border-light-outline-variant p-4 flex flex-col gap-2 font-body text-body-md">
                  <p>
                    <strong>Contact:</strong> {checkoutForm.first} {checkoutForm.last} ({checkoutForm.email})
                  </p>
                  <p>
                    <strong>Ship to:</strong> {checkoutForm.addr}, {checkoutForm.city} {checkoutForm.zip}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="min-h-[44px] px-5 py-2.5 rounded-md border border-light-outline-variant font-label text-label-md hover:border-light-on-surface cursor-pointer"
                  >
                    Back to Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmed(true)}
                    className="min-h-[44px] px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                  >
                    Simulate Demo Order (No Charge)
                  </button>
                </div>
                {confirmed && (
                  <div className="rounded-md border border-light-primary bg-light-secondary-container text-light-on-secondary-container p-4 flex flex-col gap-1">
                    <p className="font-headline text-title-md">Demo Simulation Recorded (No Payment Occurred)</p>
                    <p className="font-body text-body-sm">
                      Your entered details were validated locally. Connect a live payment gateway before accepting real
                      orders.
                    </p>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <aside
            aria-label="Order summary"
            className="lg:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-low p-6 flex flex-col gap-4"
          >
            <h2 className="font-headline text-headline-sm text-light-on-surface border-b border-light-outline-variant pb-3">
              Order Summary
            </h2>
            <div className="flex flex-col gap-3">
              {cart.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant">Your bag is currently empty.</p>
              ) : (
                cart.map((item) => {
                  const p = CATALOG.find((x) => x.id === item.id);
                  if (!p) return null;
                  return (
                    <div key={`${item.id}-${item.color}-${item.size}`} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ProductImage
                          src={p.img}
                          alt={p.name}
                          className="w-12 h-12 rounded-sm object-cover bg-light-surface shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-headline text-title-md truncate">{p.name}</p>
                          <p className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                            {item.color} · EU {item.size} × {item.qty}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-md tabular-nums shrink-0">${p.price * item.qty}</span>
                    </div>
                  );
                })
              )}
            </div>
            <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="text-body-md text-light-on-surface-variant">Subtotal</span>
                <span className="font-mono text-mono-md tabular-nums">${cartSubtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body-md text-light-on-surface-variant">Express Shipping</span>
                <span className="font-mono text-mono-md tabular-nums">
                  {cartShipping === 0 && cartSubtotal > 0 ? 'Complimentary' : `$${cartShipping}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-light-outline-variant">
                <span className="font-label text-label-lg">Total (USD)</span>
                <span className="font-mono text-mono-md tabular-nums">${cartTotal}</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
