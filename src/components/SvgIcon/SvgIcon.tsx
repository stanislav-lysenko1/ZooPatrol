import React from 'react'

import { SvgProps } from 'react-native-svg'

import { ICONS, IconName } from '@/assets/icons'

type SvgIconsProps = {
  name: IconName
  size?: number
  color?: string
} & SvgProps

export const SvgIcon = React.memo(
  ({ size, name, width, height, fill, color, ...props }: SvgIconsProps) => {
    const Icon = ICONS[name]

    if (!Icon) {
      console.warn(`Icon "${name}" not found`)

      return null
    }

    return (
      <Icon
        width={width ?? size}
        height={height ?? size}
        color={color}
        {...props}
        {...(fill !== undefined && { fill })}
      />
    )
  },
)
