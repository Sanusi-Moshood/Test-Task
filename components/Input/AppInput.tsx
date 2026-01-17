import { AppTheme } from '@/constants/theme';
import React from 'react';
import { View } from 'react-native';
import { HelperText, TextInput, useTheme } from 'react-native-paper';

interface AppInputProps {
  label: string;
  value?: string;
  placeholder?: string;
  supportingText?: string;
  error?: boolean;
  disabled?: boolean;
  leadingIcon?: string;
  trailingIcon?: string;
  onChangeText?: (text: string) => void;
}

export const AppInput = ({
  label,
  value,
  placeholder,
  supportingText,
  error,
  disabled,
  leadingIcon,
  trailingIcon,
  onChangeText,
}: AppInputProps) => {
  const theme = useTheme<AppTheme>();

  return (
    <View>
      <TextInput
        label={label}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        error={error}
        disabled={disabled}
        mode='flat'
        contentStyle={{ fontSize: 16 }}
        style={{
          maxWidth: 210,
          backgroundColor: 'transparent',
        }}
        underlineColor={'#FFFFFF'}
        activeUnderlineColor={error ? theme.colors.error : '#00FF77'}
        textColor={'#FFFFFF'}
        left={
          leadingIcon ? (
            <TextInput.Icon icon={leadingIcon} color={'#FFFFFF'} />
          ) : undefined
        }
        right={
          trailingIcon ? (
            <TextInput.Icon
              icon={trailingIcon}
              color={error ? theme.colors.error : '#FFFFFF'}
            />
          ) : undefined
        }
        theme={{
          ...theme,
          colors: {
            ...theme.colors,
            onSurfaceVariant: '#FFFFFF',
          },
          fonts: {
            ...theme.fonts,
            labelLarge: {
              ...theme.fonts.labelLarge,
              fontSize: 12,
            },
          },
        }}
      />
      {supportingText && (
        <HelperText type={error ? 'error' : 'info'} visible={!!supportingText}>
          {supportingText}
        </HelperText>
      )}
    </View>
  );
};
