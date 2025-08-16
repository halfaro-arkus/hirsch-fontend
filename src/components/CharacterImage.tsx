import React from 'react';
import { Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import styles from './CharacterImage.module.scss';

interface CharacterImageProps {
  imageUrl?: string;
  fullName: string;
  size?: number;
}

const CharacterImage: React.FC<CharacterImageProps> = ({ 
  imageUrl, 
  fullName, 
  size = 40 
}) => {
  if (imageUrl) {
    return (
      <img 
        src={imageUrl} 
        alt={fullName}
        className={`${styles.characterImage} ${styles.characterImageSize}`}
        style={{ '--image-size': `${size}px` } as React.CSSProperties}
      />
    );
  }

  return (
    <Avatar 
      size={size}
      icon={<UserOutlined />}
      className={styles.characterAvatar}
    />
  );
};

export default CharacterImage;
