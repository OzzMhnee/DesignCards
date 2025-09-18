import { SectionTitle, RangeInput, Select } from "../style/StyledComponents";

export default function DisplayControls({
    cardStyle,
    onCardStyleChange,
}) {
    return (
        <div>
            <SectionTitle>Style des cards</SectionTitle>
            <div>Largeur (width) {cardStyle.width || "auto"}
                <RangeInput
                    type="range"
                    min="100"
                    max="500"
                    value={parseInt(cardStyle.width) || 250}
                    onChange={(e) => onCardStyleChange({ ...cardStyle, width: e.target.value + "px" })}
                    />
            </div>
            <div>Hauteur (height) {cardStyle.height || "auto"}
                <RangeInput
                    type="range"
                    min="80"
                    max="400"
                    value={parseInt(cardStyle.height) || 150}
                    onChange={(e) => onCardStyleChange({ ...cardStyle, height: e.target.value + "px" })}
                    />
            </div>
            <div>Border-radius {cardStyle.radius}
                <RangeInput
                    type="range"
                    min="0"
                    max="128"
                    value={parseInt(cardStyle.radius)}
                    onChange={(e) => onCardStyleChange({ ...cardStyle, radius: e.target.value + "px" })}
                    />
            </div>
            <div>Padding {cardStyle.padding}
                <RangeInput
                    type="range"
                    min="0"
                    max="64"
                    value={parseInt(cardStyle.padding)}
                    onChange={(e) => onCardStyleChange({ ...cardStyle, padding: e.target.value + "px" })}
                    />
            </div>
            <div>Margin {cardStyle.margin}
                <RangeInput
                    type="range"
                    min="0"
                    max="64"
                    value={parseInt(cardStyle.margin)}
                    onChange={(e) => onCardStyleChange({ ...cardStyle, margin: e.target.value + "px" })}
                    />
            </div>
        </div>
    );
}




























// layout,
// onLayoutChange,
// flexDirection = "row",
// onFlexDirectionChange,
// justifyContent = "flex-start",
// onJustifyContentChange,
// alignItems = "stretch",
// onAlignItemsChange,
// gridColumns = 3,
// onGridColumnsChange,
{/* <SectionTitle>Disposition</SectionTitle>
<Select value={layout} onChange={(e) => onLayoutChange(e.target.value)}>
<option value="flex">Flex</option>
    <option value="grid">Grid</option>
</Select>
{layout === "flex" && (
    <>
        <div>Direction</div>
        <Select value={flexDirection} onChange={e => onFlexDirectionChange(e.target.value)}>
            <option value="row">row</option>
            <option value="row-reverse">row-reverse</option>
            <option value="column">column</option>
            <option value="column-reverse">column-reverse</option>
        </Select>
        <div>Justify Content</div>
        <Select value={justifyContent} onChange={e => onJustifyContentChange(e.target.value)}>
            <option value="flex-start">flex-start</option>
            <option value="center">center</option>
            <option value="flex-end">flex-end</option>
            <option value="space-between">space-between</option>
            <option value="space-around">space-around</option>
            <option value="space-evenly">space-evenly</option>
        </Select>
        <div>Align Items</div>
        <Select value={alignItems} onChange={e => onAlignItemsChange(e.target.value)}>
            <option value="stretch">stretch</option>
            <option value="flex-start">flex-start</option>
            <option value="center">center</option>
            <option value="flex-end">flex-end</option>
            <option value="baseline">baseline</option>
        </Select>
    </>
)}
{layout === "grid" && (
    <>
        <div>Colonnes (fr)</div>
        <RangeInput
            type="range"
            min="1"
            max="6"
            value={gridColumns}
            onChange={e => onGridColumnsChange(Number(e.target.value))}
        />
        <div>{gridColumns} colonne(s)</div>
    </>
)} */}
{/* <hr /> */}