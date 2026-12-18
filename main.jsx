import Checkout from "./Checkout";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  Leaf,
  Mountain,
  Heart,
  ShoppingBag,
  Search,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Sun,
  ZoomIn,
  Plus,
  Minus,
} from "lucide-react";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/lora/latin-500.css";
import "@fontsource/lora/latin-500-italic.css";
import "./style.css";

const items = [
  [
    "Nilgiri Tea",
    249,
    "250 g",
    "A full-bodied black tea powder with a bright finish. Brew with milk for a comforting morning cup.",
  ],
  [
    "Wild Honey",
    399,
    "250 g",
    "Amber honey with a floral sweetness. Drizzle over toast or stir into warm tea.",
  ],
  [
    "Green Tea",
    299,
    "100 g",
    "A light, grassy cup. Steep for two minutes in water just below boiling.",
  ],
  [
    "Masala Chai",
    279,
    "250 g",
    "Bold tea with warming spices. Simmer with milk for a fragrant afternoon break.",
  ],
  [
    "Filter Coffee",
    349,
    "250 g",
    "A deep roast with a mellow finish. Brew in a South Indian filter and serve with warm milk.",
  ],
  [
    "Cardamom",
    229,
    "50 g",
    "Crush the fragrant green pods just before adding them to chai, payasam or rice.",
  ],
  [
    "Forest Honey",
    459,
    "250 g",
    "Rich amber honey for warm toast, thick yoghurt and breakfast bowls.",
  ],
  [
    "Black Pepper",
    199,
    "100 g",
    "Whole peppercorns for a sharp, warming finish. Grind fresh over rasam or stir-fries.",
  ],
].map(([name, price, size, desc], id) => ({
  name,
  price,
  size,
  desc,
  id,
  type: ["Tea", "Honey", "Tea", "Tea", "Coffee", "Spices", "Honey", "Spices"][
    id
  ],
}));
const wa = "https://wa.me/918220088831",
  address =
    "D/NO 12/910 J 2, T.B Road, Gudalur Main, Gudalur, Gudalur Mpty, The Nilgiris, Tamil Nadu 643212";
const links = {
  home: "Home",
  shop: "Shop",
  categories: "Categories",
  best: "Best Sellers",
  new: "New Arrivals",
  story: "Our Story",
};
function Logo() {
  return (
    <a className="logo" href="#home">
      <img src="/logo.svg" alt="FoodCo World" />
    </a>
  );
}
function saved(key, initial) {
  const [v, set] = useState(
    () => JSON.parse(localStorage.getItem(key)) ?? initial,
  );
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [v]);
  return [v, set];
}
function tilt(e) {
  if (
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  el.style.transform =
    "perspective(900px) rotateY(" +
    ((e.clientX - r.left) / r.width - 0.5) * 16 +
    "deg) rotateX(" +
    (0.5 - (e.clientY - r.top) / r.height) * 14 +
    "deg)";
}
const categories = ["Tea", "Honey", "Coffee", "Spices"];
const best = [0, 1, 3, 2].map((id) => items[id]);
const arrivals = items.slice(4);
const packs = items.flatMap((i) => {
  const base = parseInt(i.size);
  return (base === 50 ? [50, 100, 250, 500, 1000] : [100, 250, 500, 1000]).map(
    (g) => ({
      ...i,
      grams: g,
      key: g === base ? String(i.id) : i.id + "-" + g,
      size: g === 1000 ? "1 kg" : g + " g",
      price: Math.round(
        ((i.price * g) / base) *
          (g === base ? 1 : g < base ? 1.08 : g === 1000 ? 0.9 : 0.96),
      ),
    }),
  );
});
function Product({ item, add, heart }) {
  const options = packs.filter((p) => p.id === item.id);
  const [pack, choose] = useState(options.find((p) => p.size === item.size));
  const [qty, quantity] = useState(1),
    [view, look] = useState(0);
  const dialog = React.useRef(null),
    start = React.useRef(null);
  const images = ["", "m", "s"].map(
    (prefix) => "/" + prefix + item.id + ".webp",
  );
  const titles = ["Packaging", "Close-up", "Serving idea"];
  const next = (n) => look((v) => (v + n + 3) % 3);
  const image = (
    <img src={images[view]} alt={item.name + " — " + titles[view]} />
  );
  const arrows = (
    <>
      <button
        className="prev"
        aria-label="Previous photo"
        onClick={() => next(-1)}
      >
        <ArrowLeft />
      </button>
      <button className="next" aria-label="Next photo" onClick={() => next(1)}>
        <ArrowRight />
      </button>
    </>
  );
  return (
    <>
      <div className="crumb">
        <a href="#home">Home</a> / <a href="#shop">Shop</a> /{" "}
        <a href={"#shop/" + item.type}>{item.type}</a> / <b>{item.name}</b>
      </div>
      <div className="purchase">
        <div className="gallery">
          <div
            className="stage"
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const d = start.current - e.changedTouches[0].clientX;
              if (Math.abs(d) > 50) next(Math.sign(d));
            }}
          >
            <button
              className="enlarge"
              aria-label="Zoom image"
              onClick={() => dialog.current.showModal()}
            >
              {image}
              <ZoomIn />
            </button>
            {arrows}
            {heart(item.id)}
            <span className="tag">
              {item.id < 4 ? "Best Seller" : "New Arrival"}
            </span>
          </div>
          <div className="thumbs">
            {images.map((src, n) => (
              <button
                key={src}
                aria-label={titles[n]}
                aria-pressed={view === n}
                onClick={() => look(n)}
              >
                <img src={src} alt="" />
              </button>
            ))}
            <small>0{view + 1} / 03</small>
          </div>
          <dialog
            ref={dialog}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") next(1);
              if (e.key === "ArrowLeft") next(-1);
            }}
          >
            {image}
            {arrows}
            <button
              className="dismiss"
              aria-label="Close photo"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
          </dialog>
        </div>
        <div className="buy">
          <label>
            <Leaf size={17} />
            FoodCo World · {item.type}
          </label>
          <h2>{item.name}</h2>
          <div className="rate" aria-live="polite">
            ₹{pack.price}{" "}
            <small>
              ₹{((pack.price * 100) / pack.grams).toFixed(2)} / 100 g
            </small>
          </div>
          <p>{item.desc}</p>
          <b>Select pack size</b>
          <div className="sizes">
            {options.map((p) => (
              <button
                key={p.key}
                aria-pressed={p.key === pack.key}
                onClick={() => choose(p)}
              >
                {p.size}
                <small>₹{p.price}</small>
              </button>
            ))}
          </div>
          <div className="order">
            <div className="counter">
              <button
                aria-label="Less"
                disabled={qty === 1}
                onClick={() => quantity(qty - 1)}
              >
                <Minus />
              </button>
              {qty}
              <button aria-label="More" onClick={() => quantity(qty + 1)}>
                <Plus />
              </button>
            </div>
            <button className="cta" onClick={() => add(pack.key, qty)}>
              <ShoppingBag size={19} /> Add to cart · ₹{qty * pack.price}
            </button>
          </div>
          <a className="cta buyNow" href={"#checkout/" + pack.key + "/" + qty}>
            Buy Now <ArrowRight size={18} />
          </a>
          <a
            className="cta enquire"
            target="_blank"
            rel="noreferrer"
            href={
              wa +
              "?text=" +
              encodeURIComponent(
                "Hello FoodCo World, I would like to order " +
                  qty +
                  " × " +
                  item.name +
                  " " +
                  pack.size +
                  " (₹" +
                  qty * pack.price +
                  "). Please confirm availability and delivery.",
              )
            }
          >
            <MessageCircle size={19} /> Order on WhatsApp
          </a>
          <details>
            <summary>Storage & care</summary>
            <p>
              Keep tightly sealed in a cool, dry cupboard away from direct
              sunlight. Use a clean, dry spoon.
            </p>
          </details>
          <details>
            <summary>Delivery & payment</summary>
            <p>
              Share your PIN code on WhatsApp to confirm delivery charges,
              timing and payment options before placing your order.
            </p>
          </details>
        </div>
      </div>
    </>
  );
}

function App() {
  const [order, sort] = useState("Featured"),
    [limit, price] = useState(500);

  const [slide, changeSlide] = useState(0);
  const featured = items[slide - 1];

  const [route, go] = useState(location.hash.slice(1) || "home"),
    [page, arg] = route.split("/");
  const [attempt,restart]=useState(0);
  const [panel, show] = useState(""),
    [q, query] = useState(""),
    [cart, set] = saved("fc-cart", {}),
    [likes, like] = saved("fc-likes", []);
  useEffect(() => {
    const change = () => {
      price(500);
      go(location.hash.slice(1) || "home");
      show("");
      query("");
      scrollTo(0, 0);
    };
    const key = (e) => {
      if (e.key === "Escape") show("");
    };
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", key);
    };
  }, []);
  const direct = page === "checkout" && !!arg;
  const units = Number(route.split("/")[2]);
  const selected = packs.filter((i) => cart[i.key]),
    total = selected.reduce((a, i) => a + i.price * cart[i.key], 0);
  function add(id, n = 1) {
    set({ ...cart, [id]: Math.max(0, (cart[id] || 0) + n) });
    show("Cart");
  }
  function heart(id) {
    const active = likes.includes(id);
    return (
      <button
        className="heart"
        aria-label="Save product"
        aria-pressed={active}
        onClick={() =>
          like(active ? likes.filter((x) => x !== id) : [...likes, id])
        }
      >
        <Heart size={19} fill={active ? "currentColor" : "none"} />
      </button>
    );
  }
  const nav = Object.entries(links).map(([k, v]) => (
    <a
      key={k}
      href={"#" + k}
      onClick={() => show("")}
      className={page === k ? "active" : ""}
    >
      {v}
    </a>
  ));
  const product = items[arg];
  const source = page === "best" ? best : page === "new" ? arrivals : items;
  const filtered = source.filter(
    (i) => (!arg || arg === "All" || arg === i.type) && i.price <= limit,
  );
  if (order === "Low") filtered.sort((a, b) => a.price - b.price);
  if (order === "High") filtered.sort((a, b) => b.price - a.price);
  if (order === "Latest") filtered.sort((a, b) => b.id - a.id);
  const heading = (title, path, cta = "View all") => (
    <div className="row heading">
      <h2>{title}</h2>
      <a href={"#" + path}>
        {cta}
        <ArrowRight size={17} />
      </a>
    </div>
  );
  const tiles = (
    <div className="tiles">
      {categories.map((t, n) => (
        <a key={t} href={"#shop/" + t} className={"tile t" + n}>
          <span>{t}</span>
          <ArrowRight />
        </a>
      ))}
    </div>
  );

  const photo = (i) => (
    <div
      className="photo"
      onPointerMove={tilt}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      <a onClick={() => show("")} href={"#product/" + i.id}>
        <img src={"/" + i.id + ".webp"} alt={i.name} />
      </a>
      {heart(i.id)}
      <span className={"tag " + (i.id >= 4 ? "fresh" : "")}>
        {i.id >= 4 ? "New" : "Best Seller"}
      </span>
    </div>
  );
  const grid = (list) =>
    list.length ? (
      <div className="grid">
        {list.map((i) => (
          <article key={i.id}>
            {photo(i)}
            <h3>
              <a onClick={() => show("")} href={"#product/" + i.id}>
                {i.name}
              </a>
            </h3>
            <small>
              {i.type} · {i.size}
            </small>
            <div className="row">
              <b>₹{i.price}</b>
              <button className="outline" onClick={() => add(i.id)}>
                <ShoppingBag size={16} /> Add
                <span className="wide"> to cart</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    ) : (
      <p>
        No products here yet.{" "}
        <a onClick={() => show("")} href="#shop">
          <u>Browse all products</u>
        </a>
      </p>
    );
  return (
    <>
      <header>
        <button
          className="mobile"
          aria-label="Menu"
          onClick={() => show("Menu")}
        >
          <Menu />
        </button>
        <Logo />
        <nav>{nav}</nav>
        <aside>
          <button
            aria-label="Search"
            onClick={() => {
              query("");
              show("Search");
            }}
          >
            <Search />
          </button>
          <a aria-label="Wishlist" href="#wishlist">
            <Heart fill={likes.length ? "currentColor" : "none"} />
          </a>
          <button aria-label="Cart" onClick={() => show("Cart")}>
            <ShoppingBag size={19} /> <strong>Cart</strong>
            <span>{Object.values(cart).reduce((a, b) => a + b, 0)}</span>
          </button>
        </aside>
      </header>
      {page === "home" && (
        <>
          <div
            className={"hero slide" + slide}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse")
                e.currentTarget.style.setProperty(
                  "--shift",
                  (e.clientX / innerWidth - 0.5) * 14 + "px",
                );
            }}
          >
            <div key={slide} className="copy">
              {featured ? (
                <>
                  <label>
                    <Leaf size={18} /> {featured.type} collection
                  </label>
                  <h1>
                    {slide === 1 ? "Nilgiri" : "Wild"}{" "}
                    <em>{slide === 1 ? "Tea" : "Honey"}</em>
                  </h1>
                  <p>{featured.desc}</p>
                  <a className="cta gold" href={"#product/" + featured.id}>
                    Shop {featured.name} <ArrowRight size={19} />
                  </a>
                </>
              ) : (
                <>
                  <label>
                    <Leaf size={18} /> From the Nilgiris
                  </label>
                  <h1>
                    Where purity
                    <br />
                    meets <em>tradition.</em>
                  </h1>
                  <p>
                    100% organic goodness crafted for modern life.
                    <br />
                    Healthy living starts here!
                  </p>
                  <div className="actions">
                    <a className="cta gold" href="#shop">
                      Shop Now <ArrowRight size={19} />
                    </a>
                    <a href="#story" className="cta ghost">
                      Our Story
                    </a>
                  </div>
                </>
              )}
            </div>
            {!slide &&
              [0, 1].map((id) => (
                <a
                  key={id}
                  className={"pin pin" + id}
                  aria-label={"Explore " + items[id].name}
                  href={"#product/" + id}
                >
                  <Plus size={18} />
                  <span>
                    {items[id].name} · ₹{items[id].price}
                  </span>
                </a>
              ))}
            <div className="pager">
              <button
                aria-label="Previous slide"
                onClick={() => changeSlide((slide + 2) % 3)}
              >
                <ArrowLeft size={17} />
              </button>
              <button
                aria-label="Next slide"
                onClick={() => changeSlide((slide + 1) % 3)}
              >
                <ArrowRight size={17} />
              </button>
              <span>0{slide + 1}</span>
              <div>
                <i style={{ width: ((slide + 1) * 100) / 3 + "%" }} />
              </div>
              03
            </div>
          </div>
          <div className="strip">
            {[
              [Leaf, "100% Organic"],
              [Mountain, "Nilgiris Origin"],
              [Sun, "Natural Goodness"],
              [Heart, "Made with Care"],
            ].map(([Icon, t]) => (
              <div key={t}>
                <Icon />
                {t}
              </div>
            ))}
          </div>
        </>
      )}
      <main>
        {page === "checkout" ? (
          <Checkout
            key={route+":"+attempt}
            direct={direct}
            lines={
              direct
                ? packs.filter(
                    (i) =>
                      i.key === arg && Number.isSafeInteger(units) && units > 0,
                  )
                : selected
            }
            counts={direct ? { [arg]: units } : cart}
            clear={() => set({})}
            adjust={(key, n) =>
              set({ ...cart, [key]: Math.max(0, cart[key] + n) })
            }
          />
        ) : page === "home" ? (
          <>
            {heading("Shop by Category", "shop", "Shop all")}
            {tiles}
            <div className="shelf">
              {heading("Best Sellers", "best")}
              {grid(best)}
            </div>
            <div className="shelf">
              {heading("New Arrivals", "new")}
              {grid(arrivals)}
            </div>
            <div className="origin">
              <label>FoodCo World</label>
              <h2>From the hills of Gudalur</h2>
              <a href="#story">
                Our Story <ArrowRight />
              </a>
            </div>
          </>
        ) : page === "categories" ? (
          <>
            {heading("Shop by Category", "shop", "Shop all")}
            {tiles}
          </>
        ) : ["shop", "best", "new"].includes(page) ? (
          <>
            <a href="#home">Home</a> / {links[page]}
            <h2 style={{ marginTop: 16 }}>
              {page === "shop" ? "Shop All" : links[page]}
            </h2>
            <div className="filters">
              {[
                "All",
                ...categories.filter((t) => source.some((i) => i.type === t)),
              ].map((t) => (
                <a
                  key={t}
                  href={"#" + page + "/" + t}
                  className={(arg || "All") === t ? "cta" : "outline"}
                >
                  {t}
                </a>
              ))}
            </div>
            <div className="tools">
              <span>{filtered.length} products</span>
              <select
                aria-label="Price range"
                value={limit}
                onChange={(e) => price(+e.target.value)}
              >
                <option value="500">All prices</option>
                {[200, 300, 400].map((v) => (
                  <option key={v} value={v}>
                    Up to ₹{v}
                  </option>
                ))}
              </select>
              <select
                aria-label="Sort products"
                value={order}
                onChange={(e) => sort(e.target.value)}
              >
                <option>Featured</option>
                <option value="Low">Price ↑</option>
                <option value="High">Price ↓</option>
                <option value="Latest">Newest</option>
              </select>
            </div>
            {filtered.length ? (
              grid(filtered)
            ) : (
              <p>
                No matches.{" "}
                <button onClick={() => price(500)}>Clear price filter</button>
              </p>
            )}
          </>
        ) : page === "wishlist" ? (
          <>
            <h2>Wishlist</h2>
            {grid(items.filter((i) => likes.includes(i.id)))}
          </>
        ) : page === "product" && product ? (
          <>
            <Product key={product.id} item={product} add={add} heart={heart} />
            <div className="shelf">
              {heading("You may also like", "shop")}
              {grid(
                items
                  .filter((i) => i.id !== product.id)
                  .sort(
                    (a, b) =>
                      Number(b.type === product.type) -
                      Number(a.type === product.type),
                  )
                  .slice(0, 4),
              )}
            </div>
          </>
        ) : page === "story" ? (
          <div className="detail">
            <img src="/hero.webp" alt="FoodCo World tea and honey" />
            <div>
              <label>Our Story</label>
              <h2>Rooted in Gudalur</h2>
              <p>
                In the Nilgiris, a cup of tea is an invitation to slow down. At
                FoodCo World, we bring that tradition into busy days with
                organic teas and wild honey.
              </p>
              <p>
                Try a strong cup of Nilgiri tea at breakfast or a spoonful of
                honey over warm toast.
              </p>
              <a className="cta" href="#shop">
                Explore the collection <ArrowRight />
              </a>
            </div>
          </div>
        ) : (
          <>
            <h2>Contact FoodCo World</h2>
            <p>{address}</p>
            <p>
              <a href="tel:+918220088831">+91 8220088831</a>
              <br />
              <a href="mailto:2mailfoodco@gmail.com">2mailfoodco@gmail.com</a>
            </p>
            <a className="cta" href={wa}>
              <MessageCircle />
              Chat on WhatsApp
            </a>
          </>
        )}
      </main>
      <footer className="base">
        <div className="footgrid">
          <div>
            <Logo />
            <span>
              Organic teas, honey and pantry favourites from Gudalur in the
              Nilgiris.
            </span>
            <a className="chat" href={wa}>
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
          <div>
            <strong>Shop</strong>
            {categories.map((t) => (
              <a key={t} href={"#shop/" + t}>
                {t}
              </a>
            ))}
            <a href="#shop">All products ↗</a>
          </div>
          <div>
            <strong>Explore</strong>
            <a href="#best">Best Sellers</a>
            <a href="#new">New Arrivals</a>
            <a href="#story">Our Story</a>
            <a href="#wishlist">Wishlist</a>
            <a href="#contact">Contact us</a>
          </div>
          <div>
            <strong>Visit FoodCo World</strong>
            <span>{address}</span>
            <a href="tel:+918220088831">+91 8220088831</a>
            <a href="mailto:2mailfoodco@gmail.com">2mailfoodco@gmail.com</a>
          </div>
        </div>
        <div className="footend">
          <span>© {new Date().getFullYear()} FoodCo World</span>
          <button onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top ↑
          </button>
        </div>
      </footer>

      {panel && (
        <div className="back" onClick={() => show("")}>
          <section
            role="dialog"
            aria-label={panel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="row">
              <h2>{panel}</h2>
              <button aria-label="Close" onClick={() => show("")}>
                <X />
              </button>
            </div>
            {panel === "Menu" ? (
              <div className="menu">
                {nav}
                <a href="#contact">Contact</a>
              </div>
            ) : panel === "Search" ? (
              <>
                <input
                  autoFocus
                  placeholder="Search tea, honey…"
                  value={q}
                  onChange={(e) => query(e.target.value)}
                />
                {grid(
                  items.filter((i) =>
                    (i.name + " " + i.type + " " + i.desc)
                      .toLowerCase()
                      .includes(q.trim().toLowerCase()),
                  ),
                )}
              </>
            ) : selected.length ? (
              <>
                {selected.map((i) => (
                  <div className="line" key={i.key}>
                    <img width="80" src={"/" + i.id + ".webp"} />
                    <div>
                      {i.name} · {i.size}
                      <div className="actions">
                        <button
                          aria-label="Decrease"
                          onClick={() => add(i.key, -1)}
                        >
                          <Minus size={16} />
                        </button>
                        {cart[i.key]}
                        <button
                          aria-label="Increase"
                          onClick={() => add(i.key)}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    <b>₹{i.price * cart[i.key]}</b>
                  </div>
                ))}
                <h3>Subtotal ₹{total}</h3>
                <a
                  className="cta proceed"
                  href="#checkout"
                  onClick={()=>{restart(a=>a+1);show("");scrollTo(0,0)}}
                >
                  Proceed to checkout <ArrowRight size={18} />
                </a>
                <p>
                  Confirm availability, delivery and payment with us on
                  WhatsApp.
                </p>
                <a
                  className="cta"
                  target="_blank"
                  rel="noreferrer"
                  href={
                    wa +
                    "?text=" +
                    encodeURIComponent(
                      [
                        "Hello FoodCo World, I would like to order",
                        ...selected.map(
                          (i) => cart[i.key] + " × " + i.name + " " + i.size,
                        ),
                        "Subtotal ₹" + total,
                      ].join("\n"),
                    )
                  }
                >
                  Order via WhatsApp <MessageCircle />
                </a>
              </>
            ) : (
              <>
                <p>Your cart is empty.</p>
                <a href="#shop" className="cta" onClick={() => show("")}>
                  Start shopping
                </a>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
