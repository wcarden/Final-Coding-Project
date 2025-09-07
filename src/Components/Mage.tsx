import { useEffect, useState } from "react"
import type { Classes } from "../types"
import MageCreate from "./MageCreate"

//Just exporting this pages information back to main.tsx
export default function Mage() {
    const [mageData, setMageData] = useState<Classes | null>(null)
    const [error, setError] = useState<null | string>(null)

    //useEffect hook to fetch the data from the json server
    useEffect(() => {
        const fetchMage = async () => {
            try {
                const response = await fetch("http://localhost:3000/classes/2")
                if (!response.ok) {
                    setError(response.statusText)
                } else {
                    const data = await response.json()
                    setMageData(data)
                }
            } catch (error: any) {
                setError(error.message)
            }
        }
        fetchMage()
    }, [])

    //what is being returned and what the user sees
    return (
        <>
            {!mageData ? <p>Loading...</p> :
                error ? <p>{error}</p> :
                    <div>
                        <h3 className="text-center">{mageData.name}</h3>
                        <p>{mageData.description}</p>
                        <MageCreate/>
                    </div>
            }
        </>
    )
}