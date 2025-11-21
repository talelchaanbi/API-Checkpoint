import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './listUsers.css' // <--- N'oubliez pas l'import !

const UserIcon = ({ className = '' }) => (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 21v-1c0-2.761-2.239-5-5-5H9c-2.761 0-5 2.239-5 5v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const EmailIcon = ({ className = '' }) => (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const ListUsers = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let cancelled = false
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users')
                if (!cancelled) setUsers(response.data)
            } catch (err) {
                if (!cancelled) setError(err.message || 'Error fetching users')
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        fetchUsers()
        return () => { cancelled = true }
    }, [])

    if (loading) return <div className="loading">Chargement des utilisateurs...</div>
    if (error) return <div className="error">Erreur : {error}</div>

    return (
        <div className="user-container">
            <h2 className="title">Liste des Utilisateurs</h2>
            <ul className="user-list">
                {users.map(user => (
                    <li key={user.id} className="user-card">
                        <div className="user-top">
                            <img
                                src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(user.username || user.name)}`}
                                alt={`Avatar de ${user.name}`}
                                className="avatar"
                                loading="lazy"
                            />
                            <div className="user-info">
                                <UserIcon className="user-icon" />
                                <span className="user-name">{user.name}</span>
                            </div>
                        </div>

                        <div className="user-contact">
                            <EmailIcon className="email-icon" />
                            <span className="user-email">{user.email}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ListUsers