import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-10 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Khedma<span className="text-secondary">Pro</span></h3>
                        <p className="text-blue-100 text-sm">
                            Votre partenaire de confiance pour tous vos travaux de bricolage et maintenance au Maroc.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Services Populaires</h4>
                        <ul className="space-y-2 text-blue-100 text-sm">
                            <li>Électricité</li>
                            <li>Plomberie</li>
                            <li>Peinture</li>
                            <li>Climatisation</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contactez-nous</h4>
                        <ul className="space-y-2 text-blue-100 text-sm">
                            <li className="flex items-center gap-2"><Phone size={16} /> +212 6 00 00 00 00</li>
                            <li className="flex items-center gap-2"><Mail size={16} /> contact@khedmapro.ma</li>
                            <li className="flex items-center gap-2"><MapPin size={16} /> Casablanca, Maroc</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-blue-800 mt-8 pt-6 text-center text-blue-200 text-sm">
                    &copy; {new Date().getFullYear()} Khedma Pro. Tous droits réservés.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
