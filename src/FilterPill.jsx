import { useState } from "react";

const FilterPill = ( {title, color, type} ) => {
    return(
    <button style = {{
        backgroundColor: color,
        height: 40,
        width: 70,
        padding: 10,
        borderRadius: 20
    }}
    onClick={() => setSelectedType(type)}
    >
{title}
    </button>
    )
}

export default FilterPill