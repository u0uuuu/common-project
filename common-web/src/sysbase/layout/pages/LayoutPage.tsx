import { useState } from "react";
import { MenuUnfoldOutlined, MenuFoldOutlined } from "@ant-design/icons";
import {
  Button,
  Drawer,
  Flex,
  Layout as AntdLayout,
  theme,
  Watermark,
} from "antd";
import { useLocation, useOutlet } from "react-router-dom";
import { Grid } from "antd";
import { SystemTitle } from "../components/SystemTitle";
import { SidebarMenu } from "../components/menu/SidebarMenu";
import { TopRightBar } from "../components/TopBar";
import { Breadcrumb } from "../components/Breadcrumb";
import { Tabbars } from "../components/Tabbars";
import { useSystemThemeStore } from "../../modules/config/stores/useSystemThemeStore";
import { TopbarMenu } from "../components/menu/TopbarMenu";
import { MixSideMenu } from "../components/menu/MixSideMenu";
import { MixTopMenu } from "../components/menu/MixTopMenu";
import { OneMenu } from "../components/menu/OneMenu";
import { AnimatePresence, motion } from "motion/react";

const { useBreakpoint } = Grid;
const { Header, Sider, Content, Footer } = AntdLayout;

export function LayoutPage() {
  const sidebarMenuLayout = useSystemThemeStore((s) => s.menuLayout);
  const showTabbars = useSystemThemeStore((s) => s.showTabbars);
  const showBreadcrumb = useSystemThemeStore((s) => s.showBreadcrumb);
  const showFooter = useSystemThemeStore((s) => s.showFooter);
  const watermark = useSystemThemeStore((s) => s.watermark);
  const sidebarMenuWidth = useSystemThemeStore((s) => s.menuWidth);
  const sidebarMenuCollapsedWidth = useSystemThemeStore(
    (s) => s.menuCollapsedWidth,
  );

  const location = useLocation();
  const outlet = useOutlet();

  const [collapsed, setCollapsed] = useState(false);
  const { token } = theme.useToken();

  const screens = useBreakpoint();

  // console.log("LayoutPage");

  return (
    <>
      {screens.lg == false && (
        <Drawer
          open={!collapsed}
          size={1000}
          placement={"left"}
          // styles={{ body: { padding: 0, backgroundColor: "#001529" } }}
          closable={{ placement: "end" }}
          onClose={() => setCollapsed(true)}
        >
          <SidebarMenu />
        </Drawer>
      )}

      <Watermark content={watermark}>
        <AntdLayout style={{ height: "100vh", overflow: "hidden" }}>
          {/* 侧边菜单 */}
          {screens.lg && sidebarMenuLayout == "Left" && (
            <Sider
              width={sidebarMenuWidth}
              style={{
                height: "100%",
                overflowY: "auto",
                overflowX: "hidden",
                boxShadow: token.boxShadowTertiary,
                position: "relative",
                zIndex: 0,
                scrollbarWidth: "thin",
                scrollbarColor: "#eaeaea transparent",
              }}
              trigger={null}
              collapsible
              collapsedWidth={sidebarMenuCollapsedWidth}
              collapsed={collapsed}
              theme="light"
            >
              {/* 系统标题 */}
              <SystemTitle collapsed={collapsed} />

              {/* 菜单 */}
              <SidebarMenu />
            </Sider>
          )}

          {screens.lg && sidebarMenuLayout == "Left-Top" && (
            <Sider
              width={sidebarMenuWidth}
              style={{
                height: "100%",
                overflowY: "auto",
                overflowX: "hidden",
                boxShadow: token.boxShadowTertiary,
                position: "relative",
                zIndex: 0,
                scrollbarWidth: "thin",
                scrollbarColor: "#eaeaea transparent",
              }}
              trigger={null}
              collapsible
              collapsedWidth={sidebarMenuCollapsedWidth}
              collapsed={collapsed}
              theme="light"
            >
              {/* 系统标题 */}
              <SystemTitle />

              {/* 菜单 */}
              <MixSideMenu />
            </Sider>
          )}
          <AntdLayout>
            <Header
              style={{
                paddingLeft: 8,
                paddingRight: 16,
                background: token.colorBgContainer,
                boxShadow: token.boxShadowTertiary,
                position: "relative",
                zIndex: "2",
              }}
            >
              <Flex
                style={{ height: "100%" }}
                justify="space-between"
                align="center"
              >
                {/* 系统标题 */}
                {/* {sidebarMenuLayout == "Top" && <SystemTitle />} */}

                {/* 左侧按钮 */}
                <Flex align="center" gap={10}>
                  {/* 折叠按钮 */}
                  {sidebarMenuLayout == "Left" && (
                    <Button
                      type="text"
                      icon={
                        collapsed ? (
                          <MenuUnfoldOutlined />
                        ) : (
                          <MenuFoldOutlined />
                        )
                      }
                      onClick={() => setCollapsed(!collapsed)}
                      style={{
                        fontSize: "20px",
                        width: 36,
                        height: 36,
                      }}
                    />
                  )}

                  {/* 面包屑 */}
                  {showBreadcrumb && <Breadcrumb />}

                  {/* 弹出菜单 */}
                  {sidebarMenuLayout == "Left-Top" && <OneMenu />}

                  {/* 横向菜单 */}
                  {sidebarMenuLayout == "Top" && <TopbarMenu />}

                  {/* 横向菜单 */}
                  {sidebarMenuLayout == "Left-Top" && <MixTopMenu />}
                </Flex>

                {/* 右侧按钮 */}
                <Flex>
                  <TopRightBar />
                </Flex>
              </Flex>
            </Header>
            <Content style={{ minWidth: 0, minHeight: 0, overflow: "hidden" }}>
              <Flex
                vertical
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: 0,
                }}
              >
                {/* {showTabbars && (
                  <Flex flex="0 0 auto">
                    <Tabbars />
                  </Flex>
                )} */}

                <div
                  style={{
                    flex: "1 1 0",
                    minWidth: 0,
                    minHeight: 0,
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={location.pathname}
                      initial={{
                        opacity: 0,
                        x: 30,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.2,
                          ease: "easeOut",
                        },
                      }}
                      exit={{
                        opacity: 0,
                        x: -30,
                        transition: {
                          duration: 0.2,
                          ease: "easeIn",
                        },
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                        minWidth: 0,
                        minHeight: 0,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {outlet}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Flex>
            </Content>
            {/* <Content>
              <Flex vertical style={{ width: "100%", height: "100%" }}>
                {showTabbars && (
                  <Flex flex={"0 0 auto"}>
                    <Tabbars />
                  </Flex>
                )}
                <Flex flex={"1 0 0"} style={{ overflow: "hidden" }}>
                  <Outlet />
                </Flex>
              </Flex>
            </Content> */}
            {/* {showFooter && (
              <Footer
                style={{
                  padding: 10,
                  // height: "30px",
                  backgroundColor: token.colorBgContainer,
                  boxShadow: token.boxShadowTertiary,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                2026-2030 Powered By G00d-X
              </Footer>
            )} */}
          </AntdLayout>
        </AntdLayout>
      </Watermark>
    </>
  );
}
