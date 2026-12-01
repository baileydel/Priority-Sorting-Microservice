const teammates = [
    {
        id: 1,
        name: 'Lucas',
        role: 'Frontend',
        email: 'lucas@example.com',
        joinedDate: '2026-09-28',
        tasksCompleted: 7,
        active: true
    },
    {
        id: 2,
        name: 'Bailey',
        role: 'Backend',
        email: 'bailey@example.com',
        joinedDate: '2026-09-24',
        tasksCompleted: 12,
        active: true
    },
    {
        id: 3,
        name: 'Corson',
        role: 'Testing',
        email: 'corson@example.com',
        joinedDate: '2026-10-05',
        tasksCompleted: 9,
        active: false
    }
];

const pets = [
        {
            "item": {
                id: 1,
                name: "Pumpkin",
                type: "Cat"
            },
            "priority": 1,
        },
        {
            "item": {
                id: 2,
                name: "Rex",
                type: "Dog"
            },
            "priority": 2
        },
        {
            "item": {
                id: 3,
                name: "Slither",
                type: "Snake"
            },
            "priority": 3
        }
    ];
    
const numbers = [3,4,25,1,35,62,5]
const bad_list = [3,"a", 5, "hello"]

const PORT = 3000;

async function runTest(label, route, body) {
    console.log(label);
    try {
        const response = await fetch(`http://localhost:${PORT}${route}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        console.log(await response.json());
    }
    catch (err) {
        console.error('Test call failed:', err.message);
    }
}

async function main() {
    await runTest('Test 1: sortObjects by tasksCompleted ascending.',
        '/sortObjects', { items: teammates, sortBy: 'tasksCompleted', order: 'asc' });

    await runTest('Test 2: sortObjects by non-existent field, error should be returned.',
        '/sortObjects', { items: teammates, sortBy: 'thisFieldDoesNotExist', order: 'desc' });

    await runTest('Test 3: priority ascending',
        '/priority', { priorityItems: pets, order: 'asc' });

    await runTest('Test 4: err list does not have priority field.',
        '/priority', { priorityItems: teammates, order: 'asc' });

    await runTest('Test 5: sort list descending.',
        '/sort', { items: numbers, order: 'desc' });

    await runTest('Test 6: err list must contain items of same type.',
        '/sort', { items: bad_list, order: 'asc' });

    await runTest('Test 7: err priority must be int or dec, even for a single item.',
        '/priority', { priorityItems: [{ item: pets[0].item, priority: 'high' }], order: 'asc' });

    await runTest('Test 8: err items must be Objects when the list contains null.',
        '/sortObjects', { items: [...teammates, null], sortBy: 'name', order: 'asc' });
}
main();
