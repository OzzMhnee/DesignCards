import React from "react";
import ColorControls from "./ColorControls";
import DisplayControls from "./DisplayControls";
import { SidebarContainer } from "../style/StyledComponents";

export default function Sidebar(props) {
    return (
        <SidebarContainer open={true}>
            <ColorControls
                selectedColor={props.selectedColor}
                onColorChange={props.onColorChange}
                bgColor={props.bgColor}
                onBgColorChange={props.onBgColorChange}
                fontColor={props.fontColor}
                onFontColorChange={props.onFontColorChange}
                cardStyle={props.cardStyle}
                onCardStyleChange={props.onCardStyleChange}
            />
            <hr />
            <DisplayControls
                cardStyle={props.cardStyle}
                onCardStyleChange={props.onCardStyleChange}
                />
        </SidebarContainer>
    );
}

























// layout={props.layout}
// onLayoutChange={props.onLayoutChange}
// flexDirection={props.flexDirection}
// onFlexDirectionChange={props.onFlexDirectionChange}
// justifyContent={props.justifyContent}
// onJustifyContentChange={props.onJustifyContentChange}
// alignItems={props.alignItems}
// onAlignItemsChange={props.onAlignItemsChange}
// gridColumns={props.gridColumns}
// onGridColumnsChange={props.onGridColumnsChange}