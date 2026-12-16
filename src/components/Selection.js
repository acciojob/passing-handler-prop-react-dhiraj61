import React, { useState } from "react";
const Selection = ({applyColor,nextBackground}) => {
    const [selectionStyle,updateSelectionStyle] = useState("");

    return (
        <div
            className="fix-box"
            style={{background : selectionStyle}}
            onClick={()=>applyColor(updateSelectionStyle(nextBackground.background))}
        ></div>
    )
}

export default Selection;