
import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SERVICES, BUSINESS_INFO } from '../constants';
import { ArrowLeft, Clock, Tag, MessageCircle, CheckCircle } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

  const { service, category } = useMemo(() => {
    for (const cat of SERVICES) {
      const item = cat.items.find(i => i.id === serviceId);
      if (item) return { service: item, category: cat };
    }
    return { service: null, category: null };
  }, [serviceId]);

  if (!service) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold">Service not found</h2>
        <Link to="/prices" className="text-purple-deep underline">Back to all services</Link>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    `Hi Dream Beauty! I'm interested in booking the ${service.name}. Can you help me find an available slot?`
  )}`;

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs / Back button */}
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-gray-500 hover:text-gold transition-colors font-medium mb-8"
        >
          <ArrowLeft size={20} /> Back to Services
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image Section */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img 
              src={category?.imageUrl} 
              alt={service.name} 
              className="w-full h-auto aspect-square object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <span className="bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                {category?.title}
              </span>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-cinzel font-bold text-charcoal">{service.name}</h1>
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2 text-purple-deep font-bold">
                  <Tag size={18} /> {service.price}
                </div>
                {service.duration && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Clock size={18} /> Est. Duration: {service.duration}
                  </div>
                )}
              </div>
            </div>

            <div className="prose prose-lg text-gray-600 leading-relaxed">
              <p>{service.description || "Transform your look with our professional beauty services. We use high-quality products and the latest techniques to ensure you leave feeling your best."}</p>
            </div>

            <div className="space-y-4 border-t border-gray-100 pt-8">
              <h4 className="font-bold text-charcoal">What's included:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-500">
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Personalized consultation</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Premium hair products</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> After-care advice</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-gold" /> Refreshment during service</li>
              </ul>
            </div>

            <div className="pt-8">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full bg-purple-deep hover:bg-black text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle size={24} /> Book on WhatsApp
              </a>
              <p className="text-center text-xs text-gray-400 mt-4 uppercase tracking-widest font-bold">
                Instant confirmation available 24/7
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested styles */}
      <section className="bg-gray-50 py-24 mt-24">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-cinzel font-bold mb-12">Other styles you might love</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {category?.items.filter(i => i.id !== serviceId).slice(0, 4).map(item => (
              <Link 
                key={item.id} 
                to={`/service/${item.id}`}
                className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group border border-gray-100"
              >
                <p className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2">{category.title}</p>
                <h4 className="font-bold text-charcoal group-hover:text-purple-deep transition-colors">{item.name}</h4>
                <p className="text-sm font-cinzel text-purple-deep mt-2">{item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
