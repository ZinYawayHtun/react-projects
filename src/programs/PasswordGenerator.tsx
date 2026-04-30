import { Copy } from "lucide-react";
import { useState } from "react";

const PasswordGenerator = () => {
    const [password, setPassword] = useState<string>("");
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;

    const generatePassword = () => {
        let currentPassword = "";
        for (let i = 0; i < passwordLength; i++) {
            const randomNumber = Math.floor(Math.random() * chars.length);
            currentPassword += chars.substring(randomNumber, randomNumber + 1);

            setPassword(currentPassword);
        }
    }

        const copyPassword = () => {
            if (!password) return;
            navigator.clipboard.writeText(password);
            alert(password + " has been copied to clipboard!");
        }

        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="relative flex justify-center items-center gap-3 w-full max-w-sm bg-slate-500 px-5 py-10 rounded-lg shadow-lg">
                    <input
                        type="text"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        placeholder="Password Generator"
                        className="w-full px-4 py-2 bg-slate-200 shadow-lg rounded-lg focus:outline-none"
                    />
                    <Copy onClick={copyPassword} className="absolute text-slate-600 right-35" />
                    <button onClick={generatePassword} className="text-white px-4 py-2 bg-green-500 rounded-lg cursor-pointer hover:bg-green-600">
                        Generate
                    </button>
                </div>
            </div>
        );
    };

export default PasswordGenerator
