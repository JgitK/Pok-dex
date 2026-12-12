import { useState } from "react";

const FilterPill = ( {title, color} ) => {

    const [pokemon, setPokemon] = useState([])
    const [selectedType, setSelectedType] = useState(null)

    const filtered = (p) => p.type.includes(selectedType)

    const visible = selectedType ? pokemon.filter(filtered) : pokemon

    return(

    <button style = {{
        backgroundColor: color,
        height: 40,
        width: 70,
        borderRadius: 20
    }}
    onClick={() => setSelectedType(true)}
    >
{title}
    </button>
    )
}

export default FilterPill