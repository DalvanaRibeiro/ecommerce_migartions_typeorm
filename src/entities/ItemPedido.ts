
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "./Produto";
import { Pedido } from "./Pedido";

/***
 * ItemPedido é o pivô entre pedido e produto
 * Aqui guardamos o precoUnitario congelado
 */
@Entity("itens_pedido")
export class ItemPedido {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: "int"})
    quantidade!: number

    // Congela o preço no momento da compra
    @Column("decimal", {precision: 10, scale: 2})
    precoUnitario!: number

    // Relação
    // ManyToOne -> cada item pertence obrigatoriamente a um único pedido e, se o pedido for excluído, todos os itens ligados a ele também serão automaticamente deletados (onDelete: "CASCADE")
    @ManyToOne(() => Pedido, (pedido) => pedido.itens, {
        nullable: false,
        onDelete: "CASCADE"
        
    })
    pedido!: Pedido
    @ManyToOne(() => Produto, (produto) => produto.itensPedido,{
        nullable: false
    })
    produto!: Produto
}