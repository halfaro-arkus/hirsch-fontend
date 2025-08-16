import React from 'react';
import { Dropdown, MenuProps } from 'antd';
import { 
  StarOutlined, 
  StarFilled, 
  EyeOutlined, 
  MoreOutlined 
} from '@ant-design/icons';
import styles from './ContextMenu.module.scss';

interface ContextMenuProps {
  user: {
    id: number;
    fullName: string;
    isFavorite: boolean;
  };
  onToggleFavorite: (userId: number) => void;
  onShowDetails: (userId: number) => void;
  children: React.ReactNode;
}

const ContextMenu: React.FC<ContextMenuProps> = ({
  user,
  onToggleFavorite,
  onShowDetails,
  children
}) => {
  const menuItems: MenuProps['items'] = [
    {
      key: 'toggle-favorite',
              icon: user.isFavorite ? <StarOutlined /> : <StarFilled className={styles.favoriteStar} />,
      label: user.isFavorite ? 'Remove from Favorites' : 'Add to Favorites',
      onClick: () => onToggleFavorite(user.id),
    },
    {
      key: 'show-details',
      icon: <EyeOutlined />,
      label: 'Show Details',
      onClick: () => onShowDetails(user.id),
    },
  ];

  return (
    <Dropdown
      menu={{ items: menuItems }}
      trigger={['contextMenu']}
      placement="bottomRight"
      overlayClassName={styles.contextMenu}
    >
      {children}
    </Dropdown>
  );
};

export default ContextMenu;
