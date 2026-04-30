import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react"

interface FormValidatorTypes {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const FormValidator = () => {
    const [formData, setFormData] = useState<FormValidatorTypes>({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    }
    );
    const [error, setError] = useState<Partial<FormValidatorTypes>>({});
    const [open, setOpen] = useState<boolean>(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (error && error[name as keyof FormValidatorTypes]) {
        setError({ ...error, [name]: "" });
    }
    }

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        let tempErr: any = {};

        checkRequired(tempErr);
        validateUsernameLength(tempErr);
        validateEmailFormat(tempErr);
        validatePasswordMatch(tempErr);
        validateSuccess(tempErr);
        setError(tempErr);

    }

    const checkRequired = (tempErr: any) => {
        Object.keys(formData).forEach(key => {
            const value = formData[key as keyof FormValidatorTypes];
            if (value.trim() === "") {
                tempErr[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
            }
        });
    }

    const validateUsernameLength = (tempErr: any) => {
        if (formData.username.trim() !== "") {
            if (formData.username.length < 3) {
                tempErr.username = "Username must be at least 3 characters.";
            } else if (formData.username.length > 15) {
                tempErr.username = "Username must less than 15 characters";
            }
        }
    }

    const validateEmailFormat = (tempErr: any) => {
        if (formData.email.trim() !== "") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                tempErr.email = "Email format is not valid";
            }
        }
    }

    const validatePasswordMatch = (tempErr: any) => {
        if (formData.password.trim() !== "" && formData.confirmPassword.trim() !== "") {
            if (formData.password !== formData.confirmPassword) {
                tempErr.confirmPassword = "Password do not match";
            }
        }
    }

    const validateSuccess = (tempErr: any) => {
        if (Object.keys(tempErr).length === 0) {
            alert("You registered successfully!");
            setFormData({
                username: "",
                email: "",
                password: "",
                confirmPassword: "",
            })
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="w-full max-w-md bg-slate-200 shadow-xl rounded-xl px-6 py-4">
                <form onSubmit={handleFormSubmit}>
                    <h1 className="text-2xl font-semibold text-center mb-5">Sign up to your account</h1>
                    <div className="flex flex-col mb-5">
                        <label className="text-gray-800 text-lg mb-2">Username</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleInputChange}
                            placeholder="Enter username..."
                            className={`w-full p-2.5 bg-white shadow-md focus:outline-none rounded-lg border-2 ${error?.username ? 'border-red-500' : formData.username ? 'border-green-500' : 'border-transparent'}`}
                        />
                        {error?.username && <p className="text-red-500 mt-2">{error.username}</p>}
                    </div>

                    <div className="flex flex-col mb-5">
                        <label className="text-gray-800 text-lg mb-2">Email</label>
                        <input
                            type="text"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter email..."
                            className={`w-full p-2.5 bg-white shadow-md focus:outline-none rounded-lg border-2 ${error?.email ? 'border-red-500' : formData.email ? 'border-green-500' : 'border-transparent'}`}
                        />
                        {error?.email && <p className="text-red-500 mt-2">{error.email}</p>}
                    </div>

                    <div className="flex flex-col mb-5">
                        <label className="text-gray-800 text-lg mb-2">Password</label>
                        <div className="relative flex items-center">
                            <input
                                type={isOpen ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter password..."
                                className={`w-full p-2.5 bg-white shadow-md focus:outline-none rounded-lg border-2 ${error?.password ? 'border-red-500' : formData.password ? 'border-green-500' : 'border-transparent'}`}
                            />
                            <span onClick={() => setIsOpen(!isOpen)} className="absolute right-3 cursor-pointer text-gray-500 hover:text-gray-700">
                                {isOpen ? <EyeClosed size={20} /> : <Eye size={20} />}
                            </span>
                        </div>

                        {error?.password && <p className="text-red-500 mt-2">{error.password}</p>}
                    </div>

                    <div className="flex flex-col mb-8">
                        <label className="text-gray-800 text-lg mb-2">Confirm Password</label>
                        <div className="relative flex items-center">
                            <input
                                type={open ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Enter password again..."
                                className={`w-full p-2.5 bg-white shadow-md focus:outline-none rounded-lg border-2 ${error?.confirmPassword ? 'border-red-500' : formData.confirmPassword ? 'border-green-500' : 'border-transparent'}`}
                            />
                            <span onClick={() => setOpen(!open)} className="absolute right-3 cursor-pointer text-gray-500 hover:text-gray-700">
                                {open ? <EyeClosed size={20} /> : <Eye size={20} />}
                            </span>
                        </div>

                        {error?.confirmPassword && <p className="text-red-500 mt-2">{error.confirmPassword}</p>}
                    </div>

                    <button type="submit" className="w-full text-md mb-5 font-medium text-white p-3 rounded-xl bg-blue-600 
                    hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5
                    transition-all duration-200 active:scale-95 active:ring-4 active:ring-blue-800">Register</button>
                </form>
            </div>

        </div>
    )
}

export default FormValidator