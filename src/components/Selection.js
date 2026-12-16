import React, { useState } from "react";
const Selection = ({applyColor,nextBackground}) => {
    const [selectionStyle,setSelectionStyle] = useState("");
    const updateSelectionStyle = (nextBackground) => {
        setSelectionStyle(nextBackground.background)
    }
    return (
        <div
            className="fix-box"
            style={{background : selectionStyle}}
            onClick={()=>applyColor(updateSelectionStyle(nextBackground))}
        ></div>
    )
}

export default Selection;