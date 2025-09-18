import React from "react";
import Card from "./Card";
import { FlexGrid } from "../style/StyledComponents";


export default function CardsContainer({
    cards,
    layout,
    cardStyle,
    selectedColor,
    bgColor,
    fontColor,
    flexDirection,
    justifyContent,
    alignItems,
    gridColumns,
}) {
    return (
        <FlexGrid
            layout={layout}
            flexDirection={flexDirection}
            justifyContent={justifyContent}
            alignItems={alignItems}
            gridColumns={gridColumns}
        >
            {cards.map((card) => (
                <Card
                    key={card.id}
                    title={card.title}
                    content={card.content}
                    cardStyle={cardStyle}
                    selectedColor={selectedColor}
                    bgColor={bgColor}
                    fontColor={fontColor}
                />
            ))}
        </FlexGrid>
    );
}