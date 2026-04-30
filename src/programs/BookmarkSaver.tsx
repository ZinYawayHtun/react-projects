import { Trash, BookmarkPlus, ExternalLink, History } from "lucide-react";
import { useState } from "react";

interface BookmarkSaverTypes {
    id: string;
    name: string;
    url: string;
}[]

const BookmarkSaver = () => {
    // logic ပိုင်းအတွက် state လေးပါ တစ်ခါတည်း နမူနာ ထည့်ပေးထားတယ်
    const [bookmarks, setBookmarks] = useState<BookmarkSaverTypes[]>(() => {
        const savedBookmarks = localStorage.getItem("bookmarks");
        return savedBookmarks ? JSON.parse(savedBookmarks) : [];
    });
    const [name, setName] = useState<string>("");
    const [url, setUrl] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !url) return;

        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            alert("Invalid URL");
        } else {
            const newBookmark: BookmarkSaverTypes = {
                id: Date.now().toString(),
                name: name,
                url: url
            }

            const updateBookmark = [newBookmark, ...bookmarks];
            setBookmarks(updateBookmark);
            localStorage.setItem("bookmarks", JSON.stringify(updateBookmark))
            setName("");
            setUrl("");
        }
    }

    const handleDelete = (id: string) => {
        const updatedBookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
        localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));
        setBookmarks(updatedBookmarks);
    }

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
            <div className="max-w-2xl mx-auto">
                {/* Header Section */}
                <header className="flex items-center gap-3 mb-10">
                    <div className="bg-indigo-600 p-2 rounded-lg">
                        <BookmarkPlus className="text-white w-6 h-6" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800">
                        Bookmark <span className="text-indigo-600">Saver</span>
                    </h1>
                </header>

                <div className="grid gap-8">
                    {/* Form Card */}
                    <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <form className="space-y-5" onSubmit={(e) => handleSubmit(e)}>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-slate-600 ml-1">
                                        Bookmark Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Portfolio"
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50/50"
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                                        value={name}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-slate-600 ml-1">
                                        Bookmark URL
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="https://..."
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50/50"
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUrl(e.target.value)}
                                        value={url}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]">
                                Add Bookmark
                            </button>
                        </form>
                    </section>

                    {/* History Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-4 ml-1 text-slate-600">
                            <History size={18} />
                            <h2 className="text-lg font-bold uppercase tracking-wider text-sm">History</h2>
                        </div>

                        <ul className="grid gap-3">
                            {bookmarks.map((bookmark) => (
                                <li
                                    key={bookmark.id}
                                    className="group flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-2"
                                >
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-700">{bookmark.name}</span>
                                        <a
                                            href={bookmark.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm text-indigo-500 hover:underline flex items-center gap-1"
                                        >
                                            {bookmark.url} <ExternalLink size={12} />
                                        </a>
                                    </div>

                                    <button onClick={() => handleDelete(bookmark.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash size={18} />
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {bookmarks.length === 0 && (
                            <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
                                No bookmarks saved yet.
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};

export default BookmarkSaver;