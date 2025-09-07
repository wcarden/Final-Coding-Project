import { useState } from "react"

//function that is being exported to the main class page
export default function HybridCreate() {
    const [isCreating, setIsCreating] = useState(false)
    const [error, setError] = useState<null | string>(null)
    const [weapon, setWeapon] = useState("")
    const [armor, setArmor] = useState("")
    const [accessory, setAccessory] = useState("")

    //this function is what updates the json server with the new information from the form
    const addToBuild = async () => {
        const hybridType = {
            type: "Hybrid",
            weapon,
            armor,
            accessory
        }
        setIsCreating(true)
        try {
            const response = await fetch("http://localhost:3000/builds", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(hybridType)
            })
            if (!response.ok) {
                setError(response.statusText)
            } else {
                alert("Created build!")
            }
        } catch (error: any) {
            setError(error.message)
            alert("Failed to create...")
        } finally {
            setIsCreating(false)
        }
    }

    //What the user sees but this section is the select form where they can create their own build
    return (
        <>
            <h5>Create a Hybrid Build!</h5>
            <div>
                {error && <p className="text-danger">{error}</p>}
                <select
                    className="form-select m-3"
                    value={weapon}
                    onChange={(event) => setWeapon(event.target.value)}
                >
                    <option value="">Weapon</option>
                    <option value="Swords">Swords</option>
                    <option value="Guns">Guns</option>
                    <option value="Wands">Wands</option>
                    <option value="Summoning Staves">Summoning Staves</option>
                </select>
                <select
                    className="form-select m-3"
                    value={armor}
                    onChange={(event) => setArmor(event.target.value)}
                >
                    <option value="">Armor Set</option>
                    <option value="Obsidian Armor">Obsidian Armor</option>
                    <option value="Hallowed Armor">Hallowed Armor</option>
                    <option value="Crystal Assassin Armor">Crystal Assassin Armor</option>
                </select>
                <select
                    className="form-select m-3"
                    value={accessory}
                    onChange={(event) => setAccessory(event.target.value)}
                >
                    <option value="">Accessory</option>
                    <option value="Avenger Emblem">Avenger Emblem</option>
                    <option value="Celestial Shell">Celestial Shell</option>
                    <option value="Ankh Shield">Ankh Shield</option>
                </select>
                <button
                    className="btn btn-warning ms-3"
                    onClick={addToBuild}
                    disabled={isCreating}
                >
                    {isCreating ? "Creating..." : "Create"}
                </button>
            </div>
        </>
    )
}