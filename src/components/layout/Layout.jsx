import React, { useState } from 'react';
import {
  CalendarOutlined,
  GlobalOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ReadOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme } from 'antd';
import { NavLink, Outlet } from 'react-router-dom';
const { Header, Sider, Content } = Layout;
const LayoutPage = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <Layout>
      <Sider style={{height:"100vh"}} trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              icon: <GlobalOutlined />,
              label: <NavLink to={"countries"}>Countries</NavLink>,
            },
            {
              key: '2',
              icon: <TeamOutlined/>,
              label: <NavLink to={"tourandcities"}>Tour and Cities</NavLink>,
            },
            {
              key: '3',
              icon: <CalendarOutlined />,
              label: <NavLink to={"tourpaketlar"}>Tour paketlar</NavLink>,
            },
            {
              key: '4',
              icon: <ReadOutlined />,
              label: <NavLink to={"hotel"}>Hotel</NavLink>,
            },
            {
              key: '5',
              icon: <ReadOutlined />,
              label: <NavLink to={"destination"}>Destination</NavLink>,
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            height: "80vh",
            overflowY: "scroll",
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet/>
        </Content>
      </Layout>
    </Layout>
  );
};
export default LayoutPage;