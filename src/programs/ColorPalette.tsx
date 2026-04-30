import { Clipboard, TicketCheck } from 'lucide-react'
import { useEffect, useState, type SetStateAction } from 'react'

const ColorPalette = () => {
    const [colors, setColors] = useState<string[]>([
        '#fcd34d', // amber-300
        '#fbbf24', // amber-400
        '#f59e0b', // amber-500
        '#d97706', // amber-600
        '#b45309'  // amber-700
    ]);
    const [copyText, setCopyText] = useState<string | null>(null);

    let colorLetters = '1234567890ABCDEF';

    const generateRandomColor = () => {
        let tempColors = [];

        for (let i = 0; i < 5; i++) {
            let hashColor = '#';

            for (let i = 0; i < 6; i++) {
                let randomColor = Math.floor(Math.random() * 16);
                hashColor += colorLetters[randomColor];
            }
            tempColors.push(hashColor);
        }
        setColors(tempColors);
    }

    const handleCopyText = (color: string) => {
        navigator.clipboard.writeText(color);
        setCopyText(color);
        setTimeout(() => {
            setCopyText(null);
        }, 1000);
    }

    useEffect(() => {
        generateRandomColor();
    }, [])

    return (
        <div className='flex justify-center items-center h-screen'>
            <div className='w-full max-w-2xl px-6 py-8 rounded-lg bg-slate-200 shadow-lg overflow-hidden'>
                <h1 className='text-3xl font-semibold tracking-wider mb-5'>Color Palette</h1>
                <button onClick={generateRandomColor} className='px-4 py-2 bg-purple-700 text-white rounded-lg mb-5 hover:bg-purple-800 transition-colors duration-300 cursor-pointer'>Generate Color</button>
                <div  className='flex justify-center items-center gap-5'>
                    {colors && colors.length > 0 && (
                        colors.map((color, index) => (
                            <div key={index} className='p-5 rounded-lg bg-amber-100 text-white' style={{ backgroundColor: `${color}` }}>
                                <span>{color}</span>
                                {copyText === color ? <TicketCheck /> : <Clipboard onClick={() => handleCopyText(color)} />} 
                            </div>
                        ))
                    )}
                </div>
            </div>

        </div>
    )
}

export default ColorPalette