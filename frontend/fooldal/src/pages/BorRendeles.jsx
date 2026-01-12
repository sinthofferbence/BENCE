import { useMemo, useState } from "react";

const BOROK = [
  {
    id: 1,
    nev: "Cserszegi Fűszeres 2022",
    ar: 2990,
    kep: "/images/cserszegi.jpg",
    leiras: "Friss, fűszeres, gyümölcsös ízek",
  },
  {
    id: 2,
    nev: "Vörös Cuvée 1980",
    ar: 4990,
    kep: "/images/voros_bor.jpg",
    leiras: "Gazdag, tölgyes jegyekkel, 24 hónapos érlelés",
  },
  {
    id: 3,
    nev: "Rosé 2020",
    ar: 3490,
    kep: "/images/rose_bor.jpg",
    leiras: "Édeskés, gyümölcsös, frissítő",
  },
  {
    id: 4,
    nev: "Fehér Cuvée 2019",
    ar: 3290,
    kep: "/images/feher_bor.jpg",
    leiras: "Friss, gyümölcsös, könnyed ízvilág",
  },
  {
    id: 5,
    nev: "Cabernet Sauvignon",
    ar: 5990,
    kep: "/images/cabernet.jpg",
    leiras: "Intenzív, komplex, hosszú érlelés",
  },
  {
    id: 6,
    nev: "Chardonnay 2021",
    ar: 4590,
    kep: "/images/chardonnay1.png",
    leiras: "Krémes, tölgyes, gazdag szerkezet",
  },
];

const HUF = new Intl.NumberFormat("hu-HU");

export default function BorRendeles() {
  // kosár: { [id]: db }
  const [kosar, setKosar] = useState({});
  const [showTimedSuccess, setShowTimedSuccess] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);

  // űrlap state
  const [form, setForm] = useState({
    nev: "",
    email: "",
    telefon_szam: "",
    irsz: "",
    telepules: "",
    szamla_cim: "",
    fizetes_mod: "",
    megjegyzes: "",
  });

  const kosarTetelek = useMemo(() => {
    return Object.entries(kosar)
      .map(([idStr, db]) => {
        const id = Number(idStr);
        const bor = BOROK.find((b) => b.id === id);
        if (!bor) return null;
        return { ...bor, db, reszosszeg: bor.ar * db };
      })
      .filter(Boolean);
  }, [kosar]);

  const osszesen = useMemo(() => {
    return kosarTetelek.reduce((sum, t) => sum + t.reszosszeg, 0);
  }, [kosarTetelek]);

  function kosarba(id, db) {
    setKosar((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + db,
    }));

    setShowTimedSuccess(true);
    window.setTimeout(() => setShowTimedSuccess(false), 3000);
  }

  function torolTetel(id) {
    setKosar((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function uritKosar() {
    setKosar({});
    setShowOrderForm(false);
  }

  function onChangeForm(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function onOrderClick() {
    if (kosarTetelek.length === 0) return;
    setShowOrderForm(true);
    // scroll
    window.setTimeout(() => {
      const el = document.getElementById("orderForm");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  function submitOrder(e) {
    e.preventDefault();

    if (kosarTetelek.length === 0) {
      alert("A kosár üres! Előbb adj hozzá termékeket.");
      return;
    }

    const required = ["nev", "email", "telefon_szam", "irsz", "telepules", "szamla_cim", "fizetes_mod"];
    const missing = required.filter((k) => !String(form[k] || "").trim());
    if (missing.length) {
      alert("Kérjük, töltsd ki az összes kötelező mezőt!");
      return;
    }

    const kosar_tartalom = kosarTetelek.map((t) => `${t.nev} x ${t.db} db`).join(", ");

    // IDE JÖN MAJD AZ API HÍVÁS (fetch)
    console.log("RENDELÉS:", {
      ...form,
      kosar_tartalom,
      osszeg: osszesen,
    });

    alert("✓ Rendelésed felvettük! (Demo: még nincs backend mentés)");
    uritKosar();
    setForm({
      nev: "",
      email: "",
      telefon_szam: "",
      irsz: "",
      telepules: "",
      szamla_cim: "",
      fizetes_mod: "",
      megjegyzes: "",
    });
  }

  return (
    <div className="shopContainer">
      <div className="shopHeader">
        <h1>Borrendelés</h1>
        <p>Válaszd ki kedvenc boraidat, és rendeld meg otthonodba!</p>
      </div>

      {showTimedSuccess && (
        <div className="successMessageTimed">
          ✓ Termék hozzáadva a kosárhoz!
        </div>
      )}

      {/* KOSÁR */}
      <aside className="cartSection">
        <div className="cartHeader">
          <div className="cartTitle">Kosár</div>
          {kosarTetelek.length > 0 && (
            <button className="clearCart" onClick={uritKosar}>
              Ürítés
            </button>
          )}
        </div>

        <div className="cartItems">
          {kosarTetelek.length === 0 ? (
            <div className="emptyCart">
              <p>A kosár üres</p>
              <p>Válassz borokat a jobb oldalon!</p>
            </div>
          ) : (
            kosarTetelek.map((t) => (
              <div key={t.id} className="cartItem">
                <div className="itemInfo">
                  <h4>{t.nev}</h4>
                  <div className="itemDetails">
                    {t.db} db × {HUF.format(t.ar)} Ft
                  </div>
                </div>

                <div className="itemActions">
                  <div className="itemSum">{HUF.format(t.reszosszeg)} Ft</div>
                  <button className="itemRemove" onClick={() => torolTetel(t.id)}>
                    Törlés
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {kosarTetelek.length > 0 && (
          <>
            <div className="cartTotal">
              <div>Összesen:</div>
              <div className="totalPrice">{HUF.format(osszesen)} Ft</div>
            </div>

            <div className="orderBtnContainer">
              <button className="orderBtn" onClick={onOrderClick}>
                🛒 Rendelés leadása
              </button>
            </div>
          </>
        )}
      </aside>

      {/* BORLISTA */}
      <section className="wineSelection">
        <h2 className="wineTitle">Válogass boraink közül</h2>

        <div className="wineGrid">
          {BOROK.map((bor) => (
            <WineCard key={bor.id} bor={bor} onAdd={kosarba} />
          ))}
        </div>

        {/* ŰRLAP */}
        <div id="orderForm" className={`orderForm ${showOrderForm ? "active" : ""}`}>
          <h2 className="orderFormTitle">Szállítási adatok</h2>

          <form onSubmit={submitOrder}>
            <div className="formGroup">
              <label className="required">Teljes név</label>
              <input name="nev" value={form.nev} onChange={onChangeForm} placeholder="Kovács János" />
            </div>

            <div className="formRow">
              <div className="formGroup">
                <label className="required">Email cím</label>
                <input name="email" type="email" value={form.email} onChange={onChangeForm} placeholder="pelda@email.hu" />
              </div>
              <div className="formGroup">
                <label className="required">Telefonszám</label>
                <input name="telefon_szam" value={form.telefon_szam} onChange={onChangeForm} placeholder="+36 20 123 4567" />
              </div>
            </div>

            <div className="formRow">
              <div className="formGroup">
                <label className="required">Irányítószám</label>
                <input name="irsz" value={form.irsz} onChange={onChangeForm} maxLength={4} placeholder="1011" />
              </div>
              <div className="formGroup">
                <label className="required">Település</label>
                <input name="telepules" value={form.telepules} onChange={onChangeForm} placeholder="Budapest" />
              </div>
            </div>

            <div className="formGroup">
              <label className="required">Utca, házszám</label>
              <input name="szamla_cim" value={form.szamla_cim} onChange={onChangeForm} placeholder="Kossuth Lajos utca 1." />
            </div>

            <div className="formGroup">
              <label className="required">Fizetési mód</label>
              <select name="fizetes_mod" value={form.fizetes_mod} onChange={onChangeForm}>
                <option value="">Válassz...</option>
                <option value="Bankkártya">Bankkártya</option>
                <option value="Utánvét">Utánvét</option>
              </select>
            </div>

            <div className="formGroup">
              <label>Megjegyzés</label>
              <textarea name="megjegyzes" value={form.megjegyzes} onChange={onChangeForm} rows={3} placeholder="Speciális kérések..." />
            </div>

            <button className="submitBtn" type="submit">
              ✅ Rendelés leadása
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function WineCard({ bor, onAdd }) {
  const [db, setDb] = useState(1);

  return (
    <div className="wineCard">
      <div className="wineImage">
        <img
          src={bor.kep}
          alt={bor.nev}
          onError={(e) => {
            e.currentTarget.src = "/images/merlot.jpg"; // fallback
          }}
        />
      </div>

      <div className="wineInfo">
        <h3 className="wineName">{bor.nev}</h3>
        <p className="wineDesc">{bor.leiras}</p>
        <div className="winePrice">{HUF.format(bor.ar)} Ft</div>

        <div className="wineActions">
          <select className="quantitySelect" value={db} onChange={(e) => setDb(Number(e.target.value))}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} db
              </option>
            ))}
          </select>

          <button className="addToCartBtn" onClick={() => onAdd(bor.id, db)}>
            Kosárba 🛒
          </button>
        </div>
      </div>
    </div>
  );
}
