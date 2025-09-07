
//the different types neatly in their own place to be exported
export type Classes = {
    id: number
    name: string
    description: string
    primaryWeapons: string[]
    armorSets: string[]
    recommendedAccessories: string[]
}

export type Builds = {
    id: number
    type: string
    weapon: string
    armor: string
    accessory: string
}