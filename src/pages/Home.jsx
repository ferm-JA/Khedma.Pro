import { Search, Zap, Droplet, Paintbrush, Thermometer, ArrowRight, Shield, Clock, ThumbsUp } from 'lucide-react';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Home = () => {
    const categories = [
        { id: 1, name: 'Électricité', icon: <Zap className="w-8 h-8 text-secondary" />, count: '120+ Pros' },
        { id: 2, name: 'Plomberie', icon: <Droplet className="w-8 h-8 text-secondary" />, count: '85+ Pros' },
        { id: 3, name: 'Peinture', icon: <Paintbrush className="w-8 h-8 text-secondary" />, count: '60+ Pros' },
        { id: 4, name: 'Climatisation', icon: <Thermometer className="w-8 h-8 text-secondary" />, count: '45+ Pros' },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-primary text-white py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[#0f2461] opacity-50"></div>
                {/* Abstract Pattern (CSS) */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

                <div className="relative max-w-4xl mx-auto text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Trouvez un pro qualifié <br /> pour vos travaux au <span className="text-secondary">Maroc</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Électricité, plomberie, peinture et plus. Réservez un expert de confiance en quelques clics.
                    </p>

                    <div className="bg-white p-2 rounded-lg shadow-xl max-w-2xl mx-auto flex flex-col md:flex-row gap-2">
                        <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-200 py-2 md:py-0">
                            <Search className="text-gray-400 mr-2" />
                            <input
                                type="text"
                                placeholder="De quel service avez-vous besoin ?"
                                className="w-full outline-none text-gray-700 bg-transparent placeholder-gray-400"
                            />
                        </div>
                        <Link to="/booking" className="w-full md:w-auto">
                            <Button className="w-full md:w-auto h-12 text-lg px-8">Rechercher</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Services Populaires</h2>
                        <p className="text-gray-600">Choisissez une catégorie pour commencer</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {categories.map((cat) => (
                            <Link to={`/service/${cat.id}`} key={cat.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow group border border-gray-100">
                                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-1">{cat.name}</h3>
                                <p className="text-sm text-gray-500">{cat.count}</p>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <Link to="/services" className="inline-flex items-center text-primary font-medium hover:underline">
                            Voir tous les services <ArrowRight size={16} className="ml-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Value Proposition */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-6">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Professionnels Vérifiés</h3>
                            <p className="text-gray-600">Tous nos artisans sont qualifiés et leur identité est vérifiée.</p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Service Rapide</h3>
                            <p className="text-gray-600">Réservez un créneau et obtenez une intervention en moins de 24h.</p>
                        </div>
                        <div className="p-6">
                            <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ThumbsUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Satisfaction Garantie</h3>
                            <p className="text-gray-600">Payez uniquement lorsque le travail est terminé et validé.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
