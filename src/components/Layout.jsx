import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import LoadingScreen from './LoadingScreen';

const Layout = ({ children }) => {
    return (
        <>
            <LoadingScreen />
            <div className="app-container">
                <Navbar />
                <main>{children}</main>
                <Footer />
                <ScrollToTop />
            </div>
        </>
    );
};

export default Layout;
