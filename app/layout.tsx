import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Pranav Salunkhe | Java Backend & Full-Stack Developer', description: 'Portfolio of Pranav Salunkhe — Java, Spring Boot, REST APIs, SQL and React developer based in Pune, India.', keywords: ['Pranav Salunkhe','Java Developer','Spring Boot','Backend Developer','Full Stack Developer','Pune'], openGraph: { title: 'Pranav Salunkhe | Java Backend & Full-Stack Developer', description: 'Building maintainable backend applications, REST APIs and database-driven software systems.', type: 'website' } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
