import React from 'react';
import SvgIcon from '../SvgIcon';
import useTheme from 'misc/hooks/useTheme';

const Moon = ({
  color = 'default', // default | header | error | success | warning | info | <string>
  size = 32,
}) => {
  const { theme } = useTheme();
  const actualColor = theme.icon.color[color] || color;
  return (
    <SvgIcon
      style={{
        height: `${size}px`,
        width: `${size}px`,
      }}
      viewBox="0 0 24 24"
    >
      <g>
        <path
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.54 0 2.98-.41 4.23-1.12-3.12-1.15-5.23-4.15-5.23-7.88 0-3.73 2.11-6.73 5.23-7.88C14.98 2.41 13.54 2 12 2z"
          fill={actualColor}
        />
      </g>
    </SvgIcon>
  );
};

export default Moon;

