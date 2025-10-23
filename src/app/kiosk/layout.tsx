import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import { TransactionProvider } from '@/context/TransactionContext';

export const metadata: Metadata = {
  title: 'CanteenAI Kiosk',
  description: 'A Face Recognition-based Canteen Management System Kiosk',
};

export default function KioskLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <TransactionProvider>
        {children}
        <Toaster />
    </TransactionProvider>
  );
}
