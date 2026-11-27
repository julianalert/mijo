import { Hyp } from "@/components/hyp";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <path
        fill="#fff"
        d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 1.8a8 8 0 1 1-4.1 14.9l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4Zm-3.3 4.3c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5v-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.5Z"
      />
    </svg>
  );
}

function FridgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="#2A211B"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M6 9.5h12M9 5.5v2M9 12.5v3" />
    </svg>
  );
}

function UberEatsIcon() {
  return (
    <span
      style={{
        display: "grid",
        lineHeight: 0.9,
        fontSize: "10.5px",
        fontWeight: 800,
        textAlign: "center",
        letterSpacing: "-.01em",
      }}
    >
      <span style={{ color: "#fff" }}>Uber</span>
      <span style={{ color: "#06C167" }}>Eats</span>
    </span>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="2">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="#fff" stroke="none" />
    </svg>
  );
}

const NOTIFICATIONS = [
  {
    app: "WhatsApp",
    from: "WhatsApp · Famille",
    time: "18:47",
    background: "#25D366",
    icon: <WhatsAppIcon />,
    text: <>« On mange quoi ce soir ? »</>,
  },
  {
    app: "Frigo",
    from: "Frigo",
    time: "19:05",
    background: "#EDE4D3",
    icon: <FridgeIcon />,
    text: <>Un demi-poivron, trois yaourts, un fond de crème.</>,
  },
  {
    app: "Uber Eats",
    from: "Uber Eats",
    time: "19:20",
    background: "#000",
    icon: <UberEatsIcon />,
    text: (
      <>
        Ta commande arrive dans 45 min. Total : 38,90 €.
        <Hyp />
      </>
    ),
  },
  {
    app: "Instagram",
    from: "Instagram",
    time: "19:40",
    background:
      "radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%)",
    icon: <InstagramIcon />,
    text: (
      <>
        Tu as sauvegardé une nouvelle recette. Ça fait 201. Tu en as cuisiné
        combien ?
      </>
    ),
  },
];

const STATS = [
  { value: "70%", label: "des Français rentrent des courses sans savoir quoi cuisiner." },
  { value: "77%", label: "chez les familles avec de jeunes enfants." },
  { value: "46%", label: "regrettent que le surgelé n’ait pas le goût du fait maison." },
];

export function Evening() {
  return (
    <section className="evening" id="le-soir">
      <div className="wrap">
        <div className="top">
          <div className="intro">
            <h2 className="shout">
              Mardi soir, <span className="stk">19&nbsp;h&nbsp;20.</span>
            </h2>
            <p>
              Le frigo est vide d’idées, l’appli de livraison est déjà ouverte et
              les 200 recettes sauvegardées sur Insta ne t’aident pas. Tu
              connais ?
            </p>
          </div>
          <div className="phone" aria-label="Notifications d’un soir de semaine">
            {NOTIFICATIONS.map((n) => (
              <div className="notif" key={n.app}>
                <span className="ic" style={{ background: n.background }} aria-label={n.app}>
                  {n.icon}
                </span>
                <div>
                  <div className="h">
                    <span>{n.from}</span>
                    <span>{n.time}</span>
                  </div>
                  <p>{n.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bigstats">
          {STATS.map((s) => (
            <div className="bs" key={s.value}>
              <b className="num">{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <p className="src">
          Source : OpinionWay pour HelloFresh, « La charge mentale de la
          cuisine », février 2026.
        </p>
      </div>
    </section>
  );
}
