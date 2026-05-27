import React from 'react';
import {
  TouchableOpacity,
  Text,
  TouchableOpacityProps,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import {
  FontSize,
  Radius,
  Shadow,
} from '../../styles/theme';

interface Props extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
}

export function ButtonEmprestimos({
  title,
  loading = false,
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      {...rest}
      disabled={loading}
      style={[
        {
          marginTop: 24,
          borderRadius: Radius.xl,
          overflow: 'hidden',
          ...Shadow.btn,
          opacity: loading ? 0.6 : 1,
        },
      ]}
    >
      <LinearGradient
        colors={['#ff3554', '#8f061d']}
        style={{
          height: 52,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontSize: FontSize.md,
            fontWeight: '700',
          }}
        >
          {loading ? 'Calculando...' : title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}