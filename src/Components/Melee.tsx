import { useEffect, useState } from "react"
import type { Classes } from "../types"
import MeleeCreate from "./MeleeCreate"

//Just exporting this pages information back to main.tsx
export default function Melee() {
    const [meleeData, setMeleeData] = useState<Classes | null>(null)
    const [error, setError] = useState<null | string>(null)

    //useEffect hook to fetch the data from the json server
    useEffect(() => {
        const fetchMelee = async () => {
            try {
                const response = await fetch("http://localhost:3000/classes/0")
                if (!response.ok) {
                    setError(response.statusText)
                } else {
                    const data = await response.json()
                    setMeleeData(data)
                }
            } catch (error: any) {
                setError(error.message)
            }
        }
        fetchMelee()
    }, [])

    //what is being returned and what the user sees
    return (
        <>
            {!meleeData ? <p>Loading...</p> :
                error ? <p>{error}</p> :
                    <div>
                        <h2 className="text-center">{meleeData.name}</h2>
                        <p>{meleeData.description}</p>
                        <MeleeCreate />
                    </div>
            }
        </>
    )
}