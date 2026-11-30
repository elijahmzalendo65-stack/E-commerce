import { useState, type ChangeEvent, type FormEvent } from "react";
import type { CustomersDetails } from "../types";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface CheckoutFormProps {
    total: number;
    onBack: () => void;
    onPlaceOrder: (details: CustomersDetails) => void;
}

export default function CheckoutForm({
    total,
    onBack,
    onPlaceOrder,
}: CheckoutFormProps) {
    const [details, setDetails] = useState<CustomersDetails>({
        fullName: "",
        email: "",
        phone: "",
        address: "",
    });

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setDetails((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        onPlaceOrder(details);
    }
    
    const inputClass =  "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

    return (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <button onClick={onBack} className="mb-6 flex items-center gap-2 text-sm font-medium text-indigo-600">
                <ArrowLeft size={17} />
                Back to Shopping cart
            </button>

            <h2 className="text-2xl font-bold text-slate-900">
                Checkout
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Enter you delivery infomation to place your order.
            </p>

            <div className="my-6 rounded-xl bg-indigo p-4">
                <p className="text-sm text-slate-600">
                    Order total
                </p>

                <p className="mt-1 text-2xl font-bold text-indigo-700" >
                    KSh
                    {total.toLocaleString("en-KE")}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" >
                <div>
                    <label className=",b-2 block text-sm font-medium">Full Name</label>
                    <input 
                    name="fullName"
                    value={details.fullName}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your full name"
                    required
                    maxLength={100}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium" >
                        Email Adress
                    </label>

                    <input 
                    type="emal" 
                    name="email"
                    value={details.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@example.com"
                    required
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium" >
                        Phone Number
                    </label>

                    <input 
                    type="tel" 
                    name="phone"
                    value={details.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. 07XXXXXXXX"
                    required
                    maxLength={20}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Delivery Address
                    </label>

                    <input 
                    type="address" 
                    value={details.address}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter your delivery address"
                    required
                    maxLength={250}
                    />
                </div>
                
                <button type="submit" className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:big-indigo-700">
                    Place Order
                </button>
            </form>

        </div>
    );


}