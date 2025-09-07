import { useEffect, useState } from "react"
import type { Classes } from "../types"
import HybridCreate from "./HybridCreate"

//Just exporting this pages information back to main.tsx
export default function Hybrid() {
    const [hybridData, setHybridData] = useState<Classes | null>(null)
        const [error, setError] = useState<null | string>(null)
    
        //useEffect hook to fetch the data from the json server
        useEffect(() => {
            const fetchHybrid = async () => {
                try {
                    const response = await fetch("http://localhost:3000/classes/4")
                    if (!response.ok) {
                        setError(response.statusText)
                    } else {
                        const data = await response.json()
                        setHybridData(data)
                    }
                } catch (error: any) {
                    setError(error.message)
                }
            }
            fetchHybrid()
        }, [])
    
        //what is being returned and what the user sees
        return (
            <>
                {!hybridData ? <p>Loading...</p> :
                    error ? <p>{error}</p> :
                    <div>
                        <h3 className="text-center">{hybridData.name}</h3>
                        <p>{hybridData.description}</p>
                        <HybridCreate/>
                    </div>
                }
            </>
        )
    }