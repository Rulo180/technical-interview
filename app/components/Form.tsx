'use client';

import { useState } from 'react';

export default function Form() {
    const [query, setQuery] = useState('')

    async function handleSubmit(event: React.SubmitEvent) {
        event.preventDefault()

    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} className='bg-white text-black' />
        </form>
    );
}