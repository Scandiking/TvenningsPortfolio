import { useEffect, useState } from 'react';

const CACHE = 'notebooks';

const parse = async (res) => {
    const data = await res.json();
    if (!data.cells) throw new Error('Notebook-fila har ugyldig format og kan ikke vises.');
    return data;
};

// Stale-while-revalidate: vis den lagrede kopien med en gang, og hent en fersk i bakgrunnen.
function useNotebook(url, offlineMessage) {
    const [state, setState] = useState({ notebook: null, loading: true, error: null });

    useEffect(() => {
        let active = true;
        let fresh = false;
        const show = (notebook) => active && setState({ notebook, loading: false, error: null });
        const store = window.caches?.open(CACHE).catch(() => null) ?? Promise.resolve(null);

        store
            .then((cache) => cache?.match(url))
            .then(async (hit) => {
                if (!hit) return;
                const data = await parse(hit);
                if (!fresh) show(data);
            })
            .catch(() => {});

        fetch(url)
            .then(async (res) => {
                if (!res.ok) throw new Error(`Fant ikke notebook-fila (HTTP ${res.status}).`);
                const copy = res.clone();
                const data = await parse(res);
                fresh = true;
                show(data);
                (await store)?.put(url, copy).catch(() => {});
            })
            .catch((err) => active && setState((s) => (s.notebook ? s : {
                notebook: null,
                loading: false,
                error: err instanceof TypeError ? offlineMessage : err.message,
            })));

        return () => { active = false; };
    }, [url, offlineMessage]);

    return state;
}

export default useNotebook;
