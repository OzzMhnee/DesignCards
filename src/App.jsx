import { useState } from "react";
import './App.css'
import Sidebar from './assets/components/sidebar/Sidebar'
import CardsContainer from './assets/components/Cards/CardsContainer'
import cardsData from "./assets/data/cards.json";


function App() {
  const [selectedColor, setSelectedColor] = useState("#ececec");
  const [bgColor, setBgColor] = useState("#cccccc");
  const [fontColor, setFontColor] = useState("#232946");
  const [layout] = useState("grid");
  const [flexDirection] = useState("row");
  const [justifyContent] = useState("flex-start");
  const [alignItems] = useState("stretch");
  const [gridColumns] = useState(3);
  const [cardStyle, setCardStyle] = useState({
    radius: "16px",
    padding: "16px",
    margin: "16px",
    alpha: 1,
  });
  
  const [cards] = useState(cardsData);
  
  return (
    <div style={{         
      display: "flex",
      minHeight: "100vh",
      background: bgColor
    }}>
      <Sidebar
        selectedColor={selectedColor}
        onColorChange={setSelectedColor}
        bgColor={bgColor}
        onBgColorChange={setBgColor}
        fontColor={fontColor}
        onFontColorChange={setFontColor}
        cardStyle={cardStyle}
        onCardStyleChange={setCardStyle}
        />
      <CardsContainer
        cards={cards}
        layout={layout}
        cardStyle={cardStyle}
        selectedColor={selectedColor}
        bgColor={bgColor}
        fontColor={fontColor}
        flexDirection={flexDirection}
        justifyContent={justifyContent}
        alignItems={alignItems}
        gridColumns={gridColumns}
        />
    </div>
  )
}

export default App
// flexDirection={flexDirection}
// onFlexDirectionChange={setFlexDirection}
// justifyContent={justifyContent}
// onJustifyContentChange={setJustifyContent}
// alignItems={alignItems}
// onAlignItemsChange={setAlignItems}
// onGridColumnsChange={setGridColumns}
// gridColumns={gridColumns}
// layout={layout}
// onLayoutChange={setLayout}


// , setFlexDirection
// , setJustifyContent
// , setAlignItems
// , setGridColumns
// , setLayout