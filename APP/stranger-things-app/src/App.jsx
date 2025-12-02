import React, { useState } from 'react';
import { X, Users, Skull } from 'lucide-react';

const characters = [
  {
    id: 1,
    name: "Eleven / Jane Hopper",
    age: "14-15 anos",
    image: "/images/eleven.jpg",
    detailImage: "/images/eleven-powers.jpg",
    description: "Eleven possui habilidades psíquicas poderosas adquiridas através de experimentos do Laboratório Hawkins. Ela é corajosa, leal e disposta a sacrificar tudo pelos amigos. Criada como arma, ela aprende o significado de amizade e família."
  },
  {
    id: 2,
    name: "Mike Wheeler",
    age: "14-15 anos",
    image: "/images/mike.jpg",
    detailImage: "/images/mike-aura.jpg",
    description: "Mike é o líder natural do grupo, inteligente e determinado. Ele é o primeiro a acolher Eleven e desenvolve um forte vínculo romântico com ela. Sua lealdade aos amigos é inabalável e ele sempre está disposto a lutar pelo que é certo."
  },
  {
    id: 3,
    name: "Dustin Henderson",
    age: "14-15 anos",
    image: "/images/dustin.jpg",
    detailImage: "/images/dustin-aura.jpg",
    description: "Dustin é o gênio científico do grupo, com um senso de humor contagiante. Apesar de sofrer bullying por sua displasia cleidocraniana, ele mantém uma atitude positiva. Sua inteligência e criatividade são cruciais para resolver mistérios."
  },
  {
    id: 4,
    name: "Lucas Sinclair",
    age: "14-15 anos",
    image: "/images/lucas.jpg",
    detailImage: "/images/lucas-aura.jpg",
    description: "Lucas é pragmático, corajoso e protetor. Inicialmente cético em relação a Eleven, ele se torna um dos membros mais leais do grupo. Sua habilidade com o estilingue (e mais tarde com outras armas) o torna valioso nas batalhas."
  },
  {
    id: 5,
    name: "Will Byers",
    age: "14-15 anos",
    image: "/images/will.jpg",
    detailImage: "/images/will-aura.jpg",
    description: "Will é sensível, artístico e corajoso. Sua experiência no Mundo Invertido o torna especialmente conectado às forças sobrenaturais. Apesar dos traumas, ele continua lutando ao lado dos amigos com determinação admirável."
  },
  {
    id: 6,
    name: "Max Mayfield",
    age: "14-15 anos",
    image: "/images/max.jpg",
    detailImage: "/images/max-aura.jpg",
    description: "Max é destemida, independente e habilidosa no skate. Ela traz uma nova energia para o grupo e desenvolve uma forte amizade com Eleven. Sua resiliência diante das dificuldades familiares inspira todos ao redor."
  },
  {
    id: 7,
    name: "Steve Harrington",
    age: "17-19 anos",
    image: "/images/steve.jpg",
    detailImage: "/images/steve-aura.jpg",
    description: "Steve evolui de garoto popular para um dos heróis mais queridos. Seu desenvolvimento de personagem mostra maturidade e coragem. Ele se torna um protetor dos garotos mais jovens, especialmente Dustin, e um lutador habilidoso."
  },
  {
    id: 8,
    name: "Nancy Wheeler",
    age: "16-18 anos",
    image: "/images/nancy.jpg",
    detailImage: "/images/nancy-aura.jpg",
    description: "Nancy é inteligente, determinada e uma excelente investigadora. Ela não aceita injustiças e luta incansavelmente por seus entes queridos. Sua evolução de estudante exemplar para guerreira corajosa é notável."
  },
  {
    id: 9,
    name: "Jonathan Byers",
    age: "16-18 anos",
    image: "/images/jhon.jpg",
    detailImage: "/images/jhon-aura.jpg",
    description: "Jonathan é introvertido, artístico e extremamente protetor com sua família. Sua paixão por fotografia e música o torna único. Ele é capaz de atos de grande coragem quando aqueles que ama estão em perigo."
  },
  {
    id: 10,
    name: "Jim Hopper",
    age: "40-43 anos",
    image: "/images/hopper.jpg",
    detailImage: "/images/hopper-aura.jpg",
    description: "Hopper é o chefe de polícia de Hawkins, rude por fora mas com um coração de ouro. Ele se torna uma figura paterna para Eleven, superando suas próprias tragédias pessoais. Sua determinação e coragem são fundamentais para salvar a cidade."
  },
  {
    id: 11,
    name: "Joyce Byers",
    age: "38-41 anos",
    image: "/images/joyce.jpg",
    detailImage: "/images/joyce-aura.jpg",
    description: "Joyce é uma mãe dedicada e intuitiva que nunca desiste de seus filhos. Sua persistência em acreditar que Will estava vivo salvou sua vida. Ela é resiliente, corajosa e disposta a fazer qualquer coisa por sua família."
  },
  {
    id: 12,
    name: "Eddie Munson",
    age: "19-20 anos",
    image: "/images/eddie.jpg",
    detailImage: "/images/eddie-aura.jpg",
    description: "Eddie Munson é o líder do Hellfire Club e guitarrista de metal. Apesar de ser incompreendido e rotulado como 'esquisito', ele é leal, corajoso e tem um coração de ouro. Seu amor por D&D e heavy metal define sua personalidade única.",
    special: "rock"
  }
];

const villains = [
  {
    id: 1,
    name: "Demogorgon",
    type: "Criatura do Mundo Invertido",
    image: "/images/demo.jpg",
    detailImage: "/images/demo-aura.jpg",
    description: "O Demogorgon é uma criatura predatória do Mundo Invertido com uma cabeça em forma de flor que se abre para revelar dentes afiados. É o primeiro antagonista principal da série, caçando pessoas que cruzam para sua dimensão."
  },
  {
    id: 2,
    name: "Mind Flayer / Azotador",
    type: "Entidade do Mundo Invertido",
    image: "/images/mind.jpg",
    detailImage: "/images/mind-aura.jpg",
    description: "O Mind Flayer é uma entidade massiva e inteligente que governa o Mundo Invertido. Aparece como uma nuvem de sombra em forma de aranha gigante. Ele possui e controla outros seres, buscando conquistar o mundo real."
  },
  {
    id: 3,
    name: "Vecna / Henry Creel / 001",
    type: "Humano Transformado",
    image: "/images/vecna.jpg",
    detailImage: "/images/vecna-aura.jpg",
    description: "Vecna é o vilão mais poderoso da série. Anteriormente conhecido como Henry Creel e Número Um, ele foi o primeiro sujeito de teste de Brenner. Banido para o Mundo Invertido por Eleven, ele se tornou uma criatura monstruosa com poderes imensos."
  },
  {
    id: 4,
    name: "Demodogs",
    type: "Criaturas do Mundo Invertido",
    image: "/images/dogs.jpg",
    detailImage: "/images/dogs-aura.jpg",
    description: "Demodogs são versões adolescentes do Demogorgon, menores mas igualmente letais. Eles caçam em bandos, controlados pelo Mind Flayer, e são extremamente rápidos e agressivos."
  },
  {
    id: 5,
    name: "Demobats",
    type: "Criaturas Voadoras",
    image: "/images/bats.jpg",
    detailImage: "/images/bats-aura.jpg",
    description: "Demobats são criaturas voadoras do Mundo Invertido, semelhantes a morcegos com caudas longas. Atacam em enxames coordenados e são capazes de estrangular suas vítimas com suas caudas."
  },
  {
    id: 6,
    name: "Dr. Martin Brenner",
    type: "Humano - Cientista",
    image: "/images/brenner.jpg",
    detailImage: "/images/brenner-aura.jpg",
    description: "Dr. Brenner é o cientista responsável pelos experimentos no Laboratório Hawkins. Ele criou Eleven e outras crianças psíquicas através de testes cruéis. Apesar de se considerar uma figura paterna, suas ações são puramente egoístas."
  },
  {
    id: 7,
    name: "Billy Hargrove (Possuído)",
    type: "Humano Possuído",
    image: "/images/billy.jpg",
    detailImage: "/images/billy-aura.jpg",
    description: "Billy, meio-irmão de Max, é possuído pelo Mind Flayer na terceira temporada. Ele se torna o líder dos Flayed (possuídos), recrutando outros para o exército da criatura antes de seu sacrifício redentor."
  },
  {
    id: 8,
    name: "Criaturas Russas",
    type: "Experimentos Soviéticos",
    image: "/images/russian.jpg",
    detailImage: "/images/russian-aura.jpg",
    description: "Os russos mantêm várias criaturas do Mundo Invertido em cativeiro para experimentos. Essas criaturas incluem Demogorgons e outras entidades que são usadas como armas."
  }
];

export default function StrangerThingsApp() {
  const [activeTab, setActiveTab] = useState('heroes');
  const [selectedItem, setSelectedItem] = useState(null);

  const isUpsideDown = activeTab === 'villains';
  const currentData = isUpsideDown ? villains : characters;

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-700 ${
      isUpsideDown ? 'bg-slate-950' : 'bg-black'
    }`}>
      {/* Fundo com efeito de grade */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(${isUpsideDown ? 'rgba(30, 58, 138, 0.3)' : 'rgba(139, 0, 0, 0.3)'} 1px, transparent 1px), linear-gradient(90deg, ${isUpsideDown ? 'rgba(30, 58, 138, 0.3)' : 'rgba(139, 0, 0, 0.3)'} 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Efeito de luz */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-30 transition-colors duration-700 ${
        isUpsideDown ? 'bg-blue-900' : 'bg-red-900'
      }`}></div>

      {/* Partículas flutuantes */}
      {isUpsideDown && (
        <>
          <div className="absolute top-20 left-10 w-2 h-2 bg-blue-500 rounded-full opacity-60 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-blue-400 rounded-full opacity-40 animate-pulse delay-100"></div>
          <div className="absolute bottom-20 left-1/3 w-2 h-2 bg-blue-600 rounded-full opacity-50 animate-pulse delay-200"></div>
        </>
      )}
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className={`text-6xl font-bold mb-4 tracking-wider transition-all duration-700 ${
            isUpsideDown ? 'transform rotate-180' : ''
          }`} style={{
            fontFamily: 'serif',
            textShadow: isUpsideDown 
              ? '0 0 20px rgba(59, 130, 246, 0.8), 0 0 40px rgba(59, 130, 246, 0.6)'
              : '0 0 20px rgba(255, 0, 0, 0.8), 0 0 40px rgba(255, 0, 0, 0.6)',
            color: isUpsideDown ? '#3b82f6' : '#ff0000',
            letterSpacing: '0.2em'
          }}>
            STRANGER THINGS
          </h1>
          <p className={`text-lg tracking-wide transition-colors duration-700 ${
            isUpsideDown ? 'text-blue-400' : 'text-red-400'
          }`}>
            {isUpsideDown ? 'O Mundo Invertido' : 'Personagens Principais'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('heroes')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'heroes'
                ? 'bg-red-900 text-red-100 border-2 border-red-600 shadow-lg shadow-red-900/50'
                : 'bg-gray-900 text-gray-400 border-2 border-gray-700 hover:border-gray-600'
            }`}
          >
            <Users size={20} />
            Heróis
          </button>
          <button
            onClick={() => setActiveTab('villains')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'villains'
                ? 'bg-blue-950 text-blue-100 border-2 border-blue-600 shadow-lg shadow-blue-900/50'
                : 'bg-gray-900 text-gray-400 border-2 border-gray-700 hover:border-gray-600'
            }`}
          >
            <Skull size={20} />
            Vilões
          </button>
        </div>

        {/* Grade de cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {currentData.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="cursor-pointer group relative"
            >
              <div className={`border-2 rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                isUpsideDown
                  ? 'bg-gradient-to-b from-blue-950 to-slate-950 border-blue-900 hover:border-blue-600 hover:shadow-blue-900/50'
                  : 'bg-gradient-to-b from-red-950 to-black border-red-900 hover:border-red-600 hover:shadow-red-900/50'
              }`}>
                <div className="aspect-square bg-black overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="p-3 bg-gradient-to-t from-black to-transparent">
                  <h3 className={`font-semibold text-center text-sm truncate transition-colors ${
                    isUpsideDown
                      ? 'text-blue-100 group-hover:text-blue-400'
                      : 'text-red-100 group-hover:text-red-400'
                  }`}>
                    {item.name.split('/')[0].trim()}
                  </h3>
                </div>
              </div>
              {/* Efeito de brilho */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className={`absolute inset-0 opacity-10 rounded-lg blur-xl ${
                  isUpsideDown ? 'bg-blue-600' : 'bg-red-600'
                }`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de detalhes */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-90 backdrop-blur-sm">
          <div className={`border-2 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in duration-300 ${
            isUpsideDown
              ? 'bg-gradient-to-br from-blue-950 via-slate-950 to-black border-blue-900 shadow-blue-900/50'
              : 'bg-gradient-to-br from-red-950 via-black to-black border-red-900 shadow-red-900/50'
          }`}>
            {/* Botão fechar */}
            <button
              onClick={() => setSelectedItem(null)}
              className={`absolute top-4 right-4 bg-black bg-opacity-50 rounded-full p-2 transition-colors ${
                isUpsideDown
                  ? 'text-blue-400 hover:text-blue-300'
                  : 'text-red-400 hover:text-red-300'
              }`}
            >
              <X size={24} />
            </button>

            {/* Imagem */}
            <div className="relative h-64 overflow-hidden">
              {/* Banner especial Eddie Munson */}
              {selectedItem.special === 'rock' && (
                <>
                  {/* Raios e efeitos de palco */}
                  <div className="absolute inset-0 z-20 pointer-events-none">
                    <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-yellow-400 opacity-70 animate-pulse"></div>
                    <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-yellow-400 opacity-70 animate-pulse"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-yellow-400 opacity-70 animate-pulse"></div>
                    <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-yellow-400 opacity-70 animate-pulse"></div>
                  </div>
                  {/* Luzes de palco */}
                  <div className="absolute top-0 left-1/4 w-32 h-32 bg-red-600 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                  <div className="absolute top-0 right-1/4 w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-40 animate-pulse delay-75"></div>
                  <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-yellow-500 rounded-full blur-3xl opacity-30 animate-pulse delay-150"></div>
                  {/* Texto rock */}
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 transform -rotate-12">
                    <div className="text-6xl font-black text-yellow-400 opacity-20" style={{
                      textShadow: '0 0 30px rgba(234, 179, 8, 0.8), 0 0 60px rgba(234, 179, 8, 0.6)',
                      fontFamily: 'Impact, sans-serif',
                      WebkitTextStroke: '2px black'
                    }}>
                      ⚡ ROCK ⚡
                    </div>
                  </div>
                </>
              )}
              <div className={`absolute inset-0 z-10 ${
                selectedItem.special === 'rock' 
                  ? 'bg-gradient-to-b from-purple-900/60 via-transparent to-black' 
                  : 'bg-gradient-to-b from-transparent to-black'
              }`}></div>
              <img
                src={selectedItem.detailImage}
                alt={selectedItem.name}
                className={`w-full h-full object-cover ${
                  selectedItem.special === 'rock' ? 'brightness-110 contrast-125' : ''
                }`}
              />
            </div>

            {/* Conteúdo */}
            <div className="p-6 space-y-4">
              <div>
                <h2 className={`text-3xl font-bold mb-2 ${
                  selectedItem.special === 'rock' 
                    ? 'text-yellow-400' 
                    : isUpsideDown ? 'text-blue-500' : 'text-red-500'
                }`} style={{
                  textShadow: selectedItem.special === 'rock'
                    ? '0 0 20px rgba(234, 179, 8, 0.8), 0 0 40px rgba(234, 179, 8, 0.4), 3px 3px 0px black'
                    : isUpsideDown
                    ? '0 0 10px rgba(59, 130, 246, 0.5)'
                    : '0 0 10px rgba(255, 0, 0, 0.5)',
                  fontFamily: selectedItem.special === 'rock' ? 'Impact, sans-serif' : 'inherit',
                  WebkitTextStroke: selectedItem.special === 'rock' ? '1px black' : 'none'
                }}>
                  {selectedItem.name}
                  {selectedItem.special === 'rock' && ' 🎸⚡'}
                </h2>
                <div className={`inline-block px-4 py-1 rounded-full border ${
                  selectedItem.special === 'rock'
                    ? 'bg-purple-900 bg-opacity-60 border-yellow-600'
                    : isUpsideDown
                    ? 'bg-blue-900 bg-opacity-40 border-blue-800'
                    : 'bg-red-900 bg-opacity-40 border-red-800'
                }`}>
                  <p className={`font-semibold ${
                    selectedItem.special === 'rock'
                      ? 'text-yellow-300'
                      : isUpsideDown ? 'text-blue-300' : 'text-red-300'
                  }`}>
                    {selectedItem.age || selectedItem.type}
                    {selectedItem.special === 'rock' && ' • Hellfire Club'}
                  </p>
                </div>
              </div>

              <div className={`border-t pt-4 ${
                isUpsideDown ? 'border-blue-900' : 'border-red-900'
              }`}>
                <p className="text-gray-300 leading-relaxed text-justify">
                  {selectedItem.description}
                </p>
              </div>

              <button
                onClick={() => setSelectedItem(null)}
                className={`w-full font-semibold py-3 px-6 rounded-lg transition-all duration-300 border ${
                  selectedItem.special === 'rock'
                    ? 'bg-gradient-to-r from-purple-900 to-purple-800 hover:from-purple-800 hover:to-purple-700 text-yellow-300 border-yellow-600 hover:border-yellow-500 shadow-lg shadow-purple-900/50 hover:shadow-yellow-600/30'
                    : isUpsideDown
                    ? 'bg-blue-900 hover:bg-blue-800 text-blue-100 border-blue-700 hover:border-blue-600'
                    : 'bg-red-900 hover:bg-red-800 text-red-100 border-red-700 hover:border-red-600'
                }`}
                style={{
                  textShadow: selectedItem.special === 'rock' 
                    ? '0 0 10px rgba(234, 179, 8, 0.5), 2px 2px 0px black' 
                    : '0 0 5px rgba(0, 0, 0, 0.5)',
                  fontFamily: selectedItem.special === 'rock' ? 'Impact, sans-serif' : 'inherit'
                }}
              >
                {selectedItem.special === 'rock' ? '🤘 ROCK ON! 🤘' : 'Voltar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}