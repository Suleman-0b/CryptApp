import { View } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';

export type BoxedIconProps = {
  name: typeof Ionicons.defaultProps;
  backgroundColor: string;
}

const Boxicon = ({ name, backgroundColor }: BoxedIconProps) => {
  return (
    <View style={{backgroundColor,borderRadius:5, margin:5,padding:4}}>
          <Ionicons name={name} size={22} color='white' />
    </View>
  )
}

export default Boxicon