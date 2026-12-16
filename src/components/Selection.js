import React, { useState } from "react";
const Selection = ({applyColor}) => {
    const [selectionStyle,updateSelectionStyle] = useState("");

    return (
        <div
            className="fix-box"
            style={{background : selectionStyle}}
            onClick={()=>applyColor(updateSelectionStyle)}
        ></div>
    )
}

export default Selection;