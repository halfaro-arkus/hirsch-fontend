import React from 'react';
import { Modal, Descriptions, Avatar, Tag, Spin } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { User } from '../types/user';
import styles from './CharacterDetailsModal.module.scss';

interface CharacterDetailsModalProps {
  visible: boolean;
  character: User | null;
  loading: boolean;
  onClose: () => void;
}

const CharacterDetailsModal: React.FC<CharacterDetailsModalProps> = ({
  visible,
  character,
  loading,
  onClose
}) => {
  if (!character) return null;

  return (
    <Modal
      title={
        <div className={styles.modalTitle}>
          <span>Character Details</span>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      className={styles.characterModal}
    >
      {loading ? (
        <div className={styles.loadingContainer}>
          <Spin size="large" />
          <p>Loading character details...</p>
        </div>
      ) : (
        <div className={styles.characterContent}>
          <div className={styles.characterHeader}>
            {character.imageUrl ? (
              <img 
                src={character.imageUrl} 
                alt={character.fullName}
                className={styles.characterImage}
              />
            ) : (
              <Avatar 
                size={80}
                icon={<UserOutlined />}
                className={styles.characterAvatar}
              />
            )}
            <div className={styles.characterInfo}>
              <h2 className={styles.characterName}>{character.fullName}</h2>
              {character.hirschLabel && (
                <Tag color="red" className={styles.hirschTag}>HIRSCH</Tag>
              )}
            </div>
          </div>

          <Descriptions 
            column={1} 
            bordered 
            className={styles.characterDetails}
          >
            <Descriptions.Item label="Full Name" className={styles.detailItem}>
              {character.fullName}
            </Descriptions.Item>
            
            <Descriptions.Item label="Origin" className={styles.detailItem}>
              {character.locationOrigin || 'Unknown'}
            </Descriptions.Item>
            
            <Descriptions.Item label="Species" className={styles.detailItem}>
              {character.species || 'Unknown'}
            </Descriptions.Item>
            
            <Descriptions.Item label="Status" className={styles.detailItem}>
              <Tag 
                color={character.status === 'Alive' ? 'green' : 'red'}
                className={styles.statusTag}
              >
                {character.status || 'Unknown'}
              </Tag>
            </Descriptions.Item>
            
            <Descriptions.Item label="Episodes Count" className={styles.detailItem}>
              {character.episodesCount || 0}
            </Descriptions.Item>
            
            <Descriptions.Item label="Created Date" className={styles.detailItem}>
              {new Date(character.createdDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </Descriptions.Item>
            
            <Descriptions.Item label="Favorite" className={styles.detailItem}>
              <Tag 
                color={character.isFavorite ? 'gold' : 'default'}
                className={styles.favoriteTag}
              >
                {character.isFavorite ? '⭐ Favorite' : '☆ Not Favorite'}
              </Tag>
            </Descriptions.Item>
          </Descriptions>
        </div>
      )}
    </Modal>
  );
};

export default CharacterDetailsModal;
