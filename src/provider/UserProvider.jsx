import react from 'react';
import { useState } from 'react';
import { UserContext } from '../context/UserContext';

export default function UserProvider({ children }) {
    const [user, setUser] = useState({
        name: '',
        cpf: '',
        birthDate: '',
        phone: '',
        street: '',
        number: '',
        state: '',
        zip: ''
    });

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
}