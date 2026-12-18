import React, { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  Truck,
  Smartphone,
  CreditCard,
  Banknote,
  Landmark,
  CircleCheck,
  ShoppingBag,
  Check,
  Minus,
  Plus,
} from "lucide-react";
const methods = [
  [Smartphone, "UPI", "Google Pay, PhonePe or BHIM"],
  [CreditCard, "Credit or debit card", "Visa, Mastercard or RuPay"],
  [Landmark, "Net banking", "Pay through your bank"],
  [Banknote, "Cash on delivery", "Pay when your parcel arrives"],
];
const fields = [
  ["name", "Full name", "name", "Your full name"],
  [
    "phone",
    "Mobile number",
    "tel-national",
    "10-digit mobile",
    "[6-9][0-9]{9}",
  ],
  ["email", "Email (optional)", "email", "you@example.com"],
  [
    "street",
    "House, flat or building",
    "address-line1",
    "House number and building name",
  ],
  ["area", "Street and locality", "address-line2", "Street, area or village"],
  ["pin", "PIN code", "postal-code", "6 digits", "[1-9][0-9]{5}"],
  ["city", "Town or city", "address-level2", "Gudalur"],
  ["state", "State / Union territory", "address-level1", "Tamil Nadu"],
];
export default function Checkout({ lines, counts, clear, adjust, direct }) {
  const [step, setStep] = useState(0),
    [form, update] = useState({}),
    [pay, choose] = useState(0),
    [express, ship] = useState(false),
    [receipt, finish] = useState(null);
  const subtotal = lines.reduce((t, i) => t + i.price * counts[i.key], 0);
  const fee = express ? 99 : subtotal >= 999 ? 0 : 49;
  const total = subtotal + fee;
  function move(n) {
    setStep(n);
    window.scrollTo(0, 0);
  }
  function submit(e) {
    e.preventDefault();
    if (step < 2) return move(step + 1);
    finish({ id: "FC-" + Date.now().toString().slice(-7), total });
    if (!direct) clear();
    window.scrollTo(0, 0);
  }
  if (receipt)
    return (
      <div className="receipt box">
        <CircleCheck size={64} />
        <h2>Demo checkout complete</h2>
        <p>
          {receipt.id} · ₹{receipt.total} · {methods[pay][1]}
        </p>
        <p>No order was sent and no payment was taken.</p>
        <a className="cta" href="#shop">
          Continue shopping <ArrowRight />
        </a>
      </div>
    );
  if (!lines.length)
    return (
      <div className="receipt">
        <ShoppingBag size={48} />
        <h2>Your bag is empty</h2>
        <a href="#shop" className="cta">
          Browse products
        </a>
      </div>
    );
  return (
    <div className="checkout">
      <div className="checkoutTop">
        <h2>Checkout</h2>
        <div className="steps">
          {["Delivery", "Payment", "Review"].map((s, n) => (
            <button
              key={s}
              disabled={n >= step}
              className={n <= step ? "done" : ""}
              onClick={() => move(n)}
            >
              <i>{step > n ? <Check size={15} /> : n + 1}</i>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="notice">
        Demo checkout · Use sample details. No payment or order will be
        processed.
      </div>
      <form onSubmit={submit}>
        <div className="box entry">
          {step === 0 ? (
            <>
              <h3>
                <MapPin /> Delivery address
              </h3>
              <div className="fields">
                {fields.map(([id, title, auto, hint, pattern]) => (
                  <label
                    key={id}
                    className={id === "street" || id === "email" ? "full" : ""}
                  >
                    {title}
                    <input
                      name={id}
                      autoComplete={auto}
                      value={form[id] || ""}
                      onChange={(e) =>
                        update({ ...form, [id]: e.target.value })
                      }
                      type={
                        id === "email"
                          ? "email"
                          : id === "phone"
                            ? "tel"
                            : "text"
                      }
                      inputMode={pattern ? "numeric" : undefined}
                      pattern={
                        pattern || (id === "email" ? undefined : ".*\\S.*")
                      }
                      title={hint}
                      maxLength={id === "phone" ? 10 : id === "pin" ? 6 : 120}
                      required={id !== "email"}
                      placeholder={hint}
                    />
                  </label>
                ))}
              </div>
              <h3>
                <Truck /> Shipping method
              </h3>
              {["Standard delivery", "Express delivery"].map((v, n) => (
                <label className="choice" key={v}>
                  <input
                    type="radio"
                    name="shipping"
                    checked={express === !!n}
                    onChange={() => ship(!!n)}
                  />
                  <span>
                    {v}
                    <small>
                      {n ? "2–3 business days" : "5–7 business days"}
                    </small>
                  </span>
                  {n ? "₹99" : subtotal >= 999 ? "Free" : "₹49"}
                </label>
              ))}
            </>
          ) : (
            <>
              <div className="row">
                <h3>
                  <MapPin /> Deliver to
                </h3>
                <button type="button" onClick={() => move(0)}>
                  Edit
                </button>
              </div>
              <p>
                <b>{form.name}</b> · +91 {form.phone}
                <br />
                {form.street}, {form.area}, {form.city}, {form.state} –{" "}
                {form.pin}
                <br />
                {express ? "Express" : "Standard"} delivery
              </p>
              {step === 1 ? (
                <>
                  <h3>Choose payment method</h3>
                  {methods.map(([Icon, name, desc], n) => (
                    <label key={name} className="choice">
                      <Icon />
                      <span>
                        {name}
                        <small>{desc}</small>
                      </span>
                      <input
                        type="radio"
                        name="payment"
                        checked={pay === n}
                        onChange={() => choose(n)}
                      />
                    </label>
                  ))}
                  <small>
                    Payment preview only. No bank details are required.
                  </small>
                </>
              ) : (
                <>
                  <div className="row">
                    <h3>{methods[pay][1]}</h3>
                    <button type="button" onClick={() => move(1)}>
                      Change
                    </button>
                  </div>
                  <p>
                    Check your items, delivery address and payment choice before
                    completing the demo.
                  </p>
                </>
              )}
            </>
          )}
        </div>
        <div className="box summary">
          <h3>Order summary</h3>
          {lines.map((i) => (
            <div className="line" key={i.key}>
              <img alt={i.name} src={"/" + i.id + ".webp"} />
              <div>
                {i.name}
                <small>
                  {i.size} · ₹{i.price} each
                </small>
                {step === 0 && !direct ? (
                  <div className="actions">
                    <button
                      type="button"
                      aria-label="Remove one"
                      onClick={() => adjust(i.key, -1)}
                    >
                      <Minus size={14} />
                    </button>
                    {counts[i.key]}
                    <button
                      type="button"
                      aria-label="Add one"
                      onClick={() => adjust(i.key, 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                ) : (
                  <small>Qty {counts[i.key]}</small>
                )}
              </div>
              <b>₹{i.price * counts[i.key]}</b>
            </div>
          ))}
          <div className="row">
            Subtotal <span>₹{subtotal}</span>
          </div>
          <div className="row">
            Shipping <span>{fee ? "₹" + fee : "Free"}</span>
          </div>
          <div className="row grand">
            Total <strong>₹{total}</strong>
          </div>
          <button className="cta" type="submit">
            {
              ["Continue to payment", "Review order", "Complete demo order"][
                step
              ]
            }
            <ArrowRight size={18} />
          </button>
          {step ? (
            <button
              className="return"
              type="button"
              onClick={() => move(step - 1)}
            >
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <a
              className="return"
              href={direct ? "#product/" + lines[0].id : "#shop"}
            >
              ← {direct ? "Back to product" : "Continue shopping"}
            </a>
          )}
        </div>
      </form>
    </div>
  );
}
