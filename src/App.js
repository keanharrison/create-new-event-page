import { useState } from "react";

const BLUE = "#007aff";
const GRAY_TEXT = "#888888";
const LIGHT_BORDER = "#e5e5ea";
const DARK_TEXT = "#1c1c1e";
const RED = "#ff3b30";

// ─── SHARED COMPONENTS ────────────────────────────────────────

function StatusBar() {
  return (
    <div style={{ height: 48, background: "white", display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 20px 8px", fontSize: 14, fontWeight: 600, flexShrink: 0 }}>
      <span>9:41</span><span style={{ fontSize: 12 }}>●●● WiFi 🔋</span>
    </div>
  );
}

function TabBar({ active, onNavigate }) {
  const tabs = [["🏠","Home"],["🔍","Search"],["➕","New Event"],["📍","Near Me"],["👤","Profile"]];
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 83, background: "white", borderTop: `1px solid ${LIGHT_BORDER}`, display: "flex", alignItems: "flex-start", paddingTop: 8 }}>
      {tabs.map(([icon, label], i) => (
        <button key={label} onClick={() => { if (i === 0) onNavigate("home"); if (i === 2) onNavigate("new event"); }} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, background: "none", border: "none", cursor: "pointer" }}>
          <span style={{ fontSize: 22 }}>{icon}</span>
          <span style={{ fontSize: 10, color: active === label.toLowerCase() ? BLUE : GRAY_TEXT, fontWeight: active === label.toLowerCase() ? 600 : 400 }}>{label}</span>
        </button>
      ))}
    </div>
  );
}

function PlusButton({ onPress }) {
  return (
    <button onClick={onPress} style={{ width: 32, height: 32, borderRadius: 16, background: "#4a5568", border: "none", color: "white", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>+</button>
  );
}

function FieldRow({ label, value, onAdd, error }) {
  return (
    <div style={{ padding: "12px 16px", borderBottom: `1px solid ${error ? RED : LIGHT_BORDER}` }}>
      <p style={{ fontSize: 12, color: error ? RED : GRAY_TEXT, margin: "0 0 6px 0" }}>{label}{error ? " — required" : ""}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <PlusButton onPress={onAdd} />
        <span style={{ fontSize: 14, color: value ? DARK_TEXT : "#bbbbbb" }}>{value || "Add"}</span>
      </div>
    </div>
  );
}

function DateRow({ label, value, onPress }) {
  return (
    <button onClick={onPress} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "none", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, width: "100%", cursor: "pointer" }}>
      <span style={{ fontSize: 14, color: DARK_TEXT }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 14, color: GRAY_TEXT }}>{value}</span>
        <span style={{ color: GRAY_TEXT }}>›</span>
      </div>
    </button>
  );
}

// ─── OVERLAYS ─────────────────────────────────────────────────

function SheetOverlay({ title, onClose, children }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "flex-end", zIndex: 100 }}>
      <div style={{ background: "white", width: "100%", borderRadius: "16px 16px 0 0", padding: "20px 16px 32px" }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: LIGHT_BORDER, margin: "0 auto 16px" }} />
        <p style={{ fontSize: 16, fontWeight: 600, textAlign: "center", margin: "0 0 16px 0", color: DARK_TEXT }}>{title}</p>
        {children}
      </div>
    </div>
  );
}

function TextInputOverlay({ title, placeholder, onClose, onDone, maxChars }) {
  const [val, setVal] = useState("");
  return (
    <SheetOverlay title={title} onClose={onClose}>
      <div style={{ position: "relative" }}>
        <input autoFocus value={val} onChange={e => setVal(maxChars ? e.target.value.slice(0, maxChars) : e.target.value)} placeholder={placeholder}
          style={{ width: "100%", height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, padding: "0 12px", fontSize: 14, boxSizing: "border-box", outline: "none" }} />
        {maxChars && <span style={{ position: "absolute", right: 10, bottom: -18, fontSize: 11, color: GRAY_TEXT }}>{val.length}/{maxChars}</span>}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: maxChars ? 28 : 16 }}>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, background: "white", fontSize: 14, color: GRAY_TEXT, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => { onDone(val); onClose(); }} style={{ flex: 1, height: 44, borderRadius: 10, border: "none", background: BLUE, fontSize: 14, color: "white", cursor: "pointer", fontWeight: 600 }}>Done</button>
      </div>
    </SheetOverlay>
  );
}

function TagsOverlay({ onClose, selected, onToggle }) {
  const tags = ["Social", "Academic", "Sports", "Arts", "Food", "Tech", "Music", "Health", "Career", "Wellness"];
  return (
    <SheetOverlay title="Add Interest Tags" onClose={onClose}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {tags.map(tag => (
          <button key={tag} onClick={() => onToggle(tag)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 13, cursor: "pointer", border: `1px solid ${selected.includes(tag) ? BLUE : LIGHT_BORDER}`, background: selected.includes(tag) ? "#e8f0fe" : "white", color: selected.includes(tag) ? BLUE : DARK_TEXT }}>{tag}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, background: "white", fontSize: 14, color: GRAY_TEXT, cursor: "pointer" }}>Cancel</button>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: "none", background: BLUE, fontSize: 14, color: "white", cursor: "pointer", fontWeight: 600 }}>Done</button>
      </div>
    </SheetOverlay>
  );
}

function CategoryOverlay({ onClose, selected, onSelect }) {
  const cats = ["Party 🎉", "Study 📚", "Sports ⚽", "Food 🍕", "Music 🎵", "Networking 🤝", "Arts 🎨", "Gaming 🎮", "Outdoors 🏕️", "Other"];
  return (
    <SheetOverlay title="Event Category" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {cats.map(cat => (
          <button key={cat} onClick={() => { onSelect(cat); onClose(); }} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 4px", background: "none", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, cursor: "pointer" }}>
            <span style={{ fontSize: 14, color: DARK_TEXT }}>{cat}</span>
            {selected === cat && <span style={{ color: BLUE, fontSize: 18 }}>✓</span>}
          </button>
        ))}
      </div>
    </SheetOverlay>
  );
}

function DateTimeOverlay({ onClose, setStart, setEnd }) {
  return (
    <SheetOverlay title="Select Date & Time" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 4px 0" }}>Start</p>
          <input type="datetime-local" defaultValue="2026-04-08T18:00" onChange={e => setStart(new Date(e.target.value).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}
            style={{ width: "100%", height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, padding: "0 12px", fontSize: 14, boxSizing: "border-box" }} />
        </div>
        <div>
          <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 4px 0" }}>End</p>
          <input type="datetime-local" defaultValue="2026-04-08T19:00" onChange={e => setEnd(new Date(e.target.value).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}
            style={{ width: "100%", height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, padding: "0 12px", fontSize: 14, boxSizing: "border-box" }} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, background: "white", fontSize: 14, color: GRAY_TEXT, cursor: "pointer" }}>Cancel</button>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: "none", background: BLUE, fontSize: 14, color: "white", cursor: "pointer", fontWeight: 600 }}>Done</button>
      </div>
    </SheetOverlay>
  );
}

function CoHostsOverlay({ onClose, selected, onToggle }) {
  const people = ["Alex Johnson", "Jordan Lee", "Riley Smith", "Sam Torres", "Taylor Kim", "Morgan Davis"];
  return (
    <SheetOverlay title="Invite Co-Hosts" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {people.map(p => (
          <button key={p} onClick={() => onToggle(p)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", background: "none", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, cursor: "pointer" }}>
            <div style={{ width: 36, height: 36, borderRadius: 18, background: selected.includes(p) ? BLUE : "#8896ab", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, fontWeight: 600 }}>{p[0]}</div>
            <span style={{ fontSize: 14, color: DARK_TEXT }}>{p}</span>
            {selected.includes(p) && <span style={{ marginLeft: "auto", color: BLUE, fontSize: 18 }}>✓</span>}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: `1px solid ${LIGHT_BORDER}`, background: "white", fontSize: 14, color: GRAY_TEXT, cursor: "pointer" }}>Cancel</button>
        <button onClick={onClose} style={{ flex: 1, height: 44, borderRadius: 10, border: "none", background: BLUE, fontSize: 14, color: "white", cursor: "pointer", fontWeight: 600 }}>Done</button>
      </div>
    </SheetOverlay>
  );
}

function CapacityOverlay({ onClose, value, onChange }) {
  const options = ["10", "25", "50", "100", "200", "Unlimited"];
  return (
    <SheetOverlay title="Max Capacity" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {options.map(opt => (
          <button key={opt} onClick={() => { onChange(opt); onClose(); }} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 4px", background: "none", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, cursor: "pointer" }}>
            <span style={{ fontSize: 14, color: DARK_TEXT }}>{opt} {opt !== "Unlimited" ? "people" : ""}</span>
            {value === opt && <span style={{ color: BLUE, fontSize: 18 }}>✓</span>}
          </button>
        ))}
      </div>
    </SheetOverlay>
  );
}

function PostConfirmation({ event, onHome }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
      <div style={{ background: "white", borderRadius: 20, padding: "28px 24px", width: 320 }}>
        <div style={{ width: 56, height: 56, borderRadius: 28, background: BLUE, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: "white" }}>✓</div>
        <p style={{ fontSize: 18, fontWeight: 700, color: DARK_TEXT, margin: "0 0 4px 0", textAlign: "center" }}>Event Posted!</p>
        <p style={{ fontSize: 13, color: GRAY_TEXT, margin: "0 0 20px 0", textAlign: "center" }}>Your event is now live.</p>
        <div style={{ background: "#f2f2f7", borderRadius: 12, padding: "12px 14px", marginBottom: 20 }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: DARK_TEXT, margin: "0 0 4px 0" }}>{event.name || "Untitled Event"}</p>
          {event.location && <p style={{ fontSize: 13, color: GRAY_TEXT, margin: "0 0 2px 0" }}>📍 {event.location}</p>}
          <p style={{ fontSize: 13, color: GRAY_TEXT, margin: 0 }}>🕕 {event.start}</p>
        </div>
        <button onClick={onHome} style={{ width: "100%", height: 44, borderRadius: 12, background: BLUE, border: "none", color: "white", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Back to Home</button>
      </div>
    </div>
  );
}

// ─── HOME SCREEN ──────────────────────────────────────────────

function HomeScreen({ onNavigate }) {
  const events = [
    { name: "Study Group — Rice Hall", location: "Rice Hall 032", date: "Apr 10, 2026", time: "12:30 PM", category: "Study 📚" },
    { name: "Spring Cookout", location: "Nameless Field", date: "Apr 11, 2026", time: "4:00 PM", category: "Food 🍕" },
    { name: "Hackathon Kickoff", location: "Thornton Hall A120", date: "Apr 12, 2026", time: "6:00 PM", category: "Tech 💻" },
  ];
  return (
    <div style={{ width: 402, height: 874, background: "#f2f2f7", fontFamily: "-apple-system, SF Pro, sans-serif", position: "relative", overflow: "hidden", borderRadius: 40, border: "1px solid #e0e0e0" }}>
      <StatusBar />
      <div style={{ background: "white", padding: "16px 16px 12px", borderBottom: `1px solid ${LIGHT_BORDER}` }}>
        <p style={{ fontSize: 12, color: GRAY_TEXT, margin: 0 }}>Wednesday, April 8</p>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: DARK_TEXT, margin: "4px 0 0" }}>Hello, Jiten! 👋</h1>
        <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
          {["For You", "RSVPs"].map((tab, i) => (
            <button key={tab} style={{ background: "none", border: "none", fontSize: 14, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? DARK_TEXT : GRAY_TEXT, cursor: "pointer", paddingBottom: 6, borderBottom: i === 0 ? `2px solid ${DARK_TEXT}` : "2px solid transparent" }}>{tab}</button>
          ))}
        </div>
      </div>
      <div style={{ overflowY: "auto", height: 640, padding: "12px 0" }}>
        {events.map((e, i) => (
          <div key={i} style={{ background: "white", marginBottom: 8, padding: "14px 16px", borderTop: `1px solid ${LIGHT_BORDER}`, borderBottom: `1px solid ${LIGHT_BORDER}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: DARK_TEXT, margin: "0 0 2px" }}>{e.name}</p>
                <p style={{ fontSize: 13, color: GRAY_TEXT, margin: "0 0 6px" }}>📍 {e.location}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, background: "#e8f0fe", color: BLUE, padding: "2px 8px", borderRadius: 10, fontWeight: 500 }}>{e.date}</span>
                  <span style={{ fontSize: 11, background: "#e8f0fe", color: BLUE, padding: "2px 8px", borderRadius: 10, fontWeight: 500 }}>{e.time}</span>
                  <span style={{ fontSize: 11, background: "#f2f2f7", color: GRAY_TEXT, padding: "2px 8px", borderRadius: 10 }}>{e.category}</span>
                </div>
              </div>
              <div style={{ width: 48, height: 48, borderRadius: 10, background: "#e5e5ea", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginLeft: 12 }}>📅</div>
            </div>
          </div>
        ))}
      </div>
      <TabBar active="home" onNavigate={onNavigate} />
    </div>
  );
}

// ─── CREATE EVENT SCREEN ──────────────────────────────────────

function CreateEventScreen({ onNavigate }) {
  const [overlay, setOverlay] = useState(null);
  const [errors, setErrors] = useState({});
  const [eventName, setEventName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [tags, setTags] = useState([]);
  const [category, setCategory] = useState("");
  const [coHosts, setCoHosts] = useState([]);
  const [capacity, setCapacity] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [start, setStart] = useState("Wed, Apr 8 @ 6:00 PM");
  const [end, setEnd] = useState("Wed, Apr 8 @ 7:00 PM");
  const [photo, setPhoto] = useState(null);

  const toggleTag = tag => setTags(t => t.includes(tag) ? t.filter(x => x !== tag) : [...t, tag]);
  const toggleCoHost = name => setCoHosts(c => c.includes(name) ? c.filter(x => x !== name) : [...c, name]);

  const handlePost = () => {
    const newErrors = {};
    if (!eventName) newErrors.name = true;
    if (!location) newErrors.location = true;
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setOverlay("post");
  };

  return (
    <div style={{ width: 402, height: 874, background: "white", fontFamily: "-apple-system, SF Pro, sans-serif", position: "relative", overflow: "hidden", borderRadius: 40, border: "1px solid #e0e0e0" }}>
      <StatusBar />

      {/* Nav Bar */}
      <div style={{ height: 52, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", borderBottom: `1px solid ${LIGHT_BORDER}`, flexShrink: 0 }}>
        <button onClick={() => onNavigate("home")} style={{ background: "none", border: "none", color: BLUE, fontSize: 15, cursor: "pointer" }}>Cancel</button>
        <span style={{ fontSize: 16, fontWeight: 600, color: DARK_TEXT }}>{eventName || "Create Event"}</span>
        <button onClick={handlePost} style={{ background: "none", border: "none", color: BLUE, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Post</button>
      </div>

      {/* Scrollable content */}
      <div style={{ overflowY: "auto", height: 691 }}>

        {/* Photo upload */}
        <button onClick={() => setPhoto("uploaded")} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: 140, background: photo ? "#e8f0fe" : "#f2f2f7", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, cursor: "pointer", flexDirection: "column", gap: 8 }}>
          {photo ? (
            <>
              <span style={{ fontSize: 32 }}>🖼️</span>
              <span style={{ fontSize: 13, color: BLUE }}>Photo added — tap to change</span>
            </>
          ) : (
            <>
              <span style={{ fontSize: 32 }}>📷</span>
              <span style={{ fontSize: 13, color: GRAY_TEXT }}>Add Event Photo</span>
            </>
          )}
        </button>

        <FieldRow label="Event name" value={eventName} onAdd={() => setOverlay("name")} error={errors.name} />
        <FieldRow label="Description" value={description} onAdd={() => setOverlay("desc")} />
        <FieldRow label="Interest Tags" value={tags.length ? tags.join(", ") : ""} onAdd={() => setOverlay("tags")} />
        <FieldRow label="Location" value={location} onAdd={() => setOverlay("location")} error={errors.location} />

        {/* Category */}
        <button onClick={() => setOverlay("category")} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "none", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, width: "100%", cursor: "pointer" }}>
          <div>
            <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 2px 0", textAlign: "left" }}>Category</p>
            <span style={{ fontSize: 14, color: category ? DARK_TEXT : "#bbbbbb" }}>{category || "Select a category"}</span>
          </div>
          <span style={{ color: GRAY_TEXT }}>›</span>
        </button>

        {/* Date/Time */}
        <div style={{ padding: "12px 16px 0", borderBottom: `1px solid ${LIGHT_BORDER}` }}>
          <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 4px 0" }}>Date/Time</p>
        </div>
        <DateRow label="Start" value={start} onPress={() => setOverlay("datetime")} />
        <DateRow label="End" value={end} onPress={() => setOverlay("datetime")} />

        {/* Co-Hosts */}
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${LIGHT_BORDER}` }}>
          <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 10px 0" }}>Invite Co-Hosts</p>
          <div style={{ display: "flex", gap: 12 }}>
            {coHosts.length > 0 ? coHosts.map(name => (
              <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: 36, height: 36, borderRadius: 18, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, fontWeight: 600 }}>{name[0]}</div>
                <span style={{ fontSize: 10, color: DARK_TEXT }}>{name.split(" ")[0]}</span>
              </div>
            )) : null}
            <button onClick={() => setOverlay("cohosts")} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer" }}>
              <div style={{ width: 36, height: 36, borderRadius: 18, background: "#e5e5ea", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: GRAY_TEXT }}>+</div>
              <span style={{ fontSize: 10, color: GRAY_TEXT }}>Add</span>
            </button>
          </div>
        </div>

        {/* Capacity */}
        <button onClick={() => setOverlay("capacity")} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "none", border: "none", borderBottom: `1px solid ${LIGHT_BORDER}`, width: "100%", cursor: "pointer" }}>
          <div>
            <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 2px 0", textAlign: "left" }}>Max Capacity</p>
            <span style={{ fontSize: 14, color: capacity ? DARK_TEXT : "#bbbbbb" }}>{capacity ? `${capacity}${capacity !== "Unlimited" ? " people" : ""}` : "Set a limit"}</span>
          </div>
          <span style={{ color: GRAY_TEXT }}>›</span>
        </button>

        {/* Public / Private */}
        <div style={{ padding: "12px 16px" }}>
          <p style={{ fontSize: 12, color: GRAY_TEXT, margin: "0 0 10px 0" }}>Visibility</p>
          <div style={{ display: "flex", gap: 8 }}>
            {[["Public 🌍", true], ["Private 🔒", false]].map(([label, val]) => (
              <button key={label} onClick={() => setIsPublic(val)} style={{ flex: 1, height: 40, borderRadius: 10, fontSize: 13, cursor: "pointer", background: isPublic === val ? BLUE : "white", color: isPublic === val ? "white" : GRAY_TEXT, border: `1px solid ${isPublic === val ? BLUE : LIGHT_BORDER}`, fontWeight: isPublic === val ? 600 : 400 }}>{label}</button>
            ))}
          </div>
          <p style={{ fontSize: 11, color: GRAY_TEXT, marginTop: 6 }}>{isPublic ? "Anyone can discover and join this event." : "Only invited guests can see this event."}</p>
        </div>

        {/* Validation hint */}
        {Object.keys(errors).length > 0 && (
          <div style={{ margin: "0 16px 16px", padding: "10px 14px", background: "#fff2f2", borderRadius: 10, border: `1px solid ${RED}` }}>
            <p style={{ fontSize: 13, color: RED, margin: 0 }}>Please fill in the required fields marked above.</p>
          </div>
        )}
      </div>

      <TabBar active="new event" onNavigate={onNavigate} />

      {/* Overlays */}
      {overlay === "name" && <TextInputOverlay title="Add Event Name" placeholder="e.g. Study Group, Spring Cookout..." onClose={() => setOverlay(null)} onDone={v => { setEventName(v); setErrors(e => ({ ...e, name: false })); }} maxChars={60} />}
      {overlay === "desc" && <TextInputOverlay title="Add Description" placeholder="What's this event about?" onClose={() => setOverlay(null)} onDone={setDescription} maxChars={200} />}
      {overlay === "location" && <TextInputOverlay title="Add Location" placeholder="e.g. Rice Hall 032" onClose={() => setOverlay(null)} onDone={v => { setLocation(v); setErrors(e => ({ ...e, location: false })); }} />}
      {overlay === "tags" && <TagsOverlay onClose={() => setOverlay(null)} selected={tags} onToggle={toggleTag} />}
      {overlay === "category" && <CategoryOverlay onClose={() => setOverlay(null)} selected={category} onSelect={setCategory} />}
      {overlay === "datetime" && <DateTimeOverlay onClose={() => setOverlay(null)} setStart={setStart} setEnd={setEnd} />}
      {overlay === "cohosts" && <CoHostsOverlay onClose={() => setOverlay(null)} selected={coHosts} onToggle={toggleCoHost} />}
      {overlay === "capacity" && <CapacityOverlay onClose={() => setOverlay(null)} value={capacity} onChange={setCapacity} />}
      {overlay === "post" && <PostConfirmation event={{ name: eventName, location, start }} onHome={() => { setOverlay(null); onNavigate("home"); }} />}
    </div>
  );
}

// ─── APP ROUTER ───────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("home");
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#1c1c1e" }}>
      {screen === "home" && <HomeScreen onNavigate={setScreen} />}
      {screen === "new event" && <CreateEventScreen onNavigate={setScreen} />}
    </div>
  );
}