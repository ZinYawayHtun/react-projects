import { X } from "lucide-react"
import { useState } from "react"

const MultipleSelection = () => {
    const itemsList = ["Demon Hunter", "Blade of Despair", "iEndless Battle", "War Axw", "Malefic Roar"]
    const [selectedList, setSelectedList] = useState<string[]>([])

    const handleAddCategoey = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
        if (!list.includes(val)) {
            setList([...list, val])
        } else {
            setList(list.filter((item) => item !== val))
        }
    }

    const handleRemove = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
        setList(list.filter((item) => item !== val))
    }

    return (
        <div className="w-full flex justify-center items-center h-screen">
           
            <div className="w-[500px] bg-white p-2 flex flex-wrap gap-2 items-center border border-slate-300 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-blue-400 transition-all">

                {/* Selected Badges - ရွေးထားတာတွေကို flex-wrap နဲ့ အစီအရင်ပြမယ် */}
                {selectedList.map((item, index) => (
                    <div key={index} className="flex items-center gap-1 px-3 py-1 text-xs bg-blue-600 text-white rounded-full animate-in zoom-in-95">
                        {item}
                        <button
                            type="button"
                            onClick={() => handleRemove(selectedList, setSelectedList, item)}
                            className="hover:bg-blue-700 rounded-full p-0.5"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                ))}

                {/* Search/Select Input - ဒါကို Border မပါဘဲ background transparent ထားလိုက်ရင် Container ထဲ ရောက်နေသလိုပဲ */}
                <select
                    value=""
                    onChange={(e) => handleAddCategoey(selectedList, setSelectedList, e.target.value)}
                    className="flex-1 min-w-[120px] bg-transparent px-2 py-1 text-sm text-slate-500 focus:outline-none cursor-pointer"
                >
                    <option value="" disabled>+ Add an option</option>
                    {itemsList.map((item, index) => (
                        <option key={index} value={item}>{item}</option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default MultipleSelection