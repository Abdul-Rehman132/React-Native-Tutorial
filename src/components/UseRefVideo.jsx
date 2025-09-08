import { View, Text, Button, StyleSheet } from 'react-native'
import React, { useRef, useState } from 'react'
import Video from 'react-native-video'

const UseRefVideo = () => {
  const video = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePress = () => {
    setIsPlaying(prev => !prev);
  };

  return (
    <View style={styles.container}>
      <Button title={isPlaying ? 'Pause' : 'Play'} onPress={handlePress} />
      <Video
        ref={video}
        source={{ uri: 'https://tse3.mm.bing.net/th/id/OVP.JXww0fceWKMx-Q5UocsfZgHgFo?pid=Api&h=360&w=480&c=7&rs=1' }}
        paused={!isPlaying}
        resizeMode="contain"
        repeat={true}
        style={styles.video}
        onError={(e) => console.log('Video Error', e)}
      />
    </View>
  );
};

export default UseRefVideo;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  video: { 
    width: 300,
    height: 200,
    marginTop: 20,
    backgroundColor: 'black'
  }, 
});
