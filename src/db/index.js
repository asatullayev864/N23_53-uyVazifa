import pkg from 'pg';
const { Pool } = pkg;

const pg = new Pool({
    connectionString: 'postgres://postgres:mlop@localhost/n23dars53'
});

export default pg;