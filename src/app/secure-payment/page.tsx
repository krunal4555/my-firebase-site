
"use client";

import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldCheck, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const UpiLogo = ({ src, alt }: { src: string, alt: string }) => (
    <div className="relative h-5 w-auto">
        <Image src={src} alt={alt} layout="fill" objectFit="contain" />
    </div>
);

export default function SecurePaymentPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-[#E7F5FF] flex items-center justify-center p-4">
            <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
                <header className="p-3 flex justify-between items-center">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">POWERED BY</span>
                        <div className="flex items-center gap-1">
                            <span className="font-bold text-sm text-orange-500">eazypay</span>
                            <span className="text-gray-400 text-xs">/</span>
                            <span className="font-bold text-xs text-blue-900">Paytm <span className="font-normal">PG</span></span>
                        </div>
                    </div>
                </header>

                <main>
                    <div className="bg-[#FF6D00]/90 text-white p-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-white/20 p-2 rounded-full mt-1">
                                <Landmark className="w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="text-lg font-semibold">Gandhinagar</h1>
                                <p className="text-lg font-semibold -mt-1">municipal corporation</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Select an option to pay <span className="font-bold">₹11,620</span>
                        </h2>

                        <div className="bg-white border rounded-xl p-4 text-center">
                            <div className="flex justify-center mb-3">
                                <Image src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=example@upi" width={150} height={150} alt="QR Code" />
                            </div>
                            <h3 className="font-semibold text-gray-800">Scan with any UPI App</h3>
                            <div className="flex justify-center items-center gap-2 mt-1">
                                <span className="font-bold text-blue-900 text-sm">Paytm</span>
                                <div className="h-1 w-1 bg-gray-400 rounded-full"></div>
                                <span className="font-semibold text-orange-500 text-sm">PhonePe</span>
                                <div className="h-1 w-1 bg-gray-400 rounded-full"></div>
                                <span className="text-gray-600 text-sm">& more</span>
                            </div>
                            <div className="mt-4 border-t pt-2">
                                <p className="text-xs text-gray-500">Powered by <span className="font-bold">UPI</span></p>
                            </div>
                        </div>

                        <div className="mt-6 bg-yellow-50 border border-yellow-300 text-yellow-800 rounded-lg p-3 text-sm flex items-start gap-2">
                            <div className="w-5 h-5 bg-yellow-400 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="font-bold text-xs">!</span>
                            </div>
                            <div>
                                <span className="font-bold">UPI Payment Options Unavailable</span>
                                <p>Merchant cannot accept this payment on UPI. Try using other options.</p>
                            </div>
                        </div>
                    </div>
                </main>

                <footer className="bg-blue-900/90 text-white p-3 text-sm">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-green-400" />
                            <span>100% Secure Payments</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-xs">Powered by</span>
                            <span className="font-bold">Paytm</span>
                            <span className="font-bold text-red-500">ICICI Bank</span>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}

