import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem;
`;

export const StyledCard = styled.div`
    color: ${(props) => props.color || "#222"};
    border-radius: ${(props) => props.radius || "16px"};
    padding: ${(props) => props.padding || "1rem"};
    margin: ${(props) => props.margin || "1rem"};
    width: ${(props) => props.width || "250px"};
    min-width: 0;
    max-width: 100%;
    height: ${(props) => props.height || "150px"};
    box-sizing: border-box;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: all 0.3s;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
`;

export const SidebarContainer = styled.div`
    position: fixed;
    left: 0;
    top: 0;
    height: 100vh;
    background: #35363f;
    color: #dad2d2;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding: 20px 10px;
    width: 250px;
    border-top-right-radius: 25px;
    border-bottom-right-radius: 25px;
    box-shadow: 2px 0 8px rgba(0,0,0,0.08);
    z-index: 100;
`;

export const SectionTitle = styled.h3`
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: 1px;
`;

export const ColorRow = styled.div`
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
`;

export const RangeInput = styled.input`
    width: 100%;
    margin: 0.5rem 0 1rem 0;
`;

export const Select = styled.select`
    width: 100%;
    padding: 0.4rem;
    border-radius: 6px;
    border: none;
    margin-bottom: 1rem;
`;

export const FlexGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    padding: 20px;
    width: 100%;
    box-sizing: border-box;
    ${(props) =>
        props.layout === "grid"
            ? `display: grid; grid-template-columns: repeat(${props.gridColumns || 3}, 1fr);`
            : `
                flex-direction: ${props.flexDirection || "row"};
                justify-content: ${props.justifyContent || "flex-start"};
                align-items: ${props.alignItems || "stretch"};
            `
    }
`;