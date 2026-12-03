import { Text, TextInput, View, type TextInputProps } from 'react-native'

interface TextFieldProps extends TextInputProps {
  label: string
  hint?: string
}

export function TextField({ label, hint, multiline, ...props }: TextFieldProps) {
  return (
    <View className="gap-1.5">
      <Text className="text-sm font-medium text-foreground">{label}</Text>
      <TextInput
        placeholderTextColor="#6f6a7d"
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        className={`rounded-xl border border-border bg-card px-4 text-base text-foreground focus:border-primary ${
          multiline ? 'min-h-[120px] py-3' : 'h-12'
        }`}
        {...props}
      />
      {hint && <Text className="text-xs text-muted-foreground">{hint}</Text>}
    </View>
  )
}
