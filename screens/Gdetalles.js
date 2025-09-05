// screens/Gdetalles.js
import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ImageBackground, 
  ScrollView, 
  TouchableOpacity,
  Dimensions,
  Linking,
  ActivityIndicator
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Video } from 'expo-av';

const { width } = Dimensions.get('window');

// Base de datos de juegos - en una app real esto vendría de una API
const GAMES_DATA = {
  1: {
    id: 1,
    title: 'The Witcher 3: Wild Hunt',
    image: 'https://assets.nintendo.com/image/upload/q_auto/f_auto/ncom/software/switch/70010000033071/3f7ee6aa3482b514bd443e116022b038a9728f017916ed37da3f09f731a7d5f2',
    description: 'Embárcate en una aventura épica como Geralt de Rivia, un cazador de monstruos en un vasto mundo abierto lleno de decisiones morales y combates intensos.',
    releaseDate: '19 Mayo 2015',
    developer: 'CD Projekt Red',
    publisher: 'CD Projekt',
    rating: '4.9/5',
    genre: 'RPG, Aventura',
    platforms: 'PlayStation 4, Xbox One, PC (Windows), Nintendo Switch, PlayStation 5, Xbox Series X/S',
    features: ['Mundo abierto', 'Historia no lineal', 'Combate táctico', 'Gránficos 4K'],
    screenshots: [
      'https://gmedia.playstation.com/is/image/SIEPDC/the-witcher-3-screen-04-ps4-all-07sep15?$1600px$',
      'https://gmedia.playstation.com/is/image/SIEPDC/the-witcher-3-screen-14-ps4-all-07sep15?$1600px$',
      'https://gmedia.playstation.com/is/image/SIEPDC/the-witcher-3-screen-01-ps4-all-07sep15?$1600px$',
    ],
  },
  2: {
    id: 2,
    title: 'Grand Theft Auto V',
    image: 'https://fotografias-neox.atresmedia.com/clipping/cmsimages02/2018/03/22/214242C7-0A58-4B9D-AA24-7E92E1C31C94/98.jpg?crop=1920,1080,x0,y0&width=1900&height=1069&optimize=high&format=webply',
    description: 'GTA V ofrece la posibilidad de explorar el gigantesco mundo abierto de Los Santos y el condado de Blaine con tres protagonistas diferentes.',
    releaseDate: '17 Septiembre 2013',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    rating: '4.8/5',
    genre: 'Acción, aventura, Mundo abierto',
    platforms: 'PS3, Xbox 360, PS4, Xbox One, PC (Windows), PS5, Xbox Series X/S',
    features: ['Mundo abierto', 'Multijugador online', 'Tres protagonistas', 'Modo primera persona'],
    screenshots: [
      'https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-v-screen-02-ps4-en-22jul20?$1600px$',
      'https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-v-screen-04-ps4-en-22jul20?$1600px$',
      'https://gmedia.playstation.com/is/image/SIEPDC/grand-theft-auto-v-screen-01-ps4-en-22jul20?$1600px$',
    ],
    
  },
  3: {
    id: 3,
    title: 'Minecraft',
    image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000000964/a28a81253e919298beab2295e39a56b7a5140ef15abdb56135655e5c221b2a3a',
    description: 'Un juego de sandbox que permite a los jugadores construir con bloques en un mundo 3D generado proceduralmente.',
    releaseDate: '18 Noviembre 2011',
    developer: 'Mojang Studios',
    publisher: 'Xbox Game Studios',
    rating: '4.9/5',
    genre: 'Sandbox, Supervivencia',
    platforms: 'Casi todas las plataformas',
    features: ['Mundo abierto', 'Modo creativo', 'Modo supervivencia', 'Multijugador'],
    screenshots: [
      'https://www.vidmore.com/images/solution/screenshot-in-minecraft.jpg',
      'https://images.steamusercontent.com/ugc/576705344523104418/4FD9EF9A311F470B8060DB929C3AA9F6E163B1F5/?imw=1024&imh=527&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
      'https://i.pinimg.com/736x/d9/ea/fd/d9eafdd1368d68da369940c241829b12.jpg',
    ],
  },
  4: {
    id: 4,
    title: 'Call of Duty',
    image: 'https://cdn.hobbyconsolas.com/sites/navi.axelspringer.es/public/media/image/2025/02/todos-juegos-call-duty-ordenados-mejor-peor-mejor-orden-jugarlos-4293818.jpg?tf=3840x',
    description: 'Un RPG de mundo abierto ambientado en Night City, una megalópolis obsesionada con el poder, el glamur y las modificaciones corporales.',
    releaseDate: '10 Diciembre 2020',
    developer: 'CD Projekt Red',
    publisher: 'CD Projekt',
    rating: '4.0/5',
    genre: 'RPG, Ciencia Ficción',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, PC',
    features: ['Mundo abierto', 'Personalización profunda', 'Disparos en primera persona', 'Historia ramificada'],
    screenshots: [
      'https://cdn.hobbyconsolas.com/sites/navi.axelspringer.es/public/media/image/2019/08/call-duty-modern-warfare_2.jpg?tf=3840x',
      'https://cdn.andro4all.com/andro4all/2019/09/Call-of-duty-mobile-fondo-pantalla-11.jpg?height=600',
      'https://imag.malavida.com/mvimgbig/download-fs/call-of-duty-black-ops-18397-1.jpg',
    ],
  },
  5: {
    id: 5,
    title: 'Battlefield',
    image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1517290/capsule_616x353.jpg?t=1755529340',
    description: 'Una serie de juegos de disparos en primera persona centrados en combates a gran escala con vehículos y destrucción ambiental.',
    releaseDate: '2002 - Presente',
    developer: 'DICE',
    publisher: 'Electronic Arts',
    rating: '4.3/5',
    genre: 'FPS, Guerra',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, PC',
    features: ['Combate a gran escala', 'Vehículos', 'Destrucción ambiental', 'Multijugador masivo'],
    screenshots: [
        'https://preview.redd.it/battlefield-1-is-breathtaking-here-are-some-screenshots-v0-f800s6mh1mvb1.png?width=640&crop=smart&auto=webp&s=a316539a819fe7740b78c6fd99afcfb97dfd751b',
        'https://preview.redd.it/screenshots-from-the-battlefield-6-reveal-trailer-v0-meyxquf3ytef1.png?width=640&crop=smart&auto=webp&s=1324a484c4fd07b05f5a1094afea39a604c8c22c',
        'https://preview.redd.it/battlefield-1-is-breathtaking-here-are-some-screenshots-v0-r22zukmh1mvb1.png?width=640&crop=smart&auto=webp&s=dc7e06bf8fa6b08e248ec7fb9e05d2ddf839adc6',
    ],
},    
6: {
    id: 6,
    title: 'Doom',
    image: 'https://m.media-amazon.com/images/M/MV5BOWEwNThjODUtYTkyZS00MmNmLTk1Y2EtOGU1YTg0NmNmNjYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    description: 'Un juego de disparos en primera persona conocido por su acción rápida y brutal, donde los jugadores luchan contra hordas de demonios del infierno.',
    releaseDate: '10 Diciembre 2020',
    developer: 'id Software',
    publisher: 'Bethesda Softworks',  
    rating: '4.5/5',
    genre: 'FPS, Horror',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, PC, Nintendo Switch',
    features: ['Acción rápida', 'Combate cuerpo a cuerpo', 'Armas variadas', 'Modo multijugador'],
    screenshots: [
        'https://www.desconsolados.com/wp-content/uploads/2015/06/doom4.jpg',
        'https://i.redd.it/doom-the-dark-ages-screenshots-v0-7wcrrhuq8l5d1.jpg?width=3840&format=pjpg&auto=webp&s=914361ee774181f9b26d5772f651b334b50be372',
        'https://www.hd-tecnologia.com/imagenes/articulos/2020/01/Bethesda-lanza-15-nuevas-capturas-de-Doom-Eternal.jpg',  
    ],
},
7: {
    id: 7,
    title: 'Uncharted',
    image: 'https://i0.wp.com/gamingrespawn.com/wp-content/uploads/2022/06/uncharted-hub-legacy-thieves-keyart-16x9-en-17sept21.webp?fit=1920%2C1080&ssl=1',
    description: 'Una serie de juegos de acción y aventura que sigue las aventuras del cazador de tesoros Nathan Drake en busca de artefactos históricos.',
    releaseDate: '2007 - Presente',
    developer: 'Naughty Dog',
    publisher: 'Sony Interactive Entertainment',
    rating: '4.6/5',
    genre: 'Acción, Aventura',
    platforms: 'PS3, PS4, PS5',
    features: ['Narrativa cinematográfica', 'Exploración', 'Puzzles', 'Combate dinámico'],
    screenshots: [
        'https://preview.redd.it/screenshots-from-uncharted-1-nathan-drake-collection-v0-kqdyzmr057ve1.jpg?width=640&crop=smart&auto=webp&s=1bb63b608f4e1d820e39f1bef4a4bc8c9cad7318',
        'https://i.redd.it/screenshots-from-uncharted-1-nathan-drake-collection-v0-cgcfcha157ve1.jpg?width=1912&format=pjpg&auto=webp&s=67182dd9e9b0b178a8e71c1dd89ff352aa95cc70',
        'https://i.ytimg.com/vi/og_3imsGwoQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDX8CWbpzpc8_gCxVzQ114--p_TTw',
    ],
},
8: {
    id: 8,
    title: 'Tomb Raider',
    image: 'https://cdn1.epicgames.com/salesEvent/salesEvent/EGS_TombRaiderGAMEOFTHEYEAREDITION_CrystalDynamics_S1_2560x1440-0c41fcc8db62992e8d098d304b2277f8',
    description: 'Sigue las aventuras de Lara Croft, una arqueóloga intrépida que explora tumbas antiguas y resuelve misterios en todo el mundo.',
    releaseDate: '25 de octubre de 1996.',
    developer: 'Crystal Dynamics, Eidos Montreal',
    publisher: 'Square Enix',
    rating: '4.4/5',
    genre: 'Acción, Aventura',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, PC',
    features: ['Exploración', 'Puzzles', 'Combate', 'Narrativa'],
    screenshots: [
        'https://i.redd.it/tomb-raider-2013-screenshots-showcase-this-game-is-v0-34zlv4k0p16d1.jpg?width=1024&format=pjpg&auto=webp&s=8b62c20e7cafbf7d108881ca06a57138c188e3ed',
        'https://wallpapers.com/images/hd/tomb-raider-game-7911eppu7v16uufd.jpg',
        'https://www.raidingtheglobe.com/images/stories/games/rottr/walkthrough/10.jpg',
    ],
},
9: {
    id: 9,
    title: 'Assassin\'s Creed',
    image: 'https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/5dA78458QCHaC4f5mYPGzH/c9848a87ed283ed63b8df617cb8eac38/ac-jade-box-no-crest.jpg',
    description: 'Una serie de juegos de acción y aventura que exploran diferentes períodos históricos a través de la lucha entre Asesinos y Templarios.',
    releaseDate: '2007 - Presente',
    developer: 'Ubisoft',
    publisher: 'Ubisoft',
    rating: '4.2/5',
    genre: 'Acción, Aventura',
    platforms: 'PS3, PS4, PS5, Xbox 360, Xbox One, Xbox Series X/S, PC',
    features: ['Mundo abierto', 'Sigilo', 'Parkour', 'Narrativa histórica'],
    screenshots: [
        'https://images.steamusercontent.com/ugc/986737266330020286/FFD32E05322A83B9FA0F02CEBEC5FBADBE80944F/?imw=1024&imh=576&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
        'https://cdn.hobbyconsolas.com/sites/navi.axelspringer.es/public/media/image/2013/03/212985-assassins-creed-4-primeras-capturas.jpg?tf=3840x',
        'https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/7zxaNB0f9qquj9wwZrwYyL/3451e0eea591005961c2fcb058749872/-ACRev-_Screenshot_-_7.jpg',
    ],
},
10: {
    id: 10,
    title: 'FC 25',
    image: 'https://assets.goal.com/images/v3/blt178d34156522b281/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202024-07-17T151013.046.jpg?auto=webp&format=pjpg&width=3840&quality=60',
    description: 'El simulador de fútbol más realista y popular, que ofrece una experiencia inmersiva tanto en modo carrera como en línea.',
    releaseDate: '19 Septiembre 2024',
    developer: 'EA Sports',
    publisher: 'Electronic Arts',
    rating: '4.1/5',
    genre: 'Deportes, Simulación',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, PC',
    features: ['Modo carrera', 'FIFA Ultimate Team', 'Partidos en línea', 'Gráficos realistas'],
    screenshots: [
        'https://areajugones.sport.es/wp-content/uploads/2023/10/cuarta-actualizacion-ea-sports-fc-24-portada-760x420.jpg.webp',
        'https://static.filehorse.com/screenshots/games/ea-sports-fc-25-screenshot-01.png',
        'https://www.operationsports.com/wp-content/uploads/2025/01/ea-fc-25-team-of-the-week-19-highlights-and-analysis-for-the-weeks-top-performers-and-one-player-ea-missed.png?fit=1200%2C675',
    ],
},
11: {
    id: 11,
    title: 'NBA 2K25',
    image: 'https://www.scotsman.com/jpim-static/image/2024/07/17/14/45/NBA-2K25.jpg?width=1200&enable=upscale',
    description: 'El simulador de baloncesto más popular, conocido por su jugabilidad realista y modos de juego variados.',
    releaseDate: '5 Septiembre 2024',
    developer: 'Visual Concepts',
    publisher: '2K Sports',
    rating: '4.3/5',
    genre: 'Deportes, Simulación',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, PC',
    features: ['Modo carrera', 'MyTeam', 'Partidos en línea', 'Gráficos realistas'],
    screenshots: [
        'https://static.filehorse.com/screenshots/games/nba-2k25-screenshot-01.png',
        'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2878980/ss_8e3db832678488ed1003fa41cc0ef9bd74d332e5.1920x1080.jpg?t=1754665445',
        'https://play-lh.googleusercontent.com/-UpObPqH4sQWImFWKai8MgoTJmkU9C5s_M-ghfJxlNRWLeTkKAGdfjmKXCdI2eZXNNs=w526-h296-rw',
    ],
},

};

// Componente para el encabezado con la imagen principal
const GameHeader = ({ game, isFavorite, toggleFavorite }) => (
  <ImageBackground 
    source={{ uri: game.image }}
    style={styles.heroImage}
  >
    <View style={styles.heroOverlay}>
      <Text style={styles.title}>{game.title}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.playButton} onPress={() => Linking.openURL('https://store.steampowered.com/?l=spanish')}>
          <Text style={styles.playButtonText}>Ver en tienda</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={toggleFavorite}
        >
          <Text style={styles.favoriteButtonText}>
            {isFavorite ? '❤️' : '🤍'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  </ImageBackground>
);

// Componente para la información básica del juego
const GameInfo = ({ game }) => (
  <View style={styles.detailsContainer}>
    <Text style={styles.description}>{game.description}</Text>
    
    <View style={styles.detailsRow}>
      <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>Lanzamiento</Text>
        <Text style={styles.detailValue}>{game.releaseDate}</Text>
      </View>
      <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>Desarrollador</Text>
        <Text style={styles.detailValue}>{game.developer}</Text>
      </View>
      <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>Calificación</Text>
        <Text style={styles.detailValue}>{game.rating}</Text>
      </View>
    </View>

    <View style={styles.detailsRow}>
      <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>Editor</Text>
        <Text style={styles.detailValue}>{game.publisher}</Text>
      </View>
      <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>Género</Text>
        <Text style={styles.detailValue}>{game.genre}</Text>
      </View>
      <View style={styles.detailItem}>
        <Text style={styles.detailLabel}>Plataformas</Text>
        <Text style={styles.detailValue}>{game.platforms}</Text>
      </View>
    </View>
  </View>
);

// Componente para las características del juego
const GameFeatures = ({ features }) => (
  <>
    <Text style={styles.sectionTitle}>Características</Text>
    <View style={styles.features}>
      {features.map((feature, index) => (
        <View key={index} style={styles.featureTag}>
          <Text style={styles.featureText}>{feature}</Text>
        </View>
      ))}
    </View>
  </>
);


// Componente para las capturas de pantalla
const GameScreenshots = ({ screenshots }) => (
  <>
    <Text style={styles.sectionTitle}>Capturas de pantalla</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.screenshotsContainer}>
      {screenshots.map((screenshot, index) => (
        <ImageBackground
          key={index}
          source={{ uri: screenshot }}
          style={styles.screenshot}
          imageStyle={styles.screenshotImage}
        />
      ))}
    </ScrollView>
  </>
);

// Componente principal
export default function Gdetalles({ route, navigation }) {
  const { gameId } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [game, setGame] = useState(null);

  useEffect(() => {
    // Simular carga de datos
    setTimeout(() => {
      const gameData = GAMES_DATA[gameId];
      if (gameData) {
        setGame(gameData);
        // Establecer título de la pantalla
        navigation.setOptions({ title: gameData.title });
      }
      setLoading(false);
    }, 500);
  }, [gameId]);

  const toggleFavorite = () => setIsFavorite(!isFavorite);

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#e50914" />
        <Text style={styles.loadingText}>Cargando juego...</Text>
      </View>
    );
  }

  if (!game) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>Juego no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <GameHeader 
        game={game} 
        isFavorite={isFavorite} 
        toggleFavorite={toggleFavorite} 
      />
      
      <GameInfo game={game} />

      <View style={styles.sectionContainer}>
        <GameFeatures features={game.features} />
      </View>

      <View style={styles.sectionContainer}>
        <GameScreenshots screenshots={game.screenshots} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141414',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    marginTop: 15,
    fontSize: 16,
  },
  errorText: {
    color: 'white',
    fontSize: 18,
  },
  heroImage: {
    height: 300,
    justifyContent: 'flex-end',
  },
  heroOverlay: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 20,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    backgroundColor: '#e50914',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    marginRight: 15,
  },
  playButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  favoriteButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsContainer: {
    padding: 20,
  },
  description: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 22,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  detailItem: {
    minWidth: '30%',
    marginBottom: 15,
  },
  detailLabel: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 5,
  },
  detailValue: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureTag: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 10,
    marginBottom: 10,
  },
  featureText: {
    color: 'white',
    fontSize: 12,
  },
  videoContainer: {
    height: 200,
    borderRadius: 10,
    overflow: 'hidden',
  },
  webview: {
    height: 200,
    backgroundColor: '#000',
  },
  screenshotsContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  screenshot: {
    width: width * 0.7,
    height: 150,
    marginRight: 15,
  },
  screenshotImage: {
    borderRadius: 10,
  },
});