import https from 'https';

const ids = [
    '1605559424843-9e4c228bf1c2',
    '1617531653332-bd46c24f2068',
    '1618843479313-40f8afb4b4d8',
    '1546614042-70624bd408be',
    '1563714571932-841f3e7ed2cc',
    '1580274459415-dce40a1b6d19',
    '1494976388531-d1058494cdd8',
    '1553440569-bfc10787e793',
    '1555519124-774f7be4a317',
    '1609520778173-e3802e8d7bb6',
    '1610880846495-2ac7fcecb83b',
    '1503376710349-5bf68aaf14eb'
];

async function check() {
    for (const id of ids) {
        const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;
        https.get(url, (res) => {
            console.log(`ID: ${id} -> Status: ${res.statusCode}`);
        });
    }
}
check();
