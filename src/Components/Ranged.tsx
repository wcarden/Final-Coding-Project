import { useEffect, useState } from "react"
import type { Classes } from "../types"
import RangedCreate from "./RangedCreate"

//Just exporting this pages information back to main.tsx
export default function Ranged() {
    const [rangedData, setRangedData] = useState<Classes | null>(null)
    const [error, setError] = useState<null | string>(null)

    //useEffect hook to fetch the data from the json server
    useEffect(() => {
        const fetchRanged = async () => {
            try {
                const response = await fetch("http://localhost:3000/classes/1")
                if (!response.ok) {
                    setError(response.statusText)
                } else {
                    const data = await response.json()
                    setRangedData(data)
                }
            } catch (error: any) {
                setError(error.message)
            }
        }
        fetchRanged()
    }, [])

    //what is being returned and what the user sees
    return (
        <>
            {!rangedData ? <p>Loading...</p> :
                error ? <p>{error}</p> :
                    <div>
                        <h3 className="text-center">{rangedData.name}</h3>
                        <p>{rangedData.description}</p>
                        <RangedCreate />
                    </div>
            }
        </>
    )
}