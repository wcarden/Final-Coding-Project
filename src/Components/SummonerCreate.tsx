import { useState } from "react"

//function that is being exported to the main class page
export default function SummonerCreate() {
    const [isCreating, setIsCreating] = useState(false)
    const [error, setError] = useState<null | string>(null)
    const [weapon, setWeapon] = useState("")
    const [armor, setArmor] = useState("")
    const [accessory, setAccessory] = useState("")

    //this function is what updates the json server with the new information from the form
    const addToBuild = async () => {
        const summonerType = {
            type: "Summoner",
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
                body: JSON.stringify(summonerType)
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
            <h5>Create a Summoner Build!</h5>
            <div>
                {error && <p className="text-danger">{error}</p>}
                <select
                    className="form-select m-3"
                    value={weapon}
                    onChange={(event) => setWeapon(event.target.value)}
                >
                    <option value="">Weapon</option>
                    <option value="Whips">Whips</option>
                    <option value="Summoning Staves">Summoning Staves</option>
                    <option value="Sentries">Sentries</option>
                </select>
                <select
                    className="form-select m-3"
                    value={armor}
                    onChange={(event) => setArmor(event.target.value)}
                >
                    <option value="">Armor Set</option>
                    <option value="Bee Armor">Bee armor</option>
                    <option value="Tiki Armor">Tiki Armor</option>
                    <option value="Stardust Armor">Stardust Armor</option>
                </select>
                <select
                    className="form-select m-3"
                    value={accessory}
                    onChange={(event) => setAccessory(event.target.value)}
                >
                    <option value="">Accessory</option>
                    <option value="Summoner Eblem">Summoner Eblem</option>
                    <option value="Pygmy Necklace">Pygmy Necklace</option>
                    <option value="Necromantic Scroll">Necromantic Scroll</option>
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