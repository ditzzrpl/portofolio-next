export default function Footer({ nama }) {
    return (
        <footer className="mt-auto text-center border-t py-4 bg-utama text-white">
            <p>&copy; {new Date().getFullYear()} {nama}. Dibuat dengan Next.js di Kelas Industri UBIG</p>
        </footer>
    ) 
}