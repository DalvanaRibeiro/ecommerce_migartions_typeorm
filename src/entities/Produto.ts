import { normalize } from "path";
import { BeforeInsert, BeforeUpdate, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ItemPedido } from "./ItemPedido";

@Entity("produtos")
export class Produto {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: "varchar", length: 50, unique: true })
    sku!: string

    @Column({ type: "varchar", length: 150 })
    nome!: string

    @Column("decimal", { precision: 10, scale: 2 })
    preco!: number

    @Column({ type: "boolean", default: true })
    ativo!: boolean

    // Relação 
    // OneToMany -> um produto pode estar presente em vários itens de pedidos, ou seja, um único produto pode aparecr em muitos registros de entidade

    @OneToMany(() => ItemPedido, (item) => item.produto)
    itensPedido!: ItemPedido[]

    // Hooks -> importante para normalizações antes de inserir..atualizar no banco normalize
    /*
    @BeforeInsert
    @BeforeUpdate
    @normalizarSku() {
    if (this.sku) this.sku = this.sku.trim().toUpperCase()
}

*/
}