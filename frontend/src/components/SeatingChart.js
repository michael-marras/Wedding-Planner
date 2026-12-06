import { useEffect, useRef, useState } from "react";
import { Stage, Layer, Group, Rect, Circle, Text } from "react-konva";

// Sizes: square = side length, circle/guest = radius
const SIZES = { square: 90, circle: 50, guest: 12 };

const PALETTE = [
  { type: "square", label: "Square table" },
  { type: "circle", label: "Round table" },
  { type: "guest", label: "Guest" },
];

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function SeatingItem({ item, selected, onSelect, onMove, onRename }) {
  const size = SIZES[item.type];
  const stroke = selected ? "#2563eb" : "#555";
  const strokeWidth = selected ? 3 : 1.5;
  const isGuest = item.type === "guest";

  return (
    <Group
      x={item.x}
      y={item.y}
      draggable
      onClick={() => onSelect(item.id)}
      onTap={() => onSelect(item.id)}
      onDblClick={() => onRename(item.id)}
      onDblTap={() => onRename(item.id)}
      onDragStart={() => onSelect(item.id)}
      onDragEnd={(e) => onMove(item.id, e.target.x(), e.target.y())}
    >
      {item.type === "square" && (
        <Rect
          x={-size / 2}
          y={-size / 2}
          width={size}
          height={size}
          cornerRadius={6}
          fill="#f5efe6"
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      )}
      {item.type === "circle" && (
        <Circle radius={size} fill="#f5efe6" stroke={stroke} strokeWidth={strokeWidth} />
      )}
      {isGuest && (
        <Circle radius={size} fill="#d98f9a" stroke={stroke} strokeWidth={strokeWidth} />
      )}

      {/* Tables: label centered inside. Guests: name below the dot. */}
      <Text
        text={item.label}
        width={isGuest ? 120 : size * 2}
        x={isGuest ? -60 : -size}
        y={isGuest ? size + 4 : -7}
        align="center"
        fontSize={isGuest ? 12 : 14}
        fill="#333"
        listening={false}
      />
    </Group>
  );
}

export default function SeatingChart({ width = 800, height = 500 }) {
  const stageRef = useRef(null);
  const draggingType = useRef(null);
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const addItem = (type, x, y) =>
    setItems((prev) => {
      const tableCount = prev.filter((i) => i.type !== "guest").length;
      const label = type === "guest" ? "Guest" : `Table ${tableCount + 1}`;
      return [...prev, { id: newId(), type, x, y, label }];
    });

  // Drop a palette item onto the canvas
  const handleDrop = (e) => {
  e.preventDefault();
  console.log("1. drop fired");
  const type = e.dataTransfer.getData("text/plain") || draggingType.current;
  console.log("2. type:", type);
  draggingType.current = null;
  if (!SIZES[type]) return;

  const canvas = stageRef.current.container();
  const rect = canvas.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * width;
  const y = ((e.clientY - rect.top) / rect.height) * height;
  console.log("3. position:", x, y);
  addItem(type, x, y);
};

  const moveItem = (id, x, y) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, x, y } : i)));

  const renameItem = (id) => {
    const item = items.find((i) => i.id === id);
    const label = window.prompt(item.type === "guest" ? "Guest name:" : "Table label:", item.label);
    if (label === null || label.trim() === "") return;
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, label: label.trim() } : i)));
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setItems((prev) => prev.filter((i) => i.id !== selectedId));
    setSelectedId(null);
  };

  // Delete / Backspace removes the selected item
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        setItems((prev) => prev.filter((i) => i.id !== selectedId));
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  // Draw tables first so guest dots sit on top of them
  const ordered = [
    ...items.filter((i) => i.type !== "guest"),
    ...items.filter((i) => i.type === "guest"),
  ];

  return (
    <div className="widget">
      <h2>Seating Arrangement</h2>

      <div
        role="group"
        aria-label="Add seating items"
        style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}
      >
        {PALETTE.map((p) => (
          <button
            key={p.type}
            type="button"
            draggable
            aria-label={`Add ${p.label}`}
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", p.type);
              e.dataTransfer.effectAllowed = "copy";
              draggingType.current = p.type;
            }}
            // Fallback (touch screens, etc.): click to add at the center
            onClick={() => addItem(p.type, width / 2, height / 2)}
            style={{
              padding: "6px 12px",
              border: "1px solid #999",
              borderRadius: p.type === "square" ? 4 : 999,
              background: p.type === "guest" ? "#f6dde1" : "#f5efe6",
              cursor: "grab",
              userSelect: "none",
              font: "inherit",
            }}
          >
            {p.label}
          </button>
        ))}
        <button onClick={deleteSelected} disabled={!selectedId}>
          Delete selected
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
        }}
        onDrop={handleDrop}
        style={{ border: "1px solid #ccc", display: "inline-block", background: "#fff" }}
      >
        <Stage
          ref={stageRef}
          width={width}
          height={height}
          onMouseDown={(e) => e.target === e.target.getStage() && setSelectedId(null)}
          onTouchStart={(e) => e.target === e.target.getStage() && setSelectedId(null)}
        >
          <Layer>
            {ordered.map((item) => (
              <SeatingItem
                key={item.id}
                item={item}
                selected={item.id === selectedId}
                onSelect={setSelectedId}
                onMove={moveItem}
                onRename={renameItem}
              />
            ))}
          </Layer>
        </Stage>
      </div>

      <p style={{ fontSize: 12, color: "#666" }}>
        Drag items onto the floor. Double-click to rename. Select and press Delete to remove.
      </p>
    </div>
  );
}