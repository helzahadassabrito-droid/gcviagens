import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  MapPin, 
  DollarSign, 
  Clock, 
  Info, 
  Calendar, 
  Utensils, 
  Car, 
  CheckCircle, 
  AlertTriangle,
  ShoppingBag
} from 'lucide-react';

// --- Types ---

interface Restaurant {
  id: string;
  name: string;
  category: 'Fondue' | 'Italiano' | 'Churrasco/Buffet' | 'Lanches' | 'Vinhos';
  priceDisplay: string;
  originalPrice?: string;
  description: string;
  distance: string;
  link: string | null;
  observation?: string;
  bestFor?: string;
  tags: string[];
}

interface DayPlan {
  day: string;
  title: string;
  focus: string;
  items: string[];
}

// --- Data ---

const restaurants: Restaurant[] = [
  {
    id: 'maximilia',
    name: 'Maximilia Fondue',
    category: 'Fondue',
    priceDisplay: 'R$ 49,90 - R$ 69,90',
    originalPrice: 'R$ 120,00+',
    description: 'Melhor custo-benefício. Sequência de fondue de queijo, carne na pedra e chocolate.',
    distance: '1,5 km (10 min de carro)',
    link: 'https://www.tcheofertas.com.br/oferta/serra-gaucha-gastronomia/gramado/maximilia-fondue/sequencia-de-fondue-jantar-romantico-desconto-promocao',
    observation: 'Local movimentado, serviço rápido. Comprar cupom 48h antes.',
    bestFor: 'Jantar Econômico',
    tags: ['⭐ Custo-Benefício', 'Jantar']
  },
  {
    id: 'chateau',
    name: 'Chateau dos Plátanos',
    category: 'Fondue',
    priceDisplay: 'R$ 79,90 - R$ 99,90',
    description: 'Ambiente sofisticado em área arborizada (Bairro Planalto). Ideal para ocasiões especiais.',
    distance: '3 km (12 min de carro)',
    link: 'https://www.tcheofertas.com.br/oferta/serra-gaucha-gastronomia/gramado/chateau-dos-platanos/sequencia-fondue-casal-desconto-promocao',
    observation: 'Ambiente muito superior ao preço. Comprar cupom 24-48h antes.',
    bestFor: 'Jantar Romântico',
    tags: ['⭐ Melhor Ambiente', 'Jantar']
  },
  {
    id: 'victorio',
    name: 'Fondue Victorio',
    category: 'Fondue',
    priceDisplay: 'R$ 69,90 - R$ 89,90',
    description: 'Atendimento familiar e reposição generosa. Elogiado pelo carinho e fartura.',
    distance: '2 km (8 min de carro)',
    link: 'https://www.tcheofertas.com.br/oferta/viagens-serra-gaucha-gastronomia/gramado/fondue-victorio/sequencia-fondue-completa-desconto-promocao',
    observation: 'Comprar cupom 24-48h antes.',
    bestFor: 'Atendimento VIP',
    tags: ['⭐ Melhor Atendimento', 'Jantar']
  },
  {
    id: 'dicapo',
    name: 'Restaurante Dicapo',
    category: 'Italiano',
    priceDisplay: 'R$ 59,99',
    description: 'Boa opção italiana no centro com preço justo. Massas e risotos.',
    distance: '800m (10 min caminhando)',
    link: 'https://www.cantinadicapogramado.com.br/event-details/sequencia-di-capo?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAOQXjtleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAae-PKFUTbHt6BJjzl4LMqmzZGDwtSGdhX9_bC5YsDMjyNrQYDpuZitEHyKJxQ_aem_u7slWcFQKE0_Z4sGVCuIFg',
    observation: 'Bem localizado. Pode pagar direto ou verificar cupom.',
    bestFor: 'Jantar Italiano',
    tags: ['Massas', 'Centro']
  },
  {
    id: 'vale',
    name: 'Vale Quanto Pesa',
    category: 'Churrasco/Buffet',
    priceDisplay: 'R$ 80,00 (Livre)',
    description: 'Versatilidade: Opção de buffet livre com churrasco ou por quilo para quem come pouco.',
    distance: '500m (7 min caminhando)',
    link: 'https://www.tcheofertas.com.br/parceiros/vale-quanto-pesa?gad_source=1&gad_campaignid=23029404648&gbraid=0AAAAADuk00XQ3pcFxYwU89inHMH7Xv8Mx&gclid=CjwKCAiA_orJBhBNEiwABkdmjNaZ5C2KJizMQe_16lz6GF-wEz9CS8-8iXjStfT6Me_nuSl-Xmm0URoC8DEQAvD_BwE',
    observation: 'Comprar cupom 24h antes se for buffet livre.',
    bestFor: 'Almoço Prático',
    tags: ['⭐ Versatilidade', 'Almoço']
  },
  {
    id: 'serra',
    name: 'Serra Grill',
    category: 'Churrasco/Buffet',
    priceDisplay: 'R$ 79,90',
    description: 'Buffet completo + churrasco na Rua São Pedro.',
    distance: '1,2 km (8 min de carro)',
    link: 'https://www.lacadordeofertas.com.br/oferta/gramado-canela/restaurante-serra-grill-gramado/buffet-livre-com-churrasco-desconto?site_content=slider-ofertas-home-190-22164-4&utm_term=&utm_campaign=%5BLDO%5D%5BPMAX%5D%5BPACEIROS+FONDUE+GRAMADO%5D&utm_source=adwords&utm_medium=ppc&hsa_acc=8611989162&hsa_cam=22691629399&hsa_grp=&hsa_ad=&hsa_src=x&hsa_tgt=&hsa_kw=&hsa_mt=&hsa_net=adwords&hsa_ver=3&gad_source=1&gad_campaignid=22687951673&gbraid=0AAAAADN-9myOtxCBDbdi5cwBXWSKSDVoV&gclid=CjwKCAiA_orJBhBNEiwABkdmjK0MEXcyWGFjA7PP-rIA7UyLPzs1GQNC4Nt5LZoQjxjRHIK2Bmu3dxoCMvwQAvD_BwE',
    observation: 'Comprar cupom 24h antes.',
    bestFor: 'Churrasco',
    tags: ['Churrasco', 'Almoço']
  },
  {
    id: 'tagliarini',
    name: 'Restaurante Tagliarini',
    category: 'Churrasco/Buffet',
    priceDisplay: 'R$ 74,90',
    description: 'Rodízio completo de grelhados e acompanhamentos.',
    distance: '2 km (10 min de carro)',
    link: 'https://restaurantetagliarini.com.br/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAOQYAFleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafhoFCzpA64abxCbwXT_vsgriupBPhGdjg5PJX2i3j90vdwzxtP6uSs8CTJ0w_aem_lCtlRcUhASF5Wxrey2LYBw',
    observation: 'Boa opção para almoço farto.',
    bestFor: 'Rodízio',
    tags: ['Rodízio', 'Almoço']
  },
  {
    id: 'lagrotaprime',
    name: 'Lagotaprime',
    category: 'Vinhos',
    priceDisplay: 'A partir de R$ 29,99 (Vinhos)',
    description: 'Rodízio de vinhos. Excelente para harmonização e conhecer rótulos da região.',
    distance: '1,5 km (9 min de carro)',
    link: 'https://www.lagrottaprime.com.br/event-details/sequencia-de-fondue-completa-com-repeticoes-a-vontade?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAOQYIFleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaexaJaYsL7QYpaey7UDcH8aVGHt3pzDFIFFuR2lyoySok5uLLW6CB4Sc5BN-Q_aem_80BmxnhTDetlttK4FdgM6A',
    observation: 'Verificar disponibilidade. Ótimo para casal.',
    bestFor: 'Experiência',
    tags: ['Vinhos', 'Especial']
  },
  {
    id: 'gnomo',
    name: 'Gnomo Lanches',
    category: 'Lanches',
    priceDisplay: 'R$ 35,00 - R$ 45,00',
    description: 'Xis gaúcho enorme que alimenta bem. A melhor opção para economizar à noite.',
    distance: '1 km (6 min de carro)',
    link: null,
    observation: 'Não precisa cupom, pague direto no local.',
    bestFor: 'Economia Extrema',
    tags: ['💰 Melhor Economia', 'Lanche']
  }
];

const itinerary: DayPlan[] = [
  {
    day: 'Terça',
    title: 'Chegada e Clássicos',
    focus: 'Jantar',
    items: ['maximilia', 'gnomo']
  },
  {
    day: 'Quarta',
    title: 'Noite Especial ou Italiana',
    focus: 'Jantar',
    items: ['chateau', 'dicapo']
  },
  {
    day: 'Quinta',
    title: 'Experiência & Vinhos',
    focus: 'Jantar',
    items: ['victorio', 'lagrotaprime']
  },
  {
    day: 'Sexta',
    title: 'Despedida Farta',
    focus: 'Almoço/Cedo',
    items: ['vale', 'serra', 'tagliarini']
  }
];

// --- Components ---

const Header = () => (
  <header className="bg-orange-600 text-white p-6 shadow-lg">
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-1">GC Viagens Gramado</h1>
      <p className="text-orange-100 text-sm font-medium tracking-wide opacity-90">ROTEIRO ECONÔMICO: JANTA E LANCHES</p>
    </div>
  </header>
);

interface InfoCardProps {
  icon: React.ElementType;
  title: string;
  children?: React.ReactNode;
}

const InfoCard = ({ icon: Icon, title, children }: InfoCardProps) => (
  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-500 mb-4">
    <div className="flex items-start gap-3">
      <div className="bg-orange-100 p-2 rounded-lg text-orange-600 shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
        <div className="text-sm text-gray-600 leading-relaxed">{children}</div>
      </div>
    </div>
  </div>
);

const RestaurantCard: React.FC<{ data: Restaurant }> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className="inline-block px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-md uppercase tracking-wide">
            {data.category}
          </span>
          {data.tags.includes('💰 Melhor Economia') && (
             <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">
             💰 Econômico
           </span>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2">{data.name}</h3>
        
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <MapPin size={16} className="mr-1 text-orange-500" />
          {data.distance}
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {data.description}
        </p>

        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-orange-600">{data.priceDisplay}</span>
            {data.originalPrice && (
              <span className="text-xs text-gray-400 line-through">{data.originalPrice}</span>
            )}
          </div>
          {data.observation && (
             <div className="flex items-start gap-1.5 mt-2 text-xs text-gray-500">
               <Info size={14} className="mt-0.5 shrink-0" />
               <span>{data.observation}</span>
             </div>
          )}
        </div>
      </div>

      <div className="p-4 bg-orange-50 border-t border-orange-100 mt-auto">
        {data.link ? (
          <a 
            href={data.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-colors gap-2 shadow-sm"
          >
            <ShoppingBag size={18} />
            Comprar com Desconto
          </a>
        ) : (
          <button disabled className="flex items-center justify-center w-full py-3 bg-gray-300 text-gray-600 font-bold rounded-lg cursor-not-allowed gap-2">
            <MapPin size={18} />
            Pagar no Local
          </button>
        )}
      </div>
    </div>
  );
};

const ChecklistItem = ({ checked, label, sub }: { checked?: boolean, label: string, sub?: string }) => (
  <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
    <div className={`mt-1 p-0.5 rounded-full ${checked ? 'text-green-500 bg-green-50' : 'text-gray-300 bg-gray-50'}`}>
      <CheckCircle size={20} />
    </div>
    <div>
      <p className="font-semibold text-gray-800">{label}</p>
      {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
    </div>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('info');

  const getDayContent = (dayName: string) => {
    const dayPlan = itinerary.find(d => d.day === dayName);
    if (!dayPlan) return null;

    const dayRestaurants = dayPlan.items.map(id => restaurants.find(r => r.id === id)).filter(Boolean) as Restaurant[];

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="bg-orange-100 border-l-4 border-orange-500 p-4 rounded-r-lg">
          <h2 className="text-xl font-bold text-orange-800">{dayPlan.day} - {dayPlan.title}</h2>
          <p className="text-orange-700 text-sm">Foco: {dayPlan.focus}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {dayRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} data={restaurant} />
          ))}
        </div>

        {dayName === 'Sexta' && (
          <div className="mt-8 p-4 bg-blue-50 rounded-lg text-blue-800 text-sm flex gap-3 items-start">
             <Info className="shrink-0 mt-0.5" size={18}/>
             <p>Sexta-feira é dia de almoço farto antes de ir embora. Se for ficar para o jantar, repita um dos locais favoritos ou experimente um lanche rápido no Gnomo.</p>
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'info':
        return (
          <div className="space-y-6 animate-fadeIn">
            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <AlertTriangle className="text-orange-500" />
                Informações Importantes
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                <InfoCard icon={MapPin} title="Localização Base">
                  Hotel próximo à Rua Torta e Praça das Etnias. Região central privilegiada.
                </InfoCard>
                <InfoCard icon={Clock} title="Antecedência dos Cupons">
                  Compre com <strong>24h a 48h de antecedência</strong>. Muitos locais exigem validação ou agendamento prévio.
                </InfoCard>
                <InfoCard icon={Car} title="Transporte">
                  <strong>A pé:</strong> Vale Quanto Pesa, Dicapo (até 10min).<br/>
                  <strong>Uber Curto (R$ 8-12):</strong> Maximilia, Serra Grill, Gnomo.<br/>
                  <strong>Uber Médio (R$ 12-18):</strong> Chateau, Victorio, Tagliarini.
                </InfoCard>
                <InfoCard icon={DollarSign} title="Resumo de Custos">
                  <strong>Fondue:</strong> R$ 49 - R$ 99<br/>
                  <strong>Buffet Livre:</strong> R$ 74 - R$ 80<br/>
                  <strong>Italiano:</strong> R$ 60<br/>
                  <strong>Lanche:</strong> R$ 35 - R$ 45
                </InfoCard>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <CheckCircle className="text-green-600" />
                Checklist de Cupons
              </h2>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">48 Horas Antes (Compre já!)</h3>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mb-6">
                  <ChecklistItem label="Maximilia Fondue" sub="Jantar Econômico" />
                  <ChecklistItem label="Chateau dos Plátanos" sub="Noite Especial" />
                  <ChecklistItem label="Fondue Victorio" sub="Atendimento Top" />
                </div>

                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">24 Horas Antes</h3>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mb-6">
                  <ChecklistItem label="Vale Quanto Pesa" sub="Almoço Livre" />
                  <ChecklistItem label="Serra Grill" sub="Almoço Churrasco" />
                </div>
                
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Sem Cupom (Pague lá)</h3>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  <ChecklistItem checked label="Gnomo Lanches" sub="Econômico" />
                  <ChecklistItem checked label="Restaurante Dicapo" sub="Italiano" />
                  <ChecklistItem checked label="Lagotaprime" sub="Vinhos" />
                </div>
              </div>
            </section>
          </div>
        );
      case 'list':
        return (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
            {restaurants.map(r => (
              <RestaurantCard key={r.id} data={r} />
            ))}
          </div>
        );
      default:
        return getDayContent(activeTab);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      <Header />

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-10 bg-white shadow-sm overflow-x-auto no-scrollbar">
        <div className="container mx-auto flex px-4 space-x-2 py-3 min-w-max">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
              activeTab === 'info' 
                ? 'bg-orange-600 text-white shadow-md' 
                : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
            }`}
          >
            <Info size={16} />
            Dicas & Cupons
          </button>
          
          {['Terça', 'Quarta', 'Quinta', 'Sexta'].map(day => (
            <button
              key={day}
              onClick={() => setActiveTab(day)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === day 
                  ? 'bg-orange-600 text-white shadow-md' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-orange-50 hover:border-orange-200'
              }`}
            >
              <Calendar size={16} />
              {day}
            </button>
          ))}

          <button
            onClick={() => setActiveTab('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
              activeTab === 'list' 
                ? 'bg-orange-600 text-white shadow-md' 
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-orange-50 hover:border-orange-200'
            }`}
          >
            <Utensils size={16} />
            Lista Completa
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto p-4 md:p-6 max-w-5xl">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-orange-800 text-orange-200 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2 font-medium">GC Viagens - Gramado 2025</p>
          <p className="text-xs opacity-70">Os preços podem sofrer alterações. Verifique sempre no site de compra.</p>
        </div>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}