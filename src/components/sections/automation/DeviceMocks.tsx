// Stylised product scenes drawn in code: a tilted screen with a few pieces popping out of it.
//
// Each scene is laid out on a 36 x 31 grid of `em`, and the stage sets 1em from its own width,
// so a scene scales as one picture at every screen size. Set font sizes on text elements only,
// otherwise the em offsets around them change too.
import { Camera, Check, CupSoda, MousePointer2, Play, RefreshCw, Shirt, ShoppingBag, type LucideIcon } from "lucide-react";
import styles from "./DeviceMocks.module.css";

const HEAD = "'Clash Grotesk', sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const DARK = "#1E1E1E";
const CREAM = "#FFF6E2";
const RED = "#E52727";
const ORANGE = "#FFA840";
const BLUE = "#29A5FF";
const GREEN = "#6EE7A0";

const OUTLINE = `2px solid ${DARK}`;
const LIFT = "0.7em 0.9em 0 rgba(30,30,30,0.18)";

function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full" style={{ containerType: "inline-size" }}>
      <div className="relative mx-auto" style={{ fontSize: "min(2.7778cqw, 14px)", width: "36em", height: "31em" }}>
        {children}
      </div>
    </div>
  );
}

type Box = { x: number; y: number; w?: number; h?: number };

const place = ({ x, y, w, h }: Box): React.CSSProperties => ({
  position: "absolute",
  left: `${x}em`,
  top: `${y}em`,
  width: w ? `${w}em` : undefined,
  height: h ? `${h}em` : undefined,
});

/** The screen: tilted, with a flat offset edge so it reads as a solid slab. */
function Screen({ turn, children, style, ...box }: Box & { turn: number; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{
        ...place(box),
        transform: `perspective(90em) rotateY(${turn}deg) rotateX(5deg)`,
        boxShadow: `${turn > 0 ? 0.9 : -0.9}em 0.9em 0 rgba(30,30,30,0.22)`,
        border: OUTLINE,
        borderRadius: "1.6em",
        background: "#ffffff",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Something that has left the screen. */
function Pop({ rotate = 0, delay = 0, children, ...box }: Box & { rotate?: number; delay?: number; children: React.ReactNode }) {
  return (
    <div className={styles.float} style={{ ...place(box), zIndex: 2, animationDelay: `-${delay}s` }}>
      <div className="w-full h-full" style={{ transform: `rotate(${rotate}deg)` }}>{children}</div>
    </div>
  );
}

/** The gap a popped-out piece left behind. */
function Slot({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={className} style={{ border: "2px dashed rgba(30,30,30,0.25)", borderRadius: "1em", background: "rgba(30,30,30,0.03)", ...style }} />;
}

function Text({ size = 1.15, children, style }: { size?: number; children: React.ReactNode; style?: React.CSSProperties }) {
  return <span style={{ fontSize: `${size}em`, lineHeight: 1.3, ...style }}>{children}</span>;
}

function Product({ Icon, name, price, big = false, lifted = false }: { Icon: LucideIcon; name: string; price: string; big?: boolean; lifted?: boolean }) {
  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full text-center"
      style={{
        background: CREAM,
        borderRadius: "1.2em",
        border: lifted ? OUTLINE : "none",
        boxShadow: lifted ? LIFT : "none",
        padding: "0.5em",
        gap: big ? "1em" : "0.3em",
      }}
    >
      <Icon style={{ width: big ? "6.5em" : "2.4em", height: big ? "6.5em" : "2.4em" }} strokeWidth={1.3} color={DARK} />
      <Text size={big ? 1.2 : 1} style={{ fontWeight: 600, color: DARK }}>{name}</Text>
      <span style={{ background: "#B2D9EC", borderRadius: "999px", padding: "0.2em 0.8em", whiteSpace: "nowrap" }}>
        <Text size={1} style={{ fontWeight: 600, color: DARK }}>{price}</Text>
      </span>
    </div>
  );
}

function Badge({ Icon, color }: { Icon: LucideIcon; color: string }) {
  return (
    <div className="flex items-center justify-center w-full h-full" style={{ borderRadius: "50%", background: color, border: OUTLINE, boxShadow: LIFT }}>
      <Icon style={{ width: "48%", height: "48%" }} strokeWidth={2} color={DARK} />
    </div>
  );
}

function Toast({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center" style={{ gap: "0.8em", background: DARK, color: "#fff", borderRadius: "1.2em", padding: "1em 1.2em", boxShadow: LIFT }}>
      <span className="flex items-center justify-center flex-shrink-0" style={{ width: "2.2em", height: "2.2em", borderRadius: "50%", background: GREEN }}>
        <Check style={{ width: "1.4em", height: "1.4em" }} strokeWidth={3} color={DARK} />
      </span>
      <Text>{children}</Text>
    </div>
  );
}

function Pill({ background, color = "#fff", dot = false, mono = false, children }: { background: string; color?: string; dot?: boolean; mono?: boolean; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center" style={{ gap: "0.6em", background, color, border: OUTLINE, borderRadius: "999px", padding: "0.5em 1.1em", boxShadow: LIFT, whiteSpace: "nowrap" }}>
      {dot && <span style={{ width: "0.8em", height: "0.8em", borderRadius: "50%", background: color }} />}
      <Text style={{ fontWeight: 600, fontFamily: mono ? MONO : undefined }}>{children}</Text>
    </span>
  );
}

function TapRing() {
  return (
    <span className="flex items-center justify-center w-full h-full" style={{ borderRadius: "50%", background: "rgba(255,168,64,0.3)", border: `2px solid ${ORANGE}` }}>
      <span style={{ width: "46%", height: "46%", borderRadius: "50%", background: ORANGE, border: OUTLINE }} />
    </span>
  );
}

export function BrowserMock() {
  return (
    <Stage>
      <Screen x={3} y={2.5} w={30} h={26} turn={-13}>
        <div className="flex items-center" style={{ background: DARK, padding: "1em 1.2em", gap: "0.6em" }}>
          {[RED, ORANGE, BLUE].map((c) => (
            <span key={c} style={{ width: "0.9em", height: "0.9em", borderRadius: "50%", background: c }} />
          ))}
          <span style={{ marginLeft: "0.6em", background: "rgba(255,255,255,0.14)", borderRadius: "0.6em", padding: "0.25em 1em" }}>
            <Text size={1.05} style={{ fontFamily: MONO, color: "#fff" }}>demo.store</Text>
          </span>
        </div>
        <div className="flex items-center" style={{ gap: "1.4em", padding: "1em 1.4em 0", color: DARK }}>
          <Text style={{ fontFamily: HEAD, fontWeight: 600, whiteSpace: "nowrap" }}>ACME STORE</Text>
          {["All", "Shirts", "Stickers"].map((t) => <Text key={t} size={1} style={{ opacity: 0.6 }}>{t}</Text>)}
        </div>
        <div className="flex-1 grid min-h-0" style={{ gridTemplateColumns: "1.5fr 1fr", gridTemplateRows: "1fr 1fr", gap: "0.8em", padding: "1em 1.4em 1.4em" }}>
          <Slot style={{ gridRow: "span 2" }} />
          <Product Icon={ShoppingBag} name="Acme Drawstring Bag" price="$12.00 USD" />
          <Product Icon={CupSoda} name="Acme Cup" price="$15.00 USD" />
        </div>
      </Screen>

      <Pop x={0} y={12} w={16.5} h={17.5} rotate={-7}>
        <Product Icon={Shirt} name="Acme Circles T-Shirt" price="$20.00 USD" big lifted />
      </Pop>
      <Pop x={13} y={23.5} w={5.5} h={5.5} delay={0.4}>
        <MousePointer2 style={{ width: "100%", height: "100%" }} fill={DARK} color="#fff" strokeWidth={1.4} />
      </Pop>
      <Pop x={28.5} y={0} w={6.5} h={6.5} rotate={8} delay={1.6}>
        <Badge Icon={Camera} color={ORANGE} />
      </Pop>
      <Pop x={31} y={12} w={5} h={5} rotate={-10} delay={3}>
        <Badge Icon={RefreshCw} color={BLUE} />
      </Pop>
    </Stage>
  );
}

function Phone({ turn, children }: { turn: number; children: React.ReactNode }) {
  return (
    <Screen x={10} y={0.5} w={16} h={29.5} turn={turn} style={{ borderWidth: "0.7em", borderRadius: "3.2em" }}>
      <div className="flex justify-center flex-shrink-0" style={{ paddingTop: "0.7em" }}>
        <span style={{ width: "5em", height: "0.5em", borderRadius: "999px", background: DARK }} />
      </div>
      <div className="flex-1 flex flex-col min-h-0" style={{ gap: "0.8em", padding: "1em" }}>{children}</div>
    </Screen>
  );
}

export function MobileWebMock() {
  return (
    <Stage>
      <Phone turn={14}>
        <span className="text-center" style={{ background: "rgba(30,30,30,0.07)", borderRadius: "0.8em", padding: "0.4em 0" }}>
          <Text size={1} style={{ fontFamily: MONO, color: DARK }}>m.demo.store</Text>
        </span>
        <Slot style={{ height: "12em" }} />
        <Slot style={{ height: "7em" }} />
      </Phone>

      <Pop x={20} y={6.5} w={15} h={15.5} rotate={8}>
        <Product Icon={Shirt} name="Acme Circles T-Shirt" price="$20.00 USD" big lifted />
      </Pop>
      <Pop x={1} y={8} w={13} h={10.5} rotate={-9} delay={2}>
        <Product Icon={ShoppingBag} name="Acme Drawstring Bag" price="$12.00 USD" lifted />
      </Pop>
      <Pop x={31.5} y={19.5} w={4.5} h={4.5} delay={1}>
        <TapRing />
      </Pop>
      <Pop x={14} y={23.5} w={21} rotate={-4} delay={3.2}>
        <Toast>Same flow · mobile viewport</Toast>
      </Pop>
    </Stage>
  );
}

export function NativeAppMock() {
  return (
    <Stage>
      <Phone turn={-14}>
        <Text style={{ fontFamily: HEAD, fontWeight: 600, color: DARK }}>ACME STORE</Text>
        {["All", "Relevance"].map((f) => (
          <span key={f} style={{ border: "1px solid rgba(30,30,30,0.18)", borderRadius: "0.8em", padding: "0.4em 0.9em" }}>
            <Text size={1} style={{ color: DARK }}>{f}</Text>
          </span>
        ))}
        <Slot className="flex-1" />
      </Phone>

      <Pop x={19} y={11} w={15.5} h={14.5} rotate={7}>
        <Product Icon={ShoppingBag} name="Acme Sticker" price="$4.00 USD" big lifted />
      </Pop>
      <Pop x={28.5} y={14} w={5.5} h={5.5} delay={1}>
        <TapRing />
      </Pop>
      <Pop x={1} y={2} rotate={-10} delay={2.2}>
        <Pill background={RED} dot>REC 02:13</Pill>
      </Pop>
      <Pop x={15} y={24.5} w={20.5} rotate={-3} delay={3.4}>
        <Toast>Tapped a product · found by role</Toast>
      </Pop>
    </Stage>
  );
}

const API_LINES: React.ReactNode[] = [
  <><b style={{ color: ORANGE }}>POST</b> /auth/login</>,
  <span key="c1" style={{ color: "rgba(255,255,255,0.55)" }}># token → carried to next request</span>,
  <><b style={{ color: ORANGE }}>POST</b> /orders <span style={{ color: GREEN }}>200</span></>,
  null, // order_id has popped out
  <><b style={{ color: BLUE }}>GET</b> /orders/{"{"}<span style={{ color: "#FF8A8A" }}>order_id</span>{"}"} <span style={{ color: GREEN }}>200</span></>,
  <>{"  "}<span style={{ color: BLUE }}>status</span> == 200</>,
  <span key="c2" style={{ color: "rgba(255,255,255,0.55)" }}># RestAssured code generated</span>,
];

export function ApiMock() {
  return (
    <Stage>
      <Screen x={2} y={2.5} w={31} h={26} turn={13} style={{ background: DARK }}>
        <div className="flex" style={{ gap: "0.8em", padding: "1.4em 1.6em 0" }}>
          {["Chain", "Auth", "Tests"].map((tab, i) => (
            <span key={tab} style={{ background: i === 0 ? "rgba(255,255,255,0.16)" : "transparent", borderRadius: "0.8em", padding: "0.3em 1em" }}>
              <Text style={{ fontFamily: HEAD, fontWeight: 600, color: "#fff" }}>{tab}</Text>
            </span>
          ))}
        </div>
        <div style={{ padding: "1.4em 1.8em", color: "#fff" }}>
          {API_LINES.map((line, i) => (
            <div key={i} className="flex items-center" style={{ height: line === null ? "4.4em" : "2.4em", whiteSpace: "pre" }}>
              {line === null
                ? <Slot style={{ width: "18em", height: "2em", marginLeft: "1.6em", borderColor: "rgba(255,255,255,0.35)" }} />
                : <Text style={{ fontFamily: MONO }}>{line}</Text>}
            </div>
          ))}
        </div>
      </Screen>

      <Pop x={15} y={16} rotate={-5}>
        <Pill background={CREAM} color={DARK} mono>order_id = &quot;ord_92f&quot;</Pill>
      </Pop>
      <Pop x={27.5} y={0.5} w={7.5} h={7.5} rotate={9} delay={1.5}>
        <div className="flex items-center justify-center w-full h-full" style={{ borderRadius: "50%", background: GREEN, border: OUTLINE, boxShadow: LIFT }}>
          <Text size={2} style={{ fontFamily: HEAD, fontWeight: 600, color: DARK }}>201</Text>
        </div>
      </Pop>
      <Pop x={0.5} y={27.4} rotate={4} delay={3}>
        <Pill background={BLUE} color={DARK} mono>latency &lt; 800ms</Pill>
      </Pop>
    </Stage>
  );
}

export function TvMock() {
  return (
    <Stage>
      <Screen x={3} y={2.5} w={30} h={19.5} turn={-11} style={{ borderWidth: "0.7em", borderRadius: "1.6em" }}>
        <div className="flex-1 flex flex-col min-h-0" style={{ gap: "1em", padding: "1.2em 1.4em" }}>
          {/* app menu, no labels */}
          <div className="flex" style={{ gap: "0.8em" }}>
            {["5em", "3.5em", "3.5em"].map((width, i) => (
              <span key={i} style={{ width, height: "0.8em", borderRadius: "999px", background: i === 0 ? DARK : "rgba(30,30,30,0.14)" }} />
            ))}
          </div>
          <Slot className="flex-1" />
          {/* the first title holds the remote's focus */}
          <div className="grid grid-cols-3" style={{ gap: "1em", height: "5.2em" }}>
            {["#FFD9A8", "#B2D9EC", "#DCDCDC"].map((background, i) => (
              <span
                key={background}
                className="flex items-center justify-center"
                style={{ background, borderRadius: "0.8em", border: i === 0 ? `0.3em solid ${ORANGE}` : "none", outline: i === 0 ? OUTLINE : "none" }}
              >
                <Play style={{ width: "1.6em", height: "1.6em" }} fill={DARK} color={DARK} />
              </span>
            ))}
          </div>
        </div>
      </Screen>
      <span style={{ ...place({ x: 16.5, y: 22, w: 3, h: 2.4 }), background: DARK }} />
      <span style={{ ...place({ x: 12, y: 24.2, w: 12, h: 0.8 }), background: DARK, borderRadius: "999px" }} />

      {/* now playing */}
      <Pop x={13} y={0.5} w={21} h={13} rotate={5}>
        <div className="flex flex-col justify-between w-full h-full" style={{ background: CREAM, border: OUTLINE, borderRadius: "1.4em", boxShadow: LIFT, padding: "1.4em" }}>
          <span className="flex items-center justify-center" style={{ width: "5em", height: "5em", borderRadius: "50%", background: RED, border: OUTLINE }}>
            <Play style={{ width: "2.2em", height: "2.2em", marginLeft: "0.3em" }} fill="#fff" color="#fff" />
          </span>
          <div className="flex flex-col" style={{ color: DARK }}>
            <Text size={1.9} style={{ fontFamily: HEAD, fontWeight: 600 }}>Big Buck Bunny</Text>
            <Text size={1} style={{ opacity: 0.8 }}>Open Movie · S1:E1 · CC BY 3.0</Text>
            <div style={{ height: "0.6em", borderRadius: "999px", background: "rgba(30,30,30,0.14)", marginTop: "0.9em" }}>
              <div style={{ width: "45%", height: "100%", borderRadius: "999px", background: RED }} />
            </div>
          </div>
        </div>
      </Pop>
      <Pop x={1} y={0.8} rotate={-9} delay={1.4}>
        <Pill background={RED} dot>LIVE</Pill>
      </Pop>
      <Pop x={0.5} y={26} w={22} rotate={-3} delay={3}>
        <Toast>Focus asserted · playback verified · 180ms</Toast>
      </Pop>
    </Stage>
  );
}
