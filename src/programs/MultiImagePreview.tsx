import { Plus, X } from 'lucide-react'
import React, { useState } from 'react'

const MultiImagePreview = () => {
    const [heroImage, setHeroImage] = useState<string | null>(null)
    const [skinImages, setSkinImages] = useState<(string | null)[]>([null, null, null, null])

    const handleHeroImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setHeroImage(URL.createObjectURL(file))
        }
    }

    const handleSkinImages = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const files = e.target.files?.[0];
        if (files) {
            const allSkinImages = [...skinImages];
            allSkinImages[index] = URL.createObjectURL(files);
            setSkinImages(allSkinImages);
        }
    }

    const removeImages = (type: "hero" | "skin", index?: number) => {
        if (type === "hero") {
            setHeroImage(null)
        }

        else if (index !== undefined) {
            const allSkinImages = [...skinImages];
            allSkinImages[index] = null;
            setSkinImages(allSkinImages);
        }
    }

    return (
        <div className='w-full flex justify-center items-center h-screen'>
            <div>
                <form>
                    <div className='bg-slate-300 w-32 h-32 rounded-md relative overflow-hidden'>
                        {heroImage && (
                            <>
                                <img src={heroImage} alt='hero' className='w-full h-full object-cover rounded-md' />
                                <button onClick={() => removeImages("hero")} className='absolute top-2 right-2 cursor-pointer'><X className='bg-white rounded-full' size={20} /></button>

                            </>
                        )}
                        <label className='group flex flex-col items-center w-full h-full justify-center cursor-pointer'>
                            <Plus className="text-slate-500 group-hover:text-blue-500 group transition-all" size={24} />
                            <input type="file" className='hidden' onChange={handleHeroImage} accept='image/*' />
                        </label>
                    </div>

                    <div className='mt-10 flex items-center gap-5'>
                        {skinImages.map((skin, index) => (
                            <div key={index} className='w-24 h-24 bg-slate-300 rounded-md relative overflow-hidden relative'>
                                {skin ? (
                                    <>
                                        <img src={skin} alt='hero' className='w-full h-full object-cover rounded-md' />
                                        <button onClick={() => removeImages("skin", index)} className='absolute top-2 right-2 cursor-pointer'><X className='bg-white rounded-full' size={20} /></button>
                                    </>

                                ) : (
                                    <label className='group flex flex-col items-center w-full h-full justify-center cursor-pointer'>
                                        <Plus className="text-slate-500 group-hover:text-blue-500 group transition-all" size={24} />
                                        <input type="file" className='hidden' onChange={(e) => handleSkinImages(e, index)} accept='image/*' />
                                    </label>
                                )}
                            </div>
                        ))}
                    </div>
                </form>
            </div>
        </div>
    )
}

export default MultiImagePreview