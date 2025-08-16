import React, { useEffect, useState } from 'react';
import { 
  Table, 
  Input, 
  Button, 
  Space, 
  Pagination, 
  Select, 
  Avatar, 
  Tag, 
  message, 
  Typography,
  Card,
  Row,
  Col,
  Modal
} from 'antd';
import { 
  SearchOutlined, 
  StarFilled, 
  StarOutlined,
  UserOutlined,
  DownOutlined,
  LogoutOutlined,
  UserAddOutlined
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUsersList, toggleUserFavorite, fetchUserDetails } from '../store/actions/userActions';
import { logoutUser } from '../store/actions/authActions';
import { setSearchTerm, setCurrentPage, setItemsPerPage, clearRegistrationState } from '../store/slices/userSlice';
import { User } from '../types/user';
import CharacterImage from '../components/CharacterImage';
import CharacterDetailsModal from '../components/CharacterDetailsModal';
import ContextMenu from '../components/ContextMenu';
import ActionsDropdown from '../components/ActionsDropdown';
import UserRegistrationForm from '../components/UserRegistrationForm';
import { useSignalR } from '../hooks/useSignalR';
import styles from './UsersList.module.scss';

const { Title, Text } = Typography;
const { Option } = Select;

const UsersList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { 
    users, 
    totalItems, 
    currentPage, 
    itemsPerPage, 
    totalPages, 
    loading, 
    error, 
    searchTerm,
    selectedUser,
    selectedUserLoading,
    selectedUserError
  } = useAppSelector((state) => state.users);

  const [searchValue, setSearchValue] = useState(searchTerm);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);

  // Hook de SignalR para sincronización en tiempo real
  const { isConnected: signalRConnected } = useSignalR();

  // Cargar datos del backend cuando se monte el componente
  useEffect(() => {
    console.log('🔄 useEffect ejecutándose con:', { currentPage, itemsPerPage, searchTerm });
    dispatch(fetchUsersList({ page: currentPage, itemsPerPage, search: searchTerm }));
  }, [dispatch, currentPage, itemsPerPage, searchTerm]);

  // Log del estado actual
  useEffect(() => {
    console.log('📊 Estado actual del componente:', {
      users,
      totalItems,
      currentPage,
      itemsPerPage,
      loading,
      error,
      searchTerm
    });
  }, [users, totalItems, currentPage, itemsPerPage, loading, error, searchTerm]);

  // Mostrar mensaje de error si existe
  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleSearch = () => {
    dispatch(setSearchTerm(searchValue));
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  const handleItemsPerPageChange = (value: number) => {
    dispatch(setItemsPerPage(value));
  };

  const handleToggleFavorite = async (userId: number) => {
    try {
      const updatedUser = await dispatch(toggleUserFavorite(userId)).unwrap();
      console.log('🔄 Usuario actualizado en el componente:', updatedUser);
      message.success('Favorito actualizado');
    } catch (error) {
      message.error('Error al actualizar favorito');
    }
  };

  const handleSelectChange = (selectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      message.success('Sesión cerrada exitosamente');
    } catch (error) {
      message.error('Error al cerrar sesión');
    }
  };

  const handleShowDetails = async (userId: number) => {
    try {
      await dispatch(fetchUserDetails(userId)).unwrap();
      setModalVisible(true);
    } catch (error) {
      message.error('Error al cargar detalles del usuario');
    }
  };

  const handleToggleFavorites = async (userIds: number[]) => {
    try {
      for (const userId of userIds) {
        await dispatch(toggleUserFavorite(userId)).unwrap();
      }
      message.success('Favoritos actualizados correctamente');
    } catch (error) {
      message.error('Error al actualizar favoritos');
    }
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const getFavoritesCount = () => {
    if (!users || !Array.isArray(users)) {
      return 0;
    }
    return users.filter(user => user.isFavorite).length;
  };

  const columns = [
    {
      title: '',
      dataIndex: 'selection',
      key: 'selection',
      width: 50,
      render: () => null,
    },
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      render: (id: number) => (
        <div className={styles.characterCell}>
          <CharacterImage 
            fullName={`User ${id}`}
            size={32}
          />
          {id}
        </div>
      ),
    },
         {
       title: 'Full Name',
       dataIndex: 'fullName',
       key: 'fullName',
       render: (fullName: string, record: User) => (
         <div className={styles.characterInfo}>
           <div className={styles.characterName}>{fullName}</div>
           {record.hirschLabel && (
             <Tag color="red" className={styles.hirschTag}>HIRSCH</Tag>
           )}
         </div>
       ),
     },
    {
      title: 'Location Origin',
      dataIndex: 'locationOrigin',
      key: 'locationOrigin',
    },
    {
      title: 'Favorites',
      dataIndex: 'isFavorite',
      key: 'isFavorite',
      width: 100,
      render: (isFavorite: boolean, record: User) => (
        <ContextMenu
          user={record}
          onToggleFavorite={handleToggleFavorite}
          onShowDetails={handleShowDetails}
        >
          <Button
            type="text"
                         icon={isFavorite ? <StarFilled className={styles.favoriteStar} /> : <StarOutlined />}
            onClick={() => handleToggleFavorite(record.id)}
            className={styles.favoriteButton}
          />
        </ContextMenu>
      ),
    },
    {
      title: 'Created Date',
      dataIndex: 'createdDate',
      key: 'createdDate',
      render: (date: string) => new Date(date).toLocaleString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: handleSelectChange,
  };

  return (
    <div className={styles.usersListContainer}>
      <Card className={styles.headerCard}>
        {/* Header con botón de logout */}
        <Row justify="space-between" align="middle" className={styles.headerRow}>
          <Col>
            <Title level={4} className={styles.headerTitle}>
              Hirsch Frontend - Dashboard
            </Title>
          </Col>
          <Col>
            <Button 
              type="primary" 
              danger 
              icon={<LogoutOutlined />}
              onClick={handleLogout}
            >
              Cerrar Sesión
            </Button>
          </Col>
        </Row>

        <Row justify="space-between" align="middle" className={styles.searchRow}>
          <Col>
            <Space>
              <Input
                placeholder="Search in this group"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onPressEnter={handleSearch}
                className={styles.searchInput}
                prefix={<SearchOutlined />}
              />
              <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
                Search
              </Button>
            </Space>
          </Col>
          <Col>
            <Space>
                             <Button
                 type="primary"
                 icon={<UserAddOutlined />}
                 onClick={() => {
                   dispatch(clearRegistrationState());
                   setShowRegistrationForm(true);
                 }}
                 className={styles.addUserButton}
               >
                 Agregar Usuario
               </Button>
              <ActionsDropdown
                selectedRowKeys={selectedRowKeys}
                users={users}
                onToggleFavorites={handleToggleFavorites}
                onShowDetails={handleShowDetails}
              />
            </Space>
          </Col>
        </Row>

                 <Title level={3} className={styles.titleSection}>
           Persons Groups - Everyone
           {users && users.length > 0 && (
             <Text className={styles.titleText}>
               ({users.length} usuarios cargados)
             </Text>
           )}
           <div className={styles.signalRStatus}>
             <Text type="secondary" className={styles.statusText}>
               {signalRConnected ? '🟢 Conectado en tiempo real' : '🔴 Desconectado'}
             </Text>
           </div>
         </Title>

        {!loading && (!users || users.length === 0) ? (
          <div className={styles.noDataContainer}>
            <Text type="secondary" className={styles.noDataText}>
              {error ? 'Error al cargar usuarios' : 'No hay usuarios disponibles'}
            </Text>
            {error && (
              <div className={styles.retryContainer}>
                <Button type="primary" onClick={() => dispatch(fetchUsersList({ page: 1, itemsPerPage: 25 }))} className={styles.retryButton}>
                  Reintentar
                </Button>
              </div>
            )}
          </div>
        ) : (
          <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={users || []}
            loading={loading}
            pagination={false}
            rowKey="id"
            size="middle"
            scroll={{ y: 400 }}
            className={styles.usersTable}
          />
        )}

        {users && users.length > 0 && (
          <Row justify="space-between" align="middle" className={styles.paginationRow}>
            <Col>
              <Text>{totalItems || 0} items</Text>
            </Col>
            <Col>
              <Pagination
                current={currentPage}
                total={totalItems || 0}
                pageSize={itemsPerPage}
                onChange={handlePageChange}
                showSizeChanger={false}
                showQuickJumper
                showTotal={(total, range) => 
                  `${range[0]}-${range[1]} of ${total} items`
                }
              />
            </Col>
            <Col>
              <Space>
                <Text>{itemsPerPage} / page</Text>
                <Select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className={styles.pageSizeSelect}
                >
                  <Option value={10}>10</Option>
                  <Option value={25}>25</Option>
                  <Option value={50}>50</Option>
                  <Option value={100}>100</Option>
                </Select>
              </Space>
            </Col>
          </Row>
        )}

        {users && users.length > 0 && (
          <div className={styles.favoritesCounter}>
            <Text strong className={styles.counterText}>Favorites Count: {getFavoritesCount()}</Text>
          </div>
        )}
      </Card>
      
      {/* Modal de detalles del personaje */}
      <CharacterDetailsModal
        visible={modalVisible}
        character={selectedUser}
        loading={selectedUserLoading}
        onClose={handleCloseModal}
      />

      {/* Modal de registro de usuario */}
      <Modal
        title="Registrar Nuevo Usuario"
        open={showRegistrationForm}
        onCancel={() => setShowRegistrationForm(false)}
        footer={null}
        width={600}
        destroyOnClose
      >
        <UserRegistrationForm
          onSuccess={() => {
            setShowRegistrationForm(false);
            // Recargar la lista de usuarios
            dispatch(fetchUsersList({ page: 1, itemsPerPage: 25 }));
          }}
          onCancel={() => setShowRegistrationForm(false)}
        />
      </Modal>
    </div>
  );
};

export default UsersList;
