import { Pressable} from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from 'expo-router';

export default function BackHambugger() {
    const navigation = useNavigation();
  return (
    <Pressable onPress={() => navigation.goBack()}>
      <Ionicons name="arrow-back-outline" size={24} color="black" />
    </Pressable>
  )
}
