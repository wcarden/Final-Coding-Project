import { useLoaderData } from "react-router-dom"
import type { Builds } from "../types"
import { useState } from "react"

//alternative to useEffect
export const buildLoader = async () => {
    const response = await fetch("http://localhost:3000/builds")
    if (!response.ok) {
        throw new Error(response.statusText)
    } else {
        const data = await response.json()
        return data
    }
}

//this whole thing is routed back to main.tsx
export default function CreatedBuilds() {
    const initialBuilds = useLoaderData() as Builds[]
    const [builds, setBuilds] = useState(initialBuilds)

    //delete button
    const handleDelete = async (id: number) => {
        await fetch(`http://localhost:3000/builds/${id}`, {
            method: "DELETE"
        })
        setBuilds(oldBuilds => oldBuilds.filter(b => b.id !== id))
    }

    //edit button
    const handleEdit = async (id: number, updated: Partial<Builds>) => {
        const response = await fetch(`http://localhost:3000/builds/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated)
        })
        const updatedBuild = await response.json()
        setBuilds(oldBuilds =>
            oldBuilds.map(b => (b.id === id ? { ...b, ...updatedBuild } : b))
        )
    }

    //this is what is returned and what the user actually sees
    return (
        <>
            <h2 className="mb-3">Builds Created:</h2>
            <div className="d-flex flex-wrap gap-3">
                {builds.map(build => (
                    <div className="card flex-grow-1" key={build.id}>
                        <div className="card-body">
                            <h4 className="card-title">Type: {build.type}</h4>
                            <p className="card-text">Weapon: {build.weapon}</p>
                            <p className="card-text">Armor: {build.armor}</p>
                            <p className="card-text">Accessory {build.accessory}</p>
                            <button
                                className="btn btn-primary m-2"
                                onClick={() =>
                                    handleEdit(build.id, {
                                        weapon: prompt("Enter new weapon:", build.weapon) || build.weapon
                                    })
                                }>
                                Edit
                            </button>
                            <button
                                className="btn btn-danger m-2"
                                onClick={() => handleDelete(build.id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}