function App() {
    const user = "Amar";
    return <Layout user={user} />;
}

function Layout({ user }) {
    return <Sidebar user={user} />;
}

function Sidebar({ user }) {
    return <UserMenu user={user} />;
}

function UserMenu({ user }) {
    return <p>{user}</p>;
}


const UserContext = createContext("");

function App() {
    return (
        <UserContext.Provider value="Amar">
            <Layout />
        </UserContext.Provider>
    );
}

function Layout() { return <Sidebar />; }
function Sidebar() { return <UserMenu />; }

function UserMenu() {
    const user = useContext(UserContext);
    return <p>{user}</p>;
}