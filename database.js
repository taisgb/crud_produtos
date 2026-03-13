const squilte3 = require('sqlite3');


const {open} = require('sqlite');

const criarBanco = async () => {

    const bd = await open({
        filename: './database.db',
        driver: squilte3.Database
    })

    await bd.exec(`CREATE TABLE IF NOT EXISTS produtos
        (id INTEGER PRIMARY KEY AUTOINCREMENT, 
        nome TEXT, 
        categoria TEXT,
        quantidade INTEGER, 
        preco REAL)`);

        console.log("Tablea de estoque pronta para receber produtos");

        await bd.exec(`
            INSERT INTO produtos(nome, categoria, quantidade, preco) VALUES 
            ('Smarthphone Samsung', 'Eletrônicos', 10, 2019.99),
            ('Notebook Dell', 'Eletrônicos', 5, 3599.99),
            ('Cadeira Gamer', 'Móveis', 15, 899.99),
            ('Mesa de Escritório', 'Móveis', 8, 499.99),
            ('Fone de Ouvido Bluetooth', 'Eletrônicos', 20, 199.99),
            ('Monitor LG 27"', 'Eletrônicos', 7, 1299.99),
            ('Teclado Mecânico', 'Eletrônicos', 12, 299.99),
            ('Mouse Gamer', 'Eletrônicos', 18, 149.99),
            ('Cadeira de Escritório', 'Móveis', 10, 799.99),
            ('Estante de Livros', 'Móveis', 5, 399.99)
        `);
        
        const inventario = await bd.all('SELECT * FROM produtos');
        console.log('Inventário completo');
        console.table(inventario); 

        const produtosEspecificos = await bd.all(`
            SELECT preco FROM produtos
            WHERE id = 2
            
            `)
            console.log('O preço do produto de id 2 é:');
            console.log(produtosEspecificos);
            
        const atualizarProduto = await bd.run(`
            UPDATE produtos
            SET preco = 4500
            WHERE id = 2`)
            console.log('Produto atualizado com sucesso');  
            
            
        await bd.run(`
            DELETE FROM produtos
            WHERE id = 5
            `)

         console.log("Produto deletado com sucesso!");
        console.table(inventario);
        
            
                      

}

criarBanco();
