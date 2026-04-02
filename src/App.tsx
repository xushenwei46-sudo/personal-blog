import React, { useState, useEffect } from 'react'; // 导入 useEffect
import styles from './App.module.css'; // CSS Module 导入
import Header from './components/Header';
import Nav from './components/Nav';
import MainContent from './components/MainContent';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { ThemeProvider, useTheme } from './context/ThemeContext';// 引入 Provider

const App: React.FC = () => {

  const [blogTitle] = useState<string>("我的技术博客");

  // 定义接收邮箱的处理函数
  const handleSubscribe = (email: string) => {
    console.log("App 组件收到了订阅邮箱:", email);
    // 这里可以添加发送到后端的逻辑
    alert(`感谢订阅！邮箱 ${email} 已收到。`);
  };

// 内部组件，用于监听主题并修改 body 类名
const ThemeWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();

  useEffect(() => {
    // 将主题类名添加到 body 上
    document.body.className = theme;
  }, [theme]);

  return <>{children}</>;
};

  return (
    // 使用 Grid 布局构建页面骨架
    <ThemeProvider>
      <ThemeWrapper>
    <div className={styles.pageLayout}>
       <Header title={blogTitle} />
      <Nav/>
      <MainContent />
      <Sidebar onSubscribe={handleSubscribe} />
      <Footer />
    </div>
     </ThemeWrapper>
    </ThemeProvider>
  );
};

export default App;