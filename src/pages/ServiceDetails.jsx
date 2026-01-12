import { useParams, Link } from 'react-router-dom';
import { Check, Calendar } from 'lucide-react';
import Button from '../components/ui/Button';

const ServiceDetails = () => {
    const { id } = useParams();

    // Generic data based on ID (real app would fetch from DB or config)
    const services = {
        1: { name: 'Électricité', price: '150 DH', desc: 'Réparation et installation électrique complète.' },
        2: { name: 'Plomberie', price: '100 DH', desc: 'Fuites, installation sanitaire, débouchage.' },
        3: { name: 'Peinture', price: '50 DH/m²', desc: 'Peinture intérieure et extérieure soignée.' },
        4: { name: 'Climatisation', price: '200 DH', desc: 'Installation et maintenance de climatiseurs.' },
    };

    const service = services[id] || { name: 'Service', price: 'Sur Devis', desc: 'Service de bricolage général.' };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image / Gallery Section */}
                <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
                    <p className="text-gray-500 font-medium">Image de {service.name}</p>
                </div>

                {/* Details Section */}
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{service.name}</h1>
                    <p className="text-xl text-primary font-bold mb-6">À partir de {service.price}</p>
                    <p className="text-gray-600 mb-8">{service.desc}</p>

                    <div className="bg-blue-50 p-6 rounded-lg mb-8">
                        <h3 className="font-semibold mb-4">Ce qui est inclus :</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center text-gray-700">
                                <Check className="text-green-500 mr-2" size={20} /> Déplacement du professionnel
                            </li>
                            <li className="flex items-center text-gray-700">
                                <Check className="text-green-500 mr-2" size={20} /> Diagnostic gratuit
                            </li>
                            <li className="flex items-center text-gray-700">
                                <Check className="text-green-500 mr-2" size={20} /> Garantie satisfait ou refait
                            </li>
                        </ul>
                    </div>

                    <Link to="/booking">
                        <Button className="w-full h-14 text-lg">
                            <Calendar className="mr-2" /> Réserver ce service
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetails;
