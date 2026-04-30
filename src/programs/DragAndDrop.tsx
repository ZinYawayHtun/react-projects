import { useState } from "react";

const DragAndDrop = () => {
    const [tasks, setTasks] = useState([
        { id: '1', text: "Wash the dishes", status: "to-do" },
        { id: '2', text: "Go to the groceries", status: "to-do" },
        { id: '3', text: "Learn to code", status: "progress" },
    ])

    const handleDragStart = (e: React.DragEvent, id: string) => {
        e.dataTransfer.setData("text/plain", id);
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    }

    const handleDrop = (e: React.DragEvent, newStatus: string) => {
        const id = e.dataTransfer.getData("text/plain");
        const updateTask = tasks.map(task => {
            if (task.id === id) {
                return { ...task, status: newStatus }
            }

            return task;
        })

        setTasks(updateTask);
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3-xl font-bold text-center mb-10 text-gray-800">Kanban Board</h1>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-start">

                {/* --- To Do Column --- */}
                <div
                    className="bg-gray-200 p-4 rounded-xl w-full md:w-80 min-h-[400px] shadow-inner"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, 'to-do')} // ဒီနေရာကို ရွှေ့လိုက်ပါ
                >
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-700">
                        <span className="w-3 h-3 bg-red-400 rounded-full"></span> To Do
                    </h2>
                    <div className="flex flex-col gap-3">
                        {tasks.filter(task => task.status === 'to-do').map((item) => (
                            <div
                                key={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item.id)}
                                className="bg-white p-4 rounded-lg shadow-sm border border-gray-300 cursor-grab active:cursor-grabbing hover:border-blue-400 transition-all"
                            >
                                <p className="text-gray-600 font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- In Progress Column --- */}
                <div
                    className="bg-gray-200 p-4 rounded-xl w-full md:w-80 min-h-[400px] shadow-inner"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, 'progress')} // ဒီနေရာကို ရွှေ့လိုက်ပါ
                >
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-700">
                        <span className="w-3 h-3 bg-yellow-400 rounded-full"></span> Progress
                    </h2>
                    <div className="flex flex-col gap-3">
                        {tasks.filter(task => task.status === 'progress').map((item) => (
                            <div
                                key={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item.id)}
                                className="bg-white p-4 rounded-lg shadow-sm border border-gray-300 cursor-grab active:cursor-grabbing hover:border-blue-400 transition-all"
                            >
                                <p className="text-gray-600 font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Done Column --- */}
                <div
                    className="bg-gray-200 p-4 rounded-xl w-full md:w-80 min-h-[400px] shadow-inner"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, 'done')} // ဒီနေရာကို ရွှေ့လိုက်ပါ
                >
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-700">
                        <span className="w-3 h-3 bg-green-400 rounded-full"></span> Done
                    </h2>
                    <div className="flex flex-col gap-3">
                        {tasks.filter(task => task.status === 'done').map((item) => (
                            <div
                                key={item.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, item.id)}
                                className="bg-white p-4 rounded-lg shadow-sm border border-gray-300 cursor-grab active:cursor-grabbing hover:border-blue-400 transition-all"
                            >
                                <p className="text-gray-600 font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default DragAndDrop