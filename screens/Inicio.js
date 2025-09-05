// screens/Inicio.js
import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  ImageBackground,
  Dimensions,
  FlatList,
  Linking 
} from 'react-native';

const { width: viewportWidth } = Dimensions.get('window');

// Datos de ejemplo - en una app real estos vendrían de una API
const featuredGames = [
    {
        id: 1,
        title: 'The Witcher 3',
        image: 'https://assets.nintendo.com/image/upload/q_auto/f_auto/ncom/software/switch/70010000033071/3f7ee6aa3482b514bd443e116022b038a9728f017916ed37da3f09f731a7d5f2',
        description: 'Un juego de rol de mundo abierto',
        rating: 4.8,
        category: 'RPG'
    },
    {
        id: 2,
        title: 'Grand Theft Auto V',
        image: 'https://fotografias-neox.atresmedia.com/clipping/cmsimages02/2018/03/22/214242C7-0A58-4B9D-AA24-7E92E1C31C94/98.jpg?crop=1920,1080,x0,y0&width=1900&height=1069&optimize=high&format=webply',
        description: 'Acción y aventura en una ciudad abierta',
        rating: 4.7,
        category: 'Acción'
    },
    {
        id: 3,
        title: 'Minecraft',
        image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000000964/a28a81253e919298beab2295e39a56b7a5140ef15abdb56135655e5c221b2a3a',
        description: 'Construye y explora mundos infinitos',
        rating: 4.9,
        category: 'Sandbox'
    }
];

const categories = [
  { id: 1, name: 'Acción', games: [
    { id: 4, title: 'Call of Duty', image: 'https://media.vandal.net/m/78025/call-of-duty-mobile-2019102104887_1.jpg' },
    { id: 5, title: 'Battlefield', image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1517290/capsule_616x353.jpg?t=1755529340' },
    { id: 6, title: 'Doom', image: 'https://m.media-amazon.com/images/M/MV5BOWEwNThjODUtYTkyZS00MmNmLTk1Y2EtOGU1YTg0NmNmNjYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
  ]},
  { id: 2, name: 'Aventura', games: [
    { id: 7, title: 'Uncharted', image: 'https://i0.wp.com/gamingrespawn.com/wp-content/uploads/2022/06/uncharted-hub-legacy-thieves-keyart-16x9-en-17sept21.webp?fit=1920%2C1080&ssl=1' },
    { id: 8, title: 'Tomb Raider', image: 'https://cdn1.epicgames.com/salesEvent/salesEvent/EGS_TombRaiderGAMEOFTHEYEAREDITION_CrystalDynamics_S1_2560x1440-0c41fcc8db62992e8d098d304b2277f8' },
    { id: 9, title: 'Assassin\'s Creed', image: 'https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/5dA78458QCHaC4f5mYPGzH/c9848a87ed283ed63b8df617cb8eac38/ac-jade-box-no-crest.jpg' },
  ]},
  { id: 3, name: 'Deportes', games: [
    { id: 10, title: 'FC 25', image: 'https://assets.goal.com/images/v3/blt178d34156522b281/GOAL%20-%20Blank%20WEB%20-%20Facebook%20-%202024-07-17T151013.046.jpg?auto=webp&format=pjpg&width=3840&quality=60' },
    { id: 11, title: 'NBA 2K25', image: 'https://www.scotsman.com/jpim-static/image/2024/07/17/14/45/NBA-2K25.jpg?width=1200&enable=upscale' },
    { id: 12, title: 'Rocket League', image: 'https://us-west-2-epicgames.graphassets.com/cm84mjx3f0a0j08n79wol8l1l/resize=fit:clip,height:720,width:1280/quality=value:50/output=format:webp/cmdsjlfv2m8ll07of4tgz3o8q' },
  ]},
];

export default function Inicio({ navigation }) {
  const renderFeaturedItem = ({ item }) => {
    return (
      <TouchableOpacity 
        onPress={() => navigation.navigate('GameDetails', { gameId: item.id })}
        style={styles.featuredItemContainer}
      >
        <ImageBackground 
          source={{ uri: item.image }}
          style={styles.featuredImage}
          imageStyle={styles.featuredImageStyle}
        >
          <View style={styles.featuredInfo}>
            <Text style={styles.featuredTitle}>{item.title}</Text>
            <Text style={styles.featuredDescription}>{item.description}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>⭐ {item.rating}</Text>
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Sección de juegos destacados */}
        <Text style={styles.sectionTitle}>Juegos Destacados</Text>
        <FlatList
          data={featuredGames}
          renderItem={renderFeaturedItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.featuredList}
          contentContainerStyle={styles.featuredListContent}
        />

        {/* Categorías */}
        {categories.map(category => (
          <View key={category.id} style={styles.categoryContainer}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryTitle}>{category.name}</Text>
             
            </View>
            
            <FlatList
              data={category.games}
              horizontal
              keyExtractor={(game) => game.id.toString()}
              renderItem={({ item: game }) => (
                <TouchableOpacity 
                  style={styles.gameCard}
                  onPress={() => navigation.navigate('GameDetails', { gameId: game.id })}
                >
                  <ImageBackground 
                    source={{ uri: game.image }}
                    style={styles.gameImage}
                    imageStyle={styles.gameImageStyle}
                  >
                    <View style={styles.gameTitleContainer}>
                      <Text style={styles.gameTitle} numberOfLines={1}>{game.title}</Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              )}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        ))}
         <TouchableOpacity 
                onPress={() => Linking.openURL('https://store.steampowered.com/?l=spanish')}
              style={styles.bttonall}>
                <Text style={styles.textbttonall}>Ver toda la tienda</Text>
              </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141414',
  },
  scrollView: {
    flex: 1,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 15,
  },
  featuredList: {
    marginBottom: 30,
  },
  featuredListContent: {
    paddingHorizontal: 15,
  },
  featuredItemContainer: {
    width: viewportWidth * 0.8,
    marginRight: 15,
  },
  featuredImage: {
    height: 250,
    justifyContent: 'flex-end',
    borderRadius: 10,
    overflow: 'hidden',
  },
  featuredImageStyle: {
    borderRadius: 10,
  },
  featuredInfo: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 15,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  featuredTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featuredDescription: {
    color: 'white',
    fontSize: 14,
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  ratingText: {
    color: 'gold',
    fontWeight: 'bold',
  },
  categoryContainer: {
    marginBottom: 25,
    paddingHorizontal: 15,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAll: {
    color: '#e50914',
    fontSize: 14,
  },
  gameCard: {
    width: 170,
    height: 180,
    marginRight: 15,
  },
  gameImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  gameImageStyle: {
    borderRadius: 5,
  },
  gameTitleContainer: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 5,
  },
  gameTitle: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
  },
  bttonall: {
    alignItems: 'center',
    backgroundColor: '#e50914',
    padding: 10,
    borderRadius: 5,
    margin: 20,
    marginTop: 0,
  },
  textbttonall: {
    color: 'white',
    fontWeight: 'bold',
  },
});