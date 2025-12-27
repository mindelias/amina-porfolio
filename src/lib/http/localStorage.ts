export const getSavedState = (itemKey: string) => {
    const savedState = {}
    try {
        const savedItem = localStorage.getItem(itemKey)
        if (typeof savedItem === 'string') {
            return JSON.parse(savedItem)
        }
        return savedState
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
        
        
        return savedState
    }
}



export async function saveLocalState(itemKey: string, itemValue: unknown) {
    localStorage.setItem(itemKey, JSON.stringify(itemValue))
}

export function deleteLocalState(itemKey: string) {
    localStorage.removeItem(itemKey)
}
export const clearAuthStorage = () => {
  localStorage.removeItem("faan-auth-storage");
};