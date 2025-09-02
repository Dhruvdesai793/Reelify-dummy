// src/components/common/NeobrutalistButton.jsx
import React from 'react';
import styled from 'styled-components';

// This component now accepts a 'text' prop for its label
const NeobrutalistButton = ({ text, onClick, className = '', style = {} }) => {
    return (
        <StyledWrapper className={className} style={style}>
            <button className="brutalist-button" onClick={onClick}>
                {/* Simplified content: just a single span for the text */}
                <span className="button-content">
                    {text}
                </span>
            </button>
        </StyledWrapper>
    );
};

const StyledWrapper = styled.div`
    /* Define the @keyframes once here */
    @keyframes slide {
        0% { left: -100%; }
        100% { left: 100%; }
    }

    .brutalist-button {
        display: flex;
        align-items: center;
        justify-content: center; /* Center content now that logo is gone */
        cursor: pointer;
        
        /* Fixed dimensions from the example for a consistent brutalist block */
        width: 169px; 
        height: 60px;
        
        background-color: var(--color-dark-grey);
        color: var(--color-off-white);
        text-decoration: none;
        font-family: var(--font-family-body); /* Use your body font var */
        font-weight: bold;
        border: 3px solid var(--color-off-white);
        outline: 3px solid var(--color-dark-grey);
        box-shadow: 6px 6px 0 var(--color-neon-blue);
        transition: all 0.1s ease-out;
        padding: 0 15px; /* Adjust padding as logo is gone */
        box-sizing: border-box;
        position: relative;
        overflow: hidden; /* Crucial for the ::before shine effect */
    }

    .brutalist-button::before {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.8), /* Raw rgba for the white shine effect */
            transparent
        );
        z-index: 1; /* Ensure shine is above button, but content needs higher */
        transition: none; /* No transition on this element by default */
        opacity: 0; /* Initially hidden */
    }

    .brutalist-button:hover::before {
        opacity: 1; /* Show the pseudo-element on hover */
        animation: slide 2s infinite; /* Apply the sliding animation */
    }

    .brutalist-button:hover {
        transform: translate(-4px, -4px); /* Lift and shift on hover */
        box-shadow: 10px 10px 0 #99eaf5; /* Change outer shadow color and offset */
        background-color: var(--color-dark-grey);
        color: var(--color-off-white);
    }

    .brutalist-button:active {
        transform: translate(4px, 4px); /* Press down and shift */
        box-shadow: 0px 0px 0 var(--color-neon-blue); /* Remove outer shadow on press */
        background-color: var(--color-off-white); /* Swap background color on press */
        color: var(--color-dark-grey); /* Swap text color on press */
        border-color: var(--color-dark-grey); /* Swap border color on press */
    }

    /* REMOVED: .ms-logo and its child styles as it's no longer part of the button */

    .button-content { /* Renamed from .button-text for clarity on generic button */
        /* display: flex; flex-direction: column; REMOVED as it's a single line of text */
        line-height: 1.2; /* Keeps text within its box properly */
        transition: transform 0.2s ease-out;
        position: relative; /* Establish stacking context for z-index */
        z-index: 2; /* Ensure text is above ::before shine effect */
        
        font-size: 16px; /* Primary font size for the button text */
        text-transform: uppercase; /* All caps for brutalist feel */
        
        /* REMOVED: span:first-child and span:last-child specific styles */
    }

    .brutalist-button:hover .button-content {
        transform: skew(-5deg); /* Keep the skew effect on hover */
    }

    .brutalist-button:active .button-content {
        transform: skew(5deg); /* Keep the skew effect on active */
    }
`;

export default NeobrutalistButton;