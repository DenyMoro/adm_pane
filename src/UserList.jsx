import React, { useEffect, useState } from "react";
import axios from "axios";

const UsersList = () => {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalCount, setTotalCount] = useState(0);

    const [filters, setFilters] = useState({
        role: "",
        fullName: "",
        startDate: "",
        endDate: ""
    });

    useEffect(() => {
        fetchUsers();
    }, [page, filters]);

    const fetchUsers = async () => {
        const res = await axios.get("https://localhost:5001/api/admin/search-users", {
            params: {
                role: filters.role,
                fullName: filters.fullName,
                startDate: filters.startDate,
                endDate: filters.endDate,
                page,
                pageSize
            }
        });

        setUsers(res.data.users);
        setTotalCount(res.data.totalCount);
    };

    const totalPages = Math.ceil(totalCount / pageSize);

    return (
        <div>
            <h2>Список користувачів</h2>

            {/* Фільтри */}
            <div>
                <input
                    type="text"
                    placeholder="ПІБ"
                    value={filters.fullName}
                    onChange={(e) => setFilters({ ...filters, fullName: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Роль"
                    value={filters.role}
                    onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                />
                <input
                    type="date"
                    onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                />
                <input
                    type="date"
                    onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                />
                <button onClick={() => fetchUsers()}>Пошук</button>
            </div>

            {/* Таблиця */}
            <table border="1" style={{ marginTop: "10px" }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Ім'я</th>
                    <th>Email</th>
                    <th>Телефон</th>
                    <th>Дата реєстрації</th>
                </tr>
                </thead>
                <tbody>
                {users.map((u) => (
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.userName}</td>
                        <td>{u.email}</td>
                        <td>{u.phoneNumber}</td>
                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Пагінація */}
            <div>
                {Array.from({ length: totalPages }, (_, i) => (
                    <button key={i} onClick={() => setPage(i + 1)}>
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default UsersList;
