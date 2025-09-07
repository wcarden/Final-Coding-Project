import { useState } from "react"

//function that is being exported to the main class page
export default function RangedCreate() {
    const [isCreating, setIsCreating] = useState(false)
    const [error, setError] = useState<null | string>(null)
    const [weapon, setWeapon] = useState("")
    const [armor, setArmor] = useState("")
    const [accessory, setAccessory] = useState("")

    //this function is what updates the json server with the new information from the form
    const addToBuild = async () => {
        const rangedType = {
            type: "Ranged",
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
                body: JSON.stringify(rangedType)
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
            <h5>Create a Ranged Build!</h5>
            <div>
                {error && <p className="text-danger">{error}</p>}
                <select
                    className="form-select m-3"
                    value={weapon}
                    onChange={(event) => setWeapon(event.target.value)}
                >
                    <option value="">Weapon</option>
                    <option value="Bows">Bows</option>
                    <option value="Guns">Guns</option>
                    <option value="Repeaters">Repeaters</option>
                    <option value="Launchers">Launchers</option>
                </select>
                <select
                    className="form-select m-3"
                    value={armor}
                    onChange={(event) => setArmor(event.target.value)}
                >
                    <option value="">Armor Set</option>
                    <option value="Necro Armor">Necro Armor</option>
                    <option value="Shroomite Armor">Shroomite Armor</option>
                    <option value="Vortex Armor">Vortex Armor</option>
                </select>
                <select
                    className="form-select m-3"
                    value={accessory}
                    onChange={(event) => setAccessory(event.target.value)}
                >
                    <option value="">Accessory</option>
                    <option value="Ranger Emblem">Ranger Emblem</option>
                    <option value="Magic Quiver">Magic Quiver</option>
                    <option value="Sniper Scope">Sniper Scope</option>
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
