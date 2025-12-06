import { Layout, Menu, theme } from "antd"
import { GiftOutlined } from "@ant-design/icons"
import type { FC } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import type { ItemType, MenuItemType } from "antd/es/menu/interface"

const { Header, Content, Footer } = Layout

const items: ItemType<MenuItemType>[] = [
  {
    key: "/",
    label: <Link to="/">Advent of Code</Link>,
    icon: <GiftOutlined />,
  },
  ...Array.from({ length: 12 }).map((_, index) => ({
    key: `/day/${index + 1}`,
    label: <Link to={`/day/${index + 1}`}>{`Day ${index + 1}`}</Link>,
  })),
]

export const AppLayout: FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG, marginXL, paddingLG },
  } = theme.useToken()

  const location = useLocation()

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: "0 48px" }}>
        <div
          style={{
            background: colorBgContainer,
            minHeight: 300,
            padding: paddingLG,
            borderRadius: borderRadiusLG,
            marginTop: marginXL,
          }}
        >
          <Outlet />
        </div>
      </Content>
      <Footer style={{ textAlign: "center" }}>Footer</Footer>
    </Layout>
  )
}
