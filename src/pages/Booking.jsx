import { useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useOrders } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';

const Booking = () => {
    const navigate = useNavigate();
    const { addOrder } = useOrders();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        serviceType: '',
        fullName: '',
        phone: '',
        city: 'Casablanca',
        address: '',
        date: '',
        time: ''
    });
    const [loading, setLoading] = useState(false);

    const cities = ['Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Agadir', 'Fès'];
    const services = ['Électricité', 'Plomberie', 'Peinture', 'Climatisation', 'Autre'];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleSubmit = async () => {
        setLoading(true);
        // Submit to Context/Firebase
        const result = await addOrder(formData);
        setLoading(false);

        if (result.success) {
            alert('Réservation confirmée ! Nous vous contacterons bientôt.');
            navigate('/');
        } else {
            alert('Erreur lors de la réservation. Veuillez réessayer.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-center">Réserver un service</h1>
                <div className="flex justify-center mt-4 gap-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`w-3 h-3 rounded-full ${step >= i ? 'bg-primary' : 'bg-gray-300'}`} />
                    ))}
                </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                {step === 1 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold mb-4">Étape 1: Vos informations</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                                <select name="serviceType" value={formData.serviceType} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-primary bg-white">
                                    <option value="">Sélectionner un service</option>
                                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <Input label="Nom Complet" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Mohammed Alami" />
                        </div>
                        <Input label="Téléphone" name="phone" value={formData.phone} onChange={handleChange} placeholder="06 00 00 00 00" />

                        <div className="flex justify-end">
                            <Button onClick={handleNext} disabled={!formData.fullName || !formData.phone || !formData.serviceType}>Suivant</Button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold mb-4">Étape 2: Adresse</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
                            <select name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-primary bg-white">
                                {cities.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <Input label="Adresse Exacte" name="address" value={formData.address} onChange={handleChange} placeholder="Quartier, Rue, N°..." />

                        <div className="flex justify-between">
                            <Button variant="ghost" onClick={handleBack}>Retour</Button>
                            <Button onClick={handleNext} disabled={!formData.address}>Suivant</Button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold mb-4">Étape 3: Date et Confirmation</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Date" type="date" name="date" value={formData.date} onChange={handleChange} />
                            <Input label="Heure" type="time" name="time" value={formData.time} onChange={handleChange} />
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg mt-6">
                            <h3 className="font-semibold mb-2">Récapitulatif</h3>
                            <p><strong>Service:</strong> {formData.serviceType}</p>
                            <p><strong>Client:</strong> {formData.fullName} ({formData.phone})</p>
                            <p><strong>Lieu:</strong> {formData.address}, {formData.city}</p>
                            <p><strong>Quand:</strong> {formData.date} à {formData.time}</p>
                        </div>

                        <div className="flex justify-between mt-6">
                            <Button variant="ghost" onClick={handleBack} disabled={loading}>Retour</Button>
                            <Button onClick={handleSubmit} disabled={!formData.date || !formData.time || loading}>
                                {loading ? 'Envoi...' : 'Confirmer la réservation'}
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Booking;
