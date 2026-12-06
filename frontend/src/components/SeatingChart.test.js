import { fireEvent, render, screen, within } from "@testing-library/react";
import SeatingChart from "./SeatingChart";

jest.mock("react-konva", () => {
  const React = require("react");
  const Stage = React.forwardRef(({ children }, ref) => {
    React.useImperativeHandle(ref, () => ({
      container: () => ({
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 500 }),
      }),
    }));
    return <div data-testid="stage">{children}</div>;
  });

  return {
    Stage,
    Layer: ({ children }) => children,
    Group: ({ children, x, y, onClick, onDblClick }) => (
      <div
        data-testid="seating-item"
        data-x={x}
        data-y={y}
        onClick={onClick}
        onDoubleClick={onDblClick}
      >
        {children}
      </div>
    ),
    Rect: () => null,
    Circle: () => null,
    Text: ({ text }) => <span>{text}</span>,
  };
});

describe("SeatingChart", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("adds draggable tables and guests with default labels", () => {
    render(<SeatingChart />);

    fireEvent.click(screen.getByRole("button", { name: "Add Square table" }));
    fireEvent.click(screen.getByRole("button", { name: "Add Round table" }));
    fireEvent.click(screen.getByRole("button", { name: "Add Guest" }));

    expect(screen.getByText("Table 1")).toBeInTheDocument();
    expect(screen.getByText("Table 2")).toBeInTheDocument();
    expect(within(screen.getByTestId("stage")).getByText("Guest")).toBeInTheDocument();
  });

  test("places a dragged item at the drop position", () => {
    render(<SeatingChart />);
    dropPaletteItem("circle", 160, 125);

    const item = screen.getByTestId("seating-item");
    expect(item).toHaveAttribute("data-x", "160");
    expect(item).toHaveAttribute("data-y", "125");
    expect(within(item).getByText("Table 1")).toBeInTheDocument();
  });

  test("keeps a table inside the floor when dropped on its border", () => {
    render(<SeatingChart />);
    dropPaletteItem("circle", 800, 500);

    const item = screen.getByTestId("seating-item");
    expect(item).toHaveAttribute("data-x", "750");
    expect(item).toHaveAttribute("data-y", "450");
    expect(within(item).getByText("Table 1")).toBeInTheDocument();
  });

  test("renames a guest dot to the guest's name", () => {
    jest.spyOn(window, "prompt").mockReturnValue("Avery Smith");
    render(<SeatingChart />);

    fireEvent.click(screen.getByRole("button", { name: "Add Guest" }));
    fireEvent.doubleClick(screen.getByTestId("seating-item"));

    expect(window.prompt).toHaveBeenCalledWith("Guest name:", "Guest");
    const stage = within(screen.getByTestId("stage"));
    expect(stage.getByText("Avery Smith")).toBeInTheDocument();
    expect(stage.queryByText("Guest")).not.toBeInTheDocument();
  });
});

function dropPaletteItem(type, x, y) {
  const label = type === "circle" ? "Round table" : type === "square" ? "Square table" : "Guest";
  const dataTransfer = {
    setData: jest.fn(),
    getData: jest.fn().mockReturnValue(type),
  };

  fireEvent.dragStart(screen.getByRole("button", { name: `Add ${label}` }), { dataTransfer });
  const dropEvent = new Event("drop", { bubbles: true });
  Object.defineProperties(dropEvent, {
    dataTransfer: { value: dataTransfer },
    clientX: { value: x },
    clientY: { value: y },
  });
  fireEvent(screen.getByTestId("stage"), dropEvent);
}
