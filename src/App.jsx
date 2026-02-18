import ColorItem from "./assets/ColorItem";
import "./App.css";

let colors = ["red", "green", "blue", "orange", "purple"];

export default function MyColors() {
  return (
    <ul>
      {colors.map((color) => (
        <ColorItem key={color} colorName={color} />
      ))}
    </ul>
  );
}
