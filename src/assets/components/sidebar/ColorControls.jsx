import React from "react";
import { SectionTitle, ColorRow, RangeInput } from "../style/StyledComponents";


export default function ColorControls({
    selectedColor,
    onColorChange,
    bgColor,
    onBgColorChange,
    fontColor,
    onFontColorChange,
    cardStyle,
    onCardStyleChange,
}) {
    return (
        <div>
            <SectionTitle>Couleurs</SectionTitle>
            <div>Couleur de la card : {selectedColor}
                <ColorRow>
                    <input
                        type="color"
                        value={selectedColor}
                        onChange={(e) => onColorChange(e.target.value)}
                        title="Choisir une couleur"
                        style={{ width: 250, height: 32, border: "none", background: "none", cursor: "pointer" }}
                    />
                </ColorRow>
            </div>
            <div>Opacité (alpha) : {cardStyle.alpha *100}%
                <ColorRow>
                    <RangeInput
                        type="range"
                        min="0"
                        max="100"
                        value={cardStyle.alpha ? parseInt(cardStyle.alpha * 100) : 100}
                        onChange={(e) =>
                            onCardStyleChange({
                                ...cardStyle,
                                alpha: parseInt(e.target.value) / 100,
                            })
                        }
                    />
                </ColorRow>
            </div>
            <div>Background : {bgColor}
                <ColorRow>
                    <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => onBgColorChange(e.target.value)}
                        title="Choisir une couleur de fond"
                        style={{ width: 250, height: 32, border: "none", background: "none", cursor: "pointer" }}
                    />
                </ColorRow>
            </div>
            <div>Texte : {fontColor}
                <ColorRow>
                    <input
                        type="color"
                        value={fontColor}
                        onChange={(e) => onFontColorChange(e.target.value)}
                        title="Choisir une couleur de texte"
                        style={{ width: 250, height: 32, border: "none", background: "none", cursor: "pointer" }}
                    />
                </ColorRow>
            </div>
        </div>
    );
}