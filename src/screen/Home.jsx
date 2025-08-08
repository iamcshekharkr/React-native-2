import React from 'react';
import { View, FlatList, StyleSheet, Dimensions, Text } from 'react-native';
import Video from 'react-native-video'; // use 'expo-av' for Expo

const screenWidth = Dimensions.get('window').width;

const videoData = [
  {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  },
   {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  }, {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  }, {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  }, {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  }, {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  }, {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  }, {
    id: '1',
    type: 'video',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    id: '2',
    type: 'video',
    url: 'https://www.w3schools.com/html/movie.mp4',
  },
];

const App = () => {
  const renderItem = ({ item }) => {
    return (
      <View style={styles.videoContainer}>
        <Video
          source={{ uri: item.url }}
          style={styles.video}
          resizeMode="cover"
          controls
          paused={false} // Autoplay (set to true to pause by default)
        />
      </View>
    );
  };

  return (


    <View>

    <FlatList
      data={videoData}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
    />
    <Text>close video</Text>
   </View>

  
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
  },
  videoContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  video: {
    width: screenWidth,
    height: 250,
    backgroundColor: '#000',
  },
});

export default App;
