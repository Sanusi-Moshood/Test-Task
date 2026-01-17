import { AppInput } from '@/components/Input/AppInput';
import { ScrollView } from 'react-native';

export const InputTestScreen = () => {
  return (
    <ScrollView
      contentContainerStyle={{
        padding: 24,
        gap: 24,
      }}
    >
      {/* Default */}
      <AppInput label='Label' value='Input' supportingText='Supporting text' />

      {/* Focused  */}
      <AppInput label='Label' value='Input' supportingText='Supporting text' />

      {/* Error */}
      <AppInput
        label='Label'
        value='Input'
        supportingText='Supporting text'
        error
        trailingIcon='alert-circle'
      />

      {/* Placeholder */}
      <AppInput
        label='Label'
        placeholder='Placeholder'
        supportingText='Supporting text'
      />

      {/* Search input */}
      <AppInput
        label='Label'
        placeholder='Placeholder'
        supportingText='Supporting text'
        leadingIcon='magnify'
        trailingIcon='close'
      />
    </ScrollView>
  );
};
