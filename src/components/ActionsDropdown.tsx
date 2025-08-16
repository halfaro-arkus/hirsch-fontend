import React from 'react';
import { Dropdown, Button, MenuProps } from 'antd';
import { DownOutlined, StarOutlined, StarFilled, EyeOutlined } from '@ant-design/icons';
import styles from './ActionsDropdown.module.scss';

interface ActionsDropdownProps {
  selectedRowKeys: React.Key[];
  users: Array<{ id: number; isFavorite: boolean }>;
  onToggleFavorites: (userIds: number[]) => void;
  onShowDetails: (userId: number) => void;
}

const ActionsDropdown: React.FC<ActionsDropdownProps> = ({
  selectedRowKeys,
  users,
  onToggleFavorites,
  onShowDetails
}) => {
  const selectedUsers = users.filter(user => selectedRowKeys.includes(user.id));
  const hasSelection = selectedRowKeys.length > 0;
  const singleSelection = selectedRowKeys.length === 1;

  const menuItems: MenuProps['items'] = [
    {
      key: 'toggle-favorites',
      icon: <StarOutlined />,
      label: 'Toggle Favorites',
      disabled: !hasSelection,
      onClick: () => {
        const userIds = selectedUsers.map(user => user.id);
        onToggleFavorites(userIds);
      },
    },
    {
      key: 'show-details',
      icon: <EyeOutlined />,
      label: 'Show Details',
      disabled: !singleSelection,
      onClick: () => {
        if (singleSelection) {
          const userId = selectedUsers[0].id;
          onShowDetails(userId);
        }
      },
    },
  ];

  return (
    <Dropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      placement="bottomRight"
      overlayClassName={styles.actionsDropdown}
    >
      <Button className={styles.actionsButton}>
        Actions <DownOutlined />
      </Button>
    </Dropdown>
  );
};

export default ActionsDropdown;
