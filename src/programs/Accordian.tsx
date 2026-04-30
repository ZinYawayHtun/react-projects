import { useState } from "react";
import { dataInfo } from "../assets/data";
import { Plus } from "lucide-react";

const Accordian = () => {
    const [selected, setSelected] = useState<string | null>(null);
    const [multiSection, setMultiSelection] = useState<boolean>(false);
    const [multiple, setMultiple] = useState<string[]>([]);

    const handleSingleSelection = (getCurrentId: string) => {
        setSelected(getCurrentId === selected ? null : getCurrentId);
    };

    const handleMultiSelection = (getCurrentId: string) => {
        let cpyMultiple = [...multiple];
        const findCurrentIndex = cpyMultiple.indexOf(getCurrentId);
        console.log(findCurrentIndex);

        if (findCurrentIndex === -1) {
            cpyMultiple.push(getCurrentId);
        } else {
            cpyMultiple.splice(findCurrentIndex, 1);
        }

        setMultiple(cpyMultiple);
    };

    return (
        <div className="flex flex-col justify-center items-center mb-10">
            {dataInfo && dataInfo.length > 0 ? (
                dataInfo.map((data) => (
                    <div
                        key={data.id}
                        className="w-full max-w-lg px-6 py-4 bg-slate-200 rounded-lg shadow-lg mb-4"
                    >
                        <div className="flex justify-between items-center">
                            <h1>{data.question}</h1>
                            <Plus
                                onClick={() =>
                                    multiSection
                                        ? handleMultiSelection(data.id)
                                        : handleSingleSelection(data.id)
                                }
                                className="cursor-pointer"
                            />
                        </div>

                        {multiSection ? (
                            multiple.indexOf(data.id) !== -1 && (
                                <div className="mt-5 bg-slate-300 rounded-lg px-4 py-6">
                                    <p>{data.answer}</p>
                                </div>
                            )
                        ) : (
                            selected === data.id && (
                                <div className="mt-5 bg-slate-300 rounded-lg px-4 py-6">
                                    <p>{data.answer}</p>
                                </div>
                            )
                        )}


                    </div>
                ))
            ) : (
                <p>No data available</p>
            )}

            <button
                onClick={() => setMultiSelection(!multiSection)}
                className={`px-10 py-2 ${multiSection ? "bg-red-500" : "bg-green-500"} rounded-lg text-white tracking-wide cursor-pointer`}
            >
                {multiSection ? "Disable" : "Enable"}
            </button>
        </div>
    );
};

export default Accordian;
