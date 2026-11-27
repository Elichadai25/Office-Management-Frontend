import React from 'react'
import LibraryButton from './LibraryButton';
import axios from 'axios';

function Office() {
    const [location, setLocation] = React.useState("");
    const [saveRoomNumber, setSaveRoomNumber] = React.useState("");
    const [deleteRoomNumber, setDeleteRoomNumber] = React.useState("");
    const [offices, setOffices] = React.useState([]);
    const [search, setSearch] = React.useState("")
    const [selectedOffice, setSelectedOffice] = React.useState("");
    const [editLocation, setEditLocation] = React.useState("");
    const [editRoomNumber, setEditRoomNumber] = React.useState("");
    const filteredOffices = offices.filter((office) => {
        const location = (office.location || "").toLowerCase();
        const roomNumber = String(office.roomNumber || "").toLowerCase();
        return (location || roomNumber) && (location.includes(search.toLowerCase()) || roomNumber.includes(search.toLowerCase()));
    });
    async function saveOffice() {
        const response = await axios.post("http://localhost:8081/api/office/save", {
            location: location,
            roomNumber: saveRoomNumber
        })
        if (response.status === 201) {
            alert("Office saved successfully");
            setLocation("");
            setSaveRoomNumber("");
            getOffices();
        } else {
            alert("office not saved");
        }
    }
    async function deleteOffice() {
        const response = await axios.delete(`http://localhost:8081/api/office/delete/${deleteRoomNumber}`, {

        });
        if (response.status === 200) {
            alert("Office deleted successfully");
            setDeleteRoomNumber("");
            getOffices();
        } else {
            alert("office not deleted");
        }
    }
    async function deleteOfficeByRoomNumber(roomNumber) {
        const response = await axios.delete(`http://localhost:8081/api/office/delete/${roomNumber}`
        );
        if (response.status === 200) {
            alert("Office deleted successfully");
            getOffices();
        }
    }
    async function updateOffice() {
        const response = await axios.put(`http://localhost:8081/api/office/${selectedOffice}`, {
            location: editLocation,
            roomNumber: editRoomNumber
        });
        if (response.status === 200) {
            alert("Office updated successfully");
            setSelectedOffice("");
            setEditLocation("");
            setEditRoomNumber("");
            getOffices();
        }
    }
    async function getOffices() {
        const response = await axios.get(
            "http://localhost:8081/api/office/free"
        );
        setOffices(response.data);
    }
    React.useEffect(() => {
        getOffices();
    }, []);

    return (
        <div>
            <h1>SAVE OFFICE</h1>
            <label>LOCATION:</label><input type="text"
                onChange={e => setLocation(e.target.value)} value={location} /> <br />
            <label>ROOM NUMBER:</label><input type="text"
                onChange={e => setSaveRoomNumber(e.target.value)} value={saveRoomNumber} /><br />
            <LibraryButton buttonAction={saveOffice} buttonLabel="SAVE" />

            <br />


            <label>ROOM NUMBER:</label><input type="text"
                onChange={e => setDeleteRoomNumber(e.target.value)} value={deleteRoomNumber} /><br />
            <LibraryButton buttonAction={deleteOffice} buttonLabel="DELETE" />

            <h2>AVAILABLE OFFICES </h2>
            <input type="text"
                placeholder="Search by location or room number"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
            <table border="1">
                <thead>
                    <tr>
                        <th>Location</th>
                        <th>Room Number</th>
                        <th>Action  </th>

                    </tr>
                </thead>
                <tbody>
                    {filteredOffices.map((office) => (
                        <tr key={office.id}>
                            <td>{office.location}</td>
                            <td>{office.roomNumber}</td>
                            <td>
                                <LibraryButton
                                    buttonLabel="DELETE"
                                    buttonAction={() => {
                                        deleteOfficeByRoomNumber(office.roomNumber)

                                    }}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Office;
