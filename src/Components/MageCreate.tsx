import { useState } from "react"

//function that is being exported to the main class page
export default function MageCreate() {
    const [isCreating, setIsCreating] = useState(false)
    const [error, setError] = useState<null | string>(null)
    const [weapon, setWeapon] = useState("")
    const [armor, setArmor] = useState("")
    const [accessory, setAccessory] = useState("")

    //this function is what updates the json server with the new information from the form
    const addToBuild = async () => {
        const mageType = {
            type: "Mage",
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
                body: JSON.stringify(mageType)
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
            <h5>Create a Mage Build!</h5>
            <div>
                {error && <p className="text-danger">{error}</p>}
                <select
                    className="form-select m-3"
                    value={weapon}
                    onChange={(event) => setWeapon(event.target.value)}
                >
                    <option value="">Weapon</option>
                    <option value="Magic Staffs">Magic Staffs</option>
                    <option value="Spell Tomes">Spell Tomes</option>
                    <option value="Wands">Wands</option>
                    <option value="Magic Guns">Magic Guns</option>
                </select>
                <select
                    className="form-select m-3"
                    value={armor}
                    onChange={(event) => setArmor(event.target.value)}
                >
                    <option value="">Armor Set</option>
                    <option value="Jungle Armor">Jungle Armor</option>
                    <option value="Spectre Armor">Spectre Armor</option>
                    <option value="Nebula Armor">Nebula Armor</option>
                </select>
                <select
                    className="form-select m-3"
                    value={accessory}
                    onChange={(event) => setAccessory(event.target.value)}
                >
                    <option value="">Accessory</option>
                    <option value="Sorcerer Emblem">Sorcerer Emblem</option>
                    <option value="Celestial Cuffs">Celestial Cuffs</option>
                    <option value="Mana Flower">Mana Flower</option>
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