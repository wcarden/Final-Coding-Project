import { useEffect, useState } from "react"
import type { Classes } from "../types"
import SummonerCreate from "./SummonerCreate"

//Just exporting this pages information back to main.tsx
export default function Summoner() {
    const [summonerData, setSummonerData] = useState<Classes | null>(null)
        const [error, setError] = useState<null | string>(null)
    
        //useEffect hook to fetch the data from the json server
        useEffect(() => {
            const fetchSummoner = async () => {
                try {
                    const response = await fetch("http://localhost:3000/classes/3")
                    if (!response.ok) {
                        setError(response.statusText)
                    } else {
                        const data = await response.json()
                        setSummonerData(data)
                    }
                } catch (error: any) {
                    setError(error.message)
                }
            }
            fetchSummoner()
        }, [])
    
        //what is being returned and what the user sees
        return (
            <>
                {!summonerData ? <p>Loading...</p> :
                    error ? <p>{error}</p> :
                    <div>
                        <h3 className="text-center">{summonerData.name}</h3>
                        <p>{summonerData.description}</p>
                        <SummonerCreate/>
                    </div>
                }
            </>
        )
    }