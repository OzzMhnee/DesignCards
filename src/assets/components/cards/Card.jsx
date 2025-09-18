import React from "react";
import { StyledCard } from "../style/StyledComponents";

// Utilitaire pour convertir hex + alpha en rgba
function hexToRgba(hex, alpha = 1) {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = "0x" + hex[1] + hex[1];
        g = "0x" + hex[2] + hex[2];
        b = "0x" + hex[3] + hex[3];
    } else if (hex.length === 7) {
        r = "0x" + hex[1] + hex[2];
        g = "0x" + hex[3] + hex[4];
        b = "0x" + hex[5] + hex[6];
    }
    return `rgba(${+r},${+g},${+b},${alpha})`;
    }

    export default function Card({
    title,
    content,
    cardStyle,
    selectedColor,
    fontColor,
    }) {
    
    const background = hexToRgba(selectedColor, cardStyle.alpha ?? 1);

    return (
        <StyledCard
        bgColor={background}
        color={fontColor}
        radius={cardStyle.radius}
        padding={cardStyle.padding}
        margin={cardStyle.margin}
        width={cardStyle.width}
        height={cardStyle.height}
        style={{
            background: background,
        }}
        >
            <h4>{title}</h4>
            <p>{content}</p>
        </StyledCard>
    );
}