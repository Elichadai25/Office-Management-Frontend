function LibraryHeader() {
    const libraryHeader = "LIBRARY MANAGEMENT SYSTEM";


    const books = [
        { code: "SEOO1", name: "Software Engineering", price: 100 },
        { code: "SEOO2", name: "Data Structures", price: 150 },
        { code: "FINOO3", name: "Master Finance", price: 200 },
    ];
    return (
        <nav>
            <link to="/main" style={{ padding: '10px' }}>Dashboard</link>
            <link to="/login" style={{ padding: '10px' }}>Login</link>
            <link to="/office" style={{ padding: '10px' }}>Office</link>
        </nav>
    );
}
export default LibraryHeader;
