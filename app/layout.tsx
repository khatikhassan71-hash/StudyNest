import type { Metadata } from 'next';import { Plus_Jakarta_Sans,Source_Code_Pro } from 'next/font/google';import './globals.css';
const jakarta=Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-jakarta'});const code=Source_Code_Pro({subsets:['latin'],variable:'--font-code'});
export const metadata:Metadata={title:'StudyNest — Your AI study companion',description:'Turn lectures, documents and notes into easy study material.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${jakarta.variable} ${code.variable}`}>{children}</body></html>}
